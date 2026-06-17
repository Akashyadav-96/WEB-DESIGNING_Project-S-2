let total = 0;
let cartCount = 0;

function addToCart(item, price){

    const cart = document.getElementById("cartItems");

    const li = document.createElement("li");

    li.textContent = `${item} - ₹${price}`;

    cart.appendChild(li);

    total += price;
    cartCount++;

    document.getElementById("total").innerText = total;
}

function clearCart(){

    document.getElementById("cartItems").innerHTML = "";

    total = 0;
    cartCount = 0;

    document.getElementById("total").innerText = total;
}

function openCheckout(){

    if(cartCount === 0){
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkoutTotal").innerText = total;

    document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout(){

    document.getElementById("checkoutModal").style.display = "none";
}

function placeOrder(){

    const name = document.getElementById("customerName").value.trim();

    const address = document.getElementById("address").value.trim();

    if(name === "" || address === ""){
        alert("Please fill all details.");
        return;
    }

    alert(
        `🎉 Order Placed Successfully!\n\nCustomer: ${name}\nAddress: ${address}\nTotal: ₹${total}`
    );

    clearCart();

    document.getElementById("customerName").value = "";
    document.getElementById("address").value = "";

    closeCheckout();
}

window.onclick = function(event){

    const modal = document.getElementById("checkoutModal");

    if(event.target === modal){
        closeCheckout();
    }
};