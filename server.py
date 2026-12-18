#!/usr/bin/env python3
"""Implementation Studio local prototype backend.

Run from the extracted project folder: python server.py
Serves ./site and stores service requests in ./private/orders.sqlite3.
Email/Stripe require explicitly configured environment variables; no credentials are
baked into web assets. Do not expose this development server directly to the internet.
"""
import os, json, uuid, re, ssl, hmac, time, hashlib, sqlite3, smtplib, urllib.parse, urllib.request, urllib.error
from pathlib import Path
from datetime import datetime, timezone
from email.message import EmailMessage
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT=Path(__file__).resolve().parent
SITE=ROOT/'site'; PRIVATE=ROOT/'private'; PRIVATE.mkdir(exist_ok=True)
PRICES=json.loads((PRIVATE/'prices.json').read_text())
DB=PRIVATE/'orders.sqlite3'
HOST=os.environ.get('IS_HOST','127.0.0.1')
PORT=int(os.environ.get('IS_PORT','8000'))
CURRENCY='usd'
MONEY_ENABLED=(os.environ.get('PAYMENTS_ENABLED')=='1' and os.environ.get('APPROVED_PRICES')=='1' and bool(os.environ.get('STRIPE_SECRET_KEY')) and bool(os.environ.get('STRIPE_WEBHOOK_SECRET')))
MAIL_ENABLED=all(os.environ.get(k) for k in ('SMTP_HOST','SMTP_FROM','ORDERS_TO'))
PUBLIC_URL=os.environ.get('PUBLIC_BASE_URL',f'http://127.0.0.1:{PORT}').rstrip('/')

with sqlite3.connect(DB) as db:
    db.execute('''create table if not exists requests (
        id text primary key, kind text not null, email text not null, company text,
        created_at text not null, status text not null, amount_cents integer not null,
        payment_preference text, checkout_session text, json_payload text not null)''')


def shorten(s, limit=600):
    return str(s if s is not None else '')[:limit].strip()


def safe_email(s):
    s=shorten(s,254)
    if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',s):
        raise ValueError('Please provide a valid business email address')
    return s


def get_price_lines(payload):
    modules=payload.get('moduleIds',[])
    addons=payload.get('addons',{})
    if not isinstance(modules,list) or not isinstance(addons,dict):
        raise ValueError('Selected modules or add-ons are invalid')
    if len(modules)>20 or len(addons)>40: raise ValueError('Too many selected services')
    lines=[]
    for mid in set(modules):
        if mid not in PRICES or PRICES[mid]['type']!='module': raise ValueError('Invalid module selection')
        lines.append({'id':mid,'name':PRICES[mid]['name'],'qty':1,'unit_cents':int(PRICES[mid]['usd'])*100})
    for mid,qty in addons.items():
        if mid not in PRICES or PRICES[mid]['type']!='addon': raise ValueError('Invalid add-on selection')
        if not isinstance(qty,int) or isinstance(qty,bool) or qty<0 or qty>99: raise ValueError('Invalid add-on quantity')
        if qty:lines.append({'id':mid,'name':PRICES[mid]['name'],'qty':qty,'unit_cents':int(PRICES[mid]['usd'])*100})
    if not lines:raise ValueError('Choose at least one module or add-on')
    return lines


def smtp_notice(title, body, to_addr=None):
    if not MAIL_ENABLED:return False
    msg=EmailMessage();msg['Subject']=title;msg['From']=os.environ['SMTP_FROM'];msg['To']=to_addr or os.environ['ORDERS_TO'];msg.set_content(body)
    port=int(os.environ.get('SMTP_PORT','587'))
    host=os.environ['SMTP_HOST']
    if port==465:
        conn=smtplib.SMTP_SSL(host,port,context=ssl.create_default_context(),timeout=9)
    else:
        conn=smtplib.SMTP(host,port,timeout=9)
    try:
        if port!=465:conn.starttls(context=ssl.create_default_context())
        user=os.environ.get('SMTP_USER')
        if user:conn.login(user,os.environ.get('SMTP_PASS',''))
        conn.send_message(msg)
    finally:conn.quit()
    return True


def save_request(kind, values, lines, amount, payment='review'):
    rid='IS-'+datetime.now(timezone.utc).strftime('%Y%m%d')+'-'+uuid.uuid4().hex[:8].upper()
    at=datetime.now(timezone.utc).isoformat(timespec='seconds')
    company=values.get('company','')
    with sqlite3.connect(DB) as db:
        db.execute('insert into requests(id,kind,email,company,created_at,status,amount_cents,payment_preference,json_payload) values(?,?,?,?,?,?,?,?,?)',
                   (rid,kind,values['email'],company,at,'AWAITING_SCOPE_REVIEW',amount,payment,json.dumps({'submitted':values,'lines':lines},ensure_ascii=False)))
    return rid


