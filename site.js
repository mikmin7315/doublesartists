'use strict';
(()=>{
const $=s=>document.querySelector(s),bar=$('header'),burger=$('.burger'),still=$('.still'),copy=$('#copy');
const menu=on=>{bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.textContent=on?burger.dataset.close:burger.dataset.open;document.body.style.overflow=on?'hidden':''};
burger.onclick=()=>menu(!bar.classList.contains('open'));
$('#nav').onclick=e=>{if(e.target.closest('a'))menu(false)};
$('.brand').addEventListener('click',()=>menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);burger.focus()}});
matchMedia('(min-width:821px)').addEventListener('change',()=>menu(false));
still.onclick=()=>still.textContent=document.documentElement.classList.toggle('paused')?still.dataset.go:still.dataset.stop;
copy.onclick=async()=>{
 const tel=$('.tel'),out=copy.nextElementSibling;let ok=false;
 try{await navigator.clipboard.writeText(tel.textContent);ok=true}catch{
  const r=document.createRange(),s=getSelection();r.selectNodeContents(tel);s.removeAllRanges();s.addRange(r);
  try{ok=document.execCommand('copy')}catch{}
  if(ok)s.removeAllRanges()}
 out.textContent=ok?copy.dataset.done:copy.dataset.fail};
})();
