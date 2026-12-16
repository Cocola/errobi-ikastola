const track = document.querySelector('.album-track');
const slides = Array.from(track.querySelectorAll('figure'));
const controls = document.querySelector('.album-controls');
const previous = controls.querySelector('.album-prev');
const next = controls.querySelector('.album-next');
const counter = controls.querySelector('.album-count');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
const position = slide => slide.offsetLeft - slides[0].offsetLeft;

function syncAlbum() {
  const offset = track.scrollLeft;
  current = slides.reduce((best, slide, index) =>
    Math.abs(position(slide) - offset) < Math.abs(position(slides[best]) - offset) ? index : best, 0);
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  const value = (current + 1) + ' / ' + slides.length;
  if (counter.textContent !== value) counter.textContent = value;
}
function goTo(index) {
  const slide = slides[Math.max(0, Math.min(slides.length - 1, index))];
  track.scrollTo({ left: position(slide), behavior: reduceMotion.matches ? 'instant' : 'smooth' });
}
previous.addEventListener('click', () => goTo(current - 1));
next.addEventListener('click', () => goTo(current + 1));
track.addEventListener('keydown', event => {
  const destinations = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 };
  if (!(event.key in destinations) || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  goTo(destinations[event.key]);
});
track.addEventListener('scroll', syncAlbum, { passive: true });
new ResizeObserver(syncAlbum).observe(track);
controls.hidden = false;
syncAlbum();
