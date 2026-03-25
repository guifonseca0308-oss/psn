/* ===========================
   PSN STORE - MAIN JS
   =========================== */

// STATE
const state = {
  currentSection: 'home',
  currentPage: 1,
  itemsPerPage: 20,
  cart: [],
  wishlist: [],
  currentSlide: 0,
  slideTimer: null,
  currentView: 'grid',
  filteredGames: [...GAMES],
  searchQuery: ''
};

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  buildHeroSlider();
  buildHomeSection();
  startSlideTimer();
  initSearch();
  initNavbar();
  startDealTimer();
  updateBadges();
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
function initNavbar() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
}

// ===========================
// NAVIGATION
// ===========================
function navigate(section, el) {
  // hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  // clear active nav links
  document.querySelectorAll('.sub-nav li a').forEach(a => a.classList.remove('active'));

  // show target section
  const target = document.getElementById(`section-${section}`);
  if (target) {
    target.classList.add('active');
    state.currentSection = section;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // mark active nav link
  if (el) el.classList.add('active');
  else {
    const navLink = document.querySelector(`.sub-nav li a[data-section="${section}"]`);
    if (navLink) navLink.classList.add('active');
  }

  // build content
  switch (section) {
    case 'home': buildHomeSection(); break;
    case 'all': buildCatalog(GAMES, 'Todos os Jogos'); break;
    case 'ps5': buildCatalog(GAMES.filter(g => g.platform.includes('PS5')), 'Jogos PS5'); break;
    case 'ps4': buildCatalog(GAMES.filter(g => g.platform.includes('PS4') && !g.platform.includes('PS5')), 'Jogos PS4'); break;
    case 'psplus': buildPsPlusSection(); break;
    case 'action': buildCatalog(GAMES.filter(g => g.genre === 'Ação'), 'Jogos de Ação'); break;
    case 'rpg': buildCatalog(GAMES.filter(g => g.genre === 'RPG'), 'RPGs'); break;
    case 'sports': buildCatalog(GAMES.filter(g => g.genre === 'Esportes'), 'Esportes'); break;
    case 'adventure': buildCatalog(GAMES.filter(g => g.genre === 'Aventura'), 'Aventura'); break;
    case 'shooter': buildCatalog(GAMES.filter(g => g.genre === 'Shooter'), 'Shooters'); break;
    case 'racing': buildCatalog(GAMES.filter(g => g.genre === 'Corrida'), 'Corrida'); break;
    case 'deals': buildDealsSection(); break;
  }
}

// ===========================
// HERO SLIDER
// ===========================
function buildHeroSlider() {
  const wrapper = document.getElementById('slidesWrapper');
  const dotsEl = document.getElementById('slideDots');
  if (!wrapper) return;

  wrapper.innerHTML = '';
  dotsEl.innerHTML = '';

  HERO_SLIDES.forEach((game, i) => {
    const slide = document.createElement('div');
    slide.className = `slide ${i === 0 ? 'active' : ''}`;

    const pricePart = game.discount > 0
      ? `<div class="slide-price">
          <span class="original">R$${game.originalPrice.toFixed(2).replace('.', ',')}</span>
          <span class="current">R$${game.price.toFixed(2).replace('.', ',')}</span>
          <span class="discount-badge">-${game.discount}%</span>
        </div>`
      : `<div class="slide-price">
          <span class="current">R$${game.price.toFixed(2).replace('.', ',')}</span>
        </div>`;

    slide.innerHTML = `
      <div class="slide-bg" style="background-image: url('${game.cover}'); background-color: ${game.heroColor || '#0a0a1a'};"></div>
      <div class="slide-overlay"></div>
      <div class="slide-content">
        <div class="slide-tags">
          ${game.platform.map(p => `<span class="slide-tag ${p.toLowerCase().replace('/', '')}">${p}</span>`).join('')}
          ${game.psPlus ? '<span class="slide-tag psplus"><i class="fas fa-crown"></i> PS Plus</span>' : ''}
          ${game.discount > 0 ? '<span class="slide-tag deal">Promoção</span>' : ''}
        </div>
        <h2>${game.title}</h2>
        <p>${game.description.substring(0, 100)}...</p>
        ${pricePart}
        <div class="slide-actions">
          <button class="btn-primary" onclick="openModal(${game.id})"><i class="fas fa-info-circle"></i> Ver detalhes</button>
          <button class="btn-secondary" onclick="addToCart(${game.id}); event.stopPropagation()"><i class="fas fa-shopping-cart"></i> Comprar</button>
        </div>
      </div>`;

    wrapper.appendChild(slide);

    // dot
    const dot = document.createElement('div');
    dot.className = `dot ${i === 0 ? 'active' : ''}`;
    dot.onclick = () => goToSlide(i);
    dotsEl.appendChild(dot);
  });
}

function changeSlide(dir) {
  const n = HERO_SLIDES.length;
  state.currentSlide = (state.currentSlide + dir + n) % n;
  goToSlide(state.currentSlide);
}

function goToSlide(idx) {
  state.currentSlide = idx;
  const wrapper = document.getElementById('slidesWrapper');
  if (wrapper) wrapper.style.transform = `translateX(-${idx * 100}%)`;

  document.querySelectorAll('.slide').forEach((s, i) => {
    s.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });

  resetSlideTimer();
}

function startSlideTimer() {
  state.slideTimer = setInterval(() => changeSlide(1), 5000);
}

function resetSlideTimer() {
  clearInterval(state.slideTimer);
  startSlideTimer();
}

// ===========================
// HOME SECTION
// ===========================
function buildHomeSection() {
  const featured = GAMES.filter(g => g.featured).slice(0, 10);
  const newGames = GAMES.filter(g => g.newRelease).slice(0, 10);
  const deals = GAMES.filter(g => g.discount > 0).sort((a, b) => b.discount - a.discount).slice(0, 10);
  const ps5Games = GAMES.filter(g => g.platform.includes('PS5')).slice(0, 10);
  const plusGames = GAMES.filter(g => g.psPlus).slice(0, 10);

  renderScrollRow('featuredGames', featured);
  renderScrollRow('newGames', newGames);
  renderScrollRow('dealsGames', deals);
  renderScrollRow('ps5Games', ps5Games);
  renderScrollRow('plusGames', plusGames);
}

function renderScrollRow(containerId, games) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = games.map(g => createGameCard(g)).join('');
}

