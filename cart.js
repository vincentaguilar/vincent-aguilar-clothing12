let cart = [];

function addToCart(name, price) {

cart.push({name, price});

alert(name + " added to cart!");

updateCart();

}

function updateCart(){

let cartItems = document.getElementById("cart-items");
let total = document.getElementById("cart-total");

if(!cartItems) return;

cartItems.innerHTML = "";

let sum = 0;

cart.forEach((item, index)=>{

let li = document.createElement("li");

li.innerHTML = item.name + " - $" + item.price +
" <button onclick='removeItem(" + index + ")'>Remove</button>";

cartItems.appendChild(li);

sum += item.price;

});

total.innerText = sum;

}

function removeItem(index){

cart.splice(index,1);

updateCart();

}