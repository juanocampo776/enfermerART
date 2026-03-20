
import os

directory = r'C:\Users\usuario\Documents\PAGINA ENFERMERART\images\CATALOGO DE PINES'
files = sorted([f for f in os.listdir(directory) if f.lower().endswith(('.jpg', '.jpeg', '.png'))])

html_output = ""
for i, f in enumerate(files):
    # Use relative path for src
    src = f"images/CATALOGO DE PINES/{f}"
    name = f"Pin Modelo #{i+1}"
    price = 12000
    price_str = "$12.000"
    
    card = f"""
    <div class="card product-card">
        <div style="height: 300px; overflow: hidden; position: relative;">
            <img src="{src}" alt="{name}" style="width: 100%; height: 100%; object-fit: cover;" loading="lazy">
        </div>
        <div style="padding: 1.5rem;">
            <h4>{name}</h4>
            <p style="color: var(--color-text-light); font-size: 0.9rem; margin-bottom: 1rem;">Estilo único para tu uniforme.</p>
            <div class="flex justify-between items-center">
                <span style="font-weight: 800; font-size: 1.2rem; color: var(--color-primary);">{price_str}</span>
                <button class="btn btn-primary add-to-cart-btn" 
                    data-id="prod_pin_{i+1}" 
                    data-name="{name}" 
                    data-price="{price}">
                    Añadir
                </button>
            </div>
        </div>
    </div>
    """
    html_output += card

# Append to tienda.html
target_file = r'C:\Users\usuario\Documents\PAGINA ENFERMERART\tienda.html'
with open(target_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Insert before closing grid div
if '<!-- PRODUCTS_END -->' not in content:
    # If marker not found, try to find the end of the grid div
    # We look for the last closing div of the grid container. 
    # Simplest way: Append to the end of the grid container if we can identify it.
    # Let's perform a replacement of the closing tags if possible, or just append after the last known product.
    # Actually, let's just use the replace_file_content tool after reading this output.
    pass

# Better approach: Write the HTML fragment to a file and then I will read it and inject it.
with open('pins_fragment.html', 'w', encoding='utf-8') as f:
    f.write(html_output)
    
print("Fragment created.")
