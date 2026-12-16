document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartBadge");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toastInstance = toastEl && window.bootstrap ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!listEl || !totalEl) return;

    listEl.innerHTML = "";
    if (cart.length === 0) {
      listEl.innerHTML = '<li class="list-group-item text-secondary">Your cart is currently empty.</li>';
      totalEl.textContent = "RM 0.00";
      return;
    }

    let sum = 0;
    cart.forEach((item, index) => {
      sum += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.textContent = `${index + 1}. ${item.name}`;

      const priceSpan = document.createElement("span");
      priceSpan.className = "fw-semibold";
      priceSpan.textContent = `RM ${item.price.toFixed(2)}`;

      li.appendChild(priceSpan);
      listEl.appendChild(li);
    });

    totalEl.textContent = `RM ${sum.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name") || "Item";
      const price = parseFloat(button.getAttribute("data-price") || "0");

      cart.push({ name, price });
      renderCart();

      if (toastBodyEl && toastInstance) {
        toastBodyEl.textContent = `${name} (RM ${price.toFixed(2)}) added to cart.`;
        toastInstance.show();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        event.preventDefault();
        alert("Thanks for contacting TechZone! We will reply soon.");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
        return;
      }
      contactForm.classList.add("was-validated");
    });
  }
});