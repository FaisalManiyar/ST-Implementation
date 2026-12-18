# Implementation Studio - operator setup (local development)

## Local demo
Run `python server.py` in the folder containing `site` and `private`.
The server binds to `127.0.0.1` by default. Orders are recorded in `private/orders.sqlite3` (outside the public site root). Basic reports can be read with any SQLite viewer. Never share or upload the database to a public repository.

## Email delivery
Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_FROM`, `ORDERS_TO`, `SMTP_USER`, and `SMTP_PASS` in the process environment, then restart the server. The server sends new order and discovery-call notices to `ORDERS_TO`. If SMTP is not configured, orders are still saved locally but **no emails are sent**. Use a dedicated business SMTP account, not your personal password. Do not put these values in browser JavaScript or on GitHub.

Windows Command Prompt examples (substitute your own values, do not share them in chat):
```
set SMTP_HOST=smtp.yourprovider.example
set SMTP_PORT=587
set SMTP_FROM=orders@yourdomain.example
set ORDERS_TO=team@yourdomain.example
set SMTP_USER=orders@yourdomain.example
set SMTP_PASS=APP_SPECIFIC_SMTP_SECRET
python server.py
```

## Hosted payments (optional; intentionally disabled by default)
Use a merchant account in your own organization. Stripe Checkout is supported by the example integration in `server.py`, but no payment keys are included. Requirements before activation:
1. Complete competitive pricing interviews; confirm approved fees and scope limits.
2. Update BOTH `site/catalog.js` and `private/prices.json`. The private file is authoritative for billing and prevents client-side amount tampering.
3. Set `APPROVED_PRICES=1` only after internal sign-off.
4. Configure Stripe `STRIPE_SECRET_KEY` (start with test-mode key), `STRIPE_WEBHOOK_SECRET`, `PAYMENTS_ENABLED=1`, `PUBLIC_BASE_URL` (a real HTTPS URL for a public deploy). The webhook endpoint is `/api/stripe-webhook`.
5. Test success, cancellation, duplicate webhooks, delayed payment, timeout and error cases. Do not mark an order paid because a user visits a success URL; only verified webhooks may mark a payment paid.
6. Test customer emails and secure payment confirmations. Review applicable privacy, sales tax, refund, cancellation and service terms.
7. Deploy on managed HTTPS hosting with authenticated admin access, abuse/rate controls, backups and operational monitoring. This stdlib HTTP server is not production hardened; put a production backend in place before public launch.

`PUBLIC_BASE_URL` must match the public host that customers use for checkout return. Do not expose port 8000 directly to the internet.

## Limits and positioning
- Public service prices are illustrative until approved; current default payment method is invoice/scope-review request.
- Submitting a request creates a **pending scope review**, not a completed service order.
- No customer bank card number is collected or stored by Implementation Studio.
- Email deliverability depends on your SMTP service and configuration. Check the server logs for delivery failures.
- For a public launch, add consent/privacy notices, CSP/CSRF/rate limits, encrypted storage, retention/deletion processes, access logging, and automated tests.

## V7 updates
- Use the new `Implementation_Studio_V7` directory rather than overlaying old public files. Preserve any real request database by backing up and copying `private/orders.sqlite3` before the first launch.
- The internal technical Pricebook audit is in `internal/specialist/index.html`, outside the served site. Open it locally; never publish `internal/` or `private/`.
- Payment success and cancellation return to `request.html`; payment is still pending until verified provider confirmation. No payment has been enabled.
- Customer self-check answers now also accept `na` (Not applicable). Original question indices are preserved for existing browser drafts.