// ===========================
// GAME CARD
// ===========================
function createGameCard(game) {
  const inWishlist = state.wishlist.some(w => w.id === game.id);
  const platforms = game.platform.map(p => `<span class="platform-tag ${p.toLowerCase().replace('/', '')}">${p}</span>`).join('');

  let priceHtml = '';
  if (game.price === 0) {
    priceHtml = '<span class="price-free"><i class="fas fa-crown"></i> Grátis</span>';
  } else if (game.discount > 0) {
    priceHtml = `
      <span class="discount-pct">-${game.discount}%</span>
      <span class="price-original">R$${game.originalPrice.toFixed(2).replace('.', ',')}</span>
      <span class="price-current">R$${game.price.toFixed(2).replace('.', ',')}</span>`;
  } else {
    priceHtml = `<span class="price-current">R$${game.price.toFixed(2).replace('.', ',')}</span>`;
  }

  return `
    <div class="game-card" onclick="openModal(${game.id})">
      ${game.discount > 0 ? `<div class="card-discount-badge">-${game.discount}%</div>` : ''}
      ${game.psPlus ? `<div class="card-psplus-badge"><i class="fas fa-crown"></i> PS+</div>` : ''}
      <img class="game-card-img" src="${game.cover}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/300x400/111118/0070d1?text=PS+Store'" loading="lazy" />
      <div class="game-card-info">
        <div class="game-card-platform">${platforms}</div>
        <div class="game-card-title">${game.title}</div>
        <div class="game-card-price">${priceHtml}</div>
        <div class="card-actions" onclick="event.stopPropagation()">
          <button class="btn-add-cart" onclick="addToCart(${game.id})">
            <i class="fas fa-shopping-cart"></i> Comprar
          </button>
          <button class="btn-wishlist ${inWishlist ? 'active' : ''}" onclick="toggleWishlist(${game.id})" title="Lista de desejos">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>`;
}

