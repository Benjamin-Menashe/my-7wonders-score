import sys
import os
from PIL import Image

def process_image(src, dest):
    try:
        im = Image.open(src).convert('RGBA')
        # Create solid white background
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
        composite = Image.alpha_composite(bg, im)
        
        # Ensure destination directory exists
        dest_dir = os.path.dirname(dest)
        if dest_dir:
            os.makedirs(dest_dir, exist_ok=True)
            
        # Save as PNG
        composite.save(dest, format='PNG')
        print(f"SUCCESS:{dest}")
    except Exception as e:
        print(f"ERROR:{str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: process_image_white_bg.py <src> <dest>", file=sys.stderr)
        sys.exit(1)
    process_image(sys.argv[1], sys.argv[2])
