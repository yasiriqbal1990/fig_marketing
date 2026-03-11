/* ============================================================
   FIG Marketing + Events — main.js
   ============================================================ */

(function () {
  'use strict';

  /* ========================
     1. Sticky Navigation
     ======================== */
  const nav = document.querySelector('.nav');

  function updateNav() {
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.classList.remove('nav--transparent');
      nav.classList.add('nav--solid');
    } else {
      nav.classList.remove('nav--solid');
      nav.classList.add('nav--transparent');
    }
  }

  // Initialize on load
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  /* ========================
     2. Mobile Hamburger
     ======================== */
  const toggle = document.querySelector('.nav__toggle');
  const drawer = document.querySelector('.nav__drawer');

  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      const open = drawer.classList.toggle('open');
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close drawer when a link is clicked
    drawer.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ========================
     3. Active Nav Link
     ======================== */
  (function setActiveLink() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav__link, .nav__drawer .nav__link').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  })();

  /* ========================
     4. Hero Background Ken Burns
     ======================== */
  const heroBg = document.querySelector('.hero__bg');
  if (heroBg) {
    setTimeout(function () {
      heroBg.classList.add('loaded');
    }, 100);
  }

  /* ========================
     5. Smooth Scroll
     ======================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ========================
     6. Scroll Reveal (IntersectionObserver)
     ======================== */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers
    revealEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ========================
     7. Counter Animation
     ======================== */
  function animateCounter(el, target, duration, suffix) {
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current + (suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const statsSection = document.querySelector('.stats');
  if (statsSection && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.stat__number').forEach(function (el) {
          const val = parseInt(el.dataset.target, 10);
          const suffix = el.dataset.suffix || '';
          animateCounter(el, val, 2000, suffix);
        });
        statsObserver.unobserve(statsSection);
      }
    }, { threshold: 0.4 });
    statsObserver.observe(statsSection);
  }

  /* ========================
     8. Testimonial Carousel
     ======================== */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let autoplayTimer = null;

  function goToSlide(index) {
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === index);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  if (slides.length > 0) {
    goToSlide(0);

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        clearInterval(autoplayTimer);
        goToSlide(i);
        startAutoplay();
      });
    });

    function startAutoplay() {
      autoplayTimer = setInterval(nextSlide, 5000);
    }

    startAutoplay();
  }

  /* ========================
     9. Portfolio Filter
     ======================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = this.dataset.filter;

      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      portfolioCards.forEach(function (card) {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ========================
     10. Scroll-to-top (Hero scroll arrow)
     ======================== */
  const scrollHint = document.querySelector('.hero__scroll');
  if (scrollHint) {
    scrollHint.addEventListener('click', function () {
      const stats = document.querySelector('.stats');
      if (stats) {
        stats.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ========================
     11. Form Validation Feedback
     ======================== */
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submit = contactForm.querySelector('.form-submit');
      const original = submit.textContent;
      submit.textContent = 'Message Sent!';
      submit.style.background = '#2a7a2a';
      submit.style.borderColor = '#2a7a2a';
      setTimeout(function () {
        submit.textContent = original;
        submit.style.background = '';
        submit.style.borderColor = '';
        contactForm.reset();
      }, 3500);
    });
  }

  /* ========================
     12. Instagram Link Teaser
     ======================== */
  document.querySelectorAll('.ig-item').forEach(function (item) {
    item.addEventListener('click', function () {
      window.open('https://www.instagram.com/figmarketingevents/', '_blank');
    });
    item.style.cursor = 'pointer';
  });

})();
