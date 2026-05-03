// ============================================
// SmartShop NEXUS — ShopBot AI Chat v3
// Conversational NLP, persona detection,
// "find me something like this", comparisons
// ============================================

const BOT_PERSONAS = {
  college: ['college','student','hostel','dorm','budget','affordable','cheap','under 2000','under 1000'],
  gamer:   ['gamer','gaming','game','pc','ps5','xbox','discord','rgb','gifts for gamers'],
  fitness: ['gym','workout','fitness','run','yoga','sports','exercise','health','training'],
  gifter:  ['gift','gifting','present','birthday','anniversary','surprise','for him','for her','for dad','for mom'],
  eco:     ['eco','green','sustainable','organic','environment','nature','planet'],
  home:    ['home','house','kitchen','living room','family','apartment','indoor']
};

let chatHistory = [];

function chatKeyPress(e) { if (e.key === 'Enter') sendChatMessage(); }

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const msg = input.value.trim();
  if (!msg) return;
  addMsg(msg, 'user');
  input.value = '';
  chatHistory.push({ role: 'user', content: msg });

  // Typing indicator
  const typingId = 'typing_' + Date.now();
  addMsg('<span id="' + typingId + '">typing<span class="dots">...</span></span>', 'bot', typingId);

  setTimeout(() => {
    const reply = getBotReply(msg);
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.closest('.bot-msg').innerHTML = reply;
    chatHistory.push({ role: 'bot', content: reply });
  }, 600 + Math.random() * 400);
}

function addMsg(html, type, id) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = type === 'user' ? 'user-msg' : 'bot-msg';
  if (id) div.id = id;
  div.innerHTML = html;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ── NLP BOT REPLY ENGINE ────────────────────────
