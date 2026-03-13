// Mark JS as loaded — enables fade-in animations
document.body.classList.add('js-loaded');

// Sticky header shadow
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Scroll-triggered fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Form handler
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const successMsg = document.getElementById('form-success');

  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    // Show success message
    successMsg.style.display = 'block';

    // Reset form fields
    this.reset();

    // Reset button
    btn.textContent = 'Submit →';
    btn.disabled = false;
    btn.style.background = '';

    // Hide success message after 4 seconds
    setTimeout(() => {
      successMsg.style.display = 'none';
    }, 4000);
  }, 900);
});