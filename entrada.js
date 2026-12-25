/* Entrada da home: prende cada assunto do menu a um ponto da rede de luz */
(function(){
  var S=document.getElementById('top'),sv=S&&S.querySelector('.hr-fios'); if(!sv) return;
  var rs=[].slice.call(S.querySelectorAll('.hr-item')),gs=[].slice.call(sv.querySelectorAll('g')),pos=null,esc=null;
  /* pontos da rede na imagem parada (1600 x 860) */
  var FIXOS=[[1081,457],[1057,538],[970,584],[860,557],[785,526],[689,541],[588,516],[542,433]];
  function mede(){var B=S.getBoundingClientRect();pos={w:B.width,h:B.height,l:rs.map(function(r){var b=r.getBoundingClientRect(),d=r.classList.contains('dir');return{d:d,x:d?b.left-B.left-14:b.right-B.left+14,y:b.top-B.top+16}})}}
  /* ordem dos assuntos: esquerda em cima, direita em cima, esquerda embaixo, direita embaixo */
  function escolhe(p){var o=p.map(function(_,i){return i}).sort(function(a,b){return p[a][0]-p[b][0]}),n=o.length;
    function par(a,b){return p[a][1]<=p[b][1]?[a,b]:[b,a]} var e=par(o[0],o[1]),d=par(o[n-1],o[n-2]);return[e[0],d[0],e[1],d[1]]}
  function traca(p){if(!pos) mede();pos.l.forEach(function(l,j){var q=p[esc[j]],m=l.d?l.x-Math.min(60,(l.x-q[0])*.4):l.x+Math.min(60,(q[0]-l.x)*.4),x=q[0].toFixed(1),y=q[1].toFixed(1);
    gs[j].firstChild.setAttribute('d','M'+l.x+' '+l.y+'H'+m.toFixed(1)+'L'+x+' '+y);gs[j].lastChild.setAttribute('cx',x);gs[j].lastChild.setAttribute('cy',y)})}
  function parada(){mede();var k=Math.max(pos.w/1600,pos.h/860),p=FIXOS.map(function(q){return[(q[0]-800)*k+pos.w/2,(q[1]-430)*k+pos.h/2]});esc=escolhe(p);traca(p);esc=null;sv.style.opacity=1}
  var vivo=false;
  window.LUZREDE=function(m,api){
    if(innerWidth<1101) return;
    if(!api){vivo=false;parada();return}
    vivo=true; var o=Math.max(0,(m-.75)*4); sv.style.opacity=o; if(!o){esc=null;return}
    var p=api.nos().map(function(q){return api.proj(q.clone())}); if(!esc) esc=escolhe(p); traca(p);
  };
  function refaz(){pos=null;esc=null;if(!vivo&&innerWidth>1100) parada()}
  addEventListener('resize',refaz); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(refaz); refaz();
})();
