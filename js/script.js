const MENU_CATEGORY_ORDER = ["Cake", "Cupcake", "Donut", "Pastry", "Ice Cream"];

const PRODUCTS = [
  {
    id: "cake-001",
    name: "Strawberry Velvet Bliss",
    description: "Layers of moist vanilla sponge with strawberry compote and whipped cream.",
    price: 899,
    image: "https://images.pexels.com/photos/17289692/pexels-photo-17289692.jpeg",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-002",
    name: "Chocolate Fudge Fantasy",
    description: "Rich chocolate ganache and fudge layers for chocoholics.",
    price: 1099,
    image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-003",
    name: "Pink Rose Celebration",
    description: "Buttercream roses on a pink velvet sponge, perfect for celebrations.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1593599245774-73240db009e4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UGluayUyMFJvc2UlMjBDZWxlYnJhdGlvbiUyMGNha2V8ZW58MHx8MHx8fDA%3D",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-004",
    name: "Tropical Mango Dream",
    description: "Creamy mango mousse layered with light vanilla sponge.",
    price: 999,
    image: "https://images.unsplash.com/photo-1622322076203-25ae52e5d0c5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fE1hbmdvJTIwJTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-005",
    name: "Triple Berry Cheesecake",
    description: "Creamy cheesecake topped with blueberry, raspberry, and strawberry coulis.",
    price: 1199,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-006",
    name: "Caramel Cream Crunch",
    description: "Salted caramel layers with praline crunch and whipped mascarpone.",
    price: 1049,
    image: "https://media.istockphoto.com/id/1360192457/photo/tasty-cheese-pancakes-with-caramel-sauce-powdered-sugar-and-mint-cottage-cheese-pancakes-for.webp?a=1&b=1&s=612x612&w=0&k=20&c=45QmpYaJtNfwmDXwyOUmJ_kTw3YqXyKiJhIc-71R4DE=",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-007",
    name: "Lemon Raspberry Delight",
    description: "Zesty lemon sponge with raspberry preserves and cream cheese frosting.",
    price: 949,
    image: "https://images.pexels.com/photos/264939/pexels-photo-264939.jpeg",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-008",
    name: "Classic Red Velvet",
    description: "The timeless red velvet with silky cream cheese frosting.",
    price: 899,
    image: "https://images.unsplash.com/photo-1685957652870-d56b0e5bea52?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmVkJTIwdmVsdmV0JTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D",
    category: "Cake",
    featured: true,
  },
  {
    id: "cake-009",
    name: "Hazelnut Praline Opera",
    description: "Layers of coffee-soaked sponge, hazelnut buttercream and chocolate glaze.",
    price: 1399,
    image: "https://images.pexels.com/photos/3081657/pexels-photo-3081657.jpeg",
    category: "Cake",
    featured: false,
  },
  {
    id: "cake-010",
    name: "Vanilla Bean Rainbow",
    description: "Rainbow layers with vanilla bean frosting, loved by kids and adults alike.",
    price: 999,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80",
    category: "Cake",
    featured: false,
  },
  {
    id: "cake-011",
    name: "Black Forest Luxury",
    description: "Dark chocolate sponge, fresh cherries, and fluffy whipped cream.",
    price: 1149,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    category: "Cake",
    featured: false,
  },
  {
    id: "cake-012",
    name: "Pistachio Rose Petal",
    description: "Pistachio sponge soaked in rose syrup with light whipped cream frosting.",
    price: 1249,
    image: "https://images.unsplash.com/photo-1603379421561-6837bc0ee23d?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Cake",
    featured: false,
  },
  // New non-cake items
  {
    id: "cup-001",
    name: "Lavender Honey Cupcake",
    description: "Fluffy sponge with lavender frosting and a drizzle of wild honey.",
    price: 129,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    category: "Cupcake",
    featured: true,
  },
  {
    id: "cup-002",
    name: "Berry Swirl Cupcake",
    description: "Vanilla cupcake crowned with berry swirl buttercream and fresh fruit.",
    price: 119,
    image: "https://images.pexels.com/photos/7474205/pexels-photo-7474205.jpeg",
    category: "Cupcake",
    featured: false,
  },
  {
    id: "donut-001",
    name: "Pastel Glazed Donut",
    description: "Soft yeast donut with lavender-pink glaze and sprinkles.",
    price: 129,
    image: "https://images.unsplash.com/photo-1660646133314-4698f129b380?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Donut",
    featured: true,
  },
  {
    id: "donut-002",
    name: "Chocolate Dipped Donut",
    description: "Classic donut dipped in rich dark chocolate.",
    price: 149,
    image: "https://images.unsplash.com/photo-1730312382675-43239cfef5cc?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fENob2NvbGF0ZSUyMERpcHBlZCUyMERvbnV0fGVufDB8fDB8fHww",
    category: "Donut",
    featured: false,
  },
  {
    id: "ice-001",
    name: "Mint Choco Ice Cream",
    description: "Refreshing mint ice cream with chocolate shards.",
    price: 199,
    image: "https://images.unsplash.com/photo-1613680542429-3ff9a5e89900?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1pbnQlMjBjYWtlfGVufDB8fDB8fHww",
    category: "Ice Cream",
    featured: true,
  },
  {
    id: "ice-002",
    name: "Lavender Honey Gelato",
    description: "Creamy gelato infused with lavender and honey.",
    price: 229,
    image: "https://images.unsplash.com/photo-1547318643-84d5cec56519?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvbmV5JTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D",
    category: "Ice Cream",
    featured: false,
  },
  {
    id: "pastry-001",
    name: "Almond Croissant",
    description: "Flaky croissant filled with almond cream and topped with flakes.",
    price: 179,
    image: "https://images.pexels.com/photos/1366710/pexels-photo-1366710.jpeg",
    category: "Pastry",
    featured: true,
  },
  {
    id: "pastry-002",
    name: "Strawberry Tart",
    description: "Buttery tart shell with vanilla custard and fresh strawberries.",
    price: 249,
    image: "https://images.pexels.com/photos/827513/pexels-photo-827513.jpeg",
    category: "Pastry",
    featured: false,
  },
];

