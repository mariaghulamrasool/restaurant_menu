const cart = {};
let orderCount = 0;


function addToCart(productName, productPrice) {
  // if (cart[productName]) {
  //   cart[productName].quantity += 1;
  //   cart[productName].totalPrice += productPrice;
    
  // } else {
  //   cart[productName] = {
  //     quantity: 1,
  //     totalPrice: productPrice,
  //   };
  // }
  orderCount++;
  updateOrderCount();
  // updateCartDisplay();
}

// function updateCartDisplay() {
//   const cartList = document.getElementById("cart");
//   cartList.style.display = "flex";
//   cartList.style.gap = "2vw";
//   cartList.style.flexWrap = "wrap"
  
//   cartList.innerHTML = "";
//   for (let product in cart) {
//     const listItem = document.createElement("li");
//     const qty = document.createElement("span");
//     qty.setAttribute("id", "qty");

//     const total = document.createElement("span");
//     total.setAttribute("id", "total");

//     qty.style.display = "block";
//     total.style.display = "block";



//     qty.innerText = `Quantity: ${cart[product].quantity}`;
//     total.innerText = `Total Price: Rs${cart[product].totalPrice}`;

//     listItem.innerText = `${product}`;
//     listItem.style.paddingBottom ="10px";

//     listItem.appendChild(qty);
//     listItem.appendChild(total);

//     cartList.appendChild(listItem);
//   }
// }

function updateOrderCount(){
  const order = document.getElementById("orderCount");
  order.innerText = orderCount;
}

