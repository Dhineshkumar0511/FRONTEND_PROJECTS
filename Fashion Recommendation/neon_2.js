let cartItems = [];  
  
// Function to add item to the cart  
function addToCart(productName, productPrice, productImage) {  
    const item = {  
        name: productName,  
        price: productPrice,  
        image: productImage  
    };  
    cartItems.push(item);  
    localStorage.setItem('cartItems', JSON.stringify(cartItems));  
}  
  
// Function to view cart  
function viewCart() {  
    window.location.href = 'cart.html';  
}  
  
// Function to load cart items on the cart page  
function loadCartItems() {  
    const storedItems = localStorage.getItem('cartItems');  
    if (storedItems) {  
        cartItems = JSON.parse(storedItems);  
        displayCartItems();  
    }  
}  
  
// Function to display cart items  
function displayCartItems() {  
    const cartItemsContainer = document.getElementById('cart-items');  
    const totalPriceElement = document.getElementById('total-price');  
    let totalPrice = 0;  
  
    cartItems.forEach(item => {  
        const itemElement = document.createElement('div');  
        itemElement.innerHTML = `  
            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px;">  
            <p>${item.name} - $${item.price.toFixed(2)}</p>  
        `;  
        cartItemsContainer.appendChild(itemElement);  
        totalPrice += item.price;  
    });  
  
    totalPriceElement.textContent = totalPrice.toFixed(2);  
}  
  
// Call loadCartItems if on the cart page  
if (window.location.pathname.endsWith('cart.html')) {  
    loadCartItems();  
} 