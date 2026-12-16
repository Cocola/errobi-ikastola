// The link still works as a normal browser navigation when motion is reduced.
const root = document.documentElement;
const reducePageMotion = matchMedia('(prefers-reduced-motion: reduce)');
let leaving = false;

document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download') ||
      (link.target && link.target !== '_self') || reducePageMotion.matches) return;

  const destination = new URL(link.href);
  if (!['https:', 'http:'].includes(destination.protocol) ||
      destination.origin !== location.origin ||
      (destination.pathname === location.pathname && destination.search === location.search)) return;

  event.preventDefault();
  if (leaving) return;
  leaving = true;
  root.classList.add('leaving-page');
  const panel = document.querySelector('.print-intro');
  let timeout;
  function navigate() {
    clearTimeout(timeout);
    panel.removeEventListener('animationend', onEnd);
    location.assign(destination.href);
  }
  function onEnd(event) {
    if (event.target === panel && event.animationName === 'cover-page') navigate();
  }
  panel.addEventListener('animationend', onEnd);
  timeout = setTimeout(navigate, 300);
});

window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  leaving = false;
  root.classList.remove('leaving-page');
  root.classList.add('internal-entry');
  const panel = document.querySelector('.print-intro');
  panel.replaceWith(panel.cloneNode(true));
});

// Both translations share the same section identifiers.
const languageLink = document.querySelector('.language');
function syncLanguageSection() {
  const section = document.getElementById(location.hash.slice(1));
  languageLink.hash = section?.matches('main :is(section, figure, details)[id]') ? location.hash : '';
}
syncLanguageSection();
window.addEventListener('hashchange', syncLanguageSection);
