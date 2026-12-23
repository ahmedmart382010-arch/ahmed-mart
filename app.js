/* ============================================================
   Ahmed Mart — storefront logic
   ------------------------------------------------------------
   AHMED: WhatsApp number aur email neeche CONFIG mein lag chuke hain.
   Number badalna ho to sirf yahin badlein — mulk ke code ke saath,
   baghair + aur spaces ke, maslan: "923001234567"
   ============================================================ */
const CONFIG = {
  whatsappNumber: "923125079552",        // Ahmed ka WhatsApp order number (0312 5079552)
  whatsappDisplay: "0312 5079552",       // footer mein dikhane ke liye
  email: "ahmedmart382010@gmail.com",    // Ahmed ki email
  whatsappGroupLink: "",                 // optional: group link ho to yahan daalein, warna top strip seedha WhatsApp chat kholegi
  storeName: "Ahmed Mart",
  currency: "Rs",
  visitorBase: 5000
};

const DEFAULT_CATEGORIES = ["Electronics", "Beauty & Care", "Home & Kitchen", "Toys & Kids"];

const I18N = {
  en: {
    joinGroup: "WhatsApp Par Order Karein", tagline: "Imported Lots, Aadhi Qeemat Par",
    searchPh: "Product search karein…", search: "Search",
    introTitle: "Imported Products — Market Se Aadhi Qeemat Par!",
    introSub: "3-Day Check Warranty • Packing Video • COD All Over Pakistan",
    trust: "⭐ Since 2020 • More Than 7,000 Happy Customers ⭐",
    allProducts: "All Products", home: "Home", wishlist: "Wishlist", cart: "Cart",
    yourCart: "Your Cart", storeAdmin: "Store Admin",
    faqTitle: "Questions & Answers",
    faq1q: "Order kaise karoon?",
    faq1a: "Product cart mein daalein, apna naam, mobile number, sheher aur pata likhein — order seedha WhatsApp par bhej diya jayega. Payment Cash on Delivery hai, pure Pakistan mein.",
    faq2q: "Warranty hai?",
    faq2a: "Har product par 3-day check warranty hai. Parcel bhejne se pehle packing video bhi bheji jati hai.",
    faq3q: "Delivery charges kitne hain?",
    faq3a: "Delivery charges order confirm karte waqt WhatsApp par bata diye jate hain. Advance payment par 5% discount milta hai (har product par confirm karke).",
    footerNote: "Amazon USA, Hong Kong aur China ke imported lots — market se taqreeban aadhi qeemat par, working guarantee ke saath.",
    addToCart: "🛒 Cart Mein Daalein", outOfStock: "OUT OF STOCK", soldOut: "Sold Out",
    emptyTitle: "Products jald aa rahe hain!",
    emptyText: "Naye imported lots tayyar ho rahe hain. Thodi dair mein dobara check karein, ya WhatsApp par rabta karke sab se pehle khabar paayein.",
    noResultsTitle: "Koi product nahi mila",
    noResultsText: "Search ya category badal kar dobara try karein.",
    sortNew: "🆕 Sab Se Naye", sortLow: "💰 Qeemat: Kam → Zyada",
    sortHigh: "💎 Qeemat: Zyada → Kam", sortDiscount: "🏷️ Sab Se Zyada Discount",
    added: "Cart mein daal diya ✅", wished: "Wishlist mein daal diya ❤️",
    unwished: "Wishlist se hata diya", linkCopied: "Link copy ho gaya 🔗",
    cartEmpty: "Cart khaali hai", cartEmptyText: "Koi product pasand karke cart mein daalein.",
    total: "Total", deliveryNote: "Delivery charges order confirm karte waqt WhatsApp par bata diye jayenge. COD pure Pakistan mein.",
    checkout: "Order ki Tafseel", name: "Naam", mobile: "Mobile Number", city: "Sheher", address: "Mukammal Pata",
    namePh: "Apna naam likhein", mobilePh: "03xx-xxxxxxx", cityPh: "Sheher ka naam", addressPh: "Ghar / gali / mohalla / mashhoor jagah",
    orderBtn: "💬 WhatsApp Par Order Karein",
    fillAll: "Baraye meharbani naam, mobile number, sheher aur pata — sab bhar dein.",
    badMobile: "Mobile number sahi likhein (kam az kam 10 digits).",
    noWhatsapp: "⚠️ Store ka WhatsApp number abhi set nahi hua. Owner se rabta karein — order abhi bheja nahi ja sakta.",
    noGroup: "WhatsApp group ka link abhi set nahi hua.",
    highlights: "Faide / Highlights", specs: "Specifications", description: "Tafseel",
    marketPrice: "Market Qeemat", ourPrice: "Ahmed Mart Qeemat", youSave: "Aap ki Bachat",
    contactSoon: "Rabta number jald aa raha hai",
    wishlistOnly: "❤️ Meri Wishlist"
  },
  ur: {
    joinGroup: "واٹس ایپ پر آرڈر کریں", tagline: "امپورٹڈ لاٹس، آدھی قیمت پر",
    searchPh: "پروڈکٹ تلاش کریں…", search: "تلاش",
    introTitle: "امپورٹڈ پروڈکٹس — مارکیٹ سے آدھی قیمت پر!",
    introSub: "3 دن چیک وارنٹی • پیکنگ ویڈیو • پورے پاکستان میں کیش آن ڈیلیوری",
    trust: "⭐ 2020 سے • 7,000 سے زیادہ خوش گاہک ⭐",
    allProducts: "تمام پروڈکٹس", home: "ہوم", wishlist: "پسندیدہ", cart: "کارٹ",
    yourCart: "آپ کی کارٹ", storeAdmin: "اسٹور ایڈمن",
    faqTitle: "سوالات و جوابات",
    faq1q: "آرڈر کیسے کروں؟",
    faq1a: "پروڈکٹ کارٹ میں ڈالیں، اپنا نام، موبائل نمبر، شہر اور پتہ لکھیں — آرڈر سیدھا واٹس ایپ پر بھیج دیا جائے گا۔ ادائیگی کیش آن ڈیلیوری ہے، پورے پاکستان میں۔",
    faq2q: "وارنٹی ہے؟",
    faq2a: "ہر پروڈکٹ پر 3 دن کی چیک وارنٹی ہے۔ پارسل بھیجنے سے پہلے پیکنگ ویڈیو بھی بھیجی جاتی ہے۔",
    faq3q: "ڈیلیوری چارجز کتنے ہیں؟",
    faq3a: "ڈیلیوری چارجز آرڈر کنفرم کرتے وقت واٹس ایپ پر بتا دیے جاتے ہیں۔ ایڈوانس ادائیگی پر 5 فیصد رعایت ملتی ہے (ہر پروڈکٹ پر کنفرم کر کے)۔",
    footerNote: "امریکہ، ہانگ کانگ اور چین کے امپورٹڈ لاٹس — مارکیٹ سے تقریباً آدھی قیمت پر، ورکنگ گارنٹی کے ساتھ۔",
    addToCart: "🛒 کارٹ میں ڈالیں", outOfStock: "اسٹاک ختم", soldOut: "ختم ہو گیا",
    emptyTitle: "پروڈکٹس جلد آ رہے ہیں!",
    emptyText: "نئے امپورٹڈ لاٹس تیار ہو رہے ہیں۔ تھوڑی دیر میں دوبارہ دیکھیں، یا واٹس ایپ پر رابطہ کر کے سب سے پہلے خبر پائیں۔",
    noResultsTitle: "کوئی پروڈکٹ نہیں ملا",
    noResultsText: "تلاش یا کیٹیگری بدل کر دوبارہ کوشش کریں۔",
    sortNew: "🆕 سب سے نئے", sortLow: "💰 قیمت: کم ← زیادہ",
    sortHigh: "💎 قیمت: زیادہ ← کم", sortDiscount: "🏷️ سب سے زیادہ رعایت",
    added: "کارٹ میں ڈال دیا ✅", wished: "پسندیدہ میں ڈال دیا ❤️",
    unwished: "پسندیدہ سے ہٹا دیا", linkCopied: "لنک کاپی ہو گیا 🔗",
    cartEmpty: "کارٹ خالی ہے", cartEmptyText: "کوئی پروڈکٹ پسند کر کے کارٹ میں ڈالیں۔",
    total: "کل رقم", deliveryNote: "ڈیلیوری چارجز آرڈر کنفرم کرتے وقت واٹس ایپ پر بتا دیے جائیں گے۔ پورے پاکستان میں کیش آن ڈیلیوری۔",
    checkout: "آرڈر کی تفصیل", name: "نام", mobile: "موبائل نمبر", city: "شہر", address: "مکمل پتہ",
    namePh: "اپنا نام لکھیں", mobilePh: "03xx-xxxxxxx", cityPh: "شہر کا نام", addressPh: "گھر / گلی / محلہ / مشہور جگہ",
    orderBtn: "💬 واٹس ایپ پر آرڈر کریں",
    fillAll: "براہ کرم نام، موبائل نمبر، شہر اور پتہ — سب بھر دیں۔",
    badMobile: "موبائل نمبر صحیح لکھیں (کم از کم 10 ہندسے)۔",
    noWhatsapp: "⚠️ اسٹور کا واٹس ایپ نمبر ابھی سیٹ نہیں ہوا۔ مالک سے رابطہ کریں — آرڈر ابھی بھیجا نہیں جا سکتا۔",
    noGroup: "واٹس ایپ گروپ کا لنک ابھی سیٹ نہیں ہوا۔",
    highlights: "فائدے", specs: "تفصیلات", description: "تفصیل",
    marketPrice: "مارکیٹ قیمت", ourPrice: "احمد مارٹ قیمت", youSave: "آپ کی بچت",
    contactSoon: "رابطہ نمبر جلد آ رہا ہے",
    wishlistOnly: "❤️ میری پسندیدہ"
  }
};

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => CONFIG.currency + " " + Number(n || 0).toLocaleString("en-PK");
const isPlaceholder = v => !v || String(v).startsWith("TODO_");

