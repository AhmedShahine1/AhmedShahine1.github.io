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

// Localized circuit-grid illumination; no moving controls or cards.
const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const canvas = document.createElement('canvas');
canvas.className = 'circuit-field';
canvas.setAttribute('aria-hidden', 'true');
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');
let frame = 0, point = null, active = null, width = 0, height = 0;
const targets = '.impact-feature,.impact-tile,.skillgroup,.profile-story,.profile-facts,.case,.timeline,.ai-roadmap article,.card,.gov-feature,.contact';
function resize() {
  width = innerWidth; height = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * dpr; canvas.height = height * dpr;
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (point) schedule();
}
function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
function draw() {
  frame = 0;
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  if (!point || !motion.matches) return;
  const {x,y} = point, step = 38, radius = 175;
  for (let gx = Math.floor((x-radius)/step)*step; gx <= x+radius; gx+=step) {
    for (let gy = Math.floor((y-radius)/step)*step; gy <= y+radius; gy+=step) {
      const distance = Math.hypot(gx-x,gy-y);
      if (distance >= radius) continue;
      const strength = (1-distance/radius)**2;
      ctx.fillStyle = 'rgba(103,232,249,'+(strength*.65)+')';
      ctx.beginPath();ctx.arc(gx,gy,1+strength*1.5,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle = 'rgba(56,189,248,'+(strength*.3)+')';
      ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+step,gy);ctx.moveTo(gx,gy);ctx.lineTo(gx,gy+step);ctx.stroke();
    }
  }
}
function clear() {
  point=null;
  if(active) active.classList.remove('circuit-active');
  active=null;schedule();
}
document.addEventListener('pointermove', e => {
  if (!motion.matches || e.pointerType !== 'mouse') return;
  point={x:e.clientX,y:e.clientY};
  const next=e.target instanceof Element ? e.target.closest(targets) : null;
  if(next!==active){if(active)active.classList.remove('circuit-active');active=next;if(active)active.classList.add('circuit-active');}
  schedule();
},{passive:true});
document.documentElement.addEventListener('pointerleave',clear);
window.addEventListener('blur',clear);
window.addEventListener('resize',resize,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
motion.addEventListener('change',clear);
resize();