const CART_KEY = "cake_shop_cart";
const ORDERS_KEY = "cake_shop_orders";
const OFFERS_KEY = "cake_shop_offers";
const FAVORITES_KEY = "cake_shop_favorites";
const STATUS_STEPS = ["Placed", "Preparing", "Out for Delivery", "Delivered"];
const STATUS_INTERVAL_MS = 30000;

let statusInterval = null;

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  ensureFavoritesModal();
  seedOffers();
  highlightActiveNav();
  updateCartBadge();
  setupScrollSmooth();
  renderPageContent();
  setupGlobalDelegates();
  advanceOrderStatuses();
  if (!statusInterval) {
    statusInterval = setInterval(() => {
      const changed = advanceOrderStatuses();
      if (changed && document.body.dataset.page === "orders") {
        renderOrdersPage();
      }
    }, 10000);
  }
}

function seedOffers() {
  const existing = localStorage.getItem(OFFERS_KEY);
  if (existing) return;
  const offers = [
    {
      id: "offer-01",
      title: "Festive Treats - Flat 20% Off",
      description: "Celebrate the season with 20% off on all celebration cakes above ₹1499.",
      code: "FESTIVE20",
      discount: 20,
      minOrder: 1499,
      validTill: futureDate(15),
    },
    {
      id: "offer-02",
      title: "Midweek Sweet Surprise",
      description: "Enjoy ₹150 off on premium cakes every Wednesday.",
      code: "MIDWEEK150",
      discount: 150,
      minOrder: 999,
      validTill: futureDate(30),
    },
    {
      id: "offer-03",
      title: "Birthday Delight Combo",
      description: "Free 6 cupcake add-on with any birthday cake above ₹1299.",
      code: "BDAYCUP6",
      discount: 0,
      minOrder: 1299,
      validTill: futureDate(45),
      bonus: "Free cupcakes",
    },
  ];
  localStorage.setItem(OFFERS_KEY, JSON.stringify(offers));
}

function renderPageContent() {
  const page = document.body.dataset.page || "home";

  switch (page) {
    case "home":
      renderHomePage();
      renderOffersHighlight();
      renderFavoritesSection();
      setupCountdown();
      break;
    case "menu":
      renderMenuPage();
      break;
    case "cart":
      renderCartPage();
      break;
    case "checkout":
      renderCartSummaryForCheckout();
      setupCheckoutHandler();
      break;
    case "orders":
      renderOrdersPage();
      break;
    case "offers":
      renderOffersPage();
      break;
  }
}

function renderHomePage() {
  const featuredContainer = document.getElementById("featured-products");
  if (!featuredContainer) return;
  const featured = PRODUCTS.filter((product) => product.featured && product.category === "Cake").slice(0, 6);
  featuredContainer.innerHTML = featured.map(productCardTemplate).join("");
  refreshFavoriteButtons();
}

function renderOffersHighlight() {
  const bannerList = document.getElementById("offer-highlights");
  if (!bannerList) return;
  const offers = getOffers().slice(0, 2);
  bannerList.innerHTML = offers
    .map(
      (offer) => `
        <div class="col-md-6">
          <div class="offer-card floating-offer animated-glow h-100">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h5 class="mb-0">${offer.title}</h5>
              <span class="badge badge-offer">Use Code ${offer.code}</span>
            </div>
            <p class="mb-3">${offer.description}</p>
            <p class="fw-semibold text-pink">Valid till ${formatDate(offer.validTill)}</p>
            <a href="offers.html" class="text-decoration-none fw-semibold text-view">View Details <i class="fa-solid fa-arrow-right ms-2"></i></a>
          </div>
        </div>
      `
    )
    .join("");
}

