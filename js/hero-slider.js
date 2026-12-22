(() => {
  const hero = document.querySelector('.hero-slider');
  const slides = hero?.querySelectorAll('.hero-slide');
  const control = hero?.querySelector('.slider-control');

  if (!slides || slides.length < 2 || !control) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let paused = false;
  let timer;

  function showNext() {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }

  function updateRotation() {
    clearInterval(timer);
    control.hidden = reducedMotion.matches;
    control.textContent = paused ? 'Play slideshow' : 'Pause slideshow';

    if (!paused && !reducedMotion.matches && !document.hidden) {
      timer = setInterval(showNext, 8000);
    }
  }

  control.addEventListener('click', () => {
    paused = !paused;
    updateRotation();
  });

  reducedMotion.addEventListener('change', updateRotation);
  document.addEventListener('visibilitychange', updateRotation);
  updateRotation();
})();
