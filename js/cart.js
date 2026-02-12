const CartManager = {
    key: 'kgn_cart',

    getCart() {
        const stored = localStorage.getItem(this.key);
        return stored ? JSON.parse(stored) : [];
    },

    saveCart(cart) {
        localStorage.setItem(this.key, JSON.stringify(cart));
        // Dispatch custom event for real-time UI updates if needed
        window.dispatchEvent(new Event('cartUpdated'));
    },

    addItem(product) {
        const cart = this.getCart();
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        this.saveCart(cart);
    },

    updateQuantity(productId, change) {
        let cart = this.getCart();
        const item = cart.find(i => i.id === productId);

        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== productId);
            }
        }

        this.saveCart(cart);
        return cart;
    },

    removeItem(productId) {
        const cart = this.getCart();
        const newCart = cart.filter(i => i.id !== productId);
        this.saveCart(newCart);
    },

    clearCart() {
        localStorage.removeItem(this.key);
    },

    getTotalCount() {
        const cart = this.getCart();
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    getTotalPrice() {
        const cart = this.getCart();
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    // Business Logic: Check if ALL items meet MOQ of 4
    validateMOQ() {
        const cart = this.getCart();
        return cart.map(item => ({
            id: item.id,
            isValid: item.quantity >= 4
        }));
    },

    isCartValid() {
        const result = this.validateMOQ();
        return result.length > 0 && result.every(r => r.isValid);
    }
};
