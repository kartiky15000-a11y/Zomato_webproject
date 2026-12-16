// app.js: shared logic for all pages. Requires data.js to be loaded first.

/* ---------- Storage ---------- */
const KEYS = { cart: "zc_cart", orders: "zc_orders", city: "zc_city", coupon: "zc_coupon", users: "zc_users", session: "zc_session" };

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("Your browser blocked saving data");
    return false;
  }
}

/* ---------- Helpers ---------- */
const $ = (selector) => document.querySelector(selector);
const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;
const findRestaurant = (id) => RESTAURANTS.find((r) => r.id === Number(id));

const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const vegIcon = (isVeg) => {
  const label = isVeg ? "Veg" : "Non-veg";
  return `<span class="veg-icon ${isVeg ? "" : "non-veg"}" role="img" aria-label="${label}" title="${label}"></span>`;
};

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 2500);
}

// Swap any broken image for the fallback graphic
document.addEventListener("error", (event) => {
  const el = event.target;
  if (el.tagName === "IMG" && el.src !== FALLBACK_IMAGE) el.src = FALLBACK_IMAGE;
}, true);

/* ---------- Cart ---------- */
// The cart maps dish id to quantity, so it can hold dishes from any restaurant
const getCart = () => ({ items: load(KEYS.cart, {}).items ?? {} });

// Cart entries joined with their dish and restaurant details, grouped by restaurant
function getCartLines(cart = getCart()) {
  return RESTAURANTS.flatMap((r) => r.menu
    .filter((d) => cart.items[d.id] > 0)
    .map((d) => ({ ...d, qty: cart.items[d.id], restaurantId: r.id, restaurantName: r.name })));
}

function changeQty(dishId, delta) {
  const cart = getCart();
  const qty = Math.min((cart.items[dishId] || 0) + delta, 20);
  if (qty > 0) cart.items[dishId] = qty;
  else delete cart.items[dishId];
  save(KEYS.cart, cart);
  updateBadge();
}

function updateBadge() {
  $("#cart-count").textContent = getCartLines().reduce((sum, line) => sum + line.qty, 0);
}

const qtyControl = (id, qty, name) => `
  <div class="qty-control">
    <button type="button" data-id="${id}" data-delta="-1" aria-label="Remove one ${name}">−</button>
    <span>${qty}</span>
    <button type="button" data-id="${id}" data-delta="1" aria-label="Add one ${name}">+</button>
  </div>`;

// Handles clicks on every Add, + and − button inside a container
function bindQtyButtons(container, render) {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-delta]");
    if (!button) return;
    const { id, delta } = button.dataset;
    changeQty(Number(id), Number(delta));
    render();
    container.querySelector(`button[data-id="${id}"][data-delta="${delta}"]`)?.focus();
  });
}

/* ---------- Shared templates ---------- */
const restaurantCard = (r) => `
  <a class="card" href="restaurant.html?id=${r.id}">
    <img class="card-img" src="${r.image}" alt="${r.name}" loading="lazy">
    <div class="card-body">
      <div class="card-row">
        <h3>${r.name}</h3>
        <span class="rating">${r.rating.toFixed(1)} ★</span>
      </div>
      <div class="card-row muted">
        <span>${r.cuisines.join(", ")}</span>
        <span>${rupees(r.costForTwo)} for two</span>
      </div>
      <div class="card-row muted">
        <span>${r.address}</span>
        <span><i class="fa-regular fa-clock"></i> ${r.deliveryTime} min</span>
      </div>
    </div>
  </a>`;

const menuItem = (d, qty, from = "") => `
  <article class="menu-item">
    <div>
      ${vegIcon(d.isVeg)}
      <h3>${d.name}</h3>
      ${from}
      <strong>${rupees(d.price)}</strong>
      <p class="muted">${d.description}</p>
    </div>
    <div class="menu-thumb">
      <img src="${d.image}" alt="${d.name}" loading="lazy">
      ${qty ? qtyControl(d.id, qty, d.name)
        : `<button type="button" class="add-btn" data-id="${d.id}" data-delta="1">Add</button>`}
    </div>
  </article>`;

const emptyState = (title, text) => `
  <div class="empty-state">
    <i class="fa-solid fa-utensils"></i>
    <h3>${title}</h3>
    <p class="muted">${text}</p>
  </div>`;

/* ---------- Home page ---------- */
// The city dropdown used on the home and search pages
function initCitySelect(onChange) {
  const select = $("#location-select");
  const saved = load(KEYS.city, CITIES[0]);
  select.innerHTML = CITIES.map((c) => `<option>${c}</option>`).join("");
  select.value = CITIES.includes(saved) ? saved : CITIES[0];
  select.addEventListener("change", () => {
    save(KEYS.city, select.value);
    onChange();
  });
  return select;
}

