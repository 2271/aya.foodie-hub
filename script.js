let cart = {};

document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".add").forEach(btn => {
    btn.addEventListener("click", function () {

      let card = this.closest(".card");

      let name = card.querySelector("h4").innerText;
      let price = parseFloat(
        card.querySelector(".price").innerText.replace("$", "").trim()
      );

      if (cart[name]) {
        cart[name].qty += 1;
      } else {
        cart[name] = {
          price: price,
          qty: 1
        };
      }

      updateCart();
    });
  });

});

function increase(name) {
  cart[name].qty += 1;
  updateCart();
}

function decrease(name) {
  cart[name].qty -= 1;

  if (cart[name].qty <= 0) {
    delete cart[name];
  }

  updateCart();
}

function updateCart() {

  let box = document.getElementById("cart-items");
  box.innerHTML = "";

  let total = 0;

  Object.keys(cart).forEach(name => {

    let item = cart[name];
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    box.innerHTML += `
      <div style="margin-bottom:10px; border-bottom:1px solid #ddd; padding-bottom:5px">
        
        <strong>${name}</strong><br>

        $${item.price} Ã— ${item.qty} = $${itemTotal}

        <div style="margin-top:5px">
          <button onclick="decrease('${name}')">-</button>
          <button onclick="increase('${name}')">+</button>
        </div>

      </div>
    `;
  });

  document.getElementById("total").innerText = total.toFixed(2);
}
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle?.querySelector("i");
const savedTheme = localStorage.getItem("foodie-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function setTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark-mode", isDark);

  if (themeToggle && themeIcon) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  localStorage.setItem("foodie-theme", nextTheme);
  setTheme(nextTheme);
});
