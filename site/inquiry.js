(() => {
  'use strict';
  const ENDPOINT = 'https://st-implementation-backend.onrender.com/api/inquiry';
  const SITE_KEY = '0x4AAAAAAHALg2sjglnIlefB';
  const staging = new URLSearchParams(location.search).get('staging') === '1';
  let loader;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!loader) loader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error('Unavailable'));
      script.onerror = () => reject(new Error('Unavailable'));
      document.head.append(script);
    });
    return loader;
  }

  function mount(container, button, show) {
    const wrapper = document.createElement('div');
    wrapper.className = 'inquiry-verification';
    let key = null;
    if (staging) {
      const label = document.createElement('label');
      label.textContent = 'Private staging key (authorized test only)';
      key = document.createElement('input');
      key.type = 'password';
      key.autocomplete = 'off';
      key.required = true;
      label.append(key);
      wrapper.append(label);
      const warning = document.createElement('p');
      warning.className = 'fine';
      warning.textContent = 'Use only the approved test mailbox and fictional contact details.';
      wrapper.append(warning);
    }
    const challenge = document.createElement('div');
    wrapper.append(challenge);
    container.insertBefore(wrapper, button);
    let token = '', widget = null, sending = false, done = false, disposed = false;
    let requestId = '', previousPayload = '';
    const originalText = button.textContent;
    const sync = () => { button.disabled = disposed || sending || done || !token; };
    sync();
    loadTurnstile().then(api => {
      if (disposed) return;
      widget = api.render(challenge, {
        sitekey: SITE_KEY, action: 'inquiry', theme: 'auto', size: 'flexible',
        'response-field': false,
        callback: value => { token = value; sync(); },
        'expired-callback': () => { token = ''; sync(); },
        'error-callback': () => { token = ''; sync(); show('Security verification unavailable. Refresh this page to retry.'); }
      });
    }).catch(() => show('Unable to load security verification. Refresh this page to retry.'));
    function reset() {
      token = '';
      if (widget !== null) {
        try { window.turnstile.reset(widget); } catch { /* reload required if widget unavailable */ }
      }
      sync();
    }
    async function send(payload) {
      if (disposed || sending || done) return false;
      if (!token) { show('Complete security verification first.'); return false; }
      const stageKey = key?.value.trim() || '';
      if (staging && !stageKey) { show('Enter the private staging key.'); return false; }
      const body = {...payload, consent: true};
      const signature = JSON.stringify(body);
      if (signature !== previousPayload) {
        requestId = crypto.randomUUID();
        previousPayload = signature;
      }
      const headers = {'Content-Type': 'application/json'};
      if (staging) headers['X-Staging-Key'] = stageKey;
      sending = true; sync();
      button.textContent = 'Submitting request…';
      show('Submitting your request. This can take a minute if the server is waking up.');
      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST', headers, credentials: 'omit', cache: 'no-store',
          body: JSON.stringify({...body, request_id: requestId, turnstile_token: token})
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || result?.success !== true) {
          show(result?.error || 'Request not confirmed. Please check before retrying.');
          return false;
        }
        done = true;
        button.textContent = '✓ Request submitted';
        const confirmed = result.customer_status === 'sent';
        show('Request received. Reference: ' + (result.request_id || requestId) + '. ' +
          (confirmed ? 'An acknowledgment email was sent.' : result.customer_status === 'suppressed' ? 'You have reached the daily acknowledgment email limit; your request is still recorded.' : 'Email delivery is not confirmed yet; keep your reference.') +
          ' Our team will review your request. No appointment or payment is confirmed.');
        return true;
      } catch {
        show('Connection interrupted. Retry without changing the details to keep the same request reference. Check your inbox before submitting again.');
        return false;
      } finally {
        sending = false;
        if (key) key.value = '';
        if (!done) button.textContent = originalText;
        if (!disposed) reset();
      }
    }
    function dispose() {
      disposed = true;
      if (widget !== null) try { window.turnstile.remove(widget); } catch {}
      if (key) key.value = '';
      wrapper.remove();
    }
    return {send, dispose};
  }
  window.StudioInquiry = {mount};
})();
