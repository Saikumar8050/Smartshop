// ============================================
// SmartShop NEXUS — app.js v3
// NLP search, recommendations, smart cart,
// live data, comparison, pros/cons, swipe
// ============================================

// ── STATE ──────────────────────────────────────
let currentUser = null, cart = [], wishlist = [], browsingHistory = [],
    saveForLater = [], filteredProducts = [], compareList = [],
    searchTimeout = null, priceAlerts = {}, restockAlerts = {};

try { currentUser    = JSON.parse(localStorage.getItem('user')) || null; } catch(e){}
try { cart           = JSON.parse(localStorage.getItem('cart')) || []; } catch(e){}
try { wishlist       = JSON.parse(localStorage.getItem('wishlist')) || []; } catch(e){}
try { browsingHistory= JSON.parse(localStorage.getItem('history')) || []; } catch(e){}
try { saveForLater   = JSON.parse(localStorage.getItem('saveForLater')) || []; } catch(e){}
try { priceAlerts    = JSON.parse(localStorage.getItem('priceAlerts')) || {}; } catch(e){}
try { restockAlerts  = JSON.parse(localStorage.getItem('restockAlerts')) || {}; } catch(e){}
filteredProducts = [...PRODUCTS];

// ── INIT ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateNavUI();
  renderProducts(PRODUCTS);
  updateCartBadge();
  setupSmartSearch();
  animateHeroStats();
  setupScrollEffects();
  renderRecentlyViewed();
  if (currentUser) renderRecommendations();
  renderBecauseYouBought();
  simulateLiveData();
  renderSaveForLater();
  checkPriceDropAlerts();
  checkRestockAlerts();
  setupSwipeGestures();
  setupStickyCart();
});

