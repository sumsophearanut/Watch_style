let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

function displayCart() {
  const cartSection = document.getElementById("cart");
  const totalElement = document.getElementById("total");
  if (!cartSection) return;

  cartSection.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${item.name}</h3><p>$${item.price}</p>`;
    cartSection.appendChild(div);
    total += item.price;
  });

  totalElement.textContent = "Total: $" + total;
}

displayCart();