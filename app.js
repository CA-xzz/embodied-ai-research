const stageContent = {
  planner: ['VLM Planner · 生成可执行策略', '规划器根据语言指令、场景观测、历史执行反馈及 Skill API 动态生成 Python Policy，通过条件判断、循环与技能调用组织长程操作。'],
  runtime: ['Execution Runtime · 语法检查与执行预算', '通过 ast.parse / ast.walk 检查语法节点和函数调用，再编译执行。sys.settrace 统计策略操作并检查时间预算；Registry 中的技能通过运行器注入的函数调用。'],
  registry: ['Skill Registry · 参数、返回值与状态更新', 'inspect.signature.bind 检查调用参数，统一捕获技能异常，验证返回结果中的 ok 字段，并追加 steps 与 elapsed_seconds。随后读取环境摘要，将技能结果写入 Task Context。'],
  hooks: ['Lifecycle Hooks · 反馈驱动的任务恢复', '结合执行预算管理、异常捕获与结果校验，将执行反馈用于任务恢复和闭环重规划。']
};
document.querySelectorAll('[data-stage]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-stage]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    const [title, description] = stageContent[button.dataset.stage];
    document.getElementById('stage-title').textContent = title;
    document.getElementById('stage-description').textContent = description;
  });
});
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
    figure.querySelector('figcaption').prepend(note);
  });
});
