/* Formulário de contato SEEAI: envia para o serviço da SEEAI (contato.seeaidata.com.br) com verificação humana
   (Cloudflare Turnstile), campo-isca, tempo mínimo e consentimento LGPD. Sem chaves secretas aqui. */
(function () {
  var API = 'https://contato.seeaidata.com.br/v1/';
  var SITE_KEY = '0x4AAAAAAGyvJ6gnYqhCrN8c'; // chave pública do site (Cloudflare Turnstile)
  var lang = (document.documentElement.lang || 'pt').slice(0, 2);
  var ALL = {
    pt: { enviando: 'Enviando…', confirmando: 'Confirmando a verificação de segurança…', erro: 'Não foi possível enviar agora. Tente de novo em instantes ou escreva para comercial@seeaidata.com.br.',
          rapido: 'Confira os campos e envie novamente.', limite: 'Recebemos várias mensagens deste endereço. Tente de novo mais tarde ou escreva para comercial@seeaidata.com.br.',
          verificacao: 'Confirme a verificação de segurança e envie novamente.', campos: 'Confira os campos destacados.', obrigado: '/obrigado.html' },
    en: { enviando: 'Sending…', confirmando: 'Completing the security check…', erro: 'We could not send your message right now. Try again shortly or write to comercial@seeaidata.com.br.',
          rapido: 'Check the fields and send again.', limite: 'We received several messages from this address. Try again later or write to comercial@seeaidata.com.br.',
          verificacao: 'Complete the security check and send again.', campos: 'Check the highlighted fields.', obrigado: '/obrigado-en.html' },
    es: { enviando: 'Enviando…', confirmando: 'Completando la verificación de seguridad…', erro: 'No pudimos enviar su mensaje ahora. Intente de nuevo en unos instantes o escriba a comercial@seeaidata.com.br.',
          rapido: 'Revise los campos y envíe de nuevo.', limite: 'Recibimos varios mensajes desde esta dirección. Intente más tarde o escriba a comercial@seeaidata.com.br.',
          verificacao: 'Complete la verificación de seguridad y envíe de nuevo.', campos: 'Revise los campos destacados.', obrigado: '/obrigado-es.html' }
  };
  var L = ALL[lang] || ALL.pt;

  var forms = document.querySelectorAll('form.contact-form[data-seeai-contato]');
  if (!forms.length) return;
  var token = '';
  fetch(API + 'token', { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (j) { token = j.token || ''; }).catch(function () {});

  // carrega o Turnstile só quando o formulário chega perto da tela
  var loaded = false;
  function loadTurnstile() {
    if (loaded) return; loaded = true;
    window.seeaiTurnstileReady = function () {
      forms.forEach(function (f) {
        var box = f.querySelector('.ts-box');
        if (box && window.turnstile) f._tsId = window.turnstile.render(box, { sitekey: SITE_KEY, theme: 'dark', language: lang === 'pt' ? 'pt-br' : lang, appearance: 'interaction-only' });
      });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=seeaiTurnstileReady';
    s.async = true; s.defer = true; document.head.appendChild(s);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { loadTurnstile(); io.disconnect(); } }, { rootMargin: '600px' });
    forms.forEach(function (f) { io.observe(f); });
  } else loadTurnstile();
  forms.forEach(function (f) { f.addEventListener('focusin', loadTurnstile, { once: true }); });

  forms.forEach(function (f) {
    var status = f.querySelector('.form-status');
    var btn = f.querySelector('button[type="submit"]');
    function say(msg, bad) { if (status) { status.textContent = msg; status.classList.toggle('is-error', !!bad); } }
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      f.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var getTs = function () { return (window.turnstile && f._tsId !== undefined) ? (window.turnstile.getResponse(f._tsId) || '') : ''; };
      var ts = getTs();
      if (!ts && !f._waitingTs) {  // verificação ainda em andamento: espera até 10 s e reenvia
        f._waitingTs = true; loadTurnstile(); say(L.confirmando);
        var tries = 0, iv = setInterval(function () {
          tries++;
          if (getTs() || tries > 20) { clearInterval(iv); f._waitingTs = false; if (getTs()) { f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true })); } else say(L.verificacao, true); }
        }, 500);
        return;
      }
      if (f._waitingTs) return;
      var data = {
        nome: f.elements.name.value, email: f.elements.email.value,
        organizacao: f.elements.organization ? f.elements.organization.value : '',
        mensagem: f.elements.message.value, website: f.elements.website ? f.elements.website.value : '',
        consentimento: f.elements.consent ? f.elements.consent.checked : false,
        token: token, turnstile: ts || '', pagina: location.pathname, idioma: lang
      };
      btn.disabled = true; var label = btn.textContent; btn.textContent = L.enviando; say('');
      fetch(API + 'contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), credentials: 'omit' })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (res) {
          if (res.j && res.j.ok) { try { if (window.umami) umami.track('Contato enviado'); } catch (e) {} location.href = L.obrigado; return; }
          var e = (res.j && res.j.erro) || 'erro';
          if (e === 'campos' && res.j.campos) {
            var map = { nome: 'name', email: 'email', mensagem: 'message', consentimento: 'consent' };
            res.j.campos.forEach(function (c) { var el = f.elements[map[c]]; if (el) el.setAttribute('aria-invalid', 'true'); });
            var first = f.querySelector('[aria-invalid="true"]'); if (first) first.focus();
          }
          if (e === 'verificacao' && window.turnstile && f._tsId !== undefined) window.turnstile.reset(f._tsId);
          if (e === 'rapido' || e === 'token' || e === 'expirado') fetch(API + 'token').then(function (r) { return r.json(); }).then(function (j) { token = j.token || ''; });
          say(L[e] || L.erro, true);
        })
        .catch(function () { say(L.erro, true); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
