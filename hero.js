import { canPlay, recordPlay } from './hero-frequency.mjs';

(() => {
  const root = document.documentElement;
  const scene = document.getElementById('heroScene');
  const video = document.getElementById('heroVideo');
  if (!scene || !video) return;
  const pause = document.getElementById('heroPause');
  const controls = scene.querySelector('.hero-controls');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let storage = null;
  try { storage = window.localStorage; } catch {}
  let animations = [], started = false, preparing = false, attempted = false, manualPause = false, generation = 0;
  const running = () => animations.some(animation => animation.playState === 'running');
  const sync = () => {
    const active = running();
    pause.textContent = active ? 'Пауза' : 'Продолжить';
    pause.setAttribute('aria-label', active ? 'Приостановить анимацию' : 'Продолжить анимацию');
    controls.hidden = !animations.length || animations.every(animation => animation.playState === 'finished');
  };
  const fallback = reason => {
    generation++;
    video.pause();
    animations.forEach(animation => animation.cancel());
    animations = [];
    scene.classList.remove('is-playing');
    root.dataset.heroIntro = 'static';
    scene.dataset.intro = reason;
    controls.hidden = true;
  };
  const start = async () => {
    if (attempted || reduced.matches || document.hidden || root.dataset.heroIntro === 'static') return;
    attempted = true;
    const current = ++generation;
    const play = async () => {
      if (current !== generation || reduced.matches) return;
      if (!canPlay(storage)) { fallback('limited'); return; }
      video.currentTime = 0;
      video.muted = true;
      try {
        await video.play();
        if (current !== generation) { video.pause(); return; }
        if (!recordPlay(storage)) { fallback('limited'); return; }
        scene.classList.add('is-playing');
        root.dataset.heroIntro = 'playing';
        scene.dataset.intro = 'playing';
        animations = scene.getAnimations({subtree:true});
        animations.forEach(animation => { animation.onfinish = sync; });
        started = true;
        controls.hidden = false;
        sync();
      } catch { if (current === generation) fallback('unavailable'); }
    };
    // Serialize the budget check and playback claim across tabs in this browser.
    if (navigator.locks) await navigator.locks.request('morevi-hero-play', play);
    else await play();
  };
  const prepare = () => {
    if (reduced.matches) { fallback('reduced'); return; }
    if (root.dataset.heroIntro === 'static') { fallback('static'); return; }
    if (started || attempted || document.hidden) return;
    if (!canPlay(storage)) { fallback('limited'); return; }
    if (!preparing) {
      preparing = true;
      scene.dataset.intro = 'loading';
      video.querySelectorAll('source[data-src]').forEach(source => { source.src = source.dataset.src; });
      video.preload = 'auto';
      video.load();
    }
    if (video.readyState >= 3) start();
  };
  pause.addEventListener('click', () => {
    if (running()) {
      video.pause();
      animations.forEach(animation => animation.pause());
      manualPause = true;
    } else {
      if (video.currentTime < video.duration) video.play().catch(() => {});
      animations.forEach(animation => { if (animation.playState !== 'finished') animation.play(); });
      manualPause = false;
    }
    sync();
  });
  document.addEventListener('hero-intro-timeout', () => fallback('timeout'));
  video.addEventListener('error', () => fallback('unavailable'));
  video.addEventListener('canplay', start);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      video.pause();
      animations.forEach(animation => { if (animation.playState === 'running') animation.pause(); });
    } else if (started && !manualPause && !reduced.matches) {
      if (video.currentTime < video.duration) video.play().catch(() => {});
      animations.forEach(animation => { if (animation.playState === 'paused') animation.play(); });
    } else if (!started) prepare();
    sync();
  });
  reduced.addEventListener('change', () => reduced.matches ? fallback('reduced') : prepare());
  prepare();
})();
