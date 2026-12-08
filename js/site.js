/* site.js v5: smooth scroll, cursor, reveals, hero showcase, render passes, work index, magnetic contact, videos */
(()=>{
const D=document, H=D.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(pointer: fine)').matches;
const $=(s,r=D)=>r.querySelector(s), $$=(s,r=D)=>[...r.querySelectorAll(s)];
if(FINE) H.classList.add('fine');

/* videos: play only while on screen; one sound at a time (works without GSAP) */
const vs=$$('video[data-auto]');
if(vs.length&&'IntersectionObserver' in window){const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!v.closest('[data-hold]'))v.play().catch(()=>{});else v.pause()}),{threshold:.25});vs.forEach(v=>vo.observe(v))}
$$('.vid .snd').forEach(b=>b.addEventListener('click',()=>{const v=b.parentNode.querySelector('video'),on=v.muted;
  $$('.vid').forEach(f=>{const x=$('video',f);x.muted=true;f.classList.remove('on');const y=$('.snd',f);if(y){y.textContent='Play sound';y.setAttribute('aria-pressed','false')}});
  if(on){v.muted=false;v.currentTime=0;v.play().catch(()=>{});b.parentNode.classList.add('on');b.textContent='Mute';b.setAttribute('aria-pressed','true')}}));

if(!window.gsap){$$('.rv').forEach(e=>e.style.opacity=1);return}
gsap.registerPlugin(ScrollTrigger);
const E='expo.out';

/* smooth scroll */
const lenis=new Lenis({lerp:.085,wheelMultiplier:.9});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{duration:1.6})}}));
addEventListener('load',()=>ScrollTrigger.refresh());

/* cursor */
const m={x:innerWidth/2,y:innerHeight/2};
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
let cur;
if(FINE){
  cur=D.createElement('div');cur.className='cur';cur.innerHTML='<span></span>';D.body.appendChild(cur);
  const t=$('span',cur),cx=gsap.quickTo(cur,'x',{duration:.45,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.45,ease:'power3'});
  gsap.ticker.add(()=>{cx(m.x);cy(m.y)});
  $$('[data-cur]').forEach(el=>{
    el.addEventListener('pointerenter',()=>{const s=el.dataset.cur;if(!s)cur.classList.add('hide');else{t.textContent=s;cur.classList.add('big')}});
    el.addEventListener('pointerleave',()=>cur.classList.remove('big','hide'));
  });
}

/* header: light text over dark sections */
const hdr=$$('.top a'),DARK='.show,.proc,.end,.next,.foot';
const tone=()=>{hdr.forEach(a=>{const r=a.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  const el=D.elementsFromPoint(x,y).find(e=>!e.closest('.top')&&!e.classList.contains('grain')&&!e.classList.contains('cur'));
  a.classList.toggle('lt',!!(el&&el.closest(DARK)))});
  if(hdr[0])$('.top').classList.toggle('dk',hdr[0].classList.contains('lt'))};
lenis.on('scroll',tone);addEventListener('resize',tone);addEventListener('load',tone);tone();

/* reveals */
const first=$$('.ln>span').filter(s=>s.getBoundingClientRect().top<innerHeight);
if(!RM){
  gsap.from(first,{yPercent:115,duration:1.4,ease:E,stagger:.09,delay:.1});
  $$('.ln>span').filter(s=>!first.includes(s)).forEach(s=>gsap.from(s,{yPercent:115,duration:1.3,ease:E,scrollTrigger:{trigger:s.parentNode,start:'top 90%'}}));
  ScrollTrigger.batch('.rv',{start:'top 92%',onEnter:b=>gsap.fromTo(b,{opacity:0,y:30},{opacity:1,y:0,duration:1.2,ease:E,stagger:.08,overwrite:true})});
}else $$('.rv').forEach(e=>e.style.opacity=1);

