const sectionsReady = import('./sections.js').then(({ mountSections }) => mountSections());

const drawer = document.querySelector('#navigation-drawer');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 860px)');
let destinationAfterClose = null;

function closeDrawer() {
  if (drawer.open) drawer.close();
}

toggle.addEventListener('click', () => {
  if (drawer.open) return;
  drawer.showModal();
  toggle.setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('nav-drawer-open');
});

drawer.addEventListener('click', (event) => {
  if (event.target === drawer || event.target.closest('.drawer-close')) {
    closeDrawer();
    return;
  }
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  destinationAfterClose = document.getElementById(link.hash.slice(1));
  closeDrawer();
});

drawer.addEventListener('close', () => {
  document.documentElement.classList.remove('nav-drawer-open');
  toggle.setAttribute('aria-expanded', 'false');
  if (destinationAfterClose) {
    destinationAfterClose.tabIndex = -1;
    destinationAfterClose.focus({ preventScroll: true });
    destinationAfterClose = null;
  } else {
    const focusTarget = mobile.matches ? toggle : document.querySelector('.wordmark');
    focusTarget.focus({ preventScroll: true });
  }
});

mobile.addEventListener('change', () => {
  if (!mobile.matches) closeDrawer();
});

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor?.hash && !document.getElementById(anchor.hash.slice(1))) {
    event.preventDefault();
    sectionsReady.then(() => {
      const target = document.getElementById(anchor.hash.slice(1));
      if (!target) return;
      location.hash = anchor.hash;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
    return;
  }
  const trigger = event.target.closest('a[href="#booking"], [data-book-service], [data-book-doctor]');
  if (!trigger) return;
  document.dispatchEvent(new CustomEvent('velora:booking', {
    detail: { serviceId: trigger.dataset.bookService, doctorId: trigger.dataset.bookDoctor },
  }));
});

const initialHash = location.hash;
sectionsReady.then(() => {
  if (location.hash !== initialHash) return;
  const initialSection = initialHash ? document.getElementById(initialHash.slice(1)) : null;
  if (initialSection?.closest('#page-sections')) {
    requestAnimationFrame(() => initialSection.scrollIntoView({ behavior: 'instant' }));
  }
});
