const cart = new Map();

function getMenuItems() {
  const cards = document.querySelectorAll(".menu-card");
  return Array.from(cards).map((card, index) => {
    const name = card.querySelector("h4")?.textContent.trim() || `Item ${index + 1}`;
    const priceText = card.querySelector(".price")?.textContent || "0";
    const price = Number(priceText.replace(/[^\d.]/g, "")) || 0;
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return { id, name, price, card };
  });
}

function ensureCartPanel() {
  let panel = document.getElementById("cart-panel");
  if (panel) return panel;

  const main = document.querySelector("main.container") || document.body;
  panel = document.createElement("section");
  panel.id = "cart-panel";
  panel.className = "cart-panel";
  panel.innerHTML = `
    <h3>Your Cart</h3>
    <div id="cart-items">No items added yet.</div>
    <p class="cart-total-row">Total: <strong id="cart-total">₹0</strong></p>
  `;
  main.appendChild(panel);
  return panel;
}

function addItem(item) {
  const existing = cart.get(item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.set(item.id, { id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  renderCart();
}

function updateQty(id, delta) {
  const existing = cart.get(id);
  if (!existing) return;
  const nextQty = existing.qty + delta;
  if (nextQty <= 0) {
    cart.delete(id);
  } else {
    existing.qty = nextQty;
  }
  renderCart();
}

function getCartSummary() {
  let count = 0;
  let total = 0;
  const items = [];
  for (const item of cart.values()) {
    count += item.qty;
    total += item.price * item.qty;
    items.push(item);
  }
  return { count, total, items };
}

function renderCart() {
  ensureCartPanel();
  const { count, total, items } = getCartSummary();

  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");
  const itemsEl = document.getElementById("cart-items");

  if (countEl) countEl.textContent = String(count);
  if (totalEl) totalEl.textContent = `₹${total}`;

  if (!itemsEl) return;
  if (items.length === 0) {
    itemsEl.textContent = "No items added yet.";
    return;
  }

  itemsEl.innerHTML = items
    .map(
      (item) => `
      <div class="cart-row" data-id="${item.id}">
        <span>${item.name} (₹${item.price})</span>
        <div class="qty-controls">
          <button type="button" class="qty-dec" data-id="${item.id}">-</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-inc" data-id="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function initCart() {
  const menuItems = getMenuItems();
  menuItems.forEach((item) => {
    const btn = item.card.querySelector(".btn-green");
    if (btn) {
      btn.addEventListener("click", () => addItem(item));
    }
  });

  ensureCartPanel();
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const id = target.dataset.id;
    if (!id) return;
    if (target.classList.contains("qty-inc")) updateQty(id, 1);
    if (target.classList.contains("qty-dec")) updateQty(id, -1);
  });

  window.CanteenCart = { addItem, updateQty, getCartSummary };
  renderCart();
}

document.addEventListener("DOMContentLoaded", initCart);
