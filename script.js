let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  displayCart();
}

function displayCart() {
  let list = document.getElementById("cartList");
  list.innerHTML = "";

  cart.forEach((c) => {
    let li = document.createElement("li");
    li.textContent = c.item + " - ₹" + c.price;
    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function placeOrder() {
  let name = document.getElementById("name").value;
  let address = document.getElementById("address").value;
  let phone = document.getElementById("phone").value;
  let payment = document.getElementById("payment").value;

  if (name === "" || address === "" || phone === "" || cart.length === 0) {
    alert("Please fill all details and add items!");
    return;
  }

  alert(
    "Order Placed Successfully!\n\n" +
    "Name: " + name +
    "\nAddress: " + address +
    "\nPhone: " + phone +
    "\nPayment: " + payment +
    "\nTotal: ₹" + total +
    "\n\nThank you for ordering from GOPZZ Ice Cream Shop 🍨"
  );

  // Reset
  cart = [];
  total = 0;
  displayCart();
}