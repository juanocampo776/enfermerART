/**
 * products.js
 * Central source of truth for product data.
 * Updated with full inventory.
 */

const products = [
    // --- Papelería ---
    {
        id: 'prod_hueso_set',
        name: 'Set de 5 Lapiceros Hueso',
        price: 20000,
        priceStr: '$20.000 COP',
        image: 'images/lapicero_hueso_1.JPG', // Updated extension to match file
        category: 'papeleria',
        description: 'Set de 5 bolígrafos con forma de huesos. Tinta negra de alta calidad. Ideales para estudiantes y profesionales de la salud.',
        url: 'producto.html?id=prod_hueso_set'
    },
    {
        id: 'prod_jeringa_uni',
        name: 'Lapicero Jeringa (Unidad)',
        price: 7000,
        priceStr: '$7.000 COP',
        image: 'images/lapicero_jeringa_1.png',
        category: 'papeleria',
        description: 'Bolígrafo divertido con forma de jeringa. Líquido de color decorativo en el interior. El regalo perfecto.',
        url: 'producto.html?id=prod_jeringa_uni'
    },
    // --- Accesorios / Gorros ---
];

// Generador de Gorros (GDE 001 - 054)
// Se asume que del 001 al 054 son gorros. Algunos podrían no existir, pero se mapean los encontrados.
const gorroCount = 54;
for (let i = 1; i <= gorroCount; i++) {
    const num = i.toString().padStart(3, '0'); // 001, 002...
    products.push({
        id: `prod_gorro_${num}`,
        name: `Gorro Quirúrgico Diseño #${num}`,
        price: 25000,
        priceStr: '$25.000 COP',
        image: `images/GDE${num}.jpg`,
        category: 'accesorios', // O 'gorros' si quieres una categoría específica
        description: `Gorro quirúrgico modelo GDE${num}. Tela antifluidos/algodón de alta calidad, diseño exclusivo y ajuste cómodo para largas jornadas.`,
        url: `producto.html?id=prod_gorro_${num}`
    });
}

// Export for ES modules or global scope
// Export for ES modules or global scope
if (typeof module !== 'undefined') {
    module.exports = products;
} else {
    window.products = products; // Explicitly set global for app.js
    window.productsData = products; // Backup
}
