let catalog = [];
let cart = [];

document.addEventListener("DOMContentLoaded", () => {
  loadCatalogData();
  setupProfileTab();
});

// Switch Tab Layout View System
function switchTab(tabName) {
  const views = document.querySelectorAll(".tab-view");
  const buttons = document.querySelectorAll(".meesho-tabs button");
  
  if (views) views.forEach(view => view.style.display = "none");
  if (buttons) buttons.forEach(btn => btn.classList.remove("active-tab"));
  
  const targetView = document.getElementById(`view-${tabName}`);
  const targetTab = document.getElementById(`tab-${tabName}`);

  if (targetView) targetView.style.display = "block";
  if (targetTab) targetTab.classList.add("active-tab");

  if (tabName === 'account') setupProfileTab();
  if (tabName === 'orders') loadMyOrders(); // Automatically loads purchase dashboard records on entry
}

// Loads product data safely from the backend server
function loadCatalogData() {
  fetch("http://localhost:5000/api/products")
    .then(res => {
      if (!res.ok) throw new Error("HTTP error! status: " + res.status);
      return res.json();
    })
    .then(data => {
      catalog = data;
      renderGrid(catalog, "home-products");
    })
    .catch(err => {
      console.error("Could not pull products from your API server:", err);
      const homeGrid = document.getElementById("home-products");
      if (homeGrid) {
        homeGrid.innerHTML = `
          <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #ff4757;">
            <h3>⚠️ Backend Connection Offline</h3>
            <p>Please ensure you ran <strong>node server.js</strong> in your backend terminal window and that port 5000 is listening.</p>
          </div>`;
      }
    });
}

// Renders the products cleanly inside your grid selectors
function renderGrid(items, targetContainerId) {
  const grid = document.getElementById(targetContainerId);
  
  if (!grid) {
    console.warn(`Target grid container element "#${targetContainerId}" was not found in the DOM.`);
    return;
  }
  
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = `<p class="empty-txt">No products match this selection query.</p>`;
    return;
  }

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    
    card.innerHTML = `
      <div class="img-container">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.pexels.com/photos/9944062/pexels-photo-9944062.jpeg?auto=compress&cs=tinysrgb&w=300'">
      </div>
      <div class="product-info">
        <h4 class="brand-title">${product.name}</h4>
        <div class="price-row">
          <span class="curr-price">₹${product.price}</span>
          <span class="old-price">₹${product.oldPrice}</span>
          <span class="discount-label">50% OFF</span>
        </div>
        <p class="delivery-badge">✨ Free Delivery Available</p>
        <p class="stock-qty">⚠️ ${product.quantity}</p>
        <div class="meta-specs" style="font-size:12px; margin: 8px 0; color:#666;">
          <div><strong>Material:</strong> ${product.material || 'N/A'}</div>
          <div><strong>Colour:</strong> ${product.colour || 'N/A'}</div>
        </div>
        <button class="add-cart-btn" onclick="addToCart(${product.id})">🛒 Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Filters data by category selections
function filterCategory(categoryName) {
  const filtered = catalog.filter(p => p.category.toLowerCase() === categoryName.toLowerCase());
  const categoryContainer = document.getElementById("category-products");
  if (categoryContainer) {
    renderGrid(filtered, "category-products");
  }
}

// Search utility matching terms against titles, categories, and colors
function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = catalog.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query) ||
    (p.colour && p.colour.toLowerCase().includes(query))
  );
  renderGrid(filtered, "home-products");
}

function addToCart(productId) {
  const item = catalog.find(p => p.id === productId);
  if (!item) return;
  
  cart.push(item);
  const countSpan = document.getElementById("cart-count");
  if (countSpan) countSpan.innerText = cart.length;
  
  alert(`Added ${item.name} to your cart!`);
  updateCartView();
}

function updateCartView() {
  const list = document.getElementById("cart-items-list");
  const totalSpan = document.getElementById("total-price");
  if (!list || !totalSpan) return;
  
  list.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = "<p>Your shopping bag is completely empty.</p>";
    totalSpan.innerText = "0";
    return;
  }

  cart.forEach((item, idx) => {
    total += item.price;
    list.innerHTML += `
      <li class="cart-item-row" style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; background:#fff; padding:10px; border-radius:8px;">
        <img src="${item.image}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;">
        <div class="item-details" style="flex:1; margin-left:15px;">
          <h4 style="font-size:14px;">${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
        <button class="rm-btn" onclick="removeFromCart(${idx})" style="background:none; border:none; color:#ff4757; cursor:pointer;">❌ Remove</button>
      </li>
    `;
  });
  totalSpan.innerText = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  const countSpan = document.getElementById("cart-count");
  if (countSpan) countSpan.innerText = cart.length;
  updateCartView();
}

function placeOrder() {
  const activeSessionUser = localStorage.getItem("loggedInUser");
  if (!activeSessionUser) {
    alert("Please log in before checking out.");
    window.location.href = "login.html";
    return;
  }

  if (cart.length === 0) {
    alert("Your shopping cart is empty.");
    return;
  }

  const userObj = JSON.parse(activeSessionUser);
  const totalSum = parseInt(document.getElementById("total-price").innerText) || 0;
  const payMethod = document.getElementById("paymentMethod") ? document.getElementById("paymentMethod").value : "Cash on Delivery";

  const payload = {
    user: userObj.name,
    email: userObj.email,
    items: cart,
    totalAmount: totalSum,
    paymentMethod: payMethod
  };

  fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(res => res.json())
  .then(resData => {
    if (resData.success) {
      alert(`Order Placed Successfully!\nID: ${resData.order.orderId}`);
      cart = [];
      const countSpan = document.getElementById("cart-count");
      if (countSpan) countSpan.innerText = "0";
      updateCartView();
      switchTab('orders'); // Jump directly to checkout dashboard tracker
    }
  })
  .catch(err => alert("Error transmitting checkout data: " + err));
}

// NEW FUNCTION: Filters and displays specific logged-in user orders
function loadMyOrders() {
  const ordersContainer = document.getElementById("my-orders-list");
  const activeSessionUser = localStorage.getItem("loggedInUser");

  if (!ordersContainer) return;

  if (!activeSessionUser) {
    ordersContainer.innerHTML = `
      <div class="order-notice-box" style="text-align:center; padding:30px; background:#fff; border-radius:8px;">
        <p>⚠️ You must be logged in to view your orders.</p>
        <button onclick="window.location.href='login.html'" style="margin-top:10px; padding:10px 20px; background:#f43397; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold;">Go to Login</button>
      </div>`;
    return;
  }

  const currentUser = JSON.parse(activeSessionUser);

  fetch("http://localhost:5000/api/orders")
    .then(res => res.json())
    .then(allOrders => {
      // Filter out only orders belonging to the currently logged-in user email ID
      const myOrders = allOrders.filter(o => o.email === currentUser.email);
      ordersContainer.innerHTML = "";

      if (myOrders.length === 0) {
        ordersContainer.innerHTML = `<p style="text-align:center; color:#666; padding:20px;">You haven't placed any orders yet.</p>`;
        return;
      }

      // Display most recent purchases first
      myOrders.slice().reverse().forEach(ord => {
        let itemsHtml = ord.items.map(item => `
          <div class="ordered-item-row" style="display:flex; align-items:center; gap:15px; padding:8px 0; border-bottom:1px dashed #eee;">
            <img src="${item.image}" style="width:50px; height:50px; object-fit:cover; border-radius:6px;">
            <div>
              <p style="font-weight:bold; font-size:14px; color:#333;">${item.name}</p>
              <p style="color:green; font-size:13px;">₹${item.price}</p>
            </div>
          </div>
        `).join("");

        ordersContainer.innerHTML += `
          <div class="user-order-card" style="background:#fff; padding:20px; border-radius:10px; margin-bottom:15px; box-shadow:0 2px 8px rgba(0,0,0,0.05);">
            <div style="display:flex; justify-content:between; align-items:center; border-bottom:1px solid #eee; padding-bottom:10px; margin-bottom:10px; flex-wrap:wrap; gap:10px;">
              <div>
                <span style="background:#f43397; color:#fff; padding:4px 8px; border-radius:4px; font-size:12px; font-weight:bold; margin-right:10px;">Order Active</span>
                <strong>ID: ${ord.orderId}</strong>
              </div>
              <span style="color:#888; font-size:12px; margin-left:auto;">📅 ${ord.timestamp}</span>
            </div>
            <div class="items-ordered-list">${itemsHtml}</div>
            <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; font-size:14px;">
              <p>Method: <strong>${ord.paymentMethod}</strong></p>
              <p>Total Paid: <strong style="font-size:18px; color:#f43397;">₹${ord.totalAmount}</strong></p>
            </div>
          </div>
        `;
      });
    })
    .catch(err => {
      console.error(err);
      ordersContainer.innerHTML = `<p style="color:red;">Failed to retrieve active client history ledger rows from cloud endpoint.</p>`;
    });
}

