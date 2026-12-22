/* Mensagem de fim de ano da SEEAI.
   - Só aparece entre 10/12 e 06/01, e volta uma vez por dia para quem fechou (fecha no X, no Esc ou clicando fora).
   - Não altera o layout: fica por cima, sem empurrar nada.
   - Estilo: data-estilo="faixa" | "cartao" | "abertura" na tag <script>. "abertura" vira "cartao" no celular.
   - Prévia fora da data: ?festas=faixa|cartao|abertura */
(function () {
  var s = document.currentScript, q = location.search.match(/[?&]festas=(\w+)/);
  var estilo = q ? q[1] : (s && s.getAttribute('data-estilo')) || 'cartao';
  var hoje = new Date(), m = hoje.getMonth(), d = hoje.getDate();
  var temporada = (m === 11 && d >= 10) || (m === 0 && d <= 6);
  var ano = m === 11 ? hoje.getFullYear() : hoje.getFullYear() - 1, chave = 'seeaiFestasVideo' + ano, dia = hoje.getFullYear() + '-' + (m + 1) + '-' + d;
  if (!q) { if (!temporada) return; try { if (localStorage.getItem(chave) === dia) return; } catch (e) {} }
  if (estilo === 'abertura' && matchMedia('(max-width:760px)').matches) estilo = 'cartao';

  var L = (document.documentElement.lang || 'pt').slice(0, 2);
  var T = {
    pt: { k: 'Natal e Ano-Novo', h: 'Boas festas', p: 'Obrigado pelas conexões de ' + ano + '. Que ' + (ano + 1) + ' traga grandes descobertas.', a: 'Equipe SEEAI DATA', b: 'Entrar no site', x: 'Fechar mensagem', s: 'Ouvir com som', m: 'Sem som' },
    en: { k: 'Season’s greetings', h: 'Happy holidays', p: 'Thank you for the connections of ' + ano + '. May ' + (ano + 1) + ' bring great discoveries.', a: 'The SEEAI DATA team', b: 'Enter the site', x: 'Close message', s: 'Play with sound', m: 'Mute' },
    es: { k: 'Navidad y Año Nuevo', h: 'Felices fiestas', p: 'Gracias por las conexiones de ' + ano + '. Que ' + (ano + 1) + ' traiga grandes descubrimientos.', a: 'Equipo SEEAI DATA', b: 'Entrar al sitio', x: 'Cerrar mensaje', s: 'Escuchar con sonido', m: 'Sin sonido' }
  }[L] || null;
  if (!T) T = { k: 'Natal e Ano-Novo', h: 'Boas festas', p: '', a: 'Equipe SEEAI DATA', b: 'Entrar no site', x: 'Fechar', s: 'Ouvir com som', m: 'Sem som' };

  /* árvore feita de vínculos (os nós acendem uma vez, em sequência) */
  function arvore(w, h) {
    var rows = 8, N = [], E = [], i, j, r, k, seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; }
    for (r = 0; r < rows; r++) {
      var t = (r + 1) / rows, y = h * (0.12 + 0.74 * t), half = h * 0.40 * t, n = r + 1;
      for (k = 0; k < n; k++) N.push([w / 2 + (n > 1 ? -half + 2 * half * k / (n - 1) : 0) + (r ? rnd() * h * 0.05 : 0), y + (r ? rnd() * h * 0.03 : 0)]);
    }
    for (i = 1; i < N.length; i++) {
      var best = [], dd;
      for (j = 0; j < i; j++) { dd = Math.pow(N[i][0] - N[j][0], 2) + Math.pow(N[i][1] - N[j][1], 2); best.push([dd, j]); }
      best.sort(function (a, b) { return a[0] - b[0]; });
      E.push([i, best[0][1]]); if (best[1]) E.push([i, best[1][1]]);
    }
    var o = '<svg class="sf-tree" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">';
    E.forEach(function (e, n) { var a = N[e[0]], b = N[e[1]]; o += '<line class="fl" style="animation-delay:' + (0.15 + n * 0.012).toFixed(2) + 's" x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"/>'; });
    var reds = { 4: 1, 9: 1, 14: 1, 22: 1, 31: 1 };
    o += '<line class="fl" style="animation-delay:.1s" x1="' + w / 2 + '" y1="' + (h * 0.87).toFixed(1) + '" x2="' + w / 2 + '" y2="' + (h * 0.97).toFixed(1) + '"/>';
    N.forEach(function (p, n) { if (n) o += '<circle class="fn' + (reds[n] ? ' r' : '') + '" style="animation-delay:' + (0.3 + n * 0.028).toFixed(2) + 's" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (reds[n] ? 3.2 : 2.6) + '"/>'; });
    var x = N[0][0], y = N[0][1], R = 9, pts = [];
    for (k = 0; k < 10; k++) { var rr = k % 2 ? R * 0.42 : R; pts.push((x + rr * Math.sin(k * Math.PI / 5)).toFixed(1) + ',' + (y - rr * Math.cos(k * Math.PI / 5)).toFixed(1)); }
    o += '<polygon class="fs" points="' + pts.join(' ') + '"/>';
    return o + '</svg>';
  }

  var css = '.sf-root{--n:#050d1f;--n2:#0a1830;--a:#1ea4ff;--r:#e6323a;--g:#e3b66b;--t:#f4f6fa;--m:#b9c6db;font-family:"IBM Plex Sans",system-ui,sans-serif}' +
    '.sf-root *{box-sizing:border-box}' +
    '.sf-x{position:absolute;top:10px;right:10px;z-index:2;width:34px;height:34px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:transparent;color:var(--m);cursor:pointer;display:grid;place-items:center;transition:color .15s,border-color .15s,transform .1s}' +
    '.sf-x:hover{color:#fff;border-color:var(--a)}.sf-x:active{transform:scale(.94)}.sf-x:focus-visible{outline:2px solid var(--a);outline-offset:2px}' +
    '.sf-k{font:400 12px/1 "IBM Plex Mono",monospace;color:var(--g);letter-spacing:.04em;margin:0 0 10px}' +
    '.sf-h{font:500 30px/1.05 Oswald,Arial,sans-serif;color:var(--t);margin:0}' +
    '.sf-p{font-size:15px;line-height:1.5;color:var(--m);margin:10px 0 0}' +
    '.sf-a{font:600 12px/1 Oswald,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--t);margin:16px 0 0;opacity:.85}' +
    '.sf-tree line.fl{stroke:var(--a);stroke-opacity:.42;stroke-width:1;animation:sfIn .6s ease both}' +
    '.sf-tree circle.fn{fill:var(--a);animation:sfPop .5s cubic-bezier(.2,.8,.2,1) both}.sf-tree circle.fn.r{fill:var(--r)}' +
    '.sf-tree .fs{fill:var(--g);transform-box:fill-box;transform-origin:center;animation:sfPop .7s cubic-bezier(.2,.8,.2,1) 1.2s both}' +
    '@keyframes sfIn{from{opacity:0}to{opacity:1}}@keyframes sfPop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}' +
    '@keyframes sfRise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
    /* faixa */
    '.sf-faixa{position:fixed;left:0;right:0;bottom:var(--sf-b,0px);z-index:9990;background:linear-gradient(90deg,var(--n),var(--n2));border-top:1px solid rgba(30,164,255,.25);box-shadow:0 -10px 30px rgba(0,0,0,.35);color:var(--t);display:flex;align-items:center;justify-content:center;gap:14px;padding:10px 56px;font-size:14px;animation:sfRise .5s ease both}' +
    '.sf-faixa b{font:500 16px Oswald,Arial,sans-serif;letter-spacing:.02em;color:var(--t)}.sf-faixa span{color:var(--m)}.sf-faixa i{width:7px;height:7px;border-radius:50%;background:var(--g);box-shadow:0 0 10px var(--g);flex:none}' +
    '.sf-faixa .sf-x{top:50%;transform:translateY(-50%);width:28px;height:28px}.sf-faixa .sf-x:active{transform:translateY(-50%) scale(.94)}' +
    /* cartão */
    '.sf-cartao{position:fixed;right:22px;bottom:calc(22px + var(--sf-b,0px));z-index:9990;width:min(360px,calc(100vw - 28px));background:radial-gradient(ellipse 90% 70% at 70% 20%,var(--n2),var(--n));border:1px solid rgba(30,164,255,.22);border-radius:18px;padding:18px 22px 22px;box-shadow:0 24px 70px rgba(0,0,0,.55);animation:sfRise .6s cubic-bezier(.2,.8,.2,1) both}' +
    '.sf-cartao .sf-tree{display:block;width:100%;height:210px;margin:0 0 6px}' +
    '.sf-cartao.sf-vid{width:min(420px,calc(100vw - 28px));padding:12px 12px 16px}' +
    '.sf-vw{position:relative;border-radius:12px;overflow:hidden;background:#030914;aspect-ratio:16/9;margin:0 0 14px}' +
    '.sf-vw video{display:block;width:100%;height:100%;object-fit:cover}' +
    '.sf-som{position:absolute;left:10px;top:10px;display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(3,9,20,.72);color:#fff;font:500 12px "IBM Plex Sans",sans-serif;cursor:pointer;transition:border-color .15s}' +
    '.sf-som:hover{border-color:var(--a)}.sf-som:focus-visible{outline:2px solid var(--a);outline-offset:2px}' +
    '.sf-vid .sf-k,.sf-vid .sf-h,.sf-vid .sf-p,.sf-vid .sf-a{padding-inline:10px}.sf-vid .sf-h{font-size:26px}.sf-vid .sf-p{font-size:14px}' +
    '.sf-vid .sf-x{background:rgba(3,9,20,.6);top:18px;right:18px}' +
    
    '@media (max-width:760px){.sf-faixa{flex-wrap:wrap;gap:4px 10px;padding:10px 48px 10px 16px;justify-content:flex-start;font-size:13px}.sf-cartao{right:14px;left:14px;bottom:calc(14px + var(--sf-b,0px));width:auto}.sf-cartao .sf-tree{height:130px}.sf-cartao{padding:14px 18px 16px}.sf-cartao .sf-h{font-size:24px}.sf-cartao .sf-p{font-size:14px}}' +
    /* cartão com vídeo no celular: baixo, vídeo à esquerda e texto à direita */
    '@media (max-width:760px){.sf-cartao.sf-vid{left:12px;right:12px;bottom:calc(12px + var(--sf-b,0px));width:auto;padding:10px;border-radius:14px;display:grid;grid-template-columns:42% 1fr;column-gap:12px;align-content:center}.sf-vid .sf-vw{grid-row:1/5;margin:0;align-self:center;border-radius:9px}.sf-vid .sf-k,.sf-vid .sf-h,.sf-vid .sf-p,.sf-vid .sf-a{padding:0}.sf-vid .sf-k{font-size:11px;margin:4px 34px 6px 0}.sf-vid .sf-h{font-size:19px}.sf-vid .sf-p{font-size:13px;line-height:1.4;margin-top:4px}.sf-vid .sf-a{display:none}.sf-vid .sf-x{top:6px;right:6px}.sf-som{left:6px;top:6px;padding:8px}.sf-som span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}' +
    /* abertura */
    '.sf-veu{position:fixed;inset:0;z-index:9991;background:rgba(3,7,15,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:grid;place-items:center;padding:20px;animation:sfIn .4s ease both}' +
    '.sf-ab{position:relative;width:min(560px,100%);background:radial-gradient(ellipse 80% 60% at 50% 20%,#10264a,var(--n));border:1px solid rgba(30,164,255,.24);border-radius:22px;padding:28px 40px 34px;text-align:center;box-shadow:0 40px 120px rgba(0,0,0,.6);animation:sfRise .6s cubic-bezier(.2,.8,.2,1) .05s both}' +
    '.sf-ab .sf-tree{display:block;width:100%;height:260px;margin:0 auto 6px}.sf-ab .sf-h{font-size:44px}.sf-ab .sf-p{font-size:17px;max-width:30em;margin-inline:auto}' +
    '.sf-ent{margin-top:22px;display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:10px;border:1px solid var(--a);background:var(--a);color:#04121f;font:600 14px "IBM Plex Sans",sans-serif;cursor:pointer;transition:filter .15s,transform .1s}' +
    '.sf-ent:hover{filter:brightness(1.08)}.sf-ent:active{transform:scale(.97)}.sf-ent:focus-visible{outline:2px solid #fff;outline-offset:3px}' +
    '.sf-sai{animation:sfOut .28s ease forwards!important}@keyframes sfOut{to{opacity:0;transform:translateY(10px)}}' +
    '@media (prefers-reduced-motion:reduce){.sf-root *,.sf-root{animation:none!important;transition:none!important}}';

  function montar() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var wrap = document.createElement('div'); wrap.className = 'sf-root'; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', T.h);
    var xbtn = '<button type="button" class="sf-x" aria-label="' + T.x + '"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button>';
    var box;
    if (estilo === 'faixa') {
      wrap.innerHTML = '<div class="sf-faixa"><i></i><b>' + T.h + '</b><span>' + T.p + '</span>' + xbtn + '</div>';
      box = wrap.firstChild;
    } else if (estilo === 'abertura') {
      wrap.innerHTML = '<div class="sf-veu"><div class="sf-ab" role="dialog" aria-modal="true" aria-label="' + T.h + '">' + xbtn + arvore(320, 230) +
        '<p class="sf-k">' + T.k + '</p><h2 class="sf-h">' + T.h + '</h2><p class="sf-p">' + T.p + '</p><p class="sf-a">' + T.a + '</p>' +
        '<button type="button" class="sf-ent">' + T.b + '</button></div></div>';
      box = wrap.firstChild;
    } else {
      var VID = '/video/institucional/seeai-boas-festas-2026-cartao.mp4', calmo = false;
      wrap.innerHTML = '<div class="sf-cartao sf-vid">' + xbtn + '<div class="sf-vw"><video src="' + VID + '" poster="/video/institucional/seeai-boas-festas-2026-cartao.jpg" muted playsinline preload="metadata"' + (calmo ? ' controls' : ' autoplay') + ' aria-label="' + T.h + '"></video>' +
        (calmo ? '' : '<button type="button" class="sf-som" aria-pressed="false"><svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 6h3l4-3v10l-4-3H3z"/><path d="M12 5.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span>' + T.s + '</span></button>') + '</div><p class="sf-k">' + T.k + '</p><h2 class="sf-h">' + T.h + '</h2><p class="sf-p">' + T.p + '</p><p class="sf-a">' + T.a + '</p></div>';
      box = wrap.firstChild;
    }
    document.body.appendChild(wrap);
    var ck = document.getElementById('cookie-banner');
    function ajusta() { var v = ck && getComputedStyle(ck).display !== 'none' && ck.offsetHeight ? ck.offsetHeight : 0; wrap.style.setProperty('--sf-b', v + 'px'); }
    ajusta(); if (ck && window.ResizeObserver) new ResizeObserver(ajusta).observe(ck);
    if (ck) new MutationObserver(ajusta).observe(ck, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    function fechar() {
      try { localStorage.setItem(chave, dia); } catch (e) {}
      box.classList.add('sf-sai'); document.removeEventListener('keydown', esc);
      setTimeout(function () { wrap.remove(); }, 300);
    }
    function esc(e) { if (e.key === 'Escape') fechar(); }
    document.addEventListener('keydown', esc);
    wrap.querySelectorAll('.sf-x,.sf-ent').forEach(function (b) { b.addEventListener('click', fechar); });
    var v = wrap.querySelector('.sf-vw video'), sb = wrap.querySelector('.sf-som');
    if (v) { var tenta = function () { var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); }; tenta(); v.addEventListener('loadeddata', tenta, { once: true }); }
    if (v && sb) sb.addEventListener('click', function () { v.muted = !v.muted; if (!v.muted) { v.currentTime = v.ended ? 0 : v.currentTime; v.play(); } sb.setAttribute('aria-pressed', String(!v.muted)); sb.querySelector('span').textContent = v.muted ? T.s : T.m; });
    if (estilo === 'abertura') { box.addEventListener('click', function (e) { if (e.target === box) fechar(); }); var b = wrap.querySelector('.sf-ent'); if (b) b.focus({ preventScroll: true }); }
  }
  var espera = estilo === 'faixa' ? 300 : 1400;
  /* data-depois="seletor": espera o visitante passar desse trecho da página (ou 30 s) */
  var dep = !q && s && s.getAttribute('data-depois');
  function iniciar() {
    var alvo = dep && document.querySelector(dep);
    if (!alvo || !('IntersectionObserver' in window)) { setTimeout(montar, espera); return; }
    var feito = false, io, lim;
    function vai() { if (feito) return; feito = true; io.disconnect(); clearTimeout(lim); montar(); }
    lim = setTimeout(vai, 30000);
    io = new IntersectionObserver(function (es) { if (es[es.length - 1].intersectionRatio < 0.35) vai(); }, { threshold: [0, 0.35] });
    io.observe(alvo);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
