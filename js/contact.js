/* ==========================================================================
   NOVA DIGITAL STUDIO — CONTACT & NEWSLETTER FORMS (contact.js)
   Handles client-side validation and demo submission feedback.
   Note: Static demo only — does not transmit data to a real server.
   ========================================================================== */

(function () {
  'use strict';

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Shows or clears a field validation error.
   * @param {HTMLElement} input
   * @param {string} errorId
   * @param {string} message
   */
  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  /**
   * Validates the project inquiry form fields.
   * @param {HTMLFormElement} form
   * @returns {boolean}
   */
  function validateContactForm(form) {
    let isValid = true;

    const fullName = form.querySelector('#full-name');
    const email = form.querySelector('#email');
    const phone = form.querySelector('#phone');
    const service = form.querySelector('#service');
    const budget = form.querySelector('#budget');
    const description = form.querySelector('#description');

    if (!fullName.value.trim() || fullName.value.trim().length < 2) {
      setFieldError(fullName, 'error-full-name', 'Please enter your full name.');
      isValid = false;
    } else {
      setFieldError(fullName, 'error-full-name', '');
    }

    if (!EMAIL_REGEX.test(email.value.trim())) {
      setFieldError(email, 'error-email', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError(email, 'error-email', '');
    }

    const digitsOnly = phone.value.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setFieldError(phone, 'error-phone', 'Please enter a valid phone number.');
      isValid = false;
    } else {
      setFieldError(phone, 'error-phone', '');
    }

    if (!service.value) {
      setFieldError(service, 'error-service', 'Please select a service.');
      isValid = false;
    } else {
      setFieldError(service, 'error-service', '');
    }

    if (!budget.value) {
      setFieldError(budget, 'error-budget', 'Please choose an estimated budget.');
      isValid = false;
    } else {
      setFieldError(budget, 'error-budget', '');
    }

    if (!description.value.trim() || description.value.trim().length < 10) {
      setFieldError(
        description,
        'error-description',
        'Please share at least 10 characters about your project.'
      );
      isValid = false;
    } else {
      setFieldError(description, 'error-description', '');
    }

    return isValid;
  }

  /**
   * Initializes the Contact Inquiry Form.
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const successBox = document.getElementById('form-success');
    if (!form) return;

    // Clear individual field errors as the user types/changes input
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        field.classList.remove('is-invalid');
        const errorSpan = field.parentElement.querySelector('.error-message');
        if (errorSpan) errorSpan.textContent = '';
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (successBox) successBox.hidden = true;

      if (!validateContactForm(form)) {
        if (typeof window.showToast === 'function') {
          window.showToast('Please fix the highlighted form fields.', 'error');
        }
        return;
      }

      // Demo submission: clear form, show confirmation banner and toast
      form.reset();
      if (successBox) successBox.hidden = false;
      if (typeof window.showToast === 'function') {
        window.showToast('Demo inquiry validated and cleared! (No server used)', 'success');
      }
    });
  }

  /**
   * Initializes the Footer Newsletter Demo Form.
   */
  function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    if (!newsletterForm || !emailInput) return;

    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();

      if (!EMAIL_REGEX.test(email)) {
        if (typeof window.showToast === 'function') {
          window.showToast('Please enter a valid email for the demo newsletter.', 'error');
        }
        emailInput.focus();
        return;
      }

      newsletterForm.reset();
      if (typeof window.showToast === 'function') {
        window.showToast('Subscribed to demo newsletter! (Demo only)', 'success');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
    initNewsletterForm();
  });
})();
