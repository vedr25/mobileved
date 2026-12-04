/* ==========================================================================
   SMARTZONE — FULL E-COMMERCE APPLICATION LOGIC (VANILLA JS)
   ========================================================================== */

const WHATSAPP_NUMBER = "919876543210";

const BRANDS = [
  "Apple", "Samsung", "Vivo", "Oppo", "Redmi",
  "Realme", "OnePlus", "Motorola", "iQOO", "Nothing", "Google Pixel"
];

const CATEGORIES = [
  { name: "New Mobiles", icon: "fa-mobile-screen-button" },
  { name: "Second Hand Mobiles", icon: "fa-hand-holding-dollar" },
  { name: "Refurbished Mobiles", icon: "fa-rotate" },
  { name: "Tablets", icon: "fa-tablet-screen-button" },
  { name: "Smart Watches", icon: "fa-clock" },
  { name: "Earbuds", icon: "fa-headphones-simple" },
  { name: "Headphones", icon: "fa-headphones" },
  { name: "Chargers", icon: "fa-plug-circle-bolt" },
  { name: "Cables", icon: "fa-usb" },
  { name: "Covers", icon: "fa-shield" },
  { name: "Tempered Glass", icon: "fa-layer-group" },
  { name: "Power Banks", icon: "fa-battery-three-quarters" }
];

