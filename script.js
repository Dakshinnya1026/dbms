let products = [];
let cart = [];

// --- ADMIN FUNCTIONS ---
function addProduct() {
  const name = document.getElementById('pname').value;
  const price = document.getElementById('pprice').value;
  const stock = document.getElementById('pstock').value;
  products.push({ name, price, stock });
  localStorage.setItem('products', JSON.stringify(products));
  displayProducts();
  document.getElementById('productForm').reset();
  return false;
}

function displayProducts() {
  let productList = document.getElementById('productList');
  if (!productList) return;
  let data = JSON.parse(localStorage.getItem('products')) || [];
  productList.innerHTML = "";
  data.forEach((p, i) => {
    productList.innerHTML += `
      <div class='product'>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>Stock: ${p.stock}</p>
      </div>`;
  });
}

// --- CUSTOMER FUNCTIONS ---
function loadShopProducts() {
  let shop = document.getElementById('shopProducts');
  if (!shop) return;
  let data = JSON.parse(localStorage.getItem('products')) || [];
  shop.innerHTML = "";
  data.forEach((p, i) => {
    shop.innerHTML += `
      <div class='product'>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${i})">Add to Cart</button>
      </div>`;
  });
}

function addToCart(i) {
  let data = JSON.parse(localStorage.getItem('products')) || [];
  cart.push(data[i]);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert("Added to Cart!");
}

function showCart() {
  let cartDiv = document.getElementById('cartItems');
  if (!cartDiv) return;
  let data = JSON.parse(localStorage.getItem('cart')) || [];
  cartDiv.innerHTML = "";
  data.forEach((p, i) => {
    cartDiv.innerHTML += `
      <div class='product'>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
      </div>`;
  });
}

function showSummary() {
  let summary = document.getElementById('orderSummary');
  if (!summary) return;
  let data = JSON.parse(localStorage.getItem('cart')) || [];
  let total = data.reduce((sum, p) => sum + parseFloat(p.price), 0);
  summary.innerHTML = `
    <p>Total Items: ${data.length}</p>
    <p>Total Price: ₹${total}</p>`;
}

function confirmOrder() {
  alert("Order placed successfully! 🎉");
  localStorage.removeItem('cart');
  window.location.href = 'products.html';
}

// --- AUTO LOAD ---
window.onload = function() {
  displayProducts();
  loadShopProducts();
  showCart();
  showSummary();
};
