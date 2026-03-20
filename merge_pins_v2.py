
# Merge pins_fragment.html into tienda.html

fragment_path = r'C:\Users\usuario\Documents\PAGINA ENFERMERART\pins_fragment.html'
target_path = r'C:\Users\usuario\Documents\PAGINA ENFERMERART\tienda.html'

try:
    with open(fragment_path, 'r', encoding='utf-8') as f:
        fragment_content = f.read()

    with open(target_path, 'r', encoding='utf-8') as f:
        target_content = f.read()

    # The file ends with:
    #             </div>
    # 
    #             <div class="text-center" style="margin-top: 4rem;">
    #                 <p>Mostrando una selección de nuestros mejores productos.</p>
    #             </div>
    #         </div>
    #     </main>

    # Let's target the "Mostrando una selección" text as the anchor.
    anchor = '<div class="text-center" style="margin-top: 4rem;">'
    
    if anchor in target_content:
        # We want to insert BEFORE the closing </div> that precedes this anchor.
        # So we look for the last </div> before this anchor.
        
        parts = target_content.split(anchor)
        pre_anchor = parts[0]
        
        # Now find the last </div> in pre_anchor
        last_div_index = pre_anchor.rfind('</div>')
        
        if last_div_index != -1:
            # Insert AFTER the content of the grid but BEFORE its closing div.
            # Actually, to be safe, let's just insert it right before that last </div>
            
            new_content = pre_anchor[:last_div_index] + fragment_content + "\n" + pre_anchor[last_div_index:] + anchor + parts[1]
            
            with open(target_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print("Successfully merged pins into tienda.html")
        else:
            print("Could not find closing div in pre-anchor content.")
    else:
        # Fallback: Just look for the closing main tag and insert before the last few divs
        print("Anchor not found. Printing tail of file for debugging:")
        print(target_content[-500:])

except Exception as e:
    print(f"Error: {e}")
