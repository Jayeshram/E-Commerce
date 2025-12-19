// AUTH CHECK
function checkAuth(){if(!localStorage.getItem("loggedIn")){window.location.href="login.html";}}
function logout(){localStorage.removeItem("loggedIn");window.location.href="login.html";}

// CART, WISHLIST & ORDERS
let cart=JSON.parse(localStorage.getItem("cart"))||[];
let wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];
let orders=JSON.parse(localStorage.getItem("orders"))||[];

function addToCart(button){
  let card=button.parentElement; let name=card.dataset.name; let price=parseInt(card.dataset.price); let qty=parseInt(card.querySelector("input").value); let itemIndex=cart.findIndex(i=>i.name===name);
  if(itemIndex>-1){cart[itemIndex].qty+=qty;}else{cart.push({name,price,qty,img:card.querySelector("img").src});}
  localStorage.setItem("cart",JSON.stringify(cart)); alert(`${name} added to cart`); displayCart();
}

function addToWishlist(button){
  let card=button.parentElement; let name=card.dataset.name; let price=parseInt(card.dataset.price); let itemIndex=wishlist.findIndex(i=>i.name===name);
  if(itemIndex===-1){wishlist.push({name,price,img:card.querySelector("img").src});}
  localStorage.setItem("wishlist",JSON.stringify(wishlist)); alert(`${name} added to wishlist`); displayWishlist();
}

function removeWishlistItem(index){ wishlist.splice(index,1); localStorage.setItem("wishlist",JSON.stringify(wishlist)); displayWishlist();}
function removeCartItem(index){cart.splice(index,1); localStorage.setItem("cart",JSON.stringify(cart)); displayCart();}

// DISPLAY CART
function displayCart(){let cartItems=document.getElementById("cartItems"); if(!cartItems) return; cartItems.innerHTML=""; let total=0;
cart.forEach((item,index)=>{total+=item.price*item.qty;
cartItems.innerHTML+=`<div>${item.name} - ₹${item.price} x ${item.qty} <button onclick="removeCartItem(${index})">❌</button></div>`});
document.getElementById("total").innerText=total;}

// GO TO PAYMENT
function goToPayment(){if(cart.length===0){alert("Cart is empty"); return;} localStorage.setItem("cart",JSON.stringify(cart)); window.location.href="payment.html";}

// SEARCH & PRICE FILTER
function filterProducts(){
  let input=document.getElementById("search").value.toLowerCase();
  let minPrice=parseInt(document.getElementById("minPrice").value)||0;
  let maxPrice=parseInt(document.getElementById("maxPrice").value)||Infinity;
  let products=document.querySelectorAll(".card");
  products.forEach(card=>{
    let name=card.dataset.name.toLowerCase();
    let price=parseInt(card.dataset.price);
    card.style.display=(name.includes(input)&&price>=minPrice&&price<=maxPrice)?"block":"none";
  });
}

// DISPLAY WISHLIST
function displayWishlist(){let wishlistItems=document.getElementById("wishlistItems"); if(!wishlistItems) return; wishlistItems.innerHTML="";
wishlist.forEach((item,index)=>{wishlistItems.innerHTML+=`<div class="card"><img src="${item.img}"><h4>${item.name}</h4><p>₹${item.price}</p><button onclick="removeWishlistItem(${index})">Remove ❌</button></div>`});}

// DISPLAY ORDERS
function displayOrders(){
  let orderItems=document.getElementById("orderItems"); if(!orderItems) return;
  if(orders.length===0){orderItems.innerHTML="<p>No orders yet</p>"; document.getElementById("grandTotal").innerText="Grand Total: ₹0"; return;}
  orderItems.innerHTML=""; let grandTotal=0;
  orders.forEach(order=>{let total=order.price*order.qty; grandTotal+=total;
    orderItems.innerHTML+=`<div class="card"><img src="${order.img}"><h4>${order.name}</h4><p>₹${order.price} x ${order.qty}</p><p>Total: ₹${total}</p></div>`;});
  document.getElementById("grandTotal").innerText="Grand Total: ₹"+grandTotal;
}

// PAYMENT PROCESS
function processPayment(){
  let cardName=document.getElementById("cardName").value.trim();
  let cardNumber=document.getElementById("cardNumber").value.trim();
  let expiry=document.getElementById("expiry").value.trim();
  let cvv=document.getElementById("cvv").value.trim();
  let error=document.getElementById("paymentError");

  if(!cardName||!cardNumber||!expiry||!cvv){error.innerText="Please fill all fields"; return;}
  if(cardNumber.length!==16||isNaN(cardNumber)){error.innerText="Invalid card number"; return;}
  if(!/^\d{2}\/\d{2}$/.test(expiry)){error.innerText="Invalid expiry MM/YY"; return;}
  if(cvv.length!==3||isNaN(cvv)){error.innerText="Invalid CVV"; return;}

  cart.forEach(item=>orders.push(item));
  localStorage.setItem("orders",JSON.stringify(orders));
  cart=[]; localStorage.setItem("cart",JSON.stringify(cart));
  alert("Payment successful! Order placed."); window.location.href="orders.html";
}

displayCart();
displayWishlist();
/* ===== ORDERS ===== */
function loadOrders() {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let list = document.getElementById("ordersList");
  let total = 0;

  list.innerHTML = "";

  orders.forEach((item, index) => {
    total += item.price * item.qty;

    list.innerHTML += `
      <div class="order-card fade-in">
        <img src="${item.img}">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.qty}</p>
          <p>Total: ₹${item.price * item.qty}</p>
          <button class="cancel-btn" onclick="cancelOrder(${index})">
            ❌ Cancel
          </button>
        </div>
      </div>
    `;
  });

  document.getElementById("orderTotal").innerText = total;
}

function cancelOrder(index) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.splice(index, 1);
  localStorage.setItem("orders", JSON.stringify(orders));
  loadOrders();
}

/* ===== PAYMENT ===== */
function makePayment() {
  let name = cardName.value.trim();
  let number = cardNumber.value.trim();
  let cvv = document.getElementById("cvv").value.trim();
  let msg = document.getElementById("payMsg");

  if (!name || number.length !== 16 || cvv.length !== 3) {
    msg.style.color = "red";
    msg.innerText = "❌ Invalid payment details";
    return;
  }

  msg.style.color = "green";
  msg.innerText = "✅ Payment Successful!";

  setTimeout(() => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(...cart);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    window.location.href = "orders.html";
  }, 1500);
}

