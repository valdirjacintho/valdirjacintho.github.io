/* SEEAI Analytics — medição de visitas (Umami, servidor próprio, sem cookies).
   Carrega o coletor e registra os cliques e ações que importam. */
(function () {
  try {
    var HOST = 'https://analytics.seeaidata.com.br';
    var SITE = '85f88fbd-6818-4a59-9cd0-37d73f74795c';      // Site SEEAI
    var LANDING = '52603136-74b1-4f4e-b88f-9a8d8ba6b5ee';   // Landing SEEAI EXPLORE
    var path = location.pathname || '/';
    var id = /^\/explore(\/|$)/.test(path) ? LANDING : SITE;

    var s = document.createElement('script');
    s.defer = true; s.src = HOST + '/script.js';
    s.setAttribute('data-website-id', id);
    s.setAttribute('data-domains', 'seeaidata.com.br,www.seeaidata.com.br');
    document.head.appendChild(s);

    var queue = [];
    function track(name, data) {
      if (window.umami && typeof window.umami.track === 'function') { try { window.umami.track(name, data || {}); } catch (e) {} }
      else if (queue.length < 30) queue.push([name, data]);
    }
    s.addEventListener('load', function () { var q = queue.splice(0); q.forEach(function (x) { track(x[0], x[1]); }); });
    window.seeaiTrack = track;

    function txt(el) { return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60); }

    document.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('a, button');
      if (!el) return;
      var href = el.getAttribute('href') || '';
      var label = txt(el);
      var data = { texto: label, pagina: path };
      if (/wa\.me|whatsapp\.com/i.test(href)) return track('WhatsApp', data);
      if (/^mailto:/i.test(href)) return track('E-mail', data);
      if (/^tel:/i.test(href)) return track('Telefone', data);
      if (/explore\.seeaidata\.com\.br/i.test(href)) return track('Acessar SEEAI Explore', data);
      if (/i2\.seeaidata\.com\.br/i.test(href)) return track('Acessar SEEAI Data Hub i2', data);
      if (/linkedin\.com/i.test(href)) return track('LinkedIn', data);
      if (/youtube\.com|youtu\.be/i.test(href)) return track('YouTube', data);
      if (/instagram\.com/i.test(href)) return track('Instagram', data);
      if (el.matches('.watch-demo, .menu-demo, [data-video], .media-video, .media-video *') || /demonstra|demo/i.test(label)) return track('Demonstração', data);
      if ((el.hasAttribute('hreflang') || /(^|\/)index-(en|es)\.html|-(en|es)\.html$/.test(href)) && el.closest('.lang-switch, .lang, [class*="lang"]')) return track('Idioma', { idioma: href, pagina: path });
      if (el.matches('.btn, .pill, .explore-cta, [class*="cta"], button[type="submit"]')) return track('Botão', data);
      if (/^https?:\/\//i.test(href) && href.indexOf(location.host) < 0) return track('Link externo', { destino: href.slice(0, 120), pagina: path });
    }, true);

    document.addEventListener('submit', function (e) {
      var f = e.target; if (!f || f.tagName !== 'FORM') return;
      track('Contato enviado', { formulario: (f.className || f.id || 'form').toString().slice(0, 40), pagina: path });
    }, true);

    var seen = {};
    document.addEventListener('play', function (e) {
      var v = e.target; if (!v || v.tagName !== 'VIDEO') return;
      var src = (v.currentSrc || v.getAttribute('src') || '').split('/').pop().slice(0, 80);
      if (v.muted && v.autoplay) return;           // ignora vídeos de fundo
      if (seen[src]) return; seen[src] = 1;
      track('Vídeo assistido', { video: src, pagina: path });
    }, true);

    var marks = [50, 90], hit = {};
    addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - innerHeight; if (h < 400) return;
      var p = Math.round(scrollY / h * 100);
      marks.forEach(function (m) { if (p >= m && !hit[m]) { hit[m] = 1; track('Rolagem ' + m + '%', { pagina: path }); } });
    }, { passive: true });
  } catch (e) {}
})();
