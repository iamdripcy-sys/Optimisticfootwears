/* ==========================================================================
   Optimistic Footwear — Storefront Catalog, Quick View, Bag & Checkout Logic
   --------------------------------------------------------------------------
   To swap in your own product photos later:
   1. Drop your images inside the /assets folder (recommended 3:4 portrait).
   2. Update the `image` and `gallery` paths in the PRODUCTS array below.
   ========================================================================== */

(() => {
  'use strict';

  const FREE_LAGOS_THRESHOLD = 120000;
  const WHATSAPP_NUMBER = '2347044568242';
  const STORAGE_KEY = 'optimistic_footwear_bag_v1';
  const SIZES = ['37', '38', '39', '40', '41', '42', '43', '44', '45'];

  const DELIVERY_ZONES = [
    { id: 'lagos-mainland', label: 'Lagos Mainland (24–48 hrs)', fee: 3500, isLagos: true },
    { id: 'lagos-island', label: 'Lagos Island / Lekki / VI (24–48 hrs)', fee: 4500, isLagos: true },
    { id: 'abuja-ph', label: 'Abuja / Port Harcourt / Ibadan (2–3 days)', fee: 6500, isLagos: false },
    { id: 'nationwide', label: 'Other Nigerian States (3–4 days)', fee: 7500, isLagos: false },
  ];

  const PRODUCTS = [
    {
      id: 'eko-cross-slide',
      name: 'The Eko Cross Slide',
      category: 'slides',
      subtitle: 'Hand-stitched wide-band leather slide',
      price: 48500,
      tag: 'Bestseller',
      featuredOrder: 1,
      description:
        'Our signature warm-weather slide. Cut from thick vegetable-tanned leather with clean opposing cross straps that frame the foot without pinching, mounted on a softly cushioned espresso leather footbed.',
      leather: 'Full-grain cowhide & suede lining',
      sole: 'Cork-cushioned leather welt, 5mm grip rubber',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Chalk & Espresso', hex: '#eae3d5', image: 'assets/hero-sandal-still-life.jpg' },
        { name: 'Warm Ochre', hex: '#b5833d', image: 'assets/prod-ochre-cross-slide.jpg' },
      ],
      gallery: [
        'assets/hero-sandal-still-life.jpg',
        'assets/prod-ochre-cross-slide.jpg',
        'assets/craft-leather-tools.jpg',
      ],
    },
    {
      id: 'ikoyi-double-buckle',
      name: 'The Ikoyi Double-Buckle',
      category: 'slides',
      subtitle: 'Contoured taupe suede footbed slide',
      price: 54000,
      tag: 'Small Batch',
      featuredOrder: 2,
      description:
        'Built for long city errands and weekend travel. Dual brushed buckles let you dial in the exact strap tension over velvety earth-toned suede and a deeply contoured arch support footbed.',
      leather: 'Brushed taupe suede & tan leather insole',
      sole: 'Anatomical cork-latex midsole, textured outsole',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Earth Taupe', hex: '#8b735b', image: 'assets/prod-double-buckle-slide.jpg' },
      ],
      gallery: [
        'assets/prod-double-buckle-slide.jpg',
        'assets/craft-artisan-hands.jpg',
      ],
    },
    {
      id: 'ibadan-buckle-flat',
      name: 'The Ibadan Buckle Flat',
      category: 'sandals',
      subtitle: 'Sculpted strap flat with heel buckle',
      price: 56500,
      tag: 'New Drop',
      featuredOrder: 3,
      description:
        'Refined enough for linen tailoring, grounded enough for afternoon walks. An angled leather vamp keeps the foot secure alongside a delicate buckled ankle strap and whisper-thin stitched welt.',
      leather: 'Smooth vegetable-tanned calf leather',
      sole: 'Flexible leather sole with non-slip heel tap',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Obsidian Black', hex: '#1d1a18', image: 'assets/prod-ibadan-buckle-black.jpg' },
        { name: 'Cognac Tan', hex: '#9c5c34', image: 'assets/prod-ibadan-trio.jpg' },
        { name: 'Raw Sand', hex: '#d9c4a6', image: 'assets/prod-ibadan-trio.jpg' },
      ],
      gallery: [
        'assets/prod-ibadan-buckle-black.jpg',
        'assets/prod-ibadan-trio.jpg',
      ],
    },
    {
      id: 'yaba-split-slide',
      name: 'The Yaba Split Slide',
      category: 'slides',
      subtitle: 'Two-tone olive & ivory geometric slide',
      price: 46000,
      tag: null,
      featuredOrder: 4,
      description:
        'A crisp color-blocked play on traditional leatherworking. Overlapping olive green and cream leather bands meet along a single contrast stitch over a matte obsidian padded footbed.',
      leather: 'Two-tone matte vegetable-tanned hide',
      sole: 'Lightweight stitched rubber-crepe outsole',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Olive & Chalk', hex: '#555d3d', image: 'assets/prod-olive-split-slide.jpg' },
      ],
      gallery: [
        'assets/prod-olive-split-slide.jpg',
        'assets/craft-workbench.jpg',
      ],
    },
    {
      id: 'lekki-toe-loop',
      name: 'The Lekki Toe-Loop',
      category: 'slides',
      subtitle: 'Cognac & chalk asymmetric toe slide',
      price: 42500,
      tag: 'Core Staple',
      featuredOrder: 5,
      description:
        'Minimal coastal geometry tailored for daily ease. A broad chalk-white leather band anchors gently across the instep while a warm saddle-tan toe loop keeps your step centered and steady.',
      leather: 'Supple full-grain nappa & saddle tan trim',
      sole: 'Whip-stitched leather edge, slip-resistant base',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Cognac & Chalk', hex: '#8f4f28', image: 'assets/prod-ivory-toe-loop.jpg' },
      ],
      gallery: [
        'assets/prod-ivory-toe-loop.jpg',
        'assets/craft-leather-tools.jpg',
      ],
    },
    {
      id: 'tarkwa-tie-sandal',
      name: 'The Tarkwa Tie Sandal',
      category: 'sandals',
      subtitle: 'Coastal wrap-around cognac tie flat',
      price: 51000,
      tag: 'Editorial Pick',
      featuredOrder: 6,
      description:
        'Made for sunlit afternoons and slow evenings. Slender cognac leather cords knot neatly above the ankle, pairing effortless barefoot lightness with durable double-stitched soles.',
      leather: 'Hand-rolled cognac vegetable-tanned leather',
      sole: 'Low-profile buffed leather & rubber grip',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Sunlit Cognac', hex: '#a45e32', image: 'assets/prod-tarkwa-tie-sandal.jpg' },
      ],
      gallery: [
        'assets/prod-tarkwa-tie-sandal.jpg',
        'assets/craft-artisan-hands.jpg',
      ],
    },
    {
      id: 'surulere-mule',
      name: 'The Surulere Mule',
      category: 'mules',
      subtitle: 'Architectural closed-toe leather slip-on',
      price: 68000,
      tag: 'Limited Run',
      featuredOrder: 7,
      description:
        'Our quiet dress-casual statement. Unstructured matte black leather hugs the foot cleanly with a subtle almond toe and low stacked heel—wear it effortlessly from studio mornings to evening events.',
      leather: 'Soft oiled black calfskin, unlined edge',
      sole: 'Resoleable leather outsole with stacked heel',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Matte Obsidian', hex: '#181615', image: 'assets/prod-surulere-mule.jpg' },
      ],
      gallery: [
        'assets/prod-surulere-mule.jpg',
        'assets/craft-workbench.jpg',
      ],
    },
    {
      id: 'abuja-ruched-slide',
      name: 'The Maitama Ruched Flat',
      category: 'mules',
      subtitle: 'Pleated cream leather square-toe flat',
      price: 49500,
      tag: 'Soft Leather',
      featuredOrder: 8,
      description:
        'Delicate hand-gathered pleating turns supple ivory lambskin into a pillowy front band. Set atop a warm camel square-toe footbed for crisp modern proportions with effortless softness.',
      leather: 'Pleated cream lambskin & tan calf footbed',
      sole: 'Memory-padded leather base, flexible tread',
      origin: 'Handcrafted in Lagos',
      colors: [
        { name: 'Ivory & Caramel', hex: '#efe8dc', image: 'assets/prod-ruched-cream-slide.jpg' },
      ],
      gallery: [
        'assets/prod-ruched-cream-slide.jpg',
        'assets/craft-leather-tools.jpg',
      ],
    },
  ];

  // State
  let activeFilter = 'all';
  let activeSort = 'featured';
  let cardColorSelection = {}; // productId -> colorIndex
  let bag = loadBag();
  let lastOrderSummaryText = '';

  // Currency Formatter (Nigerian Naira)
  const formatNGN = (amount) =>
    `₦${Number(amount).toLocaleString('en-NG', { maximumFractionDigits: 0 })}`;

  // Escape user-provided text before inserting into HTML strings
  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));

  // Storage Helpers
  function loadBag() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota issues
    }
  }

  // Toast Helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2900);
  }

  // Filter & Sort Logic
  function getFilteredProducts() {
    let list = activeFilter === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === activeFilter);

    switch (activeSort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
    return list;
  }

  // Render Product Grid
  function renderProducts() {
    const grid = document.getElementById('product-grid');
    const list = getFilteredProducts();

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">No pairs found in this category right now.</div>`;
      return;
    }

    grid.innerHTML = list.map((product) => {
      const colorIdx = cardColorSelection[product.id] ?? 0;
      const activeColor = product.colors[colorIdx] || product.colors[0];

      const swatchesHtml = product.colors.length > 1
        ? `
          <div class="swatch-row" aria-label="Color options for ${product.name}">
            ${product.colors.map((c, idx) => `
              <button
                type="button"
                class="swatch ${idx === colorIdx ? 'active' : ''}"
                style="background-color:${c.hex}"
                aria-label="Select ${c.name}"
                aria-pressed="${idx === colorIdx}"
                data-swatch-product="${product.id}"
                data-swatch-index="${idx}"
              ></button>
            `).join('')}
            <span class="swatch-label">${activeColor.name}</span>
          </div>
        `
        : `
          <div class="swatch-row">
            <span class="swatch active" style="background-color:${activeColor.hex};cursor:default;" aria-hidden="true"></span>
            <span class="swatch-label">${activeColor.name}</span>
          </div>
        `;

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media" data-open-qv="${product.id}">
            <img src="${activeColor.image}" alt="${product.name} in ${activeColor.name}" loading="lazy">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
            <div class="product-quick-bar">
              <button type="button" class="quick-btn" data-open-qv="${product.id}">Quick View</button>
              <button type="button" class="quick-btn primary" data-quick-add="${product.id}">Add · EU 41</button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-meta-row">
              <h3 class="product-title" data-open-qv="${product.id}">${product.name}</h3>
              <span class="product-price">${formatNGN(product.price)}</span>
            </div>
            <p class="product-subtitle">${product.subtitle}</p>
            ${swatchesHtml}
          </div>
        </article>
      `;
    }).join('');

    // Stagger reveal smoothly
    const cards = grid.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
      setTimeout(() => card.classList.add('visible'), 45 * i);
    });
  }

  // Bag Management
  function addToBag(productId, size = '41', colorIndex = 0) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const color = product.colors[colorIndex] || product.colors[0];
    const key = `${product.id}__${size}__${color.name}`;
    const existing = bag.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({
        key,
        productId: product.id,
        name: product.name,
        price: product.price,
        size,
        colorName: color.name,
        image: color.image,
        qty: 1,
      });
    }

    saveBag();
    updateBagUI(true);
    showToast(`Added ${product.name} (EU ${size}) to your bag`);
  }

  function updateQty(key, delta) {
    const item = bag.find((entry) => entry.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      bag = bag.filter((entry) => entry.key !== key);
    }
    saveBag();
    updateBagUI(false);
  }

  function removeFromBag(key) {
    bag = bag.filter((entry) => entry.key !== key);
    saveBag();
    updateBagUI(false);
  }

  function getBagSubtotal() {
    return bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function getBagCount() {
    return bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function updateBagUI(bump = false) {
    const countEl = document.getElementById('bag-count');
    const itemsEl = document.getElementById('bag-items');
    const subtotalEl = document.getElementById('bag-subtotal');
    const footerEl = document.getElementById('bag-footer');
    const shippingText = document.getElementById('shipping-bar-text');
    const shippingFill = document.getElementById('shipping-fill');

    const totalItems = getBagCount();
    const subtotal = getBagSubtotal();

    countEl.textContent = String(totalItems);
    if (bump) {
      countEl.classList.add('bump');
      setTimeout(() => countEl.classList.remove('bump'), 300);
    }

    // Free shipping threshold bar
    const progress = Math.min(100, (subtotal / FREE_LAGOS_THRESHOLD) * 100);
    shippingFill.style.width = `${progress}%`;
    if (subtotal >= FREE_LAGOS_THRESHOLD) {
      shippingText.innerHTML = `You have unlocked <strong>complimentary Lagos delivery</strong>.`;
    } else {
      const remaining = FREE_LAGOS_THRESHOLD - subtotal;
      shippingText.innerHTML = `Add <strong>${formatNGN(remaining)}</strong> more for complimentary Lagos delivery.`;
    }

    subtotalEl.textContent = formatNGN(subtotal);

    if (!bag.length) {
      itemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your bag is currently empty.</p>
          <span style="font-size:13.5px;">Explore our small-batch leather slides, sandals, and mules to get started.</span>
          <div style="margin-top:1.5rem;">
            <button type="button" class="btn btn-secondary" id="bag-continue-btn">Continue Shopping</button>
          </div>
        </div>
      `;
      footerEl.style.display = 'none';
      const continueBtn = document.getElementById('bag-continue-btn');
      if (continueBtn) {
        continueBtn.addEventListener('click', closeBag);
      }
      return;
    }

    footerEl.style.display = 'block';
    itemsEl.innerHTML = bag.map((item) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <div class="bag-item-top">
            <h3 class="bag-item-title">${item.name}</h3>
            <button type="button" class="bag-remove" data-remove-key="${item.key}">Remove</button>
          </div>
          <p class="bag-item-meta">${item.colorName} · EU ${item.size}</p>
          <div class="bag-item-bottom">
            <div class="qty-stepper" aria-label="Quantity for ${item.name}">
              <button type="button" data-qty-key="${item.key}" data-qty-delta="-1" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-key="${item.key}" data-qty-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <span class="bag-item-price">${formatNGN(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Modal & Drawer Helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.overlay-root.open, .drawer-root.open, .mobile-nav.open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  function openBag() {
    updateBagUI(false);
    const drawer = document.getElementById('bag-drawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.getElementById('open-bag-btn').setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeBag() {
    const drawer = document.getElementById('bag-drawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.getElementById('open-bag-btn').setAttribute('aria-expanded', 'false');
    if (!document.querySelector('.overlay-root.open, .mobile-nav.open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  // Quick View Modal
  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    let selectedSize = '41';
    let selectedColorIdx = cardColorSelection[product.id] ?? 0;
    let activeImage = (product.colors[selectedColorIdx] || product.colors[0]).image;

    const container = document.getElementById('qv-content');

    function renderQV() {
      const color = product.colors[selectedColorIdx] || product.colors[0];
      container.innerHTML = `
        <div class="qv-media">
          <img class="qv-main-img" id="qv-main-img" src="${activeImage}" alt="${product.name} in ${color.name}">
          ${product.gallery.length > 1 ? `
            <div class="qv-thumbs">
              ${product.gallery.map((src, i) => `
                <button type="button" class="qv-thumb ${src === activeImage ? 'active' : ''}" data-qv-thumb="${src}" aria-label="View image ${i + 1}">
                  <img src="${src}" alt="${product.name} angle ${i + 1}">
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div class="qv-details">
          <div>
            <span class="eyebrow">${product.tag || 'Optimistic Footwear'}</span>
            <h2 class="qv-title" id="qv-title">${product.name}</h2>
          </div>
          <div class="qv-price">${formatNGN(product.price)}</div>
          <p class="qv-desc">${product.description}</p>

          <div>
            <div class="option-label">
              <span>Color</span>
              <span style="color:var(--ink);">${color.name}</span>
            </div>
            <div class="swatch-row">
              ${product.colors.map((c, idx) => `
                <button type="button" class="swatch ${idx === selectedColorIdx ? 'active' : ''}" style="background-color:${c.hex};width:22px;height:22px;" data-qv-color="${idx}" aria-label="Select ${c.name}"></button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="option-label">
              <span>Select Size (EU)</span>
              <button type="button" class="btn-link" style="font-size:11px;" id="qv-open-size-guide">Size Guide</button>
            </div>
            <div class="size-grid">
              ${SIZES.map((sz) => `
                <button type="button" class="size-btn ${sz === selectedSize ? 'active' : ''}" data-qv-size="${sz}">${sz}</button>
              `).join('')}
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-full" id="qv-add-to-bag" style="margin-top:0.5rem;">
            Add to Bag — ${formatNGN(product.price)}
          </button>

          <ul class="qv-specs">
            <li><strong>Upper:</strong><span>${product.leather}</span></li>
            <li><strong>Sole:</strong><span>${product.sole}</span></li>
            <li><strong>Origin:</strong><span>${product.origin}</span></li>
            <li><strong>Packaging:</strong><span>Reusable cotton dust bag included</span></li>
          </ul>
        </div>
      `;

      container.querySelectorAll('[data-qv-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeImage = btn.dataset.qvThumb;
          renderQV();
        });
      });

      container.querySelectorAll('[data-qv-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedColorIdx = Number(btn.dataset.qvColor);
          cardColorSelection[product.id] = selectedColorIdx;
          activeImage = product.colors[selectedColorIdx].image;
          renderQV();
          renderProducts();
        });
      });

      container.querySelectorAll('[data-qv-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSize = btn.dataset.qvSize;
          container.querySelectorAll('[data-qv-size]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });

      document.getElementById('qv-open-size-guide').addEventListener('click', () => {
        openModal('size-guide-modal');
      });

      document.getElementById('qv-add-to-bag').addEventListener('click', () => {
        addToBag(product.id, selectedSize, selectedColorIdx);
        closeModal('quick-view-modal');
        openBag();
      });
    }

    renderQV();
    openModal('quick-view-modal');
  }

  // Checkout Modal
  function openCheckout() {
    if (!bag.length) return;
    closeBag();

    const body = document.getElementById('checkout-body');
    const subtotal = getBagSubtotal();

    function getDeliveryFee(zoneId) {
      const zone = DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];
      if (zone.isLagos && subtotal >= FREE_LAGOS_THRESHOLD) return 0;
      return zone.fee;
    }

    const defaultZoneId = DELIVERY_ZONES[0].id;
    const defaultFee = getDeliveryFee(defaultZoneId);

    body.innerHTML = `
      <span class="eyebrow">Order Summary</span>
      <h2 class="section-heading" id="checkout-title" style="font-size:2rem;">Complete your order</h2>
      <p style="font-size:13.5px;color:var(--ink-soft);margin:0.4rem 0 0;">
        Enter your delivery details below to reserve your pair and receive your order confirmation reference.
      </p>

      <form id="checkout-form" novalidate>
        <div class="form-grid">
          <div class="form-field">
            <label for="co-name">Full Name *</label>
            <input type="text" id="co-name" required placeholder="e.g. Chidi Okafor">
          </div>
          <div class="form-field">
            <label for="co-phone">Phone / WhatsApp *</label>
            <input type="tel" id="co-phone" required placeholder="e.g. 0803 000 0000">
          </div>
          <div class="form-field full">
            <label for="co-email">Email Address *</label>
            <input type="email" id="co-email" required placeholder="you@example.com">
          </div>
          <div class="form-field full">
            <label for="co-zone">Delivery Zone *</label>
            <select id="co-zone">
              ${DELIVERY_ZONES.map((z) => {
                const fee = z.isLagos && subtotal >= FREE_LAGOS_THRESHOLD ? 'Free' : formatNGN(z.fee);
                return `<option value="${z.id}">${z.label} — ${fee}</option>`;
              }).join('')}
            </select>
          </div>
          <div class="form-field full">
            <label for="co-address">Street Address &amp; Landmark *</label>
            <textarea id="co-address" required placeholder="House number, street, estate, and closest landmark"></textarea>
          </div>
          <div class="form-field full">
            <label for="co-payment">Preferred Payment Method</label>
            <select id="co-payment">
              <option value="Bank Transfer">Instant Bank Transfer</option>
              <option value="Payment Link (Card)">Card Payment Link (Paystack)</option>
              <option value="Pay on Delivery (Lagos only)">Pay on Delivery (Lagos only)</option>
            </select>
          </div>
        </div>

        <div class="checkout-totals">
          <div class="row"><span>Items (${getBagCount()})</span><span>${formatNGN(subtotal)}</span></div>
          <div class="row"><span>Delivery</span><span id="co-fee">${defaultFee === 0 ? 'Complimentary' : formatNGN(defaultFee)}</span></div>
          <div class="row grand"><span>Total</span><span id="co-total">${formatNGN(subtotal + defaultFee)}</span></div>
        </div>

        <button type="submit" class="btn btn-primary btn-full">Place Order</button>
      </form>
    `;

    const zoneSelect = document.getElementById('co-zone');
    const feeEl = document.getElementById('co-fee');
    const totalEl = document.getElementById('co-total');

    zoneSelect.addEventListener('change', () => {
      const fee = getDeliveryFee(zoneSelect.value);
      feeEl.textContent = fee === 0 ? 'Complimentary' : formatNGN(fee);
      totalEl.textContent = formatNGN(subtotal + fee);
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const email = document.getElementById('co-email').value.trim();
      const address = document.getElementById('co-address').value.trim();
      const payment = document.getElementById('co-payment').value;
      const zone = DELIVERY_ZONES.find((z) => z.id === zoneSelect.value) || DELIVERY_ZONES[0];
      const fee = getDeliveryFee(zone.id);
      const grandTotal = subtotal + fee;

      if (!name || !phone || !email || !address) {
        showToast('Please fill in all required delivery fields.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      const ref = `OPT-${Math.floor(1000 + Math.random() * 9000)}`;
      const lines = bag.map((i) => `• ${i.name} (${i.colorName}, EU ${i.size}) x${i.qty} — ${formatNGN(i.price * i.qty)}`).join('\n');
      lastOrderSummaryText =
        `Hello Optimistic Footwear! I just placed order #${ref}:\n\n${lines}\n\n` +
        `Subtotal: ${formatNGN(subtotal)}\nDelivery (${zone.label}): ${fee === 0 ? 'Free' : formatNGN(fee)}\nTotal: ${formatNGN(grandTotal)}\n` +
        `Payment: ${payment}\nName: ${name}\nPhone: ${phone}\nAddress: ${address}`;

      const safeFirstName = escapeHtml(name.split(' ')[0]);
      const safeEmail = escapeHtml(email);
      const safePayment = escapeHtml(payment);
      const safeZone = escapeHtml(zone.label.split(' (')[0]);

      // Clear bag after simulated order
      bag = [];
      saveBag();
      updateBagUI(false);

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastOrderSummaryText)}`;

      body.innerHTML = `
        <div class="order-confirm">
          <span class="eyebrow">Order Reserved</span>
          <h2 class="section-heading" id="checkout-title" style="font-size:2.1rem;margin-top:0.35rem;">Thank you, ${safeFirstName}.</h2>
          <div class="order-ref">#${ref}</div>
          <p style="font-size:14px;color:var(--ink-soft);max-width:44ch;margin:0 auto;">
            Your Optimistic Footwear order summary is ready. Send it to our studio on WhatsApp or await confirmation at <strong>${safeEmail}</strong>.
          </p>
          <div class="checkout-totals" style="text-align:left;margin-top:1.5rem;">
            <div class="row"><span>Payment Method</span><span>${safePayment}</span></div>
            <div class="row"><span>Dispatch Zone</span><span>${safeZone}</span></div>
            <div class="row grand"><span>Total Due</span><span>${formatNGN(grandTotal)}</span></div>
          </div>
          <div class="order-actions">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full" id="whatsapp-order-link">Send Order on WhatsApp</a>
            <button type="button" class="btn btn-secondary btn-full" id="copy-order-btn">Copy Order Summary</button>
            <button type="button" class="btn-link" style="margin:0.4rem auto 0;" data-close-modal="checkout-modal">Back to Store</button>
          </div>
        </div>
      `;

      document.getElementById('copy-order-btn').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(lastOrderSummaryText);
          showToast('Order summary copied! Paste it into WhatsApp.');
        } catch {
          showToast('Could not copy automatically—note your ref #' + ref);
        }
      });

      body.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
      });
    });

    openModal('checkout-modal');
  }

  // Event Wiring
  function bindEvents() {
    // Sticky header shadow
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });

    // Mobile Nav
    const mobileNav = document.getElementById('mobile-nav');
    const openMobile = () => {
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.getElementById('open-mobile-nav').setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    };
    const closeMobile = () => {
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.getElementById('open-mobile-nav').setAttribute('aria-expanded', 'false');
      if (!document.querySelector('.overlay-root.open, .drawer-root.open')) {
        document.body.classList.remove('no-scroll');
      }
    };
    document.getElementById('open-mobile-nav').addEventListener('click', openMobile);
    document.getElementById('close-mobile-nav').addEventListener('click', closeMobile);
    document.getElementById('mobile-nav-backdrop').addEventListener('click', closeMobile);
    mobileNav.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobile);
    });

    // Hero Quick View shortcut
    document.getElementById('hero-quick-view').addEventListener('click', () => {
      openQuickView('eko-cross-slide');
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        activeFilter = tab.dataset.filter;
        renderProducts();
      });
    });

    // Footer filter shortcuts
    document.querySelectorAll('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        const filter = link.dataset.footerFilter;
        activeFilter = filter;
        document.querySelectorAll('.filter-tab').forEach((t) => {
          const isMatch = t.dataset.filter === filter;
          t.classList.toggle('active', isMatch);
          t.setAttribute('aria-selected', String(isMatch));
        });
        renderProducts();
      });
    });

    // Sort dropdown
    document.getElementById('sort-select').addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderProducts();
    });

    // Delegated Product Grid clicks
    document.getElementById('product-grid').addEventListener('click', (e) => {
      const swatchBtn = e.target.closest('[data-swatch-product]');
      if (swatchBtn) {
        e.stopPropagation();
        cardColorSelection[swatchBtn.dataset.swatchProduct] = Number(swatchBtn.dataset.swatchIndex);
        renderProducts();
        return;
      }

      const quickAddBtn = e.target.closest('[data-quick-add]');
      if (quickAddBtn) {
        e.stopPropagation();
        const pid = quickAddBtn.dataset.quickAdd;
        addToBag(pid, '41', cardColorSelection[pid] ?? 0);
        return;
      }

      const qvTrigger = e.target.closest('[data-open-qv]');
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.openQv);
      }
    });

    // Bag Drawer
    document.getElementById('open-bag-btn').addEventListener('click', openBag);
    document.getElementById('close-bag-btn').addEventListener('click', closeBag);
    document.getElementById('bag-backdrop').addEventListener('click', closeBag);

    document.getElementById('bag-items').addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove-key]');
      if (removeBtn) {
        removeFromBag(removeBtn.dataset.removeKey);
        return;
      }
      const qtyBtn = e.target.closest('[data-qty-key]');
      if (qtyBtn) {
        updateQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.qtyDelta));
      }
    });

    document.getElementById('open-checkout-btn').addEventListener('click', openCheckout);

    // Size Guide triggers
    ['open-size-guide-header', 'open-size-guide-btn', 'open-size-guide-footer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => openModal('size-guide-modal'));
    });
    const mobileSizeGuide = document.getElementById('open-size-guide-mobile');
    if (mobileSizeGuide) {
      mobileSizeGuide.addEventListener('click', () => {
        closeMobile();
        openModal('size-guide-modal');
      });
    }

    // Close modals via buttons or backdrops
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.closeModal));
    });

    // Escape key closes open overlays
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      ['checkout-modal', 'size-guide-modal', 'quick-view-modal'].forEach(closeModal);
      closeBag();
      closeMobile();
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.parentElement;
        const panel = trigger.nextElementSibling;
        const isOpen = item.classList.contains('open');

        document.querySelectorAll('.faq-item.open').forEach((openItem) => {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          openItem.querySelector('.faq-panel').style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });

    // Newsletter form
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const note = document.getElementById('newsletter-note');
      if (!input.value.trim()) return;
      note.textContent = `Welcome to the list—we'll write to ${input.value.trim()} before our next batch.`;
      note.style.color = '#e4c4a2';
      input.value = '';
      showToast('Subscribed to Optimistic Footwear updates');
    });
  }

  // Intersection Observer for Reveal Animations
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach((el) => observer.observe(el));
  }

  // Initialize
  renderProducts();
  updateBagUI(false);
  bindEvents();
  initScrollReveal();
})();
