import { fetchProducts } from './products.js';
import { Cart } from './cart.js';

const productGrid = document.getElementById('product-grid');
const cartSidebar = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

const cart = new Cart();

// Render products dynamically
const renderProducts = (products) => {
    productGrid.innerHTML = '';
    products.forEach(p => {
        const div = document.createElement('div');
        div.classList.add('product-card');
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Price: ₹${p.price}</p>
            <p>Stock: ${p.stock}</p>
            <button data-id="${p.id}">Add to Cart</button>
        `;
        productGrid.appendChild(div);
    });

    // Event delegation for add buttons
    productGrid.addEventListener('click', e => {
        if(e.target.tagName === 'BUTTON') {
            const id = parseInt(e.target.dataset.id);
            const product = products.find(p => p.id === id);
            cart.addToCart(product);
            renderCart();
        }
    });
};

// Render cart sidebar
const renderCart = () => {
    cartSidebar.innerHTML = '';
    cart.items.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <span>${item.name} x </span>
            <input type="number" min="1" max="${item.stock}" value="${item.quantity}" data-id="${item.id}">
            <button data-id="${item.id}">Remove</button>
        `;
        cartSidebar.appendChild(div);
    });
    cartTotal.textContent = `Total: ₹${cart.calculateTotal()}`;

    // Update quantity
    cartSidebar.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', e => {
            const id = parseInt(e.target.dataset.id);
            const qty = parseInt(e.target.value);
            cart.updateQuantity(id, qty);
            renderCart();
        });
    });

    // Remove button
    cartSidebar.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', e => {
            const id = parseInt(e.target.dataset.id);
            cart.removeFromCart(id);
            renderCart();
        });
    });
};

// Initialize
fetchProducts().then(products => renderProducts(products));
renderCart();

