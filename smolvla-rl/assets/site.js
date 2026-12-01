(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const closeMenu = () => { menu?.setAttribute('aria-expanded', 'false'); nav?.classList.remove('is-open'); };
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  window.matchMedia('(min-width:641px)').addEventListener('change', closeMenu);

  document.querySelectorAll('[data-chart-unit]').forEach(button => {
    button.addEventListener('click', () => {
      const chart = button.closest('.chart');
      const unit = button.dataset.chartUnit;
      chart.querySelectorAll('[data-chart-unit]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      chart.querySelectorAll('.bar-row').forEach(row => {
        row.querySelector('[data-value]').textContent = unit === 'count' ? `${row.dataset.successes} / 500` : `${Number(row.dataset.rate).toFixed(1)}%`;
      });
      const axis = chart.querySelector('.chart-axis');
      axis.innerHTML = (unit === 'count' ? ['0','125','250','375','500 回合'] : ['0','25','50','75','100%']).map(x => `<span>${x}</span>`).join('');
      chart.querySelector('[data-chart-label]').textContent = unit === 'count' ? '成功回合' : '平均成功率';
    });
  });

  const demo = document.querySelector('[data-sampling-demo]');
  if (demo) {
    const presets = {
      balanced: [0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5],
      difficult: [0.85,0.80,0.25,0.90,0.75,0.20,0.85,0.80,0.30,0.90],
      converging: [0.93,0.91,0.86,0.95,0.90,0.88,0.94,0.92,0.87,0.93]
    };
    const paint = key => {
      const success = presets[key];
      const weights = success.map(s => Math.sqrt(Math.max(1-s, 0.001)));
      const total = weights.reduce((a,b) => a+b, 0);
      const probabilities = weights.map(w => .5 * w / total + .5 / 10);
      demo.querySelectorAll('[data-sampling-preset]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.samplingPreset === key)));
      demo.querySelectorAll('.sampling-column').forEach((column, i) => {
        const percent = probabilities[i] * 100;
        const bar = column.querySelector('.sample-bar');
        column.querySelector('.prob').textContent = `${percent.toFixed(1)}%`;
        bar.style.height = `${percent / 20 * 135}px`;
        bar.classList.toggle('hard', success[i] < .4);
        column.setAttribute('aria-label', `任务 ${i+1}，示例近期成功率 ${(success[i]*100).toFixed(0)}%，采样概率 ${percent.toFixed(1)}%`);
        column.title = column.getAttribute('aria-label');
      });
      demo.querySelector('.sampler-live').textContent = key === 'balanced' ? '各任务表现相同时，采样概率均为 10.0%。' : key === 'difficult' ? '任务 3、6、9 的近期成功率较低，分配到更多采样机会。' : '各任务采样概率在 10% 附近分布。';
    };
    demo.querySelectorAll('[data-sampling-preset]').forEach(button => button.addEventListener('click', () => paint(button.dataset.samplingPreset)));
    paint('difficult');
  }
})();
