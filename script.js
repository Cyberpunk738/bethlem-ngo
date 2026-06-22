/* ==========================================================================
   Bethlehem Way Family Services - Custom Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- 1. Sticky Navigation Header --- */
  const header = document.getElementById('header');
  const scrollThreshold = 50;

  const handleHeaderScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Run immediately in case of page reload down the page


  /* --- 2. Active Menu Link on Scroll --- */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const highlightNavLink = () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 120; // offset for sticky header

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', highlightNavLink);


  /* --- 3. Mobile Navigation Menu Toggle --- */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNavMenu = document.getElementById('mobile-nav-menu');
  const menuBackdrop = document.getElementById('menu-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = () => {
    const isOpen = mobileNavMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('active');
    menuBackdrop.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  };

  const closeMobileMenu = () => {
    mobileNavMenu.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    menuBackdrop.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  };

  hamburgerBtn.addEventListener('click', toggleMobileMenu);
  menuBackdrop.addEventListener('click', closeMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });


  /* --- 4. Smooth Anchor Link Scrolling --- */
  const allScrollLinks = document.querySelectorAll('a[href^="#"]');

  allScrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Calculate offset (header height)
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  /* --- 5. Back-to-Top Button --- */
  const backToTopBtn = document.getElementById('back-to-top-btn');
  const backToTopThreshold = 400;

  window.addEventListener('scroll', () => {
    if (window.scrollY > backToTopThreshold) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  /* --- 6. Scroll Reveal Animations (Intersection Observer) --- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* --- 7. Impact Counter Animation --- */
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds total animation time
    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Calculate current count using simple easeOutQuad mapping
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * target);
      
      // Format number with commas
      element.textContent = currentVal.toLocaleString();

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = target.toLocaleString();
      }
    };

    window.requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Find children stat-numbers inside the section
        const numbers = entry.target.querySelectorAll('.stat-number');
        numbers.forEach(num => animateCounter(num));
        observer.unobserve(entry.target); // Run counter once
      }
    });
  }, {
    threshold: 0.3
  });

  const impactSection = document.getElementById('impact');
  if (impactSection) {
    statsObserver.observe(impactSection);
  }


  /* --- 8. Donation Interaction --- */
  const tierBtns = document.querySelectorAll('.tier-btn');
  const donateAmountInput = document.getElementById('donate-amount-input');

  tierBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Toggle active states
      tierBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      // Set input value
      const amount = this.getAttribute('data-amount');
      donateAmountInput.value = amount;
    });
  });

  donateAmountInput.addEventListener('input', function() {
    const val = parseFloat(this.value);
    
    // Clear tier active states unless it matches the tier amount exactly
    tierBtns.forEach(btn => {
      if (parseFloat(btn.getAttribute('data-amount')) === val) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  });


  /* --- 9. Modal Success Messaging --- */
  const successModal = document.getElementById('form-success-modal');
  const successModalTitle = document.getElementById('success-modal-title');
  const successModalMsg = document.getElementById('success-modal-msg');
  const successModalClose = document.getElementById('success-modal-close');

  const openSuccessModal = (title, message) => {
    successModalTitle.textContent = title;
    successModalMsg.textContent = message;
    successModal.classList.add('active');
  };

  const closeSuccessModal = () => {
    successModal.classList.remove('active');
  };

  successModalClose.addEventListener('click', closeSuccessModal);
  
  // Close modal when clicking outside content card
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      closeSuccessModal();
    }
  });

  // Close modal on Escape Key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
      closeSuccessModal();
    }
  });


  /* --- 10. Form Validation & Submits --- */

  // Email format helper
  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Phone format helper (basic check for numbers, spaces, brackets, dash, plus)
  const isValidPhone = (phone) => {
    const regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return regex.test(phone.trim());
  };

  // Visual error indicator toggling
  const setInputError = (inputElement, show) => {
    const formGroup = inputElement.closest('.form-group');
    if (!formGroup) return;

    const errorMsg = formGroup.querySelector('.form-error-msg');
    
    if (show) {
      inputElement.classList.add('invalid');
      if (errorMsg) errorMsg.style.display = 'block';
    } else {
      inputElement.classList.remove('invalid');
      if (errorMsg) errorMsg.style.display = 'none';
    }
  };

  // Generic Field Input validation rules
  const validateField = (input) => {
    const val = input.value.trim();
    const type = input.getAttribute('type');
    const isRequired = input.hasAttribute('required');

    if (isRequired && !val) {
      setInputError(input, true);
      return false;
    }

    if (type === 'email' && val) {
      if (!isValidEmail(val)) {
        setInputError(input, true);
        return false;
      }
    }

    if (type === 'tel' && val) {
      if (!isValidPhone(val)) {
        setInputError(input, true);
        return false;
      }
    }

    // Special validation for SELECT dropdown
    if (input.tagName === 'SELECT' && isRequired) {
      if (!val) {
        setInputError(input, true);
        return false;
      }
    }

    setInputError(input, false);
    return true;
  };

  // Attach dynamic real-time validation on blur/input change
  const setupRealTimeValidation = (form) => {
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
      // Validate on lose focus
      input.addEventListener('blur', () => validateField(input));
      
      // Clear visual errors as user corrects their entry
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
          validateField(input);
        }
      });
    });
  };


  // --- A. Volunteer Form ---
  const volunteerForm = document.getElementById('volunteer-form');
  if (volunteerForm) {
    setupRealTimeValidation(volunteerForm);
    
    volunteerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const inputs = volunteerForm.querySelectorAll('.form-input');
      let isFormValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        const submitBtn = volunteerForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        const name = document.getElementById('vol-name').value.trim();
        const email = document.getElementById('vol-email').value.trim();
        const phone = document.getElementById('vol-phone').value.trim();
        const program = document.getElementById('vol-program').value;
        const message = document.getElementById('vol-message').value.trim();

        try {
          await fetch("https://formsubmit.co/ajax/admin@bethlehemway.org", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              form: "Volunteer Application",
              name,
              email,
              phone,
              program,
              message
            })
          });
        } catch (error) {
          console.error("FormSubmit Error:", error);
        }

        openSuccessModal(
          "Application Received!",
          `Thank you, ${name}. Your application to volunteer has been registered. Our outreach coordinator will email you within 2 business days.`
        );

        volunteerForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }


  // --- B. Contact Form ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    setupRealTimeValidation(contactForm);
    
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const inputs = contactForm.querySelectorAll('.form-input');
      let isFormValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        try {
          await fetch("https://formsubmit.co/ajax/admin@bethlehemway.org", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              form: "Contact Form Inquiry",
              name,
              email,
              subject,
              message
            })
          });
        } catch (error) {
          console.error("FormSubmit Error:", error);
        }

        openSuccessModal(
          "Message Sent!",
          `Thank you, ${name}. We have received your query. A Bethlehem Way counselor will review your subject and follow up shortly.`
        );

        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }


  // --- C. Donation Form ---
  const donationForm = document.getElementById('donation-form');
  if (donationForm) {
    const subInputs = donationForm.querySelectorAll('.form-input');
    subInputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
          validateField(input);
        }
      });
    });

    donationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      subInputs.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      const amountVal = parseFloat(donateAmountInput.value);
      if (isNaN(amountVal) || amountVal <= 0) {
        donateAmountInput.classList.add('invalid');
        isFormValid = false;
      } else {
        donateAmountInput.classList.remove('invalid');
      }

      if (isFormValid) {
        const submitBtn = donationForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        const name = document.getElementById('donate-name').value.trim();
        const email = document.getElementById('donate-email').value.trim();

        try {
          await fetch("https://formsubmit.co/ajax/admin@bethlehemway.org", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              form: "Donation Support Form",
              name,
              email,
              amount: `$${amountVal.toLocaleString()}`
            })
          });
        } catch (error) {
          console.error("FormSubmit Error:", error);
        }

        openSuccessModal(
          "Donation Successful!",
          `Thank you, ${name}, for your generous donation of $${amountVal.toLocaleString()}! A receipt has been sent to your email. You are changing lives.`
        );

        donationForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        
        // Reset donation selector states to default 50
        tierBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('.tier-btn[data-amount="50"]').classList.add('active');
        donateAmountInput.value = 50;
      }
    });
  }


  // --- D. Newsletter Subscription (Footer) ---
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('news-email');
      const val = emailInput.value.trim();

      if (!val || !isValidEmail(val)) {
        emailInput.classList.add('invalid');
        openSuccessModal("Invalid Email", "Please enter a valid email address to subscribe.");
      } else {
        emailInput.classList.remove('invalid');
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;

        try {
          await fetch("https://formsubmit.co/ajax/admin@bethlehemway.org", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              form: "Newsletter Subscription",
              email: val
            })
          });
        } catch (error) {
          console.error("FormSubmit Error:", error);
        }

        openSuccessModal(
          "Subscribed Successfully!",
          "Thank you for joining our community newsletter. You will receive updates about our operations and impact monthly."
        );

        newsletterForm.reset();
        submitBtn.disabled = false;
      }
    });
  }

});

