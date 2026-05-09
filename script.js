/**
 * LUXE eCommerce — script.js
 * Handles: products, cart, wishlist, filters, navigation, modals, dark mode
 */

// =============================================
// PRODUCT DATA
// =============================================
const PRODUCTS = [
  {
    id: 1, name: "Minimalist Leather Watch",
    category: "Accessories", price: 12999, originalPrice: 18999,
    rating: 4.8, reviews: 234,
    badge: "hot",
    description: "A sleek, slim-profile timepiece crafted with genuine Italian leather strap and sapphire crystal glass. Water-resistant to 50m. Powered by a Swiss quartz movement.",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      "https://images.unsplash.com/photo-1549482199-bc1ca6f58502?w=600&q=80",
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&q=80",
    ],
    tags: ["watch", "leather", "swiss"],
    sku: "ACC-001", inStock: true
  },
  {
    id: 2, name: "Premium Wireless Headphones",
    category: "Electronics", price: 8499, originalPrice: 12000,
    rating: 4.7, reviews: 156,
    badge: "sale",
    description: "Over-ear headphones with 40-hour battery life, active noise cancellation, and studio-quality sound. Foldable design with premium cushion ear cups.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80",
      "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&q=80",
    ],
    tags: ["audio", "wireless", "noise-cancelling"],
    sku: "ELE-001", inStock: true
  },
  {
    id: 3, name: "Merino Wool Sweater",
    category: "Clothing", price: 4299, originalPrice: 5999,
    rating: 4.6, reviews: 89,
    badge: "new",
    description: "Ultra-soft 100% merino wool crewneck sweater. Temperature-regulating and naturally odor-resistant. Available in 6 classic colors. Machine washable.",
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80",
    ],
    tags: ["wool", "winter", "knitwear"],
    sku: "CLO-001", inStock: true
  },
  {
    id: 4, name: "Artisan Ceramic Mug Set",
    category: "Home & Living", price: 2199, originalPrice: 2999,
    rating: 4.9, reviews: 312,
    badge: "hot",
    description: "Set of 4 hand-thrown ceramic mugs with a natural speckled glaze. Each piece is unique. Microwave and dishwasher safe. Capacity: 350ml each.",
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80",
      "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=600&q=80",
      "https://images.unsplash.com/photo-1605128695590-68e98f2b0a4e?w=600&q=80",
    ],
    tags: ["ceramics", "kitchen", "gifting"],
    sku: "HOM-001", inStock: true
  },
  {
    id: 5, name: "Leather Bifold Wallet",
    category: "Accessories", price: 2799, originalPrice: 3500,
    rating: 4.5, reviews: 201,
    badge: null,
    description: "Slim full-grain leather bifold wallet with RFID protection. 6 card slots, 2 note compartments, coin pocket. Fits comfortably in any pocket.",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b5c43?w=600&q=80",
      "https://images.unsplash.com/photo-1606860614688-d78be59bcca6?w=600&q=80",
    ],
    tags: ["wallet", "leather", "rfid"],
    sku: "ACC-002", inStock: true
  },
  {
    id: 6, name: "Smart Fitness Tracker",
    category: "Electronics", price: 6499, originalPrice: 9000,
    rating: 4.4, reviews: 443,
    badge: "sale",
    description: "Track heart rate, sleep, steps, and calories. 7-day battery life, IP68 waterproof rating. Compatible with iOS and Android. 1.4\" AMOLED display.",
    images: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80",
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
    ],
    tags: ["fitness", "smartwatch", "health"],
    sku: "ELE-002", inStock: true
  },
  {
    id: 7, name: "Structured Canvas Tote",
    category: "Bags", price: 3299, originalPrice: 4500,
    rating: 4.7, reviews: 88,
    badge: "new",
    description: "Heavyweight waxed canvas tote with reinforced leather handles. Internal zip pocket and card slot. Fits a 15\" laptop. Develops a beautiful patina over time.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
    ],
    tags: ["bag", "canvas", "tote"],
    sku: "BAG-001", inStock: true
  },
  {
    id: 8, name: "Essential Oil Diffuser",
    category: "Home & Living", price: 1899, originalPrice: 2500,
    rating: 4.6, reviews: 167,
    badge: null,
    description: "Ultrasonic aromatherapy diffuser with 7-color LED night light. Runs up to 8 hours. Auto-shutoff safety feature. Covers 30 sq.m. Whisper-quiet operation.",
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80",
      "https://images.unsplash.com/photo-1617392088571-a4a26c1daf4a?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    ],
    tags: ["aromatherapy", "home", "wellness"],
    sku: "HOM-002", inStock: true
  },
  {
    id: 9, name: "Polarised Aviator Sunglasses",
    category: "Accessories", price: 4799, originalPrice: 6500,
    rating: 4.8, reviews: 119,
    badge: "hot",
    description: "Classic aviator frames with polarised TAC lenses offering 100% UV400 protection. Lightweight titanium frame. Includes hard case and microfibre cloth.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
      "https://images.unsplash.com/photo-1547637589-f54c34f5d7a4?w=600&q=80",
      "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&q=80",
    ],
    tags: ["sunglasses", "uv", "summer"],
    sku: "ACC-003", inStock: true
  },
  {
    id: 10, name: "Linen Shirt — Classic Fit",
    category: "Clothing", price: 3499, originalPrice: 4800,
    rating: 4.5, reviews: 72,
    badge: "new",
    description: "100% European linen shirt in a relaxed classic fit. Naturally breathable and gets softer with every wash. Perfect for summer days or casual evenings.",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
      "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80",
    ],
    tags: ["linen", "shirt", "summer"],
    sku: "CLO-002", inStock: true
  },
  {
    id: 11, name: "Scented Soy Candle",
    category: "Home & Living", price: 1299, originalPrice: 1800,
    rating: 4.9, reviews: 388,
    badge: null,
    description: "Hand-poured 100% soy wax candle with a cotton wick. 50+ hour burn time. Notes of sandalwood, amber and vanilla. No synthetic dyes or paraffin.",
    images: [
      "https://images.unsplash.com/photo-1603905830393-b42b13f42b61?w=600&q=80",
      "https://images.unsplash.com/photo-1584361853901-dd1904bb7987?w=600&q=80",
      "https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=80",
    ],
    tags: ["candle", "soy", "home"],
    sku: "HOM-003", inStock: true
  },
  {
    id: 12, name: "Leather Messenger Bag",
    category: "Bags", price: 9499, originalPrice: 13000,
    rating: 4.7, reviews: 56,
    badge: "sale",
    description: "Full-grain vegetable-tanned leather messenger bag. Fits 13\" laptop. 3 compartments, adjustable shoulder strap. Brass hardware. Ages beautifully.",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b5c43?w=600&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    ],
    tags: ["bag", "leather", "laptop"],
    sku: "BAG-002", inStock: true
  }
];

