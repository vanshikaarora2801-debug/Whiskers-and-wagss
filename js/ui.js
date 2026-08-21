/**
 * Whiskers & Wags - UI Rendering and View Controllers
 */

const UI = {
  // Helper: Format Currency
  formatMoney(amount) {
    return '$' + Number(amount).toFixed(2);
  },

  // Helper: Render Star Rating SVGs
  renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let html = '';
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        html += `<svg class="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
      } else if (i === fullStars && hasHalf) {
        html += `<svg class="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20"><defs><linearGradient id="half-star"><stop offset="50%" stop-color="#fbbf24"/><stop offset="50%" stop-color="#e2e8f0"/></linearGradient></defs><path fill="url(#half-star)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
      } else {
        html += `<svg class="w-4 h-4 text-slate-200 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
      }
    }
    return `<div class="stars-container inline-flex items-center">${html} <span class="text-xs text-slate-600 font-semibold ml-1.5">${rating.toFixed(1)}</span></div>`;
  },

  // Toast Notification System
  showToast(message, type = 'success', icon = '🐾') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
      success: 'bg-slate-900 text-white border-l-4 border-orange-500',
      info: 'bg-teal-900 text-white border-l-4 border-teal-400',
      warning: 'bg-amber-900 text-white border-l-4 border-amber-400',
      error: 'bg-rose-900 text-white border-l-4 border-rose-400'
    };

    const toast = document.createElement('div');
    toast.className = `toast-card p-4 rounded-xl shadow-xl flex items-center gap-3 text-sm font-medium ${colors[type] || colors.success}`;
    toast.innerHTML = `
      <span class="text-xl flex-shrink-0">${icon}</span>
      <div class="flex-grow">${message}</div>
      <button class="text-slate-400 hover:text-white transition-colors" onclick="this.parentElement.remove()">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 260);
    }, 3500);
  },

  // Render Species Buttons (Hero & Shop)
  renderSpeciesTabs() {
    const container = document.getElementById('species-filter-tabs');
    if (!container) return;

    const currentSpecies = window.petStore.filters.species;
    container.innerHTML = window.PET_DATA.species.map(s => `
      <button 
        type="button"
        data-species="${s.id}" 
        class="species-tab-btn px-5 py-2.5 rounded-full text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-600 flex items-center gap-2 shadow-sm whitespace-nowrap transition-all ${s.id === currentSpecies ? 'active' : ''}">
        <span class="text-base">${s.emoji}</span>
        <span>${s.name}</span>
      </button>
    `).join('');
  },

  // Render Category Filter Pills
  renderCategoryPills() {
    const container = document.getElementById('category-filter-pills');
    if (!container) return;

    const currentCat = window.petStore.filters.category;
    container.innerHTML = window.PET_DATA.categories.map(c => `
      <button 
        type="button"
        data-category="${c.id}"
        class="category-pill-btn px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:border-slate-400 flex items-center gap-1.5 shadow-sm whitespace-nowrap ${c.id === currentCat ? 'active' : ''}">
        <span>${c.icon}</span>
        <span>${c.name}</span>
      </button>
    `).join('');
  },

  // Render Products Grid
  renderProducts() {
    const container = document.getElementById('products-grid');
    const countBadge = document.getElementById('products-count-badge');
    if (!container) return;

    const products = window.petStore.getFilteredProducts();
    
    if (countBadge) {
      countBadge.textContent = `${products.length} Products Found`;
    }

    if (products.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center bg-white rounded-3xl border border-dashed border-slate-300 p-8">
          <div class="w-16 h-16 mx-auto mb-4 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-3xl">🔍</div>
          <h3 class="text-xl font-bold text-slate-800 mb-2">No matching products found</h3>
          <p class="text-slate-500 text-sm max-w-md mx-auto mb-6">Try resetting filters, searching with different keywords, or changing the pet category.</p>
          <button onclick="UI.resetFilters()" class="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-full shadow-md transition-colors">
            Reset All Filters
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = products.map(product => {
      const isWishlisted = window.petStore.isInWishlist(product.id);
      const discountPercent = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

      return `
        <div class="pet-card bg-white rounded-2xl border border-slate-100 overflow-hidden flex flex-col group relative shadow-sm hover:border-orange-200">
          
          <!-- Badges & Wishlist Action -->
          <div class="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
            <div class="flex flex-col gap-1">
              ${product.badge ? `<span class="badge-pill text-white shadow-sm ${product.badgeColor || 'bg-orange-600'}">${product.badge}</span>` : ''}
              ${discountPercent > 0 ? `<span class="badge-pill bg-rose-500 text-white shadow-sm">-${discountPercent}% OFF</span>` : ''}
            </div>
            <button 
              type="button"
              onclick="UI.handleWishlistToggle('${product.id}')"
              class="pointer-events-auto w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center text-slate-600 hover:text-rose-500 hover:scale-110 transition-all ${isWishlisted ? 'text-rose-500 fill-rose-500' : ''}"
              title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
              <svg class="w-5 h-5 ${isWishlisted ? 'fill-rose-500 stroke-rose-500' : 'fill-none stroke-current'}" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>

          <!-- Product Image Container -->
          <div class="img-wrap aspect-square w-full cursor-pointer relative" onclick="UI.openQuickView('${product.id}')">
            <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span class="px-4 py-2 bg-white/90 backdrop-blur text-xs font-bold text-slate-800 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                Quick View 👁️
              </span>
            </div>
          </div>

          <!-- Product Content -->
          <div class="p-5 flex flex-col flex-grow justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-slate-600 uppercase font-bold tracking-wider mb-1">
                <span>${product.category}</span>
                <span class="text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md">${product.species.toUpperCase()}</span>
              </div>
              
              <h3 class="font-bold text-slate-900 text-base leading-snug hover:text-orange-600 transition-colors cursor-pointer mb-1.5 line-clamp-2" onclick="UI.openQuickView('${product.id}')">
                ${product.name}
              </h3>
              
              <p class="text-slate-500 text-xs line-clamp-2 mb-3">
                ${product.shortDesc}
              </p>

              <!-- Star Rating -->
              <div class="mb-3">
                ${UI.renderStars(product.rating)}
                <span class="text-xs text-slate-600 ml-1">(${product.reviewsCount})</span>
              </div>
            </div>

            <div>
              <!-- Pricing Row -->
              <div class="flex items-baseline gap-2 mb-4">
                <span class="text-xl font-extrabold text-slate-900">${UI.formatMoney(product.price)}</span>
                ${product.originalPrice ? `<span class="text-xs text-slate-600 line-through font-medium">${UI.formatMoney(product.originalPrice)}</span>` : ''}
              </div>

              <!-- Action Button -->
              <button 
                type="button"
                onclick="UI.handleAddToCart('${product.id}')"
                class="w-full py-2.5 px-4 bg-orange-600 hover:bg-orange-700 text-white text-xs uppercase tracking-wider font-bold rounded-xl shadow-cute hover:shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <span>Add To Cart</span>
              </button>
            </div>

          </div>
        </div>
      `;
    }).join('');
  },

  // Reset all active filters
  resetFilters() {
    window.petStore.filters = {
      species: 'all',
      category: 'all',
      searchQuery: '',
      priceMax: 200,
      sortBy: 'popular'
    };
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) searchInput.value = '';
    const priceSlider = document.getElementById('price-range-slider');
    if (priceSlider) priceSlider.value = 200;
    const priceDisplay = document.getElementById('price-range-value');
    if (priceDisplay) priceDisplay.textContent = '$200';
    
    UI.renderSpeciesTabs();
    UI.renderCategoryPills();
    UI.renderProducts();
  },

  // Render Services Section
  renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    container.innerHTML = window.PET_DATA.services.map(service => `
      <div class="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
        <div>
          <!-- Service Header -->
          <div class="flex items-center gap-4 mb-5">
            <div class="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform">
              ${service.icon}
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">${service.category}</span>
              <h3 class="text-xl font-bold text-slate-900 mt-1">${service.name}</h3>
            </div>
          </div>

          <!-- Service Image -->
          <div class="rounded-2xl overflow-hidden h-44 mb-5 img-wrap shadow-inner">
            <img src="${service.image}" alt="${service.name}" class="w-full h-full object-cover">
          </div>

          <p class="text-slate-600 text-sm mb-6 leading-relaxed">${service.description}</p>

          <!-- Packages Breakdown -->
          <div class="space-y-3 mb-6">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600">Popular Packages</h4>
            ${service.packages.map(pkg => `
              <div class="p-3.5 rounded-xl border ${pkg.popular ? 'border-orange-300 bg-orange-50/50' : 'border-slate-200 bg-slate-50'} hover:border-orange-400 transition-colors">
                <div class="flex items-center justify-between font-bold text-sm text-slate-900 mb-1">
                  <div class="flex items-center gap-2">
                    <span>${pkg.name}</span>
                    ${pkg.popular ? '<span class="text-[10px] bg-orange-600 text-white px-2 py-0.5 rounded-full font-bold uppercase">Popular</span>' : ''}
                  </div>
                  <span class="text-orange-600">${UI.formatMoney(pkg.price)}</span>
                </div>
                <div class="text-xs text-slate-500 mb-2">Duration: ${pkg.duration}</div>
                <ul class="text-xs text-slate-600 space-y-1">
                  ${pkg.features.slice(0, 3).map(f => `<li class="flex items-center gap-1.5"><span class="text-teal-500">✓</span> ${f}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-xs text-slate-600 font-medium">Starting from</span>
            <div class="text-lg font-bold text-slate-900">${UI.formatMoney(service.priceStarting)} <span class="text-xs font-normal text-slate-600">/${service.priceUnit}</span></div>
          </div>
          <button 
            type="button"
            onclick="UI.openBookingModal('${service.id}')"
            class="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5">
            <span>📅 Book Appointment</span>
          </button>
        </div>
      </div>
    `).join('');
  },

  // Render Adoptable Rescue Pets
  renderAdoptables() {
    const container = document.getElementById('adoptables-grid');
    if (!container) return;

    container.innerHTML = window.PET_DATA.adoptables.map(pet => `
      <div class="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
        <div class="img-wrap h-60 w-full relative">
          <img src="${pet.image}" alt="${pet.name}" class="w-full h-full object-cover">
          <div class="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-800 shadow-md">
            🐾 ${pet.species} • ${pet.age}
          </div>
        </div>

        <div class="p-6 flex flex-col flex-grow justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-2xl font-bold text-slate-900">${pet.name}</h3>
              <span class="text-xs text-slate-600 font-semibold">${pet.gender}</span>
            </div>
            <p class="text-xs text-orange-600 font-bold mb-3">${pet.breed}</p>
            
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${pet.tags.map(t => `<span class="bg-amber-50 text-amber-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-md">♥ ${t}</span>`).join('')}
            </div>

            <p class="text-slate-600 text-sm mb-4 leading-relaxed">${pet.story}</p>
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs font-medium text-slate-500">${pet.adoptionFee}</span>
            <button 
              type="button"
              onclick="UI.openAdoptionModal('${pet.id}')"
              class="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm transition-all active:scale-95">
              Meet ${pet.name} 💕
            </button>
          </div>
        </div>
      </div>
    `).join('');
  },

  // Render Reviews & Community Testimonials
  renderReviews() {
    const container = document.getElementById('reviews-grid');
    if (!container) return;

    container.innerHTML = window.PET_DATA.reviews.map(rev => `
      <div class="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-3">
              <img src="${rev.avatar}" alt="${rev.author}" class="w-12 h-12 rounded-full object-cover border-2 border-orange-200 shadow-sm">
              <div>
                <h4 class="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  ${rev.author}
                  ${rev.verified ? '<span class="text-teal-500 text-xs" title="Verified Customer">✓</span>' : ''}
                </h4>
                <span class="text-xs text-slate-600 font-medium">Pet Parent of <strong class="text-orange-600 font-semibold">${rev.pet}</strong></span>
              </div>
            </div>
            <img src="${rev.petAvatar}" alt="${rev.pet}" class="w-10 h-10 rounded-full object-cover border border-slate-200" title="${rev.pet}">
          </div>

          <div class="mb-3">
            ${UI.renderStars(rev.rating)}
          </div>

          <p class="text-slate-600 text-sm leading-relaxed italic">"${rev.content}"</p>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>Verified Visit</span>
          <span>${rev.date}</span>
        </div>
      </div>
    `).join('');
  },

  // Render Pet Wellness Blog Posts
  renderBlog() {
    const container = document.getElementById('blog-grid');
    if (!container) return;

    container.innerHTML = window.PET_DATA.blogPosts.map(post => `
      <div class="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group cursor-pointer" onclick="UI.openBlogModal('${post.id}')">
        <div class="img-wrap h-48 w-full">
          <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover">
        </div>
        <div class="p-6 flex flex-col flex-grow justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-slate-600 font-bold mb-2">
              <span class="text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full uppercase">${post.category}</span>
              <span>${post.readTime}</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base group-hover:text-orange-600 transition-colors leading-snug mb-2">
              ${post.title}
            </h3>
            <p class="text-slate-500 text-xs line-clamp-3 mb-4 leading-relaxed">
              ${post.snippet}
            </p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600">
            <span>Read Full Guide →</span>
            <span class="text-slate-600 font-normal">${post.date}</span>
          </div>
        </div>
      </div>
    `).join('');
  },

  // Update Cart Drawer UI & Counter Badges
  updateCartUI() {
    const badgeElements = document.querySelectorAll('.cart-count-badge');
    const count = window.petStore.getCartCount();
    
    badgeElements.forEach(badge => {
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    });

    const itemsContainer = document.getElementById('cart-drawer-items');
    const emptyState = document.getElementById('cart-drawer-empty');
    const footerContainer = document.getElementById('cart-drawer-footer');
    if (!itemsContainer) return;

    const cart = window.petStore.cart;
    const totals = window.petStore.getCartTotals();

    if (cart.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      if (itemsContainer) itemsContainer.innerHTML = '';
      if (footerContainer) footerContainer.classList.add('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    if (footerContainer) footerContainer.classList.remove('hidden');

    // Free Shipping Progress calculation
    const freeShippingProgress = document.getElementById('cart-free-shipping-progress');
    const freeShippingText = document.getElementById('cart-free-shipping-text');
    if (freeShippingProgress && freeShippingText) {
      freeShippingProgress.style.width = `${totals.freeShippingProgress}%`;
      if (totals.isFreeShip) {
        freeShippingText.innerHTML = `🎉 <strong>Congratulations!</strong> You unlocked FREE Shipping!`;
      } else {
        freeShippingText.innerHTML = `Add <strong>${UI.formatMoney(totals.amountToFreeShipping)}</strong> more to get <strong>FREE Shipping!</strong>`;
      }
    }

    // Render items
    itemsContainer.innerHTML = cart.map(item => `
      <div class="flex items-center gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0 bg-white border border-slate-200">
        <div class="flex-grow min-w-0">
          <h4 class="font-bold text-slate-900 text-xs truncate mb-1">${item.name}</h4>
          <div class="text-xs font-extrabold text-orange-600 mb-2">${UI.formatMoney(item.price)}</div>
          
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5">
              <button onclick="window.petStore.updateCartQuantity('${item.id}', ${item.quantity - 1})" class="qty-stepper-btn text-xs w-6 h-6">－</button>
              <span class="text-xs font-bold px-2 text-slate-800">${item.quantity}</span>
              <button onclick="window.petStore.updateCartQuantity('${item.id}', ${item.quantity + 1})" class="qty-stepper-btn text-xs w-6 h-6">＋</button>
            </div>
            <button onclick="window.petStore.removeFromCart('${item.id}')" class="text-xs text-slate-600 hover:text-rose-600 font-medium">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    // Update Totals
    const subtotalEl = document.getElementById('cart-subtotal-val');
    const discountRow = document.getElementById('cart-discount-row');
    const discountEl = document.getElementById('cart-discount-val');
    const shippingEl = document.getElementById('cart-shipping-val');
    const taxEl = document.getElementById('cart-tax-val');
    const totalEl = document.getElementById('cart-total-val');

    if (subtotalEl) subtotalEl.textContent = UI.formatMoney(totals.subtotal);
    
    if (discountRow && discountEl) {
      if (totals.discount > 0) {
        discountRow.classList.remove('hidden');
        discountEl.textContent = '-' + UI.formatMoney(totals.discount);
      } else {
        discountRow.classList.add('hidden');
      }
    }

    if (shippingEl) {
      shippingEl.textContent = totals.shipping === 0 ? 'FREE' : UI.formatMoney(totals.shipping);
    }
    if (taxEl) taxEl.textContent = UI.formatMoney(totals.tax);
    if (totalEl) totalEl.textContent = UI.formatMoney(totals.total);
  },

  // Update Wishlist Drawer UI & Counter Badges
  updateWishlistUI() {
    const badgeElements = document.querySelectorAll('.wishlist-count-badge');
    const count = window.petStore.getWishlistCount();

    badgeElements.forEach(badge => {
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    });

    const container = document.getElementById('wishlist-drawer-items');
    const emptyState = document.getElementById('wishlist-drawer-empty');
    if (!container) return;

    const wishlist = window.petStore.wishlist;

    if (wishlist.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      container.innerHTML = '';
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    container.innerHTML = wishlist.map(item => `
      <div class="flex items-center gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0 bg-white border border-slate-200">
        <div class="flex-grow min-w-0">
          <h4 class="font-bold text-slate-900 text-xs truncate mb-1">${item.name}</h4>
          <div class="text-xs font-bold text-slate-900 mb-2">${UI.formatMoney(item.price)}</div>
          
          <div class="flex items-center gap-2">
            <button 
              onclick="UI.moveWishlistToCart('${item.id}')"
              class="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold shadow-sm transition-all flex items-center gap-1">
              <span>Add to Cart</span>
            </button>
            <button 
              onclick="window.petStore.toggleWishlist('${item.id}')"
              class="text-xs text-slate-600 hover:text-rose-600">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  },

  // Cart & Wishlist Event Handlers
  handleAddToCart(productId, qty = 1) {
    const success = window.petStore.addToCart(productId, qty);
    if (success) {
      const product = window.PET_DATA.products.find(p => p.id === productId);
      UI.showToast(`Added <strong>${product ? product.name : 'Item'}</strong> to your cart!`, 'success', '🛍️');
    }
  },

  handleWishlistToggle(productId) {
    const isAdded = window.petStore.toggleWishlist(productId);
    const product = window.PET_DATA.products.find(p => p.id === productId);
    const name = product ? product.name : 'Item';
    
    if (isAdded) {
      UI.showToast(`Saved <strong>${name}</strong> to your Wishlist!`, 'info', '💖');
    } else {
      UI.showToast(`Removed <strong>${name}</strong> from Wishlist.`, 'info', '💔');
    }
    UI.renderProducts();
  },

  moveWishlistToCart(productId) {
    window.petStore.addToCart(productId, 1);
    window.petStore.toggleWishlist(productId);
    UI.showToast('Item moved to Cart!', 'success', '✨');
  },

  // Drawer Controls
  openDrawer(drawerId) {
    const drawer = document.getElementById(drawerId);
    if (drawer) {
      drawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  closeDrawer(drawerId) {
    const drawer = document.getElementById(drawerId);
    if (drawer) {
      drawer.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  // Modal Controls
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  // Open Product Quick View Modal
  openQuickView(productId) {
    const product = window.PET_DATA.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quick-view-modal');
    const content = document.getElementById('quick-view-content');
    if (!modal || !content) return;

    const isWishlisted = window.petStore.isInWishlist(product.id);
    const discountPercent = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    content.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
        <!-- Photo Side -->
        <div class="relative rounded-3xl overflow-hidden bg-slate-100 aspect-square flex items-center justify-center border border-slate-200">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
          ${product.badge ? `<span class="absolute top-4 left-4 badge-pill text-white shadow-md ${product.badgeColor || 'bg-orange-600'}">${product.badge}</span>` : ''}
        </div>

        <!-- Info Side -->
        <div class="flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-slate-600 font-bold uppercase tracking-wider mb-2">
              <span class="text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md font-semibold">${product.species.toUpperCase()}</span>
              <span>Category: ${product.category}</span>
            </div>

            <h2 class="text-2xl font-bold text-slate-900 mb-2 leading-tight">${product.name}</h2>

            <div class="mb-4">
              ${UI.renderStars(product.rating)}
              <span class="text-xs text-slate-600 font-medium ml-2">Based on ${product.reviewsCount} verified reviews</span>
            </div>

            <div class="flex items-baseline gap-3 mb-4">
              <span class="text-3xl font-black text-slate-900">${UI.formatMoney(product.price)}</span>
              ${product.originalPrice ? `<span class="text-sm text-slate-600 line-through">${UI.formatMoney(product.originalPrice)}</span>` : ''}
              ${discountPercent > 0 ? `<span class="text-xs bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full">Save ${discountPercent}%</span>` : ''}
            </div>

            <p class="text-slate-600 text-sm mb-6 leading-relaxed">${product.description}</p>

            <!-- Specifications Box -->
            <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6 text-xs space-y-1.5">
              <div class="font-bold text-slate-800 uppercase tracking-wider mb-2">Product Specifications</div>
              ${Object.entries(product.specifications || {}).map(([k, v]) => `
                <div class="flex justify-between py-1 border-b border-slate-200/60 last:border-0">
                  <span class="text-slate-600 font-semibold capitalize">${k.replace(/([A-Z])/g, ' $1')}:</span>
                  <span class="text-slate-800 font-bold text-right">${v}</span>
                </div>
              `).join('')}
            </div>

            ${product.ingredients ? `
              <div class="mb-6 text-xs text-slate-600">
                <strong class="text-slate-800 block mb-1">Key Ingredients & Materials:</strong>
                <span>${product.ingredients}</span>
              </div>
            ` : ''}
          </div>

          <!-- Actions -->
          <div class="pt-4 border-t border-slate-200 flex items-center gap-3">
            <button 
              onclick="UI.handleAddToCart('${product.id}', 1); UI.closeModal('quick-view-modal');"
              class="flex-grow py-3.5 px-6 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm uppercase tracking-wider rounded-2xl shadow-cute hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>Add To Cart • ${UI.formatMoney(product.price)}</span>
            </button>
            <button 
              onclick="UI.handleWishlistToggle('${product.id}')"
              class="w-12 h-12 rounded-2xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 flex items-center justify-center text-slate-600 hover:text-rose-500 transition-all flex-shrink-0">
              <svg class="w-6 h-6 ${isWishlisted ? 'fill-rose-500 stroke-rose-500' : 'fill-none stroke-current'}" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;

    UI.openModal('quick-view-modal');
  },

  // Open Service Booking Modal
  openBookingModal(serviceId = null) {
    const modal = document.getElementById('booking-modal');
    const form = document.getElementById('booking-form');
    if (!modal || !form) return;

    // Prepopulate service selector if provided
    const serviceSelect = document.getElementById('booking-service-select');
    if (serviceSelect && serviceId) {
      serviceSelect.value = serviceId;
    }

    // Set default date to tomorrow
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.min = new Date().toISOString().split('T')[0];
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }

    UI.openModal('booking-modal');
  },

  // Open Adoption Inquiry Modal
  openAdoptionModal(adoptId) {
    const pet = window.PET_DATA.adoptables.find(a => a.id === adoptId);
    if (!pet) return;

    const modal = document.getElementById('adoption-modal');
    const content = document.getElementById('adoption-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="p-6 md:p-8">
        <div class="flex items-center gap-4 mb-6">
          <img src="${pet.image}" alt="${pet.name}" class="w-20 h-20 rounded-2xl object-cover border-2 border-orange-300">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md">Adoption Inquiry</span>
            <h3 class="text-2xl font-bold text-slate-900 mt-1">Meet & Adopt ${pet.name}</h3>
            <p class="text-xs text-slate-500">${pet.breed} • ${pet.age} • ${pet.gender}</p>
          </div>
        </div>

        <form id="adoption-inquiry-form" onsubmit="UI.handleAdoptionSubmit(event, '${pet.id}', '${pet.name}')" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Your Full Name</label>
              <input type="text" required placeholder="e.g. Jane Doe" class="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address</label>
              <input type="email" required placeholder="jane@example.com" class="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none">
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Phone Number</label>
              <input type="tel" required placeholder="(555) 000-0000" class="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Living Environment</label>
              <select class="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none">
                <option>Own Home with Fenced Yard</option>
                <option>Own Home (No Yard)</option>
                <option>Rented Apartment (Pet Friendly)</option>
                <option>Farm / Acreage</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Tell us why ${pet.name} is a great match for your family</label>
            <textarea rows="3" required placeholder="Share a little bit about your daily schedule, other pets in home, and previous experience..." class="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"></textarea>
          </div>

          <button type="submit" class="w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm uppercase tracking-wider rounded-2xl shadow-cute transition-all active:scale-95">
            Submit Adoption Request 💕
          </button>
        </form>
      </div>
    `;

    UI.openModal('adoption-modal');
  },

  handleAdoptionSubmit(e, petId, petName) {
    e.preventDefault();
    UI.closeModal('adoption-modal');
    UI.showToast(`Adoption inquiry for <strong>${petName}</strong> submitted! Our adoption coordinator will call you within 24 hours.`, 'success', '🐾');
  },

  // Open Blog Reader Modal
  openBlogModal(postId) {
    const post = window.PET_DATA.blogPosts.find(p => p.id === postId);
    if (!post) return;

    const modal = document.getElementById('blog-modal');
    const content = document.getElementById('blog-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="p-6 md:p-8">
        <div class="aspect-video w-full rounded-3xl overflow-hidden mb-6 shadow-md">
          <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover">
        </div>
        <div class="flex items-center gap-3 text-xs font-bold text-teal-600 mb-3">
          <span class="bg-teal-50 px-3 py-1 rounded-full uppercase">${post.category}</span>
          <span class="text-slate-600 font-medium">• ${post.date} • ${post.readTime}</span>
        </div>
        <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 leading-tight">${post.title}</h1>
        <div class="prose prose-slate max-w-none text-slate-700 space-y-4 text-sm leading-relaxed border-t border-slate-200 pt-6">
          ${post.content}
        </div>
        <div class="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
          <span class="text-xs text-slate-600">Written by Whiskers & Wags Veterinary Editorial Board</span>
          <button onclick="UI.closeModal('blog-modal')" class="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">Close Guide</button>
        </div>
      </div>
    `;

    UI.openModal('blog-modal');
  },

  // Pet Care Quiz Engine
  quizCurrentStep: 0,
  startQuiz() {
    this.quizCurrentStep = 0;
    this.renderQuizStep();
    UI.openModal('quiz-modal');
  },

  renderQuizStep() {
    const container = document.getElementById('quiz-modal-content');
    if (!container) return;

    const steps = window.PET_DATA.quiz.steps;
    const isFinished = this.quizCurrentStep >= steps.length;

    if (isFinished) {
      // Render Recommendations
      const recommendations = window.petStore.getQuizRecommendations();
      container.innerHTML = `
        <div class="p-6 md:p-8 text-center quiz-step-container">
          <div class="w-16 h-16 mx-auto mb-4 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-3xl">✨</div>
          <span class="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Custom Matched Care Plan</span>
          <h2 class="text-2xl font-black text-slate-900 mt-2 mb-2">Here is Your Pet's Recommended Bundle!</h2>
          <p class="text-sm text-slate-500 max-w-md mx-auto mb-6">${recommendations.summaryText}</p>

          <!-- Recommended Bundle Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left">
            ${recommendations.bundle.map(p => `
              <div class="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
                <div>
                  <img src="${p.image}" alt="${p.name}" class="w-full h-28 object-cover rounded-xl mb-2 bg-white">
                  <h4 class="text-xs font-bold text-slate-900 line-clamp-2">${p.name}</h4>
                </div>
                <div class="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between">
                  <span class="text-xs font-extrabold text-orange-600">${UI.formatMoney(p.price)}</span>
                  <span class="text-[10px] text-teal-600 font-bold bg-teal-50 px-1.5 py-0.5 rounded">Tailored Fit</span>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Recommended Service Recommendation -->
          ${recommendations.service ? `
            <div class="p-4 bg-orange-50 border border-orange-200 rounded-2xl text-left mb-6 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span class="text-3xl">${recommendations.service.icon}</span>
                <div>
                  <span class="text-[11px] font-bold uppercase text-orange-700">Recommended Spa/Care Service</span>
                  <h4 class="text-sm font-bold text-slate-900">${recommendations.service.name}</h4>
                </div>
              </div>
              <button onclick="UI.closeModal('quiz-modal'); UI.openBookingModal('${recommendations.service.id}')" class="px-3.5 py-2 bg-teal-700 text-white rounded-xl text-xs font-bold">
                Book Now
              </button>
            </div>
          ` : ''}

          <!-- Bundle Action -->
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onclick="UI.addQuizBundleToCart()"
              class="py-3.5 px-6 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm uppercase tracking-wider rounded-2xl shadow-cute transition-all active:scale-95">
              🛒 Add Full 3-Item Bundle To Cart (Save 20%)
            </button>
            <button 
              onclick="UI.closeModal('quiz-modal')"
              class="py-3.5 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-2xl transition-all">
              Explore Store
            </button>
          </div>
        </div>
      `;
      return;
    }

    const step = steps[this.quizCurrentStep];
    const currentVal = window.petStore.quizAnswers[step.id];

    container.innerHTML = `
      <div class="p-6 md:p-8 quiz-step-container">
        <!-- Progress Bar -->
        <div class="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
          <span>STEP ${this.quizCurrentStep + 1} OF ${steps.length}</span>
          <span>${Math.round(((this.quizCurrentStep + 1) / steps.length) * 100)}% Completed</span>
        </div>
        <div class="w-full bg-slate-100 rounded-full h-2 mb-6">
          <div class="bg-orange-500 h-2 rounded-full transition-all duration-300" style="width: ${((this.quizCurrentStep + 1) / steps.length) * 100}%"></div>
        </div>

        <h3 class="text-xl md:text-2xl font-bold text-slate-900 mb-6 leading-snug">${step.question}</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          ${step.options.map(opt => `
            <div 
              onclick="UI.selectQuizOption('${step.id}', '${opt.value}')"
              class="radio-card p-4 rounded-2xl flex items-center gap-3.5 ${currentVal === opt.value ? 'selected' : ''}">
              <span class="text-2xl">${opt.icon}</span>
              <span class="text-sm font-bold text-slate-800">${opt.label}</span>
            </div>
          `).join('')}
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-slate-200">
          <button 
            type="button"
            onclick="UI.prevQuizStep()" 
            class="text-xs font-bold text-slate-500 hover:text-slate-800 ${this.quizCurrentStep === 0 ? 'invisible' : ''}">
            ← Back
          </button>
          <span class="text-xs text-slate-400">Select an option to advance</span>
        </div>
      </div>
    `;
  },

  selectQuizOption(stepId, value) {
    window.petStore.setQuizAnswer(stepId, value);
    this.quizCurrentStep++;
    this.renderQuizStep();
  },

  prevQuizStep() {
    if (this.quizCurrentStep > 0) {
      this.quizCurrentStep--;
      this.renderQuizStep();
    }
  },

  addQuizBundleToCart() {
    const { bundle } = window.petStore.getQuizRecommendations();
    bundle.forEach(item => {
      window.petStore.addToCart(item.id, 1);
    });
    UI.closeModal('quiz-modal');
    UI.showToast(`🎉 Added all 3 personalized bundle items to your cart!`, 'success', '🎁');
    UI.openDrawer('cart-drawer');
  },

  // Open Simulated Checkout Modal
  openCheckoutModal() {
    const totals = window.petStore.getCartTotals();
    if (totals.subtotal <= 0) {
      UI.showToast('Your cart is empty!', 'warning', '🛒');
      return;
    }

    const modal = document.getElementById('checkout-modal');
    const content = document.getElementById('checkout-modal-content');
    if (!modal || !content) return;

    UI.closeDrawer('cart-drawer');

    content.innerHTML = `
      <div class="p-6 md:p-8 max-w-2xl mx-auto">
        <div class="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <div class="flex items-center gap-3">
            <span class="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl">🔒</span>
            <div>
              <h2 class="text-xl font-bold text-slate-900">Secure Express Checkout</h2>
              <span class="text-xs text-slate-500">256-Bit SSL Encrypted Pet Store Checkout</span>
            </div>
          </div>
          <button onclick="UI.closeModal('checkout-modal')" class="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        <form id="checkout-form" onsubmit="UI.handleCheckoutSubmit(event)" class="space-y-6">
          <!-- Step 1: Shipping Info -->
          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-orange-600 text-white text-xs flex items-center justify-center">1</span>
              Pet Parent & Delivery Address
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input type="text" required placeholder="First & Last Name" class="px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none">
              <input type="email" required placeholder="Email Address for Tracking" class="px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none">
              <input type="text" required placeholder="Street Address" class="col-span-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none">
              <input type="text" required placeholder="City" class="px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none">
              <div class="grid grid-cols-2 gap-2">
                <input type="text" required placeholder="State / Prov" class="px-3 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none">
                <input type="text" required placeholder="ZIP Code" class="px-3 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none">
              </div>
            </div>
          </div>

          <!-- Step 2: Delivery Speed -->
          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-orange-600 text-white text-xs flex items-center justify-center">2</span>
              Delivery Option
            </h3>
            <div class="space-y-2">
              <label class="flex items-center justify-between p-3 rounded-xl border border-orange-400 bg-orange-50/50 cursor-pointer">
                <div class="flex items-center gap-3">
                  <input type="radio" name="delivery_method" checked class="text-orange-600 focus:ring-orange-500">
                  <div>
                    <div class="text-xs font-bold text-slate-900">Standard Paws Delivery (2-3 Business Days)</div>
                    <div class="text-[11px] text-slate-500">Free packaging & carbon neutral transport</div>
                  </div>
                </div>
                <span class="text-xs font-bold text-slate-900">${totals.isFreeShip ? 'FREE' : '$5.99'}</span>
              </label>
              <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                <div class="flex items-center gap-3">
                  <input type="radio" name="delivery_method" class="text-orange-600 focus:ring-orange-500">
                  <div>
                    <div class="text-xs font-bold text-slate-900">Same-Day Priority Pet Courier</div>
                    <div class="text-[11px] text-slate-500">Direct from local Whiskers & Wags store</div>
                  </div>
                </div>
                <span class="text-xs font-bold text-slate-900">$9.99</span>
              </label>
            </div>
          </div>

          <!-- Step 3: Payment Method -->
          <div>
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-orange-600 text-white text-xs flex items-center justify-center">3</span>
              Payment Details (Simulated Safe Demo)
            </h3>
            <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div class="relative">
                <input type="text" required placeholder="Card Number (e.g. 4242 4242 4242 4242)" value="4242 4242 4242 4242" class="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                <span class="absolute right-3 top-3 text-xs">💳</span>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <input type="text" required placeholder="MM/YY" value="12/28" class="px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                <input type="text" required placeholder="CVC (e.g. 123)" value="888" class="px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none bg-white">
              </div>
            </div>
          </div>

          <!-- Summary & Pay Button -->
          <div class="p-4 bg-amber-50 rounded-2xl border border-amber-200">
            <div class="flex justify-between text-xs text-slate-700 mb-1">
              <span>Subtotal:</span>
              <span>${UI.formatMoney(totals.subtotal)}</span>
            </div>
            ${totals.discount > 0 ? `
              <div class="flex justify-between text-xs text-emerald-700 font-bold mb-1">
                <span>Discount:</span>
                <span>-${UI.formatMoney(totals.discount)}</span>
              </div>
            ` : ''}
            <div class="flex justify-between text-xs text-slate-700 mb-1">
              <span>Shipping:</span>
              <span>${totals.shipping === 0 ? 'FREE' : UI.formatMoney(totals.shipping)}</span>
            </div>
            <div class="flex justify-between text-xs text-slate-700 mb-2">
              <span>Estimated Tax:</span>
              <span>${UI.formatMoney(totals.tax)}</span>
            </div>
            <div class="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-amber-200">
              <span>Grand Total:</span>
              <span class="text-orange-600">${UI.formatMoney(totals.total)}</span>
            </div>
          </div>

          <button type="submit" id="pay-submit-btn" class="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm uppercase tracking-wider rounded-2xl shadow-cute transition-all active:scale-95 flex items-center justify-center gap-2">
            <span>Place Order • ${UI.formatMoney(totals.total)}</span>
          </button>
        </form>
      </div>
    `;

    UI.openModal('checkout-modal');
  },

  handleCheckoutSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('pay-submit-btn');
    if (btn) {
      btn.innerHTML = `<span>Processing Order... 🐾</span>`;
      btn.disabled = true;
    }

    setTimeout(() => {
      const orderId = 'WW-ORD-' + Math.floor(100000 + Math.random() * 900000);
      const totals = window.petStore.getCartTotals();
      const content = document.getElementById('checkout-modal-content');
      
      // Clear Cart
      window.petStore.clearCart();

      if (content) {
        content.innerHTML = `
          <div class="p-8 text-center">
            <div class="w-20 h-20 mx-auto mb-4 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-4xl animate-bounce">✓</div>
            <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Payment Confirmed</span>
            <h2 class="text-2xl font-black text-slate-900 mt-2 mb-1">Thank You For Your Order!</h2>
            <p class="text-sm text-slate-500 mb-4">Your order reference: <strong class="text-slate-800">${orderId}</strong></p>
            
            <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left text-xs space-y-2 mb-6 max-w-md mx-auto">
              <div class="flex justify-between text-slate-600"><span>Status:</span> <span class="font-bold text-emerald-600">Preparing for Shipment 📦</span></div>
              <div class="flex justify-between text-slate-600"><span>Delivery Method:</span> <span class="font-semibold text-slate-800">Paws Express (2-3 Days)</span></div>
              <div class="flex justify-between text-slate-600"><span>Paid Amount:</span> <span class="font-bold text-slate-900">${UI.formatMoney(totals.total)}</span></div>
              <div class="flex justify-between text-slate-600"><span>Pet Parent Points Earned:</span> <span class="font-bold text-orange-600">+${Math.round(totals.total * 10)} Paw Points 🐾</span></div>
            </div>

            <p class="text-xs text-slate-500 mb-6">A confirmation receipt has been sent to your email. You can track your package anytime!</p>

            <button onclick="UI.closeModal('checkout-modal')" class="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-cute transition-all">
              Continue Pet Shopping
            </button>
          </div>
        `;
      }

      UI.showToast(`Order <strong>${orderId}</strong> placed successfully!`, 'success', '🎉');
    }, 1200);
  }
};

// Expose UI globally
window.UI = UI;
