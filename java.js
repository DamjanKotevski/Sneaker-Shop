// ------------------- Products (40) -------------------
function img(n){
  return `images/${n}.webp`;
}
const PRODUCTS = [
  // Nike (12)
  mk("nike-af1-07", "Air Force 1 '07", "Nike", "Classic", 115, 0, true, ["White"], img(1),
    "A clean staple with durable leather and everyday versatility.", eu([38,39,40,41,42,43,44,45]), us([6,6.5,7,8,9,10,11,12])),
  mk("nike-dunk-low", "Dunk Low", "Nike", "Retro", 125, 10, true, ["Black","White"], img(2),
    "Low-top classic with bold panels and everyday comfort.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("nike-am97", "Air Max 97", "Nike", "Lifestyle", 175, 20, true, ["White"], img(3),
    "Wave-inspired design with full-length cushioning.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("nike-am90", "Air Max 90", "Nike", "Lifestyle", 150, 0, true, ["Black"], img(4),
    "An icon with visible air and a legendary silhouette.", eu([39,40,41,42,43,44,45]), us([6.5,7,8,9,10,11,12])),
  mk("nike-peg", "Pegasus Runner", "Nike", "Running", 140, 15, true, ["Black"], img(5),
    "Daily trainer built for smooth miles and comfort.", eu([40,41,42,43,44]), us([7,8,9,10,11])),
  mk("nike-vapor", "Vapor Max", "Nike", "Lifestyle", 160, 0, false, ["Black","Green"], img(6),
    "Street-ready look with a lightweight feel.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),
  mk("nike-blazer", "Blazer Mid '77", "Nike", "Retro", 105, 25, true, ["White","Orange"], img(7),
    "Vintage hoops energy with a crisp mid-top profile.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("nike-zoomx", "Zoom Air", "Nike", "Running", 200, 10, true, ["Black"], img(8),
    "Responsive ride with a fast feel for tempo days.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("nike-cortez", "Cortez Classic", "Nike", "Classic", 95, 0, true, ["Brown"], img(9),
    "Old-school runner with a clean, timeless look.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("nike-p6000", "P-6000", "Nike", "Lifestyle", 120, 30, true, ["Blue","Silver"], img(10),
    "Retro runner vibes with breathable layering.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),
  mk("nike-sb-low", "SB Low Pro", "Nike", "Skate", 110, 0, false, ["Black","White"], img(11),
    "Skate-ready cushioning and durable overlays.", eu([40,41,42,43,44]), us([7,8,9,10,11])),
  mk("nike-react", "React Vision", "Nike", "Running", 135, 15, true, ["Black"], img(12),
    "Soft, bouncy cushioning built for everyday runs.", eu([39,40,41,42,43,44,45]), us([6.5,7,8,9,10,11,12])),

  // adidas (10)
  mk("adi-ultraboost", "Ultraboost", "adidas", "Running", 180, 10, true, ["Black"], img(13),
    "Responsive ride with knit support built for daily miles.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("adi-superstar", "Superstar", "adidas", "Classic", 100, 0, true, ["White","Black"], img(14),
    "Timeless shell-toe classic for everyday wear.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("adi-stansmith", "Stan Smith", "adidas", "Classic", 95, 20, true, ["White"], img(15),
    "Minimal tennis classic that goes with everything.", eu([38,39,40,41,42,43,44,45]), us([6,7,8,9,10,11,12])),
  mk("adi-samba", "Samba OG", "adidas", "Retro", 110, 0, false, ["Black","Gum"], img(16),
    "Iconic low-profile style with heritage roots.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),
  mk("adi-nmd", "Gazelle", "adidas", "Lifestyle", 140, 25, true, ["Black","Red"], img(17),
    "Modern street silhouette with cushy comfort.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("adi-gazelle", "Gazelle", "adidas", "Retro", 105, 0, true, ["Blue","White"], img(18),
    "Suede classic with a clean, sporty profile.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("adi-forum", "Forum Low", "adidas", "Retro", 120, 15, true, ["Blue"], img(19),
    "Court heritage with premium details.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),
  mk("adi-ozweego", "Ozweego", "adidas", "Lifestyle", 130, 10, false, ["Beige"], img(20),
    "Chunky comfort with a futuristic edge.", eu([40,41,42,43,44]), us([7,8,9,10,11])),
  mk("adi-4d", "4D Runner", "adidas", "Running", 220, 20, true, ["Grey"], img(21),
    "Lattice midsole feel with modern performance styling.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("adi-campus", "Campus 00s", "adidas", "Lifestyle", 115, 0, true, ["Grey","White"], img(22),
    "Skate-inspired bulk with soft suede comfort.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),

  // Jordan (8)
  mk("jdn-aj1", "Air Jordan 1 Retro", "Jordan", "Retro", 190, 0, true, ["Red","White","Black"], img(23),
    "Iconic high-top with premium leather and timeless color blocking.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("jdn-aj4", "Air Jordan 4", "Jordan", "Retro", 215, 10, true, ["Black","Red","Grey"], img(24),
    "Classic court silhouette with premium details.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("jdn-aj3", "Air Jordan 3", "Jordan", "Retro", 210, 0, false, ["White","Cement"], img(25),
    "Elephant print heritage with modern comfort.", eu([40,41,42,43,44]), us([7,8,9,10,11])),
  mk("jdn-aj11", "Air Jordan 11", "Jordan", "Retro", 230, 15, true, ["Black","White"], img(26),
    "Patent leather shine with a smooth ride.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("jdn-aj5", "Air Jordan 5", "Jordan", "Retro", 225, 20, true, ["Blue"], img(27),
    "Bold mid-top design with classic Jordan DNA.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("jdn-aj2", "Air Jordan 2", "Jordan", "Retro", 175, 0, true, ["White","Red"], img(28),
    "Clean premium look with retro hoops energy.", eu([40,41,42,43,44]), us([7,8,9,10,11])),
  mk("jdn-aj6", "Air Jordan 6", "Jordan", "Retro", 220, 10, false, ["Black"], img(29),
    "Iconic shape with supportive cushioning.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("jdn-aj1-low", "Air Jordan 1 Low", "Jordan", "Lifestyle", 125, 0, true, ["White","Black"], img(30),
    "Everyday low-top style with Jordan heritage.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),

  // Other brands (10)
  mk("nb-550", "New Balance 550", "New Balance", "Retro", 110, 0, true, ["White"], img(31),
    "Court-inspired silhouette with vintage hoops energy.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("nb-990", "New Balance 990", "New Balance", "Running", 200, 10, true, ["Grey"], img(32),
    "Premium comfort with a heritage running look.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
  mk("puma-rsx", "RS-X", "Puma", "Lifestyle", 120, 20, true, ["White","Multi"], img(33),
    "Bold, chunky design with modern street style.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),
  mk("asics-gel", "GEL-Lyte", "ASICS", "Running", 130, 0, true, ["Black"], img(34),
    "Cushy feel with a retro runner look.", eu([39,40,41,42,43,44]), us([6.5,7,8,9,10,11])),
  mk("converse-chuck", "Chuck Taylor High", "Converse", "Classic", 70, 0, true, ["Black","White"], img(35),
    "Iconic canvas high-top with timeless styling.", eu([36,37,38,39,40,41,42,43,44]), us([4,5,6,7,8,9,10,11])),
  mk("vans-oldskool", "Old Skool", "Vans", "Skate", 75, 15, true, ["Black","White"], img(36),
    "Skate staple with durable canvas and suede.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("reebok-clubc", "Club C 85", "Reebok", "Classic", 85, 0, false, ["White"], img(37),
    "Clean tennis classic with soft leather feel.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("puma-suede", "Suede Classic", "Puma", "Classic", 90, 0, true, ["Navy"], img(38),
    "Soft suede upper with a timeless profile.", eu([38,39,40,41,42,43,44]), us([6,7,8,9,10,11])),
  mk("asics-gt", "GT Runner", "ASICS", "Running", 145, 20, true, ["Black","Grey"], img(39),
    "Stable cushioning for long, easy runs.", eu([40,41,42,43,44,45]), us([7,8,9,10,11,12])),
];

// ------------------- DOM -------------------
const grid = document.getElementById("grid");
const statusEl = document.getElementById("status");

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");

const maxPrice = document.getElementById("maxPrice");
const maxPriceLabel = document.getElementById("maxPriceLabel");

const modal = document.getElementById("productModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

const cartDrawer = document.getElementById("cartDrawer");
const cartButton = document.getElementById("cartButton");
const closeCart = document.getElementById("closeCart");

const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkout");
const clearCartBtn = document.getElementById("clearCart");
const yearEl = document.getElementById("year");
const randomPickBtn = document.getElementById("randomPick");

// Header nav ids (must exist in index.html)
const navAll = document.getElementById("navAll");
const brandsBtn = document.getElementById("brandsBtn");
const brandsMenu = document.getElementById("brandsMenu");

// ------------------- Helpers -------------------
function formatMoney(n) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

function uniq(arr) {
  return Array.from(new Set(arr));
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

function getById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function discountedPrice(p) {
  const sale = p.salePercent || 0;
  return Math.round(p.price * (1 - sale / 100));
}

function brandFromHash() {
  const h = (location.hash || "#all").replace("#", "");
  if (h === "all" || h === "") return "All";
  if (h.startsWith("brand/")) {
    const b = decodeURIComponent(h.split("brand/")[1] || "").trim();
    return b || "All";
  }
  return "All";
}

function setActiveNav() {
  // highlight "All" only (dropdown items can be highlighted too)
  if (navAll) navAll.classList.toggle("active", state.brand === "All");

  // Highlight dropdown selected item if present
  if (brandsMenu) {
    const items = brandsMenu.querySelectorAll(".dropdown-item");
    items.forEach((a) => a.classList.remove("active"));
    const current = brandsMenu.querySelector(`[data-brand="${state.brand}"]`);
    if (current) current.classList.add("active");
  }

  // Update dropdown button label
  if (brandsBtn) {
    const label = state.brand === "All" ? "Brands" : state.brand;
    brandsBtn.textContent = `${label} ▾`;
  }
}

// ------------------- State -------------------
let cart = loadCart(); // [{ key, id, sizeSystem, size, qty }]

const state = {
  q: "",
  category: "All",
  sort: "featured",
  max: Number(maxPrice.value),
  brand: brandFromHash(), // "All" | "Nike" | "adidas" | "Jordan" | "Other"
};

// ------------------- Init Controls -------------------
function initControls() {
  const categories = ["All", ...uniq(PRODUCTS.map((p) => p.category))];
  categorySelect.innerHTML = categories
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");

  const sorts = [
    { key: "featured", label: "Featured" },
    { key: "price_asc", label: "Price: Low → High" },
    { key: "price_desc", label: "Price: High → Low" },
    { key: "rating_desc", label: "Rating: High → Low" },
  ];
  sortSelect.innerHTML = sorts
    .map((s) => `<option value="${s.key}">${s.label}</option>`)
    .join("");

  maxPriceLabel.textContent = `(${formatMoney(state.max)})`;
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  setActiveNav();
}

// ------------------- Filtering + Sorting -------------------
function matchesBrand(p) {
  if (state.brand === "All") return true;
  if (state.brand === "Other") return !["Nike", "adidas", "Jordan"].includes(p.brand);
  return p.brand === state.brand;
}

function getFilteredProducts() {
  const q = state.q.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    const okBrand = matchesBrand(p);
    const okCategory = state.category === "All" || p.category === state.category;
    const okPrice = discountedPrice(p) <= state.max;

    const haystack = `${p.name} ${p.brand} ${p.category} ${p.colors.join(" ")}`.toLowerCase();
    const okQuery = !q || haystack.includes(q);

    return okBrand && okCategory && okPrice && okQuery;
  });

  switch (state.sort) {
    case "price_asc":
      list.sort((a, b) => discountedPrice(a) - discountedPrice(b));
      break;
    case "price_desc":
      list.sort((a, b) => discountedPrice(b) - discountedPrice(a));
      break;
    case "rating_desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return list;
}

// ------------------- Render Grid -------------------
function render() {
  const list = getFilteredProducts();
  const brandLabel = state.brand === "All" ? "All brands" : state.brand;
  statusEl.textContent = `${list.length} sneaker${list.length === 1 ? "" : "s"} • ${brandLabel}`;

  grid.innerHTML = list
    .map((p) => {
      const final = discountedPrice(p);
      const hasSale = (p.salePercent || 0) > 0;

      return `
      <article class="card">
        <div class="img" style="background-image:url('${p.image}')">
          ${hasSale ? `<div class="badge sale">SALE ${p.salePercent}%</div>` : ``}
          ${!p.inStock ? `<div class="badge sold">SOLD OUT</div>` : ``}
          ${!p.inStock ? `<div class="sold-overlay">Sold Out</div>` : ``}
        </div>

        <div class="body">
          <div class="row-between">
            <div>
              <div class="title">${p.name}</div>
              <div class="meta">${p.brand} • ${p.category} • ⭐ ${p.rating}</div>
            </div>

            <div class="price">
              ${hasSale ? `<small>${formatMoney(p.price)}</small>` : ``}
              ${formatMoney(final)}
            </div>
          </div>

          <div class="tags">
            ${p.colors.slice(0, 3).map((c) => `<span class="tag">${c}</span>`).join("")}
            <span class="tag">${p.inStock ? "In Stock" : "Sold Out"}</span>
          </div>

          <div class="actions">
            <button class="btn btn-ghost" data-view="${p.id}">View</button>
            <button class="btn btn-primary" data-add="${p.id}" ${p.inStock ? "" : "disabled"}>
              ${p.inStock ? "Add" : "Sold Out"}
            </button>
          </div>
        </div>
      </article>
      `;
    })
    .join("");
}

// ------------------- Modal -------------------
function openModal(product) {
  const hasSale = (product.salePercent || 0) > 0;
  const final = discountedPrice(product);

  const euOptions = product.sizesEU.map((s) => `<option value="${s}">${s}</option>`).join("");
  const usOptions = product.sizesUS.map((s) => `<option value="${s}">${s}</option>`).join("");

  modalContent.innerHTML = `
    <div class="modal-img" style="background-image:url('${product.image}')">
      ${hasSale ? `<div class="badge sale">SALE ${product.salePercent}%</div>` : ``}
      ${!product.inStock ? `<div class="badge sold">SOLD OUT</div>` : ``}
      ${!product.inStock ? `<div class="sold-overlay">Sold Out</div>` : ``}
    </div>

    <div class="modal-body">
      <h2>${product.name}</h2>
      <div class="meta">${product.brand} • ${product.category} • ⭐ ${product.rating}</div>
      <p>${product.desc}</p>

      <div class="kv">
        <div class="box">
          <div class="k">Price</div>
          <div class="v">
            ${hasSale ? `<span style="text-decoration:line-through; color:rgba(159,176,199,.9); font-weight:700; margin-right:8px;">${formatMoney(product.price)}</span>` : ``}
            ${formatMoney(final)}
          </div>
        </div>
        <div class="box">
          <div class="k">Stock</div>
          <div class="v">${product.inStock ? "In Stock" : "Sold Out"}</div>
        </div>
      </div>

      <div class="size-row">
        <select id="sizeSystem" class="input" style="max-width:140px;">
          <option value="EU">EU</option>
          <option value="US">US</option>
        </select>

        <select id="sizeValue" class="input" style="flex:1;">
          ${euOptions}
        </select>
      </div>
      <div class="size-hint">Pick a size, then add to cart.</div>

      <div class="actions">
        <button class="btn btn-primary" id="modalAdd" ${product.inStock ? "" : "disabled"}>
          ${product.inStock ? "Add to cart" : "Sold Out"}
        </button>
        <button class="btn btn-ghost" id="modalClose2">Close</button>
      </div>
    </div>
  `;

  const sizeSystem = modalContent.querySelector("#sizeSystem");
  const sizeValue = modalContent.querySelector("#sizeValue");

  sizeSystem.addEventListener("change", () => {
    sizeValue.innerHTML = (sizeSystem.value === "EU") ? euOptions : usOptions;
  });

  modalContent.querySelector("#modalAdd").addEventListener("click", () => {
    if (!product.inStock) return;
    addToCart(product.id, sizeSystem.value, sizeValue.value, 1);
    closeProductModal();
    openCart();
  });

  modalBackdrop.classList.remove("hidden");
  if (!modal.open) modal.showModal();
}

function closeProductModal() {
  modalBackdrop.classList.add("hidden");
  if (modal.open) modal.close();
}

// ------------------- Cart -------------------
function cartKey(id, sizeSystem, size) {
  return `${id}__${sizeSystem}__${size}`;
}

function addToCart(id, sizeSystem, size, qty = 1) {
  const p = getById(id);
  if (!p || !p.inStock) return;

  const key = cartKey(id, sizeSystem, size);
  const found = cart.find((x) => x.key === key);
  if (found) found.qty += qty;
  else cart.push({ key, id, sizeSystem, size, qty });

  saveCart(cart);
  updateCartCount();
  renderCart();
}

function removeFromCart(key) {
  cart = cart.filter((x) => x.key !== key);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function setQty(key, qty) {
  const item = cart.find((x) => x.key === key);
  if (!item) return;
  item.qty = Math.max(1, qty);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function calcTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const p = getById(item.id);
    return sum + (p ? discountedPrice(p) * item.qty : 0);
  }, 0);

  const shipping = subtotal === 0 ? 0 : subtotal >= 250 ? 0 : 10;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

function renderCart() {
  if (!cart.length) {
    cartItemsEl.innerHTML = `<div class="status">Your cart is empty. Add some sneakers 🔥</div>`;
  } else {
    cartItemsEl.innerHTML = cart
      .map((item) => {
        const p = getById(item.id);
        if (!p) return "";
        const line = discountedPrice(p) * item.qty;

        return `
          <div class="cart-item">
            <div class="cart-thumb" style="background-image:url('${p.image}')"></div>
            <div>
              <div class="cart-name">${p.name}</div>
              <div class="cart-meta">${p.brand} • Size ${item.sizeSystem} ${item.size} • ${formatMoney(discountedPrice(p))}</div>
              <div class="qty">
                <button data-dec="${item.key}" aria-label="Decrease">−</button>
                <strong>${item.qty}</strong>
                <button data-inc="${item.key}" aria-label="Increase">+</button>
                <button class="btn btn-ghost" data-remove="${item.key}" style="margin-left:auto; padding:6px 10px;">
                  Remove
                </button>
              </div>
            </div>
            <div style="font-weight:900;">${formatMoney(line)}</div>
          </div>
        `;
      })
      .join("");
  }

  const { subtotal, shipping, total } = calcTotals();
  subtotalEl.textContent = formatMoney(subtotal);
  shippingEl.textContent = formatMoney(shipping);
  totalEl.textContent = formatMoney(total);
}

function updateCartCount() {
  const count = cart.reduce((sum, x) => sum + x.qty, 0);
  cartCount.textContent = count;
}

function openCart() {
  cartDrawer.classList.remove("hidden");
  modalBackdrop.classList.remove("hidden");
  renderCart();
}

function closeCartDrawer() {
  cartDrawer.classList.add("hidden");
  if (!modal.open) modalBackdrop.classList.add("hidden");
}

// ------------------- Events -------------------
initControls();
render();
updateCartCount();

grid.addEventListener("click", (e) => {
  const viewId = e.target.closest("[data-view]")?.getAttribute("data-view");
  const addId = e.target.closest("[data-add]")?.getAttribute("data-add");

  if (viewId) {
    const product = getById(viewId);
    if (product) openModal(product);
  }

  // For card Add -> open modal to pick size
  if (addId) {
    const product = getById(addId);
    if (product) openModal(product);
  }
});

document.addEventListener("click", (e) => {
  if (e.target?.id === "modalClose2") closeProductModal();

  const inc = e.target.closest("[data-inc]")?.getAttribute("data-inc");
  const dec = e.target.closest("[data-dec]")?.getAttribute("data-dec");
  const rem = e.target.closest("[data-remove]")?.getAttribute("data-remove");

  if (inc) setQty(inc, (cart.find((x) => x.key === inc)?.qty || 1) + 1);
  if (dec) setQty(dec, (cart.find((x) => x.key === dec)?.qty || 1) - 1);
  if (rem) removeFromCart(rem);

  if (e.target === modalBackdrop && !modal.open) closeCartDrawer();
});

searchInput.addEventListener("input", () => {
  state.q = searchInput.value;
  render();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  state.q = "";
  render();
});

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  render();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

maxPrice.addEventListener("input", () => {
  state.max = Number(maxPrice.value);
  maxPriceLabel.textContent = `(${formatMoney(state.max)})`;
  render();
});

closeModal.addEventListener("click", closeProductModal);

modalBackdrop.addEventListener("click", () => {
  if (modal.open) closeProductModal();
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);

checkoutBtn.addEventListener("click", () => {
  const { total } = calcTotals();
  if (total === 0) return alert("Your cart is empty.");
  alert(`Demo checkout: Total ${formatMoney(total)}. (No payment processed)`);
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveCart(cart);
  updateCartCount();
  renderCart();
});

randomPickBtn.addEventListener("click", () => {
  const list = getFilteredProducts().filter((p) => p.inStock);
  if (!list.length) return;
  const pick = list[Math.floor(Math.random() * list.length)];
  openModal(pick);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal.open) closeProductModal();
    else closeCartDrawer();
  }
});

// ------------------- Brand pages via hash -------------------
function applyBrandFromHash() {
  state.brand = brandFromHash();
  setActiveNav();
  render();
}

window.addEventListener("hashchange", applyBrandFromHash);
applyBrandFromHash();

// ------------------- Brands dropdown toggle -------------------
(function setupBrandsDropdown() {
  if (!brandsBtn || !brandsMenu) return;

  const dropdown = brandsBtn.closest(".dropdown") || brandsBtn.parentElement;

  brandsBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dropdown.classList.toggle("open");
  });

  // close when clicking outside
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) dropdown.classList.remove("open");
  });

  // close after selecting an item
  brandsMenu.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    dropdown.classList.remove("open");
  });
})();

// ------------------- Product builder helpers (keep if your PRODUCTS uses mk/eu/us/img) -------------------
function mk(id, name, brand, category, price, salePercent, inStock, colors, image, desc, sizesEU, sizesUS) {
  return {
    id, name, brand, category, price,
    salePercent, inStock,
    rating: rndRating(),
    colors,
    image,
    desc,
    sizesEU, sizesUS,
  };
}

function rndRating() {
  return Math.round((4.1 + Math.random() * 0.8) * 10) / 10; // 4.1 - 4.9
}

function eu(arr) { return arr; }
function us(arr) { return arr; }

// IMPORTANT: keep YOUR img(n) function above if you already changed it for local images.
// If you don't have one, uncomment ONE of these options:

// Option 1 (local mixed, you choose extension by renaming):
// function img(n){ return `images/${n}.webp`; } // or .jpg

// Option 2 (if you want to force JPG):
// function img(n){ return `images/${n}.jpg`; }

// Option 3 (if you want to force WEBP):
// function img(n){ return `images/${n}.webp`; }
