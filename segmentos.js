/* Segmentos: cada setor da lista fica ligado à digital */
(function(){var S=document.getElementById('segmentos'),sv=S&&S.querySelector('.seg-fios');if(!sv)return;
var ls=[].slice.call(S.querySelectorAll('.seg-lado li')),ps=ls.map(function(){var p=document.createElementNS('http://www.w3.org/2000/svg','path');sv.appendChild(p);return p});
function traca(){if(innerWidth<1101)return;var B=S.getBoundingClientRect(),cx=B.width/2,cy=B.height*.576,rx=B.height*.176,ry=B.height*.247;
['','dir'].forEach(function(l){var g=ls.filter(function(e){return e.closest('.seg-lado').classList.contains('dir')===!!l});g.forEach(function(e,i){var r=document.createRange();r.selectNodeContents(e);var b=r.getBoundingClientRect(),y=e.offsetHeight/2;for(var o=e;o&&o!==S;o=o.offsetParent)y+=o.offsetTop;var x=l?b.left-B.left-12:b.right-B.left+12,a=(g.length>1?i/(g.length-1)-.5:0)*1.75,s=l?1:-1,ex=cx+s*rx*Math.cos(a),ey=cy+ry*Math.sin(a),m=l?cx+rx+70:cx-rx-70;
ps[ls.indexOf(e)].setAttribute('d','M'+x.toFixed(1)+' '+y.toFixed(1)+'H'+m.toFixed(1)+'L'+ex.toFixed(1)+' '+ey.toFixed(1))})})}
ls.forEach(function(e,i){e.addEventListener('pointerenter',function(){e.classList.add('on');ps[i].classList.add('on')});e.addEventListener('pointerleave',function(){e.classList.remove('on');ps[i].classList.remove('on')})});
addEventListener('resize',traca);document.fonts&&document.fonts.ready.then(traca);traca()})();
