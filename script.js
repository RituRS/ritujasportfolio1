// main interactions: menu, contact panel accessibility, smooth scroll and AOS
document.addEventListener('DOMContentLoaded', () => {
  // AOS init (fallback in case html init didn't run)
  if (window.AOS) {
    AOS.init({ 
      duration: 900, 
      once: true,
      offset: 100
    });
  }

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Update active nav link
    updateActiveNavLink();
  });

  // Update active nav link based on scroll position
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // Menu toggle for small screens
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuBtn.setAttribute('aria-expanded', navLinks.classList.contains('active'));
    });
  }

  // Close menu when clicking on a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const href = a.getAttribute('href');
      
      // Don't prevent default for # links that don't go anywhere
      if (href === '#') return;
      
      ev.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
        
        // Update URL without jumping
        history.pushState(null, null, href);
      }
    });
  });

  // Contact panel functionality
  const topContact = document.querySelector('.top-contact');
  const contactBtn = document.querySelector('.contact-btn');
  const contactPanel = document.querySelector('.contact-panel');
  
  if (contactBtn && contactPanel) {
    contactBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      topContact.classList.toggle('active');
      const isOpen = topContact.classList.contains('active');
      contactBtn.setAttribute('aria-expanded', String(isOpen));
      contactPanel.setAttribute('aria-hidden', String(!isOpen));
    });
    
    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
      if (!topContact.contains(e.target)) {
        topContact.classList.remove('active');
        contactBtn.setAttribute('aria-expanded', 'false');
        contactPanel.setAttribute('aria-hidden', 'true');
      }
    });
    
    // Close panel on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && topContact.classList.contains('active')) {
        topContact.classList.remove('active');
        contactBtn.setAttribute('aria-expanded', 'false');
        contactPanel.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Hook skills to visual feedback only (no sound)
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Visual feedback animation only
      card.animate([
        { transform: 'scale(1)', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)' },
        { transform: 'scale(1.08)', boxShadow: '0 15px 35px rgba(233, 69, 96, 0.4)' },
        { transform: 'scale(1)', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)' }
      ], { 
        duration: 400, 
        easing: 'cubic-bezier(0.2, 0.9, 0.2, 1)'
      });
    });
    
    // Keyboard accessibility
    card.setAttribute('tabindex','0');
    card.addEventListener('keydown', (ev) => { 
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        card.click(); 
      }
    });
  });

  // Add intersection observer for elements to add animation classes
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  // Observe project cards and skill cards
  document.querySelectorAll('.project, .skill-card, .experience-item, .certification-card').forEach(el => {
    observer.observe(el);
  });

  // Initialize active nav link
  updateActiveNavLink();
});