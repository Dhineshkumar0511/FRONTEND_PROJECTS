const cartItems = [];

function addToCart(productName, productPrice, productImage) {
  const item = { name: productName, price: productPrice, image: productImage };
  cartItems.push(item);
}

function showCart() {
  const cartItemsList = document.getElementById('cart-items');
  cartItemsList.innerHTML = '';

  cartItems.forEach(item => {
    const cartItem = document.createElement('li');
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div>
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${item.price}</p>
      </div>
    `;
    cartItemsList.appendChild(cartItem);
  });

  document.getElementById('cart').style.display = 'block';
}

let totalPrice = 0;  
  
function addToCart(productName, productPrice) {  
    // Add the item's price to the total price  
    totalPrice += productPrice;  
    // Update the total price displayed  
    updateTotalPriceDisplay();  
}  
  
function updateTotalPriceDisplay() {  
    const totalPriceElement = document.getElementById('total-price');  
    totalPriceElement.textContent = totalPrice.toFixed(2);  
}  
