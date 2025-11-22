// Product data and functionality
export const products = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    category: "Smartphone",
    description: "The latest iPhone with advanced camera system and A16 Bionic chip.",
    price: "$999",
    image: "https://images.pexels.com/photos/5741661/pexels-photo-5741661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["A16 Bionic", "6.1\" OLED", "48MP Camera"],
    featured: true
  },
  {
    id: 2,
    name: "Galaxy S23 Ultra",
    category: "Smartphone",
    description: "Samsung's flagship phone with S Pen support and 200MP camera.",
    price: "$1,199",
    image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["Snapdragon 8 Gen 2", "6.8\" AMOLED", "200MP Camera"],
    featured: true
  },
  {
    id: 3,
    name: "AirPods Pro",
    category: "Audio",
    description: "Wireless earbuds with active noise cancellation and spatial audio.",
    price: "$249",
    image: "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["Active Noise Cancellation", "Spatial Audio", "6h Battery"],
    featured: true
  },
  {
    id: 4,
    name: "MacBook Pro 16\"",
    category: "Computer",
    description: "Powerful laptop with M2 Pro/Max chip and stunning Liquid Retina XDR display.",
    price: "$2,499",
    image: "https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["M2 Pro/Max", "16\" Liquid Retina XDR", "32GB RAM"],
    featured: true
  },
  {
    id: 5,
    name: "iPad Pro",
    category: "Tablet",
    description: "The most advanced iPad with M2 chip and Liquid Retina XDR display.",
    price: "$1,099",
    image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["M2 Chip", "12.9\" Liquid Retina XDR", "ProMotion 120Hz"],
    featured: true
  },
  {
    id: 6,
    name: "iPhone 13",
    category: "Smartphone",
    description: "Feature-packed iPhone with A15 Bionic chip and dual camera system.",
    price: "$699",
    image: "https://images.pexels.com/photos/7742544/pexels-photo-7742544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["A15 Bionic", "6.1\" OLED", "Dual Camera"],
    featured: false
  },
  {
    id: 7,
    name: "Google Pixel 7 Pro",
    category: "Smartphone",
    description: "Google's flagship with Tensor G2 chip and amazing computational photography.",
    price: "$899",
    image: "https://images.pexels.com/photos/13936668/pexels-photo-13936668.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["Tensor G2", "6.7\" LTPO OLED", "48MP Camera"],
    featured: false
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    category: "Audio",
    description: "Premium noise-cancelling headphones with exceptional sound quality.",
    price: "$399",
    image: "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["30h Battery", "LDAC Codec", "8 Mics ANC"],
    featured: false
  },
  {
    id: 9,
    name: "Samsung Galaxy Buds 2 Pro",
    category: "Audio",
    description: "Wireless earbuds with Hi-Fi sound and intelligent ANC.",
    price: "$229",
    image: "https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["24bit Hi-Fi", "ANC", "8h Battery"],
    featured: false
  },
  {
    id: 10,
    name: "Dell XPS 15",
    category: "Computer",
    description: "Premium Windows laptop with InfinityEdge display and powerful performance.",
    price: "$1,899",
    image: "https://images.pexels.com/photos/3766115/pexels-photo-3766115.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["Intel i9", "15.6\" 4K OLED", "RTX 4070"],
    featured: false
  },
  {
    id: 11,
    name: "Mac Studio",
    category: "Computer",
    description: "Compact desktop with exceptional performance for creative professionals.",
    price: "$1,999",
    image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["M2 Ultra", "32GB RAM", "1TB SSD"],
    featured: false
  },
  {
    id: 12,
    name: "Microsoft Surface Laptop Studio",
    category: "Computer",
    description: "Versatile laptop with innovative form factor for creative work.",
    price: "$1,599",
    image: "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    specs: ["Intel i7", "14.4\" 120Hz", "RTX 3050 Ti"],
    featured: false
  }
];

