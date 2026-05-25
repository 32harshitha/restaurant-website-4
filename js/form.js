/* =============================================
   form.js — Booking form validation & submission
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const form       = document.getElementById('bookingForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  if (!form) return; // Only runs on contact page

  /* ── Validation Rules ── */
  const rules = {
    fname:  { test: v => v.trim().length >= 2,        msg: 'Please enter your first name (min. 2 characters).' },
    lname:  { test: v => v.trim().length >= 2,        msg: 'Please enter your last name (min. 2 characters).' },
    email:  { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
    phone:  { test: v => /^[\d\s\+\-\(\)]{8,15}$/.test(v.trim()), msg: 'Please enter a valid phone number.' },
    date:   { test: v => v !== '',                   msg: 'Please select a date.' },
    time:   { test: v => v !== '',                   msg: 'Please select a time.' },
    guests: { test: v => v !== '',                   msg: 'Please select the number of guests.' },
  };

  /* ── Show / Clear Error ── */
  function showError(fieldId, msg) {
    const errEl = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (errEl) errEl.textContent = msg;
    if (input) input.classList.add('invalid');
  }

  function clearError(fieldId) {
    const errEl = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (errEl) errEl.textContent = '';
    if (input) input.classList.remove('invalid');
  }

  /* ── Live validation on blur ── */
  Object.keys(rules).forEach(fieldId => {
    const input = document.getElementById(fieldId);
    if (!input) return;

    input.addEventListener('blur', () => {
      if (!rules[fieldId].test(input.value)) {
        showError(fieldId, rules[fieldId].msg);
      } else {
        clearError(fieldId);
      }
    });

    input.addEventListener('input', () => {
      if (rules[fieldId].test(input.value)) {
        clearError(fieldId);
      }
    });
  });

  /* ── Form Submit ── */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate all fields
    Object.keys(rules).forEach(fieldId => {
      const input = document.getElementById(fieldId);
      if (!input) return;

      if (!rules[fieldId].test(input.value)) {
        showError(fieldId, rules[fieldId].msg);
        isValid = false;
      } else {
        clearError(fieldId);
      }
    });

    if (!isValid) {
      // Scroll to first error
      const firstError = form.querySelector('.invalid');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    /* ── Simulate Submission ── */
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.style.display = 'block';
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1200);

  });

});