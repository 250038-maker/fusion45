const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=82';

const DEFAULT_APARTMENTS = [
  {
    id: 1, title: 'Zamonaviy 2 xonali kvartira', district: 'Chilonzor',
    metro: 'Chilonzor', rooms: 2, area: 58, floor: '4/9', price: 450,
    address: 'Chilonzor 5-kvartal', phone: '+998988867140', tag: 'TOP',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 2, title: 'Keng 3 xonali xonadon', district: 'Yunusobod',
    metro: 'Yunusobod', rooms: 3, area: 82, floor: '2/5', price: 560,
    address: 'Yunusobod 4-mavze', phone: '+998977263175', tag: 'YANGI',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 3, title: 'Quyoshli 1 xonali studiya', district: 'Mirzo Ulugbek',
    metro: 'Buyuk Ipak Yo‘li', rooms: 1, area: 40, floor: '7/12', price: 380,
    address: 'Buyuk Ipak Yo‘li metro oldi', phone: '+998957994483',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 4, title: 'Oilaviy 3 xonali kvartira', district: 'Mirobod',
    metro: 'Amir Temur xiyoboni', rooms: 3, area: 96, floor: '5/9', price: 620,
    address: 'Mirobod tumani, Amir Temur ko‘chasi', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 5, title: 'Yevro ta’mirli 2 xonali uy', district: 'Olmazor',
    metro: 'Tinchlik', rooms: 2, area: 64, floor: '6/12', price: 490,
    address: 'Olmazor, Tinchlik metro yaqini', phone: '+998977978560',
    image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 6, title: 'Sokin hududda shinam kvartira', district: 'Sergeli',
    metro: 'O‘zgarish', rooms: 2, area: 52, floor: '3/8', price: 350,
    address: 'Sergeli 6-mavze', phone: '+998931112233',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 7, title: 'Yorug‘ 2 xonali kvartira', district: 'Yakkasaroy',
    metro: 'Oybek', rooms: 2, area: 61, floor: '4/8', price: 520,
    address: 'Rakat mahallasi, Oybek metrosi yaqinida', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 8, title: 'Shinam 1 xonali uy', district: 'Shayxontohur',
    metro: 'Beruniy', rooms: 1, area: 42, floor: '9/10', price: 330,
    address: 'Beruniy metro bekati yaqinida', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 9, title: 'Keng 3 xonali oilaviy xonadon', district: 'Uchtepa',
    metro: 'Chilonzor', rooms: 3, area: 78, floor: '2/4', price: 430,
    address: 'Uchtepa tumani, Chilonzor metro yo‘nalishi', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 10, title: 'Yangi ta’mirlangan 2 xonali uy', district: 'Yashnobod',
    metro: 'Mashinasozlar', rooms: 2, area: 55, floor: '5/9', price: 410,
    address: 'Mashinasozlar metro bekatidan 7 daqiqa', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 11, title: 'Hamyonbop 1 xonali kvartira', district: 'Bektemir',
    metro: 'Qo‘yliq', rooms: 1, area: 38, floor: '2/5', price: 270,
    address: 'Qo‘yliq bozori va metro yo‘nalishi yaqinida', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=82'
  },
  {
    id: 12, title: 'Katta va yorug‘ 4 xonali xonadon', district: 'Yunusobod',
    metro: 'Minor', rooms: 4, area: 110, floor: '8/12', price: 750,
    address: 'Yunusobod tumani, Minor metro yaqinida', phone: '+998901234567',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=82'
  }
];

const app = document.getElementById('app');
const apartmentList = document.getElementById('apartments-list');
const districtFilters = document.getElementById('district-filters');
const roomsFilter = document.getElementById('rooms-filter');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
const sortOrderSelect = document.getElementById('sort-order');
const resultsCount = document.getElementById('results-count');
const resultStatus = document.getElementById('result-status');
const favoritesToggle = document.getElementById('favorites-toggle');
const favoritesCount = document.getElementById('favorites-count');
const themeToggle = document.getElementById('theme-toggle');
const listingDialog = document.getElementById('listing-dialog');
const listingForm = document.getElementById('listing-form');
const listingMessage = document.getElementById('listing-message');
const detailsDialog = document.getElementById('details-dialog');
const detailsContent = document.getElementById('details-content');
const menuButton = document.getElementById('menu-button');
const mainMenu = document.getElementById('main-menu');
const authDialog = document.getElementById('auth-dialog');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authMessage = document.getElementById('auth-message');
const menuAuth = document.getElementById('menu-auth');
const openAuthButton = document.getElementById('open-auth');

