(() => {
  const dialog = document.querySelector('.perception-viewer');
  if (!dialog?.showModal) return;

  const title = dialog.querySelector('h2');
  const viewport = dialog.querySelector('.viewer-image');
  const image = viewport.querySelector('img');
  const scale = dialog.querySelector('.viewer-scale');

  document.querySelectorAll('.enlarge-image').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const figure = link.closest('figure');
      title.textContent = figure.querySelector('h4').textContent;
      image.alt = figure.querySelector('img').alt;
      image.src = link.href;
      dialog.classList.toggle('is-local', Boolean(figure.closest('.local-structure, .gear-closeups')));
      viewport.classList.remove('original-size');
      scale.setAttribute('aria-pressed', 'false');
      dialog.showModal();
      viewport.scrollTo(0, 0);
    });
  });

  scale.addEventListener('click', () => {
    const originalSize = viewport.classList.toggle('original-size');
    scale.setAttribute('aria-pressed', String(originalSize));
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
