// Search functionality
import { products } from './products.js';

export function initializeSearch() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  
  // Create search results container if it doesn't exist
  let searchResults = document.querySelector('.search-results');
  if (!searchResults) {
    searchResults = document.createElement('div');
    searchResults.className = 'search-results';
    searchResults.innerHTML = '<div class="search-results-list"></div>';
    document.querySelector('.search-container').appendChild(searchResults);
  }
  
  const searchResultsList = searchResults.querySelector('.search-results-list');
  
  // Search functionality
  const performSearch = () => {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query.length < 2) {
      searchResults.classList.remove('active');
      return;
    }
    
    // Filter products based on search query
    const filteredProducts = products.filter(product => 
      product.name.toLowerCase().includes(query) || 
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
    
    // Display search results
    if (filteredProducts.length > 0) {
      searchResultsList.innerHTML = '';
      
      filteredProducts.slice(0, 5).forEach(product => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        resultItem.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="search-result-img">
          <div class="search-result-info">
            <h4>${product.name}</h4>
            <p>${product.price}</p>
          </div>
        `;
        
        resultItem.addEventListener('click', () => {
          // Scroll to the product's category section
          const section = document.getElementById(getCategoryId(product.category));
          if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
            
            // Highlight the product temporarily
            setTimeout(() => {
              const productElements = document.querySelectorAll('.product-grid-item, .product-card');
              productElements.forEach(el => {
                if (el.dataset.id === product.id.toString()) {
                  el.classList.add('highlight');
                  setTimeout(() => el.classList.remove('highlight'), 2000);
                }
              });
            }, 500);
          }
          
          // Clear search
          searchInput.value = '';
          searchResults.classList.remove('active');
        });
        
        searchResultsList.appendChild(resultItem);
      });
      
      searchResults.classList.add('active');
    } else {
      searchResultsList.innerHTML = '<div class="search-no-results">No products found</div>';
      searchResults.classList.add('active');
    }
  };
  
  // Helper function to get category id
  const getCategoryId = (category) => {
    category = category.toLowerCase();
    if (category.includes('phone') || category.includes('smartphone')) return 'phones';
    if (category.includes('audio') || category.includes('headphone') || category.includes('airpod')) return 'audio';
    if (category.includes('computer') || category.includes('laptop') || category.includes('pc')) return 'computers';
    return 'featured';
  };
  
  // Event listeners
  if (searchInput) {
    searchInput.addEventListener('input', performSearch);
    searchInput.addEventListener('focus', () => {
      if (searchInput.value.length >= 2) {
        searchResults.classList.add('active');
      }
    });
  }
  
  if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
  }
  
  // Close search results when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      searchResults.classList.remove('active');
    }
  });
}