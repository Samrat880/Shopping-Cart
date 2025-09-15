document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Product 1", price: 29.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 59.99 },
  ];

  const cart = [];

  const productList = document.getElementById("product-list");
  const carttItem = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart"); // ✅ fixed
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  // ✅ loop products
  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}</span>
            <button data-id="${product.id}">Add to cart</button>
        `;
    productList.appendChild(productDiv);
  });

  // ✅ event delegation
  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      // ✅ fixed
      const productID = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === productID); // ✅ fixed
      addToCart(product);
    }
  });

  function addToCart(product) {
    cart.push(product);
    renderCart();
  }

  function renderCart() {
    carttItem.innerHTML = "";
    let totalPrice = 0;

    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");

      cart.forEach((item) => {
        totalPrice += item.price;
        const cartItem = document.createElement("div");
        cartItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        carttItem.appendChild(cartItem); // ✅ fixed
        totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    });
    
} else {
    emptyCartMessage.classList.remove("hidden");
    totalPriceDisplay.textContent = `$0.00`;
    //   cartTotalMessage.classList.add("hidden");
    }
  }

  checkOutBtn.addEventListener('click', () => {
    cart.length = 0;
    alert("CheckOut successfully")
    renderCart();
  })
});
