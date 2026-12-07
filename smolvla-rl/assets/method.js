(() => {
  'use strict';
  const demo = document.querySelector('[data-planning-demo]');
  if (!demo) return;
  demo.querySelectorAll('[data-planning-case]').forEach(button => {
    button.addEventListener('click', () => {
      const retain = button.dataset.planningCase === 'retain';
      const selected = retain ? 0 : 2;
      demo.querySelectorAll('[data-planning-case]').forEach(item => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      demo.querySelectorAll('[data-candidate]').forEach(row => {
        const index = Number(row.dataset.candidate);
        row.classList.toggle('is-selected', index === selected);
        row.querySelector('[data-candidate-assessment]').textContent = index === 0
          ? '比较基准' : index === selected ? '达到替换条件' : '未达替换条件';
        row.querySelector('[data-candidate-selection]').textContent = index === selected ? '执行' : '';
      });
      demo.querySelector('.mt-choice').textContent = retain
        ? '保留 PPO 原动作。'
        : '执行候选 3。';
    });
  });
})();
