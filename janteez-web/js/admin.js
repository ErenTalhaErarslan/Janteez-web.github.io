/**
 * JANTEEZ Admin Paneli (/admin/)
 * Giriş doğrulama, ürün ekleme/silme/güncelleme, fiyat & stok yönetimi
 */

const ADMIN_SESSION_KEY = 'janteez_admin_auth';
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'janteez2026'
};

let adminProducts = [];

document.addEventListener('DOMContentLoaded', () => {
  initAdminAuth();
});

function initAdminAuth() {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  const loginForm = document.getElementById('adminLoginForm');
  const errorMsg = document.getElementById('loginErrorMsg');
  const logoutBtn = document.getElementById('btnAdminLogout');

  const isAuthed = sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  if (isAuthed) {
    loginSection.style.display = 'none';
    dashboardSection.style.display = 'block';
    initDashboard();
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('loginUsername').value.trim();
      const pass = document.getElementById('loginPassword').value;

      if (user === ADMIN_CREDENTIALS.username && pass === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
        errorMsg.style.display = 'none';
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        initDashboard();
      } else {
        errorMsg.style.display = 'block';
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      window.location.reload();
    });
  }
}

function loadAdminProducts() {
  try {
    const saved = localStorage.getItem(JANTEEZ_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {}
  return DEFAULT_WHEEL_PRODUCTS.map(p => ({ ...p }));
}

function saveAdminProducts() {
  try {
    localStorage.setItem(JANTEEZ_STORAGE_KEY, JSON.stringify(adminProducts));
  } catch (e) {
    alert('Tarayıcı depolama alanına kaydedilemedi.');
  }
}

function formatPriceTR(num) {
  return '₺' + Number(num || 0).toLocaleString('tr-TR');
}

function initDashboard() {
  adminProducts = loadAdminProducts();

  const searchInput = document.getElementById('adminSearchInput');
  const catFilter = document.getElementById('adminCategoryFilter');
  const stockFilter = document.getElementById('adminStockFilter');

  searchInput.addEventListener('input', renderAdminTable);
  catFilter.addEventListener('change', renderAdminTable);
  stockFilter.addEventListener('change', renderAdminTable);

  document.getElementById('btnAddNewProduct').addEventListener('click', () => openProductModal(null));
  document.getElementById('btnCloseFormModal').addEventListener('click', closeProductModal);
  document.getElementById('btnCancelFormModal').addEventListener('click', closeProductModal);
  document.getElementById('btnResetCatalog').addEventListener('click', handleResetCatalog);
  document.getElementById('btnExportDataJs').addEventListener('click', handleExportDataJs);
  document.getElementById('adminProductForm').addEventListener('submit', handleSaveProductForm);

  // Marka veya model yazıldıkça yeni ürün için URL otomatik önerilsin
  const fBrand = document.getElementById('fBrand');
  const fName = document.getElementById('fName');
  const fUrl = document.getElementById('fUrl');
  const autoSlugUrl = () => {
    if (document.getElementById('editOriginalId').value) return;
    const b = slugify(fBrand.value);
    const n = slugify(fName.value);
    if (b && n) fUrl.value = `/urun/${b}/${n}/`;
  };
  fBrand.addEventListener('input', autoSlugUrl);
  fName.addEventListener('input', autoSlugUrl);

  updateStats();
  renderAdminTable();
}

function slugify(str) {
  return (str || '')
    .toLowerCase()
    .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
    .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function updateStats() {
  const total = adminProducts.length;
  const inStock = adminProducts.filter(p => (p.stockStatus || 'instock') === 'instock').length;
  const lowStock = adminProducts.filter(p => p.stockStatus === 'lowstock').length;
  const outStock = adminProducts.filter(p => p.stockStatus === 'outofstock').length;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statInStock').textContent = inStock;
  document.getElementById('statLowStock').textContent = lowStock;
  document.getElementById('statOutStock').textContent = outStock;
}

function renderAdminTable() {
  const tbody = document.getElementById('adminProductsTbody');
  const query = document.getElementById('adminSearchInput').value.trim().toLowerCase();
  const cat = document.getElementById('adminCategoryFilter').value;
  const stock = document.getElementById('adminStockFilter').value;

  const filtered = adminProducts.filter(p => {
    const matchQ = !query || p.brand.toLowerCase().includes(query) || p.name.toLowerCase().includes(query);
    const matchCat = cat === 'all' || p.category === cat;
    const st = p.stockStatus || 'instock';
    const matchStock = stock === 'all' || st === stock;
    return matchQ && matchCat && matchStock;
  });

  document.getElementById('adminResultCount').textContent = `${filtered.length} ürün`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 40px; color: #94A3B8;">
          Filtreye uygun ürün bulunamadı.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(p => {
    const st = p.stockStatus || 'instock';
    const count = typeof p.stockCount === 'number' ? p.stockCount : 8;
    return `
      <tr>
        <td>
          <div class="admin-prod-cell">
            <img src="${p.image}" alt="${p.brand} ${p.name}" class="admin-prod-thumb">
            <div>
              <div style="font-size: 0.72rem; color: var(--primary-accent); font-weight: 800;">${p.brand}</div>
              <div style="font-weight: 700; color: #FFFFFF;">${p.name}</div>
              <div style="font-size: 0.72rem; color: #64748B;">${p.url || ''}</div>
            </div>
          </div>
        </td>
        <td>
          <span style="text-transform: uppercase; font-size: 0.74rem; font-weight: 700; color: #CBD5E1;">
            ${p.categoryLabel || p.category}
          </span>
        </td>
        <td>
          <input type="number" class="admin-inline-input" style="width: 110px;" value="${p.price}" min="0" step="100"
            onchange="quickUpdatePrice('${p.id}', this.value)">
        </td>
        <td>
          <select class="admin-stock-select ${st}" onchange="quickUpdateStockStatus('${p.id}', this.value, this)">
            <option value="instock" ${st === 'instock' ? 'selected' : ''}>Stokta</option>
            <option value="lowstock" ${st === 'lowstock' ? 'selected' : ''}>Son Adetler</option>
            <option value="outofstock" ${st === 'outofstock' ? 'selected' : ''}>Tükendi</option>
          </select>
        </td>
        <td>
          <input type="number" class="admin-inline-input" style="width: 68px;" value="${count}" min="0"
            onchange="quickUpdateStockCount('${p.id}', this.value)">
        </td>
        <td style="font-size: 0.78rem; color: #94A3B8;">
          <div>${p.specs?.diameter || '-'}</div>
          <div>${p.specs?.pcd || '-'}</div>
        </td>
        <td>
          <div style="display: flex; gap: 6px;">
            <button type="button" class="btn-admin-secondary" style="padding: 6px 10px; font-size: 0.75rem;" onclick="openProductModal('${p.id}')">✏️ Düzenle</button>
            <button type="button" class="btn-admin-danger" style="padding: 6px 10px; font-size: 0.75rem;" onclick="deleteProduct('${p.id}')">🗑 Sil</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

window.quickUpdatePrice = (id, newVal) => {
  const p = adminProducts.find(x => x.id === id);
  if (!p) return;
  const num = Math.max(0, Number(newVal) || 0);
  p.price = num;
  p.priceFormatted = formatPriceTR(num);
  saveAdminProducts();
};

window.quickUpdateStockStatus = (id, status, selectEl) => {
  const p = adminProducts.find(x => x.id === id);
  if (!p) return;
  p.stockStatus = status;
  if (status === 'outofstock') p.stockCount = 0;
  if (status === 'instock' && (!p.stockCount || p.stockCount === 0)) p.stockCount = 8;
  selectEl.className = `admin-stock-select ${status}`;
  saveAdminProducts();
  updateStats();
  renderAdminTable();
};

window.quickUpdateStockCount = (id, countVal) => {
  const p = adminProducts.find(x => x.id === id);
  if (!p) return;
  const num = Math.max(0, parseInt(countVal, 10) || 0);
  p.stockCount = num;
  if (num === 0) p.stockStatus = 'outofstock';
  else if (num <= 3) p.stockStatus = 'lowstock';
  else p.stockStatus = 'instock';
  saveAdminProducts();
  updateStats();
  renderAdminTable();
};

window.deleteProduct = (id) => {
  const p = adminProducts.find(x => x.id === id);
  if (!p) return;
  if (!confirm(`"${p.brand} ${p.name}" ürününü silmek istediğinize emin misiniz?`)) return;
  adminProducts = adminProducts.filter(x => x.id !== id);
  saveAdminProducts();
  updateStats();
  renderAdminTable();
};

window.openProductModal = (id) => {
  const modal = document.getElementById('productFormModal');
  const titleEl = document.getElementById('productFormTitle');
  const form = document.getElementById('adminProductForm');
  form.reset();

  if (id) {
    const p = adminProducts.find(x => x.id === id);
    if (!p) return;
    titleEl.textContent = `ÜRÜN DÜZENLE: ${p.brand} ${p.name}`;
    document.getElementById('editOriginalId').value = p.id;
    document.getElementById('fBrand').value = p.brand || '';
    document.getElementById('fName').value = p.name || '';
    document.getElementById('fCategory').value = p.category || 'performans';
    document.getElementById('fPrice').value = p.price || 0;
    document.getElementById('fStockStatus').value = p.stockStatus || 'instock';
    document.getElementById('fStockCount').value = typeof p.stockCount === 'number' ? p.stockCount : 8;
    document.getElementById('fUrl').value = p.url || '';
    document.getElementById('fBadge').value = p.badge || '';
    document.getElementById('fRating').value = p.rating || 4.8;
    document.getElementById('fImages').value = (p.images && p.images.length ? p.images : [p.image]).join('\n');
    document.getElementById('fDescription').value = p.description || '';
    document.getElementById('fMarketTitle').value = p.marketPowerTitle || '';
    document.getElementById('fMarketDesc').value = p.marketPowerDesc || '';
    document.getElementById('fDiameter').value = p.specs?.diameter || '';
    document.getElementById('fWidth').value = p.specs?.width || '';
    document.getElementById('fPcd').value = p.specs?.pcd || '';
    document.getElementById('fEt').value = p.specs?.et || '';
    document.getElementById('fMaterial').value = p.specs?.material || '';
    document.getElementById('fWeight').value = p.specs?.weight || '';
    document.getElementById('fFinish').value = p.specs?.finish || '';
    document.getElementById('fOrigin').value = p.specs?.origin || '';
    document.getElementById('fFeatures').value = (p.features || []).join('\n');
    document.getElementById('fCompat').value = (p.specs?.compatibility || []).join(', ');
  } else {
    titleEl.textContent = 'YENİ JANT EKLE';
    document.getElementById('editOriginalId').value = '';
    document.getElementById('fStockStatus').value = 'instock';
    document.getElementById('fStockCount').value = 8;
    document.getElementById('fRating').value = 4.9;
  }

  modal.classList.add('open');
};

function closeProductModal() {
  document.getElementById('productFormModal').classList.remove('open');
}

function handleSaveProductForm(e) {
  e.preventDefault();
  const originalId = document.getElementById('editOriginalId').value;
  const brand = document.getElementById('fBrand').value.trim().toUpperCase();
  const name = document.getElementById('fName').value.trim();
  const category = document.getElementById('fCategory').value;
  const categoryMap = { performans: 'Performans', premium: 'Premium', konfor: 'Konfor' };
  const price = Math.max(0, Number(document.getElementById('fPrice').value) || 0);
  const stockStatus = document.getElementById('fStockStatus').value;
  const stockCount = Math.max(0, parseInt(document.getElementById('fStockCount').value, 10) || 0);
  let url = document.getElementById('fUrl').value.trim();
  if (url && !url.startsWith('/')) url = '/' + url;
  if (url && !url.endsWith('/')) url = url + '/';

  const images = document.getElementById('fImages').value
    .split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean);

  const features = document.getElementById('fFeatures').value
    .split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean);

  const compatibility = document.getElementById('fCompat').value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  const productObj = {
    id: originalId || `${slugify(brand)}-${slugify(name)}-${Date.now().toString().slice(-4)}`,
    url: url || `/urun/${slugify(brand)}/${slugify(name)}/`,
    name,
    brand,
    category,
    categoryLabel: categoryMap[category] || 'Performans',
    badge: document.getElementById('fBadge').value.trim() || 'Yeni Sezon',
    marketPowerTitle: document.getElementById('fMarketTitle').value.trim(),
    marketPowerDesc: document.getElementById('fMarketDesc').value.trim(),
    image: images[0] || 'assets/wheels-v2/arceo-roma/1.webp',
    images: images.length ? images : ['assets/wheels-v2/arceo-roma/1.webp'],
    price,
    priceFormatted: formatPriceTR(price),
    stockStatus: stockCount === 0 ? 'outofstock' : stockStatus,
    stockCount,
    rating: Number(document.getElementById('fRating').value) || 4.8,
    description: document.getElementById('fDescription').value.trim(),
    features: features.length ? features : ['TÜV Onaylı', 'TPMS Sensör Uyumlu'],
    specs: {
      diameter: document.getElementById('fDiameter').value.trim() || '18" - 19"',
      width: document.getElementById('fWidth').value.trim() || '8.0J - 9.5J',
      pcd: document.getElementById('fPcd').value.trim() || '5x112',
      et: document.getElementById('fEt').value.trim() || 'ET35 - ET45',
      material: document.getElementById('fMaterial').value.trim() || 'Hafif Alaşım',
      weight: document.getElementById('fWeight').value.trim() || '9.8 kg',
      finish: document.getElementById('fFinish').value.trim() || 'Gloss Black',
      origin: document.getElementById('fOrigin').value.trim() || 'Avrupa',
      compatibility: compatibility.length ? compatibility : ['BMW', 'Mercedes', 'VW']
    }
  };

  if (originalId) {
    const idx = adminProducts.findIndex(x => x.id === originalId);
    if (idx !== -1) adminProducts[idx] = productObj;
  } else {
    adminProducts.unshift(productObj);
  }

  saveAdminProducts();
  updateStats();
  renderAdminTable();
  closeProductModal();
}

function handleResetCatalog() {
  if (!confirm('Tüm değişiklikler silinip varsayılan 27 ürünlük kataloğa dönülecek. Onaylıyor musunuz?')) return;
  localStorage.removeItem(JANTEEZ_STORAGE_KEY);
  adminProducts = DEFAULT_WHEEL_PRODUCTS.map(p => ({ ...p }));
  updateStats();
  renderAdminTable();
}

function handleExportDataJs() {
  const fileContent = `/**
 * Janteez - Güncel Jant Kataloğu Veri Tabanı (${adminProducts.length} Model)
 * Admin Panelinden Dışa Aktarıldı
 */

const TURKEY_VEHICLE_MAP = ${JSON.stringify(TURKEY_VEHICLE_MAP, null, 2)};

const DEFAULT_WHEEL_PRODUCTS = ${JSON.stringify(adminProducts, null, 2)};

const JANTEEZ_STORAGE_KEY = 'janteez_products_v1';
let WHEEL_PRODUCTS = (() => {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(JANTEEZ_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    }
  } catch (e) {}
  return DEFAULT_WHEEL_PRODUCTS.map(p => ({ ...p }));
})();
`;

  const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data.js';
  a.click();
  URL.revokeObjectURL(a.href);
}
