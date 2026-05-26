const id = localStorage.getItem("selectedProduct");

const product = products.find(p => p.id == id);

// Format price function
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);
}

// Error handling
if (!product) {
    document.querySelector(".detail-container").innerHTML = `
    <div style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 50px;">
        <h2>Oops! Product not found </h2>
        <p>Go back to <a href="katalog.html" style="color: var(--accent);">shop</a> and find your fit!</p>
    </div>
    `;
} else {
    // RENDER DATA
    document.getElementById("productImg").src = product.img;
    document.getElementById("productName").innerText = product.nama;
    document.getElementById("productPrice").innerText = formatPrice(product.harga);
    document.getElementById("productCategory").innerText = "Style: " + product.category;
    document.getElementById("productCondition").innerText = "Condition: " + product.kondisi;
    
    // Material & Color
    const materialEl = document.createElement("p");
    materialEl.className = "material-detail";
    materialEl.innerHTML = `<strong>Material:</strong> ${product.material} | <strong>Color:</strong> ${product.warna}`;
    document.querySelector(".detail-info").insertBefore(materialEl, document.querySelector(".detail-info h3"));
    
    // Description
    const descEl = document.createElement("p");
    descEl.className = "desc-detail";
    descEl.innerHTML = `<strong>About This Piece:</strong> ${product.deskripsi}`;
    document.querySelector(".detail-info").insertBefore(descEl, document.querySelector(".detail-info h3"));

    // SIZE
    const sizeList = document.getElementById("productSize");
    sizeList.innerHTML = `
    <li>Chest: ${product.ukuran.dada}</li>
    <li>Length: ${product.ukuran.panjang}</li>
    `;
}

// CART
function addToCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count
    const cartCount = document.querySelector("#cartCount");
    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    // Visual feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "✓ Added to Bag!";
    btn.style.background = "var(--accent)";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "";
    }, 2000);
}

// WHATSAPP CHECKOUT SINGLE ITEM
function buyNow(){
    const msg = `Hey! I'm interested in this piece:

${product.nama} - ${formatPrice(product.harga)}
Condition: ${product.kondisi}

Let me know if it's still available! `;

    const url = `https://wa.me/6287872302798?text=${encodeURIComponent(msg)}`;

    window.open(url, "_blank");
}

// Update cart count on page load
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countEl = document.querySelector("#cartCount");
    if (countEl) {
        countEl.innerText = cart.length;
    }
}

updateCartCount();