// ── PRODUCTS RENDER ─────────────────────────────
function renderProducts(products, targetId='productsGrid') {
  const grid = document.getElementById(targetId);
  if (!grid) return;
  if (!products || products.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--text-muted)">
      <div style="font-size:3.5rem;opacity:0.25;margin-bottom:16px">📦</div>
      <h3 style="font-family:var(--font-head);margin-bottom:8px">No products found</h3>
      <p style="font-size:0.9rem">Try asking in plain English — like "budget gifts for gamers"</p>
    </div>`;
    return;
  }
  grid.innerHTML = products.map(p => createCard(p)).join('');
  setupScrollEffects();
  renderCompareBar();
}

function createCard(p) {
  if (!p) return '';
  const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  const inWish = wishlist.includes(p.id);
  const inComp = compareList.includes(p.id);
  const views  = p.viewCount + Math.floor(Math.random() * 20);
  const alive  = Math.floor(Math.random() * 8) + 2;
  const stockColor = p.stock < 20 ? 'var(--accent2)' : 'var(--green)';
  const stockMsg   = p.stock < 10 ? `🔥 Only ${p.stock} left!` : p.stock < 20 ? `⚡ ${p.stock} remaining` : '✓ In Stock';
  return `
  <div class="product-card" id="card-${p.id}" onclick="viewProduct(${p.id})">
    <div class="product-img-wrap">
      <img class="product-img" src="${p.images[0]}" alt="${p.name}" loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400'"/>
      <div class="eco-badge" style="background:${p.sustainabilityScore>=8?'rgba(0,200,150,0.15)':'rgba(255,183,0,0.15)'};color:${p.sustainabilityScore>=8?'var(--green)':'var(--gold)'};border:1px solid ${p.sustainabilityScore>=8?'rgba(0,200,150,0.3)':'rgba(255,183,0,0.3)'}">
        🌿 ${p.sustainabilityScore}/10
      </div>
      <button class="wishlist-btn ${inWish?'active':''}" onclick="event.stopPropagation();toggleWishlist(${p.id},this)" title="Wishlist">
        <i class="fa${inWish?'s':'r'} fa-heart"></i>
      </button>
      ${p.popularInCategory ? `<div style="position:absolute;bottom:10px;left:10px;background:rgba(85,51,255,0.9);color:white;font-size:0.68rem;font-weight:700;padding:3px 9px;border-radius:50px;font-family:var(--font-head)">🏆 Popular</div>` : ''}
      <div class="product-overlay">
        <button class="overlay-btn"><i class="fas fa-eye" style="margin-right:6px"></i>Quick View</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-category">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <!-- Live data strip -->
      <div style="display:flex;gap:12px;margin-bottom:6px;font-size:0.72rem;color:var(--text-muted)">
        <span>👁 ${views} views</span>
        <span style="color:var(--accent2)">🔴 ${alive} viewing now</span>
      </div>
      <div class="product-rating">
        <span class="stars">${starsHTML(p.rating)}</span>
        <span class="rating-num">${p.rating}</span>
        <span class="review-count">(${p.reviews})</span>
      </div>
      <div class="product-price">
        <span class="price-current">₹${p.price.toLocaleString()}</span>
        <span class="price-original">₹${p.originalPrice.toLocaleString()}</span>
        <span class="price-discount">-${disc}%</span>
      </div>
      <div class="stock-info" style="color:${stockColor}">${stockMsg}</div>
      <!-- Delivery estimate -->
      <div style="font-size:0.74rem;color:var(--green);margin-bottom:10px">
        🚚 ${liveDelivery()} · Free above ₹999
      </div>
      <div class="product-actions">
        <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
        <button class="${inComp?'btn-add-cart':'btn-view'}" style="${inComp?'background:var(--grad-warm)':''}"
          onclick="event.stopPropagation();toggleCompare(${p.id},this)" title="Compare">
          <i class="fas fa-balance-scale"></i>
        </button>
      </div>
      <!-- Alert buttons -->
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
        ${p.priceDropAlert ? `<button onclick="event.stopPropagation();setPriceAlert(${p.id})" class="alert-pill" id="pa-${p.id}">🔔 Price Alert</button>` : ''}
        ${p.stock < 20 ? `<button onclick="event.stopPropagation();setRestockAlert(${p.id})" class="alert-pill" id="ra-${p.id}" style="background:rgba(255,61,127,0.08);border-color:rgba(255,61,127,0.25);color:var(--accent2)">📦 Restock Alert</button>` : ''}
        <button onclick="event.stopPropagation();setSaveForLater(${p.id})" class="alert-pill">🔖 Save Later</button>
      </div>
    </div>
  </div>`;
}

function starsHTML(r) {
  return '★'.repeat(Math.floor(r)) + (r%1>=0.5?'½':'') + '☆'.repeat(5-Math.floor(r)-(r%1>=0.5?1:0));
}

// ── LIVE DATA SIMULATION ─────────────────────────
function liveDelivery() {
  const now = new Date();
  const h = now.getHours();
  if (h < 14) {
    const d = new Date(); d.setDate(d.getDate()+2);
    return `Delivery by ${d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}`;
  }
  const d = new Date(); d.setDate(d.getDate()+3);
  return `Delivery by ${d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}`;
}

function simulateLiveData() {
  // Rotate "X viewing now" numbers every 30s
  setInterval(() => {
    document.querySelectorAll('.live-viewers').forEach(el => {
      el.textContent = `🔴 ${Math.floor(Math.random()*10)+1} viewing now`;
    });
  }, 30000);

  // Simulate stock ticker
  setTimeout(() => {
    showSmartNotification('📦 Laptop UltraSlim Pro: only 15 left in stock!', 'warning');
  }, 8000);
}

// ── SMART NLP SEARCH ────────────────────────────
function setupSmartSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;

  // NLP suggestions panel
  const wrap = input.closest('.search-wrap') || input.parentElement;
  const suggestBox = document.createElement('div');
  suggestBox.id = 'nlpSuggestions';
  suggestBox.style.cssText = `
    position:absolute;top:calc(100% + 8px);left:0;right:0;
    background:var(--surface);border:1.5px solid var(--border2);
    border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);
    z-index:999;max-height:320px;overflow-y:auto;display:none;`;
  wrap.style.position = 'relative';
  wrap.appendChild(suggestBox);

  const SUGGESTIONS = [
    'budget headphones under 2000','gifts for gamers','college student essentials',
    'something eco-friendly','fitness gear for beginners','gifts for her under 1000',
    'work from home setup','outdoor adventure gear','best rated products',
    'something for morning routine','find me the best laptop'
  ];

  input.addEventListener('input', e => {
    clearTimeout(searchTimeout);
    const q = e.target.value.trim();
    if (!q) { suggestBox.style.display = 'none'; renderProducts(PRODUCTS); return; }

    // Show contextual suggestions
    const matching = SUGGESTIONS.filter(s => s.includes(q.toLowerCase())).slice(0,4);
    if (matching.length && q.length > 2) {
      suggestBox.innerHTML = `
        <div style="padding:10px 14px 6px;font-size:0.7rem;font-weight:700;color:var(--text-muted);font-family:var(--font-head);letter-spacing:0.8px">SUGGESTIONS</div>
        ${matching.map(s=>`
          <div onclick="doSearch('${s}')" style="padding:10px 14px;cursor:pointer;font-size:0.86rem;
            display:flex;align-items:center;gap:10px;transition:background 0.15s"
            onmouseover="this.style.background='var(--bg2)'" onmouseout="this.style.background=''">
            <i class="fas fa-search" style="color:var(--text-muted);font-size:0.78rem"></i> ${s}
          </div>`).join('')}`;
      suggestBox.style.display = 'block';
    } else {
      suggestBox.style.display = 'none';
    }

    searchTimeout = setTimeout(() => doSearch(q), 380);
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { clearTimeout(searchTimeout); doSearch(input.value); suggestBox.style.display='none'; }
    if (e.key === 'Escape') suggestBox.style.display = 'none';
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap') && !e.target.closest('#nlpSuggestions')) {
      suggestBox.style.display = 'none';
    }
  });
}

function doSearch(query) {
  const input = document.getElementById('searchInput');
  if (input && input.value !== query) input.value = query;
  document.getElementById('nlpSuggestions') && (document.getElementById('nlpSuggestions').style.display='none');
  const results = nlpSearch(query);
  filteredProducts = results;
  renderProducts(results);

  // Show search context label
  const hdr = document.getElementById('searchContextLabel');
  if (hdr) {
    hdr.textContent = results.length > 0
      ? `🔍 "${query}" — ${results.length} result${results.length!==1?'s':''} found`
      : `No results for "${query}"`;
    hdr.style.display = 'block';
  }

  const section = document.getElementById('products');
  if (section) section.scrollIntoView({ behavior:'smooth' });
}

// ── CART ─────────────────────────────────────────
function addToCart(productId) {
  if (!currentUser) {
    showToast('⚠️ Please login to add to cart');
    setTimeout(() => window.location.href = 'pages/login.html', 1200);
    return;
  }
  const existing = cart.find(c => c.id === productId);
  if (existing) existing.qty++;
  else cart.push({ id: productId, qty: 1 });
  save('cart', cart);
  updateCartBadge();
  trackBehavior(productId);
  // Bounce badge
  const badge = document.getElementById('cartCount');
  if (badge) { badge.style.transform='scale(1.7)'; setTimeout(()=>badge.style.transform='scale(1)',300); }
  showToast('✅ Added to cart!');
  // Show smart add-ons
  showAddons(productId);
}

function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = cart.reduce((s,c)=>s+(c.qty||0),0);
}

// Smart add-on suggestion after adding to cart
function showAddons(productId) {
  const p = PRODUCTS.find(pr => pr.id === productId);
  if (!p || !p.addons || p.addons.length === 0) return;
  const addon = PRODUCTS.find(pr => p.addons.includes(pr.id) && !cart.find(c=>c.id===pr.id));
  if (!addon) return;
  setTimeout(() => {
    showSmartNotification(
      `💡 Complete your setup: <strong>${addon.name}</strong> pairs great with your selection! ₹${addon.price.toLocaleString()}`,
      'addon',
      () => addToCart(addon.id)
    );
  }, 600);
}

// ── WISHLIST ─────────────────────────────────────
function toggleWishlist(productId, btn) {
  if (!currentUser) { showToast('⚠️ Please login first'); return; }
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    if (btn) { btn.classList.remove('active'); btn.innerHTML='<i class="far fa-heart"></i>'; }
    showToast('💔 Removed from wishlist');
  } else {
    wishlist.push(productId);
    if (btn) { btn.classList.add('active'); btn.innerHTML='<i class="fas fa-heart"></i>'; }
    showToast('❤️ Saved to wishlist!');
    // Set price drop alert automatically on wishlist
    if (!priceAlerts[productId]) {
      priceAlerts[productId] = PRODUCTS.find(p=>p.id===productId)?.price;
      save('priceAlerts', priceAlerts);
    }
  }
  save('wishlist', wishlist);
}

// ── SAVE FOR LATER ───────────────────────────────
function setSaveForLater(productId) {
  if (!saveForLater.includes(productId)) {
    saveForLater.push(productId);
    save('saveForLater', saveForLater);
    showToast('🔖 Saved for later!');
    renderSaveForLater();
  } else {
    showToast('Already saved for later');
  }
}

function renderSaveForLater() {
  const section = document.getElementById('saveForLaterSection');
  const grid = document.getElementById('saveForLaterGrid');
  if (!section || !grid) return;
  const items = PRODUCTS.filter(p => saveForLater.includes(p.id));
  if (items.length === 0) { section.style.display='none'; return; }
  section.style.display = 'block';
  grid.innerHTML = items.map(p => `
    <div style="display:flex;gap:14px;align-items:center;padding:12px;background:var(--surface);
      border:1.5px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-sm)">
      <img src="${p.images[0]}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;flex-shrink:0"
        onerror="this.style.display='none'"/>
      <div style="flex:1;min-width:0">
        <div style="font-family:var(--font-head);font-size:0.84rem;font-weight:700;margin-bottom:3px">${p.name}</div>
        <div style="font-size:0.8rem;color:var(--accent);font-weight:700">₹${p.price.toLocaleString()}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button onclick="addToCart(${p.id})" style="background:var(--grad-accent);border:none;border-radius:8px;
          padding:6px 12px;color:white;font-size:0.74rem;font-weight:700;cursor:pointer;font-family:var(--font-head)">+ Cart</button>
        <button onclick="removeSaveForLater(${p.id})" style="background:none;border:1px solid var(--border2);
          border-radius:8px;padding:5px 10px;color:var(--text-muted);font-size:0.72rem;cursor:pointer">Remove</button>
      </div>
    </div>`).join('');
}

function removeSaveForLater(productId) {
  saveForLater = saveForLater.filter(id => id !== productId);
  save('saveForLater', saveForLater);
  renderSaveForLater();
  showToast('🗑️ Removed from saved items');
}

// ── PRICE ALERTS ─────────────────────────────────
function setPriceAlert(productId) {
  priceAlerts[productId] = PRODUCTS.find(p=>p.id===productId)?.price || 0;
  save('priceAlerts', priceAlerts);
  const btn = document.getElementById(`pa-${productId}`);
  if (btn) { btn.textContent='✅ Alert Set!'; btn.style.background='rgba(0,200,150,0.12)'; btn.style.color='var(--green)'; }
  showToast('🔔 Price drop alert set! We\'ll notify you when price falls.');
}

function setRestockAlert(productId) {
  restockAlerts[productId] = true;
  save('restockAlerts', restockAlerts);
  const btn = document.getElementById(`ra-${productId}`);
  if (btn) { btn.textContent='✅ Alert Set!'; btn.style.background='rgba(0,200,150,0.12)'; btn.style.color='var(--green)'; }
  showToast('📦 Restock alert set! We\'ll notify you when back in stock.');
}

function checkPriceDropAlerts() {
  Object.entries(priceAlerts).forEach(([id, oldPrice]) => {
    const p = PRODUCTS.find(pr => pr.id === parseInt(id));
    if (p && p.price < oldPrice) {
      setTimeout(() => showSmartNotification(
        `🎉 Price drop! <strong>${p.name}</strong> dropped from ₹${oldPrice.toLocaleString()} to ₹${p.price.toLocaleString()}!`,
        'price'
      ), 3000);
    }
  });
}

function checkRestockAlerts() {
  Object.keys(restockAlerts).forEach(id => {
    const p = PRODUCTS.find(pr => pr.id === parseInt(id));
    if (p && p.stock > 20) {
      setTimeout(() => showSmartNotification(
        `📦 Back in stock! <strong>${p.name}</strong> is now available. Grab it before it sells out!`,
        'restock'
      ), 5000);
    }
  });
}

// ── COMPARE ──────────────────────────────────────
function toggleCompare(productId, btn) {
  const idx = compareList.indexOf(productId);
  if (idx > -1) {
    compareList.splice(idx, 1);
    if (btn) btn.classList.remove('btn-add-cart');
    showToast('Removed from comparison');
  } else {
    if (compareList.length >= 3) { showToast('⚠️ Compare up to 3 products at a time'); return; }
    compareList.push(productId);
    if (btn) { btn.style.background='var(--grad-warm)'; btn.classList.add('btn-add-cart'); }
    showToast(`Added to compare (${compareList.length}/3)`);
  }
  renderCompareBar();
}

function renderCompareBar() {
  let bar = document.getElementById('compareBar');
  if (compareList.length === 0) { if (bar) bar.style.display='none'; return; }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'compareBar';
    document.body.appendChild(bar);
  }
  bar.style.cssText = `position:fixed;bottom:0;left:0;right:0;background:var(--surface);
    border-top:2px solid var(--accent);padding:12px 24px;display:flex;align-items:center;
    gap:16px;z-index:800;box-shadow:0 -8px 30px rgba(85,51,255,0.12);flex-wrap:wrap`;
  const items = compareList.map(id => PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  bar.innerHTML = `
    <div style="font-family:var(--font-head);font-size:0.85rem;font-weight:700;color:var(--accent)">⚖️ Compare</div>
    ${items.map(p=>`
      <div style="display:flex;align-items:center;gap:8px;background:var(--surface2);
        border:1px solid var(--border);border-radius:10px;padding:6px 10px">
        <img src="${p.images[0]}" style="width:32px;height:32px;object-fit:cover;border-radius:6px"/>
        <span style="font-size:0.8rem;font-weight:600;max-width:100px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name}</span>
        <button onclick="toggleCompare(${p.id})" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.8rem">✕</button>
      </div>`).join('')}
    ${compareList.length >= 2 ? `<button onclick="openCompareModal()" class="btn-primary" style="font-size:0.82rem;padding:8px 18px">Compare Now →</button>` : `<span style="font-size:0.78rem;color:var(--text-muted)">Add ${3-compareList.length} more</span>`}
    <button onclick="compareList=[];renderCompareBar()" style="margin-left:auto;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.85rem">Clear all</button>`;
}

function openCompareModal() {
  const items = compareList.map(id => PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  const overlay = document.createElement('div');
  overlay.id = 'compareModal';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(13,10,46,0.7);backdrop-filter:blur(8px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px';
  const colW = `${Math.floor(100/items.length)}%`;
  const rows = [
    { label: 'Price', key: p => `<span style="font-family:var(--font-head);font-size:1.1rem;font-weight:900;color:var(--accent)">₹${p.price.toLocaleString()}</span>` },
    { label: 'Rating', key: p => `${starsHTML(p.rating)} ${p.rating} (${p.reviews})` },
    { label: 'Category', key: p => p.category },
    { label: 'Eco Score', key: p => `🌿 ${p.sustainabilityScore}/10` },
    { label: 'Stock', key: p => p.stock < 20 ? `🔴 ${p.stock} left` : `🟢 In Stock` },
    { label: 'Warranty', key: p => p.warranty },
    { label: 'Brand', key: p => p.brand },
    { label: '✅ Pros', key: p => (p.pros||[]).map(x=>`<div style="font-size:0.76rem;margin-bottom:3px">✓ ${x}</div>`).join('') },
    { label: '⚠️ Cons', key: p => (p.cons||[]).map(x=>`<div style="font-size:0.76rem;margin-bottom:3px;color:var(--accent2)">✗ ${x}</div>`).join('') },
  ];
  overlay.innerHTML = `
    <div style="background:var(--surface);border-radius:var(--radius-xl);max-width:900px;width:100%;
      max-height:88vh;overflow-y:auto;box-shadow:var(--shadow-lg)">
      <div style="padding:20px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between">
        <h2 style="font-family:var(--font-head);font-size:1.1rem;font-weight:800">⚖️ Product Comparison</h2>
        <button onclick="this.closest('#compareModal').remove()" style="background:var(--surface2);border:1px solid var(--border);border-radius:50%;width:30px;height:30px;cursor:pointer;color:var(--text-muted)">✕</button>
      </div>
      <div style="padding:20px 24px;overflow-x:auto">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr>
            <th style="width:120px;text-align:left;padding:10px;font-size:0.72rem;color:var(--text-muted);font-family:var(--font-head);border-bottom:1.5px solid var(--border)">FEATURE</th>
            ${items.map(p=>`<th style="padding:10px;text-align:center;border-bottom:1.5px solid var(--border)">
              <img src="${p.images[0]}" style="width:60px;height:60px;object-fit:cover;border-radius:10px;display:block;margin:0 auto 8px"/>
              <div style="font-family:var(--font-head);font-size:0.8rem;font-weight:700">${p.name}</div>
            </th>`).join('')}
          </tr></thead>
          <tbody>
            ${rows.map(row=>`
              <tr>
                <td style="padding:12px 10px;font-size:0.8rem;font-weight:600;color:var(--text-muted);border-bottom:1px solid var(--border);vertical-align:top">${row.label}</td>
                ${items.map(p=>`<td style="padding:12px 10px;text-align:center;border-bottom:1px solid var(--border);font-size:0.84rem;vertical-align:top">${row.key(p)}</td>`).join('')}
              </tr>`).join('')}
            <tr>
              <td style="padding:12px 10px"></td>
              ${items.map(p=>`<td style="padding:12px 10px;text-align:center">
                <button onclick="addToCart(${p.id});document.getElementById('compareModal').remove()" class="btn-add-cart" style="width:100%">Add to Cart</button>
              </td>`).join('')}
            </tr>
          </tbody>
        </table>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if(e.target===overlay) overlay.remove(); });
}

