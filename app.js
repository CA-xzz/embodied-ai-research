const stageContent = {
  planner: ['VLM Planner · 生成可执行策略', '规划器根据语言指令、场景观测、历史执行反馈及 Skill API 动态生成 Python Policy，通过条件判断、循环与技能调用组织长程操作。'],
  runtime: ['Execution Runtime · 策略代码执行', '运行 VLM 生成的 Python Policy，通过 Skill Registry 查找并调用技能，负责参数检查、执行预算控制、异常处理和结果返回。技能失败或发生异常时，可中断当前策略，将失败信息返回 Harness，触发重新规划。'],
  registry: ['Skill Registry · 技能目录与统一接口', '统一注册技能名称、功能描述、输入参数及对应的执行函数，覆盖几何控制和 VLA 学习型技能。Planner 根据技能描述生成调用代码，Runtime 根据技能名称找到对应的执行函数。'],
  hooks: ['Lifecycle Hooks · 技能执行前后的统一回调', '在技能执行前、执行后和发生异常时自动触发回调。执行前检查参数和执行条件；执行后校验结果、更新状态并记录日志；发生异常时记录错误、中断执行并通知 Harness 进行任务恢复。']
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
