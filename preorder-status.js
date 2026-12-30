(() => {
  const ORDERS_KEY = "greenleaf_canteen_orders_v1";
  const ALLOWED_SLOTS = [
    "Break Time (10:30 AM - 10:45 AM)",
    "Lunch Time (12:45 PM - 01:15 PM)",
    "Evening Break Time (04:15 PM - 04:30 PM)"
  ];
  let tokenBase = 100;

  function loadOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveOrders(orders) {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }

  function createToken(orders) {
    const highest = orders.reduce((max, order) => {
      const num = Number(String(order.token || "").replace(/\D/g, "")) || 0;
      return Math.max(max, num);
    }, tokenBase);
    tokenBase = highest + 1;
    return `TKN-${tokenBase}`;
  }

  function readCartSnapshot() {
    const api = window.CanteenCart;
    if (api && typeof api.getCartSummary === "function") {
      return api.getCartSummary();
    }
    const countText = document.getElementById("cart-count")?.textContent || "0";
    const totalText = document.getElementById("cart-total")?.textContent || "0";
    return {
      count: Number(countText.replace(/\D/g, "")) || 0,
      total: Number(totalText.replace(/[^\d.]/g, "")) || 0,
      items: [],
    };
  }

  function renderHistory() {
    const listEl = document.getElementById("order-history-list");
    if (!listEl) return;

    const orders = loadOrders();
    if (orders.length === 0) {
      listEl.innerHTML = `<p class="empty-msg">No pre-orders placed yet.</p>`;
      return;
    }

    listEl.innerHTML = orders
      .map((order) => {
        const itemsLabel =
          order.items && order.items.length > 0
            ? order.items.map((i) => `${i.name} x${i.qty}`).join(", ")
            : `${order.itemCount || 1} item(s)`;

        return `
          <article class="order-card">
            <div class="order-card-top">
              <strong>Token: ${order.token}</strong>
              <span class="status-pill">${order.status}</span>
            </div>
            <p><strong>Student:</strong> ${order.studentName} | <strong>Roll No:</strong> ${order.studentRoll} | <strong>ID Card:</strong> ${order.studentId}</p>
            <p><strong>Pickup Slot:</strong> ${order.pickupSlot} | <strong>Total:</strong> ₹${order.total}</p>
            <p class="order-items-text">Items: ${itemsLabel}</p>
          </article>
        `;
      })
      .join("");
  }

  function showConfirmation(order) {
    const box = document.getElementById("order-confirmation");
    if (!box) return;
    box.hidden = false;
    const itemsLabel =
      order.items && order.items.length > 0
        ? order.items.map((i) => `${i.name} x${i.qty}`).join(", ")
        : `${order.itemCount || 1} item(s)`;

    box.innerHTML = `
      <h4>Pre-Order Confirmed!</h4>
      <p><strong>Token Number:</strong> ${order.token}</p>
      <p><strong>Student Name:</strong> ${order.studentName}</p>
      <p><strong>Roll Number:</strong> ${order.studentRoll}</p>
      <p><strong>Student ID Card Number:</strong> ${order.studentId}</p>
      <p><strong>Pickup Time Slot:</strong> ${order.pickupSlot}</p>
      <p><strong>Items:</strong> ${itemsLabel}</p>
      <p><strong>Total Amount:</strong> ₹${order.total} • <strong>Status:</strong> ${order.status}</p>
    `;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    const cartSummary = readCartSnapshot();
    if (!cartSummary || cartSummary.count === 0) {
      alert("Please add at least one item from the menu to the cart first.");
      return;
    }

    const studentName = document.getElementById("student-name")?.value.trim() || "";
    const studentRoll = document.getElementById("student-roll")?.value.trim() || "";
    const studentId = document.getElementById("student-id")?.value.trim() || "";
    const pickupSlot = document.getElementById("pickup-slot")?.value || "";

    if (!studentName || !studentRoll || !studentId || !pickupSlot) {
      alert("Please fill in Student Name, Roll Number, ID Card Number, and Pickup Slot.");
      return;
    }

    if (!ALLOWED_SLOTS.includes(pickupSlot)) {
      alert("Pre-orders are allowed only during Break Time, Lunch Time, or Evening Break Time.");
      return;
    }

    const orders = loadOrders();
    const order = {
      token: createToken(orders),
      studentName,
      studentRoll,
      studentId,
      pickupSlot,
      itemCount: cartSummary.count,
      items: (cartSummary.items || []).map((i) => ({
        name: i.name,
        qty: i.qty,
        price: i.price,
      })),
      total: cartSummary.total,
      status: "Confirmed (Preparing)",
    };

    orders.unshift(order);
    saveOrders(orders);
    showConfirmation(order);
    renderHistory();

    if (window.CanteenCart && typeof window.CanteenCart.clearCart === "function") {
      window.CanteenCart.clearCart();
    }
    form.reset();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("preorder-form");
    if (form) {
      form.addEventListener("submit", handleSubmit);
    }
    renderHistory();
  });
})();

