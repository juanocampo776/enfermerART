// Esperamos a que todo el contenido del HTML esté cargado antes de ejecutar.
document.addEventListener('DOMContentLoaded', () => {

    // --- "BASE DE DATOS" ÚNICA Y CENTRAL DE PRODUCTOS ---
    const products = [
        {
            id: 'prod_hueso_01',
            name: 'Set de 5 Lapiceros Hueso',
            price: '$20.000 COP',
            image: 'images/lapicero_hueso_1.jpg',
            url: 'producto.html' // CORREGIDO: Sin el '¡'
        },
        {
            id: 'prod_jeringa_01',
            name: 'Lapicero en Forma de Jeringa (Unidad)',
            price: '$7.000 COP',
            image: 'images/lapicero_jeringa_1.png',
            url: 'lapicero-jeringa.html'
        },
        {
            id: 'prod_gorro_01',
            name: 'Gorro Quirúrgico de Diseño',
            price: '$25.000 COP',
            image: 'images/GDE001.jpg',
            url: 'gorro-quirurgico.html'
        }
    ];

    // --- LÓGICA DEL MENÚ HAMBURGUESA ---
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNavToggle && mobileNav) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('is-active');
            mobileNav.classList.toggle('is-active');
        });
    }

    // --- LÓGICA DEL ACORDEÓN DE FAQ ---
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => {
                    const answer = item.querySelector('.faq-answer');
                    const isOpen = item.classList.contains('active');
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                            otherItem.querySelector('.faq-answer').style.maxHeight = null;
                        }
                    });
                    if (isOpen) {
                        item.classList.remove('active');
                        answer.style.maxHeight = null;
                    } else {
                        item.classList.add('active');
                        answer.style.maxHeight = answer.scrollHeight + 'px';
                    }
                });
            }
        });
    }

    // --- LÓGICA DE LA GALERÍA DE IMÁGENES DEL PRODUCTO ---
    const gallery = document.querySelector('.product-gallery');
    if (gallery) {
        const mainImage = document.getElementById('mainProductImage');
        const thumbnails = document.querySelectorAll('.thumbnail-images img');
        if (mainImage && thumbnails.length > 0) {
            thumbnails.forEach(thumb => {
                thumb.addEventListener('click', function() {
                    mainImage.src = this.src;
                    thumbnails.forEach(otherThumb => otherThumb.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }
    }

    // --- LÓGICA DE BÚSQUEDA ---
    const openSearchButton = document.querySelector('a[aria-label="Buscar"]');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearchButton = document.getElementById('search-close-btn');
    const searchInput = document.getElementById('search-input');
    const resultsContainer = document.getElementById('search-results-container');
    if (openSearchButton && searchOverlay && closeSearchButton && searchInput) {
        const displayResults = (results) => {
            if (results.length === 0) {
                resultsContainer.innerHTML = '<p class="no-results">No se encontraron resultados.</p>';
                return;
            }
            resultsContainer.innerHTML = results.map(product => `
                <a href="${product.url}" class="result-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="result-item__info"><h4>${product.name}</h4><p>${product.price}</p></div>
                </a>`).join('');
        };
        openSearchButton.addEventListener('click', (e) => { e.preventDefault(); searchOverlay.classList.add('is-open'); searchInput.focus(); });
        closeSearchButton.addEventListener('click', () => { searchOverlay.classList.remove('is-open'); });
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            if (searchTerm.length === 0) {
                resultsContainer.innerHTML = '';
                return;
            }
            const filteredProducts = products.filter(product => product.name.toLowerCase().includes(searchTerm));
            displayResults(filteredProducts);
        });
    }

    // --- LÓGICA DEL CARRITO DE COMPRAS (FUNCIONES CENTRALES) ---
    const cartCounter = document.getElementById('cart-counter');
    let cart = JSON.parse(localStorage.getItem('enfermerArtCart')) || [];

    const updateCartCounter = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCounter) {
            cartCounter.textContent = totalItems;
            (totalItems > 0) ? cartCounter.classList.add('visible') : cartCounter.classList.remove('visible');
        }
    };

    const showNotification = (message) => {
        const existingNotification = document.querySelector('.cart-notification');
        if (existingNotification) existingNotification.remove();
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2500);
    };

    const addToCart = (productId) => {
        const productToAdd = products.find(p => p.id === productId);
        if (!productToAdd) return;
        const existingProduct = cart.find(item => item.id === productId);
        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({ ...productToAdd, quantity: 1 });
        }
        localStorage.setItem('enfermerArtCart', JSON.stringify(cart));
        updateCartCounter();
        showNotification(`${productToAdd.name} añadido al carrito`);
    };

    // --- CONECTAR BOTONES "AÑADIR AL CARRITO" ---
    document.querySelectorAll('[data-product-id]').forEach(element => {
        const productId = element.dataset.productId;
        const button = element.querySelector('.add-to-cart-btn, .add-to-cart-btn-large');
        if (button) {
            button.addEventListener('click', (e) => {
                if (element.classList.contains('product-card')) e.stopPropagation();
                addToCart(productId);
            });
        }
    });

    // --- LÓGICA PARA MOSTRAR ITEMS EN LA PÁGINA DEL CARRITO ---
    const cartItemsWrapper = document.getElementById('cart-items-wrapper');
    if (cartItemsWrapper) {
        const displayCartItems = () => {
            cart = JSON.parse(localStorage.getItem('enfermerArtCart')) || [];
            const subtotalEl = document.getElementById('cart-subtotal');
            const totalEl = document.getElementById('cart-total');

            if (cart.length === 0) {
                cartItemsWrapper.innerHTML = '<p class="empty-cart-message">Tu carrito está vacío.</p>';
                if (subtotalEl) subtotalEl.textContent = '$0';
                if (totalEl) totalEl.textContent = '$0';
                return;
            }

            cartItemsWrapper.innerHTML = cart.map(item => {
                const priceNumber = parseInt(item.price.replace(/\$|,|\.|\sCOP/g, ''));
                const itemTotal = priceNumber * item.quantity;
                return `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p>${item.price}</p>
                        </div>
                        <div class="cart-item-quantity"><input type="number" value="${item.quantity}" min="1" class="item-quantity-input"></div>
                        <div class="cart-item-total">$${itemTotal.toLocaleString('es-CO')}</div>
                        <div class="cart-item-remove">
                            <button class="remove-item-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 00-3.413-.308c-1.148.048-2.108 1.025-2.108 2.171v.227a49.745 49.745 0 001.523.512.75.75 0 00.582-.372l.482-.964a.75.75 0 01.996-.364l.353.177a.75.75 0 00.364-1.005l-.482-.964a.75.75 0 01.372-.581zM10.5 13.06a.75.75 0 00-1.5 0v6a.75.75 0 001.5 0v-6zm3.75-1.5a.75.75 0 00-1.5 0v6a.75.75 0 001.5 0v-6z" clip-rule="evenodd" /></svg></button>
                        </div>
                    </div>`;
            }).join('');

            const subtotal = cart.reduce((sum, item) => {
                const priceNumber = parseInt(item.price.replace(/\$|,|\.|\sCOP/g, ''));
                return sum + (priceNumber * item.quantity);
            }, 0);
            
            if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString('es-CO')}`;
            if (totalEl) totalEl.textContent = `$${subtotal.toLocaleString('es-CO')}`;

            addCartEventListeners();
        };

        function addCartEventListeners() {
            document.querySelectorAll('.remove-item-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = this.closest('.cart-item').dataset.id;
                    let cart = JSON.parse(localStorage.getItem('enfermerArtCart')) || [];
                    cart = cart.filter(item => item.id !== itemId);
                    localStorage.setItem('enfermerArtCart', JSON.stringify(cart));
                    displayCartItems();
                    updateCartCounter();
                });
            });
            document.querySelectorAll('.item-quantity-input').forEach(input => {
                input.addEventListener('change', function() {
                    const itemId = this.closest('.cart-item').dataset.id;
                    const newQuantity = parseInt(this.value);
                    if (newQuantity >= 1) {
                        let cart = JSON.parse(localStorage.getItem('enfermerArtCart')) || [];
                        const itemToUpdate = cart.find(item => item.id === itemId);
                        if (itemToUpdate) itemToUpdate.quantity = newQuantity;
                        localStorage.setItem('enfermerArtCart', JSON.stringify(cart));
                        displayCartItems();
                        updateCartCounter();
                    } else {
                        // Si la cantidad es 0 o menos, eliminamos el item
                        this.closest('.remove-item-btn').click();
                    }
                });
            });
        }

        displayCartItems(); // Llama a la función para mostrar los items al cargar la página del carrito.
    }

    // --- INICIALIZACIÓN GENERAL ---
    updateCartCounter();

}); // Fin del DOMContentLoaded