const CATEGORIES = [
  { name: "Accessories", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", count: 45 },
  { name: "Clothing", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", count: 120 },
  { name: "Electronics", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", count: 38 },
  { name: "Bags", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", count: 27 },
  { name: "Home & Living", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80", count: 62 },
];

// =============================================
// STATE
// =============================================
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist') || '[]');
let currentPage = 'home';
let previousPage = null;
let currentProductId = null;
let detailQty = 1;

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  // Loader
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1800);

  feather.replace();
  updateCounts();
  renderFeatured();
  renderCategories();
  renderShop();
  renderCategoryFilters();
  setupEventListeners();
  checkDarkMode();
  checkNavScroll();

  // Payment method toggle
  document.querySelectorAll('input[name="payment"]').forEach(r => {
    r.addEventListener('change', e => {
      document.getElementById('cardFields').classList.add('hidden');
      document.getElementById('upiField').classList.add('hidden');
      if (e.target.value === 'card') document.getElementById('cardFields').classList.remove('hidden');
      if (e.target.value === 'upi') document.getElementById('upiField').classList.remove('hidden');
    });
  });
});

// =============================================
// NAVIGATION
// =============================================
function showPage(page) {
  previousPage = currentPage;
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile menu
  document.getElementById('navMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');

  if (page === 'cart') renderCart();
  if (page === 'wishlist') renderWishlist();
  if (page === 'checkout') renderCheckoutSummary();

  // Re-run feather icons
  setTimeout(() => feather.replace(), 50);
}

function goBack() {
  if (previousPage) showPage(previousPage);
  else showPage('shop');
}

function scrollToSection(id) {
  showPage('home');
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// =============================================
// RENDER HELPERS
// =============================================
function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= Math.round(rating) ? '★' : '☆';
  }
  return stars;
}

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

function getDiscountPct(price, original) {
  return Math.round((1 - price / original) * 100);
}

function buildProductCard(product, context = '') {
  const isInWishlist = wishlist.includes(product.id);
  const inCart = cart.some(c => c.id === product.id);
  const pct = product.originalPrice ? getDiscountPct(product.price, product.originalPrice) : 0;

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-wrap">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
        <div class="product-actions">
          <button class="product-action-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)" title="Wishlist">
            <i data-feather="heart"></i>
          </button>
          <button class="product-action-btn" onclick="openQuickView(${product.id})" title="Quick View">
            <i data-feather="eye"></i>
          </button>
        </div>
        ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'sale' ? `-${pct}%` : product.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <span class="stars-display">${renderStars(product.rating)}</span>
          <span class="rating-num">${product.rating} (${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <button class="btn ${inCart ? 'btn-outline' : 'btn-primary'}" onclick="addToCart(${product.id})">
          <i data-feather="${inCart ? 'check' : 'shopping-bag'}"></i>
          ${inCart ? 'In Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>`;
}

// =============================================
// FEATURED PRODUCTS
// =============================================
function renderFeatured() {
  const featured = PRODUCTS.filter(p => p.badge).slice(0, 8);
  const grid = document.getElementById('featuredGrid');
  grid.innerHTML = featured.map(p => buildProductCard(p)).join('');
  setTimeout(() => feather.replace(), 10);
}

// =============================================
// CATEGORIES
// =============================================
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card" onclick="filterByCategory('${cat.name}')">
      <img src="${cat.img}" alt="${cat.name}" loading="lazy" />
      <div class="category-overlay">
        <div class="category-label">
          <h3>${cat.name}</h3>
          <span>${cat.count} items</span>
        </div>
      </div>
    </div>`).join('');
}

function filterByCategory(name) {
  showPage('shop');
  document.querySelectorAll('#categoryFilters input[type="checkbox"]').forEach(cb => {
    cb.checked = cb.value === name;
  });
  setTimeout(() => applyFilters(), 100);
}

// =============================================
// SHOP
// =============================================
function renderCategoryFilters() {
  const cats = [...new Set(PRODUCTS.map(p => p.category))];
  const el = document.getElementById('categoryFilters');
  el.innerHTML = cats.map(cat => `
    <label>
      <input type="checkbox" value="${cat}" onchange="applyFilters()" />
      ${cat}
    </label>`).join('');
}

function renderShop(products = PRODUCTS) {
  const grid = document.getElementById('shopGrid');
  const noResults = document.getElementById('noResults');

  if (products.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
  } else {
    noResults.classList.add('hidden');
    grid.innerHTML = products.map(p => buildProductCard(p, 'shop')).join('');
  }

  document.getElementById('resultCount').textContent =
    `Showing ${products.length} of ${PRODUCTS.length} products`;

  setTimeout(() => feather.replace(), 10);
}

function applyFilters() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const priceMax = parseInt(document.getElementById('priceRange').value);
  const minRating = parseFloat(document.querySelector('input[name="rating"]:checked').value);
  const sort = document.getElementById('sortSelect').value;

  const activeCats = [...document.querySelectorAll('#categoryFilters input:checked')].map(c => c.value);

  let filtered = PRODUCTS.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.tags.some(t => t.includes(search));
    const matchCat = activeCats.length === 0 || activeCats.includes(p.category);
    const matchPrice = p.price <= priceMax;
    const matchRating = p.rating >= minRating;
    return matchSearch && matchCat && matchPrice && matchRating;
  });

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderShop(filtered);
}

function updatePriceLabel() {
  const val = document.getElementById('priceRange').value;
  document.getElementById('priceLabel').textContent = formatPrice(parseInt(val));
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('priceRange').value = 50000;
  document.getElementById('priceLabel').textContent = '₹50,000';
  document.querySelector('input[name="rating"][value="0"]').checked = true;
  document.getElementById('sortSelect').value = 'default';
  document.querySelectorAll('#categoryFilters input').forEach(cb => cb.checked = false);
  renderShop();
}

function toggleFilters() {
  document.getElementById('filtersSidebar').classList.toggle('open');
}

// =============================================
// PRODUCT DETAIL
// =============================================
function openProduct(id) {
  currentProductId = id;
  detailQty = 1;
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;

  const pct = p.originalPrice ? getDiscountPct(p.price, p.originalPrice) : 0;
  const inCart = cart.some(c => c.id === id);
  const inWish = wishlist.includes(id);

  const html = `
    <div class="product-gallery">
      <div class="main-img" id="mainImg">
        <img src="${p.images[0]}" alt="${p.name}" id="mainImgSrc" />
      </div>
      <div class="gallery-thumbs">
        ${p.images.map((img, i) => `
          <div class="thumb ${i === 0 ? 'active' : ''}" onclick="switchImage(${i}, this)">
            <img src="${img}" alt="${p.name}" />
          </div>`).join('')}
      </div>
    </div>

    <div class="product-detail-info">
      <div class="detail-category">${p.category}</div>
      <h1 class="detail-name">${p.name}</h1>
      <div class="detail-rating">
        <span class="stars-display">${renderStars(p.rating)}</span>
        <span class="rating-num">${p.rating} (${p.reviews} reviews)</span>
      </div>
      <div class="detail-price-row">
        <div class="detail-price">${formatPrice(p.price)}</div>
        ${p.originalPrice ? `<span class="detail-orig">${formatPrice(p.originalPrice)}</span>` : ''}
        ${pct > 0 ? `<span class="detail-discount">${pct}% OFF</span>` : ''}
      </div>
      <div class="detail-desc"><p>${p.description}</p></div>

      <div class="quantity-row">
        <span class="quantity-label">Quantity</span>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <input type="number" class="qty-input" id="qtyInput" value="1" min="1" max="99" readonly />
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>
      </div>

      <div class="detail-btns">
        <button class="btn btn-primary" onclick="addToCartQty(${p.id})">
          <i data-feather="shopping-bag"></i> Add to Cart
        </button>
        <button class="btn btn-outline" onclick="buyNow(${p.id})">
          <i data-feather="zap"></i> Buy Now
        </button>
        <button class="btn btn-ghost ${inWish ? 'active' : ''}" id="detailWishBtn" onclick="toggleWishlist(${p.id}, this)">
          <i data-feather="heart"></i>
        </button>
      </div>

      <div class="detail-meta">
        <div class="meta-item"><strong>SKU</strong><span>${p.sku}</span></div>
        <div class="meta-item"><strong>Category</strong><span>${p.category}</span></div>
        <div class="meta-item"><strong>Tags</strong><span>${p.tags.join(', ')}</span></div>
        <div class="meta-item"><strong>Availability</strong><span style="color:var(--accent2);font-weight:600">✓ In Stock</span></div>
      </div>
    </div>
  `;

  document.getElementById('productDetailContent').innerHTML = html;
  showPage('product');
  setTimeout(() => feather.replace(), 50);
}

function switchImage(index, el) {
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const p = PRODUCTS.find(pr => pr.id === currentProductId);
  document.getElementById('mainImgSrc').src = p.images[index];
}

function changeQty(delta) {
  detailQty = Math.max(1, detailQty + delta);
  const input = document.getElementById('qtyInput');
  if (input) input.value = detailQty;
}

function addToCartQty(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += detailQty;
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, img: p.images[0], category: p.category, qty: detailQty });
  }
  saveCart();
  showToast(`${p.name} added to cart!`);
}

function buyNow(id) {
  addToCartQty(id);
  showPage('checkout');
}

// =============================================
// CART
// =============================================
function addToCart(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
    showToast('Quantity updated!');
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, img: p.images[0], category: p.category, qty: 1 });
    showToast(`${p.name} added to cart!`);
  }
  saveCart();
  // Refresh current page's product cards if shop or featured
  if (currentPage === 'shop') renderShop();
  if (currentPage === 'home') renderFeatured();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
  showToast('Item removed');
}

function updateCartQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  updateCounts();
}

function updateCounts() {
  const totalQty = cart.reduce((s, c) => s + c.qty, 0);
  const cartBadge = document.getElementById('cartCount');
  const wishBadge = document.getElementById('wishlistCount');

  cartBadge.textContent = totalQty;
  if (totalQty > 0) cartBadge.classList.add('visible');
  else cartBadge.classList.remove('visible');

  wishBadge.textContent = wishlist.length;
  if (wishlist.length > 0) wishBadge.classList.add('visible');
  else wishBadge.classList.remove('visible');
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <i data-feather="shopping-bag"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <button class="btn btn-primary" onclick="showPage('shop')">Start Shopping</button>
      </div>`;
    summaryEl.innerHTML = '';
    setTimeout(() => feather.replace(), 10);
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-img" onclick="openProduct(${item.id})" style="cursor:pointer">
        <img src="${item.img}" alt="${item.name}" />
      </div>
      <div class="cart-item-body">
        <div class="cart-item-cat">${item.category}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">−</button>
            <input class="qty-input" type="number" value="${item.qty}" readonly />
            <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">
            <i data-feather="trash-2"></i> Remove
          </button>
        </div>
      </div>
      <div class="cart-item-total">
        <strong>${formatPrice(item.price * item.qty)}</strong>
      </div>
    </div>`).join('');

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const discount = Math.floor(subtotal * 0.05);
  const total = subtotal + shipping - discount;

  summaryEl.innerHTML = `
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal (${cart.reduce((s, c) => s + c.qty, 0)} items)</span><span class="val">${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span class="val">${shipping === 0 ? '<span style="color:var(--accent2)">FREE</span>' : formatPrice(shipping)}</span></div>
      <div class="summary-row"><span>Discount (5%)</span><span class="val" style="color:var(--red)">−${formatPrice(discount)}</span></div>
      <div class="summary-row total"><span>Total</span><span class="val">${formatPrice(total)}</span></div>
      <div class="coupon-wrap">
        <input type="text" placeholder="Coupon code" id="couponInput" />
        <button class="btn btn-outline btn-sm" onclick="applyCoupon()">Apply</button>
      </div>
      <button class="btn btn-primary btn-full btn-lg" onclick="showPage('checkout')">Proceed to Checkout</button>
      <button class="btn btn-ghost btn-full mt-20" style="margin-top:10px" onclick="showPage('shop')">Continue Shopping</button>
    </div>`;

  setTimeout(() => feather.replace(), 10);
}

function applyCoupon() {
  const val = document.getElementById('couponInput').value.trim().toUpperCase();
  if (val === 'LUXE10') showToast('Coupon applied! 10% off 🎉');
  else showToast('Invalid coupon code');
}

// =============================================
// WISHLIST
// =============================================
function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
    if (btn) btn.classList.remove('active');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist ♥');
    if (btn) btn.classList.add('active');
  }
  localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
  updateCounts();
  if (currentPage === 'wishlist') renderWishlist();
}

function renderWishlist() {
  const grid = document.getElementById('wishlistGrid');
  const empty = document.getElementById('emptyWishlist');
  if (wishlist.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    const products = wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    grid.innerHTML = products.map(p => buildProductCard(p)).join('');
  }
  setTimeout(() => feather.replace(), 10);
}

// =============================================
// CHECKOUT
// =============================================
function renderCheckoutSummary() {
  const el = document.getElementById('checkoutSummary');
  if (cart.length === 0) {
    el.innerHTML = `<div class="order-summary-card"><p style="text-align:center;color:var(--text3)">No items in cart</p></div>`;
    return;
  }
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const discount = Math.floor(subtotal * 0.05);
  const total = subtotal + shipping - discount;

  el.innerHTML = `
    <div class="order-summary-card">
      <h3 style="font-family:var(--font-display);font-size:1.1rem;margin-bottom:16px;">Order Summary</h3>
      ${cart.map(item => `
        <div class="order-item">
          <div class="order-item-img"><img src="${item.img}" alt="${item.name}" /></div>
          <div><div class="order-item-name">${item.name}</div><div class="order-item-qty">Qty: ${item.qty}</div></div>
          <div class="order-item-price">${formatPrice(item.price * item.qty)}</div>
        </div>`).join('')}
      <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">
        <div class="summary-row"><span>Subtotal</span><span class="val">${formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span class="val">${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
        <div class="summary-row"><span>Discount</span><span class="val" style="color:var(--red)">−${formatPrice(discount)}</span></div>
        <div class="summary-row total"><span>Total</span><span class="val">${formatPrice(total)}</span></div>
      </div>
    </div>`;
}

function placeOrder(event) {
  event.preventDefault();
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }

  // Basic validation
  const fields = ['firstName', 'lastName', 'checkEmail', 'phone', 'address', 'city', 'pin'];
  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f);
    if (!el) return;
    if (!el.value.trim()) { el.classList.add('error'); valid = false; }
    else el.classList.remove('error');
  });
  if (!valid) { showToast('Please fill all required fields'); return; }

  // Clear cart
  cart = [];
  saveCart();
  openModal('successModal');
  setTimeout(() => feather.replace(), 10);
}

// =============================================
// QUICK VIEW
// =============================================
function openQuickView(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const pct = p.originalPrice ? getDiscountPct(p.price, p.originalPrice) : 0;

  document.getElementById('quickViewContent').innerHTML = `
    <div class="quick-view-grid">
      <div class="qv-img"><img src="${p.images[0]}" alt="${p.name}" /></div>
      <div class="qv-info">
        <div class="detail-category">${p.category}</div>
        <div class="qv-name">${p.name}</div>
        <div class="product-rating" style="margin-bottom:12px">
          <span class="stars-display">${renderStars(p.rating)}</span>
          <span class="rating-num">${p.rating} (${p.reviews})</span>
        </div>
        <div class="detail-price-row">
          <div class="qv-price">${formatPrice(p.price)}</div>
          ${p.originalPrice ? `<span class="detail-orig">${formatPrice(p.originalPrice)}</span>` : ''}
          ${pct > 0 ? `<span class="detail-discount">${pct}% OFF</span>` : ''}
        </div>
        <p class="qv-desc">${p.description}</p>
        <div style="display:flex;gap:10px">
          <button class="btn btn-primary" onclick="addToCart(${p.id}); closeModal('quickViewModal')">
            <i data-feather="shopping-bag"></i> Add to Cart
          </button>
          <button class="btn btn-outline" onclick="closeModal('quickViewModal'); openProduct(${p.id})">
            View Details
          </button>
        </div>
      </div>
    </div>`;
  openModal('quickViewModal');
  setTimeout(() => feather.replace(), 10);
}

// =============================================
// MODALS
// =============================================
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(event, id) {
  if (event.target === event.currentTarget) closeModal(id);
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('#loginTab, #signupTab').forEach(t => t.classList.add('hidden'));
  if (tab === 'login') {
    document.getElementById('loginTab').classList.remove('hidden');
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
  } else {
    document.getElementById('signupTab').classList.remove('hidden');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
  }
}

function handleLogin(e) {
  e.preventDefault();
  closeModal('loginModal');
  showToast('Welcome back! 👋');
}

function handleSignup(e) {
  e.preventDefault();
  closeModal('loginModal');
  showToast('Account created successfully! 🎉');
}

// =============================================
// NEWSLETTER
// =============================================
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  document.getElementById('newsletterEmail').value = '';
  showToast(`${email} subscribed! 🎉`);
}

// =============================================
// DARK MODE
// =============================================
function checkDarkMode() {
  const dark = localStorage.getItem('luxe_dark') === 'true';
  if (dark) document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.setAttribute('data-theme', 'light');
  updateDarkIcon();
}

function toggleDarkMode() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('luxe_dark', !isDark);
  updateDarkIcon();
}

function updateDarkIcon() {
  const btn = document.getElementById('darkToggle');
  if (!btn) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.innerHTML = isDark
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

// =============================================
// TOAST
// =============================================
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// =============================================
// EVENT LISTENERS
// =============================================
function setupEventListeners() {
  // Dark toggle
  document.getElementById('darkToggle').addEventListener('click', toggleDarkMode);

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    const btn = document.getElementById('hamburger');
    menu.classList.toggle('open');
    btn.classList.toggle('open');
  });

  // Navbar scroll effect
  window.addEventListener('scroll', checkNavScroll);

  // Product card click (navigate to product)
  document.addEventListener('click', e => {
    const card = e.target.closest('.product-card');
    if (card && !e.target.closest('button') && !e.target.closest('.product-actions')) {
      const id = parseInt(card.dataset.id);
      openProduct(id);
    }
  });

  // Escape key closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => {
        closeModal(m.id);
      });
    }
  });
}

function checkNavScroll() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 10) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}
