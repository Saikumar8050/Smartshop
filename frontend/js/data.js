// ============================================
// SmartShop NEXUS — Rich Product Data v3
// Includes: pros/cons, ratings breakdown,
// addons, companions, tags for NLP search
// ============================================

const PRODUCTS = [
  {
    id: 1, name: "Wireless Earbuds Pro X",
    shortDesc: "Premium noise-cancelling earbuds with 30hr battery.",
    description: "Experience audio engineering at its finest with the Wireless Earbuds Pro X. Featuring hybrid Active Noise Cancellation (ANC) that suppresses up to 35dB of ambient noise, these earbuds deliver concert-hall-quality sound through dual dynamic drivers and a balanced armature tweeter. The 30-hour total battery life (8hrs per earbud + 22hrs charging case) ensures all-day listening. IPX5 waterproofing protects against sweat and rain, while the 6-mic ENC system ensures crystal-clear calls in noisy environments.",
    specs: ["35dB ANC", "30hr Battery", "IPX5 Waterproof", "LDAC Support", "6-mic ENC", "Dual Drivers"],
    features: ["Touch Controls", "Wear Detection", "Spatial Audio", "Google Fast Pair"],
    pros: ["Exceptional noise cancellation", "Long battery life", "Crystal-clear call quality", "Comfortable fit for hours"],
    cons: ["No wireless charging case", "Bass can feel boosted", "Touch controls take getting used to"],
    whyThis: "Best choice if you commute, work in noisy spaces, or want premium sound without spending ₹10K+. The 35dB ANC is industry-leading at this price.",
    addons: [10, 12], companions: [2, 3],
    tags: ["headphones","earbuds","audio","music","noise cancelling","wireless","budget headphones under 3000","gifts for music lovers","college student"],
    price: 2999, originalPrice: 4999, category: "Electronics",
    images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600","https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600","https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600","https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600"],
    sustainabilityScore: 7, rating: 4.5, reviews: 128, stock: 50,
    ratingsBreakdown: { 5:72, 4:34, 3:14, 2:5, 1:3 },
    colors: ["Midnight Black","Pearl White","Ocean Blue"], warranty: "1 Year", brand: "SonicPeak",
    viewCount: 247, popularInCategory: true, priceDropAlert: false, restockAlert: false
  },
  {
    id: 2, name: "Smart Watch Series X",
    shortDesc: "Advanced fitness tracker with GPS & 7-day battery.",
    description: "The Smart Watch Series X redefines wearable intelligence. Its 1.9\" AMOLED always-on display (2000 nits) provides clear visibility even in direct sunlight. Equipped with a 5-sensor health suite including optical heart rate, SpO2, skin temperature, ECG, and bioelectrical impedance. Built-in GPS with multi-constellation support ensures accurate route tracking. With 100+ workout modes and AI-based recovery scores, it adapts to your lifestyle.",
    specs: ["1.9\" AMOLED Display","7-Day Battery","GPS+GLONASS","ECG Monitor","SpO2 Sensor","100+ Workout Modes"],
    features: ["Crash Detection","Stress Monitoring","Blood Glucose Trends","Smart Notifications"],
    pros: ["Comprehensive health sensors", "Vivid AMOLED display", "Accurate GPS tracking", "7-day battery life"],
    cons: ["No third-party app store", "Charging cable is proprietary", "Bulky for slim wrists"],
    whyThis: "Perfect for fitness enthusiasts and health-conscious users. The ECG + SpO2 combo at this price is unmatched. Great for runners, gym-goers and professionals.",
    addons: [7, 11], companions: [1, 5],
    tags: ["smartwatch","fitness","health","tracker","GPS","workout","gifts for him","sports","college student","gym"],
    price: 8999, originalPrice: 12999, category: "Electronics",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600","https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600","https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600","https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600"],
    sustainabilityScore: 6, rating: 4.3, reviews: 95, stock: 30,
    ratingsBreakdown: { 5:48, 4:28, 3:12, 2:5, 1:2 },
    colors: ["Graphite","Silver","Rose Gold","Midnight Green"], warranty: "2 Years", brand: "TechFit",
    viewCount: 183, popularInCategory: true, priceDropAlert: true, restockAlert: false
  },
  {
    id: 3, name: "Laptop UltraSlim Pro",
    shortDesc: "15.6\" FHD, 12th Gen i7, 16GB RAM, 512GB SSD.",
    description: "The UltraSlim Pro pushes the boundaries of portability without compromising power. Its 15.6\" IPS display with 100% sRGB coverage brings every detail to life. Powered by 12th Gen Intel Core i7-1260P paired with 16GB LPDDR5 RAM and a 512GB NVMe PCIe 4.0 SSD. The precision aluminum chassis weighs just 1.5kg yet houses a MIL-SPEC-810H certified build. Thunderbolt 4, Wi-Fi 6E, and Bluetooth 5.3 keep you connected.",
    specs: ["12th Gen Intel i7","16GB LPDDR5 RAM","512GB NVMe PCIe 4.0","15.6\" 100% sRGB","Thunderbolt 4","Wi-Fi 6E"],
    features: ["Fingerprint Reader","IR Face Unlock","Backlit Keyboard","Dolby Atmos Audio"],
    pros: ["Blazing fast NVMe SSD", "Excellent colour-accurate display", "Lightweight at 1.5kg", "Long battery — 12 hrs real-world"],
    cons: ["Gets warm under load", "Limited to 16GB RAM (soldered)", "No SD card slot"],
    whyThis: "Ideal for students, creators and developers. The i7 + 16GB combo handles coding, video editing and heavy multitasking effortlessly.",
    addons: [1, 12], companions: [3],
    tags: ["laptop","computer","coding","student laptop","college student","work from home","gifts for students","programming","developer","budget laptop","powerful"],
    price: 45999, originalPrice: 55999, category: "Electronics",
    images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600","https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600","https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600","https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"],
    sustainabilityScore: 5, rating: 4.7, reviews: 210, stock: 15,
    ratingsBreakdown: { 5:145, 4:48, 3:12, 2:4, 1:1 },
    colors: ["Space Silver","Midnight Black"], warranty: "3 Years", brand: "CoreTech",
    viewCount: 412, popularInCategory: true, priceDropAlert: false, restockAlert: true
  },
  {
    id: 4, name: "Premium Organic Cotton Tee",
    shortDesc: "100% GOTS-certified organic cotton, sustainable fashion.",
    description: "Crafted from hand-picked, long-staple organic cotton grown without synthetic pesticides or GMOs in GOTS-certified farms. The fabric undergoes a 7-step natural dyeing process using plant-based pigments. The 200gsm jersey knit provides a substantial drape that resists shrinkage and pilling. Each shirt saves 290 gallons of water compared to conventional cotton tees.",
    specs: ["200gsm Organic Jersey","GOTS Certified","Natural Dyes","No Formaldehyde","Pre-shrunk","Reinforced Seams"],
    features: ["Machine Washable","Fade Resistant","Hypoallergenic","Carbon Neutral Shipping"],
    pros: ["Super soft and breathable", "Eco-certified and guilt-free", "Colours stay vibrant after 50+ washes", "True to size fit"],
    cons: ["Slightly pricey for a T-shirt", "Limited colour options in XXL"],
    whyThis: "Best for people who care about quality AND the environment. This is the only tee you'll want to wear every day — soft, durable, and planet-friendly.",
    addons: [], companions: [5, 11],
    tags: ["tshirt","clothing","organic","eco","sustainable","casual","gifts for him","gifts for her","college student","comfort","fashion"],
    price: 799, originalPrice: 1299, category: "Clothing",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600","https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600","https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600","https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600"],
    sustainabilityScore: 9, rating: 4.2, reviews: 67, stock: 200,
    ratingsBreakdown: { 5:38, 4:18, 3:7, 2:3, 1:1 },
    colors: ["Earth Brown","Sky Blue","Sage Green","Cream White","Slate Grey"],
    sizes: ["XS","S","M","L","XL","XXL"], warranty: "Quality Guaranteed", brand: "GreenThread",
    viewCount: 98, popularInCategory: false, priceDropAlert: false, restockAlert: false
  },
  {
    id: 5, name: "Running Shoes Elite V3",
    shortDesc: "Ultra-lightweight performance running shoes with responsive cushioning.",
    description: "Engineered for serious runners, the Elite V3 features our proprietary CloudBurst™ midsole technology — a nitrogen-infused foam matrix that delivers 42% more energy return. An engineered mono-mesh upper uses gradient knitting to place support exactly where your foot needs it. The Vibram Megagrip outsole offers reliable traction on both wet and dry surfaces across 800km+ of running.",
    specs: ["CloudBurst™ Midsole","245g Weight","Vibram Megagrip","3D-Printed Heel","Mono-Mesh Upper","800km+ Durability"],
    features: ["Drop: 8mm","Wide Toe Box","Reflective Accents","Anti-Microbial Lining"],
    pros: ["Incredibly lightweight at 245g", "Excellent energy return underfoot", "Durable Vibram outsole", "Reflective for night running"],
    cons: ["Narrow fit for wide feet", "Pricier than entry-level shoes", "Limited colourways"],
    whyThis: "If you're serious about running — whether 5K or marathon — the CloudBurst midsole and Vibram grip make every stride feel effortless and safe.",
    addons: [7, 11], companions: [2, 7],
    tags: ["shoes","running","sports","fitness","gym","marathon","jogging","gifts for him","college student","outdoor","training"],
    price: 3499, originalPrice: 4999, category: "Sports",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600","https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600","https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=600","https://images.unsplash.com/photo-1584735175315-9d5df23be8a9?w=600"],
    sustainabilityScore: 6, rating: 4.6, reviews: 183, stock: 80,
    ratingsBreakdown: { 5:110, 4:52, 3:14, 2:5, 1:2 },
    colors: ["Volt Green","Electric Blue","Carbon Black","Arctic White"],
    sizes: ["UK 5","UK 6","UK 7","UK 8","UK 9","UK 10","UK 11"], warranty: "1 Year", brand: "SwiftStride",
    viewCount: 329, popularInCategory: true, priceDropAlert: true, restockAlert: false
  },
  {
    id: 6, name: "Smart Air Purifier 500X",
    shortDesc: "WiFi HEPA purifier, 500 sq ft coverage, real-time AQI.",
    description: "The Smart Air Purifier 500X employs a 6-stage filtration system that removes 99.97% of particles as small as 0.1 microns — including PM2.5, PM10, VOCs, formaldehyde, bacteria and viruses. The AI Purification Engine monitors CO2, TVOC, humidity and temperature in real-time. Mobile app integration allows remote monitoring and scheduling.",
    specs: ["H14 True HEPA","500 sq ft Coverage","99.97% Filtration","6-Stage Purification","UV-C Sterilization","CADR: 380 m³/h"],
    features: ["App Control","Voice Assistant Compatible","Auto Mode","Child Lock","Sleep Mode"],
    pros: ["Exceptional filtration down to 0.1 microns", "Quiet sleep mode", "Real-time AQI on display", "Covers large rooms"],
    cons: ["Replacement filters are expensive", "Large footprint for small rooms", "App setup can be tricky"],
    whyThis: "Essential for urban homes with pollution, allergies or pets. The H14 HEPA + UV-C combo is overkill in the best way — your lungs will thank you.",
    addons: [], companions: [8],
    tags: ["air purifier","home","clean air","allergy","health","gifts for home","pollution","indoor air","family"],
    price: 12999, originalPrice: 16999, category: "Home & Kitchen",
    images: ["https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600","https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600","https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600","https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600"],
    sustainabilityScore: 9, rating: 4.4, reviews: 54, stock: 25,
    ratingsBreakdown: { 5:32, 4:14, 3:5, 2:2, 1:1 },
    colors: ["Arctic White","Pearl Grey"], warranty: "3 Years", brand: "AeroPure",
    viewCount: 87, popularInCategory: false, priceDropAlert: false, restockAlert: true
  },
  {
    id: 7, name: "Eco Yoga Mat Pro",
    shortDesc: "Natural rubber, non-slip, extra thick for joint protection.",
    description: "Handcrafted from sustainably harvested natural tree rubber from FSC-certified forests, combined with a microfiber top layer made from 80% recycled PET bottles. At 6mm thick, it provides optimal joint cushioning. The bidirectional non-slip surface pattern eliminates slipping at any intensity. The alignment guide helps beginners find correct positioning.",
    specs: ["6mm Thick","Natural Tree Rubber","FSC Certified","Recycled PET Microfiber","183cm × 61cm","2.1kg"],
    features: ["Alignment Guides","Carry Bag Included","Antimicrobial","Latex-Free Option"],
    pros: ["Best grip of any mat tested", "Thick enough for knees and wrists", "Eco-certified materials", "Alignment lines for beginners"],
    cons: ["Heavy at 2.1kg for travel", "Natural rubber smell fades after a week", "Higher price than foam mats"],
    whyThis: "The gold standard for yoga practitioners. Whether you're a beginner or advanced yogi, the grip and cushioning will transform your practice.",
    addons: [11], companions: [2, 5],
    tags: ["yoga","mat","fitness","meditation","sports","wellness","gifts for her","eco","sustainable","home workout","flexibility"],
    price: 1299, originalPrice: 1999, category: "Sports",
    images: ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600","https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600","https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600","https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600"],
    sustainabilityScore: 10, rating: 4.8, reviews: 312, stock: 120,
    ratingsBreakdown: { 5:240, 4:52, 3:14, 2:4, 1:2 },
    colors: ["Forest Green","Ocean Blue","Terracotta","Midnight Purple"], warranty: "Lifetime", brand: "ZenEarth",
    viewCount: 521, popularInCategory: true, priceDropAlert: false, restockAlert: false
  },
  {
    id: 8, name: "Smart Coffee Maker Deluxe",
    shortDesc: "12-cup programmable maker with built-in grinder & carafe.",
    description: "Its built-in burr grinder offers 15 grind settings. The bloom pre-infusion feature wets grounds 30 seconds before brewing, releasing CO2 for a dramatically fuller flavour. A double-walled thermal carafe keeps coffee at exactly 82°C for 4+ hours. The smartphone app lets you schedule brewing the night before.",
    specs: ["Built-in Burr Grinder","15 Grind Settings","12-Cup Capacity","Thermal Carafe","Bloom Pre-infusion","1450W"],
    features: ["App Scheduling","Strength Control","Pause & Pour","Self-Cleaning","Water Filter"],
    pros: ["Built-in grinder for freshest coffee", "Thermal carafe keeps coffee hot 4+ hrs", "App scheduling is genuinely useful", "Easy to clean"],
    cons: ["Grinder is a bit noisy", "Large counter footprint", "Carafe lid can drip"],
    whyThis: "For coffee lovers who want café-quality at home. The built-in burr grinder + bloom pre-infusion makes a noticeable taste difference versus basic drip machines.",
    addons: [], companions: [6],
    tags: ["coffee","kitchen","home","appliance","gifts for him","gifts for her","morning routine","cafe","brewing","work from home"],
    price: 4999, originalPrice: 6999, category: "Home & Kitchen",
    images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600","https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600","https://images.unsplash.com/photo-1532256952625-06f8b9223a0e?w=600","https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600"],
    sustainabilityScore: 7, rating: 4.5, reviews: 89, stock: 40,
    ratingsBreakdown: { 5:55, 4:24, 3:7, 2:2, 1:1 },
    colors: ["Brushed Steel","Matte Black"], warranty: "2 Years", brand: "BrewMaster",
    viewCount: 142, popularInCategory: true, priceDropAlert: false, restockAlert: false
  },
  {
    id: 9, name: "Python Mastery Complete Guide",
    shortDesc: "Complete guide to Python from beginner to advanced. 600+ pages.",
    description: "620 pages across 24 chapters. Beginning with Python fundamentals, it progressively covers OOP, functional programming, async/await and performance optimisation. Includes 18 complete production-ready projects: REST API with FastAPI, data pipeline with Pandas/NumPy, ML classifier with scikit-learn. Updated for Python 3.12.",
    specs: ["620 Pages","24 Chapters","18 Projects","Python 3.12","Print + Digital","Exercise Solutions"],
    features: ["Beginner to Advanced","ML/AI Coverage","Web Dev","Lifetime Updates (Digital)"],
    pros: ["Covers beginner to advanced in one book", "Real-world projects, not toy examples", "Updated for Python 3.12", "Includes ML and web dev"],
    cons: ["Heavy for carrying around", "Digital edition could be better formatted"],
    whyThis: "The only Python book you'll ever need. Whether you're starting out or levelling up, the 18 real-world projects ensure you learn by building.",
    addons: [], companions: [3],
    tags: ["book","python","programming","coding","developer","student","college student","learning","gifts for students","technology","AI"],
    price: 599, originalPrice: 899, category: "Books",
    images: ["https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600","https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600","https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600","https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600"],
    sustainabilityScore: 8, rating: 4.9, reviews: 445, stock: 150,
    ratingsBreakdown: { 5:380, 4:52, 3:10, 2:2, 1:1 },
    colors: ["Paperback","Hardcover"], warranty: "Publisher Guaranteed", brand: "TechPress",
    viewCount: 678, popularInCategory: true, priceDropAlert: false, restockAlert: false
  },
  {
    id: 10, name: "360° Bluetooth Speaker Max",
    shortDesc: "Waterproof portable speaker, 20W, 360° surround, 12hr battery.",
    description: "Its three-driver array — two 40mm full-range drivers angled at 120° apart + a 60mm passive radiator subwoofer — creates true omnidirectional sound with bass down to 60Hz. IPX7 waterproofing means it survives full submersion up to 1m for 30 minutes. PartyConnect links up to 100 speakers simultaneously.",
    specs: ["20W Output","Three-Driver Array","60Hz-20kHz Response","IPX7 Waterproof","12hr Battery","10W Powerbank"],
    features: ["PartyConnect 100 Speakers","Outdoor EQ Mode","Speakerphone","USB-C Fast Charge"],
    pros: ["Genuinely impressive bass for its size", "IPX7 — truly waterproof", "Acts as a powerbank for your phone", "PartyConnect is excellent for parties"],
    cons: ["Can distort at max volume", "Rubber texture picks up dust", "Bluetooth range drops through walls"],
    whyThis: "The perfect companion for outdoor trips, beach days and parties. No other speaker at this price level can charge your phone AND survive being dunked in water.",
    addons: [1], companions: [1, 12],
    tags: ["speaker","bluetooth","music","outdoor","party","portable","waterproof","budget speaker under 3000","gifts for gamers","gifts for him","college student"],
    price: 2499, originalPrice: 3499, category: "Electronics",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600","https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=600","https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600","https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600"],
    sustainabilityScore: 6, rating: 4.4, reviews: 156, stock: 60,
    ratingsBreakdown: { 5:90, 4:44, 3:14, 2:6, 1:2 },
    colors: ["Coral Red","Ocean Blue","Forest Green","Graphite"], warranty: "1 Year", brand: "BoomPod",
    viewCount: 194, popularInCategory: false, priceDropAlert: true, restockAlert: false
  },
  {
    id: 11, name: "Bamboo Fusion Water Bottle",
    shortDesc: "Sustainable bamboo & steel bottle, 750ml, cold 24hr.",
    description: "The outer sleeve is crafted from Moso bamboo — the world's fastest-growing plant. Inside, a triple-walled 18/8 stainless steel vacuum flask keeps drinks cold for 24 hours and hot for 12 hours. The leak-proof lid features a 360° pour design with a built-in strainer for fruit-infused water. For every bottle sold, we plant one tree.",
    specs: ["750ml Capacity","Triple-Wall Vacuum","24hr Cold / 12hr Hot","18/8 Stainless Steel","Moso Bamboo Sleeve","360° Pour Lid"],
    features: ["Fruit Infuser Strainer","One Tree Planted","Dishwasher Safe (Inner)","Condensation-Free"],
    pros: ["Keeps drinks cold all day", "Beautiful bamboo aesthetic", "One tree planted per purchase", "No sweating condensation"],
    cons: ["Bamboo sleeve needs hand washing", "Wider mouth less suitable for cycling"],
    whyThis: "A bottle you'll feel good carrying. Cold water all day, hot tea all morning — and you're planting a tree while you hydrate. Perfect eco-gift.",
    addons: [], companions: [7, 5],
    tags: ["water bottle","bottle","eco","sustainable","bamboo","sports","fitness","gifts for him","gifts for her","outdoor","hydration","college student","budget under 1000"],
    price: 899, originalPrice: 1299, category: "Sports",
    images: ["https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600","https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600","https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600","https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"],
    sustainabilityScore: 10, rating: 4.7, reviews: 98, stock: 200,
    ratingsBreakdown: { 5:72, 4:20, 3:4, 2:2, 1:0 },
    colors: ["Natural Bamboo","Dark Bamboo","Bamboo + Black"], warranty: "Lifetime", brand: "EcoVessel",
    viewCount: 156, popularInCategory: true, priceDropAlert: false, restockAlert: false
  },
  {
    id: 12, name: "Gaming Headset RGB Ultra",
    shortDesc: "7.1 surround sound headset with ANC mic and RGB.",
    description: "Custom-tuned 50mm neodymium drivers with a titanium-coated diaphragm deliver razor-sharp directional audio through Dolby Atmos 7.1 surround. The detachable flip-to-mute boom mic uses AI-powered noise suppression. Per-key RGB lighting with 16.8M colors syncs with your game events via SDK.",
    specs: ["50mm Titanium Drivers","7.1 Dolby Atmos","AI Noise Suppression Mic","16.8M RGB Colors","20dB Passive Isolation","Compatible: PC/PS5/Xbox"],
    features: ["Flip-to-Mute Mic","Discord Certified","USB + 3.5mm","On-Ear Controls","Foldable Design"],
    pros: ["Immersive 7.1 surround sound", "AI mic noise cancellation is excellent", "RGB looks amazing", "Works on PC, PS5 and Xbox"],
    cons: ["RGB drains battery on wireless mode", "Ear cups feel warm after 2+ hours", "Software is Windows-only"],
    whyThis: "The best gaming headset under ₹4000. The 7.1 Dolby Atmos gives you a real competitive edge in shooters and battle royale games.",
    addons: [3, 10], companions: [3, 10],
    tags: ["gaming","headset","headphones","gamer","PC","PS5","Xbox","RGB","gifts for gamers","gifts for him","surround sound","discord","college student","budget headphones under 4000"],
    price: 3999, originalPrice: 5999, category: "Electronics",
    images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600","https://images.unsplash.com/photo-1606318621960-88b3f8f40c38?w=600","https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600","https://images.unsplash.com/photo-1599669454699-248893623440?w=600"],
    sustainabilityScore: 4, rating: 4.3, reviews: 267, stock: 45,
    ratingsBreakdown: { 5:155, 4:78, 3:24, 2:7, 1:3 },
    colors: ["Black/RGB","White/RGB","All Black"], warranty: "2 Years", brand: "GameZone",
    viewCount: 389, popularInCategory: true, priceDropAlert: true, restockAlert: false
  }
];