/* hero showcase: identity, print, motion, 3D */
const show=$('.show');
if(show){
  const slides=$$('.sl',show),tabs=$$('.tabs button',show),bars=tabs.map(b=>$('i',b));
  const DUR=5;let k=-1,timer;
  const go=i=>{
    if(i===k)return;const prev=slides[k],next=slides[i];k=i;
    tabs.forEach((b,j)=>b.classList.toggle('on',j===i));
    gsap.set(bars,{scaleX:0});
    slides.forEach(s=>{s.classList.toggle('on',s===next);s.classList.toggle('was',s===prev)});
    if(prev)gsap.fromTo(next,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.2,ease:'expo.inOut',onComplete:()=>prev.classList.remove('was')});
    else gsap.fromTo(next,{opacity:0},{opacity:1,duration:1,ease:'power2.out'});
    gsap.fromTo($('.media',next),{scale:1.15},{scale:1,duration:1.8,ease:E});
    if(prev)gsap.to($('.media',prev),{yPercent:-8,duration:1.2,ease:'expo.inOut',onComplete:()=>gsap.set($('.media',prev),{yPercent:0})});
    const v=$('video',next);if(v){v.currentTime=0;v.play().catch(()=>{})}
    slides.forEach(s=>{if(s!==next){const x=$('video',s);if(x)setTimeout(()=>x.pause(),1200)}});
    gsap.killTweensOf(bars);
    if(!RM)timer=gsap.to(bars[i],{scaleX:1,duration:DUR,ease:'none',onComplete:()=>go((i+1)%slides.length)});
  };
  tabs.forEach((b,j)=>b.addEventListener('click',()=>go(j)));
  show.addEventListener('pointerenter',()=>timer&&timer.pause());
  show.addEventListener('pointerleave',()=>timer&&timer.resume());
  go(0);

  /* the 3D slide: soft lens into the clay pass */
  const pass=$('.pass',show);
  if(pass&&FINE){
    const inn=$('.in',pass),lab=$('.lab',pass),L={x:0,y:0,r:0};
    const ix=gsap.quickTo(inn,'x',{duration:1.2,ease:'power3'}),iy=gsap.quickTo(inn,'y',{duration:1.2,ease:'power3'});
    pass.addEventListener('pointerenter',()=>{cur&&cur.classList.add('hide');gsap.to(L,{r:150,duration:.9,ease:E});gsap.to(lab,{opacity:1,duration:.4})});
    pass.addEventListener('pointerleave',()=>{cur&&cur.classList.remove('hide');gsap.to(L,{r:0,duration:.6,ease:'power3.inOut'});gsap.to(lab,{opacity:0,duration:.3});ix(0);iy(0)});
    pass.addEventListener('pointermove',e=>{const r=pass.getBoundingClientRect();ix(-((e.clientX-r.left)/r.width-.5)*18);iy(-((e.clientY-r.top)/r.height-.5)*18)});
    gsap.ticker.add(()=>{if(!pass.closest('.sl').classList.contains('on'))return;const r=inn.getBoundingClientRect(),pr=pass.getBoundingClientRect();
      L.x+=(m.x-r.left-L.x)*.14;L.y+=(m.y-r.top-L.y)*.14;
      inn.style.setProperty('--x',L.x+'px');inn.style.setProperty('--y',L.y+'px');inn.style.setProperty('--r',L.r+'px');
      gsap.set(lab,{x:L.x+(r.left-pr.left)+L.r*.78,y:L.y+(r.top-pr.top)+L.r*.72})});
  }
  if(!RM)gsap.to('.hero .txt',{yPercent:-12,opacity:.3,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
}

/* render passes: wire -> clay -> final, pinned and scrubbed */
const proc=$('.proc');
if(proc){
  const steps=$$('.step',proc),bars=$$('.meter b',proc);
  gsap.set(steps.slice(1),{autoAlpha:0,y:40});
  const pt=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:proc,start:'top top',end:'+=2600',pin:true,scrub:.8}});
  const swap=(a,b,at)=>pt.to(steps[a],{autoAlpha:0,y:-40,duration:.35,ease:'power2.in'},at).to(steps[b],{autoAlpha:1,y:0,duration:.45,ease:'power3.out'},at+'+=.3');
  pt.to(bars[0],{scaleX:1,duration:1})
    .addLabel('a').to($('.scan',proc),{top:'0%',duration:1},'a').to($('.l2',proc),{clipPath:'inset(0% 0 0 0)',duration:1},'a').to(bars[1],{scaleX:1,duration:1},'a');
  swap(0,1,'a');
  pt.set($('.scan',proc),{top:'100%'})
    .addLabel('b').to($('.scan',proc),{top:'0%',duration:1},'b').to($('.l3',proc),{clipPath:'inset(0% 0 0 0)',duration:1},'b').to(bars[2],{scaleX:1,duration:1},'b');
  swap(1,2,'b');
  pt.to($('.scan',proc),{opacity:0,duration:.2}).to({},{duration:.4});
}

