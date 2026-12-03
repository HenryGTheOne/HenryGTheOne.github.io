const theme = document.querySelector('#theme');
let dark = matchMedia('(prefers-color-scheme: dark)').matches;
try { dark = (localStorage.getItem('theme') || (dark ? 'dark' : 'light')) === 'dark'; } catch {}
function applyTheme() {
  document.documentElement.classList.toggle('dark', dark);
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-pressed', String(dark));
}
applyTheme();
theme.onclick = () => {
  dark = !dark;
  applyTheme();
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
};
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
nav.onclick = () => toggleMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
