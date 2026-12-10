const videos = [...document.querySelectorAll('video')];
const rateControl = document.getElementById('playback-rate');
rateControl.addEventListener('change', () => {
  videos.forEach(video => { video.playbackRate = Number(rateControl.value); });
});
videos.forEach(video => {
  video.addEventListener('play', () => {
    videos.forEach(other => { if (other !== video) other.pause(); });
    video.playbackRate = Number(rateControl.value);
  });
  video.addEventListener('error', () => {
    const figure = video.closest('figure');
    if (figure.querySelector('.video-error')) return;
    const note = document.createElement('p');
    note.className = 'video-error';
    note.textContent = '视频暂时无法播放，请刷新页面后重试。';
    const caption = figure.querySelector('figcaption') || figure.appendChild(document.createElement('figcaption'));
    caption.prepend(note);
  });
});
