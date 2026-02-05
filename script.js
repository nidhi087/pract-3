let cartCount = 0;
let total = 0;

function addToCart(price) {
  cartCount++;
  total += price;

  document.getElementById("cartCount").innerText = cartCount;
  document.getElementById("totalPrice").innerText = total;
}
