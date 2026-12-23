/* ==========================================================================
   NOVA DIGITAL STUDIO — MAIN APPLICATION SCRIPT (main.js)
   Handles:
   1. Toast notification helper
   2. Sticky header, mobile hamburger menu & active link highlighting
   3. Back-to-top button
   4. Service "Learn More" pre-fill
   5. Project preview modal
   6. Editable sample pricing packages (stored in LocalStorage)
   ========================================================================== */

(function () {
  'use strict';

  const PRICING_STORAGE_KEY = 'nova_digital_studio_pricing_v1';

  const DEFAULT_PACKAGES = [
    {
      id: 'starter',
      name: 'STARTER',
      price: '₹14,999',
      featured: false,
      features: [
        'One-page website',
        'Responsive design',
        'Basic contact form',
        'Basic SEO structure',
      ],
    },
    {
      id: 'business',
      name: 'BUSINESS',
      price: '₹34,999',
      featured: true,
      features: [
        'Up to five pages',
        'Responsive design',
        'Interactive sections',
        'Contact form',
        'Basic SEO structure',
      ],
    },
    {
      id: 'premium',
      name: 'PREMIUM',
      price: '₹64,999',
      featured: false,
      features: [
        'Up to ten pages',
        'Advanced UI design',
        'Interactive features',
        'More customization',
        'SEO-friendly structure',
      ],
    },
  ];

  let isPricingEditMode = false;

  /**
   * Displays a temporary toast notification.
   * Exposed globally so other modules (like contact.js) can trigger toasts.
   * @param {string} message
   * @param {'info'|'success'|'error'} type
   */
  window.showToast = function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;

    const iconClass =
      type === 'success'
        ? 'fa-circle-check'
        : type === 'error'
          ? 'fa-circle-exclamation'
          : 'fa-circle-info';

    toast.innerHTML = `<i class="fa-solid ${iconClass}" aria-hidden="true"></i><span></span>`;
    toast.querySelector('span').textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 3400);
  };

  /**
   * Initializes sticky header state, mobile menu toggle, and back-to-top button.
   */
  function initNavigationAndScroll() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('main section[id]');

    function closeMobileMenu() {
      if (!navMenu || !navToggle) return;
      navMenu.classList.remove('is-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const willOpen = !navMenu.classList.contains('is-open');
        navMenu.classList.toggle('is-open', willOpen);
        navToggle.classList.toggle('is-active', willOpen);
        navToggle.setAttribute('aria-expanded', String(willOpen));
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    const mobileCta = document.querySelector('.nav-menu__cta-mobile a');
    if (mobileCta) {
      mobileCta.addEventListener('click', closeMobileMenu);
    }

    // Highlight active section & update header/back-to-top on scroll
    function handleScroll() {
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 24);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > 450);
      }

      let currentSectionId = 'home';
      sections.forEach((section) => {
        const top = section.offsetTop - 130;
        if (scrollY >= top) {
          currentSectionId = section.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${currentSectionId}`);
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /**
   * Clicking "Learn More" on a service card pre-selects that service in the contact form.
   */
  function initServiceLinks() {
    const serviceLinks = document.querySelectorAll('.service-card__link[data-service]');
    const serviceSelect = document.getElementById('service');
    if (!serviceLinks.length || !serviceSelect) return;

    serviceLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const selected = link.dataset.service;
        if (selected) {
          serviceSelect.value = selected;
          window.showToast(`Selected "${selected}" in the inquiry form.`, 'info');
        }
      });
    });
  }

  /**
   * Initializes the Project Preview Modal for Featured Projects.
   */
  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const modalImg = document.getElementById('modal-image');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalSummary = document.getElementById('modal-summary');
    const modalFeatures = document.getElementById('modal-features');
    const openButtons = document.querySelectorAll('.view-project-btn');
    const closeTriggers = document.querySelectorAll('[data-close-modal]');

    if (!modal) return;

    function openModal(btn) {
      modalImg.src = btn.dataset.image || '';
      modalImg.alt = btn.dataset.title || 'Project preview';
      modalCategory.textContent = btn.dataset.category || '';
      modalTitle.textContent = btn.dataset.title || '';
      modalSummary.textContent = btn.dataset.summary || '';

      modalFeatures.innerHTML = '';
      const features = (btn.dataset.features || '').split(',').map((item) => item.trim());
      features.filter(Boolean).forEach((feature) => {
        const tag = document.createElement('span');
        tag.className = 'modal__feature-tag';
        tag.textContent = feature;
        modalFeatures.appendChild(tag);
      });

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    openButtons.forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn));
    });

    closeTriggers.forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /**
   * Loads sample pricing packages from LocalStorage or falls back to defaults.
   */
  function loadPackages() {
    try {
      const saved = localStorage.getItem(PRICING_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 3) {
          return parsed;
        }
      }
    } catch {
      // Ignore LocalStorage parse errors and fall back to defaults
    }
    return structuredClone(DEFAULT_PACKAGES);
  }

  /**
   * Saves pricing packages to LocalStorage.
   */
  function savePackages(packages) {
    try {
      localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(packages));
    } catch {
      // Ignore storage quota errors
    }
  }

  /**
   * Renders the Pricing Section (view mode or inline edit mode).
   */
  function renderPricing() {
    const grid = document.getElementById('pricing-grid');
    if (!grid) return;

    const packages = loadPackages();
    grid.innerHTML = '';

    packages.forEach((pkg, index) => {
      const card = document.createElement('article');
      card.className = `pricing-card${pkg.featured ? ' pricing-card--featured' : ''}`;

      if (pkg.featured) {
        const badge = document.createElement('span');
        badge.className = 'pricing-card__badge';
        badge.textContent = 'Most Popular';
        card.appendChild(badge);
      }

      if (!isPricingEditMode) {
        const title = document.createElement('h3');
        title.className = 'pricing-card__name';
        title.textContent = pkg.name;

        const price = document.createElement('div');
        price.className = 'pricing-card__price gradient-text';
        price.textContent = pkg.price;

        const note = document.createElement('p');
        note.className = 'pricing-card__note';
        note.textContent = 'Illustrative sample pricing (INR)';

        const list = document.createElement('ul');
        list.className = 'pricing-card__features';
        pkg.features.forEach((feat) => {
          const li = document.createElement('li');
          li.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i><span></span>`;
          li.querySelector('span').textContent = feat;
          list.appendChild(li);
        });

        const cta = document.createElement('a');
        cta.href = '#contact';
        cta.className = `btn ${pkg.featured ? 'btn--primary' : 'btn--outline'} btn--full`;
        cta.textContent = 'Get Started';
        cta.addEventListener('click', () => {
          window.showToast(`Selected ${pkg.name} sample package (${pkg.price}).`, 'info');
        });

        card.append(title, price, note, list, cta);
      } else {
        card.innerHTML = `
          <div class="pricing-edit-group">
            <label for="pkg-name-${index}">Package Name</label>
            <input id="pkg-name-${index}" class="pricing-edit-input" type="text" value="${pkg.name}" />
          </div>
          <div class="pricing-edit-group">
            <label for="pkg-price-${index}">Price (INR)</label>
            <input id="pkg-price-${index}" class="pricing-edit-input" type="text" value="${pkg.price}" />
          </div>
          <div class="pricing-edit-group">
            <label for="pkg-features-${index}">Features (one per line)</label>
            <textarea id="pkg-features-${index}" class="pricing-edit-input" rows="5">${pkg.features.join('\n')}</textarea>
          </div>
          <button type="button" class="btn btn--primary btn--sm save-pkg-btn" data-index="${index}">
            Save Package
          </button>
        `;

        card.querySelector('.save-pkg-btn').addEventListener('click', () => {
          const updatedName = card.querySelector(`#pkg-name-${index}`).value.trim() || pkg.name;
          const updatedPrice = card.querySelector(`#pkg-price-${index}`).value.trim() || pkg.price;
          const updatedFeatures = card
            .querySelector(`#pkg-features-${index}`)
            .value.split('\n')
            .map((line) => line.trim())
            .filter(Boolean);

          const current = loadPackages();
          current[index] = {
            ...current[index],
            name: updatedName,
            price: updatedPrice,
            features: updatedFeatures.length ? updatedFeatures : pkg.features,
          };
          savePackages(current);
          window.showToast(`Saved "${updatedName}" package to LocalStorage.`, 'success');
        });
      }

      grid.appendChild(card);
    });
  }

  /**
   * Initializes the editable pricing controls.
   */
  function initPricingControls() {
    const toggleBtn = document.getElementById('toggle-edit-pricing');
    const resetBtn = document.getElementById('reset-pricing');

    renderPricing();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isPricingEditMode = !isPricingEditMode;
        toggleBtn.querySelector('span').textContent = isPricingEditMode
          ? 'Done Editing'
          : 'Edit Sample Packages';
        renderPricing();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        localStorage.removeItem(PRICING_STORAGE_KEY);
        isPricingEditMode = false;
        if (toggleBtn) {
          toggleBtn.querySelector('span').textContent = 'Edit Sample Packages';
        }
        renderPricing();
        window.showToast('Sample pricing reset to defaults.', 'info');
      });
    }
  }

  /**
   * Sets the current year in the footer copyright notice.
   */
  function initCopyrightYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigationAndScroll();
    initServiceLinks();
    initProjectModal();
    initPricingControls();
    initCopyrightYear();
  });
})();
