/**
 * animations.js
 * ------------------------------------------------------------
 * Responsible for purely visual, non-interactive animations:
 * the "reveal on scroll" effect applied to elements with the
 * `.reveal` class (see components.css).
 *
 * This file does not depend on any other module and can be
 * loaded independently on any page.
 * ------------------------------------------------------------
 */
window.SBT = window.SBT || {};

SBT.animations = (function () {

  /**
   * Watches every `.reveal` element and adds the `.in` class
   * once it enters the viewport, triggering the CSS transition
   * defined in components.css.
   */
  function initRevealOnScroll() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    // Respect prefers-reduced-motion: just show everything immediately.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
  }

  return {
    init: initRevealOnScroll
  };
})();
