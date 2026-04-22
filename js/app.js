/* ============================================================
   KINDRED — Brand Site JavaScript
   Scroll animations, custom cursor, parallax, counters,
   smooth reveal, magnetic elements, mobile menu
   ============================================================ */

(function () {
  'use strict';

  // ========== SCROLL REVEAL (init early, before anything else) ==========
  function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal-up:not(.revealed)');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '20px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

  // ========== PRELOADER (homepage only) ==========
  const preloader = document.getElementById('preloader');
  const progress = document.getElementById('preloaderProgress');

  if (preloader && progress) {
    let loaded = 0;
    document.body.style.overflow = 'hidden';

    function simulateLoad() {
      const interval = setInterval(() => {
        loaded += Math.random() * 15 + 5;
        if (loaded >= 100) {
          loaded = 100;
          clearInterval(interval);
          progress.style.width = '100%';
          setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
            initRevealAnimations();
          }, 600);
        } else {
          progress.style.width = loaded + '%';
        }
      }, 80);
    }

    window.addEventListener('load', simulateLoad);
  } else {
    // Subpages — no preloader. Init reveals on DOMContentLoaded AND load
    // DOMContentLoaded fires early (before images), load fires after.
    // We run on both so above-the-fold content appears fast.
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initRevealAnimations);
    } else {
      // DOM already ready (script at bottom of body)
      initRevealAnimations();
    }
    // Re-run on load to catch any elements that weren't laid out yet
    window.addEventListener('load', initRevealAnimations);
  }

  // ========== CUSTOM CURSOR ==========
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');

  if (cursor && cursorDot && window.matchMedia('(pointer: fine)').matches) {
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    let cursorVisible = false;

    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        cursor.classList.add('active');
        cursorDot.classList.add('active');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursorVisible = false;
      cursor.classList.remove('active');
      cursorDot.classList.remove('active');
    });

    const hoverTargets = document.querySelectorAll('a, button, [data-magnetic], .product-card, .journal-card, .category-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    function animateCursor() {
      dotX += (cursorX - dotX) * 0.9;
      dotY += (cursorY - dotY) * 0.9;
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';

      const cx = parseFloat(cursor.style.left) || cursorX;
      const cy = parseFloat(cursor.style.top) || cursorY;
      cursor.style.left = cx + (cursorX - cx) * 0.15 + 'px';
      cursor.style.top = cy + (cursorY - cy) * 0.15 + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  // ========== MAGNETIC ELEMENTS ==========
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
        el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        setTimeout(() => el.style.transition = '', 500);
      });
    });
  }

  // ========== HEADER SCROLL BEHAVIOR ==========
  const header = document.getElementById('header');
  if (header) {
    let lastScrollY = 0;
    let ticking = false;

    function updateHeader() {
      const scrollY = window.scrollY;

      if (scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      if (scrollY > lastScrollY && scrollY > 300) {
        header.classList.add('hidden');
      } else {
        header.classList.remove('hidden');
      }

      lastScrollY = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    });
  }

  // ========== MOBILE MENU ==========
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ========== PARALLAX ELEMENTS ==========
  const parallaxElements = document.querySelectorAll('.parallax-element');

  if (parallaxElements.length && window.matchMedia('(min-width: 901px)').matches) {
    function updateParallax() {
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.speed) || 0.1;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const viewCenter = window.innerHeight / 2;
        const offset = (center - viewCenter) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
      requestAnimationFrame(updateParallax);
    }
    updateParallax();
  }

  // ========== COUNTER ANIMATION ==========
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.target);
          const duration = 2000;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const p = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            counter.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(update);
          }

          requestAnimationFrame(update);
          counterObserver.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return; // skip bare # links
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  // ========== STOCKIST FILTERS ==========
  const filterBtns = document.querySelectorAll('.filter-btn');
  const stockistCards = document.querySelectorAll('.stockist-card');

  if (filterBtns.length && stockistCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        stockistCards.forEach(card => {
          if (filter === 'all' || card.dataset.region === filter) {
            card.classList.remove('hidden');
            card.style.animation = 'faqReveal 0.3s ease forwards';
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // ========== HORIZONTAL SCROLL (HOW IT'S MADE) ==========
  const howMadeTrack = document.getElementById('howMadeTrack');
  if (howMadeTrack) {
    const wrapper = howMadeTrack.parentElement;
    let isDown = false;
    let startX;
    let scrollLeft;

    wrapper.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - wrapper.offsetLeft;
      scrollLeft = wrapper.scrollLeft;
      wrapper.style.cursor = 'grabbing';
    });
    wrapper.addEventListener('mouseleave', () => { isDown = false; wrapper.style.cursor = 'grab'; });
    wrapper.addEventListener('mouseup', () => { isDown = false; wrapper.style.cursor = 'grab'; });
    wrapper.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - wrapper.offsetLeft;
      wrapper.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
    wrapper.style.cursor = 'grab';
  }

  // ========== HERO TEXT ANIMATION ==========
  function animateHeroText() {
    const words = document.querySelectorAll('.hero-word');
    if (!words.length) return;
    words.forEach((word, i) => {
      word.style.opacity = '0';
      word.style.transform = 'translateY(40px) rotate(3deg)';
      word.style.display = 'inline-block';
      word.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.08}s`;
      setTimeout(() => {
        word.style.opacity = '1';
        word.style.transform = 'translateY(0) rotate(0)';
      }, 100);
    });
  }

  // Run hero animation after preloader (homepage only)
  if (preloader) {
    const preloaderObserver = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.target.classList.contains('hidden')) {
          animateHeroText();
          preloaderObserver.disconnect();
        }
      });
    });
    preloaderObserver.observe(preloader, { attributes: true, attributeFilter: ['class'] });
  }

  // ========== NEWSLETTER FORM ==========
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = newsletterForm.querySelector('button');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span>Subscribed!</span>';
      btn.style.background = '#5A9268';
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        newsletterForm.reset();
      }, 2500);
    });
  }

  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span>Message Sent!</span>';
      btn.style.background = '#5A9268';
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        contactForm.reset();
      }, 2500);
    });
  }

  // ========== ACTIVE NAV LINK HIGHLIGHT ==========
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

    sections.forEach(s => sectionObserver.observe(s));
  }

  // ========== TILT EFFECT ON PRODUCT CARDS ==========
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(1000px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        setTimeout(() => card.style.transition = '', 500);
      });
    });
  }

})();
