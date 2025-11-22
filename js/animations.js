// Animations functionality
export function initAnimations() {
  // Smooth scroll for all internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Animate elements when they come into view
  animateOnScroll();
  
  // Handle product card hover animations
  setupProductCardAnimations();
  
  // Add parallax effect to hero section
  setupParallaxEffect();
}

// Animate elements when scrolled into view
function animateOnScroll() {
  // Add animation classes to elements when they come into view
  if ('IntersectionObserver' in window) {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, options);
    
    // Observe section titles and other elements that should be animated
    const animatedElements = document.querySelectorAll('.section-title, .section-subtitle, .hero-content, .newsletter-content');
    animatedElements.forEach(el => {
      observer.observe(el);
    });
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    const animatedElements = document.querySelectorAll('.section-title, .section-subtitle, .hero-content, .newsletter-content');
    animatedElements.forEach(el => {
      el.classList.add('animate-fade-in');
    });
  }
}

// Setup additional animations for product cards
function setupProductCardAnimations() {
  // Add mousemove effect to product cards
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the card
      const y = e.clientY - rect.top; // y position within the card
      
      // Calculate rotation based on mouse position
      const xRotation = ((y - rect.height / 2) / rect.height) * 10; // -5 to 5 degrees
      const yRotation = ((x - rect.width / 2) / rect.width) * -10; // -5 to 5 degrees
      
      // Apply the transform
      card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    // Reset transform when mouse leaves
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Setup parallax effect for hero section
function setupParallaxEffect() {
  const heroSection = document.querySelector('.hero');
  const heroImage = document.querySelector('.product-showcase');
  
  if (heroSection && heroImage) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      const heroHeight = heroSection.offsetHeight;
      
      // Only apply effect when hero is in view
      if (scrollTop < heroHeight) {
        // Move the hero image at a different rate than the scroll
        const parallaxOffset = scrollTop * 0.4;
        heroImage.style.transform = `translateY(${parallaxOffset}px)`;
      }
    });
  }
}