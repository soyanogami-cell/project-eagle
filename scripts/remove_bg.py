from PIL import Image
import os
import glob

# Find all neko_*.png files in assets
asset_dir = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/assets"
images = glob.glob(os.path.join(asset_dir, "neko_*.png"))

for img_path in images:
    print(f"Processing {img_path}...")
    img = Image.open(img_path).convert("RGBA")
    
    # We will assume the top-left pixel is part of the background checkerboard
    # and we want to remove the grey and white squares.
    # A safer approach for AI pixel art:
    # 1. Find the exact colors of the checkerboard in the top-left 20x20 area.
    # 2. Make all pixels of those colors transparent, UNLESS they are inside the black outline.
    # Actually, a flood fill from the borders is the safest way to remove the background without touching the inside.
    
    # Let's do a flood fill from all border pixels.
    # We consider "background" to be any pixel connected to the border that is NOT black (the outline).
    
    from collections import deque
    
    pixels = img.load()
    width, height = img.size
    
    visited = set()
    queue = deque()
    
    # Define what is NOT background (the outline)
    # The outline is dark. Let's say if R < 50 and G < 50 and B < 50, it's the outline.
    def is_outline(r, g, b, a):
        return r < 100 and g < 100 and b < 100
        
    # Add all border pixels to queue
    for x in range(width):
        queue.append((x, 0))
        queue.append((x, height - 1))
    for y in range(height):
        queue.append((0, y))
        queue.append((width - 1, y))
        
    while queue:
        x, y = queue.popleft()
        if (x, y) in visited:
            continue
            
        if x < 0 or x >= width or y < 0 or y >= height:
            continue
            
        visited.add((x, y))
        
        r, g, b, a = pixels[x, y]
        
        if is_outline(r, g, b, a):
            continue # Stop at outline
            
        # It's background, make it transparent
        pixels[x, y] = (0, 0, 0, 0)
        
        # Add neighbors
        queue.append((x+1, y))
        queue.append((x-1, y))
        queue.append((x, y+1))
        queue.append((x, y-1))

    # Save it back
    img.save(img_path)
    print(f"  -> Saved {img_path}")

print("Done!")