/* strip: pinned mid-screen; scrolling down moves the pieces sideways */
const strip=$('.strip');
if(strip){
  const track=$('.track',strip),dist=()=>Math.max(0,track.scrollWidth-innerWidth+60);
  gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:strip,start:'top top',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true}});
  $$('figure',strip).forEach((f,i)=>gsap.timeline({scrollTrigger:{trigger:strip,start:'top 70%'},delay:i*.07})
    .to($('.fr',f),{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'expo.inOut'}).to($('img',f),{scale:1,duration:1.8,ease:E},'<.2'));
  const skew=gsap.quickTo($$('figure',strip),'skewX',{duration:.6,ease:'power3'});
  lenis.on('scroll',({velocity})=>skew(gsap.utils.clamp(-4,4,velocity*-.2)));
}

/* work index: preview opens from its centre, images slide in a stack, card leans with motion */
const idx=$('.idx');
if(idx&&FINE){
  const peek=$('.peek',idx),stack=$('.st',peek),rows=$('.rows',idx);
  $$('img',stack).forEach((im,i)=>im.style.top=(i*100)+'%');
  const px=gsap.quickTo(peek,'x',{duration:.7,ease:'power3'}),py=gsap.quickTo(peek,'y',{duration:.7,ease:'power3'}),prot=gsap.quickTo(peek,'rotation',{duration:.9,ease:'power3'});
  let lastX=0,open=false;
  const showP=i=>{gsap.to(stack,{yPercent:-100*i,duration:.8,ease:E});if(!open){open=true;gsap.to(peek,{clipPath:'inset(0% 0% 0% 0%)',duration:.7,ease:E,overwrite:'auto'})}};
  const hideP=()=>{open=false;idx.classList.remove('on');$$('.row.act',idx).forEach(r=>r.classList.remove('act'));gsap.to(peek,{clipPath:'inset(50% 50% 50% 50%)',duration:.5,ease:'power3.inOut',overwrite:'auto'})};
  $$('.row',idx).forEach(row=>{
    row.addEventListener('pointerenter',()=>{idx.classList.add('on');row.classList.add('act');showP(+row.dataset.i)});
    row.addEventListener('pointerleave',()=>row.classList.remove('act'));
  });
  rows.addEventListener('pointerleave',hideP);
  idx.addEventListener('pointermove',e=>{px(e.clientX+36);py(e.clientY-190);prot(gsap.utils.clamp(-6,6,(e.clientX-lastX)*.35));lastX=e.clientX});
  lenis.on('scroll',()=>{if(!open)return;const el=D.elementFromPoint(m.x,m.y);if(!(el&&el.closest('.row')))hideP()});
}

/* project hero image: opens, then drifts slower than the page */
const bleed=$('.bleed');
if(bleed&&!RM){
  const im=$('img',bleed);
  gsap.fromTo(bleed,{clipPath:'inset(12% 6% 0 6%)'},{clipPath:'inset(0% 0% 0 0%)',duration:1.6,ease:'expo.inOut',delay:.25});
  gsap.fromTo(im,{scale:1.18},{scale:1,duration:2.2,ease:E,delay:.25});
  gsap.to(im,{yPercent:8,ease:'none',scrollTrigger:{trigger:bleed,start:'top top',end:'bottom top',scrub:true}});
}

/* magnetic contact button */
const mag=$('.mag');
if(mag&&FINE){
  const t=$('span',mag),q=(o,p)=>gsap.quickTo(o,p,{duration:1,ease:'elastic.out(1,.35)'});
  const mx=q(mag,'x'),my=q(mag,'y'),tx=q(t,'x'),ty=q(t,'y');
  addEventListener('pointermove',e=>{const r=mag.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    if(Math.hypot(dx,dy)<190){mx(dx*.32);my(dy*.32);tx(dx*.14);ty(dy*.14)}else{mx(0);my(0);tx(0);ty(0)}});
  if(!RM)gsap.from(mag,{scale:0,duration:1.2,ease:'elastic.out(1,.6)',scrollTrigger:{trigger:'.end',start:'top 45%'}});
}
})();
