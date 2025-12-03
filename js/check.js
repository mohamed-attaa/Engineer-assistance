document.getElementById("placeOrder").addEventListener("click", function () {
    alert("Your order has been placed successfully!");
});
/* ===============================
      CHECKOUT PAGE SYSTEM
================================*/

window.onload = () => loadCart();

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("orderDetails");

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    let html = "";
    let subtotal = 0;

    cart.forEach((item, i) => {
        let total = item.qty * item.price;
        subtotal += total;

        html += `
        <div class="product">
            <img src="${item.img}">
            <div class="info">
                <h4>${item.name}</h4>
                <p>Price: $${item.price}</p>

                <div class="qty-box">
                    <button onclick="changeQty(${i}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${i}, 1)">+</button>
                </div>
            </div>

            <p class="total">$${total}</p>
            <button class="delete" onclick="removeItem(${i})">X</button>
        </div>
        `;
    });

    let tax = subtotal * 0.15;
    let shipping = 5;
    let final = subtotal + tax + shipping;

    html += `
      <div class="summary">
        <p>Subtotal: $${subtotal}</p>
        <p>Shipping: $${shipping}</p>
        <p>Tax (15%): $${tax.toFixed(2)}</p>
        <h3>Total: $${final.toFixed(2)}</h3>
      </div>
    `;

    container.innerHTML = html;
}

function changeQty(index, num) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart[index].qty += num;

    if (cart[index].qty <= 0) cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}
