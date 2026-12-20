const button = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');

if (button && nav) {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    button.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }));
}

document.querySelectorAll('.nav-group').forEach(group => {
  const toggle = group.querySelector('.submenu-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    group.classList.toggle('open', !open);
  });
  group.addEventListener('keydown', e => {
    if (e.key === 'Escape') { toggle.setAttribute('aria-expanded', 'false'); group.classList.remove('open'); toggle.focus(); }
  });
  document.addEventListener('click', e => {
    if (!group.contains(e.target)) { toggle.setAttribute('aria-expanded', 'false'); group.classList.remove('open'); }
  });
});
