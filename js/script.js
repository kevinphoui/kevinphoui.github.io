const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const theme = document.querySelector('.theme');

menu.hidden = false;
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'false';
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('a').focus({ preventScroll: true });
});

document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.masthead')) menu.setAttribute('aria-expanded', 'false');
});

const root = document.documentElement;
theme.hidden = false;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

document.querySelector('#year').textContent = new Date().getFullYear();
