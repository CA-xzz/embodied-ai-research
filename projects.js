(() => {
  const links = [...document.querySelectorAll('.section-nav a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const activate = id => links.forEach(link => {
    const active = link.hash === `#${id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  activate(location.hash.slice(1) || 'top');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (visible.length) activate(visible[visible.length - 1].target.id);
    }, {rootMargin: '-150px 0px -55% 0px', threshold: 0});
    sections.forEach(section => observer.observe(section));
  }
  links.forEach(link => link.addEventListener('click', () => activate(link.hash.slice(1))));
})();
