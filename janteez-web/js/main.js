/**
 * JANTEEZ - Modern E-Commerce Etkileşim Scripti
 * Sepet Sistemi, Filtreler ve Modal Entegrasyonu
 */

// Global Sepet Durumu (localStorage destekli)
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem('janteez_cart') || '[]');
} catch (e) {
  cart = [];
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initModal();
  initHeroSelector();
  initFeaturedGrid();
  initCartDrawer();
  updateCartBadges();

  // Ürünler sayfası kataloğu
  if (document.getElementById('productsContainer')) {
    initCatalogPage();
  }

  // Tekil ürün detay sayfası
  if (document.getElementById('productDetailRoot')) {
    initProductDetailPage();
  }
});

/* ==========================================================================
   SEPET SİSTEMİ & CART DRAWER
   ========================================================================== */
function initCartDrawer() {
  // Eğer sayfada cart-drawer yoksa dinamik olarak oluştur
  if (!document.getElementById('cartDrawer')) {
    const drawerHtml = `
      <div class="cart-drawer-overlay" id="cartOverlay"></div>
      <div class="cart-drawer" id="cartDrawer">
        <div class="cart-drawer-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 1.25rem;">🛒</span>
            <h3 style="font-family: var(--font-heading); font-size: 1.2rem; margin: 0;">ALIŞVERİŞ SEPETİM</h3>
          </div>
          <button class="cart-drawer-close" id="cartCloseBtn" aria-label="Kapat">✕</button>
        </div>

        <div class="cart-drawer-items" id="cartItemsList">
          <!-- Dinamik doldurulur -->
        </div>

        <div class="cart-drawer-footer" id="cartFooter">
          <div class="cart-summary-row">
            <span>Kargo & Sigortalı Sevkiyat</span>
            <span style="color: #16A34A; font-weight: 700;">ÜCRETSİZ</span>
          </div>
          <div class="cart-summary-row">
            <span>Fitment Kontrolü & Montaj</span>
            <span style="color: #16A34A; font-weight: 700;">HEDİYE</span>
          </div>
          <div class="cart-summary-row total-row">
            <span>Genel Toplam (KDV Dahil)</span>
            <span class="cart-total-price" id="cartTotalPrice">₺0</span>
          </div>

          <button class="btn-checkout-action" id="btnCheckout" onclick="proceedToCheckout()">
            SİPARİŞİ TAMAMLA & FİTMENT ONAYI →
          </button>
          <button class="btn-continue-shopping" id="btnContinueShopping" onclick="closeCartDrawer()">
            Alışverişe Devam Et
          </button>
        </div>
      </div>

      <!-- Toast Bildirim Kutusu -->
      <div class="cart-toast" id="cartToast">
        <span class="toast-icon">✓</span>
        <div class="toast-text" id="toastMessage">Ürün sepete eklendi!</div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', drawerHtml);
  }

  // Kapatma eventleri
  const closeBtn = document.getElementById('cartCloseBtn');
  const overlay = document.getElementById('cartOverlay');
  if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
  if (overlay) overlay.addEventListener('click', closeCartDrawer);

  // Sepet butonlarını drawer açmaya bağla
  document.querySelectorAll('.btn-header-cart, .topbar-icon-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });
}

function updateCartBadges() {
  const totalCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  document.querySelectorAll('.cart-pill').forEach(badge => {
    badge.textContent = totalCount;
  });
  try {
    localStorage.setItem('janteez_cart', JSON.stringify(cart));
  } catch (e) {}
}

function openCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  renderCartDrawerItems();
  if (drawer && overlay) {
    drawer.classList.add('open');
    overlay.classList.add('open');
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if (drawer && overlay) {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  }
}

function addToCart(productId) {
  if (typeof WHEEL_PRODUCTS === 'undefined') return;
  const product = WHEEL_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      priceFormatted: product.priceFormatted,
      image: product.image,
      category: product.category,
      categoryLabel: product.categoryLabel,
      quantity: 1
    });
  }

  updateCartBadges();
  showToast(`${product.brand} - ${product.name} (Takım) sepete eklendi!`);
  openCartDrawer();
}

function updateCartItemQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity = (item.quantity || 1) + delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  updateCartBadges();
  renderCartDrawerItems();
}

function removeCartItem(productId) {
  cart = cart.filter(i => i.id !== productId);
  updateCartBadges();
  renderCartDrawerItems();
}

function renderCartDrawerItems() {
  const listEl = document.getElementById('cartItemsList');
  const totalEl = document.getElementById('cartTotalPrice');
  const footerEl = document.getElementById('cartFooter');
  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div style="text-align: center; padding: 50px 20px; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 12px; opacity: 0.6;">🛒</div>
        <h4 style="font-family: var(--font-heading); font-size: 1.15rem; color: var(--text-main); margin-bottom: 6px;">Sepetiniz Henüz Boş</h4>
        <p style="font-size: 0.8125rem; margin-bottom: 20px;">Aracınıza uygun performans, premium veya konfor jant modellerini keşfedin.</p>
        <a href="/tum-jantlar/" class="btn-card-quote" style="display: inline-block; padding: 10px 20px;" onclick="closeCartDrawer()">Jant Kataloğunu İncele</a>
      </div>
    `;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (footerEl) footerEl.style.display = 'block';

  let total = 0;
  listEl.innerHTML = cart.map(item => {
    const itemTotal = item.price * (item.quantity || 1);
    total += itemTotal;
    return `
      <div class="cart-drawer-item">
        <img src="${item.image}" alt="${item.brand} ${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div style="font-family: var(--font-brand); font-size: 0.95rem; font-weight: 800; color: #0F172A;">${item.brand}</div>
          <div style="font-size: 0.8125rem; font-weight: 600; color: var(--text-muted); margin-bottom: 4px;">${item.name} (4 Adet Takım)</div>
          <div style="font-size: 0.875rem; font-weight: 800; color: var(--primary-accent); margin-bottom: 8px;">₺${itemTotal.toLocaleString('tr-TR')}</div>
          
          <div class="cart-item-controls">
            <div class="cart-qty-box">
              <button class="cart-qty-btn" onclick="updateCartItemQty('${item.id}', -1)">-</button>
              <span class="cart-qty-val">${item.quantity || 1}</span>
              <button class="cart-qty-btn" onclick="updateCartItemQty('${item.id}', 1)">+</button>
            </div>
            <button class="cart-item-del-btn" onclick="removeCartItem('${item.id}')" title="Kaldır">Kaldır</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (totalEl) {
    totalEl.textContent = `₺${total.toLocaleString('tr-TR')}`;
  }
}

function showToast(msg) {
  const toast = document.getElementById('cartToast');
  const msgEl = document.getElementById('toastMessage');
  if (toast && msgEl) {
    msgEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert('Sepetinizde henüz ürün bulunmamaktadır.');
    return;
  }
  window.location.href = '/odeme/';
}

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('siteNav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const isVisible = nav.style.display === 'flex';
      nav.style.display = isVisible ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = window.innerWidth <= 768 ? '64px' : '76px';
      nav.style.left = '0';
      nav.style.width = '100%';
      nav.style.zIndex = '998';
      nav.style.background = '#FFFFFF';
      nav.style.padding = '20px';
      nav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
      btn.textContent = isVisible ? '☰' : '✕';
    });
  }
}

/* ==========================================================================
   HERO SELECTOR TABS & SEARCH FORM
   ========================================================================== */
function initHeroSelector() {
  const tabWheel = document.getElementById('tabByWheel');
  const tabCar = document.getElementById('tabByCar');
  const form = document.getElementById('heroWheelSearchForm');
  const wheelFields = document.getElementById('wheelSearchFields');
  const carFields = document.getElementById('carSearchFields');
  const carMakeSel = document.getElementById('selCarMake');
  const carModelSel = document.getElementById('selCarModel');
  let searchMode = 'wheel';

  // Araç Markalarını Doldur
  if (carMakeSel && typeof TURKEY_VEHICLE_MAP !== 'undefined') {
    Object.keys(TURKEY_VEHICLE_MAP).forEach(make => {
      const opt = document.createElement('option');
      opt.value = make;
      opt.textContent = make;
      carMakeSel.appendChild(opt);
    });

    carMakeSel.addEventListener('change', () => {
      const make = carMakeSel.value;
      carModelSel.innerHTML = '';
      if (!make || !TURKEY_VEHICLE_MAP[make]) {
        carModelSel.disabled = true;
        carModelSel.innerHTML = '<option value="">Önce Marka Seçin</option>';
        return;
      }
      carModelSel.disabled = false;
      const allOpt = document.createElement('option');
      allOpt.value = '';
      allOpt.textContent = 'Tüm Modeller';
      carModelSel.appendChild(allOpt);
      TURKEY_VEHICLE_MAP[make].forEach(model => {
        const opt = document.createElement('option');
        opt.value = model;
        opt.textContent = model;
        carModelSel.appendChild(opt);
      });
    });
  }

  if (tabWheel && tabCar) {
    tabWheel.addEventListener('click', () => {
      searchMode = 'wheel';
      tabWheel.classList.add('active');
      tabCar.classList.remove('active');
      if (wheelFields) wheelFields.style.display = 'grid';
      if (carFields) carFields.style.display = 'none';
    });

    tabCar.addEventListener('click', () => {
      searchMode = 'car';
      tabCar.classList.add('active');
      tabWheel.classList.remove('active');
      if (wheelFields) wheelFields.style.display = 'none';
      if (carFields) carFields.style.display = 'grid';
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const params = [];

      if (searchMode === 'car') {
        const make = carMakeSel ? carMakeSel.value : '';
        const model = carModelSel ? carModelSel.value : '';
        const carDiam = document.getElementById('selCarDiameter') ? document.getElementById('selCarDiameter').value : '';
        if (make) params.push(`aracMarka=${encodeURIComponent(make)}`);
        if (model) params.push(`aracModel=${encodeURIComponent(model)}`);
        if (carDiam) params.push(`cap=${encodeURIComponent(carDiam)}`);
      } else {
        const diameter = document.getElementById('selDiameter') ? document.getElementById('selDiameter').value : '';
        const category = document.getElementById('selCategory') ? document.getElementById('selCategory').value : '';
        const brand = document.getElementById('selBrand') ? document.getElementById('selBrand').value : '';
        if (category) params.push(`kategori=${encodeURIComponent(category)}`);
        if (brand) params.push(`marka=${encodeURIComponent(brand)}`);
        if (diameter) params.push(`cap=${encodeURIComponent(diameter)}`);
      }

      let target = '/tum-jantlar/';
      if (params.length > 0) target += `?${params.join('&')}`;

      window.location.href = target;
    });
  }
}

/* ==========================================================================
   FEATURED WHEEL GRID (HOMEPAGE)
   ========================================================================== */
function initFeaturedGrid() {
  const container = document.getElementById('featuredGrid');
  if (!container || typeof WHEEL_PRODUCTS === 'undefined') return;

  const filterBtns = document.querySelectorAll('.cat-filter-btn');

  function renderFeatured(category = 'all') {
    let list = [...WHEEL_PRODUCTS];
    if (category !== 'all') {
      list = list.filter(p => p.category === category);
    }
    if (category === 'all') {
      list = list.slice(0, 8);
    }

    container.innerHTML = list.map(p => renderWheelCard(p)).join('');
    attachCardEvents();
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFeatured(btn.dataset.filter);
    });
  });

  renderFeatured('all');
}

/* ==========================================================================
   CATALOG PAGE (URUNLER.HTML)
   ========================================================================== */
function initCatalogPage() {
  const container = document.getElementById('productsContainer');
  const countBadge = document.getElementById('productCountBadge');
  const tabs = document.querySelectorAll('.filter-tab');
  const searchInput = document.getElementById('catalogSearch');
  const brandFilter = document.getElementById('brandFilter');
  const diameterFilter = document.getElementById('diameterFilter');
  const sortFilter = document.getElementById('sortFilter');

  if (!container || typeof WHEEL_PRODUCTS === 'undefined') return;

  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get('kategori') || 'all';
  const initialBrand = urlParams.get('marka') || '';
  const initialDiameter = urlParams.get('cap') || '';
  let activeCarMake = urlParams.get('aracMarka') || '';
  let activeCarModel = urlParams.get('aracModel') || '';

  if (diameterFilter && initialDiameter) {
    diameterFilter.value = initialDiameter;
  }

  function matchesVehicleCompatibility(product, make, model) {
    if (!make) return true;
    const compatText = (product.specs.compatibility || []).join(' ').toLowerCase();
    const pcdText = (product.specs.pcd || '').toLowerCase();

    const makeRules = {
      'BMW': { aliases: ['bmw'], pcds: ['5x112', '5x120'] },
      'Mercedes': { aliases: ['mercedes'], pcds: ['5x112'] },
      'Porsche': { aliases: ['porsche'], pcds: ['5x112', '5x120'], premiumOnly: true },
      'Ferrari': { aliases: ['ferrari'], pcds: ['5x112', '5x120'], premiumOnly: true },
      'Fiat': { aliases: ['fiat'], pcds: ['5x98', '4x100', '5x112'] },
      'Renault': { aliases: ['renault'], pcds: ['4x100', '5x114.3', '5x112'] },
      'Citroen': { aliases: ['citroen'], pcds: ['4x100', '5x112', '5x114.3'] },
      'Volkswagen': { aliases: ['vw', 'volkswagen'], pcds: ['5x112', '5x100'] },
      'Cupra': { aliases: ['cupra', 'seat'], pcds: ['5x112'] },
      'Seat': { aliases: ['seat', 'cupra'], pcds: ['5x112', '5x100'] },
      'Honda': { aliases: ['honda'], pcds: ['5x114.3'] },
      'Audi': { aliases: ['audi'], pcds: ['5x112', '5x100'] }
    };

    const rule = makeRules[make] || { aliases: [make.toLowerCase()], pcds: [] };
    const hasCompatAlias = rule.aliases.some(a => compatText.includes(a));
    const hasPcdMatch = rule.pcds.some(pcd => pcdText.includes(pcd));

    if (rule.premiumOnly) {
      if (!hasCompatAlias && product.category === 'konfor') return false;
      return hasCompatAlias || (hasPcdMatch && (product.category === 'performans' || product.category === 'premium'));
    }

    if (!hasCompatAlias && !hasPcdMatch) return false;
    if (!model) return true;

    // Eğer model adı veya kasa kodu ürünün uyumluluk listesinde birebir geçiyorsa öncelik ver,
    // aksi halde bijon/platform uyumuna göre listele
    const modelTokens = model.toLowerCase().replace(/[(),\/]/g, ' ').split(/\s+/).filter(t => t.length >= 2 && !['serisi', 'pro', 'sportback', 'sedan', 'hatchback', 'electric', 'elektrikli', 'nesil'].includes(t));
    const directModelMatch = modelTokens.some(tok => compatText.includes(tok));
    if (directModelMatch) return true;

    // Platform bazlı ek filtre: BMW eski E/F kasa -> 5x120, yeni G/F40/U kasa -> 5x112
    if (make === 'BMW') {
      const hasG = /\b(g\d{2}|f40|f44|f45|f46|f48|f49|f70|f74|f78|u06|u10|u11)\b/i.test(model);
      const hasEF = /\b(e\d{2}|f01|f02|f06|f07|f10|f11|f12|f13|f15|f16|f18|f20|f21|f22|f23|f25|f26|f30|f31|f32|f33|f34|f35|f36|f39|f80|f82|f83|f85|f86|f87)\b/i.test(model);
      if (hasG && !hasEF) return pcdText.includes('5x112');
      if (hasEF && !hasG) return pcdText.includes('5x120');
    }

    return hasCompatAlias || hasPcdMatch;
  }

  if (brandFilter) {
    const brands = [...new Set(WHEEL_PRODUCTS.map(p => p.brand))];
    brands.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      if (b === initialBrand) opt.selected = true;
      brandFilter.appendChild(opt);
    });
  }

  tabs.forEach(tab => {
    if (tab.dataset.category === activeCategory) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }

    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category;
      applyFilters();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (brandFilter) brandFilter.addEventListener('change', applyFilters);
  if (diameterFilter) diameterFilter.addEventListener('change', applyFilters);
  if (sortFilter) sortFilter.addEventListener('change', applyFilters);

  function applyFilters() {
    let filtered = [...WHEEL_PRODUCTS];

    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    if (activeCarMake) {
      filtered = filtered.filter(p => matchesVehicleCompatibility(p, activeCarMake, activeCarModel));
    }

    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (query) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    const selectedBrand = brandFilter ? brandFilter.value : '';
    if (selectedBrand) {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    const selectedDiameter = diameterFilter ? diameterFilter.value : '';
    if (selectedDiameter) {
      filtered = filtered.filter(p => p.specs.diameter.includes(selectedDiameter));
    }

    const sortVal = sortFilter ? sortFilter.value : 'default';
    if (sortVal === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (countBadge) {
      if (activeCarMake) {
        const carLabel = activeCarModel ? `${activeCarMake} ${activeCarModel}` : activeCarMake;
        countBadge.innerHTML = `🚗 <strong>${carLabel}</strong> için ${filtered.length} Uyumlu Jant <button type="button" onclick="resetFilters()" style="margin-left:8px;background:#0F172A;color:#C6F566;border:none;padding:2px 8px;border-radius:4px;cursor:pointer;font-size:0.72rem;">✕ Temizle</button>`;
      } else {
        countBadge.textContent = `${filtered.length} Ürün Listeleniyor`;
      }
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #FFFFFF; border: 1px solid var(--border-light); border-radius: var(--radius-sm);">
          <div style="font-size: 2.5rem; margin-bottom: 10px;">🔍</div>
          <h3 style="font-family: var(--font-heading); font-size: 1.25rem; margin-bottom: 6px;">Aradığınız Kriterlere Uygun Jant Bulunamadı</h3>
          <p style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 16px;">Lütfen farklı bir filtre veya arama terimi deneyin.</p>
          <button class="btn-card-details" onclick="resetFilters()">Filtreleri Temizle</button>
        </div>
      `;
    } else {
      container.innerHTML = filtered.map(p => renderWheelCard(p)).join('');
    }

    attachCardEvents();
  }

  applyFilters();

  window.resetFilters = () => {
    if (searchInput) searchInput.value = '';
    if (brandFilter) brandFilter.value = '';
    if (diameterFilter) diameterFilter.value = '';
    if (sortFilter) sortFilter.value = 'default';
    activeCategory = 'all';
    activeCarMake = '';
    activeCarModel = '';
    tabs.forEach(t => t.classList.toggle('active', t.dataset.category === 'all'));
    applyFilters();
  };
}

/* ==========================================================================
   RENDER WHEEL CARD (SEPETE EKLE BUTONLU)
   ========================================================================== */
function renderWheelCard(p) {
  const badgeMap = {
    performans: { class: 'badge-perf', label: '⚡ PERFORMANS' },
    premium: { class: 'badge-prem', label: '👑 PREMIUM' },
    konfor: { class: 'badge-comf', label: '✨ KONFOR' }
  };
  const badge = badgeMap[p.category] || badgeMap.performans;
  const productUrl = p.url || `urun.html?id=${p.id}`;
  const st = p.stockStatus || 'instock';
  const stockMap = {
    instock: { cls: 'stock-in', label: '● Stokta' },
    lowstock: { cls: 'stock-low', label: '● Son Adetler' },
    outofstock: { cls: 'stock-out', label: '● Tükendi' }
  };
  const stockInfo = stockMap[st] || stockMap.instock;
  const isOut = st === 'outofstock';

  return `
    <div class="wheel-card" data-id="${p.id}" data-category="${p.category}">
      <span class="wheel-card-badge ${badge.class}">${badge.label}</span>

      <a href="${productUrl}" class="wheel-card-img-wrap" style="display: flex;">
        <img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy">
      </a>

      <div class="wheel-brand-name">${p.brand}</div>
      <a href="${productUrl}" class="wheel-model-title" style="display: block;">${p.name}</a>
      <div class="wheel-price-row">
        <div class="wheel-price-text">${p.priceFormatted} <span style="font-size: 0.65rem; color: var(--text-muted); font-weight: normal;">/ Takım</span></div>
        <span class="wheel-stock-pill ${stockInfo.cls}">${stockInfo.label}</span>
      </div>

      <div class="wheel-card-actions">
        <a href="${productUrl}" class="btn-card-details" style="text-align: center;">İncele</a>
        <button class="btn-card-quote add-to-cart-btn" data-id="${p.id}" ${isOut ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
          ${isOut ? 'Stokta Yok' : '🛒 Sepete Ekle'}
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PRODUCT DETAIL PAGE (URUN.HTML)
   ========================================================================== */
function initProductDetailPage() {
  const root = document.getElementById('productDetailRoot');
  if (!root || typeof WHEEL_PRODUCTS === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const normPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') + '/';

  const urlAliases = {
    '/urun/bbs/fi-r/': 'bbs-fir',
    '/urun/bbs/sr-xr/': 'bbs-sr',
    '/urun/rotiform/las-r/': 'rotiform-rse'
  };

  let product = null;
  if (productId) {
    product = WHEEL_PRODUCTS.find(p => p.id === productId);
  }
  if (!product && normPath.startsWith('/urun/')) {
    product = WHEEL_PRODUCTS.find(p => p.url && p.url.toLowerCase() === normPath);
    if (!product && urlAliases[normPath]) {
      product = WHEEL_PRODUCTS.find(p => p.id === urlAliases[normPath]);
    }
  }

  if (!product) {
    document.title = 'Ürün Bulunamadı | JANTEEZ';
    root.innerHTML = `
      <div class="product-not-found">
        <div style="font-size: 3rem; margin-bottom: 12px;">🔍</div>
        <h1 style="font-family: var(--font-heading); font-size: 1.75rem; margin-bottom: 10px;">ÜRÜN BULUNAMADI</h1>
        <p style="color: var(--text-muted); margin-bottom: 24px;">Aradığınız jant modeli kataloğumuzda bulunamadı veya kaldırılmış olabilir.</p>
        <a href="/tum-jantlar/" class="btn-red-action">TÜM JANTLARA DÖN</a>
      </div>
    `;
    return;
  }

  document.title = `${product.brand} ${product.name} | JANTEEZ`;

  const badgeMap = {
    performans: { class: 'badge-perf', label: '⚡ PERFORMANS' },
    premium: { class: 'badge-prem', label: '👑 PREMIUM' },
    konfor: { class: 'badge-comf', label: '✨ KONFOR' }
  };
  const badge = badgeMap[product.category] || badgeMap.performans;
  const installmentPrice = Math.round(product.price / 12).toLocaleString('tr-TR');

  const images = (product.images && product.images.length > 0) ? product.images : [product.image];
  const st = product.stockStatus || 'instock';
  const stockCount = typeof product.stockCount === 'number' ? product.stockCount : 8;
  const stockMeta = {
    instock: { cls: 'stock-in', label: `✓ Stokta (${stockCount} Takım)` },
    lowstock: { cls: 'stock-low', label: `⚠ Son ${stockCount} Takım` },
    outofstock: { cls: 'stock-out', label: '✕ Stokta Yok' }
  }[st] || { cls: 'stock-in', label: '✓ Stokta' };
  const isOut = st === 'outofstock';

  root.innerHTML = `
    <nav class="pd-breadcrumb" aria-label="Breadcrumb">
      <a href="/anasayfa/">Ana Sayfa</a>
      <span>/</span>
      <a href="/tum-jantlar/">Tüm Jantlar</a>
      <span>/</span>
      <a href="/tum-jantlar/?kategori=${product.category}">${product.categoryLabel}</a>
      <span>/</span>
      <span class="current">${product.brand} ${product.name}</span>
    </nav>

    <div class="pd-hero-grid">
      <div class="pd-gallery-card">
        <div class="pd-badges-row">
          <span class="wheel-card-badge ${badge.class}" style="position: static;">${badge.label}</span>
          <span class="pd-tag-pill">${product.badge}</span>
          <span class="wheel-stock-pill ${stockMeta.cls}">${stockMeta.label}</span>
          <span class="pd-rating-pill">★ ${product.rating.toFixed(1)}</span>
        </div>
        <div class="pd-image-stage">
          <img id="pdMainImg" src="${images[0]}" alt="${product.brand} ${product.name}">
        </div>
        ${images.length > 1 ? `
        <div class="pd-thumbs-row">
          ${images.map((imgSrc, idx) => `
            <button type="button" class="pd-thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${imgSrc}" aria-label="Görsel ${idx + 1}">
              <img src="${imgSrc}" alt="${product.brand} ${product.name} ${idx + 1}">
            </button>
          `).join('')}
        </div>
        ` : ''}
        <div class="pd-quick-metrics">
          <div class="pd-metric-box">
            <span class="pd-metric-label">Menşei</span>
            <strong class="pd-metric-val">${product.specs.origin}</strong>
          </div>
          <div class="pd-metric-box">
            <span class="pd-metric-label">Birim Ağırlık</span>
            <strong class="pd-metric-val">${product.specs.weight}</strong>
          </div>
          <div class="pd-metric-box">
            <span class="pd-metric-label">Çap Aralığı</span>
            <strong class="pd-metric-val">${product.specs.diameter}</strong>
          </div>
        </div>
      </div>

      <div class="pd-info-card">
        <div class="pd-brand-label">${product.brand}</div>
        <h1 class="pd-title">${product.name}</h1>

        <div class="pd-price-block">
          <div class="pd-price-main">${product.priceFormatted} <span class="pd-price-unit">/ 4 Adet Takım</span></div>
          <div class="pd-price-sub">💳 12 Aya Varan Taksit: <strong>₺${installmentPrice} / ay</strong> &nbsp;•&nbsp; KDV Dahil</div>
        </div>

        <p class="pd-description">${product.description}</p>

        ${product.marketPowerTitle ? `
        <div class="pd-market-power-box">
          <div class="pd-market-power-head">
            <span class="pd-market-badge">⚙️ MODEL ÖZETİ &amp; MÜHENDİSLİK</span>
            <strong>${product.marketPowerTitle}</strong>
          </div>
          <p>${product.marketPowerDesc}</p>
        </div>
        ` : ''}

        <div class="pd-spec-highlights">
          <div class="pd-highlight-row">
            <span>Bijon (PCD):</span>
            <strong>${product.specs.pcd}</strong>
          </div>
          <div class="pd-highlight-row">
            <span>Ofset (ET):</span>
            <strong>${product.specs.et}</strong>
          </div>
          <div class="pd-highlight-row">
            <span>Genişlik (J):</span>
            <strong>${product.specs.width}</strong>
          </div>
          <div class="pd-highlight-row">
            <span>Yüzey / Renk:</span>
            <strong>${product.specs.finish}</strong>
          </div>
        </div>

        <div class="pd-cta-group">
          <button class="btn-red-action pd-add-btn" id="pdAddToCartBtn" ${isOut ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
            ${isOut ? 'STOKTA YOK' : `🛒 SEPETE EKLE (${product.priceFormatted})`}
          </button>
          <a href="/iletisim/" class="btn-card-details pd-consult-btn">
            ⚙️ Fitment Danışmanı
          </a>
        </div>

        <div class="pd-trust-list">
          <div>✓ <strong>%100 Fitment Garantisi:</strong> Sipariş sonrası aracınıza göre şasi &amp; kaliper kontrolü</div>
          <div>✓ <strong>Ücretsiz &amp; Sigortalı Kargo:</strong> Türkiye geneli korumalı kutu sevkiyatı</div>
          <div>✓ <strong>Maslak Workshop:</strong> Dilerseniz temassız montaj ve lazer balans randevusu</div>
        </div>
      </div>
    </div>

    <div class="pd-details-grid">
      <div class="pd-panel-card">
        <h2 class="pd-panel-title">ÖNE ÇIKAN MÜHENDİSLİK ÖZELLİKLERİ</h2>
        <ul class="pd-features-list">
          ${product.features.map(f => `<li><span class="pd-check">✓</span><span>${f}</span></li>`).join('')}
        </ul>

        <h3 class="pd-sub-title">Uyumlu Popüler Araç Platformları</h3>
        <div class="pd-compat-chips">
          ${product.specs.compatibility.map(car => `<span class="pd-compat-chip">🚗 ${car}</span>`).join('')}
        </div>
      </div>

      <div class="pd-panel-card">
        <h2 class="pd-panel-title">TEKNİK ÖZELLİKLER TABLOSU</h2>
        <table class="modal-spec-table" style="margin-bottom: 0;">
          <tbody>
            <tr><td class="label">Marka</td><td class="val">${product.brand}</td></tr>
            <tr><td class="label">Kategori</td><td class="val">${product.categoryLabel}</td></tr>
            <tr><td class="label">Çap Seçenekleri</td><td class="val">${product.specs.diameter}</td></tr>
            <tr><td class="label">Genişlik (J)</td><td class="val">${product.specs.width}</td></tr>
            <tr><td class="label">Bijon Aralığı (PCD)</td><td class="val">${product.specs.pcd}</td></tr>
            <tr><td class="label">Ofset (ET) Aralığı</td><td class="val">${product.specs.et}</td></tr>
            <tr><td class="label">Malzeme / Üretim</td><td class="val">${product.specs.material}</td></tr>
            <tr><td class="label">Birim Ağırlık</td><td class="val">${product.specs.weight}</td></tr>
            <tr><td class="label">Renk / Kaplama</td><td class="val">${product.specs.finish}</td></tr>
            <tr><td class="label">Menşei Ülke</td><td class="val">${product.specs.origin}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  const addBtn = document.getElementById('pdAddToCartBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addToCart(product.id);
    });
  }

  // Galeri thumbnail geçişleri
  const mainImg = document.getElementById('pdMainImg');
  document.querySelectorAll('.pd-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (mainImg) mainImg.src = btn.dataset.src;
      document.querySelectorAll('.pd-thumb-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Benzer jantlar
  const relatedSection = document.getElementById('relatedProductsSection');
  const relatedGrid = document.getElementById('relatedWheelsGrid');
  if (relatedSection && relatedGrid) {
    const sameCat = WHEEL_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category);
    const others = WHEEL_PRODUCTS.filter(p => p.id !== product.id && p.category !== product.category);
    const related = [...sameCat, ...others].slice(0, 4);

    if (related.length > 0) {
      relatedSection.style.display = 'block';
      relatedGrid.innerHTML = related.map(p => renderWheelCard(p)).join('');
      attachCardEvents();
    }
  }
}

/* ==========================================================================
   ATTACH CARD EVENTS (INCELE & SEPETE EKLE)
   ========================================================================== */
function attachCardEvents() {
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });

  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id);
    });
  });
}

