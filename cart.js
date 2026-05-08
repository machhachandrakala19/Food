// ==============================
// CART LOAD
// ==============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==============================
// SAVE CART
// ==============================
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ==============================
// UPDATE CART COUNT
// ==============================
function updateCartCount() {
    let count = cart.reduce((total, item) => total + item.quantity, 0);

    let cartCount = document.getElementById("cartCount");
    if (cartCount) {
        cartCount.innerText = count;
    }
}

// ==============================
// ADD TO CART
// ==============================
function addToCart(name, price) {
    price = parseInt(price);

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    renderCartPanel();
}

// ==============================
// REMOVE ITEM
// ==============================
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCartPanel();
}

// ==============================
// CLEAR CART
// ==============================
function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
    renderCartPanel();
}

// ==============================
// CREATE FLOATING CART ICON
// ==============================
function createFloatingCartIcon() {
    if (document.getElementById("floatingCart")) return;

    let icon = document.createElement("div");
    icon.id = "floatingCart";

    icon.innerHTML = `🛒 <span id="cartCount">0</span>`;

    icon.style.position = "fixed";
    icon.style.bottom = "540px";
    icon.style.right = "50px";
    icon.style.background = "#f86713";
    icon.style.color = "#de7b11e3";
    icon.style.padding = "10px 15px";
    icon.style.borderRadius = "50px";
    icon.style.cursor = "pointer";
    icon.style.zIndex = "1000";

    icon.onclick = toggleCartPanel;

    document.body.appendChild(icon);
}

// ==============================
// TOGGLE CART PANEL
// ==============================
function toggleCartPanel() {
    let panel = document.getElementById("cartPanel");

    // Toggle if exists
   if (panel) {
    if (panel.style.right === "20px") {
        panel.style.right = "-320px"; // close
    } else {
        panel.style.right = "20px"; // open
    }
    return;
}

    // Create panel
    panel = document.createElement("div");
    panel.id = "cartPanel";

    panel.style.position = "fixed";
    panel.style.right = "20px";
    panel.style.bottom = "80px";
    panel.style.width = "300px";
    panel.style.maxHeight = "400px";
    panel.style.overflowY = "auto";
    panel.style.background = "#fff";
    panel.style.border = "1px solid #ccc";
    panel.style.borderRadius = "10px";
    panel.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
    panel.style.padding = "15px";
    panel.style.zIndex = "9999";
    panel.style.right = "-320px";
    panel.style.transition = "0.3s";

    panel.innerHTML = `
        <h3>Your Cart</h3>
        <ul id="cartPanelItems" style="padding-left: 15px;"></ul>
        <p id="cartTotal" style="font-weight:bold;"></p>

        <button onclick="checkout()" style="width:100%; margin-top:10px;">
            Checkout
        </button>

        <button onclick="clearCart()" style="width:100%; margin-top:5px;">
            Clear Cart
        </button>
    `;

    document.body.appendChild(panel);
    setTimeout(() => {
    panel.style.right = "20px";
}, 10);
    renderCartPanel();
}

// ==============================
// RENDER CART PANEL
// ==============================
function renderCartPanel() {
    let list = document.getElementById("cartPanelItems");
    let totalBox = document.getElementById("cartTotal");

    if (!list || !totalBox) return;

    list.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        let li = document.createElement("li");
        li.innerHTML = `
    ${item.name}
    <div>
        <button onclick="decreaseQty(${index})">-</button>
        ${item.quantity}
        <button onclick="increaseQty(${index})">+</button>
    </div>
    ₹${item.price * item.quantity}
    <button onclick="removeItem(${index})">X</button>
`;

        list.appendChild(li);
    });

    totalBox.innerText = "Total: ₹" + total;
}
function increaseQty(index) {
    cart[index].quantity += 1;
    saveCart();
    updateCartCount();
    renderCartPanel();
}

function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartCount();
    renderCartPanel();
}

// ==============================
// CHECKOUT
// ==============================
function checkout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    // Save cart data for payment page
    localStorage.setItem("order", JSON.stringify(cart));

    // Redirect to payment page
    window.location.href = "payment.html";
}

// ==============================
// INIT
// ==============================
window.addEventListener("load", function () {
    createFloatingCartIcon();
    updateCartCount();
});
function logout() {
    // remove login flag
    localStorage.removeItem("isLoggedIn");

    // optional: clear cart also
    localStorage.removeItem("cart");

    // redirect to login page
    window.location.href = "login.html";
}