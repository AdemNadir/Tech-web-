// Import modules
import { initializeHeader } from './header.js';
import { initializeSearch } from './search.js';
import { loadProducts, setupProductObserver } from './products.js';
import { initAnimations } from './animations.js';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize components
  initializeHeader();
  initializeSearch();
  loadProducts();
  setupProductObserver();
  initAnimations();
  
  // Initialize the newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = e.target.querySelector('input[type="email"]').value;
      if (email) {
        // Simulate subscription
        alert(`Thank you for subscribing with ${email}! You'll receive our newsletter soon.`);
        e.target.reset();
      }
    });
  }
});

// Export ready event for other modules
export const ready = (callback) => {
  if (document.readyState !== 'loading') {
    callback();
  } else {
    document.addEventListener('DOMContentLoaded', callback);
  }
};