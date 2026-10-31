/**
 * FORM/STUDIO — Interactive Form Engine & Validation Logic
 * Saiket Systems Web Development Internship — Task 4
 * Candidate: Sanskar Ravindra Bandekar (Ref: SKS/A2/C168188)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. TOAST NOTIFICATION UTILITY
     ========================================================================== */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => {
        toast.remove();
      }, 200);
    }, 3200);
  }

  /* ==========================================================================
     2. STICKY HEADER & MOBILE HAMBURGER MENU
     ========================================================================== */
  const siteHeader = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Sticky header shadow on scroll
  function handleScroll() {
    if (!siteHeader) return;
    if (window.scrollY > 15) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu open / close
  function openMobileMenu() {
    if (!hamburgerBtn || !mobileNavDrawer) return;
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileNavDrawer.classList.add('open');
    mobileNavDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeMobileMenu() {
    if (!hamburgerBtn || !mobileNavDrawer) return;
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileNavDrawer.classList.remove('open');
    mobileNavDrawer.setAttribute('aria-hidden', 'true');
  }

  function toggleMobileMenu() {
    if (mobileNavDrawer && mobileNavDrawer.classList.contains('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavDrawer && mobileNavDrawer.classList.contains('open')) {
      closeMobileMenu();
      hamburgerBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (mobileNavDrawer && mobileNavDrawer.classList.contains('open')) {
      if (siteHeader && !siteHeader.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });

  /* ==========================================================================
     3. FORM ELEMENTS DOM REFERENCES
     ========================================================================== */
  const form = document.getElementById('project-enquiry-form');
  const confirmationPanel = document.getElementById('confirmation-panel');
  const summaryList = document.getElementById('summary-list');
  const btnSubmitAnother = document.getElementById('btn-submit-another');

  // Input Fields
  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email-address');
  const phoneInput = document.getElementById('phone-number');
  const projectTypeSelect = document.getElementById('project-type');
  const budgetSelect = document.getElementById('budget-range');
  const contactRadios = document.querySelectorAll('input[name="contactMethod"]');
  const serviceCheckboxes = document.querySelectorAll('input[name="services"]');
  const descriptionTextarea = document.getElementById('project-description');
  const charCounter = document.getElementById('char-counter');
  const termsCheckbox = document.getElementById('terms-agreement');

  // Error Containers
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const phoneError = document.getElementById('phone-error');
  const typeError = document.getElementById('type-error');
  const budgetError = document.getElementById('budget-error');
  const contactMethodError = document.getElementById('contact-method-error');
  const servicesError = document.getElementById('services-error');
  const descriptionError = document.getElementById('description-error');
  const termsError = document.getElementById('terms-error');

  /* ==========================================================================
     4. FIELD VALIDATION FUNCTIONS
     ========================================================================== */

  // 1. Full Name Validation
  function validateName() {
    const val = nameInput.value.trim();
    if (!val) {
      setFieldError(nameInput, nameError, 'Please enter your full name.');
      return false;
    }
    if (val.length < 2) {
      setFieldError(nameInput, nameError, 'Name must be at least 2 characters.');
      return false;
    }
    if (!/^[a-zA-Z\s.'-]+$/.test(val)) {
      setFieldError(nameInput, nameError, 'Name contains invalid characters.');
      return false;
    }
    setFieldSuccess(nameInput, nameError);
    return true;
  }

  // 2. Email Address Validation
  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) {
      setFieldError(emailInput, emailError, 'Email address is required.');
      return false;
    }
    if (!emailRegex.test(val)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address (e.g. name@domain.com).');
      return false;
    }
    setFieldSuccess(emailInput, emailError);
    return true;
  }

  // 3. Optional Phone Validation
  function validatePhone() {
    const val = phoneInput.value.trim();
    if (!val) {
      // Optional: empty is valid
      clearFieldState(phoneInput, phoneError);
      return true;
    }
    // Clean digits count
    const digitsOnly = val.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setFieldError(phoneInput, phoneError, 'Phone number must contain between 10 and 15 digits.');
      return false;
    }
    if (!/^\+?[0-9\s\-()]{10,20}$/.test(val)) {
      setFieldError(phoneInput, phoneError, 'Phone number format is invalid.');
      return false;
    }
    setFieldSuccess(phoneInput, phoneError);
    return true;
  }

  // 4. Project Type Dropdown
  function validateProjectType() {
    if (!projectTypeSelect.value) {
      setFieldError(projectTypeSelect, typeError, 'Please select a project type.');
      return false;
    }
    setFieldSuccess(projectTypeSelect, typeError);
    return true;
  }

  // 5. Budget Range Dropdown
  function validateBudget() {
    if (!budgetSelect.value) {
      setFieldError(budgetSelect, budgetError, 'Please select an estimated budget range.');
      return false;
    }
    setFieldSuccess(budgetSelect, budgetError);
    return true;
  }

  // 6. Preferred Contact Method Radio Group
  function validateContactMethod() {
    let checked = false;
    contactRadios.forEach(r => {
      if (r.checked) checked = true;
    });
    if (!checked) {
      contactMethodError.textContent = 'Please choose your preferred contact method.';
      return false;
    }
    contactMethodError.textContent = '';
    return true;
  }

  // 7. Services Required Checkboxes (At least one)
  function validateServices() {
    const selected = Array.from(serviceCheckboxes).filter(cb => cb.checked);
    if (selected.length === 0) {
      servicesError.textContent = 'Please select at least one required service.';
      return false;
    }
    servicesError.textContent = '';
    return true;
  }

  // 8. Project Description Textarea (Min 15 chars)
  function validateDescription() {
    const val = descriptionTextarea.value.trim();
    if (!val) {
      setFieldError(descriptionTextarea, descriptionError, 'Please enter a brief project description.');
      return false;
    }
    if (val.length < 15) {
      setFieldError(descriptionTextarea, descriptionError, `Description must be at least 15 characters (currently ${val.length}).`);
      return false;
    }
    setFieldSuccess(descriptionTextarea, descriptionError);
    return true;
  }

  // 9. Terms and Conditions
  function validateTerms() {
    if (!termsCheckbox.checked) {
      termsError.textContent = 'You must accept the terms to continue with the demonstration.';
      return false;
    }
    termsError.textContent = '';
    return true;
  }

  /* ==========================================================================
     5. HELPER STATE MANAGEMENT FUNCTIONS
     ========================================================================== */
  function setFieldError(inputEl, errorEl, message) {
    if (inputEl) {
      inputEl.classList.add('has-error');
      inputEl.classList.remove('has-success');
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function setFieldSuccess(inputEl, errorEl) {
    if (inputEl) {
      inputEl.classList.remove('has-error');
      inputEl.classList.add('has-success');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  function clearFieldState(inputEl, errorEl) {
    if (inputEl) {
      inputEl.classList.remove('has-error', 'has-success');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  /* ==========================================================================
     6. LIVE REAL-TIME LISTENERS
     ========================================================================== */

  // Name live check
  nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('has-error')) validateName();
  });
  nameInput.addEventListener('blur', validateName);

  // Email live check
  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('has-error')) validateEmail();
  });
  emailInput.addEventListener('blur', validateEmail);

  // Phone live check
  phoneInput.addEventListener('input', () => {
    if (phoneInput.classList.contains('has-error')) validatePhone();
  });
  phoneInput.addEventListener('blur', validatePhone);

  // Dropdowns change
  projectTypeSelect.addEventListener('change', validateProjectType);
  budgetSelect.addEventListener('change', validateBudget);

  // Radio buttons change
  contactRadios.forEach(radio => {
    radio.addEventListener('change', validateContactMethod);
  });

  // Checkboxes change
  serviceCheckboxes.forEach(cb => {
    cb.addEventListener('change', validateServices);
  });

  // Description character counter & validation
  descriptionTextarea.addEventListener('input', () => {
    const len = descriptionTextarea.value.trim().length;
    charCounter.textContent = `${len} / 15 min chars`;
    if (len >= 15) {
      charCounter.classList.add('valid');
    } else {
      charCounter.classList.remove('valid');
    }

    if (descriptionTextarea.classList.contains('has-error')) {
      validateDescription();
    }
  });
  descriptionTextarea.addEventListener('blur', validateDescription);

  // Terms change
  termsCheckbox.addEventListener('change', validateTerms);

  /* ==========================================================================
     7. FORM SUBMISSION HANDLER
     ========================================================================== */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Run all validations
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isTypeValid = validateProjectType();
    const isBudgetValid = validateBudget();
    const isContactValid = validateContactMethod();
    const isServicesValid = validateServices();
    const isDescValid = validateDescription();
    const isTermsValid = validateTerms();

    const isFormValid = isNameValid &&
                        isEmailValid &&
                        isPhoneValid &&
                        isTypeValid &&
                        isBudgetValid &&
                        isContactValid &&
                        isServicesValid &&
                        isDescValid &&
                        isTermsValid;

    if (!isFormValid) {
      // Find first error and scroll to it
      const firstError = form.querySelector('.has-error, .field-error:not(:empty)');
      if (firstError) {
        firstError.closest('.form-group')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast('Please correct the highlighted form errors.');
      return;
    }

    // Collect Data
    const selectedRadio = Array.from(contactRadios).find(r => r.checked)?.value || 'Email';
    const selectedServices = Array.from(serviceCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value)
      .join(', ');

    const phoneDisplay = phoneInput.value.trim() || 'Not provided';
    const submissionTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // Build Formatted Summary List
    summaryList.innerHTML = `
      <div class="summary-item">
        <dt class="summary-dt">Full Name</dt>
        <dd class="summary-dd">${escapeHtml(nameInput.value.trim())}</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Email Address</dt>
        <dd class="summary-dd">${escapeHtml(emailInput.value.trim())}</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Phone Number</dt>
        <dd class="summary-dd">${escapeHtml(phoneDisplay)}</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Project Category</dt>
        <dd class="summary-dd">${escapeHtml(projectTypeSelect.value)}</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Preferred Contact</dt>
        <dd class="summary-dd">${escapeHtml(selectedRadio)}</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Budget Range</dt>
        <dd class="summary-dd">${escapeHtml(budgetSelect.value)}</dd>
      </div>

      <div class="summary-item full-width">
        <dt class="summary-dt">Services Requested</dt>
        <dd class="summary-dd">${escapeHtml(selectedServices)}</dd>
      </div>

      <div class="summary-item full-width">
        <dt class="summary-dt">Project Description</dt>
        <dd class="summary-dd">${escapeHtml(descriptionTextarea.value.trim())}</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Terms &amp; Academic Notice</dt>
        <dd class="summary-dd">Accepted &bull; Client-Side Only</dd>
      </div>

      <div class="summary-item">
        <dt class="summary-dt">Validation Timestamp</dt>
        <dd class="summary-dd">${submissionTime}</dd>
      </div>
    `;

    // Swap Form View with Confirmation Panel
    form.hidden = true;
    form.setAttribute('aria-hidden', 'true');

    confirmationPanel.hidden = false;
    confirmationPanel.setAttribute('aria-hidden', 'false');
    confirmationPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    showToast('Enquiry validated successfully! Summary generated below.');
  });

  /* ==========================================================================
     8. RESET FUNCTIONALITY
     ========================================================================== */
  form.addEventListener('reset', () => {
    // Clear all error messages and success/error classes
    [nameInput, emailInput, phoneInput, projectTypeSelect, budgetSelect, descriptionTextarea].forEach(el => {
      clearFieldState(el);
    });

    [nameError, emailError, phoneError, typeError, budgetError, contactMethodError, servicesError, descriptionError, termsError].forEach(err => {
      if (err) err.textContent = '';
    });

    charCounter.textContent = '0 / 15 min chars';
    charCounter.classList.remove('valid');

    showToast('Form inputs and validation states cleared.');
  });

  // Submit Another Enquiry Button
  if (btnSubmitAnother) {
    btnSubmitAnother.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      form.setAttribute('aria-hidden', 'false');

      confirmationPanel.hidden = true;
      confirmationPanel.setAttribute('aria-hidden', 'true');

      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInput.focus();
    });
  }

  // Simple HTML Escaping for security
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

});

