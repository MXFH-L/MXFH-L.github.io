(() => {
  const album = document.querySelector('.album');
  const frames = [...album.querySelectorAll('.frame')];
  const topics = [...album.querySelectorAll('[data-topic]')];
  const viewer = album.querySelector('dialog');
  const full = viewer.querySelector('img');
  const stage = album.querySelector('.frames');
  let index;

  function viewPhoto() {
    const img = frames[index].querySelector('img');
    full.src = img.src;
    full.alt = img.alt;
  }

  function show(next, updateURL = true) {
    index = (next + frames.length) % frames.length;
    frames.forEach((frame, i) => {
      frame.classList.toggle('selected', i === index);
      frame.inert = i !== index;
      topics[i].setAttribute('aria-pressed', String(i === index));
    });
    if (viewer.open) viewPhoto();
    if (updateURL) history.replaceState(null, '', '#' + frames[index].dataset.photo);
  }

  function fromLink() {
    const id = location.hash.slice(1);
    const i = frames.findIndex(frame => frame.dataset.photo === id);
    if (i >= 0 || index === undefined || !id) show(Math.max(0, i), false);
  }

  topics.forEach((button, i) => button.addEventListener('click', () => show(i)));
  album.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.step)));
  });
  album.querySelector('.enlarge').addEventListener('click', () => {
    viewPhoto();
    viewer.showModal();
  });
  viewer.querySelector('.close-photo').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    if (!viewer.open) full.removeAttribute('src');
  });

  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    if (topics.includes(event.target)) topics[index].focus({preventScroll: true});
  });

  for (const element of [stage, viewer]) {
    let origin;
    element.addEventListener('touchstart', event => {
      origin = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
    }, {passive: true});
    element.addEventListener('touchcancel', () => { origin = null; });
    // Claim horizontal swipes before the browser interprets them as a fling.
    element.addEventListener('touchmove', event => {
      if (!origin || !event.cancelable || event.touches.length !== 1) return;
      const dx = Math.abs(event.touches[0].clientX - origin.clientX);
      const dy = Math.abs(event.touches[0].clientY - origin.clientY);
      if (dx > 8 && dx > 1.5 * dy) event.preventDefault();
    }, {passive: false});
    element.addEventListener('touchend', event => {
      if (!origin || event.touches.length) return;
      const dx = event.changedTouches[0].clientX - origin.clientX;
      const dy = event.changedTouches[0].clientY - origin.clientY;
      origin = null;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (event.cancelable) event.preventDefault();
        show(index - Math.sign(dx));
      }
    }, {passive: false});
  }

  window.addEventListener('hashchange', fromLink);
  fromLink();
  album.classList.add('ready');
})();
