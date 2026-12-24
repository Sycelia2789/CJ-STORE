(() => {
  const backToTopLink = document.querySelector('.back-to-top');
  backToTopLink?.addEventListener('click', (event) => {
    event.preventDefault();
    window.history.replaceState(null, '', '#accueil');
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  });

  const revealTargets = document.querySelectorAll(
    '.hero-section, .material-heading, .material-card, .catalogue-heading, .catalogue-card, .offers-heading, .offer-card, .client-demand .contact-content'
  );

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((element) => element.classList.add('scroll-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('scroll-revealed');
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  revealTargets.forEach((element, index) => {
    element.style.setProperty('--scroll-reveal-delay', `${Math.min(index % 5, 4) * 70}ms`);
    element.classList.add('scroll-reveal');
    observer.observe(element);
  });
})();
