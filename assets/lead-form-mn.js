/* Форма заявки на монгольских страницах: тот же приёмник, что и на русских. */
(function () {
  var form = document.querySelector('form.lead-form');
  if (!form) return;
  var btn = form.querySelector('.lead-submit');
  var btnText = btn.querySelector('span');
  var status = form.querySelector('.lead-status');
  var label = form.getAttribute('data-btn');
  var f = function (n) { return form.elements[n]; };

  function goal(name) {
    try { if (window.ym) ym(109281884, 'reachGoal', name, { page: location.pathname }); } catch (e) {}
  }
  function setErr(input, errId, bad) {
    document.getElementById(errId).hidden = !bad;
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    (input.closest('.lead-field, .lead-consent') || input).classList.toggle('is-error', bad);
    return bad;
  }
  function busy(on) {
    form.classList.toggle('is-loading', on);
    btn.disabled = on;
    btnText.textContent = on ? 'Илгээж байна…' : label;
  }

  form.addEventListener('input', function (e) {
    if (e.target.name === 'contact' && e.target.getAttribute('aria-invalid') === 'true') setErr(e.target, 'leadContactErr', false);
  });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'consent' && e.target.checked) setErr(e.target, 'leadConsentErr', false);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.classList.contains('is-loading')) return;
    status.className = 'lead-status';
    status.textContent = '';
    var badContact = setErr(f('contact'), 'leadContactErr', f('contact').value.trim().length < 3);
    var badConsent = setErr(f('consent'), 'leadConsentErr', !f('consent').checked);
    if (badContact || badConsent) { (badContact ? f('contact') : f('consent')).focus(); return; }
    busy(true);
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        name: 'Из монгольского блога, имя не спрашивали', contact: f('contact').value, message: f('message').value,
        website: f('website').value, consent: true,
        source: form.getAttribute('data-source') || '', page: location.href,
      }),
      signal: ctrl ? ctrl.signal : undefined,
    }).then(function (r) {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    }).then(function (d) {
      if (!d || !d.ok) throw new Error('not ok');
      clearTimeout(timer);
      goal('lead_form_sent');
      form.classList.remove('is-loading');
      form.classList.add('is-sent');
      form.innerHTML = '<div class="lead-done" tabindex="-1"><i class="ph-fill ph-check-circle" aria-hidden="true"></i>'
        + '<div><b>Хүсэлт илгээгдлээ</b><p>Таны үлдээсэн холбоосоор хариу бичнэ.</p></div></div>';
      form.querySelector('.lead-done').focus();
    }).catch(function () {
      clearTimeout(timer);
      busy(false);
      status.className = 'lead-status is-error';
      status.innerHTML = 'Илгээж чадсангүй. <a href="' + form.getAttribute('data-wa') + '" target="_blank" rel="noopener">WhatsApp-аар бичнэ үү</a>.';
    });
  });
})();
