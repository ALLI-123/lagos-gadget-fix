// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeBtn = document.querySelector('.close-mobile-menu');
const navLinks = mobileMenu.querySelectorAll('a');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeBtn.addEventListener('click', () => {
  mobileMenu.classList.remove('active');
  document.body.style.overflow = '';
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== LIVE COUNTER =====
let fixedToday = 24; // Base number
const counterElement = document.getElementById('fixedCounter');

if (counterElement) {
  const increment = () => {
    fixedToday += Math.floor(Math.random() * 3) + 1;
    counterElement.textContent = fixedToday;
  };
  
  // Update every 8-15 seconds
  setInterval(increment, Math.random() * 7000 + 8000);
  increment(); // Initial
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });
});

// ===== SCROLL ANIMATIONS =====
function animateOnScroll() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const isVisible = elementTop < window.innerHeight - 100;
    if (isVisible) el.classList.add('visible');
  });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ===== CONTACT FORM =====
document.getElementById('repairForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = this.querySelector('input[type="text"]').value;
  const phone = this.querySelector('input[type="tel"]').value;
  const device = this.querySelectorAll('input[type="text"]')[1]?.value || '';
  const issue = this.querySelector('textarea').value;
  
  let message = `Hi! I need urgent repair.%0D%0A%0D%0A`;
  message += `Name: ${name}%0D%0A`;
  message += `Phone: ${phone}%0D%0A`;
  if (device) message += `Device: ${device}%0D%0A`;
  if (issue) message += `Issue: ${issue}`;
  
  window.open(`https://wa.me/2348012345678?text=${message}`, '_blank');
});