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
  const openImage = event => { if (!dialog?.showModal) return; event.preventDefault(); dialog.showModal(); };
  document.querySelector('[data-lightbox]')?.addEventListener('click', openImage);
  document.querySelector('[data-open-image]')?.addEventListener('click', event => {
    if (dialog?.showModal) openImage(event);
    else window.open('assets/capture-interface.png', '_blank', 'noopener');
  });
  document.querySelector('[data-close-image]')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
})();
