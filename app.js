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

const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const root = document.documentElement;
const surfaces = '.impact-feature,.impact-tile,.skillgroup,.profile-story,.profile-facts,.case,.case-grid > div,.timeline,.ai-roadmap article,.card,.gov-feature,.gov-preview,.contact';
const controls = '.btn,.nav-cta,.tag,.focus-pills span,.flow span,.navlinks a,.impact-heading a,.brand';
const art = document.querySelector('.hero-art');
let frame = 0;
let pointer = null;
let previous = [];

function clearElement(element) {
  ['--local-x','--local-y','--tilt-x','--tilt-y','--mag-x','--mag-y'].forEach(property => element.style.removeProperty(property));
  element.classList.remove('pointer-active');
}
function reset() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  pointer = null;
  previous.forEach(clearElement);
  previous = [];
  root.classList.remove('pointer-live');
  root.style.removeProperty('--pointer-x');
  root.style.removeProperty('--pointer-y');
  root.style.removeProperty('--scene-x');
  root.style.removeProperty('--scene-y');
}
function render() {
  frame = 0;
  if (!motion.matches || !pointer) return;
  const { x, y, target } = pointer;
  root.style.setProperty('--pointer-x', x + 'px');
  root.style.setProperty('--pointer-y', y + 'px');
  root.style.setProperty('--scene-x', ((x / Math.max(innerWidth, 1) - .5) * 30) + 'px');
  root.style.setProperty('--scene-y', ((y / Math.max(innerHeight, 1) - .5) * 22) + 'px');
  root.classList.add('pointer-live');
  const active = [];
  if (target instanceof Element) {
    const surface = target.closest(surfaces);
    const control = target.closest(controls);
    if (surface) active.push(surface);
    if (control && control !== surface) active.push(control);
  }
  previous.filter(element => !active.includes(element)).forEach(clearElement);
  active.forEach(element => {
    const r = element.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const nx = Math.max(-1, Math.min(1, (x - r.left) / r.width * 2 - 1));
    const ny = Math.max(-1, Math.min(1, (y - r.top) / r.height * 2 - 1));
    element.style.setProperty('--local-x', (nx + 1) * 50 + '%');
    element.style.setProperty('--local-y', (ny + 1) * 50 + '%');
    element.style.setProperty('--tilt-x', (-ny * 2.5) + 'deg');
    element.style.setProperty('--tilt-y', (nx * 2.5) + 'deg');
    element.style.setProperty('--mag-x', (nx * 3) + 'px');
    element.style.setProperty('--mag-y', (ny * 3) + 'px');
    element.classList.add('pointer-active');
  });
  previous = active;
}
document.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse') return;
  pointer = { x: event.clientX, y: event.clientY, target: event.target };
  if (!frame) frame = requestAnimationFrame(render);
}, { passive: true });
document.documentElement.addEventListener('pointerleave', reset);
window.addEventListener('blur', reset);
window.addEventListener('scroll', reset, { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
motion.addEventListener('change', reset);
