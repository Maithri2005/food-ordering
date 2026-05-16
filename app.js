// =========================================================
//  FOOD RUSH — app.js
//  Features: Menu, Cart, Search/Filter, Checkout, Tracking
// =========================================================

// ============ DATA ============
const menuData = [
  // --- Burgers ---
  { id: 1, name: "Classic Smash Burger", category: "Burgers", emoji: "🍔", price: 199, rating: 4.8, reviews: 342, desc: "Double smashed patty, cheddar, lettuce, pickles & secret sauce.", veg: false, badge: "Bestseller" },
  { id: 2, name: "Crispy Chicken Burger", category: "Burgers", emoji: "🍗", price: 179, rating: 4.6, reviews: 210, desc: "Juicy fried chicken, coleslaw & spicy mayo on a brioche bun.", veg: false },
  { id: 3, name: "Mushroom Swiss Burger", category: "Burgers", emoji: "🍄", price: 159, rating: 4.5, reviews: 98, desc: "Sautéed mushrooms, Swiss cheese & garlic aioli. Pure umami.", veg: true, badge: "Veg" },
  { id: 4, name: "BBQ Bacon Stack", category: "Burgers", emoji: "🥓", price: 249, rating: 4.9, reviews: 178, desc: "Triple patty, crispy bacon, BBQ sauce & caramelised onions.", veg: false, badge: "New" },

  // --- Pizza ---
  { id: 5, name: "Margherita Classic", category: "Pizza", emoji: "🍕", price: 249, rating: 4.7, reviews: 512, desc: "San Marzano tomato, fresh mozzarella, basil. Perfection.", veg: true, badge: "Veg" },
  { id: 6, name: "Pepperoni Fire", category: "Pizza", emoji: "🔥", price: 319, rating: 4.9, reviews: 421, desc: "Double pepperoni, chilli flakes, mozzarella & oregano.", veg: false, badge: "Bestseller" },
  { id: 7, name: "BBQ Paneer Pizza", category: "Pizza", emoji: "🧀", price: 289, rating: 4.5, reviews: 134, desc: "Smoky BBQ base, marinated paneer, onions & bell peppers.", veg: true },
  { id: 8, name: "Peri Peri Chicken", category: "Pizza", emoji: "🌶️", price: 349, rating: 4.8, reviews: 298, desc: "Spicy peri peri chicken, roasted peppers & cream cheese.", veg: false, badge: "Spicy" },

  // --- Asian ---
  { id: 9, name: "Pad Thai Noodles", category: "Asian", emoji: "🍜", price: 229, rating: 4.7, reviews: 189, desc: "Stir-fried rice noodles with egg, tamarind & peanuts.", veg: false },
  { id: 10, name: "Veg Fried Rice", category: "Asian", emoji: "🍚", price: 149, rating: 4.4, reviews: 230, desc: "Wok-tossed jasmine rice with seasonal veggies & soy sauce.", veg: true, badge: "Veg" },
  { id: 11, name: "Sushi Platter (8 pcs)", category: "Asian", emoji: "🍣", price: 399, rating: 4.9, reviews: 87, desc: "Assorted nigiri and maki rolls. Freshest catch of the day.", veg: false, badge: "Premium" },
  { id: 12, name: "Ramen Bowl", category: "Asian", emoji: "🍥", price: 269, rating: 4.8, reviews: 156, desc: "Rich tonkotsu broth, ramen, soft-boiled egg & chashu pork.", veg: false },

  // --- Mexican ---
  { id: 13, name: "Street Tacos (3 pcs)", category: "Mexican", emoji: "🌮", price: 199, rating: 4.7, reviews: 305, desc: "Corn tortillas, seasoned meat, salsa verde & lime crema.", veg: false, badge: "Bestseller" },
  { id: 14, name: "Loaded Nachos", category: "Mexican", emoji: "🫓", price: 169, rating: 4.5, reviews: 199, desc: "Crispy tortilla chips, jalapeños, cheese sauce & guacamole.", veg: true, badge: "Veg" },
  { id: 15, name: "Burrito Bowl", category: "Mexican", emoji: "🥙", price: 239, rating: 4.6, reviews: 142, desc: "Rice, black beans, grilled chicken, sour cream & pico.", veg: false },

  // --- Desserts ---
  { id: 16, name: "Nutella Waffle", category: "Desserts", emoji: "🧇", price: 149, rating: 4.8, reviews: 276, desc: "Crispy Belgian waffle loaded with Nutella & fresh strawberries.", veg: true, badge: "Veg" },
  { id: 17, name: "Choco Lava Cake", category: "Desserts", emoji: "🎂", price: 129, rating: 4.9, reviews: 388, desc: "Warm molten chocolate cake with vanilla ice cream scoop.", veg: true, badge: "Bestseller" },
  { id: 18, name: "Mango Kulfi", category: "Desserts", emoji: "🍦", price: 89, rating: 4.6, reviews: 220, desc: "Traditional Indian ice cream with real Alphonso mango pulp.", veg: true },

  // --- Drinks ---
  { id: 19, name: "Mango Lassi", category: "Drinks", emoji: "🥭", price: 89, rating: 4.7, reviews: 432, desc: "Thick, creamy yogurt shake blended with sweet Alphonso mango.", veg: true, badge: "Popular" },
  { id: 20, name: "Cold Brew Coffee", category: "Drinks", emoji: "☕", price: 119, rating: 4.8, reviews: 178, desc: "18-hour cold-steeped single origin coffee. Smooth & bold.", veg: true },
  { id: 21, name: "Virgin Mojito", category: "Drinks", emoji: "🍹", price: 99, rating: 4.6, reviews: 203, desc: "Fresh mint, lime, soda & a hint of sugar. Refreshing!", veg: true, badge: "Veg" },
];

