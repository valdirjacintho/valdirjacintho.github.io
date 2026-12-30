/* SEEAI EXPLORE: logo animado da abertura (bússola em X).
   A bússola deita, procura na rede, acha a direção e volta de frente como o logo;
   o braço vermelho acende o vínculo encontrado. Depois de alguns segundos, procura de novo.
   De frente, forma e cores são exatamente as do logo aprovado.
   Fundo claro: data-fundo="claro" no elemento, ou data-seeai-theme="light" no <html> (tema do sistema).
   Canvas 2D, sem bibliotecas. Pausa fora da tela e com a aba oculta.
   Anima sempre (logo da marca), mesmo com "reduzir movimento" ligado no sistema. */
(() => {
  const host = document.querySelector('[data-bussola]');
  const canvas = host && host.querySelector('canvas');
  const ctx = canvas && canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;

  const { sin, cos, PI, min, max, hypot, abs } = Math;
  const VAO = 1.5;               // o canvas é 1,5 vez a caixa do símbolo (ver CSS)
  const CICLO = 11;              // segundos entre uma busca e outra
  const VERM = [[153, 0, 0], [230, 0, 0]];
  const ESCURO = { azul: [[20, 102, 192], [93, 180, 245]], linha: [93, 160, 225], ponto: [120, 190, 245], acha: [255, 64, 64], calma: [5, 13, 31], forca: 1 };
  const LIMPO = { azul: [[13, 74, 150], [58, 148, 224]], linha: [30, 90, 160], ponto: [30, 100, 180], acha: [215, 0, 0], calma: [255, 255, 255], forca: 1.35 };
  const tema = () => (host.dataset.fundo === 'claro' || document.documentElement.dataset.seeaiTheme === 'light' ? LIMPO : ESCURO);
  const rgb = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const clamp = (v, a, b) => max(a, min(b, v));

  /* símbolo: quatro braços iguais, cada um com duas facetas de cada lado.
     x para a direita, y para baixo, z para quem olha; medidas do SVG do logo (centro em 50,50) */
  const ALT = 13, vales = [[0, -13], [13, 0], [0, 13], [-13, 0]];
  const pontas = [[47, -47, 0, 1], [47, 47, 1, 2], [-47, 47, 2, 3], [-47, -47, 3, 0]];
  const facetas = [];
  pontas.forEach(([px, py, a, b], k) => [a, b].forEach((v) => [1, -1].forEach((lado) => {
    const C = [0, 0, ALT * lado], P = [px, py, 0], V = [vales[v][0], vales[v][1], 0];
    const u = P.map((n, i) => n - C[i]), w = V.map((n, i) => n - C[i]);
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const m = hypot(...n) * (n[2] * lado < 0 ? -1 : 1);
    n = n.map((q) => q / m);
    facetas.push({ pts: [C, P, V], n, verm: k === 0 });
  })));
  const CLARO = max(...facetas.filter((f) => f.n[2] > 0).map((f) => -f.n[1]));

  /* rede: pontos em uma esfera, sempre os mesmos */
  const N = 64, nos = [], arestas = [], viz = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963, d = 0.93 + 0.07 * sin(i * 7.3);
    nos.push([cos(t) * r * d, y * d, sin(t) * r * d]); viz.push([]);
  }
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    if (hypot(...nos[i].map((q, k) => q - nos[j][k])) < 0.44) { arestas.push([i, j]); viz[i].push(j); viz[j].push(i); }
  }

  /* gira no próprio plano (g), depois inclina (p) e vira (y) */
  const gira = ([x, y, z], g, p, v) => {
    let a = x * cos(g) - y * sin(g), b = x * sin(g) + y * cos(g), c = z;
    [b, c] = [b * cos(p) - c * sin(p), b * sin(p) + c * cos(p)];
    return [a * cos(v) + c * sin(v), b, -a * sin(v) + c * cos(v)];
  };

  let w = 0, dpr = 1, U = 1, t, giro, incl, vira, achou, alvo, rota, mouse = [0, 0];
  const buscas = [[2.5, -1.2], [-2.2, 1.0], [1.7, -2.6]];
  const inicio = () => {
    t = 0; achou = -1; rota = []; alvo = 0;
    giro = [-3.9, 0]; incl = [1.2, 0]; vira = [-0.5, 0];
  };
  const mola = (s, destino, om, zeta, dt) => {
    s[1] += (om * om * (destino - s[0]) - 2 * zeta * om * s[1]) * dt; s[0] += s[1] * dt;
  };
  const projNo = (i) => {
    const q = gira(nos[i], 0, 0.35 + vira[0] * 0.15, t * 0.06 + 0.6), k = 3 / (3 - q[2]);
    return [q[0] * U * 66 * k, q[1] * U * 66 * k, q[2]];
  };

  function passo(dt) {
    t += dt;
    const n = Math.floor(t / CICLO), c = t - n * CICLO;
    let procura = c < 1.3;
    if (n) { // novas buscas: olha para um lado, para o outro e volta
      const [a, b] = buscas[(n - 1) % buscas.length];
      alvo = c < 1.05 ? a : c < 2.1 ? b : 0;
      procura = c < 2.7;
    }
    if (procura) achou = -1;
    mola(giro, alvo, 5, alvo ? 0.62 : 0.3, dt);
    mola(incl, procura ? 0.98 : -0.1 + 0.13 * sin(t * 0.62) + mouse[1] * 0.3, procura ? 5 : 3.2, 0.85, dt);
    mola(vira, procura ? 0.18 : 0.24 * sin(t * 0.47 + 0.4) + mouse[0] * 0.45, 3.4, 0.9, dt);
    if (!procura && achou < 0 && abs(giro[0]) < 0.05 && abs(giro[1]) < 0.35) {
      achou = 0;
      // o ponto da rede mais perto da ponta vermelha, e dele um caminho para fora
      const perto = nos.map((_, i) => [i, projNo(i)]).filter(([, q]) => q[2] > -0.35)
        .sort((a, b) => hypot(a[1][0] - 52 * U, a[1][1] + 52 * U) - hypot(b[1][0] - 52 * U, b[1][1] + 52 * U));
      const fora = (i) => { const q = projNo(i); return hypot(q[0], q[1]) - q[1] * 0.7; }; // sobe pela borda, longe do símbolo e do nome
      rota = [perto[0][0]];
      for (let k = 0; k < 3; k++) {
        const prox = viz[rota[k]].filter((j) => !rota.includes(j)).sort((a, b) => fora(b) - fora(a))[0];
        if (prox === undefined) break; rota.push(prox);
      }
    }
    if (achou >= 0) achou += dt;
  }

  function desenha() {
    const T = tema();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, w); ctx.translate(w / 2, w / 2);
    ctx.lineCap = ctx.lineJoin = 'round';
    const entra = clamp(t / 0.9, 0, 1), fino = max(0.6, U * 0.5), P = nos.map((_, i) => projNo(i));

    /* para onde aponta o braço vermelho agora: a rede responde a ele */
    const pv = gira([47, -47, 0], giro[0], incl[0], vira[0]), ap = hypot(pv[0], pv[1]) || 1;
    const luz = P.map((q) => {
      const r = hypot(q[0], q[1]) || 1, c = (q[0] * pv[0] + q[1] * pv[1]) / (r * ap);
      return achou < 0 ? max(0, (c - 0.8) / 0.2) : 0;
    });
    ctx.lineWidth = fino;
    for (const [i, j] of arestas) {
      const a = P[i], b = P[j], f = (a[2] + b[2]) / 2, al = (0.1 + (f + 1) * 0.1 + (luz[i] + luz[j]) * 0.22) * entra;
      ctx.strokeStyle = rgba(T.linha, al * T.forca); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    P.forEach((q, i) => {
      ctx.fillStyle = rgba(T.ponto, T.forca * (0.2 + (q[2] + 1) * 0.24 + luz[i] * 0.4) * entra);
      ctx.beginPath(); ctx.arc(q[0], q[1], (i % 9 === 4 ? 1.7 : 1.05) * U * (1 + luz[i] * 0.6), 0, 7); ctx.fill();
    });

    /* fundo calmo atrás do símbolo, para ele não disputar com a rede nem com o vídeo */
    const s = ctx.createRadialGradient(0, 0, 0, 0, 0, 46 * U);
    s.addColorStop(0, rgba(T.calma, 0.8)); s.addColorStop(1, rgba(T.calma, 0));
    ctx.fillStyle = s; ctx.beginPath(); ctx.arc(0, 0, 46 * U, 0, 7); ctx.fill();

    /* símbolo */
    const esc = U * (0.72 + 0.28 * (1 - (1 - entra) ** 3)), proj = (q) => { const k = 330 / (330 - q[2]); return [q[0] * esc * k, q[1] * esc * k]; };
    ctx.globalAlpha = clamp(t / 0.35, 0, 1);
    facetas.map((f) => ({ f, n: gira(f.n, giro[0], incl[0], vira[0]), luz: gira(f.n, giro[0], incl[0] * 0.35, vira[0])[1], q: f.pts.map((p) => gira(p, giro[0], incl[0], vira[0])) }))
      .filter((o) => o.n[2] > 0.004)
      .sort((a, b) => a.q[1][2] + a.q[2][2] - b.q[1][2] - b.q[2][2])
      .forEach(({ f, luz: ny, q }) => {
        // luz vinda de cima; de frente, 0 e 1 dão exatamente as duas cores do logo
        const l = (-ny / CLARO + 1) / 2, m = clamp(l, 0, 1), br = clamp((l - 1) * 0.5, 0, 0.45), es = clamp(1 + l * 0.35, 0.6, 1);
        const cor = f.verm ? VERM : T.azul;
        ctx.fillStyle = ctx.strokeStyle = rgb(cor[0].map((c, i) => { const v = (c + (cor[1][i] - c) * m) * (l < 0 ? es : 1); return v + (255 - v) * br; }));
        ctx.lineWidth = 0.5;
        ctx.beginPath(); q.map(proj).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    ctx.globalAlpha = 1;

    /* vínculo encontrado: sai da ponta vermelha e corre pela rede */
    if (achou >= 0) {
      const fim = t % CICLO > CICLO - 0.8 ? (CICLO - (t % CICLO)) / 0.8 : 1;
      const cam = [proj(pv), ...rota.map((i) => P[i])];
      let resto = achou * 2.6;
      ctx.lineWidth = max(1.1, U * 0.95); ctx.strokeStyle = rgba(T.acha, 0.9 * fim);
      for (let k = 0; k < cam.length - 1 && resto > 0; k++, resto--) {
        const a = cam[k], b = cam[k + 1], e = min(1, resto), x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(x, y); ctx.stroke();
        if (e === 1) {
          const nasce = clamp(resto - 1, 0, 1);
          ctx.fillStyle = rgba(T.acha, (1 - nasce) * 0.4 * fim); ctx.beginPath(); ctx.arc(b[0], b[1], (2 + nasce * 6) * U, 0, 7); ctx.fill();
          ctx.fillStyle = rgba(T.acha, fim); ctx.beginPath(); ctx.arc(b[0], b[1], 2.1 * U, 0, 7); ctx.fill();
        }
      }
    }
  }

  const mede = () => {
    w = canvas.clientWidth; dpr = min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(w * dpr); U = w / VAO / 100;
  };
  let id = 0, antes = 0, naTela = true;
  const avanca = (s) => { for (; s > 0; s -= 1 / 120) passo(min(s, 1 / 120)); };
  const quadro = (agora) => { avanca(min((agora - antes) / 1000, 0.05)); antes = agora; desenha(); id = requestAnimationFrame(quadro); };
  const liga = () => {
    cancelAnimationFrame(id); id = 0;
    if (naTela && !document.hidden) { antes = performance.now(); id = requestAnimationFrame(quadro); }
  };

  inicio(); mede(); desenha(); host.classList.add('is-animated'); liga();
  new ResizeObserver(() => { mede(); desenha(); }).observe(canvas);
  document.addEventListener('visibilitychange', liga);
  new IntersectionObserver(([e]) => { naTela = e.isIntersecting; liga(); }).observe(host);
  if (matchMedia('(pointer:fine)').matches) addEventListener('pointermove', (e) => {
    const b = host.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
    const perto = max(0, 1 - hypot(x, y) / 520);   // só reage com o mouse por perto
    mouse = [clamp(x / 160, -1, 1) * perto, clamp(-y / 160, -1, 1) * perto];
  }, { passive: true });
  // recomeça a entrada; com um número, para no segundo pedido (usado na conferência)
  host.addEventListener('bussola', (e) => {
    inicio(); if (e.detail == null) return liga();
    cancelAnimationFrame(id); avanca(e.detail); desenha();
  });
})();
