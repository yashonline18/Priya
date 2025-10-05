export function createProductCard(product) {
  const {
    id,
    image = '',
    name,
    category,
    price,
    originalPrice,
    discount,
    rating = 0,
    reviewCount = 0,
    isWishlisted = false
  } = product;

  const discountPercent = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return `
    <div class="product-card bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer" data-product-id="${id}">
      <!-- Image Container -->
      <div class="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        ${image ? `
          <img
            src="${image}"
            alt="${name}"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ` : `
          <div class="w-full h-full flex items-center justify-center">
            <span class="text-6xl">👗</span>
          </div>
        `}

        <!-- Wishlist Heart -->
        <button
          class="wishlist-btn absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300 group/heart z-10"
          data-product-id="${id}"
          data-wishlisted="${isWishlisted}"
        >
          <svg class="w-5 h-5 transition-all duration-300 ${isWishlisted ? 'fill-primary text-primary scale-110' : 'fill-none text-gray-600'} group-hover/heart:scale-125" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <!-- Discount Badge -->
        ${discountPercent > 0 ? `
          <div class="absolute top-3 left-3 bg-[#FF7043] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            ${discountPercent}% OFF
          </div>
        ` : ''}

        <!-- Category Label -->
        <div class="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
          ${category}
        </div>
      </div>

      <!-- Product Info -->
      <div class="p-4">
        <!-- Product Name -->
        <h3 class="font-playfair font-semibold text-gray-800 text-base md:text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          ${name}
        </h3>

        <!-- Rating -->
        <div class="flex items-center gap-2 mb-3">
          <div class="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-full">
            ${renderStars(rating)}
            <span class="text-xs font-semibold text-gray-700 ml-1">${rating.toFixed(1)}</span>
          </div>
          <span class="text-xs text-gray-500">(${reviewCount})</span>
        </div>

        <!-- Price Section -->
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-primary font-bold text-xl font-inter">₹${price.toLocaleString('en-IN')}</span>
          ${originalPrice ? `
            <span class="text-gray-400 line-through text-sm">₹${originalPrice.toLocaleString('en-IN')}</span>
          ` : ''}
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
      <svg class="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    `;
  }

  if (hasHalfStar) {
    starsHtml += `
      <svg class="w-3.5 h-3.5 text-yellow-400" viewBox="0 0 20 20">
        <defs>
          <linearGradient id="half-star-${rating}">
            <stop offset="50%" stop-color="currentColor" />
            <stop offset="50%" stop-color="#E5E7EB" />
          </linearGradient>
        </defs>
        <path fill="url(#half-star-${rating})" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    `;
  }

  for (let i = 0; i < emptyStars; i++) {
    starsHtml += `
      <svg class="w-3.5 h-3.5 fill-gray-200 text-gray-200" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    `;
  }

  return starsHtml;
}

export function attachProductCardEvents() {
  const wishlistButtons = document.querySelectorAll('.wishlist-btn');

  wishlistButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      handleWishlistToggle(button);
    });
  });
}

function handleWishlistToggle(button) {
  const productId = button.dataset.productId;
  const isWishlisted = button.dataset.wishlisted === 'true';
  const newWishlistState = !isWishlisted;

  button.dataset.wishlisted = newWishlistState;

  const svg = button.querySelector('svg');

  if (newWishlistState) {
    svg.classList.remove('fill-none', 'text-gray-600');
    svg.classList.add('fill-primary', 'text-primary', 'scale-110');

    button.classList.add('animate-bounce-once');
    setTimeout(() => button.classList.remove('animate-bounce-once'), 500);
  } else {
    svg.classList.remove('fill-primary', 'text-primary', 'scale-110');
    svg.classList.add('fill-none', 'text-gray-600');
  }

  console.log(`Product ${productId} wishlist state:`, newWishlistState);
}
