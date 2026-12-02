(() => {
  'use strict';
  const root = document.querySelector('[data-single-task]');
  if (!root) return;
  const data = JSON.parse(document.getElementById('single-task-data').textContent);
  const methodNames = {comparison: '三种方法并排对比', sft: 'SFT', ppo: 'PPO', 'ppo-value': 'PPO＋价值引导规划（K=4）'};

  root.querySelectorAll('[data-task-video]').forEach(card => {
    const task = data.tasks.find(item => String(item.task_id) === card.dataset.taskVideo);
    const video = card.querySelector('video');
    const stage = card.querySelector('.st-video-stage');
    const status = card.querySelector('[data-video-status]');
    const buttons = card.querySelectorAll('[data-video-method]');

    buttons.forEach(button => button.addEventListener('click', () => {
      const method = button.dataset.videoMethod;
      if (button.getAttribute('aria-pressed') === 'true') return;
      video.pause();
      const source = method === 'comparison' ? task.video.comparison : task.video.methods[method];
      video.poster = method === 'comparison' ? task.video.poster : source.replace('.mp4', '.jpg');
      video.src = source;
      video.setAttribute('aria-label', `任务 ${task.task_id}：${task.name}，${methodNames[method]}执行示例`);
      video.load();
      stage.classList.toggle('is-solo', method !== 'comparison');
      status.textContent = `${methodNames[method]} · 同一场景 · 原速回放`;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    }));
  });
})();
