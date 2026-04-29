document.addEventListener("DOMContentLoaded", () => {

  // ==========================
  // AMBIL DATA STORAGE
  // ==========================
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = parseInt(localStorage.getItem("total")) || 0;

  // ==========================
  // TAMBAH KE CART (GLOBAL)
  // ==========================
  window.addToCart = function(name, price) {
    cart.push({ name, price });
    total += price;

    saveCart();
    updateCart();
  }

  // ==========================
  // SIMPAN
  // ==========================
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", total);
  }

  // ==========================
  // UPDATE CART
  // ==========================
  function updateCart() {
    const list = document.getElementById("cartItems");
    const totalEl = document.getElementById("total");
    const count = document.getElementById("cartCount");

    if (!list || !totalEl || !count) return;

    list.innerHTML = "";

    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.name} - Rp${item.price}
        <button class="remove-btn" onclick="removeItem(${index})">x</button>
      `;
      list.appendChild(li);
    });

    totalEl.textContent = total;
    count.textContent = cart.length;
  }

  // ==========================
  // HAPUS ITEM (GLOBAL)
  // ==========================
  window.removeItem = function(index) {
    total -= cart[index].price;
    cart.splice(index, 1);

    saveCart();
    updateCart();
  }

  // ==========================
  // BUKA CART
  // ==========================
  const cartIcon = document.getElementById("cartIcon");
  const cartBox = document.getElementById("cart");
  const overlay = document.getElementById("overlay");

  if (cartIcon && cartBox && overlay) {
    cartIcon.onclick = () => {
      cartBox.classList.add("active");
      overlay.classList.add("active");
    };
  }

  // ==========================
  // TUTUP CART
  // ==========================
  window.closeCart = function() {
    if (cartBox && overlay) {
      cartBox.classList.remove("active");
      overlay.classList.remove("active");
    }
  }

  if (overlay) {
    overlay.onclick = closeCart;
  }

  // ==========================
  // MOBILE MENU
  // ==========================
  const toggle = document.getElementById("menuToggle");
  if (toggle) {
    toggle.onclick = () => {
      const nav = document.getElementById("navMenu");
      if (nav) nav.classList.toggle("active");
    };
  }

  // ==========================
  // SCROLL REVEAL
  // ==========================
  const reveals = document.querySelectorAll(".reveal");

  window.addEventListener("scroll", () => {
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 100) {
        el.classList.add("active");
      }
    });
  });

  // ==========================
  // NAVBAR SCROLL
  // ==========================
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector("header");
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  // ==========================
  // CHECKOUT
  // ==========================
  window.goToCheckout = function() {
    window.location.href = "checkout.html";
  }

  // ==========================
  // LOAD AWAL
  // ==========================
  updateCart();

});