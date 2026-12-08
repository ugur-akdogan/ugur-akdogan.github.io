/* site.js v7: Lenis smooth scroll, pinned sideways gallery on a curve, pinned recent-pieces strip, reveals, render passes, videos.
   The home page's 3D stage is js/hero3d.js (source js/hero/). Previous: arsiv/site_v6_halftone.js, arsiv/site_v5.js */
(()=>{
const D=document;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=D)=>r.querySelector(s), $$=(s,r=D)=>[...r.querySelectorAll(s)];

/* videos: play only while on screen; one sound at a time */
const TR=D.documentElement.lang==='tr',SND=TR?'Sesi aç':'Play sound',MUTE=TR?'Sesi kapat':'Mute';
const vs=$$('video[data-auto]');
if(vs.length&&'IntersectionObserver' in window){const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.25});vs.forEach(v=>vo.observe(v))}
$$('.vid .snd').forEach(b=>b.addEventListener('click',()=>{const v=b.parentNode.querySelector('video'),on=v.muted;
  $$('.vid').forEach(f=>{const x=$('video',f);x.muted=true;f.classList.remove('on');const y=$('.snd',f);if(y){y.textContent=SND;y.setAttribute('aria-pressed','false')}});
  if(on){v.muted=false;v.currentTime=0;v.play().catch(()=>{});b.parentNode.classList.add('on');b.textContent=MUTE;b.setAttribute('aria-pressed','true')}}));

if(!window.gsap){$$('.rv').forEach(e=>e.style.opacity=1);return}
gsap.registerPlugin(ScrollTrigger);
const E='expo.out';

/* smooth scroll (wheel only; touch keeps the native feel) */
let lenis=null;
if(!RM&&window.Lenis){
  lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t))});
  lenis.on('scroll',ScrollTrigger.update);window.lenisP=lenis;/* derin.js glides with it */
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
/* in-page links (#work, #contact) glide instead of jumping */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id==='#top'){e.preventDefault();lenis?lenis.scrollTo(0,{duration:1.6}):scrollTo({top:0,behavior:RM?'auto':'smooth'});return}const t=id.length>1&&$(id);if(!t)return;e.preventDefault();
  if(lenis)lenis.scrollTo(t,{duration:1.4});else t.scrollIntoView({behavior:RM?'auto':'smooth'});history.replaceState(null,'',id)}));

/* header: hides while scrolling down, comes back on the way up */
const top=$('.top');let ly=scrollY;
const onScroll=y=>{if(top){const d=y-ly;if(y>160&&d>4)top.classList.add('hide');else if(d<-4||y<160)top.classList.remove('hide')}ly=y};
if(lenis)lenis.on('scroll',e=>onScroll(e.scroll));else addEventListener('scroll',()=>onScroll(scrollY),{passive:true});

addEventListener('load',()=>ScrollTrigger.refresh());
if(D.fonts)D.fonts.ready.then(()=>ScrollTrigger.refresh());

/* reveals: headline lines rise once; blocks fade in */
if(!RM){
  const first=$$('.ln>span').filter(s=>s.getBoundingClientRect().top<innerHeight);
  gsap.from(first,{yPercent:110,duration:1.25,ease:E,stagger:.08,delay:.1});
  $$('.ln>span').filter(s=>!first.includes(s)).forEach(s=>gsap.from(s,{yPercent:110,duration:1.1,ease:E,scrollTrigger:{trigger:s.parentNode,start:'top 90%'}}));
  const firstRv=$$('.rv').filter(e=>e.getBoundingClientRect().top<innerHeight);
  gsap.fromTo(firstRv,{opacity:0,y:18},{opacity:1,y:0,duration:1,ease:'power3.out',stagger:.08,delay:.45});
  const rest=$$('.rv').filter(e=>!firstRv.includes(e));
  if(rest.length)ScrollTrigger.batch(rest,{start:'top 94%',onEnter:b=>gsap.fromTo(b,{opacity:0,y:18},{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.06,overwrite:true})});
}else $$('.rv').forEach(e=>e.style.opacity=1);