// Toggle Account Number Visibility for Bank Transfer Details
window.toggleAcctNum = () => {
  const acctSpan = document.getElementById('acct-num');
  const toggleBtn = document.getElementById('toggle-acct-btn');
  const fullNum = '1100042447496';
  const maskedNum = '•••••••••7496';
  
  if (acctSpan.dataset.visible === 'true') {
    acctSpan.textContent = maskedNum;
    acctSpan.dataset.visible = 'false';
    toggleBtn.innerHTML = '<i class="fa-solid fa-eye"></i> Show';
  } else {
    acctSpan.textContent = fullNum;
    acctSpan.dataset.visible = 'true';
    toggleBtn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Hide';
  }
};

// Copy Text to Clipboard with visual success feedback
window.copyText = (text, iconId) => {
  navigator.clipboard.writeText(text).then(() => {
    const icon = document.getElementById(iconId);
    if (icon) {
      icon.className = 'fa-solid fa-check';
      icon.style.color = 'var(--success)';
      setTimeout(() => {
        icon.className = 'fa-regular fa-copy';
        icon.style.color = '';
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy: ', err);
  });
};

// Copy full Account Number even when masked
window.copyAcctNum = (iconId) => {
  const fullNum = '1100042447496';
  window.copyText(fullNum, iconId);
};
