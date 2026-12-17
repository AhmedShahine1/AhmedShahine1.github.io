const $$ = selector => document.querySelectorAll(selector);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  $$('.reveal').forEach(element => observer.observe(element));
}


// A continuous spatial scene, independent of page content.
const cv=document.querySelector('#engineering-world');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(cv){
 const ctx=cv.getContext('2d');
 if(ctx){
 const N=540, tau=Math.PI*2;
 const chapters=['home','impact','about','skills','experience','case-studies','projects','ai-journey','education','contact'].map(id=>document.getElementById(id)).filter(Boolean);
 const shapes=[0,1,0,2,3,2,1,4,4,0];
 const colors=[[68,200,255],[91,219,243],[100,190,255],[152,118,255],[81,206,255],[75,195,240],[126,161,255],[175,125,255],[146,144,255],[75,214,255]];
 const pts=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,a=i*2.399963,r=Math.sqrt(1-y*y);return [Math.cos(a)*r,y,Math.sin(a)*r]});
 const current=pts.map(p=>p.slice());
 let w=0,h=0,px=0,py=0,mx=0,my=0,chapter=0,scene=0,raf=0,last=0,angle=0,offset=.5,stops=[];
 function shape(i,k){const a=i*2.399963,t=i/(N-1);if(k===0)return pts[i];if(k===1){const u=(i%30)/29*2-1,v=Math.floor(i/30)/17*2-1;return [u,Math.sin(u*3+v*2)*.3,v]}if(k===2){const layer=i%4,r=Math.sqrt((Math.floor(i/4)+.5)/135);return [Math.cos(a)*r,(layer-1.5)*.4,Math.sin(a)*r]}if(k===3){return [Math.cos(a)*(.65+.17*Math.sin(a*2)),t*2-1,Math.sin(a)*(.65+.17*Math.sin(a*2))]}const r=.55+.25*Math.cos(a*3);return [Math.cos(a)*r,Math.sin(a*2)*.7,Math.sin(a)*r]}
 function measure(){stops=chapters.map(el=>el.getBoundingClientRect().top+scrollY+Math.min(el.offsetHeight*.3,innerHeight*.3));updateScroll()}
 function updateScroll(){const p=scrollY+innerHeight*.48;let i=0;while(i<stops.length-1&&p>stops[i+1])i++;chapter=i<stops.length-1?i+Math.max(0,Math.min(1,(p-stops[i])/Math.max(1,stops[i+1]-stops[i]))):i;start()}
 function start(){if(!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
 function pause(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 function draw(t){raf=0;if(!w||document.hidden)return;const dt=Math.min(40,last?t-last:16);last=t;const ease=reduce.matches?1:1-Math.exp(-dt/160);scene+=(chapter-scene)*ease;mx+=(px-mx)*ease;my+=(py-my)*ease;if(!reduce.matches)angle+=dt*.00009;const k=Math.min(shapes.length-1,Math.floor(scene)),n=Math.min(k+1,shapes.length-1),mix=scene-k;const color=colors[k].map((v,i)=>Math.round(v+(colors[n][i]-v)*mix));const dest=k===0?.5:(w<700?.55:(k%2?.35:.67));offset+=(dest-offset)*ease;const cx=w*offset+mx*35,cy=h*.49+my*22;const radius=Math.min(w*.48,h*.65);ctx.clearRect(0,0,w,h);
 const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.6);halo.addColorStop(0,'rgba('+color.join(',')+',.09)');halo.addColorStop(1,'transparent');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
 const ry=angle+mx*.8+scene*.4,rx=.24+my*.45,co=Math.cos(ry),si=Math.sin(ry),cxr=Math.cos(rx),sxr=Math.sin(rx);
 for(let i=0;i<N;i++){const p=current[i],a=shape(i,shapes[k]),b=shape(i,shapes[n]);for(let d=0;d<3;d++)p[d]+=(a[d]+(b[d]-a[d])*mix-p[d])*ease;let x=p[0]*co-p[2]*si,z=p[0]*si+p[2]*co,y=p[1]*cxr-z*sxr;z=p[1]*sxr+z*cxr;const s=radius/(1-z*.25),X=cx+x*s,Y=cy+y*s;const alpha=(.19+(z+1)*.16)*(w<700?.55:1);ctx.fillStyle='rgba('+color.join(',')+','+alpha+')';ctx.beginPath();ctx.arc(X,Y,.8+(z+1)*.65,0,tau);ctx.fill()}
 if(!reduce.matches)start()}
 function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(w*d);cv.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);measure()}
 window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',resize,{passive:true});window.addEventListener('load',measure);if('ResizeObserver'in window)new ResizeObserver(measure).observe(document.body);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else start()});reduce.addEventListener('change',()=>{pause();px=py=mx=my=0;start()});resize();
 }
}
// Contextual interactions retain the original content and keyboard access.
const stages=['Select files and prepare document metadata.','Authorize the upload and validate metadata.','Issue a limited upload URL for the client.','Upload file bytes directly to S3 without proxying them through the API.','Confirm the upload and persist document metadata.'];
$$('[data-stage]').forEach(b=>b.addEventListener('click',()=>{$$('[data-stage]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('.architecture-detail').textContent=stages[Number(b.dataset.stage)]}));
$$('[data-compare]').forEach(b=>b.addEventListener('click',()=>{$$('[data-compare]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('.impact-comparison').dataset.view=b.dataset.compare}));

const experience=document.querySelector('.experience-list');
if(experience){
 const entries=[...experience.querySelectorAll('.timeline')];
 entries.forEach((entry,i)=>{
 const heading=entry.querySelector('.time'),detail=entry.querySelector('.experience');
 const button=document.createElement('button');button.type='button';button.className='career-select';button.innerHTML=heading.innerHTML;button.setAttribute('aria-expanded',String(i===0));detail.id='career-panel-'+i;button.setAttribute('aria-controls',detail.id);heading.replaceChildren(button);detail.hidden=i!==0;entry.classList.toggle('career-active',i===0);
 button.addEventListener('click',()=>{entries.forEach(e=>{const selected=e===entry;e.classList.toggle('career-active',selected);e.querySelector('button').setAttribute('aria-expanded',String(selected));e.querySelector('.experience').hidden=!selected})});
 });
}

// Staggered entrances and real metric animations; content stays readable without JS.
const animatedCards=[...$$('.impact-feature,.impact-tile,.skillgroup,.profile-facts,.case,.ai-roadmap article,.card,.gov-feature')];
if('IntersectionObserver' in window&&!reduce.matches){
 const cardsObserver=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return;
   target.classList.add('card-arrived');
   cardsObserver.unobserve(target);
  });
 },{threshold:.12});
 animatedCards.forEach((card,i)=>{card.style.setProperty('--entrance-delay',Math.min(i%4,3)*85+'ms');cardsObserver.observe(card)});
 const metricsObserver=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return;
   metricsObserver.unobserve(target);
   if(reduce.matches)return;
   const original=target.textContent,match=original.match(/^(\d+)(.*)$/);
   if(!match)return;
   const value=Number(match[1]),suffix=match[2],start=performance.now();
   target.setAttribute('aria-label',original);
   function tick(now){const p=Math.min(1,(now-start)/850);target.textContent=Math.round(value*(1-Math.pow(1-p,3)))+suffix;if(p<1&&!reduce.matches)requestAnimationFrame(tick);else target.textContent=original}
   requestAnimationFrame(tick);
  });
 },{threshold:.65});
 $$('.impact-tile strong').forEach(el=>metricsObserver.observe(el));
}
