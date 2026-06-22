// Product Database (16 items)
const productsDatabase = [
    { id: 1, name: "Glow Serum", price: 25.00, img: "https://m.media-amazon.com/images/I/7165etXLDJL._SX466_.jpg", bestseller: true },
    { id: 2, name: "Numbuzin B5 Active Serum", price: 18.90, img: "https://m.media-amazon.com/images/I/61O-Bj7lvKL._SL1500_.jpg", bestseller: true },
    { id: 3, name: "Medicube TXA Niacinamide 15", price: 19.00, img: "https://m.media-amazon.com/images/I/61hJlq6WVmL._SL1500_.jpg", bestseller: true },
    { id: 4, name: "Medicube Deep Vita C Capsule", price: 18.90, img: "https://m.media-amazon.com/images/I/71HHhek9xsL._SL1500_.jpg", bestseller: false },
    { id: 5, name: "Medicube Exosome Shot 2000", price: 19.00, img: "https://m.media-amazon.com/images/I/71bfHCGMlEL._SL1500_.jpg", bestseller: false },
    { id: 6, name: "Medicube Azelaic Exosome 7500", price: 21.99, img: "https://m.media-amazon.com/images/I/71DWV7A9oIL._SL1500_.jpg", bestseller: false },
    { id: 7, name: "Medicube Zero Pore Peptide", price: 19.99, img: "https://m.media-amazon.com/images/I/61EjLoJP8BL._SL1500_.jpg", bestseller: false },
    { id: 8, name: "MANYO Pure Cleansing Oil", price: 22.50, img: "https://m.media-amazon.com/images/I/61A82v-9LFL._SL1500_.jpg", bestseller: false },
    { id: 9, name: "numbuzin No.5 Cleansing Oil", price: 32.00, img: "https://m.media-amazon.com/images/I/61hXSE6lxyL._SL1500_.jpg", bestseller: false },
    { id: 10, name: "Medicube Facial Cleanser Zero Pore Capsule Cleansing Foam", price: 28.50, img: "https://m.media-amazon.com/images/I/61vXRV5ShmL._SL1500_.jpg", bestseller: false },
    { id: 11, name: "Orien Mugwort Zero Film Cleansing Foam", price: 12.00, img: "https://m.media-amazon.com/images/I/61wt+574EvL._SX466_.jpg", bestseller: false },
    { id: 12, name: "Bliss Fab Foaming 2-In-1 Cleanser", price: 15.90, img: "https://m.media-amazon.com/images/I/71eX-t0EU8L._SX466_.jpg", bestseller: false },
    { id: 13, name: "Medicube Zero Pore One-Day Cream ", price: 19.90, img: "https://m.media-amazon.com/images/I/71OWsqENlnL._SL1500_.jpg", bestseller: false },
    { id: 14, name: "Olay Super Cream with Sunscreen SPF 30", price: 18.70, img: "https://m.media-amazon.com/images/I/718I0HiX1LL._SL1500_.jpg", bestseller: false },
    { id: 15, name: "Grass-Fed Beef Tallow", price: 21.48, img: "https://m.media-amazon.com/images/I/713VQnkRNpL._SX466_.jpg", bestseller: false },
    { id: 16, name: "Coconut Oil Cream", price: 13.70, img: "https://m.media-amazon.com/images/I/513du7FmqtL._SY300_SX300_QL70_FMwebp_.jpg", bestseller: false },
];

let cart = [];

// Save/Load Cart via LocalStorage (ទោះប្ដូរទំព័រក៏អត់បាត់អីវ៉ាន់ក្នុង Cart ដែរ)
function saveCart() { 
    localStorage.setItem('glisty_cart', JSON.stringify(cart)); 
    updateCartUI(); 
}

function loadCart() { 
    const saved = localStorage.getItem('glisty_cart'); 
    if(saved) cart = JSON.parse(saved); 
    updateCartUI(); 
}

