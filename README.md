# GreenLeaf Canteen Pre-Order

A simple and responsive campus canteen pre-order web application built for the **WEB WORKS Hackathon** using HTML, CSS, and JavaScript.

## Live Demo
- **Live URL:** `https://sgunashanmugam1124-gif.github.io/canteen-pre-order/`

## Key Features
- **Categorized Canteen Menu:** Items organized across *Morning Breakfast*, *Lunch*, and *Evening Snacks & Drinks* with one-click **Add** to cart.
- **Cart Management:** Real-time item count, quantity controls (`+` / `-`), and total amount calculation.
- **Restricted Pickup Time Slots:** Pre-orders are allowed only during:
  - *Break Time (10:30 AM - 10:45 AM)*
  - *Lunch Time (12:45 PM - 01:15 PM)*
  - *Evening Break Time (04:15 PM - 04:30 PM)*
- **Student Details & Token Generation:** Captures Student Name, Roll Number, Student ID Card Number, and Pickup Slot to generate a confirmation token (`TKN-...`).
- **Persistent Order History:** Stores placed orders in browser `localStorage` so order history stays visible even after a page refresh.

## Team Structure
- **Member 1:** UI layout (`index.html`) and green canteen theme styling (`style.css`).
- **Member 2:** Cart management and item snapshot logic (`script.js`).
- **Member 3:** Pre-order validation, slot restriction, token generation, and order history (`preorder-status.js`).
- **Member 4:** Presentation slides and project overview.

## Project Files
- `index.html`
- `style.css`
- `script.js`
- `preorder-status.js`
- `README.md`