// Load products into the DOM
export function loadProducts() {
  // Load featured products
  const featuredContainer = document.getElementById('featured-products');
  if (featuredContainer) {
    const featuredProducts = products.filter(product => product.featured);
    featuredProducts.forEach(product => {
      const productCard = createProductCard(product);
      featuredContainer.appendChild(productCard);
    });
  }
  
  // Load phone products
  const phoneContainer = document.getElementById('phone-products');
  if (phoneContainer) {
    const phoneProducts = products.filter(product => 
      product.category.toLowerCase().includes('phone') || 
      product.category.toLowerCase().includes('smartphone')
    );
    phoneProducts.forEach(product => {
      const productGridItem = createProductGridItem(product);
      phoneContainer.appendChild(productGridItem);
    });
  }
  
  // Load audio products
  const audioContainer = document.getElementById('audio-products');
  if (audioContainer) {
    const audioProducts = products.filter(product => 
      product.category.toLowerCase().includes('audio') || 
      product.category.toLowerCase().includes('headphone') ||
      product.category.toLowerCase().includes('airpod')
    );
    audioProducts.forEach(product => {
      const productGridItem = createProductGridItem(product);
      audioContainer.appendChild(productGridItem);
    });
  }
  
  // Load computer products
  const computerContainer = document.getElementById('computer-products');
  if (computerContainer) {
    const computerProducts = products.filter(product => 
      product.category.toLowerCase().includes('computer') || 
      product.category.toLowerCase().includes('laptop') ||
      product.category.toLowerCase().includes('pc')
    );
    computerProducts.forEach(product => {
      const productGridItem = createProductGridItem(product);
      computerContainer.appendChild(productGridItem);
    });
  }
}

// Create a product card for featured products
function createProductCard(product) {
  const productCard = document.createElement('div');
  productCard.className = 'product-card';
  productCard.dataset.id = product.id;
  
  productCard.innerHTML = `
    <div class="product-card-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-card-content">
      <div class="product-card-category">${product.category}</div>
      <div class="product-card-title">${product.name}</div>
      <div class="product-card-description">${product.description}</div>
      <div class="product-card-price">
        <span>${product.price}</span>
        <div class="product-card-rating">
          <i class="fas fa-star"></i>
          <span>${(4 + Math.random()).toFixed(1)}</span>
        </div>
      </div>
      <div class="product-card-actions">
        <button class="btn btn-primary product-card-btn">View Details</button>
        <button class="btn btn-secondary product-card-btn">Compare</button>
      </div>
    </div>
  `;
  
  return productCard;
}

// Create a product grid item for category sections
function createProductGridItem(product) {
  const productGridItem = document.createElement('div');
  productGridItem.className = 'product-grid-item';
  productGridItem.dataset.id = product.id;
  
  productGridItem.innerHTML = `
    <div class="product-grid-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-grid-content">
      <div class="product-grid-title">${product.name}</div>
      <div class="product-grid-specs">
        ${product.specs.map(spec => `<span class="product-grid-spec">${spec}</span>`).join('')}
      </div>
      <div class="product-grid-price">${product.price}</div>
      <div class="product-grid-actions">
        <button class="btn btn-primary product-grid-btn">View Details</button>
        <button class="btn btn-secondary product-grid-btn">Compare</button>
      </div>
    </div>
  `;
  
  return productGridItem;
}

// Set up intersection observer for animating products when they come into view
export function setupProductObserver() {
  // Create IntersectionObserver if supported
  if ('IntersectionObserver' in window) {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-up');
          observer.unobserve(entry.target);
        }
      });
    }, options);
    
    // Observe all product grid items
    const productItems = document.querySelectorAll('.product-grid-item');
    productItems.forEach(item => {
      observer.observe(item);
    });
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    const productItems = document.querySelectorAll('.product-grid-item');
    productItems.forEach(item => {
      item.classList.add('animate-slide-up');
    });
  }
}