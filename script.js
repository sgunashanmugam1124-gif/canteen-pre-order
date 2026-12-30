:root {
  --green-dark: #14532d;
  --green-main: #16a34a;
  --green-light: #dcfce7;
  --green-soft: #f0fdf4;
  --text-dark: #0f172a;
  --text-muted: #475569;
  --white: #ffffff;
  --border-green: #bbf7d0;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, sans-serif;
  background-color: var(--green-soft);
  color: var(--text-dark);
  line-height: 1.5;
}

.top-bar {
  background-color: var(--green-dark);
  color: var(--white);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.brand h1 {
  font-size: 1.25rem;
}

.brand p {
  font-size: 0.85rem;
  color: var(--green-light);
}

.cart-badge {
  background-color: var(--green-main);
  color: var(--white);
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: bold;
  white-space: nowrap;
}

.container {
  max-width: 900px;
  margin: 24px auto;
  padding: 0 16px;
}

.hero-banner {
  background: linear-gradient(135deg, var(--green-main), var(--green-dark));
  color: var(--white);
  padding: 24px;
  border-radius: 14px;
  margin-bottom: 24px;
}

.hero-banner h2 {
  font-size: 1.4rem;
  margin-bottom: 6px;
}

.hero-banner p {
  color: var(--green-light);
}

.menu-section h3 {
  font-size: 1.2rem;
  color: var(--green-dark);
  margin-bottom: 14px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.menu-card {
  background-color: var(--white);
  border: 1px solid var(--border-green);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.menu-card h4 {
  font-size: 1.05rem;
  color: var(--green-dark);
}

.menu-card .desc {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.price {
  font-weight: bold;
  font-size: 1rem;
  color: var(--green-dark);
}

.btn-green {
  background-color: var(--green-main);
  color: var(--white);
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.btn-green:hover {
  background-color: var(--green-dark);
}

.cart-panel,
.preorder-section,
.history-section {
  background-color: var(--white);
  border: 1px solid var(--border-green);
  border-radius: 12px;
  padding: 18px;
  margin-top: 20px;
}

.cart-panel h3,
.preorder-section h3,
.history-section h3 {
  color: var(--green-dark);
  margin-bottom: 12px;
}

.cart-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--green-light);
}

.qty-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qty-controls button {
  background-color: var(--green-light);
  color: var(--green-dark);
  border: 1px solid var(--green-main);
  border-radius: 6px;
  width: 28px;
  height: 28px;
  font-weight: bold;
  cursor: pointer;
}

.cart-total-row {
  margin-top: 12px;
  font-size: 1.05rem;
  color: var(--green-dark);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
  color: var(--green-dark);
  font-weight: bold;
}

.form-field input,
.form-field select {
  padding: 10px 12px;
  border: 1px solid var(--border-green);
  border-radius: 8px;
  font-size: 0.95rem;
  background-color: var(--green-soft);
}

.btn-submit-order {
  background-color: var(--green-dark);
  color: var(--white);
  border: none;
  padding: 11px 18px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.btn-submit-order:hover {
  background-color: var(--green-main);
}

.order-confirmation {
  margin-top: 14px;
  background-color: var(--green-light);
  border-left: 4px solid var(--green-main);
  padding: 12px 14px;
  border-radius: 8px;
}

.order-history-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-card {
  background-color: var(--green-soft);
  border: 1px solid var(--border-green);
  border-radius: 10px;
  padding: 12px;
}

.order-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.status-pill {
  background-color: var(--green-main);
  color: var(--white);
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: bold;
}

.order-items-text {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-top: 4px;
}

