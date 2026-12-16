const menu = document.querySelector('.nav-menu');
const trigger = menu.querySelector('summary');
const header = menu.closest('header');
const background = document.querySelectorAll('main, .footer, .mobile-contact, .skip');

// Shift the bar without reflowing the page or changing the scroll position.
function updateHeader() {
  header.classList.toggle('is-compact', window.scrollY > 80);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('pageshow', updateHeader);

// Highlight the FAQ when the reader reaches it on the contact page.
const faqSection = document.getElementById('faq');
if (faqSection && 'IntersectionObserver' in window) {
  const contactLinks = header.querySelectorAll('a[aria-current="page"]');
  const faqLinks = header.querySelectorAll('a[href="#faq"]');
  new IntersectionObserver(([entry]) => {
    for (const link of contactLinks) {
      if (entry.isIntersecting) link.removeAttribute('aria-current');
      else link.setAttribute('aria-current', 'page');
    }
    for (const link of faqLinks) {
      if (entry.isIntersecting) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-85px 0px -120px 0px' }).observe(faqSection);
}

function syncMenu() {
  background.forEach(element => { element.inert = menu.open; });
}
menu.addEventListener('toggle', syncMenu);
document.addEventListener('keydown', event => {
  if (!menu.open) return;
  if (event.key === 'Escape') {
    menu.open = false;
    trigger.focus({preventScroll: true});
  }
  if (event.key === 'Tab') {
    const first = header.querySelector('.brand');
    const last = menu.querySelector('.menu-shortcut:last-child');
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
header.addEventListener('click', event => {
  if (event.target.closest('a')) menu.open = false;
});
window.addEventListener('pageshow', () => { menu.open = false; syncMenu(); });
window.matchMedia('(min-width: 1051px)').addEventListener('change', event => {
  if (event.matches) menu.open = false;
});

const mobileContact = document.querySelector('.mobile-contact');
if (mobileContact && 'IntersectionObserver' in window) {
  const linksInView = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const visible = entry.target.id === 'planoa' ? entry.isIntersecting : entry.intersectionRatio >= .8;
      if (visible) linksInView.add(entry.target);
      else linksInView.delete(entry.target);
    }
    mobileContact.hidden = linksInView.size > 0;
  }, { threshold: [0, .8] });
  document.querySelectorAll('.hero .button, .action .button, #planoa').forEach(button => observer.observe(button));
}
