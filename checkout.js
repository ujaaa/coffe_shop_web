document.addEventListener("DOMContentLoaded", () => {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = parseInt(localStorage.getItem("total")) || 0;

  const list = document.getElementById("checkoutItems");
  const totalEl = document.getElementById("checkoutTotal");
  const form = document.getElementById("checkoutForm");

  // format rupiah
  function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
  }

  // tampilkan item
  if (list) {
    list.innerHTML = "";

    if (cart.length === 0) {
      list.innerHTML = "<p>Cart kosong 😢</p>";
    } else {
      cart.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `
          <span>${item.name}</span>
          <span>Rp ${formatRupiah(item.price)}</span>
        `;
        list.appendChild(li);
      });
    }
  }

  // tampilkan total
  if (totalEl) {
    totalEl.textContent = formatRupiah(total);
  }

  // submit form
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();

      if (cart.length === 0) {
        alert("Cart masih kosong 😅");
        return;
      }

      alert("Order berhasil! ☕🔥");

      localStorage.removeItem("cart");
      localStorage.removeItem("total");

      window.location.href = "index.html";
    });
  }

});