function initHome() {
  const state = { cuisine: null, filters: new Set() };
  const select = initCitySelect(() => render());

  $("#search-input").addEventListener("keydown", (event) => {
    const query = event.target.value.trim();
    if (event.key === "Enter" && query) location.href = `search.html?q=${encodeURIComponent(query)}`;
  });

  $("#cuisine-list").innerHTML = CATEGORIES.map((c) => `
    <button type="button" class="cuisine" data-cuisine="${c.name}" aria-pressed="false">
      <img src="${c.image}" alt="">
      <span>${c.name}</span>
    </button>`).join("");

  const matches = (r) =>
    r.cities.includes(select.value)
    && (!state.cuisine || r.cuisines.includes(state.cuisine))
    && (!state.filters.has("rating") || r.rating >= 4)
    && (!state.filters.has("veg") || r.pureVeg)
    && (!state.filters.has("fast") || r.deliveryTime <= 30);

  const render = () => {
    const list = RESTAURANTS.filter(matches);
    $("#results-title").textContent = `${list.length} ${list.length === 1 ? "restaurant" : "restaurants"} in ${select.value}`;
    $("#restaurant-grid").innerHTML = list.map(restaurantCard).join("")
      || emptyState("No restaurants match", "Turn off a filter or pick another cuisine.");
  };

  $("#cuisine-list").addEventListener("click", (event) => {
    const button = event.target.closest(".cuisine");
    if (!button) return;
    const name = button.dataset.cuisine;
    state.cuisine = state.cuisine === name ? null : name;
    document.querySelectorAll(".cuisine").forEach((b) => {
      const active = b.dataset.cuisine === state.cuisine;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active);
    });
    render();
  });

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.filter;
      const active = !state.filters.has(key);
      if (active) state.filters.add(key);
      else state.filters.delete(key);
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active);
      render();
    });
  });

  render();
  return render;
}

/* ---------- Restaurant page ---------- */
function initRestaurant() {
  const restaurant = findRestaurant(new URLSearchParams(location.search).get("id"));

  if (!restaurant) {
    $("#menu-section").hidden = true;
    $("#restaurant-details").innerHTML = `
      <div class="empty-state">
        <h2>Restaurant not found</h2>
        <a href="index.html" class="btn">Back to home</a>
      </div>`;
    return;
  }

  document.title = `${restaurant.name} | Zomato Clone`;
  $("#restaurant-details").innerHTML = `
    <img class="restaurant-banner" src="${restaurant.image}" alt="${restaurant.name}">
    <div class="restaurant-info">
      <h1>${restaurant.name}</h1>
      <div class="tags">${restaurant.cuisines.map((c) => `<span class="tag">${c}</span>`).join("")}</div>
      <span class="rating">${restaurant.rating.toFixed(1)} ★</span>
      <p class="muted">${restaurant.address}. Delivery in ${restaurant.deliveryTime} min. ${rupees(restaurant.costForTwo)} for two.</p>
    </div>`;

  const render = () => {
    const { items } = getCart();
    $("#menu-list").innerHTML = restaurant.menu.map((d) => menuItem(d, items[d.id])).join("");
    $("#view-cart-bar").hidden = getCartLines().length === 0;
  };

  bindQtyButtons($("#menu-list"), render);
  render();
  return render;
}

/* ---------- Search page ---------- */
function initSearch() {
  const input = $("#search-input");
  input.value = new URLSearchParams(location.search).get("q") ?? "";
  const select = initCitySelect(() => render());

  const render = () => {
    const query = input.value.trim().toLowerCase();
    const has = (text) => text.toLowerCase().includes(query);
    const local = query ? RESTAURANTS.filter((r) => r.cities.includes(select.value)) : [];
    const restaurants = local.filter((r) => [r.name, ...r.cuisines, ...r.menu.map((d) => d.name)].some(has));
    const { items } = getCart();
    const dishes = local.flatMap((r) => r.menu.filter((d) => has(d.name)).map((d) =>
      menuItem(d, items[d.id], `<p><a class="link" href="restaurant.html?id=${r.id}">${r.name}</a></p>`)));

    $("#search-title").textContent = query
      ? `Results for “${input.value.trim()}” in ${select.value}`
      : "Search for food";
    $("#search-restaurants").innerHTML = restaurants.map(restaurantCard).join("")
      || (query ? emptyState("Nothing found", "Try another dish, cuisine or city.")
        : emptyState("What would you like to eat?", "Type a restaurant, cuisine or dish above."));
    $("#dish-section").hidden = dishes.length === 0;
    $("#search-dishes").innerHTML = dishes.join("");
  };

  input.addEventListener("input", () => {
    // Keep the query in the URL so Back returns to the same results
    history.replaceState(null, "", `?q=${encodeURIComponent(input.value)}`);
    render();
  });

  bindQtyButtons($("#search-dishes"), render);
  render();
  return render;
}

