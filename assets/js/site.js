(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var y=$('#yr'); if(y) y.textContent=new Date().getFullYear();

/* Mobile menu */
var burger=$('#burger'), menu=$('#menu');
if(burger&&menu){
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
  $$('a',menu).forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');});});
}

/* Language choice is remembered for the redirect script */
$$('.lang a').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('wl-lang',a.getAttribute('data-lang'));}catch(e){}});});

/* The one dealt moment: the capacity figures underline themselves when they reach the screen */
var stats=$$('.capstat');
if(stats.length&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.6});
  stats.forEach(function(s){io.observe(s);});
}else{stats.forEach(function(s){s.classList.add('in');});}

/* Lightbox for photos */
var lb=$('#lb'); if(!lb) return;
var lbImg=$('#lbImg'), lbCap=$('#lbCap'), cur=0, last=null;
var items=$$('#gallery figure:not(.vid) img').concat($$('.machimg')).map(function(im){
  var fig=im.closest('figure'); var c=fig?fig.querySelector('figcaption'):null;
  return {el:im,src:im.currentSrc||im.src,alt:im.alt,cap:c?c.textContent:(im.getAttribute('data-cap')||'')};
});
function open(i){cur=(i+items.length)%items.length;lbImg.src=items[cur].src;lbImg.alt=items[cur].alt;lbCap.textContent=items[cur].cap;lb.classList.add('open');document.body.style.overflow='hidden';last=document.activeElement;$('.x',lb).focus();}
function close(){lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus();}
items.forEach(function(it,i){it.el.addEventListener('click',function(){open(i);});});
$('.x',lb).addEventListener('click',close);
$('.prev',lb).addEventListener('click',function(e){e.stopPropagation();open(cur-1);});
$('.next',lb).addEventListener('click',function(e){e.stopPropagation();open(cur+1);});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){
  if(!lb.classList.contains('open'))return;
  if(e.key==='Escape')close();
  if(e.key==='ArrowLeft')open(cur-1);
  if(e.key==='ArrowRight')open(cur+1);
});
})();
