import { createProductCard, attachProductCardEvents } from './product-card.js';

export function createProductDetailModal(product) {
  const {
    id,
    images = [],
    name,
    category,
    price,
    originalPrice,
    rating = 0,
    reviewCount = 0,
    description = 'Experience the perfect blend of tradition and contemporary style with this exquisite piece. Crafted with premium quality fabric and attention to detail, this outfit is designed to make you look and feel your best.',
    sizes = ['S', 'M', 'L', 'XL', 'XXL'],
    colors = [
      { name: 'Red', hex: '#EF4444' },
      { name: 'Blue', hex: '#3B82F6' },
      { name: 'Green', hex: '#10B981' },
      { name: 'Pink', hex: '#EC4899' }
    ],
    similarProducts = []
  } = product;

  const productImages = images.length > 0 ? images : [
    { url: '', alt: name },
    { url: '', alt: `${name} - View 2` },
    { url: '', alt: `${name} - View 3` }
  ];

  return `
    <div id="product-modal" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-end md:items-center justify-center opacity-0 pointer-events-none transition-opacity duration-300">
      <div class="product-modal-content bg-white w-full md:w-[90%] md:max-w-4xl h-[95vh] md:h-[90vh] md:rounded-3xl overflow-hidden transform translate-y-full md:translate-y-0 md:scale-95 transition-transform duration-300 flex flex-col">

        <!-- Header -->
        <div class="sticky top-0 bg-white z-20 border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
          <button id="close-modal" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 class="font-playfair font-semibold text-lg text-gray-800 truncate flex-1 mx-2">${name}</h2>
          <button id="share-product" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
            <svg class="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>

        <!-- Scrollable Content -->
        <div class="flex-1 overflow-y-auto">

          <!-- Image Carousel -->
          <div class="relative bg-gray-50">
            <div id="product-carousel" class="relative h-[400px] md:h-[500px] overflow-hidden">
              ${productImages.map((img, index) => `
                <div class="product-slide absolute inset-0 transition-opacity duration-500 ${index === 0 ? 'opacity-100' : 'opacity-0'}" data-index="${index}">
                  ${img.url ? `
                    <img src="${img.url}" alt="${img.alt}" class="w-full h-full object-cover" />
                  ` : `
                    <div class="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <span class="text-8xl">👗</span>
                    </div>
                  `}
                </div>
              `).join('')}
            </div>

            <!-- Carousel Indicators -->
            <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              ${productImages.map((_, i) => `
                <button class="product-carousel-indicator w-2 h-2 rounded-full bg-white/50 transition-all ${i === 0 ? 'w-6 bg-white' : ''}" data-index="${i}"></button>
              `).join('')}
            </div>
          </div>

          <!-- Product Info Section -->
          <div class="p-6">

            <!-- Category Badge -->
            <div class="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
              ${category}
            </div>

            <!-- Product Name -->
            <h1 class="font-playfair font-bold text-2xl md:text-3xl text-gray-800 mb-3">
              ${name}
            </h1>

            <!-- Rating -->
            <div class="flex items-center gap-3 mb-4">
              <div class="flex items-center gap-1">
                ${renderStars(rating)}
              </div>
              <span class="text-sm font-semibold text-gray-700">${rating.toFixed(1)}</span>
              <span class="text-sm text-gray-500">(${reviewCount} reviews)</span>
            </div>

            <!-- Price -->
            <div class="flex items-center gap-3 mb-6">
              <span class="text-primary font-bold text-3xl font-inter">₹${price.toLocaleString('en-IN')}</span>
              ${originalPrice ? `
                <span class="text-gray-400 line-through text-xl">₹${originalPrice.toLocaleString('en-IN')}</span>
                <span class="bg-[#FF7043] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  ${Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF
                </span>
              ` : ''}
            </div>

            <!-- Size Selector -->
            <div class="mb-6">
              <h3 class="font-semibold text-gray-800 mb-3">Select Size</h3>
              <div class="flex flex-wrap gap-2" id="size-selector">
                ${sizes.map((size, index) => `
                  <button
                    class="size-btn px-5 py-2.5 border-2 border-gray-200 rounded-full font-medium text-sm transition-all hover:border-primary ${index === 0 ? 'border-primary bg-primary/5 text-primary' : 'text-gray-700'}"
                    data-size="${size}"
                  >
                    ${size}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Color Selector -->
            <div class="mb-6">
              <h3 class="font-semibold text-gray-800 mb-3">Select Color</h3>
              <div class="flex flex-wrap gap-3" id="color-selector">
                ${colors.map((color, index) => `
                  <button
                    class="color-btn w-12 h-12 rounded-full border-4 transition-all hover:scale-110 ${index === 0 ? 'border-primary ring-2 ring-primary/30' : 'border-white'} shadow-md"
                    style="background-color: ${color.hex}"
                    data-color="${color.name}"
                    title="${color.name}"
                  ></button>
                `).join('')}
              </div>
            </div>

            <!-- Collapsible Description -->
            <div class="border-t border-gray-200 pt-6 mb-6">
              <button id="description-toggle" class="w-full flex items-center justify-between py-2">
                <h3 class="font-semibold text-gray-800">Description</h3>
                <svg class="w-5 h-5 text-gray-600 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div id="description-content" class="overflow-hidden transition-all duration-300 max-h-0">
                <p class="text-gray-600 leading-relaxed pt-2 pb-4">
                  ${description}
                </p>
              </div>
            </div>

            <!-- Similar Products -->
            ${similarProducts.length > 0 ? `
              <div class="border-t border-gray-200 pt-6">
                <h3 class="font-playfair font-bold text-xl text-gray-800 mb-4">Similar Products</h3>
                <div class="overflow-x-auto hide-scrollbar -mx-6 px-6">
                  <div class="flex gap-4 pb-2">
                    ${similarProducts.map(similar => `
                      <div class="flex-shrink-0 w-52">
                        ${createProductCard(similar)}
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            ` : ''}

          </div>
        </div>

        <!-- Fixed Bottom CTA -->
        <div class="sticky bottom-0 bg-white border-t border-gray-200 p-4 shadow-lg">
          <div class="flex gap-3">
            <button class="wishlist-cta-btn flex-shrink-0 w-12 h-12 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-all">
              <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <button class="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl transition-all hover:shadow-lg">
              Add to Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  let starsHtml = '';

  for (let i = 0; i < fullStars; i++) {
    starsHtml += `
      <svg class="w-5 h-5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    `;
  }

  if (hasHalfStar) {
    starsHtml += `
      <svg class="w-5 h-5 text-yellow-400" viewBox="0 0 20 20">
        <defs>
          <linearGradient id="half-star-modal-${rating}">
            <stop offset="50%" stop-color="currentColor" />
            <stop offset="50%" stop-color="#E5E7EB" />
          </linearGradient>
        </defs>
        <path fill="url(#half-star-modal-${rating})" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    `;
  }

  for (let i = 0; i < emptyStars; i++) {
    starsHtml += `
      <svg class="w-5 h-5 fill-gray-200 text-gray-200" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    `;
  }

  return starsHtml;
}

