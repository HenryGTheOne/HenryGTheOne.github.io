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

const projectFilters = document.querySelector('.project-filters');

if (projectFilters) {
  const filters = [...projectFilters.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('#project-grid .card')];
  const count = document.querySelector('#project-count');

  projectFilters.hidden = false;
  projectFilters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected || selected.getAttribute('aria-pressed') === 'true') return;

    filters.forEach(button => {
      button.setAttribute('aria-pressed', String(button === selected));
    });

    let visibleCount = 0;
    cards.forEach(card => {
      const matches = selected.dataset.filter === 'all'
        || card.dataset.category === selected.dataset.filter;
      card.hidden = !matches;
      visibleCount += Number(matches);
    });
    count.textContent = `${visibleCount} of ${cards.length} projects shown.`;
  });
}
