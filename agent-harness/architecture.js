(() => {
  const diagram = document.querySelector('[data-harness-diagram]');
  if (!diagram) return;
  const svg = diagram.querySelector('.harness-connections');
  const box = name => {
    const rect = diagram.querySelector(`[data-module="${name}"]`).getBoundingClientRect();
    const origin = diagram.getBoundingClientRect();
    return {left: rect.left - origin.left, right: rect.right - origin.left,
      top: rect.top - origin.top, bottom: rect.bottom - origin.top,
      x: rect.left - origin.left + rect.width / 2, y: rect.top - origin.top + rect.height / 2};
  };
  const draw = () => {
    const context = box('context'), registry = box('registry'), planner = box('planner');
    const runtime = box('runtime'), hooks = box('hooks'), skills = box('skills'), result = box('result');
    svg.setAttribute('viewBox', `0 0 ${diagram.clientWidth} ${diagram.clientHeight}`);
    const contextX = Math.max(planner.left + 28, Math.min(context.x, planner.right - 28));
    const hookLane = runtime.left - (runtime.left - hooks.right) * .4;
    const paths = {
      'context-planner': `M ${context.x} ${context.bottom + 2} V ${(context.bottom + planner.top) / 2} H ${contextX} V ${planner.top - 7}`,
      'registry-planner': `M ${registry.right + 2} ${registry.y} H ${planner.left - 7}`,
      'registry-runtime': `M ${registry.x} ${registry.bottom + 2} V ${runtime.y - 20} H ${runtime.left - 7}`,
      'planner-runtime': `M ${planner.x} ${planner.bottom + 2} V ${runtime.top - 7}`,
      'runtime-skills': `M ${runtime.x} ${runtime.bottom + 2} V ${skills.top - 7}`,
      'runtime-hooks': `M ${runtime.left - 2} ${runtime.y + 20} H ${hookLane} V ${hooks.y} H ${hooks.right + 7}`,
      'skills-result': `M ${skills.x} ${skills.bottom + 2} V ${result.top - 7}`,
      'result-context': `M ${result.left - 2} ${result.y} H 24 V ${context.y} H ${context.left - 7}`
    };
    Object.entries(paths).forEach(([name, path]) => svg.querySelector(`[data-edge="${name}"]`).setAttribute('d', path));
  };
  let frame;
  const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(diagram);
    diagram.querySelectorAll('[data-module]').forEach(module => observer.observe(module));
  }
  window.addEventListener('resize', schedule);
  if (document.fonts) document.fonts.ready.then(schedule);
  schedule();
})();