def update_status(rid,status,session=None):
    with sqlite3.connect(DB) as db:
        if session:db.execute('update requests set status=?, checkout_session=? where id=?',(status,session,rid))
        else:db.execute('update requests set status=? where id=?',(status,rid))


def stripe_session(rid,email,lines):
    values={'mode':'payment','client_reference_id':rid,'customer_email':email,'success_url':PUBLIC_URL+'/request.html?checkout=success&session_id={CHECKOUT_SESSION_ID}',
            'cancel_url':PUBLIC_URL+'/request.html?checkout=cancel','metadata[order_reference]':rid}
    for i,item in enumerate(lines):
        head=f'line_items[{i}]'
        values[f'{head}[price_data][currency]']=CURRENCY
        values[f'{head}[price_data][product_data][name]']=item['name']
        values[f'{head}[price_data][unit_amount]']=str(item['unit_cents'])
        values[f'{head}[quantity]']=str(item['qty'])
    request=urllib.request.Request('https://api.stripe.com/v1/checkout/sessions',
         data=urllib.parse.urlencode(values).encode(),headers={'Authorization':'Bearer '+os.environ['STRIPE_SECRET_KEY'],
             'Content-Type':'application/x-www-form-urlencoded','Idempotency-Key':rid},method='POST')
    with urllib.request.urlopen(request,timeout=15) as response:
        obj=json.loads(response.read())
    if not obj.get('url') or not obj.get('id'):raise RuntimeError('Checkout provider did not return a session')
    update_status(rid,'CHECKOUT_PENDING',obj['id'])
    return obj['url']


def verify_stripe_sig(payload,sig):
    secret=os.environ.get('STRIPE_WEBHOOK_SECRET','')
    pieces=dict(part.split('=',1) for part in sig.split(',') if '=' in part)
    try: timestamp=int(pieces.get('t','0'))
    except: return False
    if not secret or abs(time.time()-timestamp)>300:return False
    expected=hmac.new(secret.encode(),str(timestamp).encode()+b'.'+payload,hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected,pieces.get('v1',''))


