// homepage.js - plain JS, self-contained

function initHomepage() {
  let currentSlide = 0;

  const heroImages = [
    { color: 'bg-gradient-to-br from-rose-100 to-pink-200', text: 'Spring Collection 2025' },
    { color: 'bg-gradient-to-br from-amber-100 to-orange-200', text: 'Festive Elegance' },
    { color: 'bg-gradient-to-br from-blue-100 to-indigo-200', text: 'Premium Silk Collection' }
  ];

  const categories = [
    { name: 'Sarees', icon: '👘' },
    { name: 'Lehengas', icon: '💃' },
    { name: 'Kurtis', icon: '👗' },
    { name: 'Suits', icon: '🧥' },
    { name: 'Gowns', icon: '👑' },
    { name: 'Indo-Western', icon: '✨' }
  ];

  const trendingProducts = [
    { id: 1, name: 'Elegant Silk Saree', category: 'Sarees', price: 2499, originalPrice: 4999 },
    { id: 2, name: 'Designer Lehenga Choli', category: 'Lehengas', price: 5999, originalPrice: 8999 },
    { id: 3, name: 'Cotton Printed Kurti', category: 'Kurtis', price: 899, originalPrice: 1499 },
    { id: 4, name: 'Georgette Anarkali Suit', category: 'Suits', price: 3299, originalPrice: 5499 },
    { id: 5, name: 'Evening Gown', category: 'Gowns', price: 4499, originalPrice: 7999 },
    { id: 6, name: 'Indo-Western Fusion', category: 'Indo-Western', price: 3799, originalPrice: 6299 },
    { id: 7, name: 'Chiffon Palazzo Set', category: 'Suits', price: 1999, originalPrice: 3499 },
    { id: 8, name: 'Banarasi Silk Saree', category: 'Sarees', price: 6999, originalPrice: 9999 }
  ];

  // =========================
  // Product Card HTML
  function createProductCard(product) {
    return `
      <div class="product-card bg-white rounded-2xl shadow-md p-3 cursor-pointer hover:shadow-xl transition-all" data-product-id="${product.id}">
        <img src="https://via.placeholder.com/200" class="w-full h-40 object-cover rounded-xl mb-2">
        <h3 class="font-playfair text-lg truncate">${product.name}</h3>
        <p class="text-primary font-bold">₹${product.price}</p>
        <p class="line-through text-gray-400 text-sm">₹${product.originalPrice}</p>
      </div>
    `;
  }

  // =========================
  // Product Modal
  function openProductModal(product) {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
    overlay.innerHTML = `
      <div class="bg-white rounded-2xl p-4 w-11/12 max-w-sm relative">
        <button onclick="this.closest('div').parentNode.remove()" class="absolute top-2 right-2 text-gray-500 text-xl">&times;</button>
        <img src="https://via.placeholder.com/200" class="w-full h-48 object-cover rounded-xl mb-2">
        <h2 class="font-playfair text-xl mb-1">${product.name}</h2>
        <p class="text-primary font-bold mb-1">₹${product.price}</p>
        <p class="line-through text-gray-400 text-sm mb-2">₹${product.originalPrice}</p>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if(e.target === overlay) overlay.remove(); });
  }

  // =========================
  function renderHomepage() {
    return `
      <div class="min-h-screen bg-gray-50 font-inter">
        <!-- Hero Carousel -->
        <section class="relative bg-white overflow-hidden">
          <div id="hero-carousel" class="relative h-64 md:h-80 transition-transform duration-500 ease-out">
            ${heroImages.map((img, index) => `
              <div class="hero-slide absolute inset-0 ${img.color} flex items-center justify-center transition-opacity duration-700 ${index === 0 ? 'opacity-100' : 'opacity-0'}" data-index="${index}">
                <h2 class="text-3xl md:text-5xl font-playfair font-bold text-gray-800 px-4 text-center">${img.text}</h2>
              </div>
            `).join('')}
          </div>
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            ${heroImages.map((_, i) => `<button class="carousel-indicator w-2 h-2 rounded-full transition-all ${i===0?'bg-white w-6':'bg-white/50'}" data-index="${i}"></button>`).join('')}
          </div>
        </section>

        <!-- Categories -->
        <section class="px-4 py-8 max-w-7xl mx-auto">
          <h2 class="text-2xl md:text-3xl font-playfair font-bold text-gray-800 mb-6">Shop by Category</h2>
          <div class="grid grid-cols-2 gap-4 md:gap-6">
            ${categories.map(cat => `
              <div class="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group">
                <div class="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-6 group-hover:scale-105 transition-transform duration-300">
                  <span class="text-5xl md:text-6xl mb-3">${cat.icon}</span>
                  <h3 class="text-lg md:text-xl font-playfair font-semibold text-gray-800 text-center">${cat.name}</h3>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Trending Products -->
        <section class="py-8 max-w-7xl mx-auto">
          <div class="px-4 mb-6 flex items-center justify-between">
            <h2 class="text-2xl md:text-3xl font-playfair font-bold text-gray-800">Trending Now</h2>
          </div>
          <div class="overflow-x-auto hide-scrollbar px-4">
            <div class="flex gap-4 pb-2">
              ${trendingProducts.map(p => `<div class="flex-shrink-0 w-64">${createProductCard(p)}</div>`).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function initHomepageEvents() {
    // Product cards click
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.productId);
        const product = trendingProducts.find(p => p.id === id);
        if(product) openProductModal(product);
      });
    });

    // Carousel
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.carousel-indicator');

    function showSlide(index) {
      slides.forEach((slide, i) => slide.style.opacity = i===index?'1':'0');
      indicators.forEach((ind, i) => {
        if(i===index){ind.classList.add('w-6','bg-white'); ind.classList.remove('bg-white/50');}
        else{ind.classList.remove('w-6','bg-white'); ind.classList.add('bg-white/50');}
      });
    }

    indicators.forEach(ind => {
      ind.addEventListener('click', () => {
        currentSlide = parseInt(ind.dataset.index);
        showSlide(currentSlide);
      });
    });

    setInterval(() => {
      currentSlide = (currentSlide + 1) % heroImages.length;
      showSlide(currentSlide);
    }, 4000);

    // Swipe support
    const carousel = document.getElementById('hero-carousel');
    let touchStartX = 0, touchEndX = 0;
    carousel.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX);
    carousel.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if(touchStartX - touchEndX > 50) currentSlide=(currentSlide+1)%heroImages.length;
      if(touchEndX - touchStartX > 50) currentSlide=(currentSlide-1+heroImages.length)%heroImages.length;
      showSlide(currentSlide);
    });
  }

  return {
    render: renderHomepage,
    init: initHomepageEvents
  };
}

// =========================
// Initialize app with splash screen
document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');

  // Splash screen
  app.innerHTML = `
    <div id="splash" class="flex items-center justify-center min-h-screen bg-[#C2185B] text-white text-4xl font-bold">
      Priya's Collection
    </div>
  `;

  // Initialize homepage instance once
  const homepage = initHomepage();

  setTimeout(() => {
    app.innerHTML = homepage.render();
    homepage.init();
  }, 1500); // splash duration
});
