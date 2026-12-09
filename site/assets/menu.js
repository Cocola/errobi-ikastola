const menu = document.querySelector('.nav-menu');
const trigger = menu.querySelector('summary');
const header = menu.closest('header');
const background = document.querySelectorAll('main, .footer, .mobile-contact, .skip');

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
      if (entry.intersectionRatio >= .8) linksInView.add(entry.target);
      else linksInView.delete(entry.target);
    }
    mobileContact.hidden = linksInView.size > 0;
  }, { threshold: .8 });
  document.querySelectorAll('.hero .button, .school-cover .button, .action .button').forEach(button => observer.observe(button));
}
