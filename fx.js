/* Efeitos de interação do site SEEAI */
(function(){
  try{
    var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
    var MAX=13;
    var lang=(document.documentElement.lang||'pt').slice(0,2);
    var label={en:'Back to top',es:'Volver arriba'}[lang]||'Voltar ao topo';

    /* tilt 3D + spotlight */
    document.querySelectorAll('.card, .product-card, .pain-item, .ex-target, .ex-feature, .roadmap-item, .objection, .ex-sec-item, .ex-artifact').forEach(function(c){
      c.classList.add('fx-card');
      if(reduce || !fine) return;
      var raf=null, lx=50, ly=50, rx=0, ry=0;
      c.addEventListener('pointermove', function(e){
        var r=c.getBoundingClientRect(); if(!r.width) return;
        var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
        lx=px*100; ly=py*100; rx=(0.5-py)*MAX*2; ry=(px-0.5)*MAX*2;
        if(raf) return;
        raf=requestAnimationFrame(function(){
          c.style.setProperty('--fx-x', lx.toFixed(1)+'%');
          c.style.setProperty('--fx-y', ly.toFixed(1)+'%');
          c.style.setProperty('transform','perspective(700px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) scale(1.035)','important');
          raf=null;
        });
      });
      c.addEventListener('pointerenter', function(){ c.classList.add('fx-on','fx-moving'); });
      c.addEventListener('pointerleave', function(){ c.classList.remove('fx-on','fx-moving'); c.style.removeProperty('transform'); });
    });

    /* scroll reveal: entra ao rolar, reanima ao voltar */
    if(!reduce && 'IntersectionObserver' in window){
      var sel=['h1','h2','h3','h4','p','ul','ol','figure','picture','img','video','table','form','blockquote','.badge',
        '[class*="card"]','[class*="bullets"]','[class*="cta-row"]','[class*="panel"]','[class*="item"]','[class*="screenshot"]','[class*="shot"]','[class*="slot"]','[class*="actions"]','[class*="btns"]','.btn','[class*="badge"]','.use-case',
        '.section-label','.section-title','.section-sub','.two-column > *','.viz-3d','.partners-title','.partners-track-wrapper'].join(',');
      var skip='header, footer, nav, .hero, .hero-stage, #cookie-banner, #fx-top, .whatsapp-float, dialog, [role="dialog"], .partners-track';
      var all=[].slice.call(document.querySelectorAll(sel)).filter(function(el){
        if(el.closest(skip)) return false;
        var cs=getComputedStyle(el); if(cs.position==='fixed'||cs.position==='sticky') return false;
        return true; });
      var set=new Set(all);
      var els=all.filter(function(el){ var p=el.parentElement; while(p){ if(set.has(p)) return false; p=p.parentElement; } return true; });
      els.forEach(function(el){
        var sib=[].slice.call(el.parentElement.children).filter(function(x){ return els.indexOf(x)>-1; });
        el.style.setProperty('--fx-d', (Math.max(0,sib.indexOf(el))%6*90)+'ms');
        el.classList.add('fx-reveal');
      });
      var io=new IntersectionObserver(function(es){ es.forEach(function(en){
        if(en.isIntersecting) en.target.classList.add('fx-in');
        else if(en.boundingClientRect.top>0) en.target.classList.remove('fx-in');
      }); }, {rootMargin:'0px 0px -6% 0px', threshold:0});
      els.forEach(function(el){ io.observe(el); });
    }

    /* menu de vidro ao rolar */
    var hd=document.querySelector('header');
    if(hd){ hd.classList.add('fx-hd'); var os=function(){ hd.classList.toggle('fx-glass', window.scrollY>40); }; addEventListener('scroll',os,{passive:true}); os(); }

    /* voltar ao topo */
    var bt=document.createElement('button'); bt.id='fx-top'; bt.type='button'; bt.setAttribute('aria-label',label); bt.title=label;
    bt.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(bt);
    var ts=function(){ bt.classList.toggle('fx-show', window.scrollY>600); }; addEventListener('scroll',ts,{passive:true}); ts();
    bt.addEventListener('click', function(){ window.scrollTo({top:0, behavior: reduce?'auto':'smooth'}); });
  }catch(e){}
})();