function renderMenuPage() {
  const sections = document.getElementById("menu-sections");
  if (!sections) return;

  const filterContainer = document.getElementById("menu-filters");
  const searchInput = document.getElementById("menu-search");
  let currentFilter = "All";
  let currentSearch = "";

  if (filterContainer) {
    const categories = ["All", ...getOrderedCategories()];
    filterContainer.innerHTML = categories
      .map(
        (category, index) =>
          `<button class="btn ${index === 0 ? "active" : ""}" data-filter="${category}">${formatCategoryLabel(
            category
          )}</button>`
      )
      .join("");

    filterContainer.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-filter]");
      if (!btn) return;
      currentFilter = btn.dataset.filter;
      filterContainer
        .querySelectorAll("button")
        .forEach((button) => button.classList.toggle("active", button === btn));
      renderMenuSections(currentSearch, currentFilter);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      currentSearch = event.target.value.toLowerCase();
      renderMenuSections(currentSearch, currentFilter);
    });
  }

  renderMenuSections(currentSearch, currentFilter);
}

function renderMenuSections(searchTerm = "", filter = "All") {
  const container = document.getElementById("menu-sections");
  if (!container) return;
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const categories = filter === "All" ? getOrderedCategories() : [filter];

  let markup = "";
  categories.forEach((category) => {
    const items = PRODUCTS.filter(
      (product) =>
        product.category === category &&
        (normalizedSearch.length === 0 ||
          product.name.toLowerCase().includes(normalizedSearch) ||
          product.description.toLowerCase().includes(normalizedSearch))
    );
    if (!items.length) return;
    markup += `
      <section class="category-block mb-5">
        <h3 class="category-heading">${formatCategoryLabel(category)}</h3>
        <div class="row g-4">
          ${items.map(menuCardTemplate).join("")}
        </div>
      </section>
    `;
  });

  container.innerHTML =
    markup ||
    `
      <div class="gradient-bg text-center">
        <h5 class="mb-2">No items found</h5>
        <p class="text-muted mb-0">Try adjusting your search or filters.</p>
      </div>
    `;
  refreshFavoriteButtons();
}

function menuCardTemplate(product) {
  const favActive = isFavorite(product.id) ? "active" : "";
  
  return `
    <div class="col-md-6 col-lg-4 mb-4">
      <div class="card card-cake hover-zoom h-100">
        <img src="${product.image}" alt="${product.name}" class="card-img-top">
        
        <div class="card-body d-flex flex-column">
          
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h5 class="card-title mb-0">${product.name}</h5>
            <span class="badge-category">${product.category}</span>
          </div>

          <p class="card-text text-muted flex-grow-1">${product.description}</p>

          <div class="d-flex justify-content-between align-items-center mt-3">
            <span class="card-price mb-0">₹${product.price.toLocaleString("en-IN")}</span>

            <div class="d-flex align-items-center gap-2">

              <button 
                class="btn-fav ${favActive}" 
                data-id="${product.id}" 
                data-favorite-id="${product.id}" 
                data-favorite-action="toggle"
              >
                <i class="fa-solid fa-heart"></i>

              </button>

              <button class="btn btn-gradient btn-add-to-cart" data-id="${product.id}">
                Add to Cart
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  `;
}


function getOrderedCategories() {
  const uniqueCategories = Array.from(new Set(PRODUCTS.map((product) => product.category)));
  const ordered = MENU_CATEGORY_ORDER.filter((category) => uniqueCategories.includes(category));
  const remaining = uniqueCategories.filter((category) => !MENU_CATEGORY_ORDER.includes(category));
  return [...ordered, ...remaining];
}

function formatCategoryLabel(category) {
  switch (category) {
    case "Cake":
      return "Cakes";
    case "Cupcake":
      return "Cupcakes";
    case "Donut":
      return "Donuts";
    case "Pastry":
      return "Pastries";
    case "Ice Cream":
      return "Ice Cream";
    default:
      return category;
  }
}