let lang = localStorage.getItem("im_lang") || "en";
let products = [];
let activeCategory = "All";
let activeSort = "new";
let searchQuery = "";
let wishlistOnly = false;
let cart = {};            // id -> qty (session only, per blueprint)
let wishlist = new Set(JSON.parse(localStorage.getItem("im_wishlist") || "[]"));
let detailId = null;
let detailQty = 1;
let sliderTimers = [];

const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const field = (p, base) => (lang === "ur" && p[base + "_ur"]) ? p[base + "_ur"] : (p[base] || "");
const productImages = p => {
  const imgs = Array.isArray(p.images) && p.images.length ? p.images.slice() : [];
  if (p.image_file && !imgs.includes(p.image_file)) imgs.unshift(p.image_file);
  return imgs.filter(Boolean);
};
const discountPct = p => (p.old_price && p.old_price > p.price)
  ? Math.round((1 - p.price / p.old_price) * 100) : 0;

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------- visitor counter ---------- */
function visitorCounter() {
  let n = parseInt(localStorage.getItem("im_visitors") || "0", 10);
  if (!sessionStorage.getItem("im_counted")) {
    n += 1;
    localStorage.setItem("im_visitors", String(n));
    sessionStorage.setItem("im_counted", "1");
  }
  $("#visitorPill").textContent = "👁 " + (CONFIG.visitorBase + n).toLocaleString("en-PK") + "+";
}

