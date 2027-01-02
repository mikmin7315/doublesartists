'use strict';
(()=>{
const $=s=>document.querySelector(s),bar=$('header'),burger=$('.burger'),still=$('.still');
const menu=on=>{bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.textContent=on?burger.dataset.close:burger.dataset.open;document.body.style.overflow=on?'hidden':''};
burger.onclick=()=>menu(!bar.classList.contains('open'));
$('#nav').onclick=e=>{if(e.target.closest('a'))menu(false)};
$('.brand').addEventListener('click',()=>menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);burger.focus()}});
matchMedia('(min-width:821px)').addEventListener('change',()=>menu(false));
if(still)still.onclick=()=>still.textContent=document.documentElement.classList.toggle('paused')?still.dataset.go:still.dataset.stop;
document.querySelectorAll('.roster article').forEach(a=>{
 const see=a.querySelector('.see'),fold=a.querySelector('.fold');
 const set=on=>{fold.classList.toggle('on',on);see.setAttribute('aria-expanded',on);see.textContent=on?see.dataset.close:see.dataset.open};
 a.querySelector('.card').onclick=()=>set(!fold.classList.contains('on'));
 a.querySelector('.shut').onclick=()=>{set(false);see.focus({preventScroll:true});see.scrollIntoView({block:'center'})};
 if(location.hash==='#'+a.id)set(true)});
document.querySelectorAll('.copy button').forEach(copy=>copy.onclick=async()=>{
 const tel=copy.closest('address').querySelector('.tel'),out=copy.nextElementSibling;let ok=false;
 try{await navigator.clipboard.writeText(tel.textContent);ok=true}catch{
  const r=document.createRange(),s=getSelection();r.selectNodeContents(tel);s.removeAllRanges();s.addRange(r);
  try{ok=document.execCommand('copy')}catch{}
  if(ok)s.removeAllRanges()}
 out.textContent=ok?copy.dataset.done:copy.dataset.fail});
})();