function renderCartPage() {
  const container = document.getElementById("cart-items");
  const summaryContainer = document.getElementById("cart-summary");
  if (!container || !summaryContainer) return;

  const cart = getCart();

  if (!cart.length) {
    container.innerHTML = emptyStateTemplate(
      "Your cart is feeling lonely!",
      "Browse our menu and add some sweet treats to your cart."
    );
    summaryContainer.innerHTML = "";
    return;
  }

  const itemsMarkup = cart
    .map((item) => {
      const product = PRODUCTS.find((prod) => prod.id === item.productId);
      if (!product) return "";
      const itemTotal = item.quantity * item.price;
      return `
        <div class="cart-item d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
          <div class="d-flex align-items-center gap-3 flex-grow-1">
            <img src="${product.image}" alt="${product.name}" class="rounded-4 shadow-sm" style="width: 100px; height: 100px; object-fit: cover;">
            <div>
              <h5 class="mb-1">${product.name}</h5>
              <p class="mb-2 text-muted">${product.description}</p>
              <p class="card-price mb-0">₹${product.price}</p>
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="qty-btn" data-action="decrement" data-id="${item.productId}">-</button>
            <span class="fw-semibold">${item.quantity}</span>
            <button class="qty-btn" data-action="increment" data-id="${item.productId}">+</button>
          </div>
          <div class="text-end">
            <p class="fw-semibold mb-1">₹${itemTotal.toLocaleString("en-IN")}</p>
            <button class="btn btn-link text-decoration-none text-danger p-0" data-action="remove" data-id="${item.productId}">
              Remove
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  container.innerHTML = itemsMarkup;
  if (!container.dataset.bound) {
    container.addEventListener("click", handleCartActions);
    container.dataset.bound = "true";
  }

  const totals = calculateCartTotals(cart);
  summaryContainer.innerHTML = `
    <div class="order-summary">
      <h5 class="mb-4">Order Summary</h5>
      <div class="summary-line">
        <span>Subtotal</span>
        <span>₹${totals.subtotal.toLocaleString("en-IN")}</span>
      </div>
      <div class="summary-line">
        <span>Delivery</span>
        <span>${totals.delivery === 0 ? "Free" : `₹${totals.delivery}`}</span>
      </div>
      <div class="summary-line">
        <span>Taxes (5%)</span>
        <span>₹${totals.tax.toLocaleString("en-IN")}</span>
      </div>
      <hr>
      <div class="summary-line summary-total">
        <span>Total</span>
        <span>₹${totals.total.toLocaleString("en-IN")}</span>
      </div>
      <p class="text-muted small mt-2">Add delivery notes during checkout if needed.</p>
      <a href="checkout.html" class="btn btn-gradient w-100 mt-3">Proceed to Checkout</a>
    </div>
  `;
}

function handleCartActions(event) {
  const target = event.target;
  const action = target.dataset.action;
  const id = target.dataset.id;
  if (!action || !id) return;

  if (action === "remove") {
    removeFromCart(id);
    showToast("Item removed", "Cake removed from your cart.", "warning");
  } else if (action === "increment") {
    updateCartQuantity(id, 1);
  } else if (action === "decrement") {
    updateCartQuantity(id, -1);
  }
  renderCartPage();
  updateCartBadge();
}

function renderCartSummaryForCheckout() {
  const summaryEl = document.getElementById("checkout-summary");
  if (!summaryEl) return;

  const cart = getCart();
  if (!cart.length) {
    summaryEl.innerHTML = emptyStateTemplate(
      "Your cart is empty",
      "Add some delightful cakes to proceed with checkout."
    );
    return;
  }

  const totals = calculateCartTotals(cart);
  const itemsList = cart
    .map((item) => {
      const product = PRODUCTS.find((prod) => prod.id === item.productId);
      if (!product) return "";
      return `
        <li class="d-flex justify-content-between mb-2">
          <span>${product.name} × ${item.quantity}</span>
          <span>₹${(item.quantity * item.price).toLocaleString("en-IN")}</span>
        </li>
      `;
    })
    .join("");

  summaryEl.innerHTML = `
    <div class="order-summary">
      <h5 class="mb-3">Your Order</h5>
      <ul class="list-unstyled mb-3">
        ${itemsList}
      </ul>
      <div class="summary-line">
        <span>Subtotal</span>
        <span>₹${totals.subtotal.toLocaleString("en-IN")}</span>
      </div>
      <div class="summary-line">
        <span>Delivery</span>
        <span>${totals.delivery === 0 ? "Free" : `₹${totals.delivery}`}</span>
      </div>
      <div class="summary-line">
        <span>Taxes</span>
        <span>₹${totals.tax.toLocaleString("en-IN")}</span>
      </div>
      <hr>
      <div class="summary-line summary-total">
        <span>Total</span>
        <span>₹${totals.total.toLocaleString("en-IN")}</span>
      </div>
    </div>
  `;
}

function setupCheckoutHandler() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const paymentOptions = form.querySelectorAll('input[name="paymentMethod"]');
  paymentOptions.forEach((input) => {
    input.addEventListener("change", () => {
      form.querySelectorAll(".payment-option").forEach((card) => card.classList.remove("active"));
      const parent = input.closest(".payment-option");
      if (parent) parent.classList.add("active");
      const onlineFields = document.getElementById("online-payment-fields");
      if (onlineFields) {
        onlineFields.classList.toggle("d-none", input.value !== "online");
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const cart = getCart();
    if (!cart.length) {
      showToast("Cart Empty", "Please add cakes to your cart before placing an order.", "warning");
      return;
    }

    const formData = new FormData(form);
    const customerName = formData.get("customerName").trim();
    const phoneNumber = formData.get("phoneNumber").trim();
    const email = formData.get("email").trim();
    const address = formData.get("address").trim();
    const city = formData.get("city").trim();
    const pincode = formData.get("pincode").trim();
    const paymentMethod = formData.get("paymentMethod");
    const deliveryNotes = formData.get("deliveryNotes").trim();

    if (
      !customerName ||
      !phoneNumber ||
      !address ||
      !city ||
      !pincode ||
      !paymentMethod
    ) {
      showToast("Incomplete Form", "Please fill in all mandatory fields before submitting.", "warning");
      return;
    }

    if (paymentMethod === "online") {
      const cardNumber = formData.get("cardNumber").trim();
      const expiry = formData.get("cardExpiry").trim();
      const cvv = formData.get("cardCvv").trim();
      if (!cardNumber || !expiry || !cvv) {
        showToast("Payment Details", "Please complete dummy payment details to proceed.", "warning");
        return;
      }
    }

    placeOrder({
      customerName,
      phoneNumber,
      email,
      address,
      city,
      pincode,
      paymentMethod,
      deliveryNotes,
    });
  });
}

function placeOrder(details) {
  const cart = getCart();
  if (!cart.length) return;

  const totals = calculateCartTotals(cart);
  const orders = getOrders();
  const newOrder = {
    orderId: `CAKE-${Date.now()}`,
    items: cart,
    totals,
    statusIndex: 0,
    statusHistory: [
      { status: STATUS_STEPS[0], timestamp: new Date().toISOString() },
    ],
    details,
    placedAt: new Date().toISOString(),
    lastStatusChange: Date.now(),
  };

  orders.unshift(newOrder);
  saveOrders(orders);
  saveCart([]);
  updateCartBadge();
  showToast("Order Placed", "Your delicious cakes are on the way!", "success");
  setTimeout(() => {
    window.location.href = "orders.html";
  }, 1200);
}

function renderOrdersPage() {
  const container = document.getElementById("orders-list");
  if (!container) return;

  const orders = getOrders();
  if (!orders.length) {
    container.innerHTML = emptyStateTemplate(
      "No orders yet",
      "Start by adding cakes to your cart and placing your first order!"
    );
    return;
  }

  container.innerHTML = orders
    .map((order) => {
      const progress = Math.round(
        (order.statusIndex / (STATUS_STEPS.length - 1)) * 100
      );
      const status = STATUS_STEPS[order.statusIndex] || STATUS_STEPS[0];
      const isDelivered = status === "Delivered";
      const itemsMarkup = order.items
        .map((item) => {
          const product = PRODUCTS.find((prod) => prod.id === item.productId);
          return `<li>${product ? product.name : "Cake"} × ${item.quantity}</li>`;
        })
        .join("");
      const timeline = STATUS_STEPS.map((step, index) => {
        const historyRecord = order.statusHistory.find((entry) => entry.status === step);
        const timestamp = historyRecord ? formatDateTime(historyRecord.timestamp) : "Pending";
        return `<li class="${index <= order.statusIndex ? "fw-semibold" : "text-muted"}">${step} — ${timestamp}</li>`;
      }).join("");

      return `
        <div class="order-card mb-4">
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
            <div>
              <h5 class="mb-1">${order.orderId}</h5>
              <p class="mb-0 text-muted">Placed on ${formatDateTime(order.placedAt)}</p>
            </div>
            <div class="d-flex align-items-center gap-2">
              <span class="status-badge">${status}</span>
              ${
                !isDelivered
                  ? `<button class="btn btn-sm btn-outline-danger px-3" data-order-cancel="${order.orderId}">Cancel Order</button>`
                  : ""
              }
            </div>
          </div>
          <div class="progress mb-3">
            <div class="progress-bar" role="progressbar" style="width: ${progress}%;" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"></div>
          </div>
          <div class="row g-4">
            <div class="col-md-6">
              <h6 class="mb-3">Items</h6>
              <ul class="list-unstyled mb-0">${itemsMarkup}</ul>
            </div>
            <div class="col-md-3">
              <h6 class="mb-3">Delivery To</h6>
              <p class="mb-1">${order.details.customerName}</p>
              <p class="mb-1">${order.details.address}, ${order.details.city} - ${order.details.pincode}</p>
              <p class="mb-1">${order.details.phoneNumber}</p>
              <p class="mb-0 text-muted">Payment: ${formatPayment(order.details.paymentMethod)}</p>
            </div>
            <div class="col-md-3">
              <h6 class="mb-3">Order Timeline</h6>
              <ul class="timeline mb-0">
                ${timeline}
              </ul>
            </div>
          </div>
          <div class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
            <p class="mb-0 fw-semibold">Total Paid: ₹${order.totals.total.toLocaleString("en-IN")}</p>
            <a href="menu.html" class="btn btn-gradient btn-sm">Order Again</a>
          </div>
        </div>
      `;
    })
    .join("");

  if (!container.dataset.bound) {
    container.addEventListener("click", (event) => {
      const id = event.target.dataset.orderCancel;
      if (!id) return;
      const ordersList = getOrders();
      const order = ordersList.find((item) => item.orderId === id);
      if (!order) return;
      if (order.statusIndex >= STATUS_STEPS.length - 1) {
        showToast("Cannot Cancel", "This order has already been delivered.", "warning");
        return;
      }
      const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
      if (!confirmCancel) return;
      cancelOrder(id);
      renderOrdersPage();
    });
    container.dataset.bound = "true";
  }
}

function renderOffersPage() {
  const list = document.getElementById("offers-list");
  if (!list) return;
  const offers = getOffers();
  list.innerHTML = offers
    .map(
      (offer) => `
        <div class="col-md-6 col-lg-4">
          <div class="offer-card h-100 d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="mb-0">${offer.title}</h5>
                <span class="badge badge-offer">Code: ${offer.code}</span>
              </div>
              <p>${offer.description}</p>
              <p class="fw-semibold text-pink mb-1">Minimum order: ₹${offer.minOrder}</p>
              ${
                offer.discount
                  ? `<p class="text-pink fw-semibold mb-1">Discount: ${formatDiscount(offer.discount)}</p>`
                  : ""
              }
              ${
                offer.bonus
                  ? `<p class="fw-semibold mb-1 text-success">${offer.bonus}</p>`
                  : ""
              }
            </div>
            <div class="mt-3 pt-3 border-top small text-muted">
              Valid till ${formatDate(offer.validTill)}
            </div>
          </div>
        </div>
      `
    )
    .join("");
}




function setupGlobalDelegates() {
  document.addEventListener("click", (event) => {
    const cartBtn = event.target.closest(".btn-add-to-cart");
    if (cartBtn) {
      addToCart(cartBtn.dataset.id);
      return;
    }
    const favoritesTrigger = event.target.closest("[data-open-favorites]");
    if (favoritesTrigger) {
      event.preventDefault();
      const modalEl = ensureFavoritesModal();
      renderFavoritesSection();
      const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
      modalInstance.show();
      return;
    }
    const favoriteTrigger = event.target.closest("[data-favorite-action]");
    if (favoriteTrigger) {
      const productId = favoriteTrigger.getAttribute("data-favorite-id") || favoriteTrigger.dataset.id;
      if (!productId) return;
      if (favoriteTrigger.dataset.favoriteAction === "remove") {
        removeFromFavorites(productId);
        showToast("Removed", "Item removed from favorites.", "warning");
      } else {
        addToFavorites(productId);
      }
      return;
    }
    const fav = event.target.closest(".btn-fav");
    if (fav) {
      addToFavorites(fav.dataset.id);
    }
  });
}

function highlightActiveNav() {
  const page = document.body.dataset.page;
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach((link) => {
    if (link.dataset.page === page) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

function setupScrollSmooth() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        event.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function addToCart(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
      price: product.price,
    });
  }
  saveCart(cart);
  updateCartBadge();
  showToast("Added to Cart", `${product.name} has been added to your cart.`, "success");
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.productId !== productId);
  saveCart(cart);
  updateCartBadge();
}

function updateCartQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find((entry) => entry.productId === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    const index = cart.findIndex((entry) => entry.productId === productId);
    cart.splice(index, 1);
    showToast("Item removed", "Cake removed from your cart.", "warning");
  }
  saveCart(cart);
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle("d-none", count === 0);
  }
}

function cancelOrder(orderId) {
  const orders = getOrders();
  const index = orders.findIndex((order) => order.orderId === orderId);
  if (index === -1) return;
  orders.splice(index, 1);
  saveOrders(orders);
  showToast("Order Cancelled", "Your order has been cancelled successfully.", "info");
}

function advanceOrderStatuses() {
  const orders = getOrders();
  let changed = false;
  const now = Date.now();
  orders.forEach((order) => {
    if (order.statusIndex >= STATUS_STEPS.length - 1) return;
    if (!order.lastStatusChange) order.lastStatusChange = now;
    if (now - order.lastStatusChange >= STATUS_INTERVAL_MS) {
      order.statusIndex += 1;
      order.lastStatusChange = now;
      order.statusHistory.push({
        status: STATUS_STEPS[order.statusIndex],
        timestamp: new Date().toISOString(),
      });
      changed = true;
    }
  });
  if (changed) {
    saveOrders(orders);
    showToast("Order Update", "One of your orders moved to the next stage!", "info");
  }
  return changed;
}

function calculateCartTotals(cart) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const delivery = subtotal >= 1500 || subtotal === 0 ? 0 : 49;
  const total = subtotal + tax + delivery;
  return { subtotal, tax, delivery, total };
}
// *****************
function productCardTemplate(product) {
  return `
    <div class="col-md-6 col-lg-4 mb-4">
      <div class="card card-cake hover-zoom h-100">
        <img src="${product.image}" alt="${product.name}" class="card-img-top">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h5 class="card-title mb-0">${product.name}</h5>
            <span class="badge-category">${product.category}</span>
          </div>
          <p class="card-text text-muted flex-grow-1">${product.description}</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <span class="card-price mb-0">₹${product.price.toLocaleString("en-IN")}</span>
            <div class="d-flex align-items-center gap-2">
              <button class="btn-fav ${isFavorite(product.id) ? "active" : ""}" title="Add to Favorites" data-id="${
                product.id
              }" data-favorite-id="${product.id}" data-favorite-action="toggle">
                <i class="fa-solid fa-heart"></i>
              </button>
              <button class="btn btn-gradient btn-add-to-cart" data-id="${product.id}">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function emptyStateTemplate(title, subtitle) {
  return `
    <div class="text-center py-5 gradient-bg">
      <h4 class="mb-3">${title}</h4>
      <p class="text-muted">${subtitle}</p>
      <a href="menu.html" class="btn btn-gradient mt-3">Explore Menu</a>
    </div>
  `;
}

function formatDiscount(discount) {
  if (typeof discount === "string") return discount;
  if (typeof discount !== "number") return "";
  if (discount > 0 && discount < 1) {
    return `${Math.round(discount * 100)}%`;
  }
  if (discount <= 100) {
    return `${discount}%`;
  }
  return `₹${discount}`;
}

function formatPayment(method) {
  if (method === "cod") return "Cash on Delivery";
  if (method === "online") return "Online Payment";
  return method;
}

function futureDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  return `${date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  })} at ${date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

function showToast(title, message, variant = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast align-items-center`;
  toast.setAttribute("role", "alert");
  toast.setAttribute("aria-live", "assertive");
  toast.setAttribute("aria-atomic", "true");
  toast.innerHTML = `
    <div class="toast-header">
      <i class="fa-solid fa-bell me-2 text-pink"></i>
      <strong class="me-auto">${title}</strong>
      <small>${new Date().toLocaleTimeString()}</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
      ${message}
    </div>
  `;
  container.appendChild(toast);
  const bootstrapToast = new bootstrap.Toast(toast, {
    delay: variant === "success" ? 2500 : 3200,
  });
  bootstrapToast.show();
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function getOffers() {
  try {
    return JSON.parse(localStorage.getItem(OFFERS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

// Favorites
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavorites(favs) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
}

function isFavorite(productId) {
  return getFavorites().includes(productId);
}

function addToFavorites(productId) {
  const favs = getFavorites();
  if (favs.includes(productId)) {
    showToast("Already in Favorites", "This item is already in your favorites.", "info");
    refreshFavoriteButtons();
    return;
  }
  favs.push(productId);
  saveFavorites(favs);
  showToast("Added to Favorites", "Item added to your favorites.", "success");
  if (document.body.dataset.page === "home") {
    renderFavoritesSection();
  }
  refreshFavoriteButtons();
}

function removeFromFavorites(productId) {
  const favs = getFavorites().filter((id) => id !== productId);
  saveFavorites(favs);
  if (document.body.dataset.page === "home") {
    renderFavoritesSection();
  }
  refreshFavoriteButtons();
}

function renderFavoritesSection() {
  const container = document.getElementById("favorites-list");
  const modalContainer = document.getElementById("favorites-modal-list");
  if (!container && !modalContainer) return;

  const favIds = getFavorites();
  const items = PRODUCTS.filter((p) => favIds.includes(p.id));
  const previewItems = items.slice(0, 3);

  if (container) {
    container.innerHTML = previewItems.length
      ? previewItems
          .map(
            (p) => `
        <div class="col-md-6 col-lg-4">
          <div class="fav-card h-100">
            <img src="${p.image}" alt="${p.name}" class="card-img-top" style="height:200px;object-fit:cover;">
            <div class="p-3 d-flex flex-column">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <h6 class="mb-0">${p.name}</h6>
                <button class="btn-fav active" data-id="${p.id}" data-favorite-id="${p.id}" data-favorite-action="remove" title="Remove from Favorites">
                  <i class="fa-solid fa-heart"></i>
                </button>
              </div>
              <p class="text-muted small flex-grow-1 mb-2">${p.description}</p>
              <div class="d-flex justify-content-between align-items-center">
                <span class="card-price">₹${p.price.toLocaleString("en-IN")}</span>
                <button class="btn btn-outline-dark" data-pick-id="${p.id}">Pick</button>
              </div>
            </div>
          </div>
        </div>`
          )
          .join("")
      : `
        <div class="col-12">
          <div class="gradient-bg text-center">
            <h5 class="mb-2">No favorites yet</h5>
            <p class="text-muted mb-0">Tap the heart on any item to save it here.</p>
          </div>
        </div>`;
  }

  if (modalContainer) {
    modalContainer.innerHTML = items.length
      ? items
          .map(
            (p) => `
        <div class="col-sm-6 col-lg-4">
          <div class="fav-card h-100">
            <img src="${p.image}" alt="${p.name}" class="card-img-top" style="height:200px;object-fit:cover;">
            <div class="p-3 d-flex flex-column">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h6 class="mb-0">${p.name}</h6>
                <button class="btn-fav active" data-id="${p.id}" data-favorite-id="${p.id}" data-favorite-action="remove" title="Remove from Favorites">
                  <i class="fa-solid fa-heart"></i>
                </button>
              </div>
              <p class="text-muted small flex-grow-1 mb-3">${p.description}</p>
              <div class="d-flex justify-content-between align-items-center">
                <span class="card-price">₹${p.price.toLocaleString("en-IN")}</span>
                <button class="btn btn-outline-dark btn-sm" data-pick-id="${p.id}">Pick</button>
              </div>
            </div>
          </div>
        </div>`
          )
          .join("")
      : `
        <div class="col-12">
          <div class="gradient-bg text-center">
            <h5 class="mb-2">No favorites yet</h5>
            <p class="text-muted mb-0">Tap the heart on any item to save it here.</p>
          </div>
        </div>`;
  }

  document.querySelectorAll("[data-pick-id]").forEach((btn) => {
    btn.addEventListener("click", () => pickMyFood(btn.dataset.pickId));
  });
  refreshFavoriteButtons();
}

function refreshFavoriteButtons() {
  const favorites = getFavorites();
  document.querySelectorAll("[data-favorite-id]").forEach((btn) => {
    const id = btn.getAttribute("data-favorite-id") || btn.dataset.id;
    if (!id) return;
    const active = favorites.includes(id);
    btn.classList.toggle("active", active);
    const label = btn.querySelector(".fav-label");
    if (label) {
      label.textContent = active ? "In Favorites" : "Add to Favorites";
    }
  });
}

function ensureFavoritesModal() {
  let modal = document.getElementById("favoritesModal");
  if (!modal) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="modal fade favorites-modal" id="favoritesModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"><i class="fa-solid fa-heart text-pink me-2"></i>My Favorite Picks</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="row g-4" id="favorites-modal-list"></div>
            </div>
          </div>
        </div>
      </div>
      `
    );
    modal = document.getElementById("favoritesModal");
  }

  if (!modal.dataset.bound) {
    modal.addEventListener("show.bs.modal", () => {
      renderFavoritesSection();
    });
    modal.dataset.bound = "true";
  }

  return modal;
}

function pickMyFood(forceId) {
  const favIds = getFavorites();
  if (!favIds.length) {
    showToast("No favorites", "Add items to favorites to pick from.", "warning");
    return;
  }
  const chosenId = forceId || favIds[Math.floor(Math.random() * favIds.length)];
  const product = PRODUCTS.find((p) => p.id === chosenId);
  if (!product) return;
  showPickModal(product);
  launchConfetti();
}

function showPickModal(product) {
  const modalEl = document.getElementById("pickModal");
  if (!modalEl) return;
  modalEl.querySelector(".pick-title").textContent = product.name;
  modalEl.querySelector(".pick-img").src = product.image;
  modalEl.querySelector(".pick-price").textContent = `₹${product.price.toLocaleString("en-IN")}`;
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
}

function launchConfetti() {
  const colors = ["#ff5da2", "#ff99cc", "#a3ffd1", "#cda9ff", "#fff2e8"];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.opacity = (0.7 + Math.random() * 0.3).toFixed(2);
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2500);
  }
}

// Countdown
function setupCountdown() {
  const el = document.getElementById("countdown-timer");
  if (!el) return;
  const target = Date.now() + 10 * 60 * 1000; // 10 minutes
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      el.textContent = "00:00:00";
      return;
    }
    const h = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
    const m = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    const s = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, "0");
    el.textContent = `${h}:${m}:${s}`;
    requestAnimationFrame(() => setTimeout(tick, 250));
  };
  tick();
}

