/**
 * Whiskers & Wags - Main Application Orchestrator
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('🐾 Whiskers & Wags App Initializing...');

  // Initialize UI Views
  UI.renderSpeciesTabs();
  UI.renderCategoryPills();
  UI.renderProducts();
  UI.renderServices();
  UI.renderAdoptables();
  UI.renderReviews();
  UI.renderBlog();
  UI.updateCartUI();
  UI.updateWishlistUI();

  // Subscribe UI updates to state changes
  window.petStore.subscribe((changeType, payload) => {
    switch (changeType) {
      case 'cart_updated':
      case 'coupon_applied':
        UI.updateCartUI();
        break;
      case 'wishlist_updated':
        UI.updateWishlistUI();
        break;
      case 'filters_changed':
        UI.renderProducts();
        UI.renderSpeciesTabs();
        UI.renderCategoryPills();
        break;
    }
  });

  // --- Attach Event Listeners ---

  // Species Tab Filter Delegation
  const speciesTabs = document.getElementById('species-filter-tabs');
  if (speciesTabs) {
    speciesTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-species]');
      if (btn) {
        const species = btn.getAttribute('data-species');
        window.petStore.setSpeciesFilter(species);
      }
    });
  }

  // Category Pill Filter Delegation
  const categoryPills = document.getElementById('category-filter-pills');
  if (categoryPills) {
    categoryPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (btn) {
        const cat = btn.getAttribute('data-category');
        window.petStore.setCategoryFilter(cat);
      }
    });
  }

  // Hero Quick Pet Selector buttons
  document.querySelectorAll('[data-hero-species]').forEach(btn => {
    btn.addEventListener('click', () => {
      const species = btn.getAttribute('data-hero-species');
      window.petStore.setSpeciesFilter(species);
      const shopSection = document.getElementById('shop-section');
      if (shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
      }
      UI.showToast(`Showing pet products for <strong>${species.toUpperCase()}</strong>`, 'info', '🐾');
    });
  });

  // Global Search Input with instant filtering
  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      window.petStore.setSearchQuery(e.target.value);
    });
  }

  // Mobile Search Input
  const mobileSearchInput = document.getElementById('mobile-search-input');
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', (e) => {
      window.petStore.setSearchQuery(e.target.value);
    });
  }

  // Sort By Select
  const sortSelect = document.getElementById('sort-products-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      window.petStore.setSortBy(e.target.value);
    });
  }

  // Price Range Slider
  const priceSlider = document.getElementById('price-range-slider');
  const priceValueDisplay = document.getElementById('price-range-value');
  if (priceSlider) {
    priceSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      if (priceValueDisplay) priceValueDisplay.textContent = `$${val}`;
      window.petStore.setPriceMax(val);
    });
  }

  // Coupon Code Form Submission
  const couponForm = document.getElementById('cart-coupon-form');
  if (couponForm) {
    couponForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('cart-coupon-input');
      if (input) {
        const res = window.petStore.applyCoupon(input.value);
        if (res.success) {
          UI.showToast(res.message, 'success', '🎟️');
          input.value = '';
        } else {
          UI.showToast(res.message, 'warning', '⚠️');
        }
      }
    });
  }

  // Booking Form Submission
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const serviceId = document.getElementById('booking-service-select').value;
      const petName = document.getElementById('booking-pet-name').value;
      const petType = document.getElementById('booking-pet-type').value;
      const date = document.getElementById('booking-date').value;
      const time = document.getElementById('booking-time').value;
      const ownerName = document.getElementById('booking-owner-name').value;
      const phone = document.getElementById('booking-phone').value;
      const notes = document.getElementById('booking-notes').value;

      const service = window.PET_DATA.services.find(s => s.id === serviceId) || window.PET_DATA.services[0];

      const booking = window.petStore.createBooking({
        serviceId,
        serviceName: service.name,
        petName,
        petType,
        date,
        time,
        ownerName,
        phone,
        notes
      });

      UI.closeModal('booking-modal');

      // Show booking success modal / toast
      UI.showToast(`🎉 Appointment booked for <strong>${petName}</strong> on <strong>${date} at ${time}</strong>! Ref: ${booking.id}`, 'success', '📅');
      bookingForm.reset();
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      UI.showToast('Thank you for reaching out! Our pet care concierge will reply within 2 hours.', 'success', '💌');
    });
  }

  // Newsletter Form Submission
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.reset();
      UI.showToast('Welcome to the Whiskers & Wags Pet Club! Use promo code <strong>PAWSOME15</strong> for 15% off!', 'success', '🎁');
    });
  });

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.active').forEach(m => m.classList.remove('active'));
      document.querySelectorAll('.drawer-backdrop.active').forEach(d => d.classList.remove('active'));
      document.body.style.overflow = '';
    }
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      UI.openDrawer('mobile-nav-drawer');
    });
  }

  console.log('✅ Whiskers & Wags Ready!');
});