/* ---------- language ---------- */
function applyLang() {
  document.documentElement.lang = lang === "ur" ? "ur" : "en";
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $("#langEn").classList.toggle("active", lang === "en");
  $("#langUr").classList.toggle("active", lang === "ur");
  renderChips();
  renderGrid();
  renderFooterContact();
  if (detailId != null) renderDetail(detailId, false);
  if ($("#cartDrawer").classList.contains("open")) renderCart();
}
function setLang(l) {
  lang = l;
  localStorage.setItem("im_lang", l);
  applyLang();
}

/* ---------- footer contact ---------- */
function renderFooterContact() {
  const parts = [];
  if (!isPlaceholder(CONFIG.whatsappNumber)) {
    parts.push('💬 <a href="https://wa.me/' + esc(CONFIG.whatsappNumber) + '" target="_blank" rel="noopener">' +
      esc(CONFIG.whatsappDisplay || CONFIG.whatsappNumber) + "</a>");
  }
  if (!isPlaceholder(CONFIG.email)) {
    parts.push('✉️ <a href="mailto:' + esc(CONFIG.email) + '">' + esc(CONFIG.email) + "</a>");
  }
  $("#footerContact").innerHTML = parts.length
    ? parts.join(" &nbsp;•&nbsp; ")
    : "<span>" + esc(t("contactSoon")) + "</span>";
}

/* ---------- chips ---------- */
function categories() {
  const found = [...new Set(products.map(p => p.category).filter(Boolean))];
  const ordered = DEFAULT_CATEGORIES.filter(c => found.includes(c));
  return ["All", ...ordered, ...found.filter(c => !DEFAULT_CATEGORIES.includes(c))];
}
function renderChips() {
  $("#categoryChips").innerHTML = categories().map(c =>
    '<button type="button" class="chip' + (c === activeCategory ? " active" : "") +
    '" data-cat="' + esc(c) + '">' + esc(c === "All" ? t("allProducts") : c) + "</button>").join("");
  $$("#categoryChips .chip").forEach(b => b.addEventListener("click", () => {
    activeCategory = b.dataset.cat;
    wishlistOnly = false;
    renderChips(); renderGrid();
  }));
  const sorts = [["new", t("sortNew")], ["low", t("sortLow")], ["high", t("sortHigh")], ["discount", t("sortDiscount")]];
  $("#sortChips").innerHTML = sorts.map(([k, label]) =>
    '<button type="button" class="chip' + (k === activeSort ? " active" : "") +
    '" data-sort="' + k + '">' + esc(label) + "</button>").join("");
  $$("#sortChips .chip").forEach(b => b.addEventListener("click", () => {
    activeSort = b.dataset.sort;
    renderChips(); renderGrid();
  }));
}

/* ---------- grid ---------- */
function visibleProducts() {
  let list = products.slice(); // catalog order = newest first
  if (wishlistOnly) list = list.filter(p => wishlist.has(p.id));
  if (activeCategory !== "All") list = list.filter(p => p.category === activeCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p => [p.name, p.tagline, p.category, p.lot_tag, p.description]
      .join(" ").toLowerCase().includes(q));
  }
  if (activeSort === "low") list.sort((a, b) => a.price - b.price);
  else if (activeSort === "high") list.sort((a, b) => b.price - a.price);
  else if (activeSort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  return list;
}