// ── PRODUCT DETAIL MODAL ─────────────────────────
function viewProduct(productId) {
  const p = PRODUCTS.find(pr => pr.id === productId);
  if (!p) return;
  trackBehavior(productId);
  if (currentUser) renderRecommendations();

  const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  const inWish = wishlist.includes(p.id);
  const totalRatings = Object.values(p.ratingsBreakdown || {}).reduce((a,b)=>a+b,0);
  const alive = Math.floor(Math.random()*8)+2;

  // Ratings breakdown HTML
  const breakdownHTML = p.ratingsBreakdown ? Object.entries(p.ratingsBreakdown).reverse().map(([star, count]) => `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">
      <span style="font-size:0.78rem;min-width:20px;text-align:right">${star}★</span>
      <div style="flex:1;height:6px;background:var(--bg2);border-radius:3px;overflow:hidden">
        <div style="width:${((count/totalRatings)*100).toFixed(0)}%;height:100%;background:var(--gold);border-radius:3px"></div>
      </div>
      <span style="font-size:0.75rem;color:var(--text-muted);min-width:24px">${count}</span>
    </div>`).join('') : '';

  const overlay = document.createElement('div');
  overlay.className = 'product-modal-overlay';
  overlay.id = 'productModal';
  overlay.innerHTML = `
    <div class="product-modal">
      <!-- Gallery -->
      <div class="modal-gallery">
        <img class="gallery-main" id="galleryMain" src="${p.images[0]}" alt="${p.name}"
          onerror="this.src='https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600'"/>
        <div class="gallery-views-label">📸 ${p.images.length} Views</div>
        <div class="gallery-thumbs">
          ${p.images.map((img,i) => `
            <div>
              <img class="gallery-thumb${i===0?' active':''}" src="${img}" onclick="switchGalleryImg(this,'${img}')"
                loading="lazy" onerror="this.style.display='none'"/>
            </div>`).join('')}
        </div>
      </div>
      <!-- Info panel -->
      <div class="modal-info">
        <button class="modal-close" onclick="closeProductModal()">✕</button>
        <div class="modal-brand">${p.brand} · ${p.warranty} Warranty</div>
        <h2 class="modal-name">${p.name}</h2>

        <!-- Live viewers -->
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
          <span style="font-size:0.76rem;color:var(--accent2);background:rgba(255,61,127,0.08);
            border:1px solid rgba(255,61,127,0.2);border-radius:50px;padding:3px 10px">
            🔴 ${alive} people viewing this right now
          </span>
          ${p.popularInCategory ? `<span class="badge badge-blue" style="font-size:0.7rem">🏆 Most Popular in ${p.category}</span>` : ''}
        </div>

        <!-- Rating -->
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap">
          <span style="color:var(--gold);font-size:1rem">${starsHTML(p.rating)}</span>
          <span style="font-weight:700">${p.rating}</span>
          <span style="color:var(--text-muted);font-size:0.84rem">(${p.reviews} verified reviews)</span>
        </div>

        <!-- Description -->
        <p class="modal-desc">${p.description}</p>

        <!-- WHY THIS PRODUCT -->
        <div style="background:rgba(85,51,255,0.06);border:1px solid rgba(85,51,255,0.18);
          border-radius:12px;padding:12px 14px;margin-bottom:14px">
          <div style="font-weight:700;color:var(--accent);font-size:0.84rem;margin-bottom:5px">💡 Why this product?</div>
          <div style="font-size:0.82rem;color:var(--text2);line-height:1.6">${p.whyThis}</div>
        </div>

        <!-- PROS & CONS -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
          <div style="background:rgba(0,200,150,0.06);border:1px solid rgba(0,200,150,0.2);border-radius:10px;padding:11px">
            <div style="font-weight:700;font-size:0.8rem;color:var(--green);margin-bottom:6px">✅ Pros</div>
            ${(p.pros||[]).map(x=>`<div style="font-size:0.77rem;color:var(--text2);margin-bottom:4px;display:flex;gap:5px"><span style="color:var(--green)">✓</span>${x}</div>`).join('')}
          </div>
          <div style="background:rgba(255,61,127,0.05);border:1px solid rgba(255,61,127,0.18);border-radius:10px;padding:11px">
            <div style="font-weight:700;font-size:0.8rem;color:var(--accent2);margin-bottom:6px">⚠️ Cons</div>
            ${(p.cons||[]).map(x=>`<div style="font-size:0.77rem;color:var(--text2);margin-bottom:4px;display:flex;gap:5px"><span style="color:var(--accent2)">✗</span>${x}</div>`).join('')}
          </div>
        </div>

        <!-- SPECS -->
        ${p.specs ? `<div class="modal-specs">${p.specs.map(s=>`<div class="spec-item">${s}</div>`).join('')}</div>` : ''}

        <!-- FEATURES -->
        ${p.features ? `<div class="modal-features">${p.features.map(f=>`<span class="feature-tag">${f}</span>`).join('')}</div>` : ''}

        <!-- COLORS -->
        ${p.colors ? `<div class="modal-colors"><label>Colour / Variant</label>
          <div class="color-options">${p.colors.map((c,i)=>`<button class="color-option${i===0?' selected':''}" onclick="selectColor(this)">${c}</button>`).join('')}</div>
        </div>` : ''}

        <!-- RATINGS BREAKDOWN -->
        ${breakdownHTML ? `
        <div style="margin-bottom:14px">
          <div style="font-weight:700;font-size:0.82rem;margin-bottom:8px">📊 Ratings Breakdown</div>
          ${breakdownHTML}
        </div>` : ''}

        <!-- ECO -->
        <div class="modal-eco">
          <div class="eco-label">🌿 Sustainability: ${p.sustainabilityScore}/10</div>
          <div class="eco-desc">${p.sustainabilityScore>=8?'Excellent eco-friendly choice!':p.sustainabilityScore>=5?'Moderate environmental impact':'Consider eco-alternatives'}</div>
        </div>

        <!-- PRICE + DELIVERY -->
        <div class="modal-price-row">
          <span class="modal-price">₹${p.price.toLocaleString()}</span>
          <span class="modal-original">₹${p.originalPrice.toLocaleString()}</span>
          <span class="modal-discount">-${disc}%</span>
        </div>
        <div style="font-size:0.78rem;color:var(--green);margin-bottom:14px">
          🚚 ${liveDelivery()} · ${p.stock<20?`Only ${p.stock} left!`:'In Stock'}
        </div>

        <!-- ACTIONS -->
        <div class="modal-actions" style="margin-bottom:12px">
          <button class="btn-modal-cart" onclick="addToCart(${p.id});closeProductModal()">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-modal-wishlist" onclick="toggleWishlist(${p.id},this)" title="Wishlist">
            <i class="fa${inWish?'s':'r'} fa-heart" style="color:${inWish?'var(--accent2)':'inherit'}"></i>
          </button>
        </div>

        <!-- ALERT BUTTONS -->
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          ${p.priceDropAlert?`<button onclick="setPriceAlert(${p.id})" class="alert-pill">🔔 Price Alert</button>`:''}
          ${p.stock<20?`<button onclick="setRestockAlert(${p.id})" class="alert-pill" style="border-color:rgba(255,61,127,0.3);color:var(--accent2)">📦 Restock Alert</button>`:''}
          <button onclick="setSaveForLater(${p.id});closeProductModal()" class="alert-pill">🔖 Save for Later</button>
          <button onclick="toggleCompare(${p.id});closeProductModal()" class="alert-pill" style="border-color:rgba(85,51,255,0.3);color:var(--accent)">⚖️ Compare</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => overlay.classList.add('show'));
  overlay.addEventListener('click', e => { if(e.target===overlay) closeProductModal(); });
}

function closeProductModal() {
  const m = document.getElementById('productModal');
  if (m) { m.classList.remove('show'); setTimeout(()=>{m.remove();document.body.style.overflow='';},300); }
}
function switchGalleryImg(thumb, src) {
  const main = document.getElementById('galleryMain');
  if (main) { main.style.opacity='0';main.style.transition='opacity 0.2s';setTimeout(()=>{main.src=src;main.style.opacity='1';},150); }
  document.querySelectorAll('.gallery-thumb').forEach(t=>t.classList.remove('active'));
  thumb.classList.add('active');
}
function selectColor(btn) {
  btn.closest('.color-options')?.querySelectorAll('.color-option').forEach(b=>b.classList.remove('selected'));
  btn.classList.add('selected');
}

// ── RECENTLY VIEWED ──────────────────────────────
function renderRecentlyViewed() {
  const section = document.getElementById('recentlyViewedSection');
  const grid = document.getElementById('recentlyViewedGrid');
  if (!section || !grid) return;
  const items = browsingHistory.slice(0,8).map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  if (items.length === 0) { section.style.display='none'; return; }
  section.style.display = 'block';
  // Render as horizontal scroll mini-cards
  grid.innerHTML = items.map(p => {
    const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    return `<div class="product-card" style="min-width:220px;max-width:240px;flex-shrink:0;scroll-snap-align:start" onclick="viewProduct(${p.id})">
      <div class="product-img-wrap" style="height:160px">
        <img class="product-img" src="${p.images[0]}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300'"/>
        <span class="price-discount" style="position:absolute;top:10px;right:10px;font-size:.7rem;padding:3px 8px">-${disc}%</span>
      </div>
      <div class="product-info" style="padding:12px">
        <div class="product-category">${p.category}</div>
        <div class="product-name" style="font-size:.84rem;margin-bottom:6px">${p.name}</div>
        <div class="product-price" style="margin-bottom:10px">
          <span class="price-current" style="font-size:1rem">₹${p.price.toLocaleString()}</span>
        </div>
        <button class="btn-add-cart" style="font-size:.75rem;padding:9px" onclick="event.stopPropagation();addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Add
        </button>
      </div>
    </div>`;
  }).join('');
}

// ── RECOMMENDATIONS ──────────────────────────────
function renderRecommendations() {
  const section = document.getElementById('aiRecs');
  const grid = document.getElementById('recsGrid');
  if (!section || !grid) return;
  const recs = getRecommendations(browsingHistory);
  if (recs.length > 0) { section.style.display='block'; renderProducts(recs,'recsGrid'); }
}

// ── BECAUSE YOU BOUGHT ───────────────────────────
function renderBecauseYouBought() {
  const section = document.getElementById('becauseSection');
  const grid = document.getElementById('becauseGrid');
  if (!section || !grid) return;
  // Use last bought item from localStorage (from orders)
  const lastBought = browsingHistory[0];
  if (!lastBought) { section.style.display='none'; return; }
  const recs = getBecauseYouBought(lastBought);
  const srcProduct = PRODUCTS.find(p=>p.id===lastBought);
  if (recs.length > 0) {
    section.style.display = 'block';
    const lbl = document.getElementById('becauseLabel');
    if (lbl && srcProduct) lbl.textContent = `Because you viewed "${srcProduct.name}"`;
    renderProducts(recs,'becauseGrid');
  } else {
    section.style.display = 'none';
  }
}

// ── BEHAVIOUR TRACKING ───────────────────────────
function trackBehavior(productId) {
  if (!browsingHistory.includes(productId)) {
    browsingHistory.unshift(productId);
    if (browsingHistory.length > 15) browsingHistory.pop();
    save('history', browsingHistory);
  }
  renderRecentlyViewed();
  renderBecauseYouBought();
}

// ── FILTER / SORT ─────────────────────────────────
function filterByCategory(cat) {
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  filteredProducts = cat === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p=>p.category===cat);
  document.querySelectorAll(`.filter-btn[data-cat="${cat}"]`).forEach(b=>b.classList.add('active'));
  renderProducts(filteredProducts);
  const lbl = document.getElementById('searchContextLabel');
  if (lbl) { lbl.textContent = cat==='all'?'':'Showing: '+cat; lbl.style.display=cat==='all'?'none':'block'; }
}

function sortProducts() {
  const val = document.getElementById('sortSelect')?.value;
  if (!val) return;
  let sorted = [...filteredProducts];
  if (val==='price-low') sorted.sort((a,b)=>a.price-b.price);
  else if (val==='price-high') sorted.sort((a,b)=>b.price-a.price);
  else if (val==='rating') sorted.sort((a,b)=>b.rating-a.rating);
  else if (val==='eco') sorted.sort((a,b)=>b.sustainabilityScore-a.sustainabilityScore);
  else if (val==='discount') sorted.sort((a,b)=>((b.originalPrice-b.price)/b.originalPrice)-((a.originalPrice-a.price)/a.originalPrice));
  else if (val==='popular') sorted.sort((a,b)=>b.viewCount-a.viewCount);
  renderProducts(sorted);
}

// ── SMART NOTIFICATIONS ──────────────────────────
function showSmartNotification(html, type='info', action=null) {
  const n = document.createElement('div');
  n.className = 'smart-notification';
  const colors = {info:'var(--accent)',price:'var(--green)',restock:'var(--accent3)',warning:'var(--gold)',addon:'var(--accent2)'};
  const icons  = {info:'fas fa-bell',price:'fas fa-tag',restock:'fas fa-box',warning:'fas fa-exclamation-triangle',addon:'fas fa-magic'};
  n.style.cssText = `position:fixed;top:88px;right:20px;width:340px;background:var(--surface);
    border:1.5px solid ${colors[type]||'var(--accent)'};border-radius:var(--radius-lg);
    box-shadow:var(--shadow-lg);z-index:8000;overflow:hidden;
    transform:translateX(380px);transition:transform 0.5s cubic-bezier(0.34,1.56,0.64,1)`;
  n.innerHTML = `
    <div style="height:3px;background:${colors[type]||'var(--accent)'}"></div>
    <div style="padding:14px 16px">
      <div style="display:flex;align-items:flex-start;gap:11px">
        <div style="width:34px;height:34px;background:${colors[type]||'var(--accent)'}18;border-radius:50%;
          display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <i class="${icons[type]||'fas fa-bell'}" style="color:${colors[type]||'var(--accent)'};font-size:0.9rem"></i>
        </div>
        <div style="flex:1;font-size:0.84rem;line-height:1.5;color:var(--text2)">${html}</div>
        <button onclick="this.closest('.smart-notification').remove()" style="background:none;border:none;
          color:var(--text-muted);cursor:pointer;font-size:0.85rem;flex-shrink:0">✕</button>
      </div>
      ${action ? `<button onclick="(${action})();this.closest('.smart-notification').remove()" style="margin-top:10px;width:100%;background:var(--grad-accent);border:none;border-radius:8px;padding:8px;color:white;font-size:0.78rem;font-family:var(--font-head);font-weight:600;cursor:pointer">Add to Cart</button>` : ''}
    </div>`;
  document.body.appendChild(n);
  requestAnimationFrame(() => n.style.transform = 'translateX(0)');
  setTimeout(() => { n.style.transform='translateX(380px)'; setTimeout(()=>n.remove(),500); }, 6000);
}

// ── STICKY ADD-TO-CART (MOBILE) ──────────────────
function setupStickyCart() {
  // Sticky cart strip appears when scrolled down on mobile
  const bar = document.createElement('div');
  bar.id = 'stickyCartBar';
  bar.style.cssText = `position:fixed;bottom:0;left:0;right:0;
    background:rgba(255,255,255,0.96);backdrop-filter:blur(12px);
    border-top:1.5px solid var(--border2);
    padding:10px 20px;display:none;align-items:center;
    justify-content:space-between;z-index:700;box-shadow:0 -4px 20px rgba(85,51,255,0.1)`;
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px">
      <i class="fas fa-shopping-bag" style="color:var(--accent)"></i>
      <span style="font-size:0.85rem;font-weight:600" id="stickyCartLabel">Cart</span>
    </div>
    <div style="display:flex;gap:10px">
      <a href="pages/wishlist.html" class="nav-btn" style="width:38px;height:38px"><i class="fas fa-heart"></i></a>
      <a href="pages/cart.html" class="btn-primary" style="font-size:0.82rem;padding:9px 18px;text-decoration:none;display:flex;align-items:center;gap:6px">
        <i class="fas fa-shopping-bag"></i>
        View Cart (<span id="stickyCartCount">0</span>)
      </a>
    </div>`;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const isMobile = window.innerWidth < 768;
    const scrolled  = window.scrollY > 400;
    bar.style.display = (isMobile && scrolled) ? 'flex' : 'none';
    const cnt = cart.reduce((s,c)=>s+(c.qty||0),0);
    const scc = document.getElementById('stickyCartCount');
    if (scc) scc.textContent = cnt;
    const lbl = document.getElementById('stickyCartLabel');
    if (lbl) lbl.textContent = cnt > 0 ? `${cnt} item${cnt>1?'s':''} in cart` : 'Cart';
  }, {passive:true});
}

