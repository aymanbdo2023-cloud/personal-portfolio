// DARK MODE TOGGLE with localStorage persistence
(function() {
  const darkToggleBtn = document.getElementById('darkModeToggle');
  const body = document.body;
  
  // Check for saved user preference
  const savedTheme = localStorage.getItem('portfolioTheme');
  if (savedTheme === 'dark') {
    body.classList.add('dark');
    if (darkToggleBtn) darkToggleBtn.textContent = '☀️ Light';
  } else if (savedTheme === 'light') {
    body.classList.remove('dark');
    if (darkToggleBtn) darkToggleBtn.textContent = '🌙 Dark';
  }
  
  // Dark mode toggle functionality
  if (darkToggleBtn) {
    darkToggleBtn.addEventListener('click', () => {
      const isDark = body.classList.toggle('dark');
      if (isDark) {
        darkToggleBtn.textContent = '☀️ Light';
        localStorage.setItem('portfolioTheme', 'dark');
      } else {
        darkToggleBtn.textContent = '🌙 Dark';
        localStorage.setItem('portfolioTheme', 'light');
      }
    });
  }
})();

// HAMBURGER MENU (mobile navigation toggle)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // optional: prevent scroll lock
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close mobile menu when a link is clicked (smooth navigation)
  const allNavItems = document.querySelectorAll('.nav-link');
  allNavItems.forEach(link => {
    link.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      }
      
      // Smooth scroll is already managed by CSS but ensures offset for sticky navbar
      const targetId = link.getAttribute('href');
      if (targetId && targetId !== '#') {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const offsetTop = targetElement.offsetTop - 80;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      }
    });
  });
}

// CONTACT BUTTON ALERT (interactive JS)
const contactBtn = document.getElementById('contactAlertBtn');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function showContactAlert() {
  const nameValue = nameInput ? nameInput.value.trim() : '';
  const emailValue = emailInput ? emailInput.value.trim() : '';
  const messageValue = messageInput ? messageInput.value.trim() : '';
  
  if (!nameValue || !emailValue || !messageValue) {
    alert('📝 Please fill in all fields (Name, Email, Message) before sending.');
    return;
  }
  
  // Basic email validation (front-end demo)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailValue)) {
    alert('❌ Please enter a valid email address (e.g., name@domain.com).');
    return;
  }
  
  alert(`✨ Thanks ${nameValue}! Your message has been received.\nWe'll reach you at ${emailValue} soon.`);
  
  // Optional: clear form fields if desired, but not required
  // nameInput.value = '';
  // emailInput.value = '';
  // messageInput.value = '';
}

if (contactBtn) {
  contactBtn.addEventListener('click', showContactAlert);
}

// Optional: Prevent demo project links from navigating away (just demo alert)
const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    alert('🚀 This is a demo project. Full version available on GitHub!');
  });
});

// Adding smooth scroll for all other anchor links that start with #
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  // skip if it's a project link already handled or special
  if (anchor.classList.contains('project-link')) return;
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 70;
      const elementPosition = target.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  });
});

// Responsive fix: close mobile menu when window resized beyond breakpoint
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
  }
});

console.log('Portfolio ready — dark mode, localStorage, responsive grid/flex, contact alert');