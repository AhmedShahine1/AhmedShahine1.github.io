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

// Liquid field: a low-resolution damped wave simulation, rendered as colored caustics.
const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const canvas = document.createElement('canvas');
canvas.className = 'liquid-field';
canvas.setAttribute('aria-hidden','true');
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');
let w=0,h=0,a,b,pixels,frame=0,last=null,quiet=0;
function stop(){
  if(frame) cancelAnimationFrame(frame);
  frame=0;last=null;quiet=0;
  if(a) a.fill(0);
  if(b) b.fill(0);
  if(ctx) ctx.clearRect(0,0,w,h);
}
function resize(){
  stop();
  if(!ctx || !motion.matches)return;
  const scale=Math.min(1/5,300/Math.max(innerWidth,innerHeight));
  w=Math.max(3,Math.round(innerWidth*scale));
  h=Math.max(3,Math.round(innerHeight*scale));
  canvas.width=w;canvas.height=h;
  a=new Float32Array(w*h);b=new Float32Array(w*h);
  pixels=ctx.createImageData(w,h);
}
function splash(x,y,strength){
  const r=5;
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
    const px=Math.round(x)+dx,py=Math.round(y)+dy;
    if(px<2||py<2||px>=w-2||py>=h-2)continue;
    const d=Math.hypot(dx,dy);
    if(d<r)a[py*w+px]+=strength*(.5+.5*Math.cos(Math.PI*d/r));
  }
}
function draw(){
  frame=0;
  if(!motion.matches||!ctx||document.hidden)return;
  const data=pixels.data;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x;
    b[i]=((a[i-1]+a[i+1]+a[i-w]+a[i+w])*.5-b[i])*.965;
  }
  [a,b]=[b,a];
  data.fill(0);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x,k=i*4;
    const gx=a[i+1]-a[i-1],gy=a[i+w]-a[i-w];
    const light=Math.min(1,Math.hypot(gx,gy)*.27);
    const tint=.5+.5*Math.tanh(gx*.7-gy*.45);
    data[k]=Math.round(20+125*tint);
    data[k+1]=Math.round(211-105*tint);
    data[k+2]=255;
    data[k+3]=Math.round(light*160);
  }
  ctx.putImageData(pixels,0,0);
  if(++quiet<155)frame=requestAnimationFrame(draw);
  else stop();
}
document.addEventListener('pointermove',e=>{
  if(!motion.matches||!ctx||!a||e.pointerType!=='mouse')return;
  const x=e.clientX/innerWidth*w,y=e.clientY/innerHeight*h;
  if(last){
    const distance=Math.hypot(x-last.x,y-last.y);
    if(distance<.7)return;
    const count=Math.min(18,Math.max(1,Math.ceil(distance/3)));
    for(let i=1;i<=count;i++)splash(last.x+(x-last.x)*i/count,last.y+(y-last.y)*i/count,Math.min(2.2,.65+distance*.16));
  }else splash(x,y,1.4);
  last={x,y};quiet=0;
  if(!frame)frame=requestAnimationFrame(draw);
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{last=null;});
window.addEventListener('blur',stop);
window.addEventListener('resize',resize,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
motion.addEventListener('change',resize);
resize();
