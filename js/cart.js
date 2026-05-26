let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

// Format price function
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);
}

// RENDER CART
function renderCart(){

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--muted);">
            <p style="font-size: 18px;">Your bag is empty! 👜</p>
            <a href="katalog.html" class="btn" style="margin-top: 20px;">Start Shopping</a>
        </div>
        `;
        totalPriceEl.innerText = "Total: Rp 0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.harga;

        cartContainer.innerHTML += `
        <div class="cart-item">
            
            <div class="cart-left">
                <img src="${item.img}" alt="${item.nama}">
                <div>
                    <h3>${item.nama}</h3>
                    <p class="cart-price">${formatPrice(item.harga)}</p>
                    <p style="color: var(--muted); font-size: 12px;">Condition: ${item.kondisi}</p>
                </div>
            </div>

            <button onclick="removeItem(${index})" class="btn-remove">
                ✕ Remove
            </button>

        </div>
        `;
    });

    totalPriceEl.innerText = "Total: " + formatPrice(total);
}

// REMOVE ITEM
function removeItem(index){
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Update cart count
    const cartCount = document.querySelector("#cartCount");
    if (cartCount) {
        cartCount.innerText = cart.length;
    }
    
    renderCart();
}

// CHECKOUT VIA WHATSAPP
function checkoutWA(){

    if (cart.length === 0) {
        alert("Your bag is empty! Go shop something cute! 💕");
        return;
    }

    let msg = "Hey! I want to order these pieces:\n\n";
    let total = 0;

    cart.forEach((item, idx) => {
        msg += `${idx + 1}. ${item.nama} - ${formatPrice(item.harga)}\n`;
        total += item.harga;
    });

    msg += `\n─────────────────\nTotal: ${formatPrice(total)}\n\nLet's go! 🔥`;

    const url = `https://wa.me/6287872302798?text=${encodeURIComponent(msg)}`;

    window.open(url, "_blank");
}

// Update cart count on page load
function updateCartCount() {
    const countEl = document.querySelector("#cartCount");
    if (countEl) {
        countEl.innerText = cart.length;
    }
}

updateCartCount();
renderCart();