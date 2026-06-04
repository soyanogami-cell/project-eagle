from PIL import Image
import os
import glob
from collections import deque

asset_dir = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/assets"
images = glob.glob(os.path.join(asset_dir, "neko_*.png"))

def is_checkerboard(r, g, b):
    # Checkerboard is grey or white. So R, G, B should be very close to each other.
    # And they should be relatively light (to avoid eating black outline).
    if abs(r - g) < 20 and abs(g - b) < 20 and abs(r - b) < 20 and r > 120:
        return True
    return False

for img_path in images:
    print(f"Processing {img_path}...")
    img = Image.open(img_path).convert("RGBA")
    pixels = img.load()
    width, height = img.size
    
    visited = set()
    queue = deque()
    
    # Add border pixels that ARE checkerboard colors
    for x in range(width):
        if is_checkerboard(pixels[x, 0][0], pixels[x, 0][1], pixels[x, 0][2]): queue.append((x, 0))
        if is_checkerboard(pixels[x, height-1][0], pixels[x, height-1][1], pixels[x, height-1][2]): queue.append((x, height - 1))
    for y in range(height):
        if is_checkerboard(pixels[0, y][0], pixels[0, y][1], pixels[0, y][2]): queue.append((0, y))
        if is_checkerboard(pixels[width-1, y][0], pixels[width-1, y][1], pixels[width-1, y][2]): queue.append((width - 1, y))
        
    while queue:
        x, y = queue.popleft()
        if (x, y) in visited:
            continue
            
        if x < 0 or x >= width or y < 0 or y >= height:
            continue
            
        visited.add((x, y))
        r, g, b, a = pixels[x, y]
        
        if not is_checkerboard(r, g, b):
            continue # Stop flood fill if we hit cat outline or orange fur
            
        # It's checkerboard, make it transparent
        pixels[x, y] = (0, 0, 0, 0)
        
        # Add neighbors
        queue.append((x+1, y))
        queue.append((x-1, y))
        queue.append((x, y+1))
        queue.append((x, y-1))

    img.save(img_path)
    print(f"  -> Saved {img_path}")

print("Done fixing transparency!")
