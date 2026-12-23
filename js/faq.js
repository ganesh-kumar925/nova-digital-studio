/* ==========================================================================
   NOVA DIGITAL STUDIO — FAQ ACCORDION (faq.js)
   Accessible accordion behavior for the Frequently Asked Questions section.
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Initializes click & keyboard accordion behavior on `.faq-item` elements.
   */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      const button = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!button || !answer) return;

      button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';

        // Close other open FAQ items for a cleaner reading experience
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            const otherBtn = otherItem.querySelector('.faq-question');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            otherItem.classList.remove('is-open');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherAnswer) otherAnswer.hidden = true;
          }
        });

        // Toggle current item
        item.classList.toggle('is-open', !isOpen);
        button.setAttribute('aria-expanded', String(!isOpen));
        answer.hidden = isOpen;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initFaqAccordion);
})();
