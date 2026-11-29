// Sticky header: hairline once scrolled; on phones the bar's button hides while the hero buttons are on screen.
(function () {
  var header = document.querySelector('.site-header');
  var heroCta = document.querySelector('.hero .actions');
  if (!header) return;
  var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      header.classList.toggle('hero-cta-visible', e[0].isIntersecting);
    }, { rootMargin: '-60px 0px 0px 0px' }).observe(heroCta);
  }
})();
