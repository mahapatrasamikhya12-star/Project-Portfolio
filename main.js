/**
 * main.js — Samikhya Portfolio
 * Dark Fantasy Glassmorphism Edition
 * WCAG 2.1 AA — accessible interactions throughout
 */

'use strict';

/* ── UTILS ───────────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── HEADER: scroll shadow + hide/show on scroll ─────────────── */
const header = $('.site-header');
if (header) {
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── MOBILE NAV ──────────────────────────────────────────────── */
const navToggle = $('.nav-toggle');
const primaryNav = $('#primary-nav');

if (navToggle && primaryNav) {
  const openNav = () => {
    navToggle.setAttribute('aria-expanded', 'true');
    primaryNav.classList.add('open');
    primaryNav.removeAttribute('aria-hidden');
    animateHamburger(true);
    // trap focus inside nav on mobile
    primaryNav.querySelector('a')?.focus();
  };

  const closeNav = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('open');
    primaryNav.setAttribute('aria-hidden', 'true');
    animateHamburger(false);
  };

  const animateHamburger = (open) => {
    const spans = $$('.hamburger span', navToggle);
    if (!spans.length) return;
    spans[0].style.transform = open ? 'translateY(6.5px) rotate(45deg)' : '';
    spans[1].style.opacity   = open ? '0' : '';
    spans[2].style.transform = open ? 'translateY(-6.5px) rotate(-45deg)' : '';
  };

  navToggle.addEventListener('click', () => {
    navToggle.getAttribute('aria-expanded') === 'true' ? closeNav() : openNav();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      closeNav();
      navToggle.focus();
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navToggle.getAttribute('aria-expanded') === 'true' && !header.contains(e.target)) {
      closeNav();
    }
  });

  // Close when nav link clicked
  $$('a', primaryNav).forEach(link => link.addEventListener('click', closeNav));
}

/* ── PROJECT FILTER ──────────────────────────────────────────── */
const filterBtns = $$('.filter-btn');
const projectCards = $$('.project-full-card[data-category]');

if (filterBtns.length && projectCards.length) {
  // Live region to announce filter result count
  let liveRegion = $('#filter-live');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'filter-live';
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'visually-hidden';
    document.body.appendChild(liveRegion);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      let visible = 0;
      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible++;
      });

      // Announce to screen readers
      liveRegion.textContent = `Showing ${visible} project${visible !== 1 ? 's' : ''}`;
    });
  });
}

/* ── SCROLL-REVEAL ANIMATION ─────────────────────────────────── */
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealEls = $$(
    '.project-card, .project-full-card, .skill-item, .value-item, ' +
    '.contact-detail-item, .bio-content, .stack-group'
  );

  // Set initial state
  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ── CONTACT FORM ────────────────────────────────────────────── */
const form = $('#contact-form');

if (form) {
  const submitBtn = $('#submit-btn');
  const formStatus = $('#form-status');
  const errorSummary = $('#error-summary');
  const errorList = $('#error-list');

  const validators = {
    name: {
      validate: v => v.trim().length >= 2,
      message: 'Please enter your full name (at least 2 characters).'
    },
    email: {
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: 'Please enter a valid email address (e.g. you@example.com).'
    },
    subject: {
      validate: v => v !== '',
      message: 'Please select a subject from the dropdown.'
    },
    message: {
      validate: v => v.trim().length >= 20,
      message: 'Your message must be at least 20 characters long.'
    }
  };

  const validateField = (name, field) => {
    const rule = validators[name];
    const errorEl = $(`#${name}-error`);
    const isValid = rule.validate(field.value);
    const group = field.closest('.form-group');

    if (!isValid) {
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = rule.message;
      group?.setAttribute('data-error', 'true');
    } else {
      field.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
      group?.removeAttribute('data-error');
    }
    return isValid;
  };

  // Blur + input validation
  Object.keys(validators).forEach(name => {
    const field = $(`#${name}`, form);
    if (!field) return;
    field.addEventListener('blur', () => validateField(name, field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(name, field);
    });
  });

  const validateAll = () => {
    const errors = [];
    Object.keys(validators).forEach(name => {
      const field = $(`#${name}`, form);
      if (!field) return;
      if (!validateField(name, field)) {
        errors.push({ name, message: validators[name].message });
      }
    });
    return { allValid: errors.length === 0, errors };
  };

  const showErrorSummary = (errors) => {
    if (!errorSummary || !errorList) return;
    errorList.innerHTML = '';
    errors.forEach(({ name, message }) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${name}`;
      a.textContent = message;
      li.appendChild(a);
      errorList.appendChild(li);
    });
    errorSummary.classList.remove('visually-hidden');
    errorSummary.focus();
  };

  const hideErrorSummary = () => {
    if (!errorSummary) return;
    errorSummary.classList.add('visually-hidden');
    if (errorList) errorList.innerHTML = '';
  };

  const setSubmitting = (loading) => {
    if (!submitBtn) return;
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    submitBtn.disabled = loading;
    if (btnText) btnText.hidden = loading;
    if (btnLoading) btnLoading.hidden = !loading;
    submitBtn.setAttribute('aria-busy', String(loading));
  };

  const showStatus = (message, type) => {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.classList.remove('visually-hidden');
    formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideErrorSummary();

    const { allValid, errors } = validateAll();
    if (!allValid) { showErrorSummary(errors); return; }

    setSubmitting(true);
    try {
      // Replace this with your real API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));

      showStatus('✓ Message sent! I\'ll get back to you within 24–48 hours.', 'success');
      form.reset();
      $$('[aria-invalid]', form).forEach(el => el.removeAttribute('aria-invalid'));

    } catch {
      showStatus(
        'Something went wrong. Please try again or email me directly at hello@samikhya.dev.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  });
}

/* ── ANCHOR SCROLL + FOCUS ───────────────────────────────────── */
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = $(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

/* ── INITIAL HASH FOCUS ──────────────────────────────────────── */
if (window.location.hash) {
  const target = $(window.location.hash);
  if (target) {
    setTimeout(() => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }, 150);
  }
}

/* ── ACTIVE NAV LINK (highlight based on current URL) ────────── */
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
$$('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || (currentPath === '' && href === 'index.html')) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  } else {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  }
});