function cardHtml(p, index) {
  index = index || 0;
  const imgs = productImages(p);
  const pct = discountPct(p);
  const inStock = p.in_stock !== false;
  const slider = imgs.length
    ? imgs.map((src, i) => {
        // Sirf pehli photo foran load ho; baaki slider photos tab load hon
        // jab card screen ke qareeb aaye (data-src) — pehla page tez khulta hai.
        const eager = i === 0 && index < 6;
        const prio = i === 0 && index < 2 ? ' fetchpriority="high"' : "";
        const srcAttr = i === 0 ? 'src="' + esc(src) + '"' : 'data-src="' + esc(src) + '"';
        return "<img " + srcAttr + ' alt="' + esc(p.name) + '" width="600" height="600" decoding="async" loading="' +
          (eager ? "eager" : "lazy") + '"' + prio + ' class="' + (i === 0 ? "on" : "") + '">';
      }).join("") +
      (imgs.length > 1 ? '<div class="dots">' + imgs.map((_, i) =>
        '<i class="' + (i === 0 ? "on" : "") + '"></i>').join("") + "</div>" : "")
    : '<div class="no-photo">📦</div>';
  return '<article class="card" data-id="' + p.id + '">' +
    '<div class="slider" data-slider>' + slider +
      (pct ? '<span class="discount-badge">-' + pct + "%</span>" : "") +
      (p.lot_tag ? '<span class="lot-tag">' + esc(p.lot_tag) + "</span>" : "") +
      (!inStock ? '<div class="stock-out">' + esc(t("outOfStock")) + "</div>" : "") +
    "</div>" +
    '<div class="card-body">' +
      '<div class="card-name">' + esc(p.name) + "</div>" +
      (field(p, "tagline") ? '<div class="card-tagline">' + esc(field(p, "tagline")) + "</div>" : "") +
      '<div class="price-row"><span class="price">' + money(p.price) + "</span>" +
        (p.old_price && p.old_price > p.price
          ? '<span class="old-price">' + money(p.old_price) + "</span>" : "") +
      "</div>" +
      '<div class="card-actions">' +
        '<button type="button" class="add-btn" data-add="' + p.id + '"' + (inStock ? "" : " disabled") + ">" +
          esc(inStock ? t("addToCart") : t("soldOut")) + "</button>" +
        '<button type="button" class="round-btn' + (wishlist.has(p.id) ? " wished" : "") +
          '" data-wish="' + p.id + '" aria-label="Wishlist">' + (wishlist.has(p.id) ? "❤️" : "🤍") + "</button>" +
        '<button type="button" class="round-btn" data-share="' + p.id + '" aria-label="Share">🔗</button>' +
      "</div>" +
    "</div></article>";
}

let gridRenderToken = 0;
let sliderObserver = null;

function loadSliderImages(slider) {
  $$("img[data-src]", slider).forEach(im => {
    im.src = im.dataset.src;
    im.removeAttribute("data-src");
  });
}

function setupSliders(root) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$("[data-slider]", root).forEach(slider => {
    if (slider.dataset.ready) return;
    slider.dataset.ready = "1";
    const imgs = $$("img", slider);
    if (imgs.length < 2) return;
    const dots = $$(".dots i", slider);
    let idx = 0, timer = null;
    const show = i => {
      loadSliderImages(slider);
      idx = (i + imgs.length) % imgs.length;
      imgs.forEach((im, j) => im.classList.toggle("on", j === idx));
      dots.forEach((d, j) => d.classList.toggle("on", j === idx));
    };
    const start = () => {
      loadSliderImages(slider);
      if (!reduced && !timer) timer = setInterval(() => show(idx + 1), 2800 + Math.random() * 900);
      if (timer) sliderTimers.push(timer);
    };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    slider._stopSlider = stop;
    // Auto-swipe sirf tab chale jab card screen par ho — 86 timers ek saath nahi.
    if ("IntersectionObserver" in window) {
      if (!sliderObserver) {
        sliderObserver = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting) { if (en.target._startSlider) en.target._startSlider(); }
            else if (en.target._stopSlider) en.target._stopSlider();
          });
        }, { rootMargin: "600px 0px" });
      }
      slider._startSlider = start;
      sliderObserver.observe(slider);
    } else {
      start();
    }
    let startX = null;
    slider.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", e => {
      if (startX == null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 35) show(idx + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  });
}

