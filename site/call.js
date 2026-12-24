(() => {
  const form = document.getElementById('callForm');
  const notice = document.getElementById('callNotice');
  const button = form.querySelector('button[type=submit]');
  const fields = () => Object.fromEntries(new FormData(form));
  const cp = new URLSearchParams(location.search);
  const cm = window.ST_CATALOG?.modules.find(x => x.id === cp.get('module'));
  const issue = form.querySelector('[name=issue]');
  if ((cm || cp.get('intent') === 'evaluation') && issue && !issue.value)
    issue.value = (cp.get('intent') === 'evaluation' ? 'Guided evaluation request' : 'Implementation discussion') +
      (cm ? ' — ' + cm.name : '') + '.\nTime zone: ';
  function details(d) {
    return [
      cm ? 'Module: ' + cm.name : '',
      'Preferred date: ' + (d.date || 'Flexible'),
      'Preferred time: ' + (d.time || 'Flexible'),
      'Time zone and priorities: ' + (d.issue || 'Not provided'),
      'This is a request, not a confirmed calendar booking.'
    ].filter(Boolean).join('\n');
  }
  document.getElementById('downloadCall').onclick = () => {
    const d = fields();
    window.Studio.download('call-request.txt',
      'DISCOVERY CALL REQUEST\nName: ' + d.name + '\nCompany: ' + d.company +
      '\nEmail: ' + d.email + '\nPhone: ' + d.phone + '\n' + details(d));
  };
  const client = window.StudioInquiry.mount(form, button, msg => {notice.textContent = msg;});
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const d = fields();
    await client.send({
      name: d.name.trim(), company: d.company.trim(), email: d.email.trim(),
      phone: d.phone.trim(), message: details(d), request_type: 'discovery_call'
    });
  });
})();
