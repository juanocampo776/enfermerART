/**
 * Enviroment: Production
 * File: app.js
 * Description: Simplified logic for Cart interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('EnfermerArt: App Initializing...');
    initMobileMenu();
    initCart();
    initProductModal();
    initFilters();
});

/* --- 1. CART LOGIC --- */
function initCart() {
    updateCartDisplay(); // Init count

    // Global Listener for Add to Cart
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart-btn')) {
            const btn = e.target.closest('.add-to-cart-btn');
            const card = btn.closest('.card');

            // Robust image finding logic
            let imageSrc = 'images/default.jpg';
            if (card) {
                const img = card.querySelector('img');
                if (img && img.src) {
                    imageSrc = img.src;
                }
            }

            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: btn.dataset.price,
                image: imageSrc,
                quantity: 1
            };

            addToCart(product);

            // Feedback
            const originalText = btn.innerHTML;
            btn.innerHTML = '¡Listo!';
            btn.classList.add('added');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('added');
            }, 1000);
        }
    });
}

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('enfermerArtCart')) || [];
    const existing = cart.find(i => i.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('enfermerArtCart', JSON.stringify(cart));
    updateCartDisplay();
    showNotification('Producto añadido al carrito', 'success');
}

function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('enfermerArtCart')) || [];
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

// Global Notification Function
window.showNotification = function (message, type = 'success') {
    // Create element
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;

    let icon = '💉'; // Jeringa para agregar (inyectar dosis de felicidad)
    if (type === 'error') icon = '✂️'; // Tijeras para cortar/eliminar
    if (type === 'info') icon = '📋'; // Tabla médica para info

    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
};

/* --- 2. NAVIGATION --- */
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-nav-toggle');
    const nav = document.querySelector('.mobile-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('is-active');
            nav.classList.toggle('is-active');
            document.body.classList.toggle('no-scroll');
        });
    }
}

/* --- 3. PRODUCT PREVIEW MODAL --- */
function initProductModal() {
    const modal = document.getElementById('product-preview-modal');
    if (!modal) return;

    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalPrice = document.getElementById('modal-price');
    const modalAddBtn = document.getElementById('modal-add-btn');

    window.closePreviewModal = function () {
        modal.classList.remove('open');
        document.body.classList.remove('no-scroll');
    };

    function openPreviewModal(product) {
        modalImg.src = product.image;
        modalTitle.textContent = product.name;
        modalDesc.textContent = product.desc || 'Descripción no disponible.';
        modalPrice.textContent = product.priceDisplay;

        // Update Add to Cart button in modal
        modalAddBtn.onclick = () => {
            addToCart({
                id: product.id,
                name: product.name,
                price: product.priceValue,
                image: product.image,
                quantity: 1
            });
            closePreviewModal();
        };

        modal.classList.add('open');
        document.body.classList.add('no-scroll');
    }

    // Event listener for images to open modal
    document.addEventListener('click', (e) => {
        // Check if clicked element is an image inside a product card
        if (e.target.tagName === 'IMG' && e.target.closest('.product-card')) {
            const card = e.target.closest('.card');
            const btn = card.querySelector('.add-to-cart-btn');

            if (btn) {
                // Find price display span (usually the one before the button)
                const priceSpan = card.querySelector('div.flex > span');

                const product = {
                    id: btn.dataset.id,
                    name: btn.dataset.name,
                    priceDisplay: priceSpan ? priceSpan.textContent : '$' + btn.dataset.price,
                    priceValue: btn.dataset.price,
                    image: e.target.src,
                    desc: card.querySelector('p')?.textContent
                };
                openPreviewModal(product);
            }
        }

        // Close on overlay click
        if (e.target.classList.contains('modal-overlay')) {
            closePreviewModal();
        }
    });
}

/* --- 4. FILTERS --- */
function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');

    if (buttons.length === 0) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            buttons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            products.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.dataset.category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}
