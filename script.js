// ==============================
// AUTH CHECK
// ==============================
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// ==============================
// LOGOUT
// ==============================
// ==============================
// LOGOUT (FIXED)
// ==============================
document.addEventListener("DOMContentLoaded", function () {
    let logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (e) {
            e.preventDefault();

            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("currentUser");
            localStorage.removeItem("cart");
            localStorage.removeItem("orders");

            window.location.href = "login.html";
        });
    }
});
// ==============================
// SMOOTH SCROLL
// ==============================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// ==============================
// EMAILJS INIT
// ==============================
(function () {
    emailjs.init("QXqB5s2gBCigcVuzV");
})();

// ==============================
// CONTACT FORM
// ==============================
function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const button = form.querySelector("button");
    let isSending = false;

    button.onclick = function () {

        if (isSending) return;
        isSending = true;

        button.disabled = true;
        button.innerText = "Sending...";

        emailjs.sendForm(
            "service_tpx9t4c",
            "template_rux77cd",
            form
        ).then(() => {
            alert("Message sent successfully!");
            form.reset();
        }).catch((error) => {
            alert("Failed to send message");
            console.error(error);
        }).finally(() => {
            isSending = false;
            button.disabled = false;
            button.innerText = "Send Message";
        });
    };
}

// ==============================
// LOCATION MAP
// ==============================
function addLocationToContact() {
    let contact = document.getElementById("contact");
    let form = document.getElementById("contactForm");

    if (!contact || !form) return;

    let wrapper = document.createElement("div");
    wrapper.id = "contactWrapper";

    let formContainer = document.createElement("div");
    formContainer.id = "contactLeft";
    formContainer.appendChild(form);

    let locationBox = document.createElement("div");
    locationBox.id = "contactRight";

    locationBox.innerHTML = `
        <iframe 
            src="https://maps.google.com/maps?q=ananipalle&t=&z=13&ie=UTF8&iwloc=&output=embed">
        </iframe>
    `;

    wrapper.appendChild(formContainer);
    wrapper.appendChild(locationBox);

    contact.appendChild(wrapper);
}

// ==============================
// HEADER LOAD
// ==============================
function loadHeader() {
    fetch("header.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("headerContainer").innerHTML = data;
        });
}

// ==============================
// FILTER MENU
// ==============================
function filterMenu(category, btn) {
    let items = document.querySelectorAll(".menu-item");
    let buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");

    items.forEach(item => {
        if (category === "all" || item.classList.contains(category)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
}

// ==============================
// SEARCH MENU
// ==============================
function searchMenu() {
    let input = document.querySelector("input").value.toLowerCase();
    let items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        let name = item.querySelector("h3").innerText.toLowerCase();
        item.style.display = name.includes(input) ? "flex" : "none";
    });
}

// ==============================
// INIT
// ==============================
window.addEventListener("DOMContentLoaded", () => {
    loadHeader();
    addLocationToContact();
    setupContactForm();
});
// ==============================
// ADD CART BUTTON TO ALL ITEMS
// ==============================
function attachCartButtons() {
    let items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        let name = item.querySelector("h3").innerText;
        let price = item.querySelector("p").innerText;

        // create button
        let btn = document.createElement("button");
        btn.innerText = "Add to Cart";

        btn.onclick = function () {
            addToCart(name, price);
        };

        // add button to item
        item.appendChild(btn);
    });
}
window.addEventListener("load", function () {
    renderCart();
    createFloatingCartIcon();
    updateCartCount();
});
window.addEventListener("load", function () {
    attachCartButtons();
});