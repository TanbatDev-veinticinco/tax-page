// EmailJS integration for Home Page 2 contact form
(function() {
  // Ensure EmailJS SDK is loaded
  if (typeof emailjs === 'undefined') {
    console.error('EmailJS SDK not loaded. Make sure email.min.js is included before email.js');
    return;
  }

  // Initialize EmailJS with your Public Key
  emailjs.init("isU_S4SvMwbfVheX0"); // REPLACE THIS IF NEEDED

  // Wait for DOM ready to safely access elements
  document.addEventListener('DOMContentLoaded', function() {
    var contactForm = document.getElementById('sc_contact_form_1494081152');
    if (!contactForm) return;

    var submitButton = contactForm.querySelector('button[type="submit"]');
    var resultDiv = contactForm.querySelector('.result.sc_infobox');

    function validateEmail(email) {
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    }

    function validatePhone(phone) {
      return phone.trim().length >= 10;
    }

    function showError(fieldId, message) {
      var input = document.getElementById(fieldId);
      var errorSpan = document.getElementById('error_' + fieldId.replace('sc_contact_form_', ''));
      if (!input || !errorSpan) return;
      input.classList.add('error');
      errorSpan.textContent = message;
      errorSpan.classList.add('show');
    }

    function clearError(fieldId) {
      var input = document.getElementById(fieldId);
      var errorSpan = document.getElementById('error_' + fieldId.replace('sc_contact_form_', ''));
      if (!input || !errorSpan) return;
      input.classList.remove('error');
      errorSpan.classList.remove('show');
    }

    function clearAllErrors() {
      var inputs = contactForm.querySelectorAll('input, textarea');
      inputs.forEach(function(input) {
        input.classList.remove('error');
      });

      var errors = contactForm.querySelectorAll('.error-text');
      errors.forEach(function(error) {
        error.classList.remove('show');
      });
    }

    function showResult(message, isSuccess) {
      if (!resultDiv) return;
      resultDiv.textContent = message;
      resultDiv.className = 'result sc_infobox show ' + (isSuccess ? 'success' : 'error');
      setTimeout(function() {
        resultDiv.classList.remove('show');
      }, 5000);
    }

    function validateForm() {
      clearAllErrors();
      var isValid = true;

      var name = document.getElementById('sc_contact_form_username').value.trim();
      if (name.length < 2) {
        showError('sc_contact_form_username', 'Name must be at least 2 characters');
        isValid = false;
      }

      var email = document.getElementById('sc_contact_form_email').value.trim();
      if (!validateEmail(email)) {
        showError('sc_contact_form_email', 'Please enter a valid email address');
        isValid = false;
      }

      var phone = document.getElementById('sc_contact_form_subj').value.trim();
      if (!validatePhone(phone)) {
        showError('sc_contact_form_subj', 'Please enter a valid phone number');
        isValid = false;
      }

      var message = document.getElementById('sc_contact_form_message').value.trim();
      if (message.length < 10) {
        showError('sc_contact_form_message', 'Message must be at least 10 characters');
        isValid = false;
      }

      return isValid;
    }

    // Submit handler
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();

      if (!validateForm()) {
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.classList.add('loading');
      }

      emailjs.sendForm(
        'service_d1o716v',      // REPLACE THIS IF NEEDED
        'template_zpco9sr',     // REPLACE THIS IF NEEDED
        contactForm
      )
      .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        showResult('Thank you! Your consultation request has been sent successfully. We will contact you soon.', true);
        contactForm.reset();
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.classList.remove('loading');
        }
      })
      .catch(function(error) {
        console.log('FAILED...', error);
        showResult('Sorry, there was an error sending your message. Please try again or contact us directly.', false);
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.classList.remove('loading');
        }
      });
    });

    // Real-time validation
    var username = document.getElementById('sc_contact_form_username');
    var emailInput = document.getElementById('sc_contact_form_email');
    var phoneInput = document.getElementById('sc_contact_form_subj');
    var messageInput = document.getElementById('sc_contact_form_message');

    if (username) {
      username.addEventListener('blur', function() {
        if (this.value.trim().length > 0 && this.value.trim().length < 2) {
          showError('sc_contact_form_username', 'Name must be at least 2 characters');
        }
      });
    }

    if (emailInput) {
      emailInput.addEventListener('blur', function() {
        if (this.value.trim().length > 0 && !validateEmail(this.value)) {
          showError('sc_contact_form_email', 'Please enter a valid email address');
        }
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener('blur', function() {
        if (this.value.trim().length > 0 && !validatePhone(this.value)) {
          showError('sc_contact_form_subj', 'Please enter a valid phone number');
        }
      });
    }

    if (messageInput) {
      messageInput.addEventListener('blur', function() {
        if (this.value.trim().length > 0 && this.value.trim().length < 10) {
          showError('sc_contact_form_message', 'Message must be at least 10 characters');
        }
      });
    }

    var formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(function(input) {
      input.addEventListener('focus', function() {
        clearError(this.id);
      });
    });
  });
})();

