document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     PRODUCT DATABASE
     ========================================================================== */
  const PRODUCTS = [
    // Women's Collection (5 perfumes)
    {
      id: 3,
      name: "Rose de Soie",
      category: "Women's Collection",
      price: 260.00,
      image: "assets/images/perfume_rose.png",
      notes: "Turkish Rose, Silk Musk, Vanilla Bean",
      description: "A delicate, romantic whisper of silk and velvet floral notes, capturing modern feminine sophistication."
    },
    {
      id: 5,
      name: "Jasmin Enchanté",
      category: "Women's Collection",
      price: 275.00,
      image: "assets/images/perfume_rose.png",
      notes: "Jasmine Grandiflorum, Orange Blossom, White Amber",
      description: "An enchanting bouquet of nocturnal jasmine, bright orange blossoms, and a warm, glowing base of white amber."
    },
    {
      id: 6,
      name: "Pivoine Royale",
      category: "Women's Collection",
      price: 250.00,
      image: "assets/images/perfume_rose.png",
      notes: "Pink Peony, White Tea, Velvet Musk",
      description: "A royal interpretation of fresh pink peony petals, infused with green white tea leaves and a soft drape of velvet musk."
    },
    {
      id: 7,
      name: "Magnolia Nectar",
      category: "Women's Collection",
      price: 280.00,
      image: "assets/images/perfume_rose.png",
      notes: "Sweet Magnolia, Honeysuckle, Sandalwood",
      description: "A rich, solar floral scent blending sweet magnolia blossoms, wild honeysuckle nectar, and warm creamy sandalwood."
    },
    {
      id: 8,
      name: "Oranger de Grasse",
      category: "Women's Collection",
      price: 265.00,
      image: "assets/images/perfume_rose.png",
      notes: "Neroli, Petitgrain, Musk",
      description: "A tribute to the citrus orchards of Grasse, blending refreshing neroli, earthy petitgrain, and a soft, clean musk sillage."
    },

    // Men's Collection (5 perfumes)
    {
      id: 9,
      name: "Bleu Impérial",
      category: "Men's Collection",
      price: 270.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Bergamot, Cardamom, Vetiver",
      description: "A sophisticated and fresh oceanic wood composition, blending bright bergamot with cold cardamom and rich vetiver."
    },
    {
      id: 10,
      name: "Cuir de l'Atelier",
      category: "Men's Collection",
      price: 290.00,
      image: "assets/images/perfume_oud.png",
      notes: "Tuscan Leather, Cedarwood, Suede",
      description: "An intense, smoky blend evoking the texture of raw leather, dark polished cedarwood, and soft, warm suede."
    },
    {
      id: 11,
      name: "Ambre Tabac",
      category: "Men's Collection",
      price: 310.00,
      image: "assets/images/perfume_gold.png",
      notes: "Honeyed Tobacco, Warm Amber, Oakwood",
      description: "A rich, cozy composition combining sweet honeyed tobacco leaves, warm fossilized amber, and aged oakwood barrels."
    },
    {
      id: 12,
      name: "Vétiver Cacao",
      category: "Men's Collection",
      price: 285.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Smoked Vetiver, Roasted Cocoa, Patchouli",
      description: "An earthy, gourmand fragrance showcasing smoky Haitian vetiver layered with dark roasted cocoa pods and sweet patchouli."
    },
    {
      id: 13,
      name: "Sportif Fresh",
      category: "Men's Collection",
      price: 240.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Mint Leaf, Lavender, Marine Accord",
      description: "An energetic, clean fragrance featuring crushed mint leaves, wild aromatic lavender, and a crisp, salty marine accord."
    },

    // Unisex Collection (5 perfumes)
    {
      id: 4,
      name: "Elysian Fresh",
      category: "Unisex Collection",
      price: 245.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Calabrian Bergamot, Crushed Mint, Ambergris",
      description: "A modern, bright scent combining crisp sea breeze and premium luxury citrus clarity."
    },
    {
      id: 14,
      name: "Bergamote Sauvage",
      category: "Unisex Collection",
      price: 255.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Calabrian Bergamot, Black Pepper, Vetiver",
      description: "A wild, electric citrus fragrance blending sparkling bergamot with spicy black pepper and a woody vetiver base."
    },
    {
      id: 15,
      name: "Santal de Soie",
      category: "Unisex Collection",
      price: 295.00,
      image: "assets/images/perfume_gold.png",
      notes: "Australian Sandalwood, Cardamom, Papyrus",
      description: "A smooth, creamy sandalwood fragrance draped in green cardamom spices and dry, elegant papyrus reeds."
    },
    {
      id: 16,
      name: "Thé Vert",
      category: "Unisex Collection",
      price: 230.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Matcha Green Tea, Lemon Zest, Musk",
      description: "A calming, clean fragrance evoking a morning cup of matcha, infused with fresh lemon zest and clean white musk."
    },
    {
      id: 17,
      name: "Figuier Céleste",
      category: "Unisex Collection",
      price: 265.00,
      image: "assets/images/perfume_citrus.png",
      notes: "Green Fig, Coconut Milk, Cedarwood",
      description: "A lush, Mediterranean composition highlighting sweet green fig fruit, creamy coconut milk, and dry cedarwood."
    },

    // Oud Collection (5 perfumes)
    {
      id: 2,
      name: "Oud de L'Empereur",
      category: "Oud Collection",
      price: 340.00,
      image: "assets/images/perfume_oud.png",
      notes: "Cambodian Oud, Damascus Rose, Sandalwood",
      description: "A majestic, rich wood blend designed for those who command respect and seek absolute Middle Eastern prestige."
    },
    {
      id: 18,
      name: "Oud Mystique",
      category: "Oud Collection",
      price: 320.00,
      image: "assets/images/perfume_oud.png",
      notes: "Smoked Agarwood, Saffron, Incense",
      description: "A deeply spiritual, resinous agarwood fragrance layered with precious saffron threads and holy burning incense."
    },
    {
      id: 19,
      name: "Oud d'Or",
      category: "Oud Collection",
      price: 360.00,
      image: "assets/images/perfume_gold.png",
      notes: "Honeyed Oud, Cinnamon, Ambergris",
      description: "An opulent, warm interpretation of agarwood, sweetened with wild honey, cinnamon bark, and salty ambergris."
    },
    {
      id: 20,
      name: "Oud Nuit",
      category: "Oud Collection",
      price: 330.00,
      image: "assets/images/perfume_oud.png",
      notes: "Dark Patchouli, Black Rose, Oud wood",
      description: "A dark, seductive night scent blending heavy patchouli, deep black rose petals, and aged Cambodian agarwood."
    },
    {
      id: 21,
      name: "Oud Vénitien",
      category: "Oud Collection",
      price: 350.00,
      image: "assets/images/perfume_oud.png",
      notes: "Velvet Oud, Rose, Musk",
      description: "A smooth, highly wearable oud fragrance draped in velvety red rose absolute and a clean, skin-like musk."
    },

    // Limited Edition (5 perfumes)
    {
      id: 1,
      name: "SERAN Gold",
      category: "Limited Edition",
      price: 285.00,
      image: "assets/images/perfume_gold.png",
      notes: "Champagne, Saffron, Golden Amber",
      description: "An opulent, warm golden fragrance radiating timeless prestige and an unforgettable aura of luxury."
    },
    {
      id: 22,
      name: "Diamant Blanc",
      category: "Limited Edition",
      price: 390.00,
      image: "assets/images/perfume_gold.png",
      notes: "White Truffle, Jasmine, Cashmere Wood",
      description: "An ultra-rare, luminous creation featuring luxurious white truffle oil, night-blooming jasmine, and smooth cashmere wood."
    },
    {
      id: 23,
      name: "Éclipse Noire",
      category: "Limited Edition",
      price: 380.00,
      image: "assets/images/perfume_oud.png",
      notes: "Black Currant, Rose absolute, Oud",
      description: "A stellar alignment of sweet black currant nectar, Damascus rose absolute, and rich, woody Cambodian agarwood."
    },
    {
      id: 24,
      name: "Atelier 1926",
      category: "Limited Edition",
      price: 420.00,
      image: "assets/images/perfume_gold.png",
      notes: "Rare resins, Frankincense, Vintage Cognac",
      description: "A historic tribute commemorating our heritage, blending precious raw resins, smoky frankincense, and warm vintage cognac."
    },
    {
      id: 25,
      name: "Gold Sillage",
      category: "Limited Edition",
      price: 365.00,
      image: "assets/images/perfume_gold.png",
      notes: "Ambergris, Saffron, Champagne",
      description: "A radiant, shimmering trail of natural ambergris, spiced saffron, and sparkling champagne bubbles."
    }
  ];

  /* ==========================================================================
     STATE MANAGEMENT (Cart & Wishlist)
     ========================================================================== */
  let cart = JSON.parse(localStorage.getItem('seran_cart')) || [];
  let wishlist = JSON.parse(localStorage.getItem('seran_wishlist')) || [];

  // DOM Elements
  const cartBadge = document.querySelector('#cart-badge');
  const wishlistBadge = document.querySelector('#wishlist-badge');
  
  const cartDrawer = document.querySelector('#cart-drawer');
  const wishlistDrawer = document.querySelector('#wishlist-drawer');
  const drawerOverlay = document.querySelector('#drawer-overlay');
  
  const cartItemsContainer = document.querySelector('#cart-items');
  const wishlistItemsContainer = document.querySelector('#wishlist-items');
  
  const cartTotalValue = document.querySelector('#cart-total-val');

  /* ==========================================================================
     UTILITIES
     ========================================================================== */
  
  // Custom Toast Notification
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('active'), 50);
    
    // Remove toast
    setTimeout(() => {
      toast.classList.remove('active');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // Sync state with badges & localStorage
  function updateState() {
    // Save to LocalStorage
    localStorage.setItem('seran_cart', JSON.stringify(cart));
    localStorage.setItem('seran_wishlist', JSON.stringify(wishlist));
    
    // Update Badge UI
    const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalCartCount > 0) {
      cartBadge.textContent = totalCartCount;
      cartBadge.style.display = 'flex';
    } else {
      cartBadge.style.display = 'none';
    }

    if (wishlist.length > 0) {
      wishlistBadge.textContent = wishlist.length;
      wishlistBadge.style.display = 'flex';
    } else {
      wishlistBadge.style.display = 'none';
    }

    // Refresh display
    renderCart();
    renderWishlist();
    updateProductCardHearts();
  }

  // Update active state of hearts on product list
  function updateProductCardHearts() {
    document.querySelectorAll('.wishlist-toggle-btn').forEach(btn => {
      const productId = String(btn.dataset.id);
      const exists = wishlist.some(item => {
        if (typeof item === 'object') {
          return String(item.id) === productId;
        } else {
          return String(item) === productId;
        }
      });
      if (exists) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  /* ==========================================================================
     CART MANAGEMENT
     ========================================================================== */
  window.addToCart = function(idOrProduct) {
    let product;
    if (idOrProduct && typeof idOrProduct === 'object') {
      product = idOrProduct;
    } else {
      product = PRODUCTS.find(p => p.id === idOrProduct);
    }
    if (!product) return;

    const existingItem = cart.find(item => String(item.product.id) === String(product.id));
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }

    updateState();
    showToast(`${product.name} added to cart`);
    openDrawer(cartDrawer);
  };

  window.removeFromCart = function(id) {
    cart = cart.filter(item => String(item.product.id) !== String(id));
    updateState();
  };

  window.updateQty = function(id, delta) {
    const item = cart.find(item => String(item.product.id) === String(id));
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateState();
    }
  };

  function renderCart() {
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="drawer-empty-state">
          <div class="drawer-empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
          <h3 class="drawer-empty-title">Your Cart is Empty</h3>
          <p>Discover our exclusive fragrances to fill it.</p>
        </div>
      `;
      cartTotalValue.textContent = "$0.00";
      return;
    }

    let subtotal = 0;
    cartItemsContainer.innerHTML = '<div class="drawer-list"></div>';
    const listDiv = cartItemsContainer.querySelector('.drawer-list');

    cart.forEach(item => {
      const isCustom = item.product.category === "Signature Lab™";
      const itemSubtotal = item.product.price * item.quantity;
      
      // Calculate subtotal in USD (converting INR at 1 USD = 80 INR)
      if (isCustom) {
        subtotal += (item.product.price / 80) * item.quantity;
      } else {
        subtotal += itemSubtotal;
      }

      const priceString = isCustom 
        ? `₹${itemSubtotal.toLocaleString('en-IN')} (~$${((item.product.price / 80) * item.quantity).toFixed(2)})`
        : `$${itemSubtotal.toFixed(2)}`;

      const itemHtml = `
        <div class="drawer-item">
          <div class="drawer-item-img-wrapper">
            <img class="drawer-item-img" src="${item.product.image}" alt="${item.product.name}">
          </div>
          <div class="drawer-item-info">
            <div>
              <span class="drawer-item-cat">${item.product.category}</span>
              <h4 class="drawer-item-title">${item.product.name}</h4>
              ${isCustom ? `<span style="font-size: 10px; color: var(--color-text-muted); display: block; margin-top: 4px; line-height: 1.3;">${item.product.notes}</span>` : ''}
            </div>
            <div class="drawer-item-controls">
              <div class="qty-control">
                <button class="qty-btn" onclick="updateQty('${item.product.id}', -1)">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQty('${item.product.id}', 1)">+</button>
              </div>
              <span class="drawer-item-price">${priceString}</span>
            </div>
          </div>
          <button class="drawer-item-remove" onclick="removeFromCart('${item.product.id}')">Remove</button>
        </div>
      `;
      listDiv.insertAdjacentHTML('beforeend', itemHtml);
    });

    cartTotalValue.textContent = `$${subtotal.toFixed(2)}`;
  }

  /* ==========================================================================
     WISHLIST MANAGEMENT
     ========================================================================== */
  window.toggleWishlist = function(idOrProduct) {
    let id;
    let isObject = false;
    if (idOrProduct && typeof idOrProduct === 'object') {
      id = idOrProduct.id;
      isObject = true;
    } else {
      id = idOrProduct;
    }

    const index = wishlist.findIndex(item => {
      if (typeof item === 'object') {
        return String(item.id) === String(id);
      } else {
        return String(item) === String(id);
      }
    });

    if (index > -1) {
      const name = isObject ? idOrProduct.name : (PRODUCTS.find(p => p.id === id)?.name || "Product");
      wishlist.splice(index, 1);
      showToast(`${name} removed from wishlist`);
    } else {
      if (isObject) {
        wishlist.push(idOrProduct);
        showToast(`${idOrProduct.name} added to wishlist`);
      } else {
        wishlist.push(id);
        const name = PRODUCTS.find(p => p.id === id)?.name || "Product";
        showToast(`${name} added to wishlist`);
      }
    }

    updateState();
  };

  window.removeFromWishlist = function(id) {
    wishlist = wishlist.filter(item => {
      if (typeof item === 'object') {
        return String(item.id) !== String(id);
      } else {
        return String(item) !== String(id);
      }
    });
    updateState();
  };

  window.moveToCart = function(id) {
    const item = wishlist.find(w => {
      if (typeof w === 'object') {
        return String(w.id) === String(id);
      } else {
        return String(w) === String(id);
      }
    });

    if (item) {
      addToCart(item);
      removeFromWishlist(id);
    }
  };

  function renderWishlist() {
    if (wishlist.length === 0) {
      wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty-state">
          <div class="drawer-empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>
          <h3 class="drawer-empty-title">Your Wishlist is Empty</h3>
          <p>Save items you love here for later.</p>
        </div>
      `;
      return;
    }

    wishlistItemsContainer.innerHTML = '<div class="drawer-list"></div>';
    const listDiv = wishlistItemsContainer.querySelector('.drawer-list');

    wishlist.forEach(item => {
      let product;
      if (typeof item === 'object') {
        product = item;
      } else {
        product = PRODUCTS.find(p => p.id === item);
      }
      if (!product) return;

      const isCustom = product.category === "Signature Lab™";
      const priceString = isCustom 
        ? `₹${product.price.toLocaleString('en-IN')} (~$${(product.price / 80).toFixed(2)})`
        : `$${product.price.toFixed(2)}`;

      const itemHtml = `
        <div class="drawer-item">
          <div class="drawer-item-img-wrapper">
            <img class="drawer-item-img" src="${product.image}" alt="${product.name}">
          </div>
          <div class="drawer-item-info">
            <div>
              <span class="drawer-item-cat">${product.category}</span>
              <h4 class="drawer-item-title">${product.name}</h4>
              <span class="drawer-item-price" style="display:block; margin-top:5px;">${priceString}</span>
              ${isCustom ? `<span style="font-size: 9px; color: var(--color-text-muted); display: block; margin-top: 4px; line-height: 1.3;">${product.notes}</span>` : ''}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 10px;">
              <button class="add-cart-link" onclick="moveToCart('${product.id}')" style="border:none; background:none; padding:0; cursor:pointer;">Add to Cart</button>
              <button class="drawer-item-remove" onclick="removeFromWishlist('${product.id}')">Remove</button>
            </div>
          </div>
        </div>
      `;
      listDiv.insertAdjacentHTML('beforeend', itemHtml);
    });
  }

  /* ==========================================================================
     DRAWER ANIMATION & SCROLL TRIGGERS
     ========================================================================== */
  function openDrawer(drawer) {
    closeAllDrawers();
    drawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAllDrawers() {
    cartDrawer.classList.remove('active');
    wishlistDrawer.classList.remove('active');
    
    const mobileMenu = document.querySelector('#mobile-menu');
    if(mobileMenu) mobileMenu.classList.remove('active');

    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Bind Drawer Toggles
  document.querySelector('#cart-toggle').addEventListener('click', () => openDrawer(cartDrawer));
  document.querySelector('#wishlist-toggle').addEventListener('click', () => openDrawer(wishlistDrawer));
  
  document.querySelectorAll('.drawer-close-btn').forEach(btn => {
    btn.addEventListener('click', closeAllDrawers);
  });
  
  drawerOverlay.addEventListener('click', closeAllDrawers);

  // Mobile Menu triggers
  const mobileToggle = document.querySelector('#mobile-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');
  const mobileMenuClose = document.querySelector('#mobile-menu-close');

  if(mobileToggle && mobileMenu && mobileMenuClose) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      drawerOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    mobileMenuClose.addEventListener('click', closeAllDrawers);
  }

  // Header Scroll Transform - remains transparent until the hero scroll animation ends
  const header = document.querySelector('#header');
  const heroContainer = document.querySelector('.hero-pinned-container');
  window.addEventListener('scroll', () => {
    if (heroContainer) {
      const rect = heroContainer.getBoundingClientRect();
      // When the bottom of the container reaches or passes the header's height (approx 80px), add background
      if (rect.bottom <= 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    } else {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  /* ==========================================================================
     BEST SELLERS CAROUSEL
     ========================================================================== */
  const track = document.querySelector('#carousel-track');
  const slides = Array.from(track.children);
  const nextBtn = document.querySelector('#carousel-next');
  const prevBtn = document.querySelector('#carousel-prev');
  const indicatorsContainer = document.querySelector('#carousel-indicators');
  
  let currentSlideIndex = 0;
  
  // Create indicators
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `indicator-dot ${index === 0 ? 'active' : ''}`;
    dot.dataset.index = index;
    dot.addEventListener('click', () => {
      moveToSlide(index);
    });
    indicatorsContainer.appendChild(dot);
  });

  const dots = Array.from(indicatorsContainer.children);

  function moveToSlide(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots[currentSlideIndex].classList.remove('active');
    dots[index].classList.add('active');
    currentSlideIndex = index;
  }

  nextBtn.addEventListener('click', () => {
    let nextIndex = currentSlideIndex + 1;
    if (nextIndex >= slides.length) nextIndex = 0;
    moveToSlide(nextIndex);
  });

  prevBtn.addEventListener('click', () => {
    let prevIndex = currentSlideIndex - 1;
    if (prevIndex < 0) prevIndex = slides.length - 1;
    moveToSlide(prevIndex);
  });

  /* ==========================================================================
     SERAN LUXURY SCROLL HERO CANVAS ANIMATION
     ========================================================================== */
  const canvas = document.querySelector('#hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const totalFrames = 240;
    const images = [];
    let imagesLoaded = 0;
    let animationInitialized = false;

    // Scroll object to animate
    const scrollObj = { frame: 0 };
    const discoverBtn = document.querySelector('#discover-btn');
    const stickyViewport = document.querySelector('.hero-sticky-viewport');

    // Utility pad function
    function pad(num, size) {
      let s = num + "";
      while (s.length < size) s = "0" + s;
      return s;
    }

    // Centered cover drawing
    function drawFrame(img) {
      if (!img) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const imgRatio = img.width / img.height;
      const canvasRatio = canvas.width / canvas.height;
      
      let drawWidth, drawHeight, drawX, drawY;
      
      if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        drawHeight = canvas.height;
        drawX = (canvas.width - drawWidth) / 2;
        drawY = 0;
      }
      
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    }

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const currentFrameIndex = Math.floor(scrollObj.frame);
      if (images[currentFrameIndex]) {
        drawFrame(images[currentFrameIndex]);
      }
    }

    // Load first frame immediately to avoid blank display
    const firstImg = new Image();
    firstImg.src = 'assets/frames/ezgif-frame-001.png';
    firstImg.onload = () => {
      images[0] = firstImg;
      imagesLoaded++;
      resizeCanvas();
      drawFrame(firstImg);
      
      // Preload remaining frames
      preloadRemainingFrames();
    };
    firstImg.onerror = () => {
      imagesLoaded++;
      preloadRemainingFrames();
    };

    function preloadRemainingFrames() {
      for (let i = 2; i <= totalFrames; i++) {
        const img = new Image();
        const frameStr = pad(i, 3);
        img.src = `assets/frames/ezgif-frame-${frameStr}.png`;
        
        const index = i - 1;
        img.onload = () => {
          images[index] = img;
          imagesLoaded++;
          updateProgress();
        };
        img.onerror = () => {
          imagesLoaded++;
          updateProgress();
        };
      }
    }

    function updateProgress() {
      const progressPercent = Math.round((imagesLoaded / totalFrames) * 100);
      const loaderBarFill = document.querySelector('#loader-bar-fill');
      const loaderText = document.querySelector('#loader-text');
      
      if (loaderBarFill) loaderBarFill.style.width = `${progressPercent}%`;
      if (loaderText) loaderText.textContent = `Loading Atelier... ${progressPercent}%`;
      
      if (imagesLoaded >= totalFrames && !animationInitialized) {
        animationInitialized = true;
        setTimeout(() => {
          const loader = document.querySelector('#seran-loader');
          if (loader) {
            loader.classList.add('fade-out');
          }
          initScrollAnimation();
        }, 500);
      }
    }

    // 7 Storytelling Phases timing configuration
    const phases = [
      { id: 'phase-1', start: 0.0, end: 0.12 },
      { id: 'phase-2', start: 0.15, end: 0.28 },
      { id: 'phase-3', start: 0.30, end: 0.45 },
      { id: 'phase-4', start: 0.48, end: 0.62 },
      { id: 'phase-5', start: 0.65, end: 0.75 },
      { id: 'phase-6', start: 0.78, end: 0.88 },
      { id: 'phase-7', start: 0.90, end: 1.00 }
    ];

    function updatePhases(progress) {
      phases.forEach(phase => {
        const el = document.getElementById(phase.id);
        if (!el) return;
        
        if (progress >= phase.start && progress <= phase.end) {
          el.classList.add('active');
          
          if (phase.id === 'phase-7') {
            if (progress >= 0.93) {
              discoverBtn.style.pointerEvents = 'auto';
              discoverBtn.style.opacity = '1';
              discoverBtn.classList.add('clickable');
            } else {
              discoverBtn.style.pointerEvents = 'none';
              discoverBtn.style.opacity = '0.3';
              discoverBtn.classList.remove('clickable');
            }
          }
        } else {
          el.classList.remove('active');
        }
      });

      // Keep stickyViewport fully visible without blackening/fade-out transition
      stickyViewport.style.opacity = 1;
    }

    function initScrollAnimation() {
      // Register GSAP ScrollTrigger
      gsap.registerPlugin(ScrollTrigger);

      // Animate frame property based on scroll position
      gsap.to(scrollObj, {
        frame: totalFrames - 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-pinned-container",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3, // Soft luxurious easing
          onUpdate: (self) => {
            const frameIndex = Math.floor(scrollObj.frame);
            if (images[frameIndex]) {
              requestAnimationFrame(() => drawFrame(images[frameIndex]));
            }
            updatePhases(self.progress);
          }
        }
      });
      
      // Ensure initial frame and layout sync
      resizeCanvas();
      updatePhases(0);
    }

    window.addEventListener('resize', resizeCanvas);
  }

  /* ==========================================================================
     FORMS & INTERACTION SUBMISSIONS
     ========================================================================== */
  
  // Contact Form
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = "Sending Ambassador...";
      submitBtn.disabled = true;

      // Simulate API Call
      setTimeout(() => {
        showToast("Message sent to SERAN House");
        contactForm.reset();
        
        // Reset floating labels
        contactForm.querySelectorAll('.form-input').forEach(input => {
          input.dispatchEvent(new Event('blur'));
        });

        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }

  // Newsletter Sign up
  const newsletterForm = document.querySelector('#newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const email = input.value.trim();
      
      if (email) {
        showToast("Welcome to the World of SERAN");
        input.value = '';
      }
    });
  }

  /* ==========================================================================
     SERAN SIGNATURE LAB™ INTERACTIVE CONFIGURATOR
     ========================================================================== */
  const labSection = document.querySelector('#signature-lab');
  if (labSection) {
    // 1. INGREDIENTS REGISTRY (30 ingredients)
    const INGREDIENTS = {
      // 1. Sweet
      vanilla: { id: "vanilla", name: "Vanilla", label: "Madagascar Creamy Warmth", category: "sweet", cost: 200, color: "rgba(245, 230, 180, 0.5)", particle: "✨", dna: { luxury: 92, uniqueness: 82, masculinity: 20, femininity: 80, harmony: 95 } },
      honey: { id: "honey", name: "Honey", label: "Rich Golden Nectar", category: "sweet", cost: 250, color: "rgba(218, 165, 32, 0.5)", particle: "🍯", dna: { luxury: 94, uniqueness: 88, masculinity: 30, femininity: 70, harmony: 92 } },
      tonka: { id: "tonka", name: "Tonka Bean", label: "Sweet Spicy Almond", category: "sweet", cost: 220, color: "rgba(139, 90, 43, 0.5)", particle: "🌰", dna: { luxury: 95, uniqueness: 86, masculinity: 40, femininity: 60, harmony: 94 } },
      caramel: { id: "caramel", name: "Caramel", label: "Warm Buttery Sugar", category: "sweet", cost: 180, color: "rgba(210, 105, 30, 0.5)", particle: "🍬", dna: { luxury: 90, uniqueness: 80, masculinity: 15, femininity: 85, harmony: 90 } },
      chocolate: { id: "chocolate", name: "Chocolate Accord", label: "Indulgent Dark Cocoa", category: "sweet", cost: 240, color: "rgba(92, 64, 51, 0.5)", particle: "🍫", dna: { luxury: 91, uniqueness: 92, masculinity: 45, femininity: 55, harmony: 88 } },
      
      // 2. Fresh
      bergamot: { id: "bergamot", name: "Bergamot", label: "Calabrian Bright Citrus", category: "fresh", cost: 200, color: "rgba(235, 224, 60, 0.5)", particle: "🍋", dna: { luxury: 93, uniqueness: 84, masculinity: 50, femininity: 50, harmony: 98 } },
      pear: { id: "pear", name: "Pear", label: "Crisp Green Orchard", category: "fresh", cost: 180, color: "rgba(164, 224, 128, 0.5)", particle: "🍐", dna: { luxury: 90, uniqueness: 82, masculinity: 30, femininity: 70, harmony: 96 } },
      lemon: { id: "lemon", name: "Lemon", label: "Zesty Sparkling Citrus", category: "fresh", cost: 150, color: "rgba(255, 240, 50, 0.45)", particle: "☀️", dna: { luxury: 89, uniqueness: 78, masculinity: 52, femininity: 48, harmony: 95 } },
      green_tea: { id: "green_tea", name: "Green Tea", label: "Refined Herbal Clarity", category: "fresh", cost: 190, color: "rgba(144, 204, 150, 0.5)", particle: "🍃", dna: { luxury: 92, uniqueness: 85, masculinity: 48, femininity: 52, harmony: 97 } },
      aquatic: { id: "aquatic", name: "Aquatic Notes", label: "Deep Ocean Scent", category: "fresh", cost: 160, color: "rgba(135, 206, 235, 0.5)", particle: "💧", dna: { luxury: 88, uniqueness: 80, masculinity: 65, femininity: 35, harmony: 92 } },
      
      // 3. Floral
      rose: { id: "rose", name: "Rose", label: "Romantic Floral Luxury", category: "floral", cost: 250, color: "rgba(224, 60, 96, 0.5)", particle: "🌹", dna: { luxury: 97, uniqueness: 89, masculinity: 10, femininity: 90, harmony: 96 } },
      jasmine: { id: "jasmine", name: "Jasmine", label: "Elegant White Floral", category: "floral", cost: 300, color: "rgba(245, 245, 235, 0.5)", particle: "🌼", dna: { luxury: 98, uniqueness: 90, masculinity: 15, femininity: 85, harmony: 95 } },
      peony: { id: "peony", name: "Peony", label: "Velvet Soft Floral", category: "floral", cost: 220, color: "rgba(235, 137, 163, 0.5)", particle: "🌸", dna: { luxury: 94, uniqueness: 84, masculinity: 20, femininity: 80, harmony: 94 } },
      white_flowers: { id: "white_flowers", name: "White Flowers", label: "Pristine Floral Bouquet", category: "floral", cost: 240, color: "rgba(255, 250, 240, 0.45)", particle: "✨", dna: { luxury: 95, uniqueness: 86, masculinity: 12, femininity: 88, harmony: 97 } },
      lavender: { id: "lavender", name: "Lavender", label: "Calaming Purple Bloom", category: "floral", cost: 180, color: "rgba(186, 162, 224, 0.5)", particle: "💜", dna: { luxury: 90, uniqueness: 80, masculinity: 48, femininity: 52, harmony: 93 } },
      
      // 4. Woody
      cedarwood: { id: "cedarwood", name: "Cedarwood", label: "Majestic Forest Wood", category: "woody", cost: 200, color: "rgba(140, 90, 60, 0.5)", particle: "🌲", dna: { luxury: 91, uniqueness: 83, masculinity: 85, femininity: 15, harmony: 94 } },
      sandalwood: { id: "sandalwood", name: "Sandalwood", label: "Creamy Sacred Wood", category: "woody", cost: 280, color: "rgba(180, 140, 100, 0.5)", particle: "🪵", dna: { luxury: 96, uniqueness: 91, masculinity: 70, femininity: 30, harmony: 96 } },
      patchouli: { id: "patchouli", name: "Patchouli", label: "Earthy Intimate Herb", category: "woody", cost: 220, color: "rgba(100, 80, 50, 0.5)", particle: "🍂", dna: { luxury: 93, uniqueness: 87, masculinity: 60, femininity: 40, harmony: 91 } },
      vetiver: { id: "vetiver", name: "Vetiver", label: "Smoky Green Grass", category: "woody", cost: 210, color: "rgba(120, 130, 90, 0.5)", particle: "🌱", dna: { luxury: 92, uniqueness: 86, masculinity: 75, femininity: 25, harmony: 93 } },
      oakwood: { id: "oakwood", name: "Oakwood", label: "Rich Aged Barrel Wood", category: "woody", cost: 230, color: "rgba(101, 67, 33, 0.5)", particle: "🪵", dna: { luxury: 94, uniqueness: 89, masculinity: 80, femininity: 20, harmony: 92 } },
      
      // 5. Oriental
      amber: { id: "amber", name: "Amber", label: "Warm Glowing Resin", category: "oriental", cost: 250, color: "rgba(224, 150, 40, 0.5)", particle: "✨", dna: { luxury: 96, uniqueness: 90, masculinity: 40, femininity: 60, harmony: 95 } },
      resins: { id: "resins", name: "Resins", label: "Precious Botanical Tear", category: "oriental", cost: 260, color: "rgba(184, 115, 51, 0.5)", particle: "💧", dna: { luxury: 95, uniqueness: 91, masculinity: 55, femininity: 45, harmony: 93 } },
      spices: { id: "spices", name: "Spices", label: "Rich Exotic Pods", category: "oriental", cost: 220, color: "rgba(200, 100, 50, 0.5)", particle: "🌶️", dna: { luxury: 93, uniqueness: 87, masculinity: 62, femininity: 38, harmony: 90 } },
      incense: { id: "incense", name: "Incense", label: "Sacred Mystical Smoke", category: "oriental", cost: 280, color: "rgba(110, 110, 110, 0.45)", particle: "💨", dna: { luxury: 97, uniqueness: 95, masculinity: 65, femininity: 35, harmony: 88 } },
      benzoin: { id: "benzoin", name: "Benzoin", label: "Sweet Balsamic Resin", category: "oriental", cost: 240, color: "rgba(222, 184, 135, 0.5)", particle: "🍯", dna: { luxury: 94, uniqueness: 88, masculinity: 35, femininity: 65, harmony: 94 } },
      
      // 6. Oud
      royal_oud: { id: "royal_oud", name: "Royal Oud", label: "Prestigious Imperial Agarwood", category: "oud", cost: 450, color: "rgba(30, 25, 20, 0.8)", particle: "🪵", dna: { luxury: 99, uniqueness: 98, masculinity: 88, femininity: 12, harmony: 92 } },
      dark_oud: { id: "dark_oud", name: "Dark Oud", label: "Intense Shadowy Oud", category: "oud", cost: 400, color: "rgba(15, 10, 5, 0.85)", particle: "🪵", dna: { luxury: 98, uniqueness: 97, masculinity: 90, femininity: 10, harmony: 90 } },
      golden_oud: { id: "golden_oud", name: "Golden Oud", label: "Warm Honeyed Oud Blend", category: "oud", cost: 420, color: "rgba(164, 130, 50, 0.7)", particle: "✨", dna: { luxury: 99, uniqueness: 96, masculinity: 72, femininity: 28, harmony: 94 } },
      velvet_oud: { id: "velvet_oud", name: "Velvet Oud", label: "Smooth Modern Saffron Oud", category: "oud", cost: 380, color: "rgba(50, 40, 35, 0.75)", particle: "💜", dna: { luxury: 97, uniqueness: 94, masculinity: 65, femininity: 35, harmony: 95 } },
      smoked_oud: { id: "smoked_oud", name: "Smoked Oud", label: "Deep Mystical Burning Oud", category: "oud", cost: 390, color: "rgba(40, 40, 40, 0.8)", particle: "💨", dna: { luxury: 98, uniqueness: 95, masculinity: 85, femininity: 15, harmony: 91 } }
    };

    const INGREDIENT_IMAGES = {
      vanilla: 'assets/images/lab_vanilla.png',
      honey: 'assets/images/lab_honey.png',
      tonka: 'assets/images/lab_amber.png',
      caramel: 'assets/images/lab_honey.png',
      chocolate: 'assets/images/lab_chocolate.png',
      
      bergamot: 'assets/images/lab_bergamot.png',
      pear: 'assets/images/lab_pear.png',
      lemon: 'assets/images/lab_bergamot.png',
      green_tea: 'assets/images/lab_green_tea.png',
      aquatic: 'assets/images/lab_green_tea.png',
      
      rose: 'assets/images/lab_rose.png',
      jasmine: 'assets/images/lab_jasmine.png',
      peony: 'assets/images/lab_rose.png',
      white_flowers: 'assets/images/lab_jasmine.png',
      lavender: 'assets/images/lab_jasmine.png',
      
      cedarwood: 'assets/images/lab_sandalwood.png',
      sandalwood: 'assets/images/lab_sandalwood.png',
      patchouli: 'assets/images/lab_sandalwood.png',
      vetiver: 'assets/images/lab_sandalwood.png',
      oakwood: 'assets/images/lab_sandalwood.png',
      
      amber: 'assets/images/lab_amber.png',
      resins: 'assets/images/lab_amber.png',
      spices: 'assets/images/lab_amber.png',
      incense: 'assets/images/lab_oud.png',
      benzoin: 'assets/images/lab_amber.png',
      
      royal_oud: 'assets/images/lab_oud.png',
      dark_oud: 'assets/images/lab_oud.png',
      golden_oud: 'assets/images/lab_oud.png',
      velvet_oud: 'assets/images/lab_oud.png',
      smoked_oud: 'assets/images/lab_oud.png'
    };

    // 2. PRESETS DATABASE (Quick-Start combo)
    const PRESETS = {
      romantic: { name: "Rose Romantique", formula: { rose: 4, jasmine: 3, vanilla: 2, peony: 1 } },
      royal: { name: "Oud Impérial", formula: { royal_oud: 4, cedarwood: 3, amber: 2, spices: 1 } },
      elegant: { name: "Élégance Blanche", formula: { jasmine: 4, sandalwood: 3, white_flowers: 2, bergamot: 1 } },
      fresh: { name: "L'Eau Fraîche", formula: { bergamot: 4, aquatic: 3, pear: 2, green_tea: 1 } },
      mysterious: { name: "Ombre Mystère", formula: { dark_oud: 4, incense: 3, spices: 2, patchouli: 1 } },
      seductive: { name: "Élixir Charnel", formula: { chocolate: 4, caramel: 3, vanilla: 2, honey: 1 } },
      signature: { name: "SERAN Or", formula: { golden_oud: 4, amber: 3, bergamot: 2, sandalwood: 1 } }
    };

    // Current selection formula state: note_id -> level (0 to 4)
    let formula = {};
    Object.keys(INGREDIENTS).forEach(k => formula[k] = 0);

    let activeCategory = 'sweet';

    // DOM Elements
    const miniGrid = document.querySelector('#ingredients-mini-grid');
    const categoriesContainer = document.querySelector('#ingredient-categories');
    const nameInput = document.querySelector('#creation-name-input');
    const priceList = document.querySelector('#price-breakdown-list');
    const warningMsg = document.querySelector('#mix-warning-msg');
    
    const btnAddWishlist = document.querySelector('#btn-add-creation-wishlist');
    const btnAddCart = document.querySelector('#btn-add-creation-cart');
    
    const creationsPanel = document.querySelector('#creations-board-panel');
    const creationsList = document.querySelector('#saved-creations-list');

    const dnaFills = {
      luxury: document.querySelector('#dna-fill-luxury'),
      uniqueness: document.querySelector('#dna-fill-uniqueness'),
      masculinity: document.querySelector('#dna-fill-masculinity'),
      femininity: document.querySelector('#dna-fill-femininity'),
      harmony: document.querySelector('#dna-fill-harmony')
    };

    const dnaVals = {
      luxury: document.querySelector('#dna-val-luxury'),
      uniqueness: document.querySelector('#dna-val-uniqueness'),
      masculinity: document.querySelector('#dna-val-masculinity'),
      femininity: document.querySelector('#dna-val-femininity'),
      harmony: document.querySelector('#dna-val-harmony')
    };

    // Render Compact Mini Cards for Active Category
    function renderMiniCards() {
      if (!miniGrid) return;
      
      const filteredKeys = Object.keys(INGREDIENTS).filter(k => INGREDIENTS[k].category === activeCategory);
      miniGrid.innerHTML = '';

      filteredKeys.forEach(k => {
        const ing = INGREDIENTS[k];
        const activeLevel = formula[k];
        const isActive = activeLevel > 0;
        
        const cardHtml = `
          <div class="mini-ingredient-card ${isActive ? 'active' : ''}" data-id="${ing.id}">
            <div class="mini-card-img-wrapper">
              <img src="${INGREDIENT_IMAGES[ing.id]}" class="mini-card-img" alt="${ing.name}">
            </div>
            <div class="mini-card-info">
              <span class="mini-card-name">${ing.name}</span>
              <span class="mini-card-label">${ing.label}</span>
              <div class="mini-card-intensity">
                <div class="intensity-gem ${activeLevel >= 1 ? 'active' : ''}" data-level="1" title="Subtle Strength"></div>
                <div class="intensity-gem ${activeLevel >= 2 ? 'active' : ''}" data-level="2" title="Moderate Strength"></div>
                <div class="intensity-gem ${activeLevel >= 3 ? 'active' : ''}" data-level="3" title="Signature Strength"></div>
                <div class="intensity-gem ${activeLevel >= 4 ? 'active' : ''}" data-level="4" title="Intense Aura"></div>
              </div>
            </div>
          </div>
        `;
        miniGrid.insertAdjacentHTML('beforeend', cardHtml);
      });

      // Bind Clicks on Intensity Gems inside mini cards
      miniGrid.querySelectorAll('.intensity-gem').forEach(gem => {
        gem.addEventListener('click', (e) => {
          e.stopPropagation();
          const card = e.target.closest('.mini-ingredient-card');
          const noteId = card.dataset.id;
          const clickedLevel = parseInt(e.target.dataset.level);
          
          // Toggle level
          const currentLevel = formula[noteId];
          const newLevel = currentLevel === clickedLevel ? 0 : clickedLevel;
          
          adjustFormulaLevel(noteId, newLevel, card);
        });
      });
    }

    // Enforce Max 100% total blend limit automatically
    function adjustFormulaLevel(noteId, targetLevel, cardElement) {
      // Calculate current sum excluding this note
      let sum = 0;
      Object.keys(formula).forEach(k => {
        if (k !== noteId) sum += formula[k] * 10;
      });
      
      const targetPct = targetLevel * 10;
      
      if (sum + targetPct > 100) {
        // Exceeds 100%! Auto-cap to the maximum remaining percentage
        const remainingPct = 100 - sum;
        const cappedLevel = Math.floor(remainingPct / 10);
        formula[noteId] = cappedLevel;
        if (cappedLevel > 0) {
          showToast(`Formula capped at 100% limit. Adjusted ${INGREDIENTS[noteId].name} to +${'+'.repeat(cappedLevel - 1)}`);
        } else {
          showToast(`Formula at 100% limit. Please lower another note first.`);
        }
      } else {
        formula[noteId] = targetLevel;
      }

      // If intensity was increased, trigger flying entry animation
      if (formula[noteId] > 0 && formula[noteId] !== (formula[noteId] === targetLevel ? 0 : targetLevel) && cardElement) {
        triggerVesselTransition(noteId, cardElement);
      }

      updateLabUI();
    }

    // Flying particle entry transition from card to vessel
    function triggerVesselTransition(noteId, card) {
      const img = card.querySelector('.mini-card-img-wrapper');
      const vessel = document.querySelector('#crystal-perfume-vessel');
      if (!img || !vessel) return;
      
      const startRect = img.getBoundingClientRect();
      const endRect = vessel.getBoundingClientRect();
      
      const scrollX = window.scrollX || window.pageXOffset;
      const scrollY = window.scrollY || window.pageYOffset;
      
      const particleSym = INGREDIENTS[noteId].particle;
      const particleColor = INGREDIENTS[noteId].color;
      
      // Spawn 3 flying particles
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const p = document.createElement('div');
          p.className = 'traveling-particle';
          p.textContent = particleSym;
          p.style.left = `${startRect.left + startRect.width / 2 + scrollX - 12}px`;
          p.style.top = `${startRect.top + startRect.height / 2 + scrollY - 12}px`;
          p.style.transform = 'scale(0.5)';
          p.style.opacity = '1';
          document.body.appendChild(p);
          
          // Slide & scale to vessel center
          setTimeout(() => {
            const spreadX = (Math.random() - 0.5) * 40;
            const spreadY = (Math.random() - 0.5) * 50;
            p.style.left = `${endRect.left + endRect.width / 2 + scrollX + spreadX}px`;
            p.style.top = `${endRect.top + endRect.height / 2 + scrollY + spreadY}px`;
            p.style.transform = 'scale(1.4)';
            
            // Fade and dissolve inside vessel
            setTimeout(() => {
              p.style.opacity = '0';
              setTimeout(() => p.remove(), 800);
              
              // Trigger bottle reaction (pulse, glow, burst)
              vessel.classList.remove('pulse-reaction');
              void vessel.offsetWidth; // trigger reflow
              vessel.classList.add('pulse-reaction');
              
              // Call canvas burst
              if (window.triggerCanvasBurst) {
                window.triggerCanvasBurst(particleColor);
              }
            }, 850);
          }, 50);
        }, i * 180);
      }
    }

    // Bind category tabs switches
    if (categoriesContainer) {
      categoriesContainer.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          categoriesContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');
          activeCategory = e.target.dataset.category;
          renderMiniCards();
        });
      });
    }

    // Bind Quick Start Signature Preset pills
    document.querySelectorAll('.btn-qs').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const presetKey = e.target.dataset.preset;
        const preset = PRESETS[presetKey];
        if (!preset) return;
        
        // Reset all levels
        Object.keys(formula).forEach(k => formula[k] = 0);
        
        // Load preset levels
        Object.keys(preset.formula).forEach(k => {
          formula[k] = preset.formula[k];
        });
        
        // Update signature name input
        if (nameInput) {
          nameInput.value = preset.name;
          nameInput.dispatchEvent(new Event('input'));
        }

        // Set active preset button styling
        document.querySelectorAll('.btn-qs').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        // Visual fly effect simulation
        const vessel = document.querySelector('#crystal-perfume-vessel');
        if (vessel) {
          const vRect = vessel.getBoundingClientRect();
          const scrollX = window.scrollX || window.pageXOffset;
          const scrollY = window.scrollY || window.pageYOffset;
          
          vessel.classList.remove('pulse-reaction');
          void vessel.offsetWidth; // trigger reflow
          vessel.classList.add('pulse-reaction');
          
          Object.keys(preset.formula).forEach((k, idx) => {
            const particle = INGREDIENTS[k].particle;
            const particleColor = INGREDIENTS[k].color;
            
            // Spawn float particles around vessel
            for(let i=0; i<3; i++) {
              setTimeout(() => {
                const p = document.createElement('div');
                p.className = 'traveling-particle';
                p.textContent = particle;
                p.style.left = `${vRect.left + vRect.width/2 + scrollX + (Math.random()-0.5)*120}px`;
                p.style.top = `${vRect.top + vRect.height/2 + scrollY + (Math.random()-0.5)*140}px`;
                p.style.transform = 'scale(0.1)';
                p.style.opacity = '0';
                document.body.appendChild(p);
                setTimeout(() => {
                  p.style.opacity = '1';
                  p.style.transform = 'scale(1.2)';
                  
                  if (window.triggerCanvasBurst) {
                    window.triggerCanvasBurst(particleColor);
                  }
                  
                  setTimeout(() => {
                    p.style.opacity = '0';
                    setTimeout(() => p.remove(), 500);
                  }, 600);
                }, 50);
              }, idx * 100);
            }
          });
        }
        
        updateLabUI();
      });
    });

    // Handle Naming label changes
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        // Enforce max lengths or trigger cleanups if needed
      });
    }

    // Dynamic calculations (DNA and Pricing)
    function updateLabUI() {
      renderMiniCards();
      
      const sum = Object.values(formula).reduce((a, b) => a + b, 0) * 10; // 0% to 100%
      
      // Warning & Button enforcement
      if (sum === 100) {
        if (btnAddWishlist) {
          btnAddWishlist.disabled = false;
          btnAddWishlist.style.opacity = '1';
        }
        if (btnAddCart) {
          btnAddCart.disabled = false;
          btnAddCart.style.opacity = '1';
        }
        if (warningMsg) warningMsg.style.display = 'none';
      } else {
        if (btnAddWishlist) {
          btnAddWishlist.disabled = true;
          btnAddWishlist.style.opacity = '0.5';
        }
        if (btnAddCart) {
          btnAddCart.disabled = true;
          btnAddCart.style.opacity = '0.5';
        }
        if (warningMsg) {
          warningMsg.style.display = 'block';
          warningMsg.textContent = sum > 0 ? `Balance formula to 100% (${sum}% active).` : "Add ingredients to complete your formula.";
        }
      }

      // 1. Live Perfume DNA Calculations
      let dna = { luxury: 0, uniqueness: 0, masculinity: 0, femininity: 0, harmony: 0 };
      let totalWeight = 0;
      
      Object.keys(formula).forEach(k => {
        const level = formula[k];
        if (level > 0) {
          const ing = INGREDIENTS[k];
          dna.luxury += ing.dna.luxury * level;
          dna.uniqueness += ing.dna.uniqueness * level;
          dna.masculinity += ing.dna.masculinity * level;
          dna.femininity += ing.dna.femininity * level;
          totalWeight += level;
        }
      });
      
      if (totalWeight > 0) {
        dna.luxury = Math.round(dna.luxury / totalWeight);
        dna.uniqueness = Math.round(dna.uniqueness / totalWeight);
        dna.masculinity = Math.round(dna.masculinity / totalWeight);
        dna.femininity = Math.round(dna.femininity / totalWeight);
        
        // Dynamic harmony calculation: blends of 3-4 notes are optimal. 
        // Single note dominance is lower. Too many ingredients degrades harmony.
        const activeCount = Object.values(formula).filter(v => v > 0).length;
        let harmonyScore = 95;
        if (activeCount === 1) harmonyScore = 75;
        else if (activeCount === 2) harmonyScore = 88;
        else if (activeCount === 3) harmonyScore = 96;
        else if (activeCount === 4) harmonyScore = 98;
        else if (activeCount >= 5) harmonyScore = 90 - (activeCount * 2);
        
        dna.harmony = Math.max(50, Math.min(99, harmonyScore));
      } else {
        // Empty bottle fallback - all 0%!
        dna = { luxury: 0, uniqueness: 0, masculinity: 0, femininity: 0, harmony: 0 };
      }
      
      // Animate progress meters and text values
      Object.keys(dna).forEach(key => {
        if (dnaFills[key]) {
          dnaFills[key].style.width = `${dna[key]}%`;
        }
        if (dnaVals[key]) {
          animateValue(dnaVals[key], parseInt(dnaVals[key].textContent) || 0, dna[key], '%');
        }
      });

      // 2. Pricing Breakdown Updates
      let breakdownHtml = `<div class="price-item"><span>Base Bottle (50ml EDP)</span><span>₹2,999</span></div>`;
      let noteSumPrice = 0;
      
      Object.keys(formula).forEach(k => {
        const level = formula[k];
        if (level > 0) {
          const cost = level * INGREDIENTS[k].cost;
          noteSumPrice += cost;
          breakdownHtml += `<div class="price-item"><span>${INGREDIENTS[k].name} (+${'+'.repeat(level-1)})</span><span>+₹${cost}</span></div>`;
        }
      });
      
      let blendFee = 0;
      if (totalWeight > 0) {
        blendFee = 500;
        breakdownHtml += `<div class="price-item"><span>Atelier Blend Fee</span><span>+₹${blendFee}</span></div>`;
      }
      
      const totalPrice = 2999 + noteSumPrice + blendFee;
      breakdownHtml += `<div class="price-item total"><span>Total Creation Cost</span><span id="price-val-total">₹${totalPrice.toLocaleString('en-IN')}</span></div>`;
      
      if (priceList) {
        priceList.innerHTML = breakdownHtml;
      }
    }

    // Number counter animation helper
    function animateValue(obj, start, end, suffix) {
      if (isNaN(start) || isNaN(end)) {
        obj.textContent = (isNaN(end) ? 0 : end) + suffix;
        return;
      }
      if (start === end) {
        obj.textContent = end + suffix;
        return;
      }
      if (obj._counterTimer) {
        clearInterval(obj._counterTimer);
      }
      let range = end - start;
      let current = start;
      let increment = end > start ? 1 : -1;
      let stepTime = Math.abs(Math.floor(400 / range)) || 10;
      
      obj._counterTimer = setInterval(() => {
        current += increment;
        obj.textContent = current + suffix;
        if (current === end) {
          clearInterval(obj._counterTimer);
          obj._counterTimer = null;
        }
      }, stepTime);
    }

    // 3. ESSENCE VESSEL CANVAS RENDERING LOOP (60 FPS)
    const vesselCanvas = document.querySelector('#vessel-essence-canvas');
    if (vesselCanvas) {
      const vCtx = vesselCanvas.getContext('2d');
      let wTime = 0;
      let internalParticles = [];
      let lastTotalWeight = 0;
      
      function resizeVesselCanvas() {
        vesselCanvas.width = 280;
        vesselCanvas.height = 280;
      }
      resizeVesselCanvas();
      
      // Vessel internal rendering particle class
      class VesselParticle {
        constructor(type, x, y, color) {
          this.type = type; // 'sparkle', 'dust', 'wisp', 'burst'
          this.x = x;
          this.y = y;
          this.color = color;
          this.reset(true);
        }
        reset(init = false) {
          if (this.type === 'burst') {
            this.x = 140 + (Math.random() - 0.5) * 15;
            this.y = 110 + Math.random() * 8;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = Math.random() * 1.8 + 0.8;
            this.alpha = 1.0;
            this.size = Math.random() * 3.5 + 1.5;
            this.decay = Math.random() * 0.012 + 0.012;
          } else {
            // Ambient particles (rise up from the liquid)
            this.x = 85 + Math.random() * 110;
            this.y = init ? (115 + Math.random() * 105) : (210 + Math.random() * 10);
            this.vy = -(Math.random() * 0.35 + 0.12);
            this.vx = (Math.random() - 0.5) * 0.22;
            this.alpha = Math.random() * 0.6 + 0.1;
            this.size = Math.random() * 2 + 1;
            
            if (this.type === 'wisp') {
              this.size = Math.random() * 1.2 + 1.2;
              this.wispPhase = Math.random() * Math.PI * 2;
              this.wispSpeed = Math.random() * 0.025 + 0.015;
            }
          }
        }
        update(liquidTop) {
          if (this.type === 'burst') {
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.decay;
            if (this.y > liquidTop) {
              this.vy *= 0.95;
              this.vx *= 0.95;
            }
            if (this.alpha <= 0 || this.y > 220 || this.x < 76 || this.x > 204) {
              this.alpha = 0; // ready to remove
            }
          } else {
            this.y += this.vy;
            this.x += this.vx;
            if (this.type === 'wisp') {
              this.wispPhase += this.wispSpeed;
              this.x += Math.sin(this.wispPhase) * 0.25;
            }
            
            // Fade out when entering the neck/cap area
            if (this.y < 110) {
              this.alpha -= 0.006;
            }
            if (this.y < 45 || this.x < 70 || this.x > 210 || this.alpha <= 0) {
              this.reset(false);
            }
          }
        }
        draw() {
          vCtx.save();
          vCtx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
          
          if (this.type === 'sparkle') {
            vCtx.fillStyle = '#ffffff';
            vCtx.shadowColor = this.color;
            vCtx.shadowBlur = 6;
            // Draw small 4-point star
            vCtx.beginPath();
            vCtx.moveTo(this.x, this.y - this.size * 2);
            vCtx.lineTo(this.x + this.size/2, this.y - this.size/2);
            vCtx.lineTo(this.x + this.size * 2, this.y);
            vCtx.lineTo(this.x + this.size/2, this.y + this.size/2);
            vCtx.lineTo(this.x, this.y + this.size * 2);
            vCtx.lineTo(this.x - this.size/2, this.y + this.size/2);
            vCtx.lineTo(this.x - this.size * 2, this.y);
            vCtx.lineTo(this.x - this.size/2, this.y - this.size/2);
            vCtx.closePath();
            vCtx.fill();
          } else if (this.type === 'wisp') {
            vCtx.strokeStyle = this.color;
            vCtx.lineWidth = this.size;
            vCtx.globalAlpha = this.alpha * 0.55;
            vCtx.beginPath();
            vCtx.moveTo(this.x, this.y);
            vCtx.bezierCurveTo(
              this.x + Math.sin(this.y * 0.04) * 6, this.y - 8,
              this.x - Math.sin(this.y * 0.04) * 6, this.y - 16,
              this.x, this.y - 24
            );
            vCtx.stroke();
          } else if (this.type === 'burst') {
            vCtx.fillStyle = this.color;
            vCtx.shadowColor = '#ffffff';
            vCtx.shadowBlur = 4;
            vCtx.beginPath();
            vCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            vCtx.fill();
          } else {
            // Luminous dust
            vCtx.fillStyle = this.color;
            vCtx.beginPath();
            vCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            vCtx.fill();
          }
          vCtx.restore();
        }
      }

      // Trigger canvas particle burst inside the liquid
      window.triggerCanvasBurst = function(colorStr) {
        // Spawn 15 burst particles from neck drifting down
        for (let i = 0; i < 15; i++) {
          internalParticles.push(new VesselParticle('burst', 140, 110, colorStr));
        }
      };

      function updateParticlePool(avgR, avgG, avgB) {
        let activeNotes = Object.keys(formula).filter(k => formula[k] > 0);
        let total = Object.values(formula).reduce((a, b) => a + b, 0);
        
        if (total !== lastTotalWeight) {
          lastTotalWeight = total;
          
          // Clear only ambient particles (leave active bursts)
          internalParticles = internalParticles.filter(p => p.type === 'burst');
          
          if (total === 0) return;
          
          const blendedColor = `rgba(${avgR}, ${avgG}, ${avgB}, 0.5)`;
          
          // Spawn general sparkles
          const sparkleCount = 6 + total * 1.5;
          for (let i = 0; i < sparkleCount; i++) {
            internalParticles.push(new VesselParticle('sparkle', 0, 0, blendedColor));
          }
          
          // Spawn dust particles
          const dustCount = 8 + total * 2;
          for (let i = 0; i < dustCount; i++) {
            const randNote = activeNotes[Math.floor(Math.random() * activeNotes.length)];
            const color = INGREDIENTS[randNote] ? INGREDIENTS[randNote].color : blendedColor;
            internalParticles.push(new VesselParticle('dust', 0, 0, color));
          }
          
          // Spawn wisps
          const wispCount = 2 + Math.floor(total / 2);
          for (let i = 0; i < wispCount; i++) {
            const randNote = activeNotes[Math.floor(Math.random() * activeNotes.length)];
            const color = INGREDIENTS[randNote] ? INGREDIENTS[randNote].color : blendedColor;
            internalParticles.push(new VesselParticle('wisp', 0, 0, color));
          }
        }
      }

      function drawSignatureBottle(ctx, r, g, b, sum) {
        ctx.save();
        
        // 1. Ambient Bottle Aura Glow (behind bottle)
        if (sum > 0) {
          const intensity = Math.min(0.65, 0.18 + (sum / 100) * 0.47);
          const glowRad = ctx.createRadialGradient(140, 160, 10, 140, 160, 115);
          glowRad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${intensity})`);
          glowRad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${intensity * 0.45})`);
          glowRad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = glowRad;
          ctx.beginPath();
          ctx.arc(140, 160, 115, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. BOTTLE CAP (Rose Gold)
        const capGrad = ctx.createLinearGradient(115, 0, 165, 0);
        capGrad.addColorStop(0, '#b76e79'); // Rose gold dark
        capGrad.addColorStop(0.35, '#f3d3c4'); // Rose gold highlight
        capGrad.addColorStop(0.7, '#e5b4a2'); // Rose gold base
        capGrad.addColorStop(1, '#9c5460'); // Rose gold shadow
        
        ctx.fillStyle = capGrad;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(115, 35, 50, 30, [8, 8, 2, 2]);
        } else {
          ctx.rect(115, 35, 50, 30);
        }
        ctx.fill();
        
        // Cap highlight line
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(117, 43);
        ctx.lineTo(163, 43);
        ctx.stroke();

        // 3. COLLAR / NECK (Champagne Gold)
        const neckGrad = ctx.createLinearGradient(125, 0, 155, 0);
        neckGrad.addColorStop(0, '#aa7c11'); // Dark gold
        neckGrad.addColorStop(0.3, '#f3e5ab'); // Light highlight
        neckGrad.addColorStop(0.7, '#d4af37'); // Classic gold
        neckGrad.addColorStop(1, '#8c6409'); // Dark shadow
        
        ctx.fillStyle = neckGrad;
        ctx.beginPath();
        ctx.rect(125, 65, 30, 10);
        ctx.fill();
        
        // 4. BOTTLE BODY OUTER CONTOUR (Crystal Glass)
        ctx.beginPath();
        ctx.moveTo(125, 75); 
        ctx.bezierCurveTo(90, 75, 60, 85, 60, 95); 
        ctx.lineTo(60, 235); 
        ctx.bezierCurveTo(60, 245, 70, 245, 80, 245); 
        ctx.lineTo(200, 245); 
        ctx.bezierCurveTo(210, 245, 220, 245, 220, 235); 
        ctx.lineTo(220, 95); 
        ctx.bezierCurveTo(220, 85, 190, 75, 155, 75); 
        ctx.closePath();
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fill();

        // 5. INNER CHAMBER (Liquid cavity)
        const innerPath = new Path2D();
        innerPath.moveTo(130, 110);
        innerPath.lineTo(76, 110);
        innerPath.lineTo(76, 212);
        innerPath.bezierCurveTo(76, 220, 84, 220, 92, 220);
        innerPath.lineTo(188, 220);
        innerPath.bezierCurveTo(196, 220, 204, 220, 204, 212);
        innerPath.lineTo(204, 110);
        innerPath.closePath();

        // 6. DRAW LIQUID (Clipped to Inner Chamber)
        if (sum > 0) {
          ctx.save();
          ctx.clip(innerPath);
          
          const liquidHeight = (sum / 100) * 105;
          const liquidTop = 220 - liquidHeight;
          
          // Draw wave surface
          ctx.beginPath();
          ctx.moveTo(70, 230);
          for (let x = 70; x <= 210; x++) {
            const waveY = liquidTop + Math.sin(x * 0.05 + wTime) * 3;
            ctx.lineTo(x, waveY);
          }
          ctx.lineTo(210, 230);
          ctx.closePath();
          
          const liqGrad = ctx.createLinearGradient(140, liquidTop, 140, 220);
          liqGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.5)`);
          liqGrad.addColorStop(1, `rgba(${Math.max(0, r - 30)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 30)}, 0.8)`);
          
          ctx.fillStyle = liqGrad;
          ctx.fill();
          
          // Draw top surface light wave highlight
          ctx.beginPath();
          ctx.moveTo(70, 230);
          for (let x = 70; x <= 210; x++) {
            const waveY = liquidTop + Math.sin(x * 0.08 - wTime * 0.65) * 2 + 1.5;
            ctx.lineTo(x, waveY);
          }
          ctx.lineTo(210, 230);
          ctx.closePath();
          ctx.fillStyle = `rgba(${Math.min(255, r + 45)}, ${Math.min(255, g + 45)}, ${Math.min(255, b + 45)}, 0.3)`;
          ctx.fill();
          
          ctx.restore();
        }

        // 7. BOTTLE DETAILS, STROKES & HIGHLIGHTS
        // Crystal border outline
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        
        // Inner cavity outline
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = 1.5;
        ctx.stroke(innerPath);

        // Bottom glass layers reflection strokes
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(75, 230);
        ctx.lineTo(205, 230);
        ctx.moveTo(85, 237);
        ctx.lineTo(195, 237);
        ctx.stroke();

        // 3D Glass side highlights
        const glassReflect = ctx.createLinearGradient(60, 0, 220, 0);
        glassReflect.addColorStop(0, 'rgba(255,255,255,0.4)');
        glassReflect.addColorStop(0.06, 'rgba(255,255,255,0.05)');
        glassReflect.addColorStop(0.94, 'rgba(255,255,255,0.05)');
        glassReflect.addColorStop(1, 'rgba(255,255,255,0.45)');
        
        ctx.fillStyle = glassReflect;
        ctx.beginPath();
        ctx.moveTo(125, 75);
        ctx.bezierCurveTo(90, 75, 60, 85, 60, 95);
        ctx.lineTo(60, 235);
        ctx.bezierCurveTo(60, 245, 70, 245, 80, 245);
        ctx.lineTo(200, 245);
        ctx.bezierCurveTo(210, 245, 220, 245, 220, 235);
        ctx.lineTo(220, 95);
        ctx.bezierCurveTo(220, 85, 190, 75, 155, 75);
        ctx.closePath();
        ctx.fill();

        // Diagonal lighting reflect strip
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.beginPath();
        ctx.moveTo(90, 78);
        ctx.lineTo(125, 78);
        ctx.lineTo(68, 244);
        ctx.lineTo(62, 244);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.beginPath();
        ctx.moveTo(180, 82);
        ctx.lineTo(195, 82);
        ctx.lineTo(145, 244);
        ctx.lineTo(135, 244);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      function renderVesselCanvasFrame() {
        vCtx.clearRect(0, 0, vesselCanvas.width, vesselCanvas.height);
        
        const sum = Object.values(formula).reduce((a, b) => a + b, 0) * 10;
        
        // Color blending calculations
        let rSum = 0, gSum = 0, bSum = 0;
        let weightSum = 0;
        
        Object.keys(formula).forEach(k => {
          const level = formula[k];
          if (level > 0) {
            const colorStr = INGREDIENTS[k].color;
            const matches = colorStr.match(/\d+/g);
            if (matches && matches.length >= 3) {
              rSum += parseInt(matches[0]) * level;
              gSum += parseInt(matches[1]) * level;
              bSum += parseInt(matches[2]) * level;
              weightSum += level;
            }
          }
        });
        
        const avgR = weightSum > 0 ? Math.round(rSum / weightSum) : 243;
        const avgG = weightSum > 0 ? Math.round(gSum / weightSum) : 229;
        const avgB = weightSum > 0 ? Math.round(bSum / weightSum) : 171; // Defaults to champagne tone
        
        updateParticlePool(avgR, avgG, avgB);
        wTime += 0.045;
        
        // 1. Draw the ambient/back-side particles
        const liquidHeight = (sum / 100) * 105;
        const liquidTop = 220 - liquidHeight;
        
        internalParticles.forEach(p => {
          p.update(liquidTop);
          p.draw();
        });
        
        // 2. Draw the Signature Bottle vector graphic
        drawSignatureBottle(vCtx, avgR, avgG, avgB, sum);
        
        // 3. Keep internal particles list clean (remove finished bursts)
        internalParticles = internalParticles.filter(p => p.type !== 'burst' || p.alpha > 0);
        
        // 4. Update the visual pulse glow of the wrapper block
        const pulseGlow = document.querySelector('.vessel-pulse-glow');
        if (pulseGlow) {
          if (sum > 0) {
            pulseGlow.style.background = `radial-gradient(circle, rgba(${avgR}, ${avgG}, ${avgB}, 0.35) 0%, rgba(253, 246, 236, 0) 70%)`;
          } else {
            pulseGlow.style.background = 'radial-gradient(circle, rgba(197, 168, 128, 0.15) 0%, rgba(253, 246, 236, 0) 70%)';
          }
        }
        
        requestAnimationFrame(renderVesselCanvasFrame);
      }
      
      renderVesselCanvasFrame();
      window.addEventListener('resize', resizeVesselCanvas);
    }

    // 4. SAVE CREATION & MY CREATIONS SYSTEM
    function getCreationFormulaString() {
      return Object.keys(formula)
        .filter(k => formula[k] > 0)
        .map(k => `${INGREDIENTS[k].name} (${formula[k]*10}%)`)
        .join(', ');
    }

    function calculateTotalBespokePrice() {
      let notesCost = 0;
      Object.keys(formula).forEach(k => {
        notesCost += formula[k] * INGREDIENTS[k].cost;
      });
      return 2999 + notesCost + 500; // base + notes + blending
    }

    // Render Saved Creations in the Collection Board
    function renderSavedCreations() {
      const saved = JSON.parse(localStorage.getItem('seran_custom_creations')) || [];
      if (!creationsList || !creationsPanel) return;
      
      if (saved.length === 0) {
        creationsPanel.style.display = 'none';
        return;
      }
      
      creationsPanel.style.display = 'block';
      creationsList.innerHTML = '';
      
      saved.forEach(c => {
        const rowHtml = `
          <div class="creation-row" id="creation-item-${c.id}">
            <div class="creation-info">
              <span class="creation-name">${c.name}</span>
              <span class="creation-meta">${c.formulaDesc}</span>
            </div>
            <div class="creation-actions">
              <span class="creation-price">₹${c.price.toLocaleString('en-IN')}</span>
              <button class="add-cart-link" onclick="addSavedCreationToCart('${c.id}')" style="border:none; background:none; padding:0; cursor:pointer;">Add to Cart</button>
              <button class="btn-creation-del" onclick="deleteSavedCreation('${c.id}')">Delete</button>
            </div>
          </div>
        `;
        creationsList.insertAdjacentHTML('beforeend', rowHtml);
      });
    }

    // Bind Add to Wishlist button click
    if (btnAddWishlist) {
      btnAddWishlist.addEventListener('click', () => {
        const sum = Object.values(formula).reduce((a, b) => a + b, 0) * 10;
        if (sum !== 100) return;
        
        const name = nameInput.value.trim() || "Bespoke Scent";
        const priceVal = calculateTotalBespokePrice();
        const formulaDesc = getCreationFormulaString();
        
        const customFragranceItem = {
          id: 'custom_' + Date.now(),
          name: name,
          category: "Signature Lab™",
          price: priceVal,
          image: "assets/images/perfume_gold.png",
          notes: formulaDesc,
          description: `Bespoke fragrance: ${formulaDesc}`
        };
        
        toggleWishlist(customFragranceItem);
        openDrawer(wishlistDrawer);
      });
    }

    // Add current active mix directly to Cart
    if (btnAddCart) {
      btnAddCart.addEventListener('click', () => {
        const sum = Object.values(formula).reduce((a, b) => a + b, 0) * 10;
        if (sum !== 100) return;
        
        const name = nameInput.value.trim() || "Bespoke Scent";
        const priceVal = calculateTotalBespokePrice();
        const formulaDesc = getCreationFormulaString();
        
        const customFragranceItem = {
          id: 'custom_' + Date.now(),
          name: name,
          category: "Signature Lab™",
          price: priceVal,
          image: "assets/images/perfume_gold.png",
          notes: formulaDesc,
          description: `Bespoke fragrance: ${formulaDesc}`
        };
        
        addToCart(customFragranceItem);
      });
    }

    // Initial load
    updateLabUI();
  }

  /* ==========================================================================
     DYNAMIC PRODUCTS GRID & FEATURED CREATIONS
     ========================================================================== */
  function renderFeaturedProducts() {
    const featuredGrid = document.querySelector('#products .products-grid');
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = '';
    
    // Select 9 products to show in the featured grid
    const idsToShow = [3, 5, 9, 10, 4, 15, 2, 1, 22];
    const featuredProducts = PRODUCTS.filter(p => idsToShow.includes(p.id));
    
    featuredProducts.forEach(prod => {
      const cardHtml = `
        <div class="product-card" data-id="${prod.id}">
          <button class="wishlist-toggle-btn" data-id="${prod.id}" onclick="event.stopPropagation(); toggleWishlist(${prod.id})" aria-label="Add to wishlist">
            <svg viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </button>
          <div class="product-media" onclick="openProductDetails(${prod.id})">
            <img class="product-img" src="${prod.image}" alt="${prod.name}">
          </div>
          <div class="product-info">
            <span class="product-category">${prod.category}</span>
            <h3 class="product-title" onclick="openProductDetails(${prod.id})">${prod.name}</h3>
            <p class="product-desc">${prod.description}</p>
            <div class="product-notes">
              Notes: <span>${prod.notes}</span>
            </div>
            <div class="product-footer">
              <span class="product-price">$${prod.price.toFixed(2)}</span>
              <div class="product-card-actions">
                <button class="btn-view-details" onclick="openProductDetails(${prod.id})">View Details</button>
                <button class="btn-add-to-cart" onclick="addToCart(${prod.id})">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                  </svg>
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      featuredGrid.insertAdjacentHTML('beforeend', cardHtml);
    });
  }

  /* ==========================================================================
     DEDICATED COLLECTION PAGE NAVIGATION
     ========================================================================== */
  window.openCollectionPage = function(categoryName) {
    const mainContent = document.querySelector('#main-homepage-content');
    const colPage = document.querySelector('#collection-page');
    const colTitle = document.querySelector('#col-page-title');
    const colDesc = document.querySelector('#col-page-desc');
    const colGrid = document.querySelector('#collection-products-grid');
    
    if (!mainContent || !colPage || !colGrid) return;
    
    colTitle.textContent = categoryName;
    
    let descText = "";
    if (categoryName.includes("Women")) {
      descText = "A delicate, romantic whisper of silk and velvet floral notes, capturing modern feminine sophistication.";
    } else if (categoryName.includes("Men")) {
      descText = "Bold, woody, and prestigious compositions designed for the modern gentleman of refined taste.";
    } else if (categoryName.includes("Unisex")) {
      descText = "Fresh, modern, and versatile aromatic blends crafted to transcend traditional boundaries.";
    } else if (categoryName.includes("Oud")) {
      descText = "Majestic, deep agarwood blends inspired by Middle Eastern heritage and royal prestige.";
    } else if (categoryName.includes("Limited")) {
      descText = "Exclusive, rare master-blends created in highly numbered batches for the true collector.";
    }
    colDesc.textContent = descText;
    
    const filtered = PRODUCTS.filter(p => p.category === categoryName);
    
    colGrid.innerHTML = '';
    filtered.forEach(prod => {
      const cardHtml = `
        <div class="product-card" data-id="${prod.id}">
          <button class="wishlist-toggle-btn" data-id="${prod.id}" onclick="event.stopPropagation(); toggleWishlist(${prod.id})" aria-label="Add to wishlist">
            <svg viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </button>
          <div class="product-media" onclick="openProductDetails(${prod.id})">
            <img class="product-img" src="${prod.image}" alt="${prod.name}">
          </div>
          <div class="product-info">
            <span class="product-category">${prod.category}</span>
            <h3 class="product-title" onclick="openProductDetails(${prod.id})">${prod.name}</h3>
            <p class="product-desc">${prod.description}</p>
            <div class="product-notes">
              Notes: <span>${prod.notes}</span>
            </div>
            <div class="product-footer">
              <span class="product-price">$${prod.price.toFixed(2)}</span>
              <div class="product-card-actions">
                <button class="btn-view-details" onclick="openProductDetails(${prod.id})">View Details</button>
                <button class="btn-add-to-cart" onclick="addToCart(${prod.id})">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                  </svg>
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      colGrid.insertAdjacentHTML('beforeend', cardHtml);
    });
    
    mainContent.style.display = 'none';
    colPage.style.display = 'block';
    
    updateProductCardHearts();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  window.closeCollectionPage = function() {
    const mainContent = document.querySelector('#main-homepage-content');
    const colPage = document.querySelector('#collection-page');
    if (!mainContent || !colPage) return;
    
    colPage.style.display = 'none';
    mainContent.style.display = 'block';
    
    updateProductCardHearts();
    const collectionsSection = document.querySelector('#collections');
    if (collectionsSection) {
      collectionsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Nav link safety: intercept click on any nav links and logo while in subpage view
  document.querySelectorAll('.nav-link, .mobile-menu-link, .logo, .footer-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const colPage = document.querySelector('#collection-page');
        const mainContent = document.querySelector('#main-homepage-content');
        if (colPage && colPage.style.display === 'block') {
          colPage.style.display = 'none';
          mainContent.style.display = 'block';
          closeAllDrawers();
        }
      }
    });
  });

  /* ==========================================================================
     PRODUCT DETAIL MODAL LOGIC
     ========================================================================== */
  const productModal = document.querySelector('#product-modal');
  const modalImg = document.querySelector('#modal-product-img');
  const modalCat = document.querySelector('#modal-product-cat');
  const modalTitle = document.querySelector('#modal-product-title');
  const modalPrice = document.querySelector('#modal-product-price');
  const modalDesc = document.querySelector('#modal-product-desc');
  const modalNotes = document.querySelector('#modal-product-notes');
  const modalAddCartBtn = document.querySelector('#modal-add-to-cart-btn');
  const modalAddWishlistBtn = document.querySelector('#modal-add-to-wishlist-btn');

  let currentModalProductId = null;

  window.openProductDetails = function(id) {
    const prod = PRODUCTS.find(p => p.id === id);
    if (!prod) return;

    currentModalProductId = id;
    modalImg.src = prod.image;
    modalImg.alt = prod.name;
    modalCat.textContent = prod.category;
    modalTitle.textContent = prod.name;
    modalPrice.textContent = `$${prod.price.toFixed(2)}`;
    modalDesc.textContent = prod.description;
    modalNotes.textContent = prod.notes;

    updateModalWishlistBtn();

    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.updateModalWishlistBtn = function() {
    if (!modalAddWishlistBtn || !currentModalProductId) return;
    const exists = wishlist.some(item => {
      if (typeof item === 'object') {
        return String(item.id) === String(currentModalProductId);
      } else {
        return String(item) === String(currentModalProductId);
      }
    });

    if (exists) {
      modalAddWishlistBtn.textContent = "Remove from Wishlist";
      modalAddWishlistBtn.classList.add('active');
    } else {
      modalAddWishlistBtn.textContent = "Add to Wishlist";
      modalAddWishlistBtn.classList.remove('active');
    }
  }

  window.closeProductDetails = function() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) {
        closeProductDetails();
      }
    });
  }

  if (modalAddCartBtn) {
    modalAddCartBtn.addEventListener('click', () => {
      if (currentModalProductId) {
        addToCart(currentModalProductId);
        closeProductDetails();
      }
    });
  }

  if (modalAddWishlistBtn) {
    modalAddWishlistBtn.addEventListener('click', () => {
      if (currentModalProductId) {
        toggleWishlist(currentModalProductId);
        window.updateModalWishlistBtn();
      }
    });
  }

  // Pre-load dynamic structures
  renderFeaturedProducts();
  updateState();
});