/* ==================== INITIAL SEED CATALOG ==================== */
const DEFAULT_PRODUCTS = [
  {
    id: "prod-101",
    name: "iPhone 16 Pro Max (256GB)",
    brand: "Apple",
    category: "New Mobiles",
    originalPrice: 144900,
    discountedPrice: 136900,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=700&q=80",
    ramStorage: "8GB RAM | 256GB NVMe",
    processor: "Apple A18 Pro (3nm)",
    camera: "48MP Fusion + 48MP Ultra Wide + 12MP 5x Tetraprism",
    battery: "4685 mAh • MagSafe & 40W Fast Charge",
    colors: ["Desert Titanium", "Black Titanium", "Natural Titanium"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Official Apple Warranty",
    featured: true,
    latest: true,
    bestseller: true,
    description: "Aerospace-grade Grade 5 titanium design with 6.9-inch Super Retina XDR ProMotion display, Camera Control button, and studio-quality 4K120 Dolby Vision video."
  },
  {
    id: "prod-102",
    name: "Samsung Galaxy S24 Ultra 5G",
    brand: "Samsung",
    category: "New Mobiles",
    originalPrice: 129999,
    discountedPrice: 114999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=700&q=80",
    ramStorage: "12GB RAM | 512GB UFS 4.0",
    processor: "Snapdragon 8 Gen 3 for Galaxy",
    camera: "200MP Quad Telephoto + 50MP 5x Periscope",
    battery: "5000 mAh • 45W Super Fast Charging 2.0",
    colors: ["Titanium Gray", "Titanium Black", "Titanium Amber"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Samsung India Warranty",
    featured: true,
    latest: false,
    bestseller: true,
    description: "Built-in S Pen productivity paired with Corning Gorilla Armor anti-reflective QHD+ AMOLED display and Galaxy AI pro-visual engine."
  },
  {
    id: "prod-103",
    name: "OnePlus 12 5G Flagship",
    brand: "OnePlus",
    category: "New Mobiles",
    originalPrice: 64999,
    discountedPrice: 57999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80",
    ramStorage: "16GB LPDDR5X | 512GB",
    processor: "Qualcomm Snapdragon 8 Gen 3",
    camera: "50MP Sony LYT-808 Hasselblad + 64MP 3x Periscope",
    battery: "5400 mAh • 100W SUPERVOOC + 50W AIRVOOC",
    colors: ["Flowy Emerald", "Silky Black"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year OnePlus Warranty",
    featured: true,
    latest: true,
    bestseller: false,
    description: "4th-Gen Hasselblad Camera for Mobile with 2K 120Hz ProXDR LTPO display and Cryo-Velocity dual vapor chamber cooling."
  },
  {
    id: "prod-104",
    name: "Google Pixel 9 Pro XL",
    brand: "Google Pixel",
    category: "New Mobiles",
    originalPrice: 124999,
    discountedPrice: 112999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=80",
    ramStorage: "16GB RAM | 256GB",
    processor: "Google Tensor G4 + Titan M2",
    camera: "50MP Octa PD + 48MP 5x Super Res Zoom (30x)",
    battery: "5060 mAh • 37W PPS Fast Charge",
    colors: ["Obsidian", "Hazel", "Porcelain"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Google Warranty",
    featured: false,
    latest: true,
    bestseller: false,
    description: "Gemini AI built-in with Super Actua LTPO OLED display and 7 years of OS, security, and Pixel Drop updates."
  },
  {
    id: "prod-105",
    name: "Nothing Phone (2a) Plus",
    brand: "Nothing",
    category: "New Mobiles",
    originalPrice: 29999,
    discountedPrice: 25999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
    ramStorage: "12GB RAM | 256GB",
    processor: "MediaTek Dimensity 7350 Pro 5G",
    camera: "50MP Dual Rear + 50MP Front 4K Camera",
    battery: "5000 mAh • 50W Fast Charging",
    colors: ["Metallic Grey", "Black"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Nothing Warranty",
    featured: true,
    latest: true,
    bestseller: true,
    description: "Signature transparent industrial design with customizable Glyph Interface LEDs and bloat-free Nothing OS."
  },
  {
    id: "prod-106",
    name: "Vivo X100 Pro ZEISS Edition",
    brand: "Vivo",
    category: "New Mobiles",
    originalPrice: 89999,
    discountedPrice: 79999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=700&q=80",
    ramStorage: "16GB RAM | 512GB",
    processor: "Dimensity 9300 + Vivo V3 Imaging Chip",
    camera: "50MP 1-inch Sony IMX989 ZEISS APO Telephoto",
    battery: "5400 mAh • 100W Dual-Cell FlashCharge",
    colors: ["Asteroid Black"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Vivo Warranty",
    featured: false,
    latest: false,
    bestseller: true,
    description: "Co-engineered with ZEISS optics featuring T* anti-reflective coating and 1-inch main sensor for unmatched low-light portraits."
  },
  {
    id: "prod-107",
    name: "iQOO 12 5G Legend Edition",
    brand: "iQOO",
    category: "New Mobiles",
    originalPrice: 59999,
    discountedPrice: 51999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=700&q=80",
    ramStorage: "16GB RAM | 512GB",
    processor: "Snapdragon 8 Gen 3 + Q1 Supercomputing Chip",
    camera: "50MP Astrography + 64MP 3x Periscope",
    battery: "5000 mAh • 120W FlashCharge",
    colors: ["Legend White", "Alpha Black"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year iQOO Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "144Hz LTPO AMOLED e-sports flagship with dedicated Q1 frame interpolation chip and 120W full charge in 24 minutes."
  },
  {
    id: "prod-108",
    name: "Motorola Edge 50 Ultra 5G",
    brand: "Motorola",
    category: "New Mobiles",
    originalPrice: 59999,
    discountedPrice: 49999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=700&q=80",
    ramStorage: "12GB RAM | 512GB",
    processor: "Snapdragon 8s Gen 3",
    camera: "50MP OIS + 64MP 3x Telephoto + 50MP Macro",
    battery: "4500 mAh • 125W TurboPower + 50W Wireless",
    colors: ["Nordic Wood", "Peach Fuzz"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Motorola Warranty",
    featured: false,
    latest: true,
    bestseller: false,
    description: "Pantone-validated 144Hz pOLED curved display with genuine Nordic Wood finish and 125W charger included in box."
  },
  {
    id: "prod-109",
    name: "Oppo Reno 12 Pro 5G",
    brand: "Oppo",
    category: "New Mobiles",
    originalPrice: 36999,
    discountedPrice: 32999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=700&q=80",
    ramStorage: "12GB RAM | 256GB",
    processor: "MediaTek Dimensity 7300-Energy",
    camera: "50MP Sony LYT-600 + 50MP 2x Telephoto Portrait",
    battery: "5000 mAh • 80W SUPERVOOC",
    colors: ["Space Brown", "Sunset Gold"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Oppo Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Quad-curved infinite view screen with AI Eraser 2.0 and All-Round Armour impact protection."
  },
  {
    id: "prod-110",
    name: "Redmi Note 13 Pro+ 5G",
    brand: "Redmi",
    category: "New Mobiles",
    originalPrice: 31999,
    discountedPrice: 26999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=700&q=80",
    ramStorage: "12GB RAM | 256GB",
    processor: "Dimensity 7200-Ultra 4nm",
    camera: "200MP Samsung ISOCELL HP3 OIS",
    battery: "5000 mAh • 120W HyperCharge",
    colors: ["Fusion Black", "Fusion White"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Xiaomi Warranty",
    featured: false,
    latest: false,
    bestseller: true,
    description: "IP68 dust & water-resistant curved 1.5K CrystalRes AMOLED with 200MP ultra-high resolution camera."
  },
  {
    id: "prod-111",
    name: "Realme GT 6T 5G",
    brand: "Realme",
    category: "New Mobiles",
    originalPrice: 33999,
    discountedPrice: 28999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=700&q=80",
    ramStorage: "8GB RAM | 256GB",
    processor: "Snapdragon 7+ Gen 3",
    camera: "50MP Sony LYT-600 OIS",
    battery: "5500 mAh • 120W SUPERVOOC",
    colors: ["Fluid Silver", "Razor Green"],
    condition: "Brand New Sealed",
    warranty: "100% Battery Health • 1 Year Realme Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "6000-nit hyper display with 10,014mm² dual vapor chamber cooling and 120W gallium nitride charger."
  },
  /* CERTIFIED REFURBISHED & SECOND HAND */
  {
    id: "prod-201",
    name: "iPhone 15 Pro (Certified Refurbished)",
    brand: "Apple",
    category: "Refurbished Mobiles",
    originalPrice: 119900,
    discountedPrice: 82999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=700&q=80",
    ramStorage: "8GB RAM | 256GB",
    processor: "Apple A17 Pro",
    camera: "48MP ProRAW + 3x Optical Telephoto",
    battery: "96% Verified Battery Health",
    colors: ["Natural Titanium", "Blue Titanium"],
    condition: "Grade A+ Superb (Zero Scratches)",
    warranty: "96% Battery Health • 12 Months SmartZone Gold Warranty",
    featured: true,
    latest: false,
    bestseller: true,
    description: "32-point certified refurbished iPhone 15 Pro in pristine Grade A+ cosmetic condition with original USB-C braided cable and box."
  },
  {
    id: "prod-202",
    name: "Samsung Galaxy S23 Ultra (Second Hand)",
    brand: "Samsung",
    category: "Second Hand Mobiles",
    originalPrice: 109999,
    discountedPrice: 61999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&w=700&q=80",
    ramStorage: "12GB RAM | 256GB",
    processor: "Snapdragon 8 Gen 2 for Galaxy",
    camera: "200MP Nightography + 10x Optical Zoom",
    battery: "89% Verified Battery Health",
    colors: ["Phantom Black", "Green"],
    condition: "Grade A Mint (Single Owner)",
    warranty: "89% Battery Health • 6 Months SmartZone Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Single-owner verified second-hand S23 Ultra with original GST invoice, S-Pen, and 100% un-opened factory seal hardware."
  },
  {
    id: "prod-203",
    name: "iPhone 14 Pro Max (Certified Refurbished)",
    brand: "Apple",
    category: "Refurbished Mobiles",
    originalPrice: 109900,
    discountedPrice: 69999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&w=700&q=80",
    ramStorage: "6GB RAM | 256GB",
    processor: "Apple A16 Bionic",
    camera: "48MP Main Pro Camera + Dynamic Island",
    battery: "92% Verified Battery Health",
    colors: ["Deep Purple", "Space Black"],
    condition: "Grade A+ Superb",
    warranty: "92% Battery Health • 12 Months SmartZone Gold Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Passed 32-point diagnostic certification with 92% original battery capacity and brand-new tempered glass pre-installed."
  },
  /* TABLETS, WEARABLES & ACCESSORIES */
  {
    id: "prod-301",
    name: "Apple iPad Pro M4 11-inch Wi-Fi",
    brand: "Apple",
    category: "Tablets",
    originalPrice: 99900,
    discountedPrice: 92900,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
    ramStorage: "8GB RAM | 256GB",
    processor: "Apple M4 Chip (Tandem OLED)",
    camera: "12MP Wide + LiDAR Scanner",
    battery: "10-Hour All-Day Battery",
    colors: ["Space Black", "Silver"],
    condition: "Brand New Sealed",
    warranty: "100% Health • 1 Year Apple Warranty",
    featured: false,
    latest: true,
    bestseller: false,
    description: "Ultra-thin 5.3mm design with Tandem OLED Ultra Retina XDR display."
  },
  {
    id: "prod-302",
    name: "Samsung Galaxy Watch Ultra LTE",
    brand: "Samsung",
    category: "Smart Watches",
    originalPrice: 59999,
    discountedPrice: 52999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=80",
    ramStorage: "2GB RAM | 32GB Storage",
    processor: "Exynos W1000 (3nm Penta-Core)",
    camera: "BioActive Health & Dual-Freq GPS",
    battery: "590 mAh • Up to 100 Hours",
    colors: ["Titanium Gray", "Titanium White"],
    condition: "Brand New Sealed",
    warranty: "1 Year Samsung Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Cushion-grade Titanium Grade 4 frame with 10ATM water resistance and Galaxy AI energy score."
  },
  {
    id: "prod-303",
    name: "Nothing Ear (a) Active Noise Cancelling",
    brand: "Nothing",
    category: "Earbuds",
    originalPrice: 7999,
    discountedPrice: 5999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80",
    ramStorage: "11mm Dynamic Driver | LDAC",
    processor: "45dB Smart Adaptive ANC",
    camera: "Dual Connection + ChatGPT Integration",
    battery: "42.5 Hours Total Playback",
    colors: ["Black", "Yellow", "White"],
    condition: "Brand New Sealed",
    warranty: "1 Year Nothing Warranty",
    featured: false,
    latest: false,
    bestseller: true,
    description: "Hi-Res Audio certified wireless earbuds with 45dB hybrid noise cancellation."
  },
  {
    id: "prod-304",
    name: "Apple AirPods Max Wireless Over-Ear",
    brand: "Apple",
    category: "Headphones",
    originalPrice: 59900,
    discountedPrice: 53900,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=700&q=80",
    ramStorage: "Apple H1 Dual Headphone Chips",
    processor: "Computational Audio + Spatial Audio",
    camera: "9 Microphones for Pro ANC",
    battery: "20 Hours ANC & Spatial Audio",
    colors: ["Midnight", "Starlight"],
    condition: "Brand New Sealed",
    warranty: "1 Year Apple Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "High-fidelity acoustic drivers with knit-mesh canopy and anodized aluminum cups."
  },
  {
    id: "prod-305",
    name: "OnePlus 100W SUPERVOOC Dual-Port GaN Charger",
    brand: "OnePlus",
    category: "Chargers",
    originalPrice: 4999,
    discountedPrice: 3499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=80",
    ramStorage: "USB-C PD 65W + USB-A 100W",
    processor: "GaN III Smart Thermal Protection",
    camera: "Universal Laptop & Phone Charging",
    battery: "100W Max Output",
    colors: ["White"],
    condition: "Brand New Sealed",
    warranty: "6 Months Official Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Compact Gallium Nitride fast adapter supporting SUPERVOOC, PPS, and USB-PD."
  },
  {
    id: "prod-306",
    name: "Apple 240W Braided USB-C Charge Cable (2m)",
    brand: "Apple",
    category: "Cables",
    originalPrice: 2900,
    discountedPrice: 2299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
    ramStorage: "2 Meter Woven Nylon",
    processor: "E-Marker 240W Power Delivery Chip",
    camera: "USB 2 Data Sync",
    battery: "Up to 240W Fast Charging",
    colors: ["White"],
    condition: "Brand New Sealed",
    warranty: "1 Year Apple Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Tangle-free woven design engineered for iPhone 15/16 series, iPad Pro, and MacBook."
  },
  {
    id: "prod-307",
    name: "Aramid Carbon Fiber MagSafe Kevlar Case",
    brand: "Apple",
    category: "Covers",
    originalPrice: 3499,
    discountedPrice: 1999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=700&q=80",
    ramStorage: "0.85mm Ultra-Slim Aerospace Aramid",
    processor: "N52H Strong Magnetic Ring",
    camera: "Raised CNC Aluminum Lens Bezel",
    battery: "Zero Wireless Charging Loss",
    colors: ["600D Forged Carbon Black"],
    condition: "Brand New",
    warranty: "6 Months Replacement",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Featherweight 18-gram genuine 600D aramid fiber armor with precision MagSafe array."
  },
  {
    id: "prod-308",
    name: "SmartZone Sapphire Anti-Reflective Tempered Glass",
    brand: "Samsung",
    category: "Tempered Glass",
    originalPrice: 1499,
    discountedPrice: 799,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=700&q=80",
    ramStorage: "9H+ Mohs Hardness | 0.25mm",
    processor: "Ultrasonic Fingerprint Compatible",
    camera: "Dust-Free Auto Alignment Tray",
    battery: "Oleophobic Anti-Smudge Coating",
    colors: ["Crystal Clear"],
    condition: "Brand New",
    warranty: "Easy Bubble-Free Kit",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Edge-to-edge aluminosilicate glass engineered for instant ultrasonic fingerprint unlock."
  },
  {
    id: "prod-309",
    name: "Samsung 20,000mAh 45W Super Fast Power Bank",
    brand: "Samsung",
    category: "Power Banks",
    originalPrice: 4999,
    discountedPrice: 3799,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80",
    ramStorage: "20,000 mAh High-Density Li-Ion",
    processor: "Triple USB-C Ports (45W PD 3.0)",
    camera: "Simultaneous 3-Device Charge",
    battery: "45W Bi-Directional Fast Charge",
    colors: ["Beige Titanium"],
    condition: "Brand New Sealed",
    warranty: "1 Year Samsung Warranty",
    featured: false,
    latest: false,
    bestseller: false,
    description: "Airline-safe 20,000mAh portable power station capable of charging smartphones, tablets, and ultrabooks."
  }
];

/* ==================== APPLICATION STATE ==================== */
let products = JSON.parse(localStorage.getItem("smartzone_products")) || [...DEFAULT_PRODUCTS];
let cart = JSON.parse(localStorage.getItem("smartzone_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("smartzone_wishlist")) || [];
let compareList = JSON.parse(localStorage.getItem("smartzone_compare")) || [];
let orders = JSON.parse(localStorage.getItem("smartzone_orders")) || [
  {
    id: "SZ-8492",
    customer: "Vikramaditya Rao (+91 98250 11223)",
    items: "iPhone 16 Pro Max (256GB) x1",
    total: 136900,
    status: "Confirmed - Ready for Pickup"
  }
];
let isAdminLoggedIn = sessionStorage.getItem("smartzone_admin") === "true";

// Active Catalog Filters
let filterState = {
  search: "",
  categories: [],
  brands: [],
  maxPrice: 200000,
  sort: "featured"
};

/* ==================== PERSISTENCE HELPERS ==================== */
function saveState() {
  localStorage.setItem("smartzone_products", JSON.stringify(products));
  localStorage.setItem("smartzone_cart", JSON.stringify(cart));
  localStorage.setItem("smartzone_wishlist", JSON.stringify(wishlist));
  localStorage.setItem("smartzone_compare", JSON.stringify(compareList));
  localStorage.setItem("smartzone_orders", JSON.stringify(orders));
  updateHeaderBadges();
}

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

function calcDiscountPercent(orig, disc) {
  if (!orig || orig <= disc) return 0;
  return Math.round(((orig - disc) / orig) * 100);
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-crown gold-text"></i> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", () => {
  populateStaticMenus();
  renderHomeSections();
  renderFilterSidebar();
  updateHeaderBadges();
  bindGlobalEvents();
  checkAdminSession();
});

function populateStaticMenus() {
  // Dropdown Categories
  const dropdown = document.getElementById("categoryDropdown");
  dropdown.innerHTML = CATEGORIES.map(c =>
    `<a href="#" data-nav="catalog" data-cat="${c.name}"><i class="fa-solid ${c.icon} gold-text"></i> ${c.name}</a>`
  ).join("");

  // Home Category Cards
  const catGrid = document.getElementById("homeCategoryGrid");
  catGrid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card" data-nav="catalog" data-cat="${c.name}">
      <i class="fa-solid ${c.icon}"></i>
      <h4>${c.name}</h4>
    </div>
  `).join("");

  // Home Brand Pills
  const brandStrip = document.getElementById("homeBrandStrip");
  brandStrip.innerHTML = BRANDS.map(b =>
    `<button class="brand-pill-btn" data-filter-brand="${b}">${b}</button>`
  ).join("");

  // Admin Form Selects
  document.getElementById("prodBrand").innerHTML = BRANDS.map(b => `<option value="${b}">${b}</option>`).join("");
  document.getElementById("prodCategory").innerHTML = CATEGORIES.map(c => `<option value="${c.name}">${c.name}</option>`).join("");
}

/* ==================== SPA NAVIGATION ROUTER ==================== */
function switchView(viewId) {
  document.querySelectorAll(".page-view").forEach(v => v.classList.add("hidden"));
  const target = document.getElementById(`view-${viewId}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  const activeNav = document.querySelector(`.nav-link[data-nav="${viewId}"]`);
  if (activeNav) activeNav.classList.add("active");

  document.getElementById("primaryNav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewId === "catalog") applyCatalogFilters();
  if (viewId === "preowned") renderPreownedHub("ALL");
  if (viewId === "admin") renderAdminTables();
}

/* ==================== PRODUCT CARD GENERATOR ==================== */
function createProductCardHTML(p) {
  const discPct = calcDiscountPercent(p.originalPrice, p.discountedPrice);
  const isWished = wishlist.includes(p.id);
  const isCompared = compareList.includes(p.id);
  const isPreowned = p.category === "Second Hand Mobiles" || p.category === "Refurbished Mobiles";

  return `
    <article class="product-card">
      <div class="card-badges">
        ${discPct > 0 ? `<span class="discount-badge">${discPct}% OFF</span>` : ""}
        ${isPreowned ? `<span class="condition-badge">${p.condition}</span>` : ""}
      </div>
      <div class="card-quick-actions">
        <button class="icon-circle-btn ${isWished ? "active" : ""}" onclick="toggleWishlist('${p.id}')" title="Add to Wishlist">
          <i class="fa-${isWished ? "solid" : "regular"} fa-heart"></i>
        </button>
        <button class="icon-circle-btn ${isCompared ? "active" : ""}" onclick="toggleCompare('${p.id}')" title="Compare Specs">
          <i class="fa-solid fa-code-compare"></i>
        </button>
      </div>
      <div class="product-img-wrap" onclick="openProductDetail('${p.id}')">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <div class="product-meta-top">
          <span class="brand-label">${p.brand}</span>
          <span class="rating-pill"><i class="fa-solid fa-star"></i> ${p.rating}</span>
        </div>
        <h4 class="product-title" onclick="openProductDetail('${p.id}')">${p.name}</h4>
        ${isPreowned ? `<div class="preowned-meta-strip"><i class="fa-solid fa-battery-three-quarters"></i> ${p.warranty}</div>` : ""}
        <div class="price-row">
          <span class="current-price">${formatINR(p.discountedPrice)}</span>
          ${p.originalPrice > p.discountedPrice ? `<span class="original-price">${formatINR(p.originalPrice)}</span>` : ""}
        </div>
        <div class="card-btn-row">
          <button class="btn btn-gold" onclick="addToCart('${p.id}')">
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello SmartZone, I want to enquire about ${p.name} (${formatINR(p.discountedPrice)}).`)}" target="_blank" class="btn btn-outline-gold" title="WhatsApp Enquiry">
            <i class="fa-brands fa-whatsapp"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderHomeSections() {
  const featured = products.filter(p => p.featured).slice(0, 4);
  const latest = products.filter(p => p.latest).slice(0, 4);
  const best = products.filter(p => p.bestseller).slice(0, 4);

  document.getElementById("featuredProductsGrid").innerHTML = featured.map(createProductCardHTML).join("");
  document.getElementById("latestLaunchesGrid").innerHTML = latest.map(createProductCardHTML).join("");
  document.getElementById("bestSellersGrid").innerHTML = best.map(createProductCardHTML).join("");
}

/* ==================== CATALOG FILTERING & SORTING ==================== */
function renderFilterSidebar() {
  const catContainer = document.getElementById("filterCategories");
  catContainer.innerHTML = CATEGORIES.map(c => `
    <label class="filter-checkbox">
      <input type="checkbox" value="${c.name}" class="cat-filter-cb" ${filterState.categories.includes(c.name) ? "checked" : ""} />
      <span>${c.name}</span>
    </label>
  `).join("");

  const brandContainer = document.getElementById("filterBrands");
  brandContainer.innerHTML = BRANDS.map(b => `
    <label class="filter-checkbox">
      <input type="checkbox" value="${b}" class="brand-filter-cb" ${filterState.brands.includes(b) ? "checked" : ""} />
      <span>${b}</span>
    </label>
  `).join("");
}

function applyCatalogFilters() {
  let filtered = products.filter(p => {
    const matchesSearch =
      !filterState.search ||
      p.name.toLowerCase().includes(filterState.search) ||
      p.brand.toLowerCase().includes(filterState.search) ||
      p.category.toLowerCase().includes(filterState.search);

    const matchesCat =
      filterState.categories.length === 0 || filterState.categories.includes(p.category);

    const matchesBrand =
      filterState.brands.length === 0 || filterState.brands.includes(p.brand);

    const matchesPrice = p.discountedPrice <= filterState.maxPrice;

    return matchesSearch && matchesCat && matchesBrand && matchesPrice;
  });

  // Sorting
  if (filterState.sort === "price-asc") {
    filtered.sort((a, b) => a.discountedPrice - b.discountedPrice);
  } else if (filterState.sort === "price-desc") {
    filtered.sort((a, b) => b.discountedPrice - a.discountedPrice);
  } else if (filterState.sort === "discount") {
    filtered.sort((a, b) => calcDiscountPercent(b.originalPrice, b.discountedPrice) - calcDiscountPercent(a.originalPrice, a.discountedPrice));
  } else if (filterState.sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  document.getElementById("resultsCountText").textContent = `${filtered.length} product(s) found`;
  const grid = document.getElementById("catalogProductsGrid");
  grid.innerHTML = filtered.length
    ? filtered.map(createProductCardHTML).join("")
    : `<div class="form-panel full-span"><h4>No matching devices found</h4><p class="muted-text mt-10">Try clearing your brand or price filters to view more inventory.</p></div>`;
}

/* ==================== SECOND HAND & REFURBISHED HUB ==================== */
function renderPreownedHub(subFilter) {
  let list = products.filter(p =>
    p.category === "Second Hand Mobiles" || p.category === "Refurbished Mobiles"
  );
  if (subFilter !== "ALL") {
    list = list.filter(p => p.category === subFilter);
  }
  document.getElementById("preownedProductsGrid").innerHTML = list.map(createProductCardHTML).join("");
}

/* ==================== PRODUCT DETAIL PAGE ==================== */
function openProductDetail(productId) {
  const p = products.find(item => item.id === productId);
  if (!p) return;

  const discPct = calcDiscountPercent(p.originalPrice, p.discountedPrice);
  const colors = p.colors && p.colors.length ? p.colors : ["Obsidian Black"];

  const html = `
    <div class="pdp-grid">
      <div class="pdp-image-box">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div>
        <span class="eyebrow">${p.brand} • ${p.category}</span>
        <h2>${p.name}</h2>
        <div class="rating-pill mt-10"><i class="fa-solid fa-star"></i> ${p.rating} / 5.0 Verified Store Rating</div>

        <div class="price-row mt-20">
          <span class="current-price" style="font-size:1.85rem;">${formatINR(p.discountedPrice)}</span>
          ${p.originalPrice > p.discountedPrice ? `<span class="original-price">${formatINR(p.originalPrice)}</span>` : ""}
          ${discPct > 0 ? `<span class="discount-badge">Save ${discPct}%</span>` : ""}
        </div>

        <div class="preowned-meta-strip">
          <strong>Condition & Warranty:</strong> ${p.condition || "Brand New"} • ${p.warranty || "1 Year Brand Warranty"}
        </div>

        <p class="muted-text mt-10">${p.description || "Genuine flagship product backed by SmartZone authenticity guarantee."}</p>

        <div class="mt-20">
          <strong style="font-size:0.86rem;">Select Finish / Color:</strong>
          <div class="color-swatches" id="pdpColorSwatches">
            ${colors.map((c, idx) => `<button type="button" class="swatch-btn ${idx === 0 ? "active" : ""}" onclick="selectSwatch(this)">${c}</button>`).join("")}
          </div>
        </div>

        <table class="specs-table">
          <tr><td>RAM & Storage</td><td>${p.ramStorage || "Standard Configuration"}</td></tr>
          <tr><td>Processor</td><td>${p.processor || "Flagship Chipset"}</td></tr>
          <tr><td>Camera System</td><td>${p.camera || "Pro Grade Optics"}</td></tr>
          <tr><td>Battery & Charging</td><td>${p.battery || "All-Day Fast Charge"}</td></tr>
        </table>

        <div class="hero-cta-group mt-20">
          <button class="btn btn-gold" onclick="addToCart('${p.id}')"><i class="fa-solid fa-bag-shopping"></i> Add to Shopping Bag</button>
          <button class="btn btn-outline-gold" onclick="toggleWishlist('${p.id}')"><i class="fa-regular fa-heart"></i> Wishlist</button>
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi SmartZone, I want to buy ${p.name} (${formatINR(p.discountedPrice)}). Please share availability.`)}" target="_blank" class="btn btn-whatsapp">
            <i class="fa-brands fa-whatsapp"></i> Buy on WhatsApp
          </a>
        </div>
      </div>
    </div>
  `;

  document.getElementById("productDetailContainer").innerHTML = html;
  switchView("product-detail");
}

function selectSwatch(btn) {
  document.querySelectorAll("#pdpColorSwatches .swatch-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

/* ==================== CART, WISHLIST & COMPARE ==================== */
function updateHeaderBadges() {
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("compareCount").textContent = compareList.length;
}

function addToCart(productId) {
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveState();
  renderCartDrawer();
  showToast("Added to your shopping bag.");
}

function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== productId);
  }
  saveState();
  renderCartDrawer();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveState();
  renderCartDrawer();
  showToast("Item removed from bag.");
}

function renderCartDrawer() {
  const container = document.getElementById("cartItemsContainer");
  if (cart.length === 0) {
    container.innerHTML = `<p class="muted-text">Your shopping bag is currently empty.</p>`;
    document.getElementById("cartSubtotal").textContent = "₹0";
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map(item => {
    const p = products.find(prod => prod.id === item.id);
    if (!p) return "";
    subtotal += p.discountedPrice * item.qty;
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div style="flex:1;">
          <strong style="font-size:0.9rem;">${p.name}</strong>
          <div class="gold-text" style="font-size:0.86rem;">${formatINR(p.discountedPrice)}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateCartQty('${p.id}', -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty('${p.id}', 1)">+</button>
            <button class="btn-link" style="margin-left:10px;color:#fca5a5;" onclick="removeFromCart('${p.id}')">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cartSubtotal").textContent = formatINR(subtotal);
}

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(productId);
    showToast("Saved to your wishlist.");
  }
  saveState();
  renderHomeSections();
  if (!document.getElementById("view-catalog").classList.contains("hidden")) applyCatalogFilters();
  renderWishlistDrawer();
}

function renderWishlistDrawer() {
  const container = document.getElementById("wishlistItemsContainer");
  if (wishlist.length === 0) {
    container.innerHTML = `<p class="muted-text">No saved devices in your wishlist yet.</p>`;
    return;
  }
  container.innerHTML = wishlist.map(id => {
    const p = products.find(prod => prod.id === id);
    if (!p) return "";
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div style="flex:1;">
          <strong style="font-size:0.9rem;">${p.name}</strong>
          <div class="gold-text">${formatINR(p.discountedPrice)}</div>
          <div class="mt-10" style="display:flex;gap:10px;">
            <button class="btn btn-gold" style="padding:6px 12px;font-size:0.78rem;" onclick="addToCart('${p.id}')">Move to Bag</button>
            <button class="btn-link" onclick="toggleWishlist('${p.id}')">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function toggleCompare(productId) {
  if (compareList.includes(productId)) {
    compareList = compareList.filter(id => id !== productId);
    showToast("Removed from comparison.");
  } else {
    if (compareList.length >= 3) {
      showToast("You can compare up to 3 devices at a time.");
      return;
    }
    compareList.push(productId);
    showToast("Added to device comparison.");
  }
  saveState();
  renderHomeSections();
  if (!document.getElementById("view-catalog").classList.contains("hidden")) applyCatalogFilters();
}

function openCompareModal() {
  const container = document.getElementById("compareTableContainer");
  if (compareList.length === 0) {
    container.innerHTML = `<p class="muted-text">Click the compare icon (<i class="fa-solid fa-code-compare"></i>) on up to 3 product cards to compare specifications side-by-side.</p>`;
  } else {
    const items = compareList.map(id => products.find(p => p.id === id)).filter(Boolean);
    container.innerHTML = `
      <div class="table-responsive">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Specification</th>
              ${items.map(p => `<th>${p.name} <br><button class="btn-link" onclick="toggleCompare('${p.id}');openCompareModal();">Remove</button></th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr><td>Image</td>${items.map(p => `<td><img src="${p.image}" class="admin-thumb" /></td>`).join("")}</tr>
            <tr><td>Brand</td>${items.map(p => `<td>${p.brand}</td>`).join("")}</tr>
            <tr><td>Price</td>${items.map(p => `<td class="gold-text"><strong>${formatINR(p.discountedPrice)}</strong></td>`).join("")}</tr>
            <tr><td>RAM & Storage</td>${items.map(p => `<td>${p.ramStorage || "-"}</td>`).join("")}</tr>
            <tr><td>Processor</td>${items.map(p => `<td>${p.processor || "-"}</td>`).join("")}</tr>
            <tr><td>Camera</td>${items.map(p => `<td>${p.camera || "-"}</td>`).join("")}</tr>
            <tr><td>Battery</td>${items.map(p => `<td>${p.battery || "-"}</td>`).join("")}</tr>
            <tr><td>Action</td>${items.map(p => `<td><button class="btn btn-gold" style="padding:6px 12px;font-size:0.8rem;" onclick="addToCart('${p.id}')">Add to Bag</button></td>`).join("")}</tr>
          </tbody>
        </table>
      </div>
    `;
  }
  document.getElementById("compareModal").classList.remove("hidden");
}

/* ==================== ADMIN DASHBOARD CRUD ==================== */
function checkAdminSession() {
  if (isAdminLoggedIn) {
    document.getElementById("adminLoginBox").classList.add("hidden");
    document.getElementById("adminWorkspace").classList.remove("hidden");
    renderAdminTables();
  } else {
    document.getElementById("adminLoginBox").classList.remove("hidden");
    document.getElementById("adminWorkspace").classList.add("hidden");
  }
}

function renderAdminTables() {
  document.getElementById("adminProdCount").textContent = products.length;
  document.getElementById("adminOrderCount").textContent = orders.length;

  // Products Table
  const tbody = document.getElementById("adminProductsTbody");
  tbody.innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image}" class="admin-thumb" alt="${p.name}" /></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.brand}</td>
      <td>${p.category}</td>
      <td>${formatINR(p.originalPrice)}</td>
      <td>
        <input type="number" value="${p.discountedPrice}" class="form-control" style="width:120px;padding:6px;" onchange="quickUpdatePrice('${p.id}', this.value)" />
      </td>
      <td>
        <button class="btn btn-outline-gold" style="padding:5px 10px;font-size:0.78rem;" onclick="editProduct('${p.id}')">Edit</button>
        <button class="btn btn-danger" style="padding:5px 10px;font-size:0.78rem;" onclick="deleteProduct('${p.id}')">Delete</button>
      </td>
    </tr>
  `).join("");

  // Orders Table
  const orderTbody = document.getElementById("adminOrdersTbody");
  orderTbody.innerHTML = orders.map((o, idx) => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.customer}</td>
      <td>${o.items}</td>
      <td class="gold-text">${formatINR(o.total)}</td>
      <td>${o.status}</td>
      <td>
        <select class="form-control" style="padding:6px;" onchange="updateOrderStatus(${idx}, this.value)">
          <option ${o.status === "Pending WhatsApp Verification" ? "selected" : ""}>Pending WhatsApp Verification</option>
          <option ${o.status === "Confirmed - Ready for Pickup" ? "selected" : ""}>Confirmed - Ready for Pickup</option>
          <option ${o.status === "Dispatched via Insured Courier" ? "selected" : ""}>Dispatched via Insured Courier</option>
          <option ${o.status === "Completed" ? "selected" : ""}>Completed</option>
        </select>
      </td>
    </tr>
  `).join("");
}

function quickUpdatePrice(productId, newPrice) {
  const prod = products.find(p => p.id === productId);
  if (prod && Number(newPrice) > 0) {
    prod.discountedPrice = Number(newPrice);
    saveState();
    renderHomeSections();
    showToast(`Price updated for ${prod.name}`);
  }
}

function editProduct(productId) {
  const p = products.find(item => item.id === productId);
  if (!p) return;

  document.getElementById("editProdId").value = p.id;
  document.getElementById("prodName").value = p.name;
  document.getElementById("prodBrand").value = p.brand;
  document.getElementById("prodCategory").value = p.category;
  document.getElementById("prodOrigPrice").value = p.originalPrice;
  document.getElementById("prodDiscPrice").value = p.discountedPrice;
  document.getElementById("prodRating").value = p.rating;
  document.getElementById("prodImageUrl").value = p.image;
  document.getElementById("prodRamStorage").value = p.ramStorage || "";
  document.getElementById("prodProcessor").value = p.processor || "";
  document.getElementById("prodCamera").value = p.camera || "";
  document.getElementById("prodBattery").value = p.battery || "";
  document.getElementById("prodColors").value = (p.colors || []).join(", ");
  document.getElementById("prodCondition").value = p.condition || "";
  document.getElementById("prodWarranty").value = p.warranty || "";
  document.getElementById("prodDesc").value = p.description || "";

  document.getElementById("adminFormTitle").textContent = `Edit Product: ${p.name}`;
  document.getElementById("cancelEditBtn").classList.remove("hidden");
  switchAdminSubTab("add-product");
}

function deleteProduct(productId) {
  if (!confirm("Remove this product from your storefront catalog?")) return;
  products = products.filter(p => p.id !== productId);
  saveState();
  renderAdminTables();
  renderHomeSections();
  showToast("Product deleted from catalog.");
}

function updateOrderStatus(idx, status) {
  orders[idx].status = status;
  saveState();
  showToast(`Order ${orders[idx].id} status updated.`);
}

function switchAdminSubTab(tabName) {
  document.querySelectorAll("[data-admin-tab]").forEach(b => b.classList.remove("active"));
  document.querySelector(`[data-admin-tab="${tabName}"]`).classList.add("active");
  document.querySelectorAll(".admin-tab-panel").forEach(p => p.classList.add("hidden"));
  document.getElementById(`adminTab-${tabName}`).classList.remove("hidden");
}

/* ==================== GLOBAL EVENT BINDINGS ==================== */
function bindGlobalEvents() {
  // SPA Navigation clicks
  document.body.addEventListener("click", e => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      const targetView = navTrigger.getAttribute("data-nav");
      const cat = navTrigger.getAttribute("data-cat");
      if (cat) {
        filterState.categories = cat === "All" ? [] : [cat];
        filterState.brands = [];
        document.getElementById("catalogHeading").textContent = cat === "All" ? "All Products" : cat;
        renderFilterSidebar();
      }
      switchView(targetView);
    }

    const brandTrigger = e.target.closest("[data-filter-brand]");
    if (brandTrigger) {
      e.preventDefault();
      const brand = brandTrigger.getAttribute("data-filter-brand");
      filterState.brands = [brand];
      filterState.categories = [];
      document.getElementById("catalogHeading").textContent = `${brand} Official Store`;
      renderFilterSidebar();
      switchView("catalog");
    }

    const closeDrawer = e.target.closest("[data-close-drawer]");
    if (closeDrawer) {
      document.getElementById(closeDrawer.getAttribute("data-close-drawer")).classList.add("hidden");
    }

    const closeModal = e.target.closest("[data-close-modal]");
    if (closeModal) {
      document.getElementById(closeModal.getAttribute("data-close-modal")).classList.add("hidden");
    }
  });

  // Mobile Menu Toggle
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("primaryNav").classList.toggle("open");
  });

  // Live Global Search
  const searchInput = document.getElementById("globalSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", e => {
    filterState.search = e.target.value.trim().toLowerCase();
    clearSearchBtn.classList.toggle("hidden", !filterState.search);
    if (filterState.search) {
      document.getElementById("catalogHeading").textContent = `Search Results for "${e.target.value}"`;
      switchView("catalog");
    }
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterState.search = "";
    clearSearchBtn.classList.add("hidden");
    applyCatalogFilters();
  });

  // Catalog Sidebar Filters & Sort
  document.getElementById("filterCategories").addEventListener("change", () => {
    filterState.categories = [...document.querySelectorAll(".cat-filter-cb:checked")].map(cb => cb.value);
    applyCatalogFilters();
  });

  document.getElementById("filterBrands").addEventListener("change", () => {
    filterState.brands = [...document.querySelectorAll(".brand-filter-cb:checked")].map(cb => cb.value);
    applyCatalogFilters();
  });

  document.getElementById("priceRangeSlider").addEventListener("input", e => {
    filterState.maxPrice = Number(e.target.value);
    document.getElementById("priceRangeVal").textContent = formatINR(filterState.maxPrice);
    applyCatalogFilters();
  });

  document.getElementById("sortSelect").addEventListener("change", e => {
    filterState.sort = e.target.value;
    applyCatalogFilters();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    filterState = { search: "", categories: [], brands: [], maxPrice: 200000, sort: "featured" };
    searchInput.value = "";
    document.getElementById("priceRangeSlider").value = 200000;
    document.getElementById("priceRangeVal").textContent = "₹2,00,000";
    document.getElementById("catalogHeading").textContent = "All Products";
    renderFilterSidebar();
    applyCatalogFilters();
  });

  // Preowned Hub Sub-Tabs
  document.getElementById("preownedTabs").addEventListener("click", e => {
    const btn = e.target.closest("[data-preowned-filter]");
    if (!btn) return;
    document.querySelectorAll("#preownedTabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderPreownedHub(btn.getAttribute("data-preowned-filter"));
  });

  // Back from Product Detail
  document.getElementById("backFromDetailBtn").addEventListener("click", () => switchView("catalog"));

  // Drawers & Modals Triggers
  document.getElementById("openCartBtn").addEventListener("click", () => {
    renderCartDrawer();
    document.getElementById("cartDrawer").classList.remove("hidden");
  });

  document.getElementById("openWishlistBtn").addEventListener("click", () => {
    renderWishlistDrawer();
    document.getElementById("wishlistDrawer").classList.remove("hidden");
  });

  document.getElementById("openCompareBtn").addEventListener("click", openCompareModal);

  // WhatsApp Cart Order
  document.getElementById("whatsappCartOrderBtn").addEventListener("click", () => {
    if (cart.length === 0) return showToast("Your bag is empty.");
    const lines = cart.map(item => {
      const p = products.find(prod => prod.id === item.id);
      return `• ${p.name} x${item.qty} = ${formatINR(p.discountedPrice * item.qty)}`;
    });
    const total = document.getElementById("cartSubtotal").textContent;
    const msg = `Hello SmartZone, I would like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${total}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Checkout Modal Flow
  document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return showToast("Add items to your bag first.");
    document.getElementById("cartDrawer").classList.add("hidden");
    const total = document.getElementById("cartSubtotal").textContent;
    document.getElementById("checkoutSummaryBox").innerHTML = `<strong>Items in Bag:</strong> ${cart.reduce((a, b) => a + b.qty, 0)} unit(s) • <strong>Payable Total:</strong> <span class="gold-text">${total}</span>`;
    document.getElementById("checkoutModal").classList.remove("hidden");
  });

  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("chkName").value.trim();
    const phone = document.getElementById("chkPhone").value.trim();
    const address = document.getElementById("chkAddress").value.trim();
    const totalNum = cart.reduce((sum, item) => {
      const p = products.find(prod => prod.id === item.id);
      return sum + (p ? p.discountedPrice * item.qty : 0);
    }, 0);

    const itemSummary = cart.map(item => {
      const p = products.find(prod => prod.id === item.id);
      return `${p.name} x${item.qty}`;
    }).join(", ");

    const orderRef = "SZ-" + Math.floor(1000 + Math.random() * 9000);
    orders.unshift({
      id: orderRef,
      customer: `${name} (${phone})`,
      items: itemSummary,
      total: totalNum,
      status: "Pending WhatsApp Verification"
    });

    cart = [];
    saveState();
    document.getElementById("checkoutModal").classList.add("hidden");
    showToast(`Order Ticket ${orderRef} saved locally!`);

    const waText = `New SmartZone Order Ticket: ${orderRef}\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nItems: ${itemSummary}\nTotal: ${formatINR(totalNum)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, "_blank");
  });

  // Exchange Calculator
  document.getElementById("calcExchangeBtn").addEventListener("click", () => {
    const base = Number(document.getElementById("exTier").value);
    const mult = Number(document.getElementById("exCondition").value);
    const brand = document.getElementById("exBrand").value;
    const finalVal = Math.round(base * mult) + 3000;
    document.getElementById("exchangeEstimateValue").textContent = formatINR(finalVal);
    document.getElementById("exchangeWhatsappLink").href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi SmartZone, my estimated exchange value for my ${brand} phone is ${formatINR(finalVal)}. I want to upgrade.`)}`;
    showToast("Exchange valuation updated!");
  });

  // Repair Booking Form
  document.getElementById("repairBookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const msg = `SmartZone Repair Booking Request:\nName: ${document.getElementById("repName").value}\nPhone: ${document.getElementById("repPhone").value}\nDevice: ${document.getElementById("repModel").value}\nIssue: ${document.getElementById("repIssue").value}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Contact Form
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    e.target.reset();
    showToast("Enquiry received! Our SmartZone team will contact you shortly.");
  });

  // Admin Login / Logout
  document.getElementById("adminLoginForm").addEventListener("submit", e => {
    e.preventDefault();
    const u = document.getElementById("adminUser").value.trim();
    const p = document.getElementById("adminPass").value.trim();
    if (u === "admin" && p === "smartzone2026") {
      isAdminLoggedIn = true;
      sessionStorage.setItem("smartzone_admin", "true");
      checkAdminSession();
      showToast("Welcome back, SmartZone Manager.");
    } else {
      showToast("Invalid credentials. Use admin / smartzone2026");
    }
  });

  document.getElementById("adminLogoutBtn").addEventListener("click", () => {
    isAdminLoggedIn = false;
    sessionStorage.removeItem("smartzone_admin");
    checkAdminSession();
  });

  document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
    if (!confirm("Reset catalog back to original default products?")) return;
    products = [...DEFAULT_PRODUCTS];
    saveState();
    renderAdminTables();
    renderHomeSections();
    showToast("Catalog reset to default inventory.");
  });

  // Admin Sub-Tabs
  document.querySelectorAll("[data-admin-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchAdminSubTab(btn.getAttribute("data-admin-tab")));
  });

  // Image File Upload to Base64 Data URL
  document.getElementById("prodImageFile").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      document.getElementById("prodImageUrl").value = ev.target.result;
      showToast("Image loaded and ready to save.");
    };
    reader.readAsDataURL(file);
  });

  // Admin Add / Edit Product Submit
  document.getElementById("adminProductForm").addEventListener("submit", e => {
    e.preventDefault();
    const editId = document.getElementById("editProdId").value;
    const productObj = {
      id: editId || "prod-" + Date.now(),
      name: document.getElementById("prodName").value.trim(),
      brand: document.getElementById("prodBrand").value,
      category: document.getElementById("prodCategory").value,
      originalPrice: Number(document.getElementById("prodOrigPrice").value),
      discountedPrice: Number(document.getElementById("prodDiscPrice").value),
      rating: Number(document.getElementById("prodRating").value) || 4.8,
      image: document.getElementById("prodImageUrl").value.trim() || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
      ramStorage: document.getElementById("prodRamStorage").value.trim(),
      processor: document.getElementById("prodProcessor").value.trim(),
      camera: document.getElementById("prodCamera").value.trim(),
      battery: document.getElementById("prodBattery").value.trim(),
      colors: document.getElementById("prodColors").value.split(",").map(s => s.trim()).filter(Boolean),
      condition: document.getElementById("prodCondition").value.trim() || "Brand New Sealed",
      warranty: document.getElementById("prodWarranty").value.trim() || "1 Year Official Warranty",
      description: document.getElementById("prodDesc").value.trim(),
      featured: true,
      latest: true,
      bestseller: false
    };

    if (editId) {
      const idx = products.findIndex(p => p.id === editId);
      if (idx !== -1) products[idx] = productObj;
      showToast("Product updated successfully!");
    } else {
      products.unshift(productObj);
      showToast("New product published to storefront!");
    }

    saveState();
    e.target.reset();
    document.getElementById("editProdId").value = "";
    document.getElementById("adminFormTitle").textContent = "Add New Product to Storefront";
    document.getElementById("cancelEditBtn").classList.add("hidden");
    renderAdminTables();
    renderHomeSections();
    switchAdminSubTab("products");
  });

  document.getElementById("cancelEditBtn").addEventListener("click", () => {
    document.getElementById("adminProductForm").reset();
    document.getElementById("editProdId").value = "";
    document.getElementById("adminFormTitle").textContent = "Add New Product to Storefront";
    document.getElementById("cancelEditBtn").classList.add("hidden");
  });
}