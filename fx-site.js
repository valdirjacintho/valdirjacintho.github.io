/* Efeitos de interação do site SEEAI */
(function(){
  try{
    var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
    var MAX=13;
    var lang=(document.documentElement.lang||'pt').slice(0,2);
    var label={en:'Back to top',es:'Volver arriba'}[lang]||'Voltar ao topo';

    /* tilt 3D + spotlight com molas (apple-design: interrompível, parte do valor atual, sem quique) */
    var TAU=Math.PI*2;
    function spring(resp, zeta){ var k=Math.pow(TAU/resp,2), c=2*TAU*zeta/resp; return {k:k,c:c}; }
    var SP=spring(0.35,1.0);
    document.querySelectorAll('.card, .product-card, .pain-item, .ex-target, .ex-feature, .roadmap-item, .objection, .ex-sec-item, .ex-artifact').forEach(function(c){
      c.classList.add('fx-card');
      if(reduce || !fine) return;
      var st={rx:0,ry:0,s:1}, vel={rx:0,ry:0,s:0}, tg={rx:0,ry:0,s:1}, raf=null, last=0, hover=false, down=false;
      function tick(t){
        var dt=Math.min(0.064,(t-(last||t))/1000)||0.016; last=t;
        var steps=Math.ceil(dt/0.008), h=dt/steps, moving=false;
        for(var i=0;i<steps;i++){ for(var key in st){ var a=-SP.k*(st[key]-tg[key])-SP.c*vel[key]; vel[key]+=a*h; st[key]+=vel[key]*h; } }
        for(var k2 in st){ if(Math.abs(st[k2]-tg[k2])>0.0005||Math.abs(vel[k2])>0.001) moving=true; }
        if(moving || hover){
          c.style.setProperty('transform','perspective(700px) rotateX('+st.rx.toFixed(3)+'deg) rotateY('+st.ry.toFixed(3)+'deg) scale('+st.s.toFixed(4)+')','important');
        }
        if(moving){ raf=requestAnimationFrame(tick); }
        else { raf=null; last=0; if(!hover) c.style.removeProperty('transform'); }
      }
      function kick(){ if(!raf){ last=0; raf=requestAnimationFrame(tick); } }
      c.addEventListener('pointermove', function(e){
        var r=c.getBoundingClientRect(); if(!r.width) return;
        var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
        c.style.setProperty('--fx-x', (px*100).toFixed(1)+'%');
        c.style.setProperty('--fx-y', (py*100).toFixed(1)+'%');
        tg.rx=(0.5-py)*MAX*2; tg.ry=(px-0.5)*MAX*2; tg.s=down?1.005:1.035; kick();
      });
      c.addEventListener('pointerenter', function(){ hover=true; c.classList.add('fx-on'); tg.s=1.035; kick(); });
      c.addEventListener('pointerleave', function(){ hover=false; down=false; c.classList.remove('fx-on'); tg.rx=0; tg.ry=0; tg.s=1; kick(); });
      /* resposta no pointer-down, não no clique */
      c.addEventListener('pointerdown', function(){ down=true; tg.s=1.005; kick(); });
      c.addEventListener('pointerup', function(){ down=false; tg.s=hover?1.035:1; kick(); });
    });

    /* scroll reveal: entra ao rolar, uma vez só. Vale também para quem tem as animações do sistema desligadas mas ligou o movimento no site */
    var mov=false; try{ mov=localStorage.getItem('seeai-movimento')==='1'; }catch(e){}
    if(reduce && mov) document.documentElement.classList.add('fx-mov');
    if((!reduce || mov) && 'IntersectionObserver' in window){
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
        if(en.isIntersecting || en.boundingClientRect.top<0){ en.target.classList.add('fx-in'); io.unobserve(en.target); }
      }); }, {rootMargin:'0px 0px 0px 0px', threshold:0});
      var ioC=new IntersectionObserver(function(es){ es.forEach(function(en){
        if(en.isIntersecting || en.boundingClientRect.top<0){ en.target.classList.add('fx-in'); ioC.unobserve(en.target); }
      }); }, {rootMargin:'0px 0px -14% 0px', threshold:0});
      /* seções com figura 3D: os textos entram em sequência quando a seção chega à altura dos olhos */
      var largo=matchMedia('(min-width:1101px)').matches;
      var ioS=new IntersectionObserver(function(es){ es.forEach(function(en){
        if(!en.isIntersecting && en.boundingClientRect.top>=0) return; ioS.unobserve(en.target);
        en.target.querySelectorAll('.faixa-txt .fx-reveal').forEach(function(x){ x.classList.add('fx-in'); });
      }); }, {rootMargin:'0px 0px -45% 0px', threshold:0});
      var secs=new Set();
      els.forEach(function(el){ var f=el.closest('.faixa-txt'); if(!f){ io.observe(el); return; }
        el.classList.add('fx-calmo'); if(largo) secs.add(f.closest('.faixa-3d')); else ioC.observe(el); });
      secs.forEach(function(x){ ioS.observe(x); });
      /* num salto (menu, tecla End), mostra também o que ficou para trás */
      var ped=false, passou=function(){ ped=false; els=els.filter(function(el){
        if(el.classList.contains('fx-in')) return false;
        if(el.offsetParent && el.getBoundingClientRect().bottom<0){ el.classList.add('fx-in'); io.unobserve(el); return false; }
        return true; }); if(!els.length) removeEventListener('scroll',rola); };
      var rola=function(){ if(!ped){ ped=true; requestAnimationFrame(passou); } };
      addEventListener('scroll',rola,{passive:true});
    }

    /* a gaveta do menu sai de dentro do <header>: o desfoque do vidro (backdrop-filter) prendia o fixed ao cabeçalho */
    ['.nav-mobile','.nav-overlay'].forEach(function(q){ var el=document.querySelector('header '+q); if(el) document.body.appendChild(el); });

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
