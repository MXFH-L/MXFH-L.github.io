// Keep the navigation readable over both the hero and the paper background.
const hero = document.querySelector('.hero');
if (hero) {
  const header = document.querySelector('.site-header');
  const update = () => {
    header.classList.toggle('on-paper', window.scrollY > 32);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
}
