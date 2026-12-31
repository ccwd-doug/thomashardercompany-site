/** Header, mobile menu and "back to top" button, on every page. */
const root = document.documentElement;
const header = document.querySelector<HTMLElement>('[data-header]');

const onScroll = () => {
  header?.classList.toggle('is-stuck', scrollY > 1);
  root.classList.toggle('is-scrolled', scrollY > 100);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const setOpen = (open: boolean) => {
  header?.classList.toggle('nav-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
};
toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || toggle?.getAttribute('aria-expanded') !== 'true') return;
  setOpen(false);
  toggle.focus();
});
document.querySelectorAll<HTMLButtonElement>('[data-nav-expand]').forEach((button) =>
  button.addEventListener('click', () => button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'))),
);
document.querySelector('[data-to-top]')?.addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo({ top: 0 });
});