// ===========================
// CATALOG SECTION
// ===========================
function buildCatalog(games, title) {
  state.filteredGames = [...games];
  state.currentPage = 1;

  const titleEl = document.getElementById('catalogTitle');
  if (titleEl) titleEl.textContent = title;

  // reset filters
  const pf = document.getElementById('platformFilter');
  const gf = document.getElementById('genreFilter');
  const sf = document.getElementById('sortFilter');
  const df = document.getElementById('discountFilter');
  if (pf) pf.value = '';
  if (gf) gf.value = '';
  if (sf) sf.value = 'featured';
  if (df) df.checked = false;

  renderCatalog(state.filteredGames);
}

function applyFilters() {
  let games = [...GAMES];

  const section = state.currentSection;
  if (section === 'ps5') games = games.filter(g => g.platform.includes('PS5'));
  else if (section === 'ps4') games = games.filter(g => g.platform.includes('PS4') && !g.platform.includes('PS5'));
  else if (section === 'psplus') games = games.filter(g => g.psPlus);
  else if (section === 'deals') games = games.filter(g => g.discount > 0);
  else if (section === 'action') games = games.filter(g => g.genre === 'Ação');
  else if (section === 'rpg') games = games.filter(g => g.genre === 'RPG');
  else if (section === 'sports') games = games.filter(g => g.genre === 'Esportes');
  else if (section === 'adventure') games = games.filter(g => g.genre === 'Aventura');
  else if (section === 'shooter') games = games.filter(g => g.genre === 'Shooter');
  else if (section === 'racing') games = games.filter(g => g.genre === 'Corrida');

  // Platform
  const pf = document.getElementById('platformFilter');
  if (pf && pf.value) games = games.filter(g => g.platform.includes(pf.value) || g.platform.join('/') === pf.value);

  // Genre
  const gf = document.getElementById('genreFilter');
  if (gf && gf.value) games = games.filter(g => g.genre === gf.value);

  // Discount only
  const df = document.getElementById('discountFilter');
  if (df && df.checked) games = games.filter(g => g.discount > 0);

  // Sort
  const sf = document.getElementById('sortFilter');
  if (sf) {
    switch (sf.value) {
      case 'name_asc': games.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'name_desc': games.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'price_asc': games.sort((a, b) => a.price - b.price); break;
      case 'price_desc': games.sort((a, b) => b.price - a.price); break;
      case 'rating': games.sort((a, b) => b.rating - a.rating); break;
      case 'newest': games.sort((a, b) => b.year - a.year); break;
      case 'featured': games.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }
  }

  state.filteredGames = games;
  state.currentPage = 1;
  renderCatalog(games);
}

function renderCatalog(games) {
  const grid = document.getElementById('catalogGrid');
  const info = document.getElementById('resultsInfo');
  if (!grid) return;

  const start = (state.currentPage - 1) * state.itemsPerPage;
  const end = start + state.itemsPerPage;
  const pageGames = games.slice(start, end);

  grid.innerHTML = pageGames.length > 0
    ? pageGames.map(g => createGameCard(g)).join('')
    : '<div style="grid-column: 1/-1; text-align:center; padding:60px; color:var(--ps-gray)"><i class="fas fa-search" style="font-size:2rem;margin-bottom:12px;display:block;opacity:0.3"></i><p>Nenhum jogo encontrado</p></div>';

  if (info) info.textContent = `${games.length} jogo${games.length !== 1 ? 's' : ''} encontrado${games.length !== 1 ? 's' : ''}`;

  renderPagination(games.length);
}

function renderPagination(total) {
  const pag = document.getElementById('pagination');
  if (!pag) return;

  const pages = Math.ceil(total / state.itemsPerPage);
  if (pages <= 1) { pag.innerHTML = ''; return; }

  let html = '';

  if (state.currentPage > 1) {
    html += `<button onclick="changePage(${state.currentPage - 1})"><i class="fas fa-chevron-left"></i></button>`;
  }

  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || (i >= state.currentPage - 2 && i <= state.currentPage + 2)) {
      html += `<button class="${i === state.currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    } else if (i === state.currentPage - 3 || i === state.currentPage + 3) {
      html += `<button disabled>…</button>`;
    }
  }

  if (state.currentPage < pages) {
    html += `<button onclick="changePage(${state.currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
  }

  pag.innerHTML = html;
}

function changePage(page) {
  state.currentPage = page;
  renderCatalog(state.filteredGames);
  window.scrollTo({ top: 200, behavior: 'smooth' });
}