// ============ STATE ============
let cart = [];
let currentCategory = "All";
let currentSort = "default";
let currentSearch = "";
let orderPlaced = false;
let promoApplied = false;
const DELIVERY_FEE = 40;
const PROMO_CODES = { "STUDENT20": 20, "FIRSTORDER": 30, "FOODRUSH": 15 };

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateNavLinks();
});

// ============ NAVIGATION ============
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const pageMap = { menu: "menuPage", checkout: "checkoutPage", tracking: "trackingPage" };
  document.getElementById(pageMap[page] || "menuPage").classList.add("active");
  document.getElementById("heroSection").style.display = page === "menu" ? "flex" : "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
  updateNavLinks();
}

function updateNavLinks() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
    if (link.dataset.page === "menu") link.classList.add("active");
  });
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const page = link.dataset.page;
    if (page === "tracking" && !orderPlaced) {
      alert("You haven't placed any order yet! Order some food first 🍔");
      return;
    }
    if (page === "about") { alert("FoodRush — A student project built with ❤️ and lots of food!"); return; }
    showPage(page);
  });
});

// Hamburger menu
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

function scrollToMenu() {
  document.getElementById("menuPage").scrollIntoView({ behavior: "smooth" });
}

// ============ MENU RENDERING ============
function renderMenu() {
  let items = [...menuData];

  if (currentCategory !== "All") {
    items = items.filter(i => i.category === currentCategory);
  }
  if (currentSearch.trim()) {
    const q = currentSearch.toLowerCase();
    items = items.filter(i =>
      i.name.toLowerCase().includes(q) ||
      i.desc.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q)
    );
  }
  if (currentSort === "price-asc") items.sort((a, b) => a.price - b.price);
  else if (currentSort === "price-desc") items.sort((a, b) => b.price - a.price);
  else if (currentSort === "rating") items.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById("menuGrid");
  const noRes = document.getElementById("noResults");
  const count = document.getElementById("resultCount");

  count.textContent = items.length === menuData.length ? "Showing all items" : `${items.length} item${items.length !== 1 ? "s" : ""} found`;

  if (items.length === 0) {
    grid.innerHTML = "";
    noRes.classList.remove("hidden");
    return;
  }
  noRes.classList.add("hidden");

  grid.innerHTML = items.map(item => {
    const inCart = cart.find(c => c.id === item.id);
    const qty = inCart ? inCart.qty : 0;
    return `
      <div class="menu-card" id="card-${item.id}">
        <div class="card-img">
          <span>${item.emoji}</span>
          ${item.badge ? `<span class="card-badge ${item.badge === 'Veg' ? 'veg' : ''}">${item.badge}</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-category">${item.category}</div>
          <div class="card-name">${item.name}</div>
          <div class="card-desc">${item.desc}</div>
          <div class="card-footer">
            <div class="card-rating">⭐ ${item.rating} <span style="color:var(--muted);font-size:0.75rem">(${item.reviews})</span></div>
            <div class="card-price">₹${item.price}</div>
          </div>
          <div class="card-actions">
            ${qty === 0
              ? `<button class="add-btn" onclick="addToCart(${item.id})">+ Add to Cart</button>`
              : `<div class="qty-control" id="qty-${item.id}">
                  <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                  <span class="qty-num" id="qnum-${item.id}">${qty}</span>
                  <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>`
            }
          </div>
        </div>
      </div>`;
  }).join("");
}

// ============ FILTER / SORT / SEARCH ============
function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderMenu();
}

function filterMenu() {
  currentSearch = document.getElementById("searchInput").value;
  renderMenu();
}

function sortMenu() {
  currentSort = document.getElementById("sortSelect").value;
  renderMenu();
}

// ============ CART LOGIC ============
function addToCart(id) {
  const item = menuData.find(i => i.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCart();
  renderMenu();
  bumpCartBtn();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCart();
  renderMenu();
}

function updateCart() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = count;
  renderCartSidebar();
  updatePrices();
}

function renderCartSidebar() {
  const container = document.getElementById("cartItems");
  const emptyMsg = document.getElementById("emptyCartMsg");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    container.innerHTML = "";
    container.appendChild(emptyMsg);
    emptyMsg.style.display = "block";
    footer.style.display = "none";
    return;
  }

  emptyMsg.style.display = "none";
  footer.style.display = "block";

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>`).join("");
}