/* sideways sections: the page scrolls down, the row slides left while the section is pinned */
const sideways=(sec,curve)=>{
  const track=$('.track',sec);
  const dist=()=>Math.max(0,track.scrollWidth-innerWidth);
  const cards=curve?$$('.card',track):[];
  const bar=$('.bar b',sec),num=$('.bar .n',sec);
  let vel=0;
  const bend=()=>{ // cards turn away as they leave the centre: a shallow curved wall
    const W=innerWidth,small=W<860;
    cards.forEach((c,i)=>{const r=c.getBoundingClientRect();const o=((r.left+r.width/2)-W/2)/W;
      const k=gsap.utils.clamp(-1.2,1.2,o);
      gsap.set(c,{rotateY:k*(small?-14:-24),z:-Math.abs(k)*(small?90:220),skewX:vel,transformPerspective:small?1100:1600});
    });
  };
  gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+dist(),pin:true,scrub:curve?.8:.6,invalidateOnRefresh:true,anticipatePin:1,
    onUpdate:st=>{if(bar)gsap.set(bar,{scaleX:st.progress});if(num)num.textContent=String(Math.min(cards.length-1,Math.round(st.progress*(cards.length-2))+1)).padStart(2,'0');if(curve)vel=gsap.utils.clamp(-5,5,st.getVelocity()/-450)}}});
  if(curve){let on=false;ScrollTrigger.create({trigger:sec,start:'top bottom',end:()=>'+='+(dist()+innerHeight*2),onToggle:s=>on=s.isActive});
    gsap.ticker.add(()=>{if(!on)return;vel*=.9;if(Math.abs(vel)<.01)vel=0;bend()});bend()}
};
/* mouse drag on the pinned rows scrolls the page (touch scrolls natively) */
const dragScroll=sec=>{if(!matchMedia('(pointer: fine)').matches)return;
  let down=false,x0=0,s0=0,moved=0;
  sec.addEventListener('pointerdown',e=>{if(e.button)return;down=true;moved=0;x0=e.clientX;s0=scrollY});
  addEventListener('pointermove',e=>{if(down&&!(e.buttons&1))down=false;if(!down)return;/* a press released outside the window ends the drag */const dx=e.clientX-x0;moved=Math.max(moved,Math.abs(dx));if(moved>5){const y=s0-dx*1.4;lenis?lenis.scrollTo(y,{immediate:true}):scrollTo(0,y)}});
  addEventListener('pointerup',()=>{down=false});
  sec.addEventListener('click',e=>{if(moved>5){e.preventDefault();e.stopPropagation()}},true);
  sec.addEventListener('dragstart',e=>e.preventDefault());
};
[[$('.gal'),true],[$('.strip'),false]].forEach(([s,c])=>{if(!s)return;
  if(RM){const t=$('.track',s);t.style.width='auto';t.style.overflowX='auto'}else{sideways(s,c);dragScroll(s)}});

/* render passes: wire -> clay -> final, pinned and scrubbed (Impluvium) */
const proc=$('.proc');
if(proc){
  const steps=$$('.step',proc),bars=$$('.meter b',proc);
  gsap.set(steps.slice(1),{autoAlpha:0,y:40});
  const pt=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:proc,start:'top top',end:'+=2400',pin:true,scrub:.6}});
  const swap=(a,b,at)=>pt.to(steps[a],{autoAlpha:0,y:-40,duration:.35,ease:'power2.in'},at).to(steps[b],{autoAlpha:1,y:0,duration:.45,ease:'power3.out'},at+'+=.3');
  pt.to(bars[0],{scaleX:1,duration:1})
    .addLabel('a').to($('.scan',proc),{top:'0%',duration:1},'a').to($('.l2',proc),{clipPath:'inset(0% 0 0 0)',duration:1},'a').to(bars[1],{scaleX:1,duration:1},'a');
  swap(0,1,'a');
  pt.set($('.scan',proc),{top:'100%'})
    .addLabel('b').to($('.scan',proc),{top:'0%',duration:1},'b').to($('.l3',proc),{clipPath:'inset(0% 0 0 0)',duration:1},'b').to(bars[2],{scaleX:1,duration:1},'b');
  swap(1,2,'b');
  pt.to($('.scan',proc),{opacity:0,duration:.2}).to({},{duration:.4});
}