class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(SITE),**kwargs)
    def send_json(self,data,status=200):
        raw=json.dumps(data).encode('utf-8')
        self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Content-Length',str(len(raw)));self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff');self.end_headers();self.wfile.write(raw)
    def do_GET(self):
        if self.path=='/api/status':return self.send_json({'ordersEnabled':True,'checkoutEnabled':MONEY_ENABLED,'emailEnabled':MAIL_ENABLED})
        if self.path.startswith('/api/'):
            return self.send_json({'error':'Not found'},404)
        return super().do_GET()
    def do_POST(self):
        if self.path not in ('/api/orders','/api/calls','/api/evaluations','/api/stripe-webhook'):
            return self.send_json({'error':'Unsupported API endpoint'},404)
        # Requests are same-origin only. Production deployment must add TLS, CSRF and rate limits.
        origin=self.headers.get('Origin','')
        if origin and origin.rstrip('/') not in (PUBLIC_URL,f'http://localhost:{PORT}',f'http://127.0.0.1:{PORT}'):
            return self.send_json({'error':'Invalid request origin'},403)
        try:
            n=int(self.headers.get('Content-Length','0'))
            if n<2 or n>32768:raise ValueError('Invalid request size')
            body=self.rfile.read(n)
            if self.path=='/api/stripe-webhook':return self.handle_webhook(body)
            if 'application/json' not in self.headers.get('Content-Type',''):
                return self.send_json({'error':'JSON content type required'},415)
            data=json.loads(body)
            if not isinstance(data,dict):raise ValueError('Expected an object')
            company=shorten(data.get('company'),160);contact=shorten(data.get('contact') or data.get('name'),160)
            email=safe_email(data.get('email'))
            if not company or not contact:raise ValueError('Please provide company and contact name')
            if self.path=='/api/calls':
                vals={'company':company,'contact':contact,'email':email,'phone':shorten(data.get('phone'),50),'date':shorten(data.get('date'),50),'time':shorten(data.get('time'),50),'issue':shorten(data.get('issue'),1000)}
                rid=save_request('CALL',vals,[],0)
                message='DISCOVERY CALL REQUEST '+rid+'\n'+json.dumps(vals,indent=2)
                emailed=False
                try:emailed=smtp_notice('[IS] Discovery call request '+rid,message)
                except Exception as e:print('Email error:',type(e).__name__)
                return self.send_json({'id':rid,'emailSent':emailed,'saved':True},201)
            if self.path=='/api/evaluations':
                module=shorten(data.get('module'),50)
                allowed={'foundation','communications','scheduling','pricebook','accounting','purchasing','marketing','reporting'}
                answers=data.get('answers',[])
                if module not in allowed or not isinstance(answers,list) or len(answers)!=16:
                    raise ValueError('Choose a valid module and answer all 16 questions')
                cleaned=[]
                for answer in answers:
                    if answer not in ('yes','sometimes','no','unsure','na'):
                        raise ValueError('Invalid assessment answer')
                    cleaned.append(answer)
                vals={'company':company,'contact':contact,'email':email,'module':module,'answers':cleaned}
                rid=save_request('EVALUATION',vals,[],0)
                msg='CUSTOMER HEALTH CHECK '+rid+'\n'+json.dumps(vals,indent=2)
                emailed=False
                try:emailed=smtp_notice('[IS] Customer health check '+rid,msg)
                except Exception as e:print('Email error:',type(e).__name__)
                return self.send_json({'id':rid,'saved':True,'emailSent':emailed},201)
            lines=get_price_lines(data)
            amount=sum(x['qty']*x['unit_cents'] for x in lines)
            payment=data.get('paymentPreference','invoice')
            if payment not in ('invoice','review','card'):raise ValueError('Invalid payment preference')
            if payment=='card' and not MONEY_ENABLED:
                return self.send_json({'error':'Secure online payments are not enabled. Choose invoice or scope review.'},409)
            vals={'company':company,'contact':contact,'email':email,'locations':max(1,min(100,int(data.get('locations') or 1))),
                  'startDate':shorten(data.get('startDate'),40),'priority':shorten(data.get('priority'),140),
                  'goals':shorten(data.get('goals'),1400),'readiness':data.get('readiness',[])[:25] if isinstance(data.get('readiness'),list) else [],
                  'paymentPreference':payment}
            rid=save_request('ORDER',vals,lines,amount,payment)
            body='IMPLEMENTATION STUDIO - NEW SERVICE REQUEST\nReference: '+rid+'\n\n'+json.dumps({'customer':vals,'lines':lines,'illustrativeTotalUSD':amount/100},indent=2,ensure_ascii=False)
            sent=False
            try:sent=smtp_notice('[IS] New implementation request '+rid,body)
            except Exception as e:print('Email error:',type(e).__name__)
            if payment=='card':
                try:checkout_url=stripe_session(rid,email,lines)
                except Exception as e:
                    update_status(rid,'CHECKOUT_ERROR')
                    print('Stripe checkout error:',type(e).__name__)
                    return self.send_json({'id':rid,'error':'Request saved but payment provider could not create checkout. Our team will review it.'},502)
                return self.send_json({'id':rid,'status':'CHECKOUT_PENDING','saved':True,'emailSent':sent,'checkoutUrl':checkout_url},201)
            return self.send_json({'id':rid,'status':'AWAITING_SCOPE_REVIEW','saved':True,'emailSent':sent,'illustrativeTotalUSD':amount/100},201)
        except (ValueError,TypeError,KeyError,json.JSONDecodeError) as e:return self.send_json({'error':str(e)},400)
        except Exception as e:
            print('Request processing error',type(e).__name__,str(e))
            return self.send_json({'error':'Request could not be saved'},500)
    def handle_webhook(self,payload):
        if not MONEY_ENABLED or not verify_stripe_sig(payload,self.headers.get('Stripe-Signature','')):
            return self.send_json({'error':'Invalid webhook'},400)
        evt=json.loads(payload);typ=evt.get('type','')
        session=evt.get('data',{}).get('object',{})
        rid=session.get('client_reference_id') or session.get('metadata',{}).get('order_reference','')
        if typ in ('checkout.session.completed','checkout.session.async_payment_succeeded') and rid:
            with sqlite3.connect(DB) as db:
                row=db.execute('select checkout_session,amount_cents,email,company,status from requests where id=?',(rid,)).fetchone()
            if row and row[0]==session.get('id') and row[1]==session.get('amount_total') and session.get('currency')=='usd' and session.get('payment_status')=='paid':
                if row[4]!='PAID':
                    update_status(rid,'PAID')
                    try:smtp_notice('[IS] PAID order '+rid,f'Payment verified for order {rid}, company {row[3]}, total ${row[1]/100:.2f}.')
                    except Exception as e:print('Payment notification failed:',type(e).__name__)
        if typ=='checkout.session.async_payment_failed' and rid:update_status(rid,'PAYMENT_FAILED')
        return self.send_json({'received':True})

if __name__=='__main__':
    print('\nImplementation Studio local project server')
    print('Website:',f'http://localhost:{PORT}')
    print('Requests DB:',DB)
    print('Email notifications:', 'configured' if MAIL_ENABLED else 'not configured')
    print('Hosted checkout:', 'configured' if MONEY_ENABLED else 'disabled (illustrative prices are not approved)')
    print('Do not expose this development server to the public internet.\n')
    ThreadingHTTPServer((HOST,PORT),Handler).serve_forever()
