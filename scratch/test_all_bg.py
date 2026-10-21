import os
import glob
from PIL import Image
import numpy as np
from collections import deque

def process_image(img_path, out_path):
    orig = Image.open(img_path)
    # Convert CMYK / palette / greyscale to RGB then RGBA
    if orig.mode != 'RGBA':
        im = orig.convert('RGB').convert('RGBA')
    else:
        im = orig.copy()
        
    # If huge image, resize proportionally to max dimension 600
    w, h = im.size
    max_dim = max(w, h)
    if max_dim > 700:
        scale = 600.0 / max_dim
        new_w = max(1, int(w * scale))
        new_h = max(1, int(h * scale))
        im = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
        w, h = im.size
        
    arr = np.array(im)
    
    # Border sampling to detect background
    top_edge = arr[0, :, :3]
    bottom_edge = arr[-1, :, :3]
    left_edge = arr[:, 0, :3]
    right_edge = arr[:, -1, :3]
    edges = np.concatenate([top_edge, bottom_edge, left_edge, right_edge], axis=0)
    
    # Check if edges are predominantly white / near white
    is_near_white_edge = (edges[:, 0] >= 225) & (edges[:, 1] >= 225) & (edges[:, 2] >= 225)
    white_ratio = np.mean(is_near_white_edge)
    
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
                # If near white or very bright sum
                if (r >= 228 and g >= 228 and b >= 228) or (int(r) + int(g) + int(b) >= 695):
                    visited[ny, nx] = True
                    queue.append((ny, nx))
                    
    # Set background alpha to 0
    arr[visited, 3] = 0
    
    # Defringe transition pixels around visited background to prevent white halos
    # Any non-visited pixel touching a visited pixel with high brightness:
    # We can feather its alpha
    trans_mask = (arr[:, :, 3] == 0)
    for y in range(h):
        for x in range(w):
            if not trans_mask[y, x]:
                # check if neighbor is transparent
                has_trans_neighbor = False
                for dy, dx in [(-1,0), (1,0), (0,-1), (0,1)]:
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < h and 0 <= nx < w and trans_mask[ny, nx]:
                        has_trans_neighbor = True
                        break
                if has_trans_neighbor:
                    r, g, b = arr[y, x, :3]
                    lum = int(r) + int(g) + int(b)
                    if lum > 650: # > ~217 avg
                        # feather alpha
                        f_alpha = int(max(30, min(255, (765 - lum) * 2.2)))
                        arr[y, x, 3] = min(arr[y, x, 3], f_alpha)
                        
    result = Image.fromarray(arr)
    
    # Trim transparent borders
    bbox = result.getbbox()
    if bbox:
        # Add a tiny 2px padding if possible
        x0, y0, x1, y1 = bbox
        x0 = max(0, x0 - 1)
        y0 = max(0, y0 - 1)
        x1 = min(w, x1 + 1)
        y1 = min(h, y1 + 1)
        result = result.crop((x0, y0, x1, y1))
        
    result.save(out_path, format='PNG', optimize=True)
    return result.size

if __name__ == '__main__':
    src_dir = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'
    files = sorted(os.listdir(src_dir))
    print(f"Total files in directory: {len(files)}")
    
    test_out = r'c:\Users\user\Documents\7Wonders\scratch\processed_images'
    os.makedirs(test_out, exist_ok=True)
    
    count = 0
    for f in files:
        # Check if file has white bg or is jpeg or effect_*.png or numbered
        p = os.path.join(src_dir, f)
        base, ext = os.path.splitext(f)
        out_name = base + '.png'
        out_path = os.path.join(test_out, out_name)
        
        try:
            im = Image.open(p)
            # If already webp or transparent png with high alpha ratio, check if needs trim/bg
            new_size = process_image(p, out_path)
            count += 1
            print(f"[{count:2d}] {f:30} -> {out_name:30} size={new_size}")
        except Exception as e:
            print(f"Error {f}: {e}")
