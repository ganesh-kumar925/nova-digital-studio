/* ==========================================================================
   NOVA DIGITAL STUDIO — ANIMATIONS & COUNTERS (animations.js)
   Handles:
   1. Page loading preloader
   2. Scroll-triggered reveal animations
   3. Animated statistics counters
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Hides the preloader smoothly once the page is ready.
   */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hidePreloader = () => {
      preloader.classList.add('is-hidden');
    };

    window.addEventListener('load', () => {
      setTimeout(hidePreloader, 350);
    });

    // Fallback in case load event takes too long
    setTimeout(hidePreloader, 1800);
  }

  /**
   * Animates a numeric counter element from 0 up to its data-target value.
   * @param {HTMLElement} counterEl
   */
  function animateCounter(counterEl) {
    const target = Number(counterEl.dataset.target || 0);
    const duration = 1400;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      counterEl.textContent = String(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counterEl.textContent = String(target);
      }
    }

    requestAnimationFrame(update);
  }

  /**
   * Observes elements with `.reveal` and `.counter` to trigger animations on scroll.
   */
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll('.reveal');
    const counterEls = document.querySelectorAll('.counter');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      counterEls.forEach((el) => {
        el.textContent = el.dataset.target || '0';
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initScrollAnimations();
  });
})();