export function openProductModal(product) {
  const existingModal = document.getElementById('product-modal');
  if (existingModal) {
    existingModal.remove();
  }

  const modalHTML = createProductDetailModal(product);
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modal = document.getElementById('product-modal');
  const modalContent = modal.querySelector('.product-modal-content');

  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modalContent.classList.remove('translate-y-full', 'md:scale-95');
  }, 10);

  attachModalEvents(product);
}

export function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;

  const modalContent = modal.querySelector('.product-modal-content');

  modal.classList.add('opacity-0');
  modalContent.classList.add('translate-y-full', 'md:scale-95');

  setTimeout(() => {
    modal.remove();
    document.body.style.overflow = '';
  }, 300);
}

function attachModalEvents(product) {
  const modal = document.getElementById('product-modal');

  document.getElementById('close-modal')?.addEventListener('click', closeProductModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeProductModal();
    }
  });

  initProductCarousel(product.images?.length || 3);

  const sizeButtons = document.querySelectorAll('.size-btn');
  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach(b => {
        b.classList.remove('border-primary', 'bg-primary/5', 'text-primary');
        b.classList.add('text-gray-700');
      });
      btn.classList.add('border-primary', 'bg-primary/5', 'text-primary');
      btn.classList.remove('text-gray-700');
    });
  });

  const colorButtons = document.querySelectorAll('.color-btn');
  colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      colorButtons.forEach(b => {
        b.classList.remove('border-primary', 'ring-2', 'ring-primary/30');
        b.classList.add('border-white');
      });
      btn.classList.remove('border-white');
      btn.classList.add('border-primary', 'ring-2', 'ring-primary/30');
    });
  });

  const descriptionToggle = document.getElementById('description-toggle');
  const descriptionContent = document.getElementById('description-content');
  const toggleIcon = descriptionToggle?.querySelector('svg');

  descriptionToggle?.addEventListener('click', () => {
    const isOpen = descriptionContent.style.maxHeight && descriptionContent.style.maxHeight !== '0px';

    if (isOpen) {
      descriptionContent.style.maxHeight = '0px';
      toggleIcon.style.transform = 'rotate(0deg)';
    } else {
      descriptionContent.style.maxHeight = descriptionContent.scrollHeight + 'px';
      toggleIcon.style.transform = 'rotate(180deg)';
    }
  });

  const shareButton = document.getElementById('share-product');
  shareButton?.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} - ₹${product.price}`,
          url: window.location.href
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.log('Share failed:', err);
        }
      }
    } else {
      console.log('Web Share API not supported');
    }
  });

  attachProductCardEvents();
}

function initProductCarousel(imageCount) {
  let currentSlide = 0;
  const slides = document.querySelectorAll('.product-slide');
  const indicators = document.querySelectorAll('.product-carousel-indicator');

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.opacity = i === index ? '1' : '0';
    });

    indicators.forEach((indicator, i) => {
      if (i === index) {
        indicator.classList.add('w-6', 'bg-white');
        indicator.classList.remove('bg-white/50');
      } else {
        indicator.classList.remove('w-6', 'bg-white');
        indicator.classList.add('bg-white/50');
      }
    });
  }

  indicators.forEach((indicator) => {
    indicator.addEventListener('click', () => {
      currentSlide = parseInt(indicator.dataset.index);
      showSlide(currentSlide);
    });
  });

  const carousel = document.getElementById('product-carousel');
  let touchStartX = 0;
  let touchEndX = 0;

  carousel?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  carousel?.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    if (touchStartX - touchEndX > 50) {
      currentSlide = (currentSlide + 1) % imageCount;
      showSlide(currentSlide);
    }

    if (touchEndX - touchStartX > 50) {
      currentSlide = (currentSlide - 1 + imageCount) % imageCount;
      showSlide(currentSlide);
    }
  }
}