const icons = {
  pin: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>',
  bed: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7v10M21 7v10M3 12h18M6 12V8h5a3 3 0 0 1 3 3v1"></path></svg>',
  area: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"></path></svg>',
  floor: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20V7l8-4 8 4v13M8 20v-5h8v5M8 11h.01M12 11h.01M16 11h.01"></path></svg>'
};

let apartments = [...DEFAULT_APARTMENTS];
let savedListings = [];
let favorites = new Set();
let selectedDistrict = 'Barchasi';
let favoritesOnly = false;
let backendOnline = false;
let currentUser = null;

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function normalizeDistrict(name) {
  const cleaned = String(name || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  return cleaned
    .split(' ')
    .map((word) => word.charAt(0).toLocaleUpperCase() + word.slice(1).toLocaleLowerCase())
    .join(' ');
}

function getAuthToken() {
  return localStorage.getItem('uytop-token') || '';
}

async function apiRequest(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(path, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || 'Server xatoligi');
    err.status = response.status;
    throw err;
  }
  return data;
}

function applySavedTheme() {
  const darkEnabled = localStorage.getItem('uytop-dark-mode') === 'true';
  app.classList.toggle('dark-mode', darkEnabled);
  themeToggle.setAttribute('aria-pressed', String(darkEnabled));
  themeToggle.textContent = darkEnabled ? '☀️ Kunduzgi rejim' : '☾ Tungi rejim';

  const savedVariant = localStorage.getItem('uytop-variant');
  if (savedVariant && ['classic', 'warm', 'dark'].includes(savedVariant)) {
    app.classList.remove('variant-classic', 'variant-warm', 'variant-dark');
    app.classList.add(`variant-${savedVariant}`);
    document.querySelectorAll('.variant-picker button').forEach((item) => {
      item.classList.toggle('active', item.dataset.variant === savedVariant);
    });
  }
}

function pruneInvalidFavorites() {
  const existingIds = new Set(apartments.map((item) => item.id));
  favorites = new Set([...favorites].filter((id) => existingIds.has(id)));
}

function updateFavoritesCount() {
  pruneInvalidFavorites();
  favoritesCount.textContent = String(favorites.size);
  favoritesToggle.classList.toggle('active', favoritesOnly);
  favoritesToggle.setAttribute('aria-pressed', String(favoritesOnly));
}

function updateAuthMenu() {
  const activeUser = backendOnline ? currentUser : readJson('uytop-session', null);
  const label = activeUser?.name ? `${activeUser.name} — chiqish` : null;
  menuAuth.textContent = label || 'Kirish / Ro‘yxatdan o‘tish';
  openAuthButton.textContent = label || 'Kirish / Ro‘yxat';
}

function canDeleteApartment(apartment) {
  if (!backendOnline) return Boolean(apartment.isCustom);
  if (apartment.isDefault) return false;
  if (apartment.userId == null) return true;
  return Boolean(currentUser && currentUser.id === apartment.userId);
}

function renderDistrictFilters() {
  const districts = ['Barchasi', ...new Set(apartments.map((apartment) => apartment.district))];
  if (!districts.includes(selectedDistrict)) selectedDistrict = 'Barchasi';
  districtFilters.innerHTML = districts.map((district) => `
    <button type="button" class="${district === selectedDistrict ? 'active' : ''}"
      aria-pressed="${district === selectedDistrict}" data-district="${escapeHtml(district)}">${escapeHtml(district)}</button>
  `).join('');
}

