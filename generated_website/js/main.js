(function () {
  // Query DOM elements
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-links a');
  const ctaButton = document.querySelector('.cta-btn');

  // Helper to close the mobile menu
  const closeMenu = () => {
    if (navToggle.getAttribute('aria-expanded') === 'true') {
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }
  };

  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      document.body.classList.toggle('nav-open', !expanded);
    });
  }

  // Smooth scrolling for navigation links
  const smoothScroll = (event) => {
    const target = event.currentTarget;
    const href = target.getAttribute('href');
    if (href && href.startsWith('#')) {
      const destination = document.querySelector(href);
      if (destination) {
        event.preventDefault();
        destination.scrollIntoView({ behavior: 'smooth' });
        // Close menu on small screens after navigation
        closeMenu();
      }
    }
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', smoothScroll);
  });

  // CTA button also smooth scrolls to #services
  if (ctaButton) {
    ctaButton.addEventListener('click', smoothScroll);
  }

  // Keyboard accessibility – close menu with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeMenu();
      // Return focus to the toggle button for a better experience
      if (navToggle) {
        navToggle.focus();
      }
    }
  });
})();
