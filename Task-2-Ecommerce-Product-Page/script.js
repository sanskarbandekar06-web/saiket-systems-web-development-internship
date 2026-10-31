/**
 * EMBER / STREET — Premium Orange Fashion E-Commerce Logic
 * Saiket Systems Web Development Internship — Task 2
 * Candidate: Sanskar Ravindra Bandekar (Ref: SKS/A2/C168188)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. PRODUCT DATA DICTIONARY (FOR QUICK VIEW & CATALOG)
     ========================================================================== */
  const PRODUCT_DATA = {
    'puffer-orange': {
      id: 'puffer-orange',
      title: 'Studio Puffer Jacket',
      eyebrow: 'SIGNATURE OUTERWEAR',
      price: 4999,
      originalPrice: 6999,
      discount: '29% OFF',
      color: 'Vibrant Orange',
      image: 'images/jacket-orange-main.png',
      desc: 'Architectural boxy cut constructed with 700 fill-power duck down and water-repellent ripstop nylon. Finished with a high protective stand collar and concealed fleece-lined pockets.',
      sizes: ['S', 'M', 'L', 'XL'],
      specs: '700 Fill Down • 40D Ripstop • Dual-Way Waterproof Zip'
    },
    'hoodie-black': {
      id: 'hoodie-black',
      title: 'Urban Oversized Hoodie',
      eyebrow: 'HEAVYWEIGHT FLEECE',
      price: 2899,
      originalPrice: 3999,
      discount: '28% OFF',
      color: 'Charcoal Black',
      image: 'images/hoodie-oversized.jpg',
      desc: 'Crafted from 500 GSM loopback French terry cotton with dropped shoulder seams and a double-layered structured hood for elevated street proportions.',
      sizes: ['S', 'M', 'L', 'XL'],
      specs: '100% Organic Cotton • 500 GSM • Preshrunk'
    },
    'parka-burnt': {
      id: 'parka-burnt',
      title: 'Essential Winter Jacket',
      eyebrow: 'STORMPROOF PARKA',
      price: 5499,
      originalPrice: 7499,
      discount: '27% OFF',
      color: 'Burnt Orange',
      image: 'images/winter-parka-burnt.jpg',
      desc: 'Technical three-layer weatherproof parka featuring fully taped seams, magnetic storm flap closure, and modular internal carry straps.',
      sizes: ['S', 'M', 'L', 'XL'],
      specs: '10,000mm Waterproof • 3-Layer Membrane • Ergonomic Hood'
    },
    'beanie-orange': {
      id: 'beanie-orange',
      title: 'Ribbed Street Beanie',
      eyebrow: 'HEADWEAR ESSENTIAL',
      price: 999,
      originalPrice: 1499,
      discount: '33% OFF',
      color: 'Burnt Orange',
      image: 'images/beanie-ribbed.jpg',
      desc: 'Spun from 100% extrafine merino wool in a dense 7-gauge fisherman rib knit for itch-free warmth and a snug contemporary profile.',
      sizes: ['ONE SIZE'],
      specs: '100% Extrafine Merino • 7-Gauge Rib • Folded Cuff'
    },
    'cargo-black': {
      id: 'cargo-black',
      title: 'Insulated Cargo Pants',
      eyebrow: 'TECHWEAR BOTTOMS',
      price: 3299,
      originalPrice: 4499,
      discount: '27% OFF',
      color: 'Charcoal Black',
      image: 'images/cargo-pants-black.jpg',
      desc: 'Engineered with ripstop stretch twill, thermal fleece lining, articulated knee darts, and waterproof bellow pockets with anodized zipper pulls.',
      sizes: ['S', 'M', 'L', 'XL'],
      specs: 'Water-Resistant Twill • 6 Tactical Pockets • Cinch Ankles'
    },
    'fleece-cream': {
      id: 'fleece-cream',
      title: 'Heavyweight Thermal Fleece',
      eyebrow: 'MID-LAYER KNITWEAR',
      price: 2499,
      originalPrice: 3499,
      discount: '29% OFF',
      color: 'Bone Cream',
      image: 'images/thermal-fleece-cream.jpg',
      desc: 'High-pile 380 GSM polar-sherpa fleece pullover featuring nylon chest contrast overlay, zippered stash pocket, and elasticized binding.',
      sizes: ['S', 'M', 'L', 'XL'],
      specs: '380 GSM Polar Sherpa • Ripstop Chest Pocket • YKK Zippers'
    }
  };

  /* ==========================================================================
     2. GLOBAL STATE (CART & WISHLIST)
     ========================================================================== */
  let cart = [
    {
      id: 'puffer-orange-M',
      productId: 'puffer-orange',
      title: 'Studio Puffer Jacket',
      price: 4999,
      size: 'M',
      color: 'Vibrant Orange',
      quantity: 1,
      image: 'images/jacket-orange-main.png'
    }
  ];

  let wishlist = new Set();
  const FREE_SHIPPING_THRESHOLD = 2999;

  // Selected state for the Hero section
  let heroState = {
    color: 'orange',
    size: 'M',
    quantity: 1,
    image: 'images/jacket-orange-main.png',
    title: 'Studio Puffer Jacket',
    price: 4999
  };

  /* ==========================================================================
     3. TOAST NOTIFICATION SYSTEM
     ========================================================================== */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, icon = '✦') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3200);
  }

  /* ==========================================================================
     4. HERO SECTION INTERACTIONS
     ========================================================================== */
  const heroMainImg = document.getElementById('hero-main-jacket-img');
  const colorSwatches = document.querySelectorAll('.color-swatch-btn');
  const heroAltPreview = document.getElementById('hero-alt-preview');
  const heroSizeButtons = document.querySelectorAll('.hero-size-block .size-circle-btn');
  const heroQtyMinus = document.getElementById('hero-qty-minus');
  const heroQtyPlus = document.getElementById('hero-qty-plus');
  const heroQtyDisplay = document.getElementById('hero-qty-display');
  const heroAddBtn = document.getElementById('hero-add-to-bag');
  const carouselPrev = document.getElementById('carousel-prev');
  const carouselNext = document.getElementById('carousel-next');

  const COLOR_VARIANTS = [
    { key: 'orange', name: 'Vibrant Orange', img: 'images/jacket-orange-main.png' },
    { key: 'black', name: 'Obsidian Black', img: 'images/puffer-black-front.jpg' },
    { key: 'cream', name: 'Bone Cream', img: 'images/puffer-cream-front.jpg' }
  ];

  function setHeroColor(colorKey) {
    const variant = COLOR_VARIANTS.find(v => v.key === colorKey);
    if (!variant || !heroMainImg) return;

    heroState.color = variant.name;
    heroState.image = variant.img;

    // Smooth image transition
    heroMainImg.style.opacity = '0';
    heroMainImg.style.transform = 'scale(0.96)';

    setTimeout(() => {
      heroMainImg.src = variant.img;
      heroMainImg.alt = `Studio Puffer Jacket in ${variant.name}`;
      heroMainImg.style.opacity = '1';
      heroMainImg.style.transform = 'scale(1)';
    }, 180);

    // Update active swatch
    colorSwatches.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.color === colorKey);
    });

    showToast(`Colorway switched to ${variant.name}`, '✦');
  }

  // Color Swatch Clicks
  colorSwatches.forEach(btn => {
    btn.addEventListener('click', () => {
      setHeroColor(btn.dataset.color);
    });
  });

  // Alternate Edition Thumbnail Click (Black Jacket)
  if (heroAltPreview) {
    heroAltPreview.addEventListener('click', () => {
      const nextVariant = heroState.color.toLowerCase().includes('black') ? 'orange' : 'black';
      setHeroColor(nextVariant);
    });
  }

  // Carousel Arrow Controls
  function cycleHeroVariant(direction) {
    const currentIndex = COLOR_VARIANTS.findIndex(v => v.img === heroState.image);
    let nextIndex = (currentIndex + direction + COLOR_VARIANTS.length) % COLOR_VARIANTS.length;
    setHeroColor(COLOR_VARIANTS[nextIndex].key);
  }

  if (carouselPrev) {
    carouselPrev.addEventListener('click', () => cycleHeroVariant(-1));
  }
  if (carouselNext) {
    carouselNext.addEventListener('click', () => cycleHeroVariant(1));
  }

  // Hero Size Selection
  heroSizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      heroSizeButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
      heroState.size = btn.dataset.size;
    });
  });

  // Quantity Stepper
  if (heroQtyMinus && heroQtyPlus && heroQtyDisplay) {
    heroQtyMinus.addEventListener('click', () => {
      if (heroState.quantity > 1) {
        heroState.quantity -= 1;
        heroQtyDisplay.textContent = heroState.quantity;
      }
    });

    heroQtyPlus.addEventListener('click', () => {
      if (heroState.quantity < 10) {
        heroState.quantity += 1;
        heroQtyDisplay.textContent = heroState.quantity;
      }
    });
  }

  // Hero Add to Bag
  if (heroAddBtn) {
    heroAddBtn.addEventListener('click', () => {
      addToCart({
        id: `puffer-${heroState.color.toLowerCase().replace(/\s+/g, '-')}-${heroState.size}`,
        productId: 'puffer-orange',
        title: 'Studio Puffer Jacket',
        price: heroState.price,
        size: heroState.size,
        color: heroState.color,
        quantity: heroState.quantity,
        image: heroState.image
      });
      openCartDrawer();
    });
  }

  /* ==========================================================================
     5. SHOPPING BAG & CART DRAWER
     ========================================================================== */
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const bagBtn = document.getElementById('bag-btn');
  const bagCountBadge = document.getElementById('bag-count');
  const cartDrawerCount = document.getElementById('cart-drawer-count');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSubtotalVal = document.getElementById('cart-subtotal-val');
  const shippingProgressText = document.getElementById('shipping-progress-text');
  const shippingBarFill = document.getElementById('shipping-bar-fill');
  const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

  function openCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (bagBtn) bagBtn.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeQuickView();
      closeMobileMenu();
    }
  });

  function addToCart(item) {
    const existingIndex = cart.findIndex(c => c.id === item.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += item.quantity;
    } else {
      cart.push(item);
    }
    renderCart();
    showToast(`Added ${item.title} (${item.size}) to Bag`, '🛍');
  }

  function updateCartItemQty(id, delta) {
    const index = cart.findIndex(c => c.id === id);
    if (index > -1) {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
        showToast('Item removed from shopping bag', '✕');
      }
      renderCart();
    }
  }

  function removeCartItem(id) {
    cart = cart.filter(c => c.id !== id);
    renderCart();
    showToast('Item removed from bag', '✕');
  }

  function renderCart() {
    if (!cartItemsContainer) return;

    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    // Update Counts & Badges
    if (bagCountBadge) bagCountBadge.textContent = totalCount;
    if (cartDrawerCount) cartDrawerCount.textContent = `(${totalCount})`;
    if (cartSubtotalVal) cartSubtotalVal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

    // Free Shipping Calculation
    if (shippingProgressText && shippingBarFill) {
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingProgressText.innerHTML = '🎉 <strong>Complimentary Express Delivery</strong> unlocked!';
        shippingBarFill.style.width = '100%';
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        shippingProgressText.innerHTML = `Add <strong>₹${remaining.toLocaleString('en-IN')}</strong> more for complimentary delivery.`;
        shippingBarFill.style.width = `${percent}%`;
      }
    }

    // Render Items
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-state">
          <div class="empty-icon-wrap" aria-hidden="true">🛍</div>
          <h4>Your bag is currently empty</h4>
          <p>Explore the Outerwear Edit and discover iconic winter silhouettes.</p>
          <a href="#featured" class="btn btn-outline" onclick="document.getElementById('cart-close-btn').click();">DISCOVER PIECES →</a>
        </div>
      `;
      return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item" data-cart-id="${item.id}">
        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-title-row">
            <h5 class="cart-item-name">${item.title}</h5>
            <button type="button" class="cart-item-del-btn" data-del-id="${item.id}" aria-label="Remove item">✕</button>
          </div>
          <div class="cart-item-meta">Size: ${item.size} • ${item.color}</div>
          <div class="cart-item-bottom">
            <span class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            <div class="cart-item-qty">
              <button type="button" data-qty-dec="${item.id}" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-qty-inc="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // Attach Event Listeners to rendered cart buttons
    cartItemsContainer.querySelectorAll('[data-del-id]').forEach(btn => {
      btn.addEventListener('click', () => removeCartItem(btn.dataset.delId));
    });

    cartItemsContainer.querySelectorAll('[data-qty-dec]').forEach(btn => {
      btn.addEventListener('click', () => updateCartItemQty(btn.dataset.qtyDec, -1));
    });

    cartItemsContainer.querySelectorAll('[data-qty-inc]').forEach(btn => {
      btn.addEventListener('click', () => updateCartItemQty(btn.dataset.qtyInc, 1));
    });
  }

  // Demonstration Checkout
  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Your shopping bag is empty!', '⚠');
        return;
      }
      showToast('Demonstration checkout initiated. Order recorded for academic evaluation.', '✓');
      setTimeout(() => {
        closeCartDrawer();
      }, 1500);
    });
  }

  // Initialize initial cart state
  renderCart();

  /* ==========================================================================
     6. CARD "ADD TO BAG" BUTTONS
     ========================================================================== */
  document.querySelectorAll('.btn-card-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pId = btn.dataset.addId;
      const data = PRODUCT_DATA[pId] || {
        id: pId,
        title: btn.dataset.title || 'Winter Silhouette',
        price: Number(btn.dataset.price) || 2999,
        color: btn.dataset.color || 'Standard',
        image: btn.dataset.img || 'images/jacket-orange-main.png'
      };

      addToCart({
        id: `${pId}-M`,
        productId: pId,
        title: data.title,
        price: data.price,
        size: 'M',
        color: data.color,
        quantity: 1,
        image: data.image
      });

      openCartDrawer();
    });
  });

  /* ==========================================================================
     7. WISHLIST SYSTEM
     ========================================================================== */
  const wishlistBtn = document.getElementById('wishlist-btn');
  const wishlistCountBadge = document.getElementById('wishlist-count');

  function updateWishlistBadge() {
    if (wishlistCountBadge) {
      wishlistCountBadge.textContent = wishlist.size;
    }
  }

  document.querySelectorAll('.card-wishlist-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const pId = card ? card.dataset.productId : 'product';
      const pTitle = card ? card.querySelector('.card-title')?.textContent : 'Item';

      if (wishlist.has(pId)) {
        wishlist.delete(pId);
        btn.classList.remove('active');
        btn.textContent = '♡';
        showToast(`Removed ${pTitle} from Wishlist`, '♡');
      } else {
        wishlist.add(pId);
        btn.classList.add('active');
        btn.textContent = '♥';
        showToast(`Saved ${pTitle} to Wishlist`, '♥');
      }
      updateWishlistBadge();
    });
  });

  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
      if (wishlist.size === 0) {
        showToast('Your wishlist is empty. Tap ♡ on any garment to save.', '♡');
      } else {
        showToast(`Wishlist contains ${wishlist.size} saved silhouette${wishlist.size > 1 ? 's' : ''}.`, '♥');
      }
    });
  }

  /* ==========================================================================
     8. SPECIFICATIONS TABS
     ========================================================================== */
  const specTabButtons = document.querySelectorAll('.spec-tab-btn');
  const specTabPanels = document.querySelectorAll('.spec-tab-panel');

  specTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');

      // Buttons
      specTabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Panels
      specTabPanels.forEach(panel => {
        if (panel.id === targetId) {
          panel.classList.add('active');
          panel.removeAttribute('hidden');
        } else {
          panel.classList.remove('active');
          panel.setAttribute('hidden', 'true');
        }
      });
    });
  });

  /* ==========================================================================
     9. MULTI-PERSPECTIVE STUDIO GALLERY
     ========================================================================== */
  const galleryActiveImg = document.getElementById('gallery-active-img');
  const galleryAngleLabel = document.getElementById('gallery-angle-label');
  const galleryThumbs = document.querySelectorAll('.gallery-thumb-btn');

  galleryThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      galleryThumbs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      thumb.classList.add('active');
      thumb.setAttribute('aria-selected', 'true');

      const newSrc = thumb.dataset.img;
      const newAngle = thumb.dataset.angle;

      if (galleryActiveImg) {
        galleryActiveImg.style.opacity = '0';
        galleryActiveImg.style.transform = 'scale(0.97)';

        setTimeout(() => {
          galleryActiveImg.src = newSrc;
          galleryActiveImg.style.opacity = '1';
          galleryActiveImg.style.transform = 'scale(1)';
        }, 180);
      }

      if (galleryAngleLabel) {
        galleryAngleLabel.textContent = newAngle;
      }
    });
  });

  /* ==========================================================================
     10. QUICK VIEW MODAL
     ========================================================================== */
  const qvModal = document.getElementById('quickview-modal');
  const qvBackdrop = document.getElementById('qv-backdrop');
  const qvCloseBtn = document.getElementById('qv-close-btn');
  const qvContent = document.getElementById('qv-content');

  function openQuickView(pId) {
    const item = PRODUCT_DATA[pId];
    if (!item || !qvModal || !qvContent) return;

    let selectedSize = item.sizes[0] || 'M';

    qvContent.innerHTML = `
      <div class="qv-grid">
        <div class="qv-img-frame">
          <img src="${item.image}" alt="${item.title}" class="qv-img">
        </div>
        <div class="qv-details">
          <span class="qv-eyebrow">${item.eyebrow}</span>
          <h3 class="qv-title">${item.title}</h3>
          <div class="qv-price-row">
            <span class="qv-price">₹${item.price.toLocaleString('en-IN')}</span>
            <span class="qv-old-price">₹${item.originalPrice.toLocaleString('en-IN')}</span>
            <span class="badge-discount">${item.discount}</span>
          </div>
          <p class="qv-desc">${item.desc}</p>
          <span class="qv-size-label">Select Size:</span>
          <div class="qv-size-row">
            ${item.sizes.map((s, idx) => `
              <button type="button" class="qv-size-btn ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
            `).join('')}
          </div>
          <button type="button" class="btn btn-add-cart" id="qv-add-btn">
            <span>ADD TO BAG</span>
            <span class="arrow-icon">→</span>
          </button>
        </div>
      </div>
    `;

    // Size Selection inside modal
    qvContent.querySelectorAll('.qv-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        qvContent.querySelectorAll('.qv-size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
      });
    });

    // Add to Bag inside modal
    const qvAddBtn = qvContent.querySelector('#qv-add-btn');
    if (qvAddBtn) {
      qvAddBtn.addEventListener('click', () => {
        addToCart({
          id: `${item.id}-${selectedSize}`,
          productId: item.id,
          title: item.title,
          price: item.price,
          size: selectedSize,
          color: item.color,
          quantity: 1,
          image: item.image
        });
        closeQuickView();
        openCartDrawer();
      });
    }

    qvModal.classList.add('open');
    qvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    if (!qvModal) return;
    qvModal.classList.remove('open');
    qvModal.setAttribute('aria-hidden', 'true');
    if (!cartDrawer || !cartDrawer.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.btn-quickview').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openQuickView(btn.dataset.quickview);
    });
  });

  if (qvCloseBtn) qvCloseBtn.addEventListener('click', closeQuickView);
  if (qvBackdrop) qvBackdrop.addEventListener('click', closeQuickView);

  /* ==========================================================================
     11. MOBILE HAMBURGER MENU
     ========================================================================== */
  const mobileHamburger = document.getElementById('mobile-hamburger');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');

  function toggleMobileMenu() {
    if (!mobileHamburger || !mobileMenuDrawer) return;
    const isOpen = mobileMenuDrawer.classList.toggle('open');
    mobileHamburger.classList.toggle('active', isOpen);
    mobileHamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileMenuDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  }

  function closeMobileMenu() {
    if (!mobileHamburger || !mobileMenuDrawer) return;
    mobileMenuDrawer.classList.remove('open');
    mobileHamburger.classList.remove('active');
    mobileHamburger.setAttribute('aria-expanded', 'false');
    mobileMenuDrawer.setAttribute('aria-hidden', 'true');
  }

  if (mobileHamburger) {
    mobileHamburger.addEventListener('click', toggleMobileMenu);
  }

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ==========================================================================
     12. NEWSLETTER SUBSCRIPTION
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const nlEmail = document.getElementById('nl-email');
  const nlFeedback = document.getElementById('nl-feedback');

  if (newsletterForm && nlEmail && nlFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = nlEmail.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !emailRegex.test(email)) {
        nlFeedback.textContent = 'Please enter a valid email address.';
        nlFeedback.style.color = '#FFA5A5';
        nlEmail.focus();
        return;
      }

      nlFeedback.textContent = '✓ Subscribed! You are on the EMBER Drop List.';
      nlFeedback.style.color = '#7BED9F';
      nlEmail.value = '';
      showToast('Successfully joined the EMBER / STREET Drop List!', '✓');

      setTimeout(() => {
        nlFeedback.textContent = '';
      }, 5000);
    });
  }

  /* ==========================================================================
     13. SMOOTH ANCHOR SCROLLING
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});