// ── Personalisation engine ──────────────────────
function getRecommendations(browsingHistory = []) {
  const viewed = browsingHistory.map(h => PRODUCTS.find(p => p.id === h)).filter(Boolean);
  const viewedCats = [...new Set(viewed.map(p => p.category))];
  if (viewedCats.length === 0) return PRODUCTS.sort((a,b) => b.rating - a.rating).slice(0,4);
  return PRODUCTS
    .filter(p => viewedCats.includes(p.category) && !browsingHistory.includes(p.id))
    .sort((a,b) => (b.rating * b.reviews) - (a.rating * a.reviews))
    .slice(0,4);
}

function getBecauseYouBought(purchasedId) {
  const p = PRODUCTS.find(pr => pr.id === purchasedId);
  if (!p) return [];
  const companions = p.companions || [];
  return companions.map(id => PRODUCTS.find(pr => pr.id === id)).filter(Boolean).slice(0,3);
}

function getPopularInCategory(category) {
  return PRODUCTS.filter(p => p.category === category && p.popularInCategory)
    .sort((a,b) => b.reviews - a.reviews).slice(0,4);
}

// ── NLP Search engine ────────────────────────────
function nlpSearch(query) {
  if (!query || !query.trim()) return [...PRODUCTS];
  const q = query.toLowerCase().trim();

  // Price extraction: "under 2000", "below 3000", "less than 1500"
  const priceMatch = q.match(/(?:under|below|less than|within|upto|up to)\s*₹?\s*(\d+)/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1]) : null;

  // Persona detection
  const personas = {
    'college student': ['college student','student','hostel','budget','affordable'],
    'gifts for gamers': ['gamer','gaming','gifts for gamers','game'],
    'gifts for him': ['gifts for him','dad','brother','boyfriend','men','him'],
    'gifts for her': ['gifts for her','sister','girlfriend','women','her','mom'],
    'gifts for music lovers': ['music','audio','sound','musician','headphones'],
    'outdoor': ['outdoor','travel','trekking','camping','adventure','waterproof'],
    'home': ['home','house','kitchen','living room','bedroom','family'],
    'fitness': ['fitness','gym','workout','exercise','health','sports'],
    'eco': ['eco','sustainable','green','environment','organic','nature']
  };

  // Collect matched tags from query
  const queryWords = q.split(/\s+/);
  let scored = PRODUCTS.map(p => {
    let score = 0;
    const allText = [p.name, p.description, p.shortDesc, p.brand, ...(p.tags || [])].join(' ').toLowerCase();

    // Direct text match
    if (allText.includes(q)) score += 10;
    queryWords.forEach(w => { if (w.length > 2 && allText.includes(w)) score += 2; });

    // Tag match
    (p.tags || []).forEach(t => { if (q.includes(t) || t.includes(q)) score += 5; });

    // Persona match
    Object.entries(personas).forEach(([persona, triggers]) => {
      if (triggers.some(t => q.includes(t)) && (p.tags || []).includes(persona)) score += 8;
    });

    // Category keyword
    if (q.includes(p.category.toLowerCase())) score += 6;

    // Price filter
    if (maxPrice && p.price > maxPrice) score = 0;

    return { product: p, score };
  });

  return scored.filter(s => s.score > 0).sort((a,b) => b.score - a.score).map(s => s.product);
}