function renderApartments() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedRooms = roomsFilter.value;
  const minimumPrice = Number(minPriceInput.value) || 0;
  const maximumInput = maxPriceInput.value.trim();
  const maximumPrice = maximumInput === '' ? Infinity : Number(maximumInput);

  const filtered = apartments.filter((apartment) => {
    const matchesDistrict = selectedDistrict === 'Barchasi' || apartment.district === selectedDistrict;
    const matchesRooms = selectedRooms === 'all' || apartment.rooms === Number(selectedRooms);
    const searchableText = `${apartment.title} ${apartment.district} ${apartment.metro} ${apartment.address}`.toLocaleLowerCase();
    const matchesPrice = apartment.price >= minimumPrice && apartment.price <= maximumPrice;
    const matchesFavorites = !favoritesOnly || favorites.has(apartment.id);
    return matchesDistrict && matchesRooms && matchesPrice && matchesFavorites && searchableText.includes(query);
  });

  const sortOrder = sortOrderSelect.value;
  if (sortOrder === 'price-low') filtered.sort((first, second) => first.price - second.price);
  if (sortOrder === 'price-high') filtered.sort((first, second) => second.price - first.price);

  resultsCount.textContent = `${filtered.length} ta uy topildi`;
  updateFavoritesCount();

  if (filtered.length === 0) {
    apartmentList.innerHTML = `
      <div class="empty">
        <h3>Hech narsa topilmadi</h3>
        <p>Boshqa filter yoki so‘zni sinab ko‘ring.</p>
        <button type="button" id="clear-filters">Filtrlarni tozalash</button>
      </div>
    `;
    return;
  }

  apartmentList.innerHTML = filtered.map((apartment) => {
    const isFav = favorites.has(apartment.id);
    const safePhone = escapeHtml(String(apartment.phone).replace(/[^\d+]/g, ''));
    const deletable = canDeleteApartment(apartment);
    return `
      <article class="card">
        <div class="card-image">
          <img src="${escapeHtml(apartment.image || DEFAULT_IMAGE)}" alt="${escapeHtml(apartment.title)}" loading="lazy">
          ${apartment.tag ? `<span class="tag">${escapeHtml(apartment.tag)}</span>` : ''}
          <button class="heart ${isFav ? 'is-favorite' : ''}" type="button"
            data-favorite-id="${apartment.id}" aria-pressed="${isFav}"
            aria-label="${isFav ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}">${isFav ? '♥' : '♡'}</button>
        </div>
        <div class="card-body">
          <p class="district">${icons.pin} ${escapeHtml(apartment.district)} tumani</p>
          <h3>${escapeHtml(apartment.title)}</h3>
          <div class="specs">
            <span>${icons.bed} ${apartment.rooms} xona</span>
            <span>${icons.area} ${apartment.area} m²</span>
            <span>${icons.floor} ${escapeHtml(apartment.floor)}</span>
          </div>
          <p class="address">${escapeHtml(apartment.address)}</p>
          <div class="card-footer">
            <div><strong>$${apartment.price}</strong><small>/ oyiga</small></div>
            <div class="card-actions">
              <button class="details-button" type="button" data-details-id="${apartment.id}">Batafsil</button>
              ${deletable ? `<button class="delete-button" type="button" data-delete-id="${apartment.id}">O‘chirish</button>` : ''}
              <a href="tel:${safePhone}">Bog‘lanish</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openApartmentDetails(apartment) {
  const mapQuery = encodeURIComponent(`${apartment.address}, ${apartment.district}, Toshkent`);
  const safePhone = escapeHtml(String(apartment.phone).replace(/[^\d+]/g, ''));
  detailsContent.innerHTML = `
    <div class="dialog-header">
      <h2>${escapeHtml(apartment.title)}</h2>
      <button class="dialog-close" type="button" data-close-dialog aria-label="Yopish">×</button>
    </div>
    <img class="details-image" src="${escapeHtml(apartment.image || DEFAULT_IMAGE)}" alt="${escapeHtml(apartment.title)}">
    <p class="details-price">$${apartment.price} <small>/ oyiga</small></p>
    <p>${icons.pin} ${escapeHtml(apartment.district)} tumani · ${escapeHtml(apartment.metro)} metrosi</p>
    <div class="details-meta">
      <span>${apartment.rooms} xona</span><span>${apartment.area} m²</span><span>${escapeHtml(apartment.floor)} qavat</span>
    </div>
    <p>${escapeHtml(apartment.address)}</p>
    <div class="details-actions">
      <a href="tel:${safePhone}">Qo‘ng‘iroq qilish</a>
      <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener noreferrer">Xaritada ko‘rish ↗</a>
    </div>
  `;
  detailsDialog.showModal();
}

function resetAllFilters() {
  selectedDistrict = 'Barchasi';
  roomsFilter.value = 'all';
  searchInput.value = '';
  minPriceInput.value = '';
  maxPriceInput.value = '';
  sortOrderSelect.value = 'recommended';
  favoritesOnly = false;
  renderDistrictFilters();
  renderApartments();
}

function setListingMessage(message = '', type = '') {
  listingMessage.textContent = message;
  listingMessage.className = `form-message full-width ${type}`.trim();
}

function setAuthMessage(message = '', type = 'error') {
  authMessage.textContent = message;
  authMessage.className = `auth-message ${type}`.trim();
}

function setAuthTab(tabName) {
  const isLogin = tabName === 'login';
  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    const active = tab.dataset.authTab === tabName;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  setAuthMessage('', '');
  loginForm.querySelectorAll('.invalid').forEach((input) => input.classList.remove('invalid'));
  registerForm.querySelectorAll('.invalid').forEach((input) => input.classList.remove('invalid'));
}

function openAuth(tabName = 'login') {
  setAuthTab(tabName);
  authDialog.showModal();
}

function closeMenu() {
  mainMenu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

function base64Encode(bytes) {
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

function base64Decode(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function hashPasswordClient(password, saltValue) {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const salt = saltValue ? base64Decode(saltValue) : crypto.getRandomValues(new Uint8Array(16));
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return { salt: base64Encode(salt), hash: base64Encode(new Uint8Array(bits)) };
}

async function handleLogout() {
  if (backendOnline && getAuthToken()) {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore expired token on logout
    }
    localStorage.removeItem('uytop-token');
    currentUser = null;
    favorites = new Set(readJson('uytop-favorites', []));
  } else {
    localStorage.removeItem('uytop-session');
  }
  updateAuthMenu();
  renderApartments();
  openAuth('login');
  setAuthMessage('Hisobdan chiqdingiz.', 'success');
}

async function toggleFavorite(id) {
  if (backendOnline && currentUser) {
    try {
      const data = await apiRequest('/api/favorites/toggle', {
        method: 'POST',
        body: JSON.stringify({ apartmentId: id })
      });
      favorites = new Set(data.favorites || []);
      resultStatus.textContent = 'Sevimlilar bazaga saqlandi';
      renderApartments();
      return;
    } catch (error) {
      resultStatus.textContent = `Saqlashda xatolik: ${error.message}`;
      return;
    }
  }

  const nextFavorites = new Set(favorites);
  if (nextFavorites.has(id)) nextFavorites.delete(id);
  else nextFavorites.add(id);

  try {
    localStorage.setItem('uytop-favorites', JSON.stringify([...nextFavorites]));
    favorites = nextFavorites;
    resultStatus.textContent = 'Sevimlilar saqlandi';
  } catch (error) {
    resultStatus.textContent = `Sevimlilarni saqlab bo‘lmadi: ${error.message}`;
  }
  renderApartments();
}

async function handleDeleteApartment(id) {
  if (backendOnline) {
    try {
      await apiRequest(`/api/apartments/${id}`, { method: 'DELETE' });
      apartments = apartments.filter((item) => item.id !== id);
      favorites.delete(id);
      renderDistrictFilters();
      renderApartments();
      resultStatus.textContent = 'E’lon bazadan o‘chirildi.';
    } catch (error) {
      resultStatus.textContent = `O‘chirishda xatolik: ${error.message}`;
    }
    return;
  }

  savedListings = savedListings.filter((item) => item.id !== id);
  apartments = apartments.filter((item) => item.id !== id);
  favorites.delete(id);
  localStorage.setItem('uytop-listings', JSON.stringify(savedListings));
  localStorage.setItem('uytop-favorites', JSON.stringify([...favorites]));
  renderDistrictFilters();
  renderApartments();
  resultStatus.textContent = 'E’lon o‘chirildi.';
}

async function initializeApp() {
  applySavedTheme();

  const localListings = readJson('uytop-listings', []);
  savedListings = Array.isArray(localListings) ? localListings.map((item) => ({ ...item, isCustom: true })) : [];
  const localFavorites = readJson('uytop-favorites', []);
  favorites = new Set(Array.isArray(localFavorites) ? localFavorites : []);

  if (window.location.protocol.startsWith('http')) {
    try {
      const data = await apiRequest('/api/apartments');
      if (Array.isArray(data.apartments)) {
        backendOnline = true;
        apartments = data.apartments;
        resultStatus.textContent = 'Server va ma’lumotlar bazasi ulangan';
      }

      if (backendOnline && getAuthToken()) {
        try {
          const meData = await apiRequest('/api/auth/me');
          currentUser = meData.user || null;
          const favData = await apiRequest('/api/favorites');
          favorites = new Set(favData.favorites || []);
        } catch {
          localStorage.removeItem('uytop-token');
          currentUser = null;
        }
      }
    } catch {
      backendOnline = false;
      apartments = [...DEFAULT_APARTMENTS, ...savedListings];
    }
  } else {
    apartments = [...DEFAULT_APARTMENTS, ...savedListings];
  }

  updateAuthMenu();
  renderDistrictFilters();
  renderApartments();
}

districtFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-district]');
  if (!button) return;
  selectedDistrict = button.dataset.district;
  favoritesOnly = false;
  renderDistrictFilters();
  renderApartments();
});

roomsFilter.addEventListener('change', renderApartments);
searchInput.addEventListener('input', renderApartments);
minPriceInput.addEventListener('input', renderApartments);
maxPriceInput.addEventListener('input', renderApartments);
sortOrderSelect.addEventListener('change', renderApartments);

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  renderApartments();
  document.getElementById('apartments').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('home-button').addEventListener('click', () => {
  resetAllFilters();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelector('.variant-picker').addEventListener('click', (event) => {
  const button = event.target.closest('[data-variant]');
  if (!button) return;
  const variant = button.dataset.variant;
  app.classList.remove('variant-classic', 'variant-warm', 'variant-dark');
  app.classList.add(`variant-${variant}`);
  localStorage.setItem('uytop-variant', variant);
  document.querySelectorAll('.variant-picker button').forEach((item) => {
    item.classList.toggle('active', item === button);
  });
});

favoritesToggle.addEventListener('click', () => {
  favoritesOnly = !favoritesOnly;
  renderApartments();
  document.getElementById('apartments').scrollIntoView({ behavior: 'smooth' });
});

apartmentList.addEventListener('click', (event) => {
  const favoriteButton = event.target.closest('[data-favorite-id]');
  if (favoriteButton) {
    toggleFavorite(Number(favoriteButton.dataset.favoriteId));
    return;
  }

  const detailsButton = event.target.closest('[data-details-id]');
  if (detailsButton) {
    const apartment = apartments.find((item) => item.id === Number(detailsButton.dataset.detailsId));
    if (apartment) openApartmentDetails(apartment);
    return;
  }

  const deleteButton = event.target.closest('[data-delete-id]');
  if (deleteButton) {
    handleDeleteApartment(Number(deleteButton.dataset.deleteId));
    return;
  }

  if (event.target.id === 'clear-filters') resetAllFilters();
});

themeToggle.addEventListener('click', (event) => {
  const enabled = app.classList.toggle('dark-mode');
  event.currentTarget.setAttribute('aria-pressed', String(enabled));
  event.currentTarget.textContent = enabled ? '☀️ Kunduzgi rejim' : '☾ Tungi rejim';
  try {
    localStorage.setItem('uytop-dark-mode', String(enabled));
    resultStatus.textContent = 'Mavzu tanlovi saqlandi';
  } catch (error) {
    resultStatus.textContent = `Mavzuni saqlab bo‘lmadi: ${error.message}`;
  }
});

document.getElementById('open-listing').addEventListener('click', () => {
  setListingMessage('', '');
  listingDialog.showModal();
});

openAuthButton.addEventListener('click', () => {
  const isLoggedIn = backendOnline ? Boolean(currentUser) : Boolean(readJson('uytop-session', null)?.email);
  if (isLoggedIn) handleLogout();
  else openAuth('login');
});

menuButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const open = mainMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

mainMenu.addEventListener('click', (event) => {
  const actionButton = event.target.closest('[data-menu-action]');
  if (!actionButton) return;
  const action = actionButton.dataset.menuAction;
  closeMenu();
  if (action === 'home') document.getElementById('home-button').click();
  if (action === 'favorites') favoritesToggle.click();
  if (action === 'listing') {
    setListingMessage('', '');
    listingDialog.showModal();
  }
  if (action === 'auth') openAuthButton.click();
});

document.querySelector('.auth-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-auth-tab]');
  if (tab) setAuthTab(tab.dataset.authTab);
});

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const name = String(formData.get('name')).trim();
  const email = String(formData.get('email')).trim().toLocaleLowerCase();
  const password = String(formData.get('password'));
  const confirmPassword = String(formData.get('confirm_password'));
  const submitButton = registerForm.querySelector('[type="submit"]');

  registerForm.querySelectorAll('.invalid').forEach((input) => input.classList.remove('invalid'));
  if (name.length < 2) {
    registerForm.elements.name.classList.add('invalid');
    setAuthMessage('Ism kamida 2 ta belgidan iborat bo‘lishi kerak.');
    return;
  }
  if (password.length < 8) {
    registerForm.elements.password.classList.add('invalid');
    setAuthMessage('Parol kamida 8 ta belgidan iborat bo‘lishi kerak.');
    return;
  }
  if (password !== confirmPassword) {
    registerForm.elements.confirm_password.classList.add('invalid');
    setAuthMessage('Parollar bir xil emas.');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Ro‘yxatdan o‘tilmoqda...';

  try {
    if (backendOnline) {
      const data = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });
      localStorage.setItem('uytop-token', data.token);
      currentUser = data.user;
      const favData = await apiRequest('/api/favorites').catch(() => ({ favorites: [] }));
      favorites = new Set(favData.favorites || []);
      updateAuthMenu();
      renderApartments();
      setAuthMessage(`Xush kelibsiz, ${name}!`, 'success');
      registerForm.reset();
      setTimeout(() => authDialog.close(), 700);
      return;
    }

    const usersValue = readJson('uytop-users', []);
    const users = Array.isArray(usersValue) ? usersValue : [];
    if (users.some((user) => user.email === email)) {
      registerForm.elements.email.classList.add('invalid');
      setAuthMessage('Bu email orqali hisob mavjud.');
      return;
    }

    const derived = await hashPasswordClient(password);
    users.push({ name, email, salt: derived.salt, hash: derived.hash });
    localStorage.setItem('uytop-users', JSON.stringify(users));
    localStorage.setItem('uytop-session', JSON.stringify({ name, email }));
    updateAuthMenu();
    setAuthMessage(`Xush kelibsiz, ${name}!`, 'success');
    registerForm.reset();
    setTimeout(() => authDialog.close(), 700);
  } catch (error) {
    setAuthMessage(error.message || 'Hisob yaratilmadi.');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Ro‘yxatdan o‘tish';
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const email = String(formData.get('email')).trim().toLocaleLowerCase();
  const password = String(formData.get('password'));
  const submitButton = loginForm.querySelector('[type="submit"]');

  loginForm.querySelectorAll('.invalid').forEach((input) => input.classList.remove('invalid'));
  if (password.length < 8) {
    loginForm.elements.password.classList.add('invalid');
    setAuthMessage('Parol kamida 8 ta belgidan iborat bo‘lishi kerak.');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Kirilmoqda...';

  try {
    if (backendOnline) {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      localStorage.setItem('uytop-token', data.token);
      currentUser = data.user;
      const favData = await apiRequest('/api/favorites').catch(() => ({ favorites: [] }));
      favorites = new Set(favData.favorites || []);
      updateAuthMenu();
      renderApartments();
      setAuthMessage(`Xush kelibsiz, ${data.user.name}!`, 'success');
      loginForm.reset();
      setTimeout(() => authDialog.close(), 700);
      return;
    }

    const usersValue = readJson('uytop-users', []);
    const users = Array.isArray(usersValue) ? usersValue : [];
    const user = users.find((item) => item.email === email);
    if (!user || !user.salt || !user.hash) {
      loginForm.elements.email.classList.add('invalid');
      setAuthMessage('Email yoki parol noto‘g‘ri.');
      return;
    }

    const derived = await hashPasswordClient(password, user.salt);
    if (derived.hash !== user.hash) {
      loginForm.elements.password.classList.add('invalid');
      setAuthMessage('Email yoki parol noto‘g‘ri.');
      return;
    }

    localStorage.setItem('uytop-session', JSON.stringify({ name: user.name, email: user.email }));
    updateAuthMenu();
    setAuthMessage(`Xush kelibsiz, ${user.name}!`, 'success');
    loginForm.reset();
    setTimeout(() => authDialog.close(), 700);
  } catch (error) {
    setAuthMessage(error.message || 'Kirish amalga oshmadi.');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Kirish';
  }
});

listingForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  setListingMessage('', '');
  const formData = new FormData(listingForm);
  const phone = String(formData.get('phone')).trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    setListingMessage('Telefon raqamini 9–15 ta raqam bilan kiriting.', 'error');
    return;
  }

  const imageInput = String(formData.get('image')).trim();
  let image = DEFAULT_IMAGE;
  if (imageInput) {
    let parsedImage;
    try {
      parsedImage = new URL(imageInput);
    } catch {
      setListingMessage('Rasm havolasini to‘g‘ri formatda kiriting.', 'error');
      return;
    }
    if (parsedImage.protocol !== 'https:' && parsedImage.protocol !== 'http:') {
      setListingMessage('Rasm havolasi http:// yoki https:// bilan boshlanishi kerak.', 'error');
      return;
    }
    image = parsedImage.href;
  }

  const payload = {
    title: String(formData.get('title')).trim(),
    district: normalizeDistrict(formData.get('district')),
    metro: String(formData.get('metro')).trim(),
    rooms: Number(formData.get('rooms')),
    area: Number(formData.get('area')),
    floor: String(formData.get('floor')).trim(),
    price: Number(formData.get('price')),
    address: String(formData.get('address')).trim(),
    phone,
    image
  };

  const submitButton = listingForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Saqlanmoqda...';

  try {
    if (backendOnline) {
      const data = await apiRequest('/api/apartments', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      apartments.push(data.apartment);
      resultStatus.textContent = 'E’lon ma’lumotlar bazasiga saqlandi.';
    } else {
      const listing = { id: Date.now(), ...payload, tag: 'YANGI', isCustom: true };
      const nextListings = [...savedListings, listing];
      localStorage.setItem('uytop-listings', JSON.stringify(nextListings));
      savedListings.push(listing);
      apartments.push(listing);
      resultStatus.textContent = 'E’lon qo‘shildi va ushbu brauzerda saqlandi.';
    }

    listingDialog.close();
    listingForm.reset();
    resetAllFilters();
    document.getElementById('apartments').scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    setListingMessage(error.message || 'E’lonni saqlab bo‘lmadi.', 'error');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'E’lonni joylash';
  }
});

document.addEventListener('click', (event) => {
  const closeButton = event.target.closest('[data-close-dialog]');
  if (closeButton) closeButton.closest('dialog').close();
  if (!event.target.closest('.menu-wrap')) closeMenu();
});

[listingDialog, detailsDialog, authDialog].forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

initializeApp();