function renderGrid() {
  const token = ++gridRenderToken;
  sliderTimers.forEach(clearInterval);
  sliderTimers = [];
  if (sliderObserver) { sliderObserver.disconnect(); sliderObserver = null; }
  $("#gridTitle").textContent = wishlistOnly ? t("wishlistOnly")
    : (activeCategory === "All" ? t("allProducts") : activeCategory);
  const list = visibleProducts();
  const grid = $("#grid");
  if (!list.length) {
    const catalogEmpty = products.length === 0;
    grid.innerHTML = '<div class="empty"><div class="big">' + (catalogEmpty ? "🛍️" : "🔍") + "</div><h2>" +
      esc(catalogEmpty ? t("emptyTitle") : t("noResultsTitle")) + "</h2><p>" +
      esc(catalogEmpty ? t("emptyText") : t("noResultsText")) + "</p></div>";
    return;
  }
  // Default view mein pehle 24 products foran, baaki background chunks mein —
  // page ek dum khulta hai aur saare 86 khud hi aa jate hain.
  // Search/category/sort/wishlist mein filtered results poore ek saath aate hain.
  const isDefaultView = !searchQuery && activeCategory === "All" && !wishlistOnly && activeSort === "new";
  const FIRST_BATCH = 24, CHUNK = 24;
  let rendered = Math.min(isDefaultView ? FIRST_BATCH : list.length, list.length);
  grid.innerHTML = list.slice(0, rendered).map((p, i) => cardHtml(p, i)).join("");
  setupSliders(grid);
  const renderRest = () => {
    if (token !== gridRenderToken || rendered >= list.length) return;
    const next = list.slice(rendered, rendered + CHUNK);
    grid.insertAdjacentHTML("beforeend",
      next.map((p, i) => cardHtml(p, rendered + i)).join(""));
    rendered += next.length;
    setupSliders(grid);
    if (rendered < list.length) schedule();
  };
  const schedule = () => {
    if ("requestIdleCallback" in window) requestIdleCallback(renderRest, { timeout: 600 });
    else setTimeout(renderRest, 60);
  };
  if (rendered < list.length) schedule();
}

/* ---------- wishlist / share ---------- */
function toggleWish(id) {
  if (wishlist.has(id)) { wishlist.delete(id); toast(t("unwished")); }
  else { wishlist.add(id); toast(t("wished")); }
  localStorage.setItem("im_wishlist", JSON.stringify([...wishlist]));
  if (wishlistOnly) { renderGrid(); return; }
  $$('[data-wish="' + id + '"]').forEach(b => {
    b.classList.toggle("wished", wishlist.has(id));
    b.textContent = wishlist.has(id) ? "❤️" : "🤍";
  });
}
async function shareProduct(id) {
  const p = products.find(x => x.id === id);
  const url = location.origin + location.pathname + "?product=" + id;
  const text = (p ? p.name + " — " + money(p.price) + " | " : "") + CONFIG.storeName;
  if (navigator.share) {
    try { await navigator.share({ title: CONFIG.storeName, text, url }); return; }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(url); toast(t("linkCopied")); }
  catch (e) { prompt("Link:", url); }
}