// ── SWIPE GESTURES ───────────────────────────────
function setupSwipeGestures() {
  let startX = 0, startY = 0;
  document.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, {passive:true});
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      // Horizontal swipe on gallery
      const modal = document.getElementById('productModal');
      if (modal) {
        const thumbs = document.querySelectorAll('.gallery-thumb');
        const active = document.querySelector('.gallery-thumb.active');
        if (thumbs.length > 1 && active) {
          const arr = Array.from(thumbs);
          const idx = arr.indexOf(active);
          const next = dx < 0 ? arr[idx+1] : arr[idx-1];
          if (next) next.click();
        }
      }
    }
  }, {passive:true});
}

// ── AUTH UI ──────────────────────────────────────
function updateNavUI() {
  const lo = document.getElementById('loggedOutMenu');
  const li = document.getElementById('loggedInMenu');
  const al = document.getElementById('adminLink');
  if (!lo || !li) return;
  if (currentUser) {
    lo.style.display = 'none'; li.style.display = 'block';
    if (al) al.style.display = currentUser.role==='admin'?'flex':'none';
  } else {
    lo.style.display = 'block'; li.style.display = 'none';
  }
}
function toggleUserDropdown() { document.getElementById('userDropdown')?.classList.toggle('open'); }
document.addEventListener('click', e => { if (!e.target.closest('.user-menu')) document.getElementById('userDropdown')?.classList.remove('open'); });
function logout() { try{localStorage.removeItem('user');localStorage.removeItem('cart');}catch(e){} currentUser=null;cart=[];showToast('👋 Logged out');setTimeout(()=>location.reload(),700); }