/* ---------- Cart page ---------- */
function getBill(lines) {
  const { gstRate, deliveryFee, coupon } = PRICING;
  const itemTotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const applied = load(KEYS.coupon, "") === coupon.code;
  const discount = applied
    ? Math.min(Math.round(itemTotal * coupon.percent / 100), coupon.maxDiscount)
    : 0;
  const gst = Math.round(itemTotal * gstRate * 100) / 100;
  const total = Math.round(itemTotal + gst + deliveryFee - discount);
  return { itemTotal, gst, deliveryFee, discount, total };
}

function initCart() {
  const message = $("#coupon-message");

  const showMessage = (text, type) => {
    message.textContent = text;
    message.className = `message ${type}`;
  };

  const render = () => {
    const cart = getCart();
    const lines = getCartLines(cart);
    $("#cart-empty").hidden = lines.length > 0;
    $("#cart-content").hidden = lines.length === 0;
    if (!lines.length) return;

    $("#cart-items").innerHTML = lines.map((l, i) => `
      ${l.restaurantId !== lines[i - 1]?.restaurantId ? `<h3 class="group-title">${l.restaurantName}</h3>` : ""}
      <div class="cart-item">
        <div>${vegIcon(l.isVeg)} ${l.name}<div class="muted">${rupees(l.price)} each</div></div>
        ${qtyControl(l.id, l.qty, l.name)}
        <span>${rupees(l.price * l.qty)}</span>
      </div>`).join("");

    const bill = getBill(lines);
    const row = (label, value, extra = "") =>
      `<div class="bill-row ${extra}"><span>${label}</span><span>${value}</span></div>`;
    $("#bill-summary").innerHTML =
      row("Item total", rupees(bill.itemTotal)) +
      row("GST (5%)", rupees(bill.gst)) +
      row("Delivery fee", rupees(bill.deliveryFee)) +
      (bill.discount ? row("Coupon discount", `−${rupees(bill.discount)}`, "discount") : "") +
      row("To pay (rounded)", rupees(bill.total), "bill-total");

    if (bill.discount) {
      $("#coupon-input").value = PRICING.coupon.code;
      showMessage(`${PRICING.coupon.code} applied. You save ${rupees(bill.discount)}.`, "success");
    }
  };

  $("#apply-coupon").addEventListener("click", () => {
    const code = $("#coupon-input").value.trim().toUpperCase();
    if (code === PRICING.coupon.code) {
      save(KEYS.coupon, code);
    } else {
      save(KEYS.coupon, "");
      showMessage(code ? "That coupon code isn't valid." : "Enter a coupon code first.", "error");
    }
    render();
  });

  $("#address-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const address = Object.fromEntries(new FormData(form));
    Object.keys(address).forEach((key) => (address[key] = address[key].trim()));

    if (address.name.length < 2 || address.address.length < 10) {
      showToast("Enter your full name and complete address");
      return;
    }

    const cart = getCart();
    const lines = getCartLines(cart);
    if (!lines.length) return render();

    const order = {
      id: "ZC" + Date.now().toString(36).toUpperCase(),
      placedAt: Date.now(),
      items: lines.map(({ id, name, qty, price }) => ({ id, name, qty, price })),
      total: getBill(lines).total,
      address
    };

    if (!save(KEYS.orders, [order, ...load(KEYS.orders, [])])) return;
    save(KEYS.cart, { items: {} });
    save(KEYS.coupon, "");
    location.href = `orders.html?placed=${order.id}`;
  });

  bindQtyButtons($("#cart-items"), render);
  render();
  return render;
}

/* ---------- Orders page ---------- */
// Status is simulated from the time passed since the order was placed
function getStatus(placedAt) {
  const minutes = (Date.now() - placedAt) / 60000;
  if (minutes < 1) return { label: "Preparing", css: "preparing" };
  if (minutes < 3) return { label: "On the way", css: "on-the-way" };
  return { label: "Delivered", css: "delivered" };
}

// Names of the restaurants that the ordered dishes came from
function getRestaurantNames(items) {
  const ids = new Set(items.map((i) => i.id));
  return RESTAURANTS
    .filter((r) => r.menu.some((d) => ids.has(d.id)))
    .map((r) => r.name)
    .join(", ");
}

