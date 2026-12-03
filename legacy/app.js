const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const play=v=>v.play().catch(()=>{});

// header
const nav=$('#nav'),burger=$('.burger');
const onScroll=()=>nav.classList.toggle('solid',scrollY>60);addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>menu(!nav.classList.contains('open'));$$('#menu a').forEach(a=>a.onclick=()=>menu(false));

// hero: the company index follows the video, 4 seconds per company
const hv=$('#hv'),chaps=$$('.chap'),LEN=4,pause=$('#pause');
const paint=()=>{const t=hv.currentTime,k=Math.min(6,Math.floor((t+.25)/LEN));
  chaps.forEach((c,i)=>{c.classList.toggle('on',i===k);$('i',c).style.transform=`scaleX(${i<k?1:i===k?Math.min(1,Math.max(0,t-k*LEN)/LEN):0})`});requestAnimationFrame(paint)};
paint();
chaps.forEach((c,i)=>c.onclick=()=>{hv.currentTime=i*LEN+.3});
const sync=()=>{pause.classList.toggle('p',hv.paused);pause.setAttribute('aria-label',hv.paused?'Play video':'Pause video')};
hv.onplay=hv.onpause=sync;pause.onclick=()=>hv.paused?play(hv):hv.pause();
if(calm){hv.removeAttribute('autoplay');hv.pause()}sync();

// company panels
const panels=$$('.panel');let seen=false;
const media=()=>panels.forEach(p=>{const v=$('video',p);if(v)seen&&!calm&&p.classList.contains('on')?play(v):v.pause()});
const open=p=>{panels.forEach(q=>{const o=q===p;q.classList.toggle('on',o);$('.ptab',q).setAttribute('aria-expanded',o)});media()};
panels.forEach(p=>$('.ptab',p).onclick=()=>open(p));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;media()},{threshold:.1}).observe($('.panels'));
$$('.lazyv').forEach(v=>new IntersectionObserver(e=>e[0].isIntersecting&&!calm?play(v):v.pause()).observe(v));

// contact
$$('[data-co]').forEach(a=>a.addEventListener('click',()=>{if(a.hash==='#contact')$('#co').value=a.dataset.co}));
$('#form').onsubmit=e=>{e.preventDefault();const t=`Hello ${$('#co').value}, my name is ${$('#nm').value.trim()}. ${$('#ms').value.trim()}`;
  location.href='https://wa.me/2348050607719?text='+encodeURIComponent(t)};
