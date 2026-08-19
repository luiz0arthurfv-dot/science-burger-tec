/**
 * navigation.js
 * ------------------------------------------------------------
 * Responsible for:
 *  - the mobile hamburger menu (open/close);
 *  - marking the current page's link as active (aria-current);
 *  - closing the mobile menu automatically when a link is clicked.
 *
 * Depends on markup shared by every page's <header> (see
 * header.css / the header partial replicated in each HTML file).
 * ------------------------------------------------------------
 */
window.SBT = window.SBT || {};

SBT.navigation = (function () {

  /**
   * Toggles the mobile nav panel and keeps the aria-expanded
   * state on the trigger button in sync for screen readers.
   */
  function initMobileMenu() {
    const trigger = document.getElementById('burgerMenuToggle');
    const mobilePanel = document.getElementById('navLinksMobile');
    if (!trigger || !mobilePanel) return;

    trigger.addEventListener('click', () => {
      const isOpen = mobilePanel.classList.toggle('show');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the panel after navigating to a new section/page.
    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobilePanel.classList.remove('show');
        trigger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /**
   * Highlights the nav link that matches the current page by
   * comparing each link's pathname against location.pathname.
   * Works for both index.html and pages/*.html.
   */
  function markActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const allLinks = document.querySelectorAll('.nav-links a, .nav-links-mobile a');

    allLinks.forEach((link) => {
      const linkPath = link.getAttribute('href').split('/').pop();
      if (linkPath === currentPath) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  function init() {
    initMobileMenu();
    markActiveLink();
  }

  return { init };
})();
