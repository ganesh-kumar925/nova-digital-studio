# NOVA Digital Studio — Digital Agency Website

A modern, responsive dark-mode digital agency portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks, no backend, no paid APIs).

> **Portfolio Demo Notice:** All statistics, featured projects, testimonials, sample INR pricing, and contact details are illustrative demo content created for portfolio presentation. The contact and newsletter forms validate locally and do not transmit data to a real server.

## Project Structure

```text
nova-digital-studio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── animations.js
│   ├── faq.js
│   └── contact.js
├── images/
│   ├── hero-abstract.svg
│   ├── about-workspace.svg
│   ├── project-restaurant.svg
│   ├── project-ecommerce.svg
│   ├── project-landing.svg
│   └── project-portfolio.svg
└── README.md
```

## Key Features

- **Design System:** Dark obsidian palette (`#0B0B14`, `#141426`) with purple (`#8B5CF6`) and electric blue (`#4F8CFF`) gradients, `Space Grotesk` headings, and `Inter` body text.
- **Sticky Navigation & Mobile Menu:** Active section highlighting on scroll, smooth scrolling, and an accessible mobile hamburger drawer.
- **Interactive Sections:**
  - Hero with animated gradient orbs, floating glass cards, and service highlights
  - About Us with animated counters (clearly labeled as illustrative demo metrics)
  - 6 Services with "Learn More" pre-selection in the inquiry form
  - 4 Featured Demo Projects with interactive preview modal
  - Why Choose Us & 4-Step Work Process
  - 3 Illustrative Demo Testimonials
  - **Editable Sample Pricing (INR)** persisted in `localStorage` with one-click reset
  - 6-item accessible FAQ Accordion
  - Project Inquiry & Newsletter Demo Forms with client-side validation and toast notifications
- **Extras:** Preloader, scroll-reveal animations, back-to-top button, custom scrollbar, keyboard focus states, and SEO meta tags.

## Running Locally

Open `nova-digital-studio/index.html` directly in any modern browser, or serve the `nova-digital-studio/` folder with any static file server (e.g., VS Code Live Server or `python -m http.server`).
