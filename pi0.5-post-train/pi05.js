(() => {
  const videos = [...document.querySelectorAll('video')];
  videos.forEach(video => video.addEventListener('play', () => videos.forEach(other => { if (other !== video) other.pause(); })));
  document.querySelectorAll('[data-fullscreen]').forEach(button => button.addEventListener('click', async () => {
    const video = button.closest('figure').querySelector('video');
    try {
      if (video.requestFullscreen) await video.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      else window.open(video.querySelector('source').src, '_blank', 'noopener');
    } catch { window.open(video.querySelector('source').src, '_blank', 'noopener'); }
  }));
  const dialog = document.querySelector('.pi-image-dialog');
  document.querySelectorAll('[data-lightbox]').forEach(link => {
    const figure = link.closest('figure');
    const openImage = event => {
      if (!dialog?.showModal) {
        if (event.currentTarget !== link) window.location.assign(link.href);
        return;
      }
      event.preventDefault();
      const preview = link.querySelector('img');
      const image = dialog.querySelector('img');
      image.src = link.href;
      image.alt = preview.alt;
      image.width = preview.width;
      image.height = preview.height;
      dialog.querySelector('h2').textContent = figure.querySelector('figcaption span')?.textContent || figure.getAttribute('aria-label');
      dialog.classList.toggle('pi-chart-dialog', link.hasAttribute('data-wide-image'));
      dialog.showModal();
      dialog.querySelector('.pi-dialog-image').scrollLeft = 0;
      dialog.scrollTop = 0;
    };
    link.addEventListener('click', openImage);
    figure.querySelector('[data-open-image]')?.addEventListener('click', openImage);
  });
  document.querySelector('[data-close-image]')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
})();
