// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');

// Initialize App
function init() {
    renderProducts();
    updateCartCount();

    // Trigger animations after render
    if (window.initGridAnimations) {
        setTimeout(window.initGridAnimations, 100);
    }
}

// Render Products (New Tech Card HTML)
function renderProducts() {
    if (!productGrid) return;

    productGrid.innerHTML = products.map(product => `
        <div class="tech-card">
            <div class="card-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="card-image" loading="lazy">
            </div>
            <div class="card-meta">
                <div class="card-category">// ${product.category}</div>
                <h3 class="card-title">${product.name}</h3>
                <div class="card-price">₹${product.price}</div>
                
                <div class="card-actions">
                    <span style="font-size: 0.8rem; color: var(--text-muted);">MOQ: 4 PAIRS</span>
                    <button class="btn-add-mini" onclick="addToCart(${product.id})">
                        [ + ADD TO CART ]
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Show Toast Notification (Styled)
function showToast(message) {
    toast.textContent = `>> SYSTEM ALERT: ${message}`;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(100px)';
    }, 3000);
}

// Global scope expose for inline HTML event handlers
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        CartManager.addItem(product);
        updateCartCount();
        showToast(`${product.name.toUpperCase()} ACQUIRED`);
    }
};

// Update Header Cart Count
function updateCartCount() {
    const count = CartManager.getTotalCount();
    if (cartCount) cartCount.textContent = count;
}

// Run Init
document.addEventListener('DOMContentLoaded', init);