/* ==========================================================================
   MODAL LOGIC
   ========================================================================== */
function initModal() {
  const overlay = document.getElementById('productModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!overlay) return;

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });
}

function openModal(productId) {
  const overlay = document.getElementById('productModal');
  if (!overlay || typeof WHEEL_PRODUCTS === 'undefined') return;

  const product = WHEEL_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  document.getElementById('modalImg').src = product.image;
  document.getElementById('modalImg').alt = `${product.brand} ${product.name}`;
  document.getElementById('modalBrand').textContent = product.brand;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalDesc').textContent = product.description;
  document.getElementById('modalPrice').textContent = `${product.priceFormatted} (4 Adet Takım)`;

  const specTbody = document.getElementById('modalSpecsBody');
  if (specTbody) {
    specTbody.innerHTML = `
      <tr><td class="label">Kategori</td><td class="val">${product.categoryLabel}</td></tr>
      <tr><td class="label">Çap Seçenekleri</td><td class="val">${product.specs.diameter}</td></tr>
      <tr><td class="label">Genişlik (J)</td><td class="val">${product.specs.width}</td></tr>
      <tr><td class="label">Bijon Aralığı (PCD)</td><td class="val">${product.specs.pcd}</td></tr>
      <tr><td class="label">Ofset (ET) Aralığı</td><td class="val">${product.specs.et}</td></tr>
      <tr><td class="label">Malzeme / Üretim</td><td class="val">${product.specs.material}</td></tr>
      <tr><td class="label">Birim Ağırlık</td><td class="val">${product.specs.weight}</td></tr>
      <tr><td class="label">Menşei Ülke</td><td class="val">${product.specs.origin}</td></tr>
      <tr><td class="label">Örnek Araç Uyumu</td><td class="val">${product.specs.compatibility.join(', ')}</td></tr>
    `;
  }

  // Modaldaki Sepete Ekle butonunu bağla
  const cartBtn = document.getElementById('modalAddToCartBtn') || document.getElementById('modalQuoteBtn');
  if (cartBtn) {
    cartBtn.textContent = '🛒 Sepete Ekle';
    cartBtn.onclick = () => {
      addToCart(product.id);
      closeModal();
    };
  }

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('productModal');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

