/**
 * Whiskers & Wags - State Manager
 * Handles Cart, Wishlist, Filter States, Bookings, and LocalStorage synchronization.
 */

class PetStoreState {
  constructor() {
    this.STORAGE_KEYS = {
      CART: 'ww_cart_v1',
      WISHLIST: 'ww_wishlist_v1',
      BOOKINGS: 'ww_bookings_v1',
      COUPON: 'ww_coupon_v1'
    };

    // Coupons available
    this.COUPONS = {
      'PAWSOME15': { discountPercent: 15, label: '15% Off Everything' },
      'PUPPYLOVE': { discountPercent: 20, label: '20% Off Treats & Toys' },
      'FREESHIP': { freeShipping: true, label: 'Free Express Shipping' }
    };

    this.cart = this.loadFromStorage(this.STORAGE_KEYS.CART, []);
    this.wishlist = this.loadFromStorage(this.STORAGE_KEYS.WISHLIST, []);
    this.bookings = this.loadFromStorage(this.STORAGE_KEYS.BOOKINGS, []);
    this.appliedCoupon = this.loadFromStorage(this.STORAGE_KEYS.COUPON, null);

    this.filters = {
      species: 'all',
      category: 'all',
      searchQuery: '',
      priceMax: 200,
      sortBy: 'popular' // 'popular', 'price-asc', 'price-desc', 'rating'
    };

    this.quizAnswers = {
      petType: null,
      lifeStage: null,
      primaryGoal: null
    };

    this.listeners = [];
  }

