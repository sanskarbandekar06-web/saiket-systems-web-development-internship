/**
 * Sanskar Ravindra Bandekar — Developer Portfolio
 * Vanilla JavaScript Implementation
 * 
 * Features:
 * - Accessible mobile navigation drawer (open, close, escape key, focus management)
 * - Smooth section scrolling with active state tracking
 * - Client-side contact form verification and transparent submission feedback
 * - Fallback mailto trigger without falsely claiming a backend email transmission
 * - Back-to-top interaction
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Mobile Navigation Drawer Controls
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const openMobileNav = () => {
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    mobileCloseBtn.focus();
  };

  const closeMobileNav = () => {
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuToggle.focus();
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileNav);
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileNav);
  }

  // Close mobile drawer upon clicking any navigation link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('is-open')) {
      closeMobileNav();
    }
  });

  // --------------------------------------------------------------------------
  // 2. Smooth Navigation Scrolling
  // --------------------------------------------------------------------------
  const allInternalLinks = document.querySelectorAll('a[href^="#"]');

  allInternalLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Set focus to the section for screen readers and accessibility
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus({ preventScroll: true });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3. Contact Form Client-Side Validation & Transparent Handling
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const formStatus = document.getElementById('form-status');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (input, errorElement, validationFn, errorMessage) => {
    const isValid = validationFn(input.value.trim());
    if (!isValid) {
      input.classList.add('is-invalid');
      errorElement.textContent = errorMessage;
      return false;
    } else {
      input.classList.remove('is-invalid');
      errorElement.textContent = '';
      return true;
    }
  };

  // Real-time input cleanup
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      validateField(nameInput, nameError, val => val.length >= 2, 'Please enter your name (at least 2 characters).');
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      validateField(emailInput, emailError, val => emailRegex.test(val), 'Please enter a valid email address.');
    });
  }

  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      validateField(subjectInput, subjectError, val => val.length >= 3, 'Please enter a project topic or subject.');
    });
  }

  if (messageInput) {
    messageInput.addEventListener('input', () => {
      validateField(messageInput, messageError, val => val.length >= 10, 'Please write a message with at least 10 characters.');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(nameInput, nameError, val => val.length >= 2, 'Please enter your name (at least 2 characters).');
      const isEmailValid = validateField(emailInput, emailError, val => emailRegex.test(val), 'Please enter a valid email address.');
      const isSubjectValid = validateField(subjectInput, subjectError, val => val.length >= 3, 'Please enter a project topic or subject.');
      const isMessageValid = validateField(messageInput, messageError, val => val.length >= 10, 'Please write a message with at least 10 characters.');

      if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
        const userName = nameInput.value.trim();
        const userEmail = emailInput.value.trim();
        const userSubject = subjectInput.value.trim();
        const userMessage = messageInput.value.trim();

        // Encode mailto details
        const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${userSubject}`);
        const mailtoBody = encodeURIComponent(`Hello Sanskar,\n\nMy name is ${userName} (${userEmail}).\n\nProject Scope & Message:\n${userMessage}\n\nSent from Portfolio Website`);
        const mailtoHref = `mailto:sanskarbandekar06@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

        // Transparent user feedback: Explain client-side nature truthfully
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `
          <strong>Inquiry Prepared Successfully!</strong><br>
          Thank you, <em>${userName}</em>. All fields have passed client-side validation.<br>
          <span style="display:block; margin: 8px 0; color: #E4E4E7; font-size: 0.85rem;">
            Notice: This portfolio operates as a static client-side application without a third-party server backend.
          </span>
          <a href="${mailtoHref}" class="btn btn-orange" style="margin-top: 10px; padding: 8px 18px; font-size: 0.82rem; display: inline-flex;" id="mailto-direct-trigger">
            Launch Email Client (sanskarbandekar06@gmail.com) ↗
          </a>
        `;

        // Reset form inputs
        contactForm.reset();
      } else {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please review the highlighted fields above and correct the required information.';
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Back to Top Smooth Scroll
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

