
# Merge pins_fragment.html into tienda.html

fragment_path = r'C:\Users\usuario\Documents\PAGINA ENFERMERART\pins_fragment.html'
target_path = r'C:\Users\usuario\Documents\PAGINA ENFERMERART\tienda.html'

try:
    with open(fragment_path, 'r', encoding='utf-8') as f:
        fragment_content = f.read()

    with open(target_path, 'r', encoding='utf-8') as f:
        target_content = f.read()

    # Find the insertion point: Before the closing div of the grid.
    # We know the grid ends with:
    #             </div>
    # 
    #             <div class="text-center" style="margin-top: 4rem;">
    
    # Let's search for that specific footer intro to be safe.
    search_str = '<div class="text-center" style="margin-top: 4rem;">'
    
    if search_str in target_content:
        # Split by the search string
        parts = target_content.split(search_str)
        
        # The first part contains the grid closing div at the very end.
        # It likely looks like: ... </div>\n\n            
        # We want to insert BEFORE that last </div>
        
        pre_footer = parts[0]
        
        # Find the last </div> in the pre_footer
        last_div_idx = pre_footer.rfind('</div>')
        
        if last_div_idx != -1:
             # Insert content before the last </div>
             new_content = pre_footer[:last_div_idx] + fragment_content + "\n" + pre_footer[last_div_idx:] + search_str + parts[1]
             
             with open(target_path, 'w', encoding='utf-8') as f:
                 f.write(new_content)
             print("Successfully merged pins into tienda.html")
        else:
            print("Could not find closing div for grid.")
    else:
        print("Could not find anchor string in tienda.html")

except Exception as e:
    print(f"Error: {e}")