function updateCartUI() {
    const countSpan = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    if(countSpan) countSpan.innerText = totalItems;
    
    const container = document.getElementById('cartItemsList');
    if(!container) return;

    if(cart.length === 0) { 
        container.innerHTML = '<div style="text-align:center; color:#aaa;">Your cart is empty ✨</div>'; 
        document.getElementById('cartTotalPrice').innerText = '$0.00'; 
        return; 
    }
    
    let html = '', total = 0;
    cart.forEach(item => { 
        total += item.price * item.quantity;
        html += `
        <div class="cart-item">
            <img class="cart-item-img" src="${item.img}">
            <div style="flex:1;">
                <div style="font-size:0.9rem; font-weight:600; color:#333;">${item.name}</div>
                <div style="color:#e91e63; font-weight:700;">$${item.price}</div>
                <div class="cart-qty" style="margin-top:5px; display:flex; align-items:center; gap:8px;">
                    <button class="qty-minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-plus" data-id="${item.id}">+</button>
                    <span class="remove-item" data-id="${item.id}" style="margin-left:8px; cursor:pointer; color:#e91e63; font-size:0.8rem;">remove</span>
                </div>
            </div>
            <div style="font-weight:700;">$${(item.price*item.quantity).toFixed(2)}</div>
        </div>`;
    });
    
    container.innerHTML = html; 
    document.getElementById('cartTotalPrice').innerText = `$${total.toFixed(2)}`;
    
    // Event Listeners inside Cart
    document.querySelectorAll('.qty-minus').forEach(btn => btn.addEventListener('click', () => updateQty(parseInt(btn.dataset.id), -1)));
    document.querySelectorAll('.qty-plus').forEach(btn => btn.addEventListener('click', () => updateQty(parseInt(btn.dataset.id), 1)));
    document.querySelectorAll('.remove-item').forEach(btn => btn.addEventListener('click', () => {
        cart = cart.filter(i => i.id !== parseInt(btn.dataset.id)); 
        saveCart(); 
        showToast("Removed from cart");
    }));
}

function updateQty(id, delta) { 
    let idx = cart.findIndex(i => i.id === id); 
    if(idx !== -1) { 
        cart[idx].quantity += delta; 
        if(cart[idx].quantity <= 0) cart.splice(idx,1); 
        saveCart(); 
    } 
}

function addToCart(product) { 
    let existing = cart.find(i => i.id === product.id); 
    if(existing) existing.quantity++; 
    else cart.push({ ...product, quantity: 1 }); 
    saveCart(); 
    showToast(`✨ ${product.name} added`); 
    openCartDrawer(); 
}

function showToast(msg) { 
    let t = document.createElement('div'); 
    t.className = 'toast-message'; 
    t.innerText = msg; 
    document.body.appendChild(t); 
    setTimeout(() => t.remove(), 2000); 
}

function openCartDrawer() { 
    document.getElementById('cartOverlay')?.classList.add('open'); 
    document.getElementById('cartDrawer')?.classList.add('open'); 
}

function closeCartDrawer() { 
    document.getElementById('cartOverlay')?.classList.remove('open'); 
    document.getElementById('cartDrawer')?.classList.remove('open'); 
}

// Render 16 Items for Products Page
function renderProducts() {
    const container = document.getElementById('dynamic-products');
    if(!container) return;
    container.innerHTML = productsDatabase.map(p => `
        <div class="product-card ${p.bestseller ? 'badge-bestseller' : ''}">
            <img class="product-img" src="${p.img}">
            <div class="product-info">
                <div class="product-title">${p.name}</div>
                <div class="price">$${p.price.toFixed(2)}</div>
                <button class="buy-now" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">Add to Cart 🛒</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.buy-now').forEach(btn => btn.addEventListener('click', () => {
        addToCart({
            id: parseInt(btn.dataset.id),
            name: btn.dataset.name,
            price: parseFloat(btn.dataset.price),
            img: btn.dataset.img
        });
    }));
}

// Setup Basic Interactions
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('cartIconBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cartOverlay')?.addEventListener('click', closeCartDrawer);
    
    document.getElementById('checkoutBtn')?.addEventListener('click', () => { 
        if(cart.length === 0) showToast("Cart is empty"); 
        else { 
            showToast("Thanks for shopping! 🛍️"); 
            cart = []; 
            saveCart(); 
            closeCartDrawer(); 
        } 
    });
    
    document.getElementById('contactForm')?.addEventListener('submit', (e) => { 
        e.preventDefault(); 
        showToast("Message sent! We'll reply soon. 📩"); 
        e.target.reset(); 
    });
    
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => { 
        e.preventDefault(); 
        let email = e.target.querySelector('input').value; 
        if(email) showToast(`📧 Thanks! 15% off code sent to ${email}`); 
        e.target.reset(); 
    });

    // Add to cart click event for Index.html Best Sellers section
    document.querySelectorAll('.best-sellers-section .btn-add-to-cart').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const bestSellerProducts = [productsDatabase[0], productsDatabase[1], productsDatabase[2]];
            addToCart(bestSellerProducts[index]);
        });
    });

    loadCart(); 
    renderProducts();
});