function initOrders() {
  const placedId = new URLSearchParams(location.search).get("placed");

  const render = () => {
    const orders = load(KEYS.orders, []);
    $("#orders-empty").hidden = orders.length > 0;
    $("#clear-history").hidden = orders.length === 0;

    if (orders.some((o) => o.id === placedId)) {
      $("#order-message").hidden = false;
      $("#order-message").textContent = `Order ${placedId} placed successfully.`;
    } else {
      $("#order-message").hidden = true;
    }

    $("#orders-list").innerHTML = orders.map((o) => {
      const status = getStatus(o.placedAt);
      const date = new Date(o.placedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
      return `
        <article class="order-card">
          <div class="card-row">
            <h3>${getRestaurantNames(o.items)}</h3>
            <span class="status ${status.css}">${status.label}</span>
          </div>
          <p class="muted">Order ${escapeHTML(o.id)}, ${date}</p>
          <ul>${o.items.map((i) => `<li>${i.qty} × ${escapeHTML(i.name)}</li>`).join("")}</ul>
          <p class="muted">Deliver to: ${escapeHTML(o.address.name)}, ${escapeHTML(o.address.address)}, ${escapeHTML(o.address.pincode)}</p>
          <div class="card-row">
            <strong>Total: ${rupees(o.total)}</strong>
            <button type="button" class="btn btn-outline" data-reorder="${escapeHTML(o.id)}">Reorder</button>
          </div>
        </article>`;
    }).join("");
  };

  $("#orders-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-reorder]");
    if (!button) return;
    const order = load(KEYS.orders, []).find((o) => o.id === button.dataset.reorder);
    if (!order) return;

    // Reorder adds to whatever is already in the cart
    const cart = getCart();
    order.items.forEach((i) => (cart.items[i.id] = Math.min((cart.items[i.id] || 0) + i.qty, 20)));
    if (save(KEYS.cart, cart)) location.href = "cart.html";
  });

  $("#clear-history").addEventListener("click", () => {
    if (!confirm("Delete your entire order history?")) return;
    save(KEYS.orders, []);
    render();
  });

  render();
  setInterval(render, 15000);
  return render;
}

/* ---------- Login and sign up ---------- */
// Demo only: accounts live in this browser's localStorage, with no server
const getUsers = () => load(KEYS.users, []);
const getCurrentUser = () => getUsers().find((u) => u.email === load(KEYS.session, null));

async function hashPassword(email, password) {
  const bytes = new TextEncoder().encode(`${email}:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

function startSession(email) {
  if (save(KEYS.session, email)) location.href = "index.html";
}

function initSignup() {
  $("#signup-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const name = data.get("name").trim();
    const email = data.get("email").trim().toLowerCase();
    const password = data.get("password");
    const fail = (text) => ($("#auth-message").textContent = text);

    if (name.length < 2) return fail("Enter your full name.");
    if (password !== data.get("confirm")) return fail("Passwords don't match.");
    if (getUsers().some((u) => u.email === email)) return fail("This email already has an account. Log in instead.");

    const passwordHash = await hashPassword(email, password);
    if (save(KEYS.users, [...getUsers(), { name, email, passwordHash }])) startSession(email);
  });
}

function initLogin() {
  $("#login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const email = data.get("email").trim().toLowerCase();
    const passwordHash = await hashPassword(email, data.get("password"));
    const user = getUsers().find((u) => u.email === email && u.passwordHash === passwordHash);

    if (user) startSession(user.email);
    else $("#auth-message").textContent = "Wrong email or password.";
  });
}

// Shows "Log in", or the user's name and "Log out", in every header
function updateNav() {
  document.querySelectorAll(".auth-item").forEach((el) => el.remove());
  const nav = $(".nav-links");
  const user = getCurrentUser();

  if (!user) {
    nav.insertAdjacentHTML("beforeend", '<a href="login.html" class="auth-item">Log in</a>');
    return;
  }
  nav.insertAdjacentHTML("beforeend",
    `<span class="auth-item">Hi, ${escapeHTML(user.name.split(" ")[0])}</span>
     <button type="button" class="auth-item link">Log out</button>`);
  nav.querySelector("button.auth-item").addEventListener("click", () => {
    save(KEYS.session, null);
    updateNav();
    showToast("Logged out");
  });
}

// Back button on every page except home
function addBackButton() {
  if (document.body.dataset.page === "home") return;
  $("main").insertAdjacentHTML("afterbegin",
    '<button type="button" class="back-btn"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back</button>');
  $(".back-btn").addEventListener("click", () => {
    if (history.length > 1) history.back();
    else location.href = "index.html";
  });
}

/* ---------- Start ---------- */
const PAGES = { home: initHome, restaurant: initRestaurant, cart: initCart, orders: initOrders, login: initLogin, signup: initSignup, search: initSearch };
const refreshPage = PAGES[document.body.dataset.page]?.();
updateBadge();
updateNav();
addBackButton();

// Keep the page current after using Back, or after changes in another tab
const refresh = () => {
  updateBadge();
  updateNav();
  refreshPage?.();
};
window.addEventListener("pageshow", (event) => event.persisted && refresh());
window.addEventListener("storage", refresh);