function setupProfileTab() {
  const accountBox = document.getElementById("account-info");
  const adminBox = document.getElementById("admin-panel");
  const activeSessionUser = localStorage.getItem("loggedInUser");

  if (!accountBox) return;

  if (!activeSessionUser) {
    accountBox.innerHTML = `<p class="warn-txt">No active session found. <a href="login.html">Login here</a></p>`;
    if (adminBox) adminBox.style.display = "none";
    return;
  }

  const user = JSON.parse(activeSessionUser);

  accountBox.innerHTML = `
    <h3>Welcome, ${user.name}!</h3>
    <p><strong>Email Identity:</strong> ${user.email}</p>
    <p><strong>Role Account Status:</strong> ${user.role}</p>
    <button onclick="localStorage.removeItem('loggedInUser'); window.location.reload();" class="logout-btn" style="margin-top:15px; padding:8px 16px; background:#ff4757; color:#fff; border:none; border-radius:4px; cursor:pointer;">Log Out</button>
  `;

  if (user.role === "Admin" && adminBox) {
    adminBox.style.display = "block";
    fetch("http://localhost:5000/api/orders")
      .then(res => res.json())
      .then(orders => {
        const list = document.getElementById("admin-orders-list");
        if (!list) return;
        list.innerHTML = "";
        if (orders.length === 0) { list.innerHTML = "<p>No orders recorded on the system database.</p>"; return; }
        
        orders.slice().reverse().forEach(ord => {
          list.innerHTML += `
            <div class="admin-order-msg" style="border-bottom:1px solid #ddd; padding:10px 0;">
              <p><strong>Order ID:</strong> ${ord.orderId} | 📅 ${ord.timestamp}</p>
              <p><strong>Buyer:</strong> ${ord.user} (${ord.email})</p>
              <p><strong>Items:</strong> ${ord.items.map(i => i.name).join(", ")}</p>
              <p><strong>Amount:</strong> ₹${ord.totalAmount} (${ord.paymentMethod})</p>
            </div>
          `;
        });
      });
  } else if (adminBox) {
    adminBox.style.display = "none";
  }
}