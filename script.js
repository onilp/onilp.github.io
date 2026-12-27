const navigation = document.querySelector('.navigation');
const menuButton = navigation.querySelector('.menu-toggle');
const links = navigation.querySelector('.nav-links');
// Keep this breakpoint in sync with the mobile layout in style.css.
const mobile = window.matchMedia('(max-width: 44rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  links.hidden = mobile.matches && !open;
}

function syncLayout() {
  const focused = document.activeElement;
  menuButton.hidden = !mobile.matches;
  setMenu(false);

  if (links.hidden && links.contains(focused)) {
    menuButton.focus();
  } else if (menuButton.hidden && focused === menuButton) {
    links.querySelector('a').focus();
  }
}

menuButton.addEventListener('click', () => setMenu(links.hidden));
links.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !links.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

mobile.addEventListener('change', syncLayout);
syncLayout();
