/* Data Hub: liga a cena em isometria à rolagem. A cena (bases-iso-3d.js) só é baixada quando a seção se aproxima. */
(function(){
  var S=document.querySelector('.bi-sec');if(!S)return;
  var r=S.querySelector('.bi-rola'),q=S.querySelector('.bi'),c=q.querySelector('canvas'),z=q.querySelector('.bi-pz'),et=[].slice.call(S.querySelectorAll('.bi-et li')),A=null,L=[0,.34,.66,1.0001];
  var tem=false;try{var t=document.createElement('canvas');tem=!!(window.WebGL2RenderingContext&&t.getContext('webgl2'))}catch(e){}
  if(!tem)return;
  S.classList.add('bi-viva');
  function topo(){var h=document.querySelector('header');S.style.setProperty('--bi-topo',(h?Math.round(h.getBoundingClientRect().height):0)+'px')}
  function medida(){var b=r.getBoundingClientRect(),p=r.querySelector('.bi-preso').offsetHeight,t=parseFloat(S.style.getPropertyValue('--bi-topo'))||0;return{y:b.top-t,l:Math.max(1,b.height-p)}}
  function passo(){var m=medida(),p=Math.min(1,Math.max(0,-m.y/m.l));if(A)A.rola(Math.min(1,p*1.06));et.forEach(function(e,i){e.classList.toggle('on',p>=L[i]&&p<L[i+1]);e.firstElementChild.style.setProperty('--k',Math.min(1,Math.max(0,(p-L[i])/(L[i+1]-L[i]))).toFixed(3))})}
  var ag=0;function pede(){if(!ag)ag=requestAnimationFrame(function(){ag=0;passo()})}
  if(window.ResizeObserver){var hd=document.querySelector('header');hd&&new ResizeObserver(function(){topo();pede()}).observe(hd)}
  topo();passo();addEventListener('scroll',pede,{passive:true});addEventListener('resize',function(){topo();pede()});
  et.forEach(function(e,i){e.firstElementChild.addEventListener('click',function(){var m=medida();scrollTo({top:scrollY+m.y+m.l*[.30,.62,1][i],behavior:'smooth'})})});
  z.addEventListener('click',function(){if(!A)return;A.para=!A.para;z.setAttribute('aria-pressed',A.para);z.setAttribute('aria-label',A.para?z.dataset.toca:z.dataset.pausa)});
  function falha(){S.classList.remove('bi-viva')}
  function liga(){var s=document.createElement('script');s.src='/bases-iso-3d.js?v=20261228b';s.onerror=falha;s.onload=function(){
    var P=[['NOVAVIDA_TI'],['SHADOWDRAGON'],['Sherlockeye'],['Logo_OALAI_bom'],['PH3A',1],['HEXCOV'],['Aimart-Credilink-logo-transparente'],['BIGDATA_CORP']].map(function(p){return{src:'/img/'+p[0]+'.png',tons:!!p[1]}});
    SEEAIVivo.isometria(c,P,'/img/seeai-eye.png',{leve:matchMedia('(max-width:900px),(pointer:coarse)').matches}).then(function(a){if(!a)return falha();A=S._cena=a;q.classList.add('on');try{if(localStorage.getItem('seeai-movimento')==='0')z.click()}catch(e){}passo()},falha)};document.head.appendChild(s)}
  var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){o.disconnect();liga()}},{rootMargin:'1200px 0px'});o.observe(S);
})();