// ── VOICE SEARCH ─────────────────────────────────
function startVoiceSearch() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('⚠️ Voice search not supported'); return; }
  const r = new SR();
  r.lang = 'en-IN'; r.interimResults = false; r.maxAlternatives = 1;
  showToast('🎙️ Listening...'); r.start();
  r.onresult = e => {
    const t = e.results[0][0].transcript;
    const inp = document.getElementById('searchInput');
    if (inp) inp.value = t;
    doSearch(t);
    showToast(`🔍 Searching: "${t}"`);
  };
  r.onerror = () => showToast('❌ Voice error. Please try again.');
}

// ── UTILITIES ────────────────────────────────────
function animateHeroStats() {
  document.querySelectorAll('.stat span[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target), suffix = el.dataset.suffix||'';
    let cur = 0; const step = Math.ceil(target/60);
    const iv = setInterval(() => { cur=Math.min(cur+step,target); el.textContent=cur.toLocaleString()+suffix; if(cur>=target) clearInterval(iv); }, 25);
  });
}
function setupScrollEffects() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){e.target.style.animation='fadeInUp 0.5s ease forwards';obs.unobserve(e.target);} });
  }, {threshold:0.1});
  document.querySelectorAll('.product-card,.cat-card').forEach(el => { el.style.opacity='0'; obs.observe(el); });
}
function scrollToProducts() { document.getElementById('products')?.scrollIntoView({behavior:'smooth'}); }
function sortAndScroll(val) { const s=document.getElementById('sortSelect'); if(s)s.value=val; sortProducts(); scrollToProducts(); }
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t); t._t = setTimeout(()=>t.classList.remove('show'),2800);
}
function openChat()  { document.getElementById('chatWindow')?.classList.add('open'); document.getElementById('chatFab')&&(document.getElementById('chatFab').style.display='none'); }
function closeChat() { document.getElementById('chatWindow')?.classList.remove('open'); document.getElementById('chatFab')&&(document.getElementById('chatFab').style.display='flex'); }
function save(key, val) { try{localStorage.setItem(key,JSON.stringify(val));}catch(e){} }
