/**
 * Components.js
 * Injects shared Header and Footer into pages.
 * This simplifies maintenance by keeping these common elements in one place.
 */

const Components = {
    header: `
    <header class="site-header">
        <div class="container header-inner">
            <a href="index.html" class="logo">
                <img src="images/logo.jpeg" alt="EnfermerArt Logo" class="logo-img">
            </a>
            
            <nav class="desktop-nav">
                <ul class="nav-list">
                    <li><a href="tienda.html" class="nav-link">Tienda</a></li>
                    <li><a href="comunidad.html" class="nav-link">Comunidad</a></li>
                    <li><a href="sobre-mi.html" class="nav-link">Sobre Mí</a></li>
                    <li><a href="contacto.html" class="nav-link">Contacto</a></li>
                </ul>
            </nav>

            <div class="header-actions">
                <button class="icon-btn" aria-label="Buscar">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </button>
                <a href="carrito.html" class="icon-btn cart-btn" aria-label="Carrito">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    <span class="cart-count">0</span>
                </a>
                <button class="mobile-nav-toggle" aria-label="Menú">
                    <span class="hamburger"></span>
                </button>
            </div>
        </div>
        <div class="mobile-nav">
            <ul class="mobile-nav-list">
                <li><a href="tienda.html">Tienda</a></li>
                <li><a href="comunidad.html">Comunidad</a></li>
                <li><a href="sobre-mi.html">Sobre Mí</a></li>
                <li><a href="contacto.html">Contacto</a></li>
            </ul>
        </div>
    </header>
    
    <!-- Search Overlay -->
    <div id="search-overlay" class="search-overlay">
        <div class="search-content">
            <button class="close-search" aria-label="Cerrar">&times;</button>
            <input type="text" id="search-input" placeholder="Buscar productos...">
            <div id="search-results" class="search-results"></div>
        </div>
    </div>
    `,

    footer: `
    <footer class="site-footer">
        <div class="container footer-grid">
            <div class="footer-brand">
                <img src="images/logo.jpeg" alt="EnfermerArt Logo" class="footer-logo-img">
                <p>Diseños únicos creados para alegrar la vocación de la enfermería. Hecho con ❤️ para quienes cuidan.</p>
                <div class="social-links">
                    <a href="#" aria-label="Instagram"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
                    <a href="#" aria-label="Facebook"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
                </div>
            </div>
            <div class="footer-links-col">
                <h4>Explorar</h4>
                <ul>
                    <li><a href="tienda.html">Tienda</a></li>
                    <li><a href="novedades.html">Lo Nuevo</a></li>
                    <li><a href="ofertas.html">Ofertas</a></li>
                </ul>
            </div>
            <div class="footer-links-col">
                <h4>Ayuda</h4>
                <ul>
                    <li><a href="faq.html">Preguntas Frecuentes</a></li>
                    <li><a href="envios.html">Envíos</a></li>
                    <li><a href="contacto.html">Contacto</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom text-center">
            <p>&copy; 2024 EnfermerArt. Todos los derechos reservados.</p>
        </div>
    </footer>
    `,

    init: function () {
        const headerPlaceholder = document.getElementById('header-placeholder');
        const footerPlaceholder = document.getElementById('footer-placeholder');

        if (headerPlaceholder) headerPlaceholder.outerHTML = this.header;
        if (footerPlaceholder) footerPlaceholder.outerHTML = this.footer;

        // Re-initialize mobile menu listener after injection
        if (typeof initMobileMenu === 'function') {
            initMobileMenu();
        }

    }
};

document.addEventListener('DOMContentLoaded', () => {
    Components.init();
});
