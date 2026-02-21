/* =============================================
   FreshMart – app.js
   Pure vanilla JavaScript (no frameworks)
   ============================================= */

// ===== Product Data =====
const products = [
  // Produce
  {
    id: "tomatoes",
    name: "Vine Tomatoes",
    price: 3.99,
    category: "produce",
    
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Sun-ripened vine tomatoes bursting with flavor. Perfect for salads, sauces, and sandwiches.",
    unit: "per lb",
  },
  {
    id: "avocados",
    name: "Organic Avocados",
    price: 2.49,
    category: "produce",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&q=80",
    description: "Creamy, perfectly ripe organic avocados. Ideal for guacamole, toast, or smoothies.",
    unit: "each",
  },
  {
    id: "spinach",
    name: "Baby Spinach",
    price: 4.29,
    category: "produce",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80",
    description: "Tender baby spinach leaves, triple washed and ready to eat. Great in salads or cooked dishes.",
    unit: "per bag",
  },
  {
    id: "blueberries",
    name: "Fresh Blueberries",
    price: 5.99,
    category: "produce",
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&q=80",
    description: "Plump, sweet blueberries packed with antioxidants. Perfect for snacking, baking, or smoothies.",
    unit: "per pint",
  },
  {
    id: "lemons",
    name: "Meyer Lemons",
    price: 1.99,
    category: "produce",
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?w=600&q=80",
    description: "Fragrant Meyer lemons with a sweeter, less acidic flavor. Wonderful for cooking and baking.",
    unit: "each",
  },
  // Bakery
  {
    id: "sourdough",
    name: "Sourdough Loaf",
    price: 6.99,
    category: "bakery",
    image: "https://images.unsplash.com/photo-1654524086749-aa2703ab0784?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Artisan sourdough with a crispy crust and tangy, chewy interior. Naturally leavened for 24 hours.",
    unit: "per loaf",
  },
  {
    id: "croissants",
    name: "Butter Croissants",
    price: 3.49,
    category: "bakery",
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Flaky, buttery croissants made with premium French butter. Light and golden with delicate layers.",
    unit: "each",
  },
  {
    id: "baguette",
    name: "French Baguette",
    price: 4.49,
    category: "bakery",
    image: "https://images.unsplash.com/photo-1568471173242-461f0a730452?q=80&w=1147&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Traditional French baguette with a crunchy crust and soft, airy center. Baked fresh every morning.",
    unit: "per loaf",
  },
  // Dairy
  {
    id: "cheese",
    name: "Aged Cheddar",
    price: 8.99,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&q=80",
    description: "Sharp, complex aged cheddar with crystalline texture. Aged for 12 months for bold flavor.",
    unit: "per block",
  },
  {
    id: "milk",
    name: "Whole Milk",
    price: 4.99,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80",
    description: "Farm-fresh whole milk from pasture-raised cows. Rich, creamy, and naturally delicious.",
    unit: "per bottle",
  },
  {
    id: "yogurt",
    name: "Greek Yogurt",
    price: 5.49,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
    description: "Thick, creamy Greek yogurt made from whole milk. High in protein with a smooth, tangy taste.",
    unit: "per tub",
  },
  {
    id: "butter",
    name: "Cultured Butter",
    price: 6.49,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&q=80",
    description: "European-style cultured butter with a rich, tangy flavor. Perfect for baking and finishing dishes.",
    unit: "per block",
  },
];

// ===== Cart (localStorage) =====
const CART_KEY = "freshmart-cart";

function getCart() {
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    // ignore
  }
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.product.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, quantity: 1 });
  }

  saveCart(cart);
  updateCartBadge();
  showToast(product.name + " added to cart");
}

function removeFromCart(productId) {
  let cart = getCart();
  const item = cart.find((i) => i.product.id === productId);
  cart = cart.filter((i) => i.product.id !== productId);
  saveCart(cart);
  updateCartBadge();
  if (item) showToast(item.product.name + " removed from cart");
}

function updateQuantity(productId, newQty) {
  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }
  const cart = getCart();
  const item = cart.find((i) => i.product.id === productId);
  if (item) {
    item.quantity = newQty;
    saveCart(cart);
    updateCartBadge();
  }
}

function clearCart() {
  saveCart([]);
  updateCartBadge();
  showToast("Cart cleared");
}

function getCartTotalItems() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotalPrice() {
  return getCart().reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
}

// ===== Cart Badge =====
function updateCartBadge() {
  const total = getCartTotalItems();
  const badges = document.querySelectorAll(
    "#nav-cart-badge, #nav-cart-badge-mobile"
  );
  badges.forEach((badge) => {
    if (!badge) return;
    badge.textContent = total;
    if (total > 0) {
      badge.classList.remove("navbar__cart-badge--hidden");
    } else {
      badge.classList.add("navbar__cart-badge--hidden");
    }
  });
}

// ===== Toast =====
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ===== Mobile Menu =====
function initMobileMenu() {
  const btn = document.getElementById("hamburger-btn");
  const menu = document.getElementById("mobile-menu");
  const hamburgerIcon = document.getElementById("hamburger-icon");
  const closeIcon = document.getElementById("close-icon");

  if (!btn || !menu) return;

  btn.addEventListener("click", function () {
    const isOpen = menu.classList.contains("active");
    menu.classList.toggle("active");
    if (hamburgerIcon && closeIcon) {
      hamburgerIcon.style.display = isOpen ? "block" : "none";
      closeIcon.style.display = isOpen ? "none" : "block";
    }
  });
}

