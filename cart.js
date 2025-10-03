export class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.promo = sessionStorage.getItem('promo') || '';
    }

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    addToCart(product, quantity = 1) {
        const existing = this.items.find(item => item.id === product.id);
        if (existing) {
            if(existing.quantity + quantity > product.stock) {
                alert('Not enough stock!');
                return;
            }
            existing.quantity += quantity;
        } else {
            if(quantity > product.stock) {
                alert('Not enough stock!');
                return;
            }
            this.items.push({...product, quantity});
        }
        this.save();
    }

    removeFromCart(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (!item) return;
        if (quantity <= 0 || quantity > item.stock) {
            alert('Invalid quantity!');
            return;
        }
        item.quantity = quantity;
        this.save();
    }

    calculateTotal() {
        return this.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    }
}
