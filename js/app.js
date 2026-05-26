const grid = document.getElementById("productGrid");

// Format price to Indonesian rupiah
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);
}

function render(data){
    grid.innerHTML = "";

    if (data.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted);">No pieces found in this style! Try another filter 💭</p>';
        return;
    }

    data.forEach(p => {
        const ratingStars = "⭐".repeat(Math.floor(p.rating)) + (p.rating % 1 !== 0 ? "✨" : "");
        grid.innerHTML += `
        <div class="product-card" onclick="openDetail(${p.id})">
            <div class="product-img">
                <img src="${p.img}" alt="${p.nama}">
                <span class="product-badge">${p.kondisi}</span>
            </div>
            <div class="product-info">
                <h3>${p.nama}</h3>
                <p class="price">${formatPrice(p.harga)}</p>
            </div>
        </div>
        `;
    });
}

render(products);

// FILTER
function filter(cat){
    if(cat === "all") return render(products);

    const filtered = products.filter(p => p.category === cat);
    render(filtered);
}

// DETAIL PAGE
function openDetail(id){
    localStorage.setItem("selectedProduct", id);
    window.location.href = "detail.html";
}

// UPDATE CART COUNT
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const countEl = document.querySelector("#cartCount");

    if (countEl) {
        countEl.innerText = cart.length;
    }
}

updateCartCount();