  // --- Storage Helpers ---
  loadFromStorage(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn('LocalStorage error:', e);
      return fallback;
    }
  }

  saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  // --- Event Subscriptions ---
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify(changeType, payload) {
    this.listeners.forEach(fn => fn(changeType, payload, this));
  }

  // --- Cart Management ---
  addToCart(productId, quantity = 1, options = {}) {
    const product = window.PET_DATA.products.find(p => p.id === productId);
    if (!product) return false;

    const existingIndex = this.cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        species: product.species,
        quantity: quantity,
        options: options
      });
    }

    this.saveToStorage(this.STORAGE_KEYS.CART, this.cart);
    this.notify('cart_updated', { cart: this.cart, addedProduct: product });
    return true;
  }

  updateCartQuantity(productId, newQty) {
    if (newQty <= 0) {
      return this.removeFromCart(productId);
    }
    const item = this.cart.find(i => i.id === productId);
    if (item) {
      item.quantity = newQty;
      this.saveToStorage(this.STORAGE_KEYS.CART, this.cart);
      this.notify('cart_updated', { cart: this.cart });
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveToStorage(this.STORAGE_KEYS.CART, this.cart);
    this.notify('cart_updated', { cart: this.cart });
  }

  clearCart() {
    this.cart = [];
    this.saveToStorage(this.STORAGE_KEYS.CART, this.cart);
    this.notify('cart_updated', { cart: this.cart });
  }

  getCartCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  getCartTotals() {
    const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const freeShippingThreshold = 49.00;
    
    let discount = 0;
    if (this.appliedCoupon && this.COUPONS[this.appliedCoupon]) {
      const coupon = this.COUPONS[this.appliedCoupon];
      if (coupon.discountPercent) {
        discount = subtotal * (coupon.discountPercent / 100);
      }
    }

    const isFreeShip = subtotal >= freeShippingThreshold || (this.appliedCoupon && this.COUPONS[this.appliedCoupon]?.freeShipping);
    const shipping = subtotal > 0 ? (isFreeShip ? 0 : 5.99) : 0;
    const tax = (subtotal - discount) > 0 ? (subtotal - discount) * 0.08 : 0; // 8% estimated tax
    const total = Math.max(0, subtotal - discount + shipping + tax);
    const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
    const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

    return {
      subtotal,
      discount,
      shipping,
      isFreeShip,
      tax,
      total,
      amountToFreeShipping,
      freeShippingProgress,
      freeShippingThreshold
    };
  }

  applyCoupon(code) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (this.COUPONS[cleanCode]) {
      this.appliedCoupon = cleanCode;
      this.saveToStorage(this.STORAGE_KEYS.COUPON, cleanCode);
      this.notify('coupon_applied', { coupon: this.COUPONS[cleanCode], code: cleanCode });
      return { success: true, message: `Coupon "${cleanCode}" applied: ${this.COUPONS[cleanCode].label}` };
    }
    return { success: false, message: 'Invalid coupon code. Try "PAWSOME15" for 15% off!' };
  }

  removeCoupon() {
    this.appliedCoupon = null;
    this.saveToStorage(this.STORAGE_KEYS.COUPON, null);
    this.notify('cart_updated', { cart: this.cart });
  }

  // --- Wishlist Management ---
  toggleWishlist(productId) {
    const product = window.PET_DATA.products.find(p => p.id === productId);
    if (!product) return false;

    const exists = this.wishlist.some(item => item.id === productId);
    if (exists) {
      this.wishlist = this.wishlist.filter(item => item.id !== productId);
    } else {
      this.wishlist.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        species: product.species
      });
    }

    this.saveToStorage(this.STORAGE_KEYS.WISHLIST, this.wishlist);
    this.notify('wishlist_updated', { wishlist: this.wishlist, productId, isAdded: !exists });
    return !exists;
  }

  isInWishlist(productId) {
    return this.wishlist.some(item => item.id === productId);
  }

  getWishlistCount() {
    return this.wishlist.length;
  }

  // --- Filter State ---
  setSpeciesFilter(speciesId) {
    this.filters.species = speciesId;
    this.notify('filters_changed', { filters: this.filters });
  }

  setCategoryFilter(categoryId) {
    this.filters.category = categoryId;
    this.notify('filters_changed', { filters: this.filters });
  }

  setSearchQuery(query) {
    this.filters.searchQuery = query.trim().toLowerCase();
    this.notify('filters_changed', { filters: this.filters });
  }

  setSortBy(sortBy) {
    this.filters.sortBy = sortBy;
    this.notify('filters_changed', { filters: this.filters });
  }

  setPriceMax(price) {
    this.filters.priceMax = Number(price);
    this.notify('filters_changed', { filters: this.filters });
  }

  getFilteredProducts() {
    let list = [...window.PET_DATA.products];

    // Filter by Species
    if (this.filters.species && this.filters.species !== 'all') {
      list = list.filter(p => p.species === this.filters.species);
    }

    // Filter by Category
    if (this.filters.category && this.filters.category !== 'all') {
      list = list.filter(p => p.category === this.filters.category);
    }

    // Filter by Price
    if (this.filters.priceMax) {
      list = list.filter(p => p.price <= this.filters.priceMax);
    }

    // Filter by Search Query
    if (this.filters.searchQuery) {
      const q = this.filters.searchQuery;
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.species.toLowerCase().includes(q) ||
        (p.badge && p.badge.toLowerCase().includes(q))
      );
    }

    // Sorting
    switch (this.filters.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
      default:
        list.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));
        break;
    }

    return list;
  }

  // --- Booking Management ---
  createBooking(bookingData) {
    const booking = {
      id: 'BK-' + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      ...bookingData,
      status: 'Confirmed'
    };

    this.bookings.push(booking);
    this.saveToStorage(this.STORAGE_KEYS.BOOKINGS, this.bookings);
    this.notify('booking_created', { booking });
    return booking;
  }

  // --- Quiz Recommendation Matcher ---
  setQuizAnswer(stepId, value) {
    this.quizAnswers[stepId] = value;
  }

  getQuizRecommendations() {
    const { petType, lifeStage, primaryGoal } = this.quizAnswers;
    const allProducts = window.PET_DATA.products;
    const allServices = window.PET_DATA.services;

    // Filter species-related products
    let matchingProds = allProducts.filter(p => p.species === (petType || 'dog'));
    if (matchingProds.length === 0) matchingProds = allProducts;

    // Select recommended nutrition, toy/gear, and health
    let foodItem = matchingProds.find(p => p.category === 'food' || p.category === 'treats') || allProducts[0];
    let toyOrBed = matchingProds.find(p => p.category === 'toys' || p.category === 'beds') || allProducts[2];
    let healthOrAccessory = matchingProds.find(p => p.category === 'health' || p.category === 'collars' || p.category === 'accessories') || allProducts[7];

    // Select recommended service based on goal
    let service = allServices[0]; // Grooming default
    if (primaryGoal === 'nutrition' || lifeStage === 'young') {
      service = allServices.find(s => s.id === 'srv-vet') || allServices[1];
    } else if (primaryGoal === 'energy') {
      service = allServices.find(s => s.id === 'srv-daycare' || s.id === 'srv-training') || allServices[2];
    } else if (petType === 'aquatic') {
      service = allServices.find(s => s.id === 'srv-aquatic') || allServices[4];
    }

    return {
      bundle: [foodItem, toyOrBed, healthOrAccessory].filter(Boolean),
      service: service,
      bundleDiscount: 20, // 20% bundle savings
      summaryText: `Custom tailored for your ${petType ? petType.toUpperCase() : 'Pet'} focusing on ${primaryGoal || 'Overall Wellness'}!`
    };
  }
}

// Instantiate and expose globally
window.petStore = new PetStoreState();