/* ---------- detail ---------- */
function openDetail(id) {
  detailId = id;
  detailQty = 1;
  renderDetail(id, true);
  history.replaceState(null, "", "?product=" + id);
}
function closeDetail() {
  detailId = null;
  $("#detail").classList.remove("open");
  $("#detail").setAttribute("aria-hidden", "true");
  $("#detailCta").classList.remove("open");
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
}
function renderDetail(id, scrollTop) {
  const p = products.find(x => x.id === id);
  if (!p) { closeDetail(); return; }
  const imgs = productImages(p);
  const pct = discountPct(p);
  const inStock = p.in_stock !== false;
  const highlights = (lang === "ur" && Array.isArray(p.highlights_ur) && p.highlights_ur.length)
    ? p.highlights_ur : (Array.isArray(p.highlights) ? p.highlights : []);
  const detailed = (lang === "ur" && Array.isArray(p.detailed_specs_ur) && p.detailed_specs_ur.length)
    ? p.detailed_specs_ur : (Array.isArray(p.detailed_specs) ? p.detailed_specs : []);
  const specsList = Array.isArray(p.specs) ? p.specs : [];
  const desc = field(p, "full_description") || field(p, "description");

  $("#detailTopName").textContent = p.name;
  $("#detailContent").innerHTML =
    '<div class="detail-gallery" id="detailGallery">' +
      (imgs.length
        ? imgs.map((src, i) => '<img src="' + esc(src) + '" alt="' + esc(p.name) +
            '" width="900" height="900" decoding="async" loading="' + (i === 0 ? "eager" : "lazy") + '"' +
            (i === 0 ? ' fetchpriority="high"' : "") + ' class="' + (i === 0 ? "on" : "") + '">').join("")
        : '<div class="no-photo">📦</div>') +
      (pct ? '<span class="discount-badge">-' + pct + "%</span>" : "") +
      (p.lot_tag ? '<span class="lot-tag">' + esc(p.lot_tag) + "</span>" : "") +
      (!inStock ? '<div class="stock-out">' + esc(t("outOfStock")) + "</div>" : "") +
      (imgs.length > 1
        ? '<button type="button" class="gal-btn gal-prev" id="galPrev" aria-label="Previous photo">‹</button>' +
          '<button type="button" class="gal-btn gal-next" id="galNext" aria-label="Next photo">›</button>' +
          '<div class="dots">' + imgs.map((_, i) => '<i class="' + (i === 0 ? "on" : "") + '"></i>').join("") + "</div>"
        : "") +
    "</div>" +
    '<div class="detail-body">' +
      "<h2>" + esc(p.name) + "</h2>" +
      (field(p, "tagline") ? '<p style="color:var(--muted);font-weight:700;margin-top:4px">' +
        esc(field(p, "tagline")) + "</p>" : "") +
      '<div class="price-row" style="margin-top:10px"><span class="price" style="font-size:26px">' +
        money(p.price) + "</span>" +
        (p.old_price && p.old_price > p.price
          ? '<span class="old-price" style="font-size:16px">' + money(p.old_price) + "</span>" : "") +
      "</div>" +
      (p.old_price && p.old_price > p.price
        ? '<div class="compare-banner"><span>' + esc(t("marketPrice")) + ": " + money(p.old_price) +
          "</span><span>" + esc(t("ourPrice")) + ": " + money(p.price) + "</span><span>🎉 " +
          esc(t("youSave")) + ": " + money(p.old_price - p.price) + " (" + pct + "%)</span></div>"
        : "") +
      (desc ? "<h3>" + esc(t("description")) + "</h3><p>" + esc(desc) + "</p>" : "") +
      (highlights.length
        ? "<h3>" + esc(t("highlights")) + '</h3><ul class="highlights">' +
          highlights.map(h => "<li>✅ " + esc(h) + "</li>").join("") + "</ul>"
        : "") +
      ((detailed.length || specsList.length)
        ? "<h3>" + esc(t("specs")) + '</h3><table class="specs">' +
          (detailed.length
            ? detailed.map(row => {
                // catalog mein detailed_specs teen formats mein hain:
                // "Label: Value" string, [label, value] list, {label, value} object
                let k = "", v = "";
                if (Array.isArray(row)) { k = row[0] || ""; v = row[1] || ""; }
                else if (row && typeof row === "object") {
                  if ("label" in row || "value" in row) { k = row.label || ""; v = row.value || ""; }
                  else { const e = Object.entries(row)[0] || []; k = e[0] || ""; v = e[1] || ""; }
                } else {
                  const s = String(row), i = s.indexOf(":");
                  if (i > 0) { k = s.slice(0, i); v = s.slice(i + 1).trim(); } else v = s;
                }
                return k
                  ? "<tr><th>" + esc(k) + "</th><td>" + esc(v) + "</td></tr>"
                  : '<tr><td colspan="2">' + esc(v) + "</td></tr>";
              }).join("")
            : specsList.map(s => {
                const i = String(s).indexOf(":");
                return i > 0
                  ? "<tr><th>" + esc(String(s).slice(0, i)) + "</th><td>" + esc(String(s).slice(i + 1).trim()) + "</td></tr>"
                  : '<tr><td colspan="2">' + esc(s) + "</td></tr>";
              }).join("")) +
          "</table>"
        : "") +
    "</div>";

  // gallery controls
  if (imgs.length > 1) {
    const gal = $("#detailGallery");
    const gImgs = $$("img", gal), gDots = $$(".dots i", gal);
    let gi = 0;
    const gShow = i => {
      gi = (i + gImgs.length) % gImgs.length;
      gImgs.forEach((im, j) => im.classList.toggle("on", j === gi));
      gDots.forEach((d, j) => d.classList.toggle("on", j === gi));
    };
    $("#galPrev").addEventListener("click", () => gShow(gi - 1));
    $("#galNext").addEventListener("click", () => gShow(gi + 1));
    let sx = null;
    gal.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    gal.addEventListener("touchend", e => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 35) gShow(gi + (dx < 0 ? 1 : -1));
      sx = null;
    }, { passive: true });
  }

  $("#qtyVal").textContent = detailQty;
  const addBtn = $("#detailAdd");
  addBtn.textContent = inStock ? t("addToCart") + " • " + money(p.price * detailQty) : t("soldOut");
  addBtn.disabled = !inStock;

  $("#detail").classList.add("open");
  $("#detail").setAttribute("aria-hidden", "false");
  $("#detailCta").classList.add("open");
  document.body.style.overflow = "hidden";
  if (scrollTop) $("#detail").scrollTop = 0;
}

/* ---------- cart ---------- */
function cartCount() { return Object.values(cart).reduce((a, b) => a + b, 0); }
function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find(x => x.id === Number(id));
    return sum + (p ? p.price * qty : 0);
  }, 0);
}
function updateBadges() {
  const n = cartCount();
  ["#cartBadge", "#cartBadge2"].forEach(sel => {
    const b = $(sel);
    b.textContent = n;
    b.hidden = n === 0;
  });
}
function addToCart(id, qty) {
  const p = products.find(x => x.id === id);
  if (!p || p.in_stock === false) return;
  cart[id] = (cart[id] || 0) + qty;
  updateBadges();
  toast(t("added"));
}
function openCart() {
  renderCart();
  $("#overlay").classList.add("open");
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#overlay").classList.remove("open");
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  if (detailId == null) document.body.style.overflow = "";
}
function renderCart() {
  const body = $("#cartBody");
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  if (!ids.length) {
    body.innerHTML = '<div class="cart-empty"><div class="big">🛒</div><h3>' + esc(t("cartEmpty")) +
      "</h3><p>" + esc(t("cartEmptyText")) + "</p></div>";
    return;
  }
  body.innerHTML =
    ids.map(id => {
      const p = products.find(x => x.id === Number(id));
      if (!p) return "";
      const img = productImages(p)[0];
      return '<div class="cart-item">' +
        (img ? '<img src="' + esc(img) + '" alt="" width="62" height="62" loading="lazy" decoding="async">' : '<img alt="">') +
        '<div class="info"><b>' + esc(p.name) + "</b><span>" + money(p.price) + " × " + cart[id] +
          " = " + money(p.price * cart[id]) + "</span></div>" +
        '<div class="qty"><button type="button" data-dec="' + id + '">−</button><b>' + cart[id] +
          '</b><button type="button" data-inc="' + id + '">+</button></div>' +
        '<button type="button" class="remove-btn" data-remove="' + id + '" aria-label="Remove">🗑️</button>' +
      "</div>";
    }).join("") +
    '<div class="total-row"><span>' + esc(t("total")) + "</span><span>" + money(cartTotal()) + "</span></div>" +
    '<p class="note">' + esc(t("deliveryNote")) + "</p>" +
    '<form class="checkout" id="checkoutForm" novalidate>' +
      "<h3>" + esc(t("checkout")) + "</h3>" +
      '<div class="form-error" id="formError"></div>' +
      "<label>" + esc(t("name")) + ' *<input id="coName" autocomplete="name" placeholder="' + esc(t("namePh")) + '"></label>' +
      "<label>" + esc(t("mobile")) + ' *<input id="coMobile" inputmode="tel" autocomplete="tel" placeholder="' + esc(t("mobilePh")) + '"></label>' +
      "<label>" + esc(t("city")) + ' *<input id="coCity" placeholder="' + esc(t("cityPh")) + '"></label>' +
      "<label>" + esc(t("address")) + ' *<textarea id="coAddress" rows="2" placeholder="' + esc(t("addressPh")) + '"></textarea></label>' +
      '<button type="submit" class="order-btn">' + esc(t("orderBtn")) + "</button>" +
    "</form>";

  $$("[data-inc]", body).forEach(b => b.addEventListener("click", () => {
    cart[b.dataset.inc]++; updateBadges(); renderCart();
  }));
  $$("[data-dec]", body).forEach(b => b.addEventListener("click", () => {
    const id = b.dataset.dec;
    cart[id]--;
    if (cart[id] <= 0) delete cart[id];
    updateBadges(); renderCart();
  }));
  $$("[data-remove]", body).forEach(b => b.addEventListener("click", () => {
    delete cart[b.dataset.remove];
    updateBadges(); renderCart();
  }));
  $("#checkoutForm").addEventListener("submit", submitOrder);
}
function submitOrder(e) {
  e.preventDefault();
  const name = $("#coName").value.trim();
  const mobile = $("#coMobile").value.trim();
  const city = $("#coCity").value.trim();
  const address = $("#coAddress").value.trim();
  const err = $("#formError");
  const fail = msg => { err.textContent = msg; err.classList.add("show"); err.scrollIntoView({ behavior: "smooth", block: "center" }); };
  if (!name || !mobile || !city || !address) return fail(t("fillAll"));
  if (mobile.replace(/\D/g, "").length < 10) return fail(t("badMobile"));
  if (isPlaceholder(CONFIG.whatsappNumber)) return fail(t("noWhatsapp"));
  err.classList.remove("show");

  const lines = ["Assalam-o-Alaikum! Main " + CONFIG.storeName + " se order karna chahta hoon:", ""];
  Object.entries(cart).forEach(([id, qty], i) => {
    const p = products.find(x => x.id === Number(id));
    if (p) lines.push((i + 1) + ". " + p.name + " × " + qty + " = " + money(p.price * qty));
  });
  lines.push("", "Total: " + money(cartTotal()), "",
    "Naam: " + name, "Mobile: " + mobile, "Sheher: " + city, "Pata: " + address);
  window.open("https://wa.me/" + CONFIG.whatsappNumber + "?text=" +
    encodeURIComponent(lines.join("\n")), "_blank", "noopener");
}

/* ---------- WhatsApp strip: group link ho to woh, warna seedha chat ---------- */
function openGroup() {
  if (CONFIG.whatsappGroupLink && !isPlaceholder(CONFIG.whatsappGroupLink)) {
    window.open(CONFIG.whatsappGroupLink, "_blank", "noopener");
    return;
  }
  const greeting = "Assalam-o-Alaikum! Mujhe " + CONFIG.storeName + " se order / maloomat chahiye.";
  window.open("https://wa.me/" + CONFIG.whatsappNumber + "?text=" +
    encodeURIComponent(greeting), "_blank", "noopener");
}

