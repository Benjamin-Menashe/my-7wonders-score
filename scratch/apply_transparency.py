import os
from PIL import Image
import numpy as np
from collections import deque

target_dir = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'

def process_file_to_transparent_png(src_path, dest_path):
    orig = Image.open(src_path)
    if orig.mode != 'RGBA':
        im = orig.convert('RGB').convert('RGBA')
    else:
        im = orig.copy()
        
    w, h = im.size
    max_dim = max(w, h)
    if max_dim > 700:
        scale = 600.0 / max_dim
        new_w = max(1, int(w * scale))
        new_h = max(1, int(h * scale))
        im = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
        w, h = im.size
        
    arr = np.array(im)
    
    # BFS flood-fill from border pixels
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()
    
    for x in range(w):
        for y in [0, h - 1]:
            if not visited[y, x]:
                r, g, b = arr[y, x, :3]
                if r >= 230 and g >= 230 and b >= 230:
                    visited[y, x] = True
                    queue.append((y, x))
    for y in range(h):
        for x in [0, w - 1]:
            if not visited[y, x]:
                r, g, b = arr[y, x, :3]
                if r >= 230 and g >= 230 and b >= 230:
                    visited[y, x] = True
                    queue.append((y, x))
                    
    while queue:
        cy, cx = queue.popleft()
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                r, g, b = arr[ny, nx, :3]
                if (r >= 228 and g >= 228 and b >= 228) or (int(r) + int(g) + int(b) >= 695):
                    visited[ny, nx] = True
                    queue.append((ny, nx))
                    
    arr[visited, 3] = 0
    
    # Defringe transition pixels around visited background to prevent white halos
    trans_mask = (arr[:, :, 3] == 0)
    for y in range(h):
        for x in range(w):
            if not trans_mask[y, x]:
                has_trans_neighbor = False
                for dy, dx in [(-1,0), (1,0), (0,-1), (0,1)]:
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < h and 0 <= nx < w and trans_mask[ny, nx]:
                        has_trans_neighbor = True
                        break
                if has_trans_neighbor:
                    r, g, b = arr[y, x, :3]
                    lum = int(r) + int(g) + int(b)
                    if lum > 650:
                        f_alpha = int(max(30, min(255, (765 - lum) * 2.2)))
                        arr[y, x, 3] = min(arr[y, x, 3], f_alpha)
                        
    result = Image.fromarray(arr)
    bbox = result.getbbox()
    if bbox:
        x0, y0, x1, y1 = bbox
        x0 = max(0, x0 - 1)
        y0 = max(0, y0 - 1)
        x1 = min(w, x1 + 1)
        y1 = min(h, y1 + 1)
        result = result.crop((x0, y0, x1, y1))
        
    result.save(dest_path, format='PNG', optimize=True)
    return result.size

files = sorted(os.listdir(target_dir))
print(f"Scanning {len(files)} files in {target_dir}...")

converted_count = 0
deleted_count = 0

for f in files:
    src_path = os.path.join(target_dir, f)
    base, ext = os.path.splitext(f)
    ext_lower = ext.lower()
    
    # Check if already transparent webp
    if ext_lower == '.webp':
        continue
        
    # If jpeg or jpg: convert to png, then remove old jpeg/jpg
    if ext_lower in ['.jpeg', '.jpg']:
        png_name = base + '.png'
        png_path = os.path.join(target_dir, png_name)
        new_size = process_file_to_transparent_png(src_path, png_path)
        os.remove(src_path)
        converted_count += 1
        deleted_count += 1
        print(f"Converted & Replaced: {f} -> {png_name} (size: {new_size})")
        
    # If png: check if opaque or effect_*.png
    elif ext_lower == '.png':
        # Check if opaque
        im = Image.open(src_path).convert('RGBA')
        arr = np.array(im)
        corners = [arr[0,0,3], arr[0,-1,3], arr[-1,0,3], arr[-1,-1,3]]
        if any(c > 200 for c in corners) or f.startswith('effect_'):
            new_size = process_file_to_transparent_png(src_path, src_path)
            converted_count += 1
            print(f"Made transparent & trimmed: {f} (size: {new_size})")

print(f"\nCompleted! Converted/trimmed {converted_count} files, deleted {deleted_count} old jpegs.")
