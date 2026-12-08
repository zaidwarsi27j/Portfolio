const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const hero = document.querySelector('.hero');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (motion.matches) entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

hero.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse') return;
  const rect = hero.getBoundingClientRect();
  const horizontal = (event.clientX - rect.left) / rect.width - 0.5;
  const vertical = (event.clientY - rect.top) / rect.height - 0.5;
  hero.style.setProperty('--tilt-y', horizontal * 22 + 'deg');
  hero.style.setProperty('--tilt-x', vertical * -20 + 'deg');
});

function resetTilt() {
  hero.style.removeProperty('--tilt-y');
  hero.style.removeProperty('--tilt-x');
}

hero.addEventListener('pointerleave', resetTilt);
motion.addEventListener('change', event => {
  if (!event.matches) resetTilt();
});

