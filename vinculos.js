/* SEEAI — "Dados que viram vínculos": animação do quadro Visão SEEAI.
   Fragmentos de fontes diferentes se juntam em entidades, a rede se forma
   e um único vínculo acende em vermelho. Desenho em canvas, sem imagens. */
(function () {
  var canvas = document.querySelector('canvas.vision-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var lang = (document.documentElement.lang || 'pt').slice(0, 2);
  var T = {
    pt: { p: 'Pessoa', e: 'Empresa', c: 'Conta', a: 'Endereço', v: 'Veículo', p2: 'Pessoa', cap: 'o vínculo que importa' },
    en: { p: 'Person', e: 'Company', c: 'Account', a: 'Address', v: 'Vehicle', p2: 'Person', cap: 'the link that matters' },
    es: { p: 'Persona', e: 'Empresa', c: 'Cuenta', a: 'Dirección', v: 'Vehículo', p2: 'Persona', cap: 'el vínculo que importa' }
  }[lang] || null;
  if (!T) T = { p: 'Pessoa', e: 'Empresa', c: 'Conta', a: 'Endereço', v: 'Veículo', p2: 'Pessoa', cap: 'o vínculo que importa' };

  var W = 480, H = 270, LOOP = 12.5;
  var C = { bg: '#0b1322', grid: 'rgba(150,175,215,.05)', faint: 'rgba(150,175,215,.18)', line: 'rgba(150,175,215,.32)',
            text: '#c4d1e6', muted: '#7d8ca6', blue: '#1ea4ff', red: '#e6323a', node: '#16233a', ring: 'rgba(196,209,230,.55)' };
  var mono = '"IBM Plex Mono", ui-monospace, Menlo, monospace';
  var sans = '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif';

  var E = [
    { id: 'p',  x: 120, y: 112, k: T.p, lp: 'l' },
    { id: 'e',  x: 262, y: 70,  k: T.e, lp: 't' },
    { id: 'c',  x: 372, y: 150, k: T.c },
    { id: 'a',  x: 212, y: 190, k: T.a },
    { id: 'v',  x: 78,  y: 212, k: T.v },
    { id: 'p2', x: 408, y: 64,  k: T.p2, lp: 't' }
  ];
  var byId = {}; E.forEach(function (n) { byId[n.id] = n; });
  var F = [
    { t: 'CPF ***.482.117-**',       to: 'p',  x: 34,  y: 38 },
    { t: '+55 11 9****-2210',        to: 'p',  x: 22,  y: 150 },
    { t: 'CNPJ 31.***.***/0001-**',  to: 'e',  x: 176, y: 24 },
    { t: 'contato@****.com.br',      to: 'e',  x: 300, y: 108 },
    { t: 'TED R$ 48.300,00',         to: 'c',  x: 356, y: 238 },
    { t: 'Ag. 0291 · CC 7***-1',     to: 'c',  x: 330, y: 196 },
    { t: 'Rua Itapura, 1.204',       to: 'a',  x: 150, y: 246 },
    { t: 'FQX-4D21',                 to: 'v',  x: 20,  y: 256 },
    { t: 'CPF ***.903.551-**',       to: 'p2', x: 318, y: 22 }
  ];
  var L = [['p','a'],['e','a'],['p','v'],['e','c'],['c','p2'],['e','p2']];
  var PATH = [['p','a'],['a','e']];

  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var N = [];
  for (var i = 0; i < 34; i++) N.push({ x: 14 + rnd() * (W - 28), y: 14 + rnd() * (H - 28), d: rnd() });
  var NL = [];
  N.forEach(function (n, i) {
    var best = null, bd = 1e9;
    N.forEach(function (m, j) { if (i !== j) { var d = (n.x - m.x) * (n.x - m.x) + (n.y - m.y) * (n.y - m.y); if (d < bd) { bd = d; best = j; } } });
    NL.push([i, best]);
    var near = null, nd = 1e9;
    E.forEach(function (e) { var d = (n.x - e.x) * (n.x - e.x) + (n.y - e.y) * (n.y - e.y); if (d < nd) { nd = d; near = e; } });
    if (nd < 95 * 95) NL.push([i, near]);
  });

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(t, a, b) { return clamp((t - a) / (b - a)); }
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function lerp(a, b, k) { return a + (b - a) * k; }

  function line(x1, y1, x2, y2, k, color, w) {
    if (k <= 0) return;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, k), lerp(y1, y2, k)); ctx.stroke();
  }

  function draw(t) {
    var fade = 1 - seg(t, LOOP - .9, LOOP);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var s = canvas.width / W;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    for (var gx = 0; gx <= W; gx += 24) { ctx.beginPath(); ctx.moveTo(gx + .5, 0); ctx.lineTo(gx + .5, H); ctx.stroke(); }
    for (var gy = 0; gy <= H; gy += 24) { ctx.beginPath(); ctx.moveTo(0, gy + .5); ctx.lineTo(W, gy + .5); ctx.stroke(); }
    ctx.globalAlpha = fade;

    // rede ao fundo
    var bg = ease(seg(t, 3.6, 6));
    NL.forEach(function (l, i) {
      var a = N[l[0]], b = typeof l[1] === 'number' ? N[l[1]] : l[1];
      line(a.x, a.y, b.x, b.y, clamp(bg * 1.4 - (i % 7) * .06), C.faint, .6);
    });
    N.forEach(function (n) {
      var k = clamp(bg * 1.3 - n.d * .3); if (k <= 0) return;
      ctx.globalAlpha = fade * k; ctx.fillStyle = C.ring;
      ctx.beginPath(); ctx.arc(n.x, n.y, 1.4, 0, 6.283); ctx.fill();
    });
    ctx.globalAlpha = fade;

    // ligações entre entidades
    L.forEach(function (l, i) {
      var a = byId[l[0]], b = byId[l[1]];
      line(a.x, a.y, b.x, b.y, ease(seg(t, 3.2 + i * .28, 4.2 + i * .28)), C.line, 1);
    });

    // caminho investigativo em azul
    PATH.forEach(function (l, i) {
      var a = byId[l[0]], b = byId[l[1]];
      line(a.x, a.y, b.x, b.y, ease(seg(t, 6.2 + i * .7, 6.9 + i * .7)), C.blue, 1.8);
    });

    // o vínculo que importa
    var rk = ease(seg(t, 7.8, 8.8));
    if (rk > 0) {
      var e0 = byId.e, c0 = byId.c;
      line(e0.x, e0.y, c0.x, c0.y, rk, C.red, 2.2);
    }

    // entidades
    E.forEach(function (e, i) {
      var k = ease(seg(t, 2.2 + i * .12, 3.2 + i * .12)); if (k <= 0) return;
      var hot = (e.id === 'e' || e.id === 'c') && rk >= 1;
      var onPath = t > 6.2 && (e.id === 'p' || e.id === 'a' || e.id === 'e');
      ctx.globalAlpha = fade * k;
      ctx.fillStyle = C.node; ctx.beginPath(); ctx.arc(e.x, e.y, 9 * k, 0, 6.283); ctx.fill();
      ctx.strokeStyle = hot ? C.red : onPath ? C.blue : C.ring; ctx.lineWidth = hot ? 2 : 1.2; ctx.stroke();
      ctx.fillStyle = hot ? C.red : onPath ? C.blue : C.text;
      ctx.beginPath(); ctx.arc(e.x, e.y, 2.6 * k, 0, 6.283); ctx.fill();
      ctx.fillStyle = C.text; ctx.font = '500 11px ' + sans;
      var tw = ctx.measureText(e.k).width, tx, ty;
      if (e.lp === 'l') { tx = e.x - 15 - tw; ty = e.y + 4; }
      else if (e.lp === 't') { tx = e.x - tw / 2; ty = e.y - 16; }
      else { tx = e.x - tw / 2; ty = e.y + 23; }
      ctx.fillStyle = C.bg; ctx.fillRect(tx - 3, ty - 10, tw + 6, 14);
      ctx.fillStyle = C.text; ctx.textAlign = 'left'; ctx.fillText(e.k, tx, ty);
    });
    ctx.globalAlpha = fade;

    // fragmentos de dados se juntando
    F.forEach(function (f, i) {
      var inK = seg(t, .2 + i * .14, .8 + i * .14);
      var mv = ease(seg(t, 2 + i * .06, 3.3 + i * .06));
      if (inK <= 0 || mv >= 1) return;
      var e = byId[f.to], x = lerp(f.x, e.x, mv), y = lerp(f.y, e.y, mv);
      ctx.globalAlpha = fade * inK * (1 - mv);
      ctx.font = '11px ' + mono; ctx.textAlign = 'left'; ctx.fillStyle = C.text;
      var w = ctx.measureText(f.t).width;
      ctx.fillStyle = 'rgba(22,35,58,.92)'; ctx.fillRect(x - 5, y - 11, w + 10, 16);
      ctx.strokeStyle = 'rgba(150,175,215,.28)'; ctx.lineWidth = 1; ctx.strokeRect(x - 5.5, y - 11.5, w + 11, 17);
      ctx.fillStyle = C.text; ctx.fillText(f.t, x, y + 1);
    });
    ctx.globalAlpha = fade;

    // legenda
    var ck = seg(t, 8.8, 9.6);
    if (ck > 0) {
      ctx.globalAlpha = fade * ck;
      ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(20, H - 20, 3.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = C.text; ctx.font = '500 12px ' + sans; ctx.textAlign = 'left';
      ctx.fillText(T.cap, 30, H - 16);
    }
    ctx.globalAlpha = 1;
  }

  function size() {
    var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, Math.round(r.width * dpr));
    if (canvas.width !== w) { canvas.width = w; canvas.height = Math.round(w * H / W); }
  }

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start = null, running = false, visible = true, raf = 0;
  function frame(now) {
    if (start === null) start = now;
    draw(((now - start) / 1000) % LOOP);
    raf = requestAnimationFrame(frame);
  }
  function play() { if (running || reduce) return; running = true; start = null; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  size(); draw(reduce ? 10.5 : 0);
  window.addEventListener('resize', function () { size(); if (!running) draw(10.5); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (en) { visible = en.isIntersecting; if (visible) play(); else stop(); }); }).observe(canvas);
  } else play();
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (visible) play(); });
  window.seeaiVinculosDraw = draw; // usado para capturas de teste
})();
