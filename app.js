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


const cv=document.querySelector('#engineering-world');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(cv){
 const ctx=cv.getContext('2d');
 if(ctx){
 cv.closest('.world-stage').classList.add('world-ready');
 let w=0,h=0,mode='sphere',mx=0,my=0,ax=0,ay=0,raf=0,visible=true,angle=0,last=0;
 const N=420;
 const pts=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,a=i*2.399963,r=Math.sqrt(1-y*y);return [Math.cos(a)*r,y,Math.sin(a)*r]});
 const current=pts.map(p=>p.slice());
 function target(i){if(mode==='sphere')return pts[i];if(mode==='layers'){const k=i%3,j=Math.floor(i/3),a=j*2.399963,r=Math.sqrt((j+.5)/140)*.98;return [Math.cos(a)*r,(k-1)*.57,Math.sin(a)*r]}const k=i%5,j=Math.floor(i/5),a=j*2.399963,r=Math.sqrt((j+.5)/84)*.68;return [(k-2)*.43,Math.cos(a)*r,Math.sin(a)*r]}
 function start(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw)}
 function pause(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 function draw(t){raf=0;if(!visible||!w||document.hidden)return;ctx.clearRect(0,0,w,h);if(!reduce.matches){angle+=Math.min(32,last?t-last:16)*.00016;ax+=(my*.6-ax)*.07;ay+=(mx*.85-ay)*.07}last=t;const ry=ay+angle,rx=ax+.18,out=[];for(let i=0;i<N;i++){const p=current[i],q=target(i);for(let k=0;k<3;k++)p[k]+=(q[k]-p[k])*(reduce.matches?1:.055);let x=p[0]*Math.cos(ry)-p[2]*Math.sin(ry),z=p[0]*Math.sin(ry)+p[2]*Math.cos(ry),y=p[1]*Math.cos(rx)-z*Math.sin(rx);z=p[1]*Math.sin(rx)+z*Math.cos(rx);const s=Math.min(w,h)*.35/(1-z*.27);out.push({x:w/2+x*s,y:h/2+y*s,z,i})}out.sort((a,b)=>a.z-b.z);for(let i=0;i<N;i++){const a=out[i],b=out[(i+7)%N],d=Math.hypot(a.x-b.x,a.y-b.y);if(i%3===0&&d<65){ctx.strokeStyle='rgba(95,189,230,'+(.22*(1-d/65))+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}ctx.fillStyle=a.i%6===0?'rgba(178,147,255,.85)':'rgba(100,220,255,'+(.35+(a.z+1)*.27)+')';ctx.beginPath();ctx.arc(a.x,a.y,1.25+(a.z+1)*.8,0,Math.PI*2);ctx.fill()}if(!reduce.matches)start()}
 function resize(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;cv.width=Math.round(w*d);cv.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);start()}
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(cv);else window.addEventListener('resize',resize);
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else pause()}).observe(cv);
 cv.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType==='touch')return;const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1;start()});
 cv.addEventListener('pointerleave',()=>{mx=my=0});
 $$('[data-world]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.world;$$('[data-world]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));start()}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else start()});reduce.addEventListener('change',()=>{pause();start()});resize();
 }
}
const stages=['Select files and prepare document metadata.','Authorize the upload and validate metadata.','Issue a limited upload URL for the client.','Upload file bytes directly to S3 without proxying them through the API.','Confirm the upload and persist document metadata.'];
$$('[data-stage]').forEach(b=>b.addEventListener('click',()=>{$$('[data-stage]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('.architecture-detail').textContent=stages[Number(b.dataset.stage)]}));
$$('[data-compare]').forEach(b=>b.addEventListener('click',()=>{$$('[data-compare]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('.impact-comparison').dataset.view=b.dataset.compare}));
const project=document.querySelector('.gov-feature');
if(project)project.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType==='touch')return;const r=project.getBoundingClientRect();project.style.setProperty('--project-x',(e.clientX-r.left)/r.width*100+'%');project.style.setProperty('--project-y',(e.clientY-r.top)/r.height*100+'%')},{passive:true});