/* kitchen: the three material tests, wiped across one another */
$$('.swap').forEach(sw=>{
  const ims=$$('.im img',sw),bs=$$('.chips button',sw),edge=$('.edge',sw);let cur=0,tw;
  bs.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===cur)return;tw&&tw.progress(1);const a=ims[cur],n=ims[i];cur=i;
    bs.forEach((x,k)=>{x.classList.toggle('on',k===i);x.setAttribute('aria-selected',k===i)});
    n.classList.add('in');n.style.zIndex=2;a.style.zIndex=1;
    const done=()=>{a.classList.remove('on');n.classList.remove('in');n.classList.add('on');n.style.clipPath='';gsap.set(edge,{opacity:0})};
    if(RM){done();return}
    tw=gsap.timeline({onComplete:done})
      .fromTo(n,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.1,ease:'power3.inOut'},0)
      .fromTo(edge,{left:'0%',opacity:1},{left:'100%',duration:1.1,ease:'power3.inOut'},0)
      .to(edge,{opacity:0,duration:.25},.9);
  }));
});

/* LCRN: the edit on a timeline; drag the playhead, arrow keys jump cut to cut */
const sc=$('.scrub');
if(sc){
  const d=sc.dataset,N=+d.n,FPS=+d.fps,DUR=+d.dur,cuts=d.cuts.split(',').map(Number),wave=d.wave.split(',').map(Number);
  const src=i=>`${d.src}${String(i+1).padStart(3,'0')}.webp`;
  const frames=[...Array(N)].map((_,i)=>{const m=new Image();m.decoding='async';m.src=src(i);return m});
  const cv=$('.mon canvas',sc),g=cv.getContext('2d'),tl=$('.tl',sc),clipsEl=$('.clips',sc),head=$('.head i',sc),tc=$('.tc',sc),svg=$('.wave',sc);
  const fr=t=>Math.min(N-1,Math.max(0,Math.floor(t*FPS)));
  clipsEl.innerHTML=cuts.map((c,i)=>{const e=i<cuts.length-1?cuts[i+1]:DUR;return`<div class="clip" style="flex:${(e-c).toFixed(3)} 0 0;background-image:url(${src(fr((c+e)/2))})"></div>`}).join('');
  const clips=$$('.clip',sc);
  svg.setAttribute('viewBox',`0 0 ${wave.length} 100`);
  svg.innerHTML=wave.map((v,i)=>`<rect x="${i+.15}" y="${50-v/2}" width=".7" height="${Math.max(2,v)}"/>`).join('');
  let t=0,shown=-1;
  const pad=n=>String(n).padStart(2,'0');
  const paint=(f,m)=>{g.drawImage(m,0,0,cv.width,cv.height);shown=f};
  function set(x){
    t=Math.min(DUR-.001,Math.max(0,x));
    head.style.left=(t/DUR*100)+'%';
    const f=fr(t),m=frames[f];
    if(f!==shown){if(m.complete&&m.naturalWidth)paint(f,m);else m.onload=()=>{if(fr(t)===f)paint(f,m)}}
    tc.textContent=`00:${pad(Math.floor(t))}:${pad(Math.floor((t%1)*30))}`;
    let k=0;cuts.forEach((c,i)=>{if(t>=c)k=i});clips.forEach((c,i)=>c.classList.toggle('on',i===k));
  }
  const at=e=>{const r=clipsEl.getBoundingClientRect();return(e.clientX-r.left)/r.width*DUR};
  let drag=false,intro=null;
  const stop=()=>{intro&&intro.kill();intro=null};
  tl.addEventListener('pointerdown',e=>{drag=true;stop();tl.setPointerCapture(e.pointerId);set(at(e))});
  tl.addEventListener('pointermove',e=>{if(drag)set(at(e))});
  tl.addEventListener('pointerup',()=>drag=false);tl.addEventListener('pointercancel',()=>drag=false);
  sc.tabIndex=0;
  sc.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();stop();
    const nx=e.key==='ArrowRight'?cuts.find(c=>c>t+.05):[...cuts].reverse().find(c=>c<t-.05);
    set(nx==null?(e.key==='ArrowRight'?DUR:0):nx+.01);
  });
  const park=cuts[2]+1.2;
  set(park);
  /* first time on screen, the playhead runs through the whole cut once, then parks on a frame */
  if(!RM)ScrollTrigger.create({trigger:sc,start:'top 65%',once:true,onEnter(){
    const o={t:0};
    intro=gsap.timeline({onUpdate:()=>set(o.t)}).to(o,{t:DUR*.985,duration:3.4,ease:'power1.inOut'}).to(o,{t:park,duration:1.2,ease:'power3.inOut'});
  }});
}

/* project hero image: slow settle (the card-to-page morph itself is the browser's view transition) */
const bleed=$('.bleed img');
if(bleed&&!RM)gsap.fromTo(bleed,{scale:1.05},{scale:1,duration:2.2,ease:E,delay:.3});
})();
