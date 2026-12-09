(() => {
  const header = document.getElementById('siteHeader');
  const scene = document.getElementById('aboutScene');
  const letters = [...scene.querySelectorAll('.about-letters span')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, sceneVisible = false;
  const draw = () => {
    frame = 0;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    if (!sceneVisible && !reduced.matches) return;
    const rect = scene.getBoundingClientRect();
    const distance = Math.min(window.innerHeight * .7, 620);
    const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight * .96 - rect.top) / distance));
    const spread = 1 - Math.pow(1 - progress, 1.25);
    scene.style.setProperty('--spread', spread.toFixed(4));
    letters.forEach(letter => {
      const x = parseFloat(letter.style.getPropertyValue('--x'));
      const y = parseFloat(letter.style.getPropertyValue('--y'));
      // Travel all the way from behind the centre of the photograph to its outer edges.
      letter.style.setProperty('--tx', ((x - 50) * rect.width * .011 * spread).toFixed(2) + 'px');
      letter.style.setProperty('--ty', ((y - 50) * rect.height * .0105 * spread).toFixed(2) + 'px');
      letter.style.setProperty('--depth', (-240 + 260 * spread).toFixed(2) + 'px');
      letter.style.setProperty('--scale', (.4 + .6 * spread).toFixed(4));
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
  new IntersectionObserver(entries => {
    sceneVisible = entries[0].isIntersecting;
    schedule();
  }, {rootMargin:'100px'}).observe(scene);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  draw();
})();