// ===== SHOP PAGE =====
function initShopPage() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("shop-empty");
  const searchInput = document.getElementById("search-input");
  const categoryBtns = document.querySelectorAll("[data-category]");

  if (!grid) return;

  // Read initial category from URL
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "all";
  let searchQuery = "";

  // Set initial active button
  categoryBtns.forEach((btn) => {
    if (btn.dataset.category === activeCategory) {
      btn.classList.remove("shop__category-btn--inactive");
      btn.classList.add("shop__category-btn--active");
    } else {
      btn.classList.remove("shop__category-btn--active");
      btn.classList.add("shop__category-btn--inactive");
    }
  });

  function renderProducts() {
    let filtered = products;

    if (activeCategory !== "all") {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      grid.style.display = "none";
      emptyState.style.display = "flex";
    } else {
      grid.style.display = "";
      emptyState.style.display = "none";
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <div class="product-card">
        <div class="product-card__image-wrapper">
          <img src="${p.image}" alt="${p.name}" class="product-card__image" loading="lazy" />
        </div>
        <div class="product-card__body">
          <p class="product-card__category">${p.category}</p>
          <h3 class="product-card__name">${p.name}</h3>
          <p class="product-card__description">${p.description}</p>
          <div class="product-card__footer">
            <div>
              <span class="product-card__price">$${p.price.toFixed(2)}</span>
              <span class="product-card__unit">${p.unit}</span>
            </div>
            <button
              class="product-card__add-btn"
              onclick="addToCart('${p.id}')"
              aria-label="Add ${p.name} to cart"
            >
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  // Category filter clicks
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      activeCategory = this.dataset.category;
      categoryBtns.forEach((b) => {
        b.classList.remove("shop__category-btn--active");
        b.classList.add("shop__category-btn--inactive");
      });
      this.classList.remove("shop__category-btn--inactive");
      this.classList.add("shop__category-btn--active");
      renderProducts();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = this.value;
      renderProducts();
    });
  }

  renderProducts();
}

// ===== CART PAGE =====
function initCartPage() {
  renderCartPage();
}

function renderCartPage() {
  const cart = getCart();
  const emptyEl = document.getElementById("cart-empty");
  const layoutEl = document.getElementById("cart-layout");
  const listEl = document.getElementById("cart-items-list");
  const countEl = document.getElementById("cart-items-count");
  const subtotalEl = document.getElementById("summary-subtotal");
  const shippingEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("summary-total");
  const shippingNote = document.getElementById("shipping-note");
  const clearBtn = document.getElementById("clear-cart-btn");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (!emptyEl || !layoutEl) return;

  if (cart.length === 0) {
    emptyEl.style.display = "flex";
    layoutEl.style.display = "none";
    return;
  }

  emptyEl.style.display = "none";
  layoutEl.style.display = "";

  // Count
  const itemCount = cart.length;
  countEl.textContent = itemCount + (itemCount === 1 ? " item" : " items");

  // Render items
  listEl.innerHTML = cart
    .map(
      (item) => `
    <li class="cart-item">
      <div class="cart-item__image-wrapper">
        <img src="${item.product.image}" alt="${item.product.name}" class="cart-item__image" />
      </div>
      <div class="cart-item__details">
        <div class="cart-item__top">
          <div>
            <h3 class="cart-item__name">${item.product.name}</h3>
            <p class="cart-item__meta">${item.product.category} &middot; ${item.product.unit}</p>
          </div>
          <p class="cart-item__price">$${(item.product.price * item.quantity).toFixed(2)}</p>
        </div>
        <div class="cart-item__bottom">
          <div class="cart-item__quantity">
            <button
              class="cart-item__qty-btn"
              onclick="handleCartQty('${item.product.id}', ${item.quantity - 1})"
              aria-label="Decrease quantity of ${item.product.name}"
            >
              <svg class="icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <span class="cart-item__qty-value">${item.quantity}</span>
            <button
              class="cart-item__qty-btn"
              onclick="handleCartQty('${item.product.id}', ${item.quantity + 1})"
              aria-label="Increase quantity of ${item.product.name}"
            >
              <svg class="icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
          <button
            class="cart-item__remove-btn"
            onclick="handleCartRemove('${item.product.id}')"
            aria-label="Remove ${item.product.name} from cart"
          >
            <svg class="icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>
    </li>
  `
    )
    .join("");

  // Summary
  const subtotal = getCartTotalPrice();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  subtotalEl.textContent = "$" + subtotal.toFixed(2);
  shippingEl.textContent = shipping === 0 ? "Free" : "$5.99";
  totalEl.textContent = "$" + total.toFixed(2);

  if (subtotal < 50) {
    shippingNote.textContent =
      "Add $" + (50 - subtotal).toFixed(2) + " more for free shipping";
  } else {
    shippingNote.textContent = "";
  }

  // Clear all
  if (clearBtn) {
    clearBtn.onclick = function () {
      clearCart();
      renderCartPage();
    };
  }

  // Checkout
  if (checkoutBtn) {
    checkoutBtn.onclick = function () {
      showToast("Checkout coming soon!");
    };
  }
}

// Cart page helpers (called from inline onclick)
function handleCartQty(productId, newQty) {
  updateQuantity(productId, newQty);
  renderCartPage();
}

function handleCartRemove(productId) {
  removeFromCart(productId);
  renderCartPage();
}

// ===== Init on every page =====
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();
  initMobileMenu();
});
