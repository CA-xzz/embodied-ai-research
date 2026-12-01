(() => {
  'use strict';
  const root = document.querySelector('[data-single-task]');
  if (!root) return;
  const data = JSON.parse(document.getElementById('single-task-data').textContent);
  const video = document.getElementById('st-video');
  const stage = document.getElementById('st-video-stage');
  const title = document.getElementById('st-video-title');
  const status = document.getElementById('st-video-status');
  let task = data.tasks[0];
  let method = 'comparison';
  const methodNames = {comparison: '三种方法并排对比', sft: 'SFT', ppo: 'PPO', 'ppo-value': 'PPO＋价值引导规划（K=4）'};
  function updateVideo() {
    video.pause();
    const source = method === 'comparison' ? task.video.comparison : task.video.methods[method];
    video.poster = method === 'comparison' ? task.video.poster : source.replace('.mp4', '.jpg');
    video.src = source;
    video.setAttribute('aria-label', `任务 ${task.task_id}：${task.name}，${methodNames[method]}执行示例`);
    video.load();
    stage.classList.toggle('is-solo', method !== 'comparison');
    title.textContent = `任务 ${task.task_id} · ${task.name}`;
    status.textContent = `${methodNames[method]} · 同一场景 · 原速回放`;
    root.querySelectorAll('[data-clip-step]').forEach((item, i) => {
      item.textContent = `${i === 0 ? '未完成' : '完成'} · ${task.video.steps[i]} 步`;
    });
  }
  root.querySelectorAll('[data-video-task]').forEach(button => button.addEventListener('click', () => {
    task = data.tasks.find(t => String(t.task_id) === button.dataset.videoTask);
    root.querySelectorAll('[data-video-task]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    updateVideo();
  }));
  root.querySelectorAll('[data-video-method]').forEach(button => button.addEventListener('click', () => {
    method = button.dataset.videoMethod;
    root.querySelectorAll('[data-video-method]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    updateVideo();
  }));
})();