function getBotReply(msg) {
  const q = msg.toLowerCase().trim();

  // ── Detect persona ──────────────────────────
  let persona = null;
  for (const [p, triggers] of Object.entries(BOT_PERSONAS)) {
    if (triggers.some(t => q.includes(t))) { persona = p; break; }
  }

  // ── Price extraction ────────────────────────
  const priceMatch = q.match(/(?:under|below|less than|within|upto|up to)\s*₹?\s*(\d+)/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1]) : null;

  // ── "Find me something like this" ──────────
  if (q.includes('like this') || q.includes('similar to') || q.includes('something like')) {
    const lastViewed = (typeof browsingHistory !== 'undefined' && browsingHistory[0])
      ? PRODUCTS.find(p => p.id === browsingHistory[0]) : null;
    if (lastViewed) {
      const similar = PRODUCTS.filter(p =>
        p.category === lastViewed.category && p.id !== lastViewed.id
      ).sort((a, b) => b.rating - a.rating).slice(0, 3);
      return `🔍 Because you looked at <strong>${lastViewed.name}</strong>, here are similar picks:<br><br>`
        + similar.map(p => `• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>')
        + `<br><br>Want me to compare any of these?`;
    }
    return `I'd love to help! Browse a product first, then ask me to find something similar. 🛍️`;
  }

  // ── Comparison request ──────────────────────
  if (q.includes('compare') || q.includes('difference between') || q.includes('which is better') || q.includes('vs')) {
    const words = q.split(/\s+/);
    const matched = PRODUCTS.filter(p =>
      words.some(w => w.length > 3 && p.name.toLowerCase().includes(w))
    ).slice(0, 2);
    if (matched.length >= 2) {
      const a = matched[0], b = matched[1];
      return `⚖️ Quick comparison:<br><br>`
        + `<strong>${a.name}</strong> vs <strong>${b.name}</strong><br>`
        + `• Price: ₹${a.price.toLocaleString()} vs ₹${b.price.toLocaleString()}<br>`
        + `• Rating: ${a.rating}★ vs ${b.rating}★<br>`
        + `• Eco Score: ${a.sustainabilityScore}/10 vs ${b.sustainabilityScore}/10<br><br>`
        + `👍 I'd recommend <strong>${a.rating >= b.rating ? a.name : b.name}</strong> based on ratings.<br>`
        + `Use the ⚖️ button on product cards to see full side-by-side comparison!`;
    }
    return `I can compare products for you! Just click the ⚖️ button on any two product cards, then tap "Compare Now". Or tell me which two products you'd like me to compare!`;
  }

  // ── Best for college students ───────────────
  if (persona === 'college' || q.includes('college') || q.includes('student') || q.includes('hostel')) {
    const items = PRODUCTS.filter(p =>
      (p.tags || []).includes('college student')
    ).sort((a, b) => (a.price - b.price)).slice(0, 4);
    return `🎓 Perfect picks for college students:<br><br>`
      + items.map(p => `• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}<br>  💡 ${p.whyThis.slice(0, 60)}...`).join('<br><br>')
      + `<br><br>Want me to filter by budget or category?`;
  }

  // ── Best for gamers ─────────────────────────
  if (persona === 'gamer' || q.includes('gamer') || q.includes('gaming')) {
    const items = PRODUCTS.filter(p =>
      (p.tags || []).includes('gifts for gamers') || p.category === 'Electronics'
    ).sort((a,b) => b.rating - a.rating).slice(0, 3);
    return `🎮 Top picks for gamers:<br><br>`
      + items.map(p => `• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>')
      + `<br><br>Want something under a specific budget?`;
  }

  // ── Gifts ───────────────────────────────────
  if (persona === 'gifter' || q.includes('gift')) {
    const giftFor = q.includes('him') || q.includes('dad') || q.includes('brother') ? 'gifts for him'
                  : q.includes('her') || q.includes('mom') || q.includes('sister') ? 'gifts for her'
                  : 'gifts for gamers';
    const budget  = maxPrice || 5000;
    const items = PRODUCTS.filter(p =>
      (p.tags || []).includes(giftFor) && p.price <= budget
    ).sort((a,b) => b.rating - a.rating).slice(0, 3);
    if (items.length === 0) {
      return `🎁 No exact matches, but here are our top-rated products under ₹${budget.toLocaleString()}:<br><br>`
        + PRODUCTS.filter(p=>p.price<=budget).sort((a,b)=>b.rating-a.rating).slice(0,3)
          .map(p=>`• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>');
    }
    return `🎁 Great gift ideas${maxPrice?` under ₹${maxPrice.toLocaleString()}`:''}:<br><br>`
      + items.map(p => `• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}<br>  💡 ${p.whyThis.slice(0,55)}...`).join('<br><br>');
  }

  // ── Budget / price filter ───────────────────
  if (maxPrice || q.includes('cheap') || q.includes('affordable') || q.includes('budget')) {
    const limit = maxPrice || 2000;
    const items = PRODUCTS.filter(p => p.price <= limit).sort((a,b) => b.rating - a.rating).slice(0,4);
    if (items.length === 0)
      return `😕 No products found under ₹${limit.toLocaleString()}. Try a higher budget — our most affordable item starts at ₹${Math.min(...PRODUCTS.map(p=>p.price)).toLocaleString()}.`;
    return `💰 Best picks under ₹${limit.toLocaleString()}:<br><br>`
      + items.map(p=>`• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>')
      + `<br><br>Want me to filter by category too?`;
  }

  // ── Eco / sustainability ────────────────────
  if (persona === 'eco' || q.includes('eco') || q.includes('sustainable') || q.includes('green')) {
    const items = PRODUCTS.filter(p=>p.sustainabilityScore>=8).sort((a,b)=>b.sustainabilityScore-a.sustainabilityScore).slice(0,4);
    return `🌿 Most eco-friendly products:<br><br>`
      + items.map(p=>`• <strong>${p.name}</strong> — Eco ${p.sustainabilityScore}/10 · ₹${p.price.toLocaleString()}`).join('<br>')
      + `<br><br>Every purchase plants a tree when you pick bamboo products! 🌱`;
  }

  // ── Fitness / workout ───────────────────────
  if (persona === 'fitness') {
    const items = PRODUCTS.filter(p=>p.category==='Sports'||(p.tags||[]).includes('fitness')).sort((a,b)=>b.rating-a.rating).slice(0,4);
    return `🏃 Top fitness picks for you:<br><br>`
      + items.map(p=>`• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>')
      + `<br><br>Want a full workout setup? I can bundle them for you!`;
  }

  // ── "What's best for X?" ────────────────────
  if (q.includes("what's best") || q.includes("what is best") || q.includes("best for") || q.includes("recommend")) {
    const context = q.replace(/what'?s? (?:is )?best for|recommend(?:ation)?s? for/gi, '').trim();
    const results = nlpSearch(context || q);
    if (results.length > 0) {
      return `⭐ My top recommendations${context ? ` for "${context}"` : ''}:<br><br>`
        + results.slice(0,3).map(p=>`• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}<br>  💡 ${p.whyThis.slice(0,60)}...`).join('<br><br>')
        + `<br><br>Click any product to see full pros & cons!`;
    }
  }

  // ── Pros/cons request ───────────────────────
  if (q.includes('pros') || q.includes('cons') || q.includes('review') || q.includes('is it good') || q.includes('worth')) {
    const words = q.split(/\s+/);
    const matched = PRODUCTS.find(p =>
      words.some(w => w.length > 3 && p.name.toLowerCase().includes(w))
    );
    if (matched) {
      return `📋 Review summary for <strong>${matched.name}</strong>:<br><br>`
        + `✅ <strong>Pros:</strong><br>`
        + (matched.pros||[]).map(x=>`• ${x}`).join('<br>') + `<br><br>`
        + `⚠️ <strong>Cons:</strong><br>`
        + (matched.cons||[]).map(x=>`• ${x}`).join('<br>') + `<br><br>`
        + `⭐ Rated ${matched.rating}/5 by ${matched.reviews} customers.<br>`
        + `💡 ${matched.whyThis}`;
    }
  }

  // ── Category shortcuts ──────────────────────
  const catMap = {
    'electronic|gadget|tech|phone|laptop|earbuds|speaker|watch': 'Electronics',
    'cloth|wear|shirt|fashion|tshirt|top': 'Clothing',
    'sport|fitness|yoga|run|gym|shoe|bottle': 'Sports',
    'home|kitchen|coffee|purifier|appliance': 'Home & Kitchen',
    'book|read|learn|python|coding': 'Books'
  };
  for (const [pattern, cat] of Object.entries(catMap)) {
    if (new RegExp(pattern).test(q)) {
      const items = PRODUCTS.filter(p=>p.category===cat).sort((a,b)=>b.rating-a.rating).slice(0,4);
      return `📂 Top ${cat} picks:<br><br>` + items.map(p=>`• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>');
    }
  }

  // ── Order / shipping / returns ───────────────
  if (q.includes('track') || q.includes('order') || q.includes('delivery') || q.includes('ship'))
    return `📦 Track your orders at <strong>My Orders</strong> in the menu. Delivery typically takes 3–7 business days. Express delivery available for select PIN codes!`;
  if (q.includes('return') || q.includes('refund') || q.includes('exchange'))
    return `🔄 We have a <strong>30-day hassle-free return policy</strong>. Go to My Orders → select item → click "Return". Refunds process in 3–5 business days.`;
  if (q.includes('payment') || q.includes('pay') || q.includes('upi') || q.includes('cod'))
    return `💳 We accept UPI, Credit/Debit Cards, Net Banking, EMI (0% on select products) and Cash on Delivery. All payments are 256-bit SSL secured.`;
  if (q.includes('coupon') || q.includes('discount') || q.includes('offer') || q.includes('promo'))
    return `🏷️ Active coupon codes:<br>• <strong>NEXUS10</strong> — 10% off any order<br>• <strong>WELCOME20</strong> — 20% off for new customers<br>• <strong>ECO15</strong> — 15% off all eco products<br><br>Apply at checkout! 🎉`;

  // ── Greeting ────────────────────────────────
  if (/^(hi|hello|hey|namaste|hola|yo|sup)\b/.test(q))
    return `👋 Hey there! I'm <strong>ShopBot</strong> — your AI shopping assistant.<br><br>Ask me anything like:<br>• "budget headphones under 2000"<br>• "gifts for gamers"<br>• "find me something like this"<br>• "what's best for college students?"<br>• "compare earbuds and speaker"<br><br>What are you looking for today? 🛍️`;

  // ── NLP fallback ────────────────────────────
  const results = nlpSearch(q);
  if (results.length > 0) {
    return `🔍 I found <strong>${results.length} product${results.length!==1?'s':''}</strong> matching "<em>${msg}</em>":<br><br>`
      + results.slice(0,4).map(p=>`• <strong>${p.name}</strong> — ₹${p.price.toLocaleString()} ⭐${p.rating}`).join('<br>')
      + `<br><br>Want more details, pros & cons, or a comparison?`;
  }

  return `🤔 I couldn't find a perfect match, but I can help with:<br>• Browse by category (Electronics, Sports, Clothing...)<br>• Find items under a budget ("under ₹2000")<br>• Gift ideas ("gifts for gamers")<br>• Product pros & cons ("is the gaming headset good?")<br><br>What are you shopping for today?`;
}
