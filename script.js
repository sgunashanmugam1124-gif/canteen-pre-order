(() => {
  const ALLOWED_SLOTS = [
    "Break Time (10:30 AM - 10:45 AM)",
    "Lunch Time (12:45 PM - 01:15 PM)",
    "Evening Break Time (04:15 PM - 04:30 PM)"
  ];

  const cart = [];

  function getCartSummary() {
    let count = 0;
    let total = 0;
    for (const item of cart) {
      count += item.qty;
      total += item.qty * item.price;
    }
    return {
      count,
      total,
      items: cart.map((item) => ({ ...item }))
    };
  }

  function clearCart() {
    cart.length = 0;
    renderCart();
  }

  function renderCart() {
    const { count, total } = getCartSummary();

    const badgeCountEl = document.getElementById("cart-count");
    if (badgeCountEl) {
      badgeCountEl.textContent = String(count);
    }

    const menuSection = document.querySelector(".menu-section");
    let cartPanel = document.getElementById("cart-panel");

    if (!cartPanel && menuSection) {
      cartPanel = document.createElement("section");
      cartPanel.id = "cart-panel";
      cartPanel.className = "cart-panel";
      menuSection.insertAdjacentElement("afterend", cartPanel);
    }

    if (!cartPanel) return;

    if (cart.length === 0) {
      cartPanel.innerHTML = `
        <h3>Your Cart</h3>
        <p class="empty-msg">Your cart is empty. Click <strong>Add</strong> on any menu item.</p>
        <div class="cart-total-row">Total: <strong>₹0</strong></div>
      `;
      return;
    }

    const rowsHtml = cart
      .map(
        (item, index) => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <div>₹${item.price} each</div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-dec" data-index="${index}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-inc" data-index="${index}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join("");

    cartPanel.innerHTML = `
      <h3>Your Cart</h3>
      ${rowsHtml}
      <div class="cart-total-row">Total: <strong>₹${total}</strong></div>
    `;
  }

  function addItem(newItem) {
    const name = String(newItem.name || "").trim();
    const price = Number(newItem.price) || 0;
    if (!name || price <= 0) return;

    const existing = cart.find((i) => i.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    renderCart();
  }

  function setupMenuAddButtons() {
    const cards = document.querySelectorAll(".menu-card");
    cards.forEach((card) => {
      const btn = card.querySelector("button");
      if (!btn) return;

      btn.addEventListener("click", () => {
        const nameEl = card.querySelector("h4, h3");
        const priceEl = card.querySelector(".price");
        const name = nameEl ? nameEl.textContent.trim() : "Item";
        const rawPrice = priceEl ? priceEl.textContent : "0";
        const price = Number(String(rawPrice).replace(/[^\d.]/g, "")) || 0;
        addItem({ name, price });
      });
    });
  }

  function setupCartControls() {
    document.addEventListener("click", (event) => {
      const decBtn = event.target.closest(".qty-dec");
      const incBtn = event.target.closest(".qty-inc");

      if (decBtn) {
        const idx = Number(decBtn.dataset.index);
        if (cart[idx]) {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) {
            cart.splice(idx, 1);
          }
          renderCart();
        }
      }

      if (incBtn) {
        const idx = Number(incBtn.dataset.index);
        if (cart[idx]) {
          cart[idx].qty += 1;
          renderCart();
        }
      }
    });
  }

  function setupSlotRestriction() {
    const slotSelect = document.getElementById("pickup-slot");
    if (!slotSelect) return;

    slotSelect.innerHTML = `<option value="">Select allowed slot</option>`;
    ALLOWED_SLOTS.forEach((slot) => {
      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = slot;
      slotSelect.appendChild(opt);
    });

    const preorderSection = document.getElementById("preorder-section");
    if (preorderSection && !document.getElementById("slot-rule-note")) {
      const note = document.createElement("p");
      note.id = "slot-rule-note";
      note.style.fontSize = "0.85rem";
      note.style.marginBottom = "10px";
      note.textContent =
        "Pre-orders are allowed only during Break Time, Lunch Time, and Evening Break Time.";
      const form = document.getElementById("preorder-form");
      if (form) {
        preorderSection.insertBefore(note, form);
      }
    }
  }

  window.CanteenCart = {
    addItem,
    clearCart,
    getCartSummary
  };

  document.addEventListener("DOMContentLoaded", () => {
    setupMenuAddButtons();
    setupCartControls();
    setupSlotRestriction();
    renderCart();
  });
})();