/* ---------- catalog background refresh ---------- */
function gridSignature(list) {
  return list.map(p => [p.id, p.name, p.price, p.old_price, p.category, p.lot_tag,
    p.in_stock, p.tagline, p.tagline_ur, p.image_file,
    Array.isArray(p.images) ? p.images.join(",") : ""].join("|")).join(";");
}
async function refreshCatalogInBackground() {
  try {
    const res = await fetch("catalog.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) return;
    const changed = gridSignature(data) !== gridSignature(products);
    products = data; // poori tafseel (specs/highlights) ab detail ke liye tayyar
    if (changed) { renderChips(); renderGrid(); }
    if (detailId != null) renderDetail(detailId, false);
  } catch (e) {
    // fetch fail (file:// waghera) — embedded catalog hi chalta rahega.
  }
}

/* ---------- wiring ---------- */
function setNavActive(id) {
  $$(".bottom-nav button").forEach(b => b.classList.toggle("active", b.id === id));
}
function toggleSearch(force) {
  const wrap = $("#searchWrap");
  const open = force != null ? force : !wrap.classList.contains("open");
  wrap.classList.toggle("open", open);
  if (open) setTimeout(() => $("#searchInput").focus(), 60);
}

document.addEventListener("DOMContentLoaded", () => {
  visitorCounter();
  $("#langEn").addEventListener("click", () => setLang("en"));
  $("#langUr").addEventListener("click", () => setLang("ur"));
  $("#topStrip").addEventListener("click", openGroup);
  $("#footGroup").addEventListener("click", e => { e.preventDefault(); openGroup(); });
  $("#footHome").addEventListener("click", e => {
    e.preventDefault(); wishlistOnly = false; renderGrid(); window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#searchBtn").addEventListener("click", () => toggleSearch());
  $("#searchGo").addEventListener("click", () => {
    searchQuery = $("#searchInput").value.trim();
    renderGrid();
    $("#gridTitle").scrollIntoView({ behavior: "smooth" });
  });
  let searchTimer;
  $("#searchInput").addEventListener("input", e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { searchQuery = e.target.value.trim(); renderGrid(); }, 120);
  });
  $("#searchInput").addEventListener("keydown", e => { if (e.key === "Enter") $("#searchGo").click(); });
  $("#grid").addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(Number(add.dataset.add), 1); return; }
    const wish = e.target.closest("[data-wish]");
    if (wish) { toggleWish(Number(wish.dataset.wish)); return; }
    const share = e.target.closest("[data-share]");
    if (share) { shareProduct(Number(share.dataset.share)); return; }
    const card = e.target.closest(".card");
    if (card && !e.target.closest("button")) openDetail(Number(card.dataset.id));
  });
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#detailBack").addEventListener("click", closeDetail);
  $("#detailShare").addEventListener("click", () => { if (detailId != null) shareProduct(detailId); });
  $("#qtyPlus").addEventListener("click", () => { detailQty++; renderDetail(detailId, false); });
  $("#qtyMinus").addEventListener("click", () => { if (detailQty > 1) detailQty--; renderDetail(detailId, false); });
  $("#detailAdd").addEventListener("click", () => {
    if (detailId == null) return;
    addToCart(detailId, detailQty);
    closeDetail();
    openCart();
  });
  $("#navHome").addEventListener("click", () => {
    setNavActive("navHome"); wishlistOnly = false; searchQuery = ""; $("#searchInput").value = "";
    renderGrid(); window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#navSearch").addEventListener("click", () => { setNavActive("navSearch"); toggleSearch(true); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("#navWish").addEventListener("click", () => {
    setNavActive("navWish"); wishlistOnly = true; renderGrid();
    $("#gridTitle").scrollIntoView({ behavior: "smooth" });
  });
  $("#navCart").addEventListener("click", () => { setNavActive("navCart"); openCart(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeCart(); if (detailId != null) closeDetail(); }
  });

  // Products embedded catalog se FORAN dikhao — catalog.json ke fetch ka
  // intezaar bilkul nahi, is liye page khulte hi products nazar aate hain.
  products = Array.isArray(window.AHMED_MART_CATALOG) ? window.AHMED_MART_CATALOG : [];
  applyLang();
  updateBadges();

  const pid = new URLSearchParams(location.search).get("product");
  if (pid && products.some(p => p.id === Number(pid))) openDetail(Number(pid));

  // Background mein catalog.json se fresh data lao (cPanel se publish ki gayi
  // updates yahin se aati hain). Grid sirf tab dobara bane jab asal mein
  // kuch badla ho, warna screen par koi jhatka/flicker nahi aata.
  refreshCatalogInBackground();
});