function updatePrices() {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + DELIVERY_FEE + gst;

  setText("subtotal", `₹${subtotal}`);
  setText("gst", `₹${gst}`);
  setText("totalPrice", `₹${total}`);
  setText("co-subtotal", `₹${subtotal}`);
  setText("co-gst", `₹${gst}`);
  setText("co-total", `₹${total}`);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

document.getElementById("cartBtn").addEventListener("click", toggleCart);

function bumpCartBtn() {
  const btn = document.getElementById("cartBtn");
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
}

// ============ CHECKOUT ============
function goToCheckout() {
  if (cart.length === 0) { alert("Your cart is empty!"); return; }
  toggleCart();
  renderCheckoutSummary();
  showPage("checkout");
}

function renderCheckoutSummary() {
  const container = document.getElementById("checkoutItems");
  container.innerHTML = cart.map(i => `
    <div class="co-item">
      <span>${i.emoji} ${i.name} × ${i.qty}</span>
      <span>₹${i.price * i.qty}</span>
    </div>`).join("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + DELIVERY_FEE + gst;

  setText("co-subtotal", `₹${subtotal}`);
  setText("co-delivery", `₹${DELIVERY_FEE}`);
  setText("co-gst", `₹${gst}`);
  setText("co-total", `₹${total}`);
}

// Promo Code
function applyPromo() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msg = document.getElementById("promoMsg");
  const row = document.getElementById("discountRow");
  const co_disc = document.getElementById("co-discount");

  if (!code) { msg.className = "promo-msg error"; msg.textContent = "Enter a promo code."; return; }

  if (PROMO_CODES[code]) {
    const pct = PROMO_CODES[code];
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const discount = Math.round(subtotal * pct / 100);
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + DELIVERY_FEE + gst - discount;

    msg.className = "promo-msg success";
    msg.textContent = `🎉 Code applied! You save ₹${discount} (${pct}% off)`;
    row.classList.remove("hidden");
    co_disc.textContent = `-₹${discount}`;
    setText("co-total", `₹${total}`);
    promoApplied = true;
  } else {
    msg.className = "promo-msg error";
    msg.textContent = "❌ Invalid promo code. Try STUDENT20 🎓";
    row.classList.add("hidden");
    promoApplied = false;
  }
}

// ============ PLACE ORDER ============
function placeOrder() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const addr = document.getElementById("custAddr").value.trim();
  const pin = document.getElementById("custPin").value.trim();

  if (!name) { alert("Please enter your name."); return; }
  if (!phone || phone.replace(/\D/g, "").length < 10) { alert("Please enter a valid phone number."); return; }
  if (!addr) { alert("Please enter your delivery address."); return; }
  if (!pin || pin.length !== 6) { alert("Please enter a valid 6-digit pincode."); return; }

  const orderId = "FR" + Math.random().toString(36).substr(2, 6).toUpperCase();
  orderPlaced = true;

  document.getElementById("orderId").textContent = orderId;
  document.getElementById("modalOrderId").textContent = orderId;
  document.getElementById("successModal").classList.remove("hidden");
}

function goToTracking() {
  document.getElementById("successModal").classList.add("hidden");
  showPage("tracking");
  startTracking();
  cart = [];
  updateCart();
}

// ============ ORDER TRACKING ============
function startTracking() {
  const now = new Date();
  const fmt = (d) => d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  const steps = [
    { stepEl: "step1", lineEl: null,       timeEl: "stepTime1", delay: 0,    label: "Order confirmed at " + fmt(now) },
    { stepEl: "step2", lineEl: "line1",    timeEl: "stepTime2", delay: 3000, label: "Preparing your food..." },
    { stepEl: "step3", lineEl: "line2",    timeEl: "stepTime3", delay: 7000, label: "On the way!" },
    { stepEl: "step4", lineEl: "line3",    timeEl: "stepTime4", delay: 12000, label: "Delivered!" },
  ];

  // Reset
  document.querySelectorAll(".step").forEach(s => { s.classList.remove("done", "active"); });
  document.querySelectorAll(".step-line").forEach(l => l.classList.remove("done"));
  document.getElementById("deliveredMsg").classList.add("hidden");

  const eta = new Date(now.getTime() + 30 * 60000);
  document.getElementById("etaTime").textContent = fmt(eta);

  // Assign ids to lines
  const lines = document.querySelectorAll(".step-line");
  lines.forEach((l, i) => l.id = "line" + (i + 1));

  steps.forEach((s, idx) => {
    setTimeout(() => {
      const el = document.getElementById(s.stepEl);
      el.classList.add("active");
      document.getElementById(s.timeEl).textContent = s.label;

      if (idx > 0 && steps[idx - 1].lineEl) {
        const lineEl = document.getElementById(steps[idx - 1].lineEl);
        if (lineEl) lineEl.classList.add("done");
      }

      if (idx > 0) {
        const prev = document.getElementById(steps[idx - 1].stepEl);
        prev.classList.remove("active");
        prev.classList.add("done");
      }

      if (idx === steps.length - 1) {
        setTimeout(() => {
          el.classList.remove("active");
          el.classList.add("done");
          document.getElementById("deliveredMsg").classList.remove("hidden");
        }, 2000);
      }
    }, s.delay);
  });
}