function setView(view) {
  state.currentView = view;
  const grid = document.getElementById('catalogGrid');
  const btnGrid = document.getElementById('viewGrid');
  const btnList = document.getElementById('viewList');

  if (view === 'list') {
    grid.classList.add('list-view');
    btnList.classList.add('active');
    btnGrid.classList.remove('active');
  } else {
    grid.classList.remove('list-view');
    btnGrid.classList.add('active');
    btnList.classList.remove('active');
  }
}

// ===========================
// DEALS SECTION
// ===========================
function buildDealsSection() {
  const games = GAMES.filter(g => g.discount > 0).sort((a, b) => b.discount - a.discount);
  const grid = document.getElementById('dealsGrid');
  if (grid) grid.innerHTML = games.map(g => createGameCard(g)).join('');
}

// DEAL TIMER
function startDealTimer() {
  const target = new Date();
  target.setDate(target.getDate() + 5);
  target.setHours(23, 59, 59);

  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    const pad = n => String(n).padStart(2, '0');
    const dEl = document.getElementById('tDays');
    const hEl = document.getElementById('tHours');
    const mEl = document.getElementById('tMins');
    const sEl = document.getElementById('tSecs');

    if (dEl) dEl.textContent = pad(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(mins);
    if (sEl) sEl.textContent = pad(secs);
  }

  update();
  setInterval(update, 1000);
}

// ===========================
// PS PLUS SECTION
// ===========================
function buildPsPlusSection() {
  const games = GAMES.filter(g => g.psPlus);
  const grid = document.getElementById('psPlusGrid');
  if (grid) grid.innerHTML = games.map(g => createGameCard(g)).join('');
}

// ===========================
// SEARCH
// ===========================
function initSearch() {
  const input = document.getElementById('searchInput');
  const clearBtn = document.getElementById('searchClear');
  if (!input) return;

  let debounceTimer;
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim();
      state.searchQuery = q;
      clearBtn.style.display = q ? 'flex' : 'none';

      if (q.length > 0) {
        performSearch(q);
      } else {
        navigate('home');
      }
    }, 300);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    state.searchQuery = '';
    clearBtn.style.display = 'none';
    navigate('home');
  });
}

function performSearch(query) {
  const q = query.toLowerCase();
  const results = GAMES.filter(g =>
    g.title.toLowerCase().includes(q) ||
    g.genre.toLowerCase().includes(q) ||
    g.developer.toLowerCase().includes(q) ||
    g.tags.some(t => t.toLowerCase().includes(q)) ||
    g.description.toLowerCase().includes(q)
  );

  // show search section
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sub-nav li a').forEach(a => a.classList.remove('active'));

  const section = document.getElementById('section-search');
  if (section) section.classList.add('active');

  const titleEl = document.getElementById('searchTitle');
  const infoEl = document.getElementById('searchResultsInfo');
  const gridEl = document.getElementById('searchGrid');

  if (titleEl) titleEl.textContent = `Resultados para "${query}"`;
  if (infoEl) infoEl.textContent = `${results.length} resultado${results.length !== 1 ? 's' : ''} encontrado${results.length !== 1 ? 's' : ''}`;
  if (gridEl) {
    gridEl.innerHTML = results.length > 0
      ? results.map(g => createGameCard(g)).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:var(--ps-gray)">
          <i class="fas fa-gamepad" style="font-size:3rem;margin-bottom:16px;display:block;opacity:0.2"></i>
          <h3 style="margin-bottom:8px">Nenhum resultado para "${query}"</h3>
          <p>Tente outro termo de busca</p>
        </div>`;
  }
}

// ===========================
// GAME MODAL
// ===========================
function openModal(gameId) {
  const game = GAMES.find(g => g.id === gameId);
  if (!game) return;

  const modal = document.getElementById('gameModal');
  const content = document.getElementById('modalContent');

  const inWishlist = state.wishlist.some(w => w.id === game.id);
  const platforms = game.platform.map(p => `<span class="platform-tag ${p.toLowerCase().replace('/', '')}">${p}</span>`).join('');

  const stars = generateStars(game.rating);

  let priceSection = '';
  if (game.price === 0) {
    priceSection = `<div class="modal-price-section">
      <span class="modal-price-current" style="color:var(--ps-green)">Grátis com PS Plus</span>
    </div>`;
  } else if (game.discount > 0) {
    priceSection = `<div class="modal-price-section">
      <span class="modal-discount">-${game.discount}%</span>
      <span class="modal-price-original">R$${game.originalPrice.toFixed(2).replace('.', ',')}</span>
      <span class="modal-price-current">R$${game.price.toFixed(2).replace('.', ',')}</span>
    </div>`;
  } else {
    priceSection = `<div class="modal-price-section">
      <span class="modal-price-current">R$${game.price.toFixed(2).replace('.', ',')}</span>
    </div>`;
  }

  content.innerHTML = `
    <div class="modal-close">
      <button onclick="closeModalBtn()"><i class="fas fa-times"></i></button>
    </div>
    <div class="modal-hero">
      <div class="modal-hero-bg" style="background-image: url('${game.cover}'); background-color: ${game.heroColor || '#0a0a1a'};"></div>
      <div class="modal-hero-overlay"></div>
    </div>
    <div class="modal-body">
      <img class="modal-cover" src="${game.cover}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/300x400/111118/0070d1?text=PS+Store'" />
      <div class="modal-info">
        <div class="modal-platforms">${platforms}</div>
        <h2 class="modal-title">${game.title}</h2>
        <div class="modal-meta">
          <span><div class="modal-rating"><span class="stars">${stars}</span> <strong>${game.rating}/10</strong></div></span>
          <span><i class="fas fa-user-cog"></i> ${game.developer}</span>
          <span><i class="fas fa-calendar"></i> ${game.year}</span>
          <span><i class="fas fa-tag"></i> ${game.genre}</span>
        </div>
        <p class="modal-desc">${game.description}</p>
        ${priceSection}
        <div class="modal-actions">
          <button class="btn-primary" onclick="addToCart(${game.id}); closeModalBtn()">
            <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
          </button>
          <button class="btn-secondary ${inWishlist ? 'active-wishlist' : ''}" onclick="toggleWishlist(${game.id}); this.innerHTML='<i class=\\'fas fa-heart\\'></i> ${inWishlist ? 'Na lista' : 'Salvo!'}'">
            <i class="fas fa-heart"></i> ${inWishlist ? 'Na lista' : 'Lista de desejos'}
          </button>
        </div>
        <div class="modal-tags">
          ${game.tags.map(t => `<span class="modal-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === document.getElementById('gameModal')) closeModalBtn();
}

function closeModalBtn() {
  document.getElementById('gameModal').classList.remove('open');
  document.body.style.overflow = '';
}

function generateStars(rating) {
  const full = Math.floor(rating / 2);
  const half = rating % 2 >= 1 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ===========================
// CART
// ===========================
function addToCart(gameId) {
  const game = GAMES.find(g => g.id === gameId);
  if (!game) return;

  const existing = state.cart.find(c => c.id === gameId);
  if (existing) {
    showToast('Jogo já está no carrinho!', 'warning', 'fas fa-exclamation-triangle');
    return;
  }

  state.cart.push(game);
  updateBadges();
  renderCart();
  showToast(`"${game.title}" adicionado ao carrinho!`, 'success', 'fas fa-check-circle');
}

function removeFromCart(gameId) {
  state.cart = state.cart.filter(c => c.id !== gameId);
  updateBadges();
  renderCart();
  showToast('Jogo removido do carrinho', 'info', 'fas fa-info-circle');
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  if (!body) return;

  if (state.cart.length === 0) {
    body.innerHTML = `<div class="empty-panel"><i class="fas fa-shopping-cart"></i><p>Seu carrinho está vazio</p></div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  body.innerHTML = state.cart.map(g => `
    <div class="cart-item">
      <img src="${g.cover}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/80x100/111118/0070d1?text=PS'" />
      <div class="cart-item-info">
        <div class="cart-item-title">${g.title}</div>
        <div class="cart-item-price">${g.price === 0 ? 'Grátis' : 'R$' + g.price.toFixed(2).replace('.', ',')}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${g.id})"><i class="fas fa-trash"></i></button>
    </div>`).join('');

  const total = state.cart.reduce((sum, g) => sum + g.price, 0);
  if (totalEl) totalEl.textContent = `R$${total.toFixed(2).replace('.', ',')}`;
  if (footer) footer.style.display = 'block';
}

function toggleCartPanel() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('overlay');
  const wishlistPanel = document.getElementById('wishlistPanel');

  wishlistPanel.classList.remove('open');
  panel.classList.toggle('open');
  overlay.classList.toggle('visible', panel.classList.contains('open'));
  document.body.style.overflow = panel.classList.contains('open') ? 'hidden' : '';
}

function checkout() {
  if (state.cart.length === 0) return;
  const total = state.cart.reduce((sum, g) => sum + g.price, 0);
  state.cart = [];
  updateBadges();
  renderCart();
  toggleCartPanel();
  showToast(`Compra finalizada! Total: R$${total.toFixed(2).replace('.', ',')} 🎮`, 'success', 'fas fa-check-circle');
}

// ===========================
// WISHLIST
// ===========================
function toggleWishlist(gameId) {
  const game = GAMES.find(g => g.id === gameId);
  if (!game) return;

  const idx = state.wishlist.findIndex(w => w.id === gameId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`"${game.title}" removido da lista de desejos`, 'info', 'fas fa-heart');
  } else {
    state.wishlist.push(game);
    showToast(`"${game.title}" adicionado à lista de desejos!`, 'success', 'fas fa-heart');
  }

  updateBadges();
  renderWishlist();

  // update card buttons
  document.querySelectorAll('.btn-wishlist').forEach(btn => {
    const card = btn.closest('.game-card');
    if (!card) return;
    const onclickAttr = btn.getAttribute('onclick') || '';
    const match = onclickAttr.match(/toggleWishlist\((\d+)\)/);
    if (match) {
      const id = parseInt(match[1]);
      btn.classList.toggle('active', state.wishlist.some(w => w.id === id));
    }
  });
}

function renderWishlist() {
  const body = document.getElementById('wishlistBody');
  if (!body) return;

  if (state.wishlist.length === 0) {
    body.innerHTML = `<div class="empty-panel"><i class="fas fa-heart"></i><p>Sua lista de desejos está vazia</p></div>`;
    return;
  }

  body.innerHTML = state.wishlist.map(g => `
    <div class="cart-item">
      <img src="${g.cover}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/80x100/111118/0070d1?text=PS'" />
      <div class="cart-item-info">
        <div class="cart-item-title">${g.title}</div>
        <div class="cart-item-price">${g.price === 0 ? 'Grátis' : 'R$' + g.price.toFixed(2).replace('.', ',')}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromWishlist(${g.id})"><i class="fas fa-times"></i></button>
    </div>`).join('');
}

function removeFromWishlist(gameId) {
  state.wishlist = state.wishlist.filter(w => w.id !== gameId);
  updateBadges();
  renderWishlist();
}

function toggleWishlistPanel() {
  const panel = document.getElementById('wishlistPanel');
  const overlay = document.getElementById('overlay');
  const cartPanel = document.getElementById('cartPanel');

  cartPanel.classList.remove('open');
  panel.classList.toggle('open');
  overlay.classList.toggle('visible', panel.classList.contains('open'));
  document.body.style.overflow = panel.classList.contains('open') ? 'hidden' : '';
}

// ===========================
// BADGES
// ===========================
function updateBadges() {
  const cb = document.getElementById('cartBadge');
  const wb = document.getElementById('wishlistBadge');
  if (cb) cb.textContent = state.cart.length;
  if (wb) wb.textContent = state.wishlist.length;
}

// ===========================
// CLOSE ALL PANELS
// ===========================
function closeAllPanels() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('wishlistPanel').classList.remove('open');
  document.getElementById('overlay').classList.remove('visible');
  document.getElementById('mobileMenu').classList.remove('open');
  document.body.style.overflow = '';
}

// ===========================
// MOBILE MENU
// ===========================
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('overlay');
  menu.classList.toggle('open');
  overlay.classList.toggle('visible', menu.classList.contains('open'));
}

// ===========================
// USER MENU (simple)
// ===========================
function toggleUserMenu() {
  showToast('Conta PSN conectada como GamerBR', 'info', 'fas fa-user');
}

// ===========================
// TOAST NOTIFICATIONS
// ===========================
function showToast(message, type = 'info', icon = 'fas fa-info-circle') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ===========================
// KEYBOARD SHORTCUTS
// ===========================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModalBtn();
    closeAllPanels();
  }
});
