import os
from PIL import Image
import numpy as np
from collections import deque

input_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images"
output_dir = r"c:\Users\user\Documents\7Wonders\scratch\test_out_trans"
os.makedirs(output_dir, exist_ok=True)

targets = [
    'effect_architects_guild.png', 'effect_shadow_guild.png', 'effect_archimedes.png',
    'effect_darius.png', 'effect_hammurabi.png', 'effect_hypatia.png', 'effect_justinian.png',
    'effect_nebuchadnezzar.png', 'effect_pericles.png', 'effect_phidias.png', 'effect_phryne.png',
    'effect_plato.png', 'effect_praxiteles.png', 'effect_theano.png', 'effect_varro.png',
    'effect_arsinoe.png', 'effect_cornelia.png', 'effect_euryptyle.png',
    'effect_hiram.png', 'effect_leonidas.png'
]

def make_transparent(im_path, out_path):
    orig = Image.open(im_path).convert('RGBA')
    arr = np.array(orig)
    h, w = arr.shape[:2]
    
    # 1. Clean up outer border noise (if any 1-2px dark line at the very outer edge of scanned image)
    # E.g. in shadow guild / architects guild, top row has dark scanned table line
    # Check if top row or bottom row or left/right col has a dark line that doesn't belong to the icon
    # Specifically, if corners are near white (lum > 220), but some edge pixels are dark:
    lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3
    
    # We can perform BFS from any boundary pixel that is background (lum >= 210)
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()
    
    # Seed queue from all 4 borders where lum >= 200
    for x in range(w):
        for y in [0, 1, h - 2, h - 1]:
            if not visited[y, x] and lum[y, x] >= 200:
                visited[y, x] = True
                queue.append((y, x))
    for y in range(h):
        for x in [0, 1, w - 2, w - 1]:
            if not visited[y, x] and lum[y, x] >= 200:
                visited[y, x] = True
                queue.append((y, x))
                
    # Also if corners had lum > 200, seed 5x5 corner patches
    for cy in [0, h - 1]:
        for cx in [0, w - 1]:
            for dy in range(max(0, cy - 3), min(h, cy + 4)):
                for dx in range(max(0, cx - 3), min(w, cx + 4)):
                    if not visited[dy, dx] and lum[dy, dx] >= 200:
                        visited[dy, dx] = True
                        queue.append((dy, dx))
                        
    # BFS flood fill
    # Background threshold: in these icons, background is white/light grey (lum >= 205)
    # Foreground items are saturated colors or dark text/borders (lum < 200, or high saturation)
    # Check saturation: (max(R,G,B) - min(R,G,B))
    max_c = np.max(arr[:, :, :3], axis=2)
    min_c = np.min(arr[:, :, :3], axis=2)
    saturation = max_c - min_c
    
    while queue:
        cy, cx = queue.popleft()
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                # It is background if brightness is high AND saturation is low (not a colored icon like yellow coin or grey shield)
                # Background is neutral white/light grey: saturation <= 25, lum >= 200
                # Or very high lum (>= 235) with saturation <= 35
                if (lum[ny, nx] >= 200 and saturation[ny, nx] <= 28) or (lum[ny, nx] >= 232 and saturation[ny, nx] <= 40):
                    visited[ny, nx] = True
                    queue.append((ny, nx))
                    
    # Also remove isolated dark border artifacts that were at the outer perimeter of the crop
    # E.g. top row of shadow guild
    for x in range(w):
        if not visited[0, x]:
            # if row 1 or 2 below it is visited, and row 0 has no icon neighbors:
            if visited[min(h-1, 1), x] or visited[min(h-1, 2), x]:
                visited[0, x] = True
        if not visited[h - 1, x]:
            if visited[max(0, h - 2), x] or visited[max(0, h - 3), x]:
                visited[h - 1, x] = True
                
    # Now set visited pixels to transparent
    arr[visited, 3] = 0
    
    # Defringe: any non-visited pixel touching a visited pixel with lum > 200:
    # Feather its alpha
    trans_mask = (arr[:, :, 3] == 0)
    for y in range(h):
        for x in range(w):
            if not trans_mask[y, x]:
                has_trans_neighbor = False
                for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (-1, 1), (1, -1), (1, 1)]:
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < h and 0 <= nx < w and trans_mask[ny, nx]:
                        has_trans_neighbor = True
                        break
                if has_trans_neighbor:
                    l = lum[y, x]
                    s = saturation[y, x]
                    if l >= 200 and s <= 30:
                        # calculate smooth alpha
                        alpha = int(max(0, min(255, (235 - l) * 7.5)))
                        arr[y, x, 3] = min(arr[y, x, 3], alpha)
                        
    result = Image.fromarray(arr)
    # Trim bounding box
    bbox = result.getbbox()
    if bbox:
        x0, y0, x1, y1 = bbox
        x0 = max(0, x0 - 1)
        y0 = max(0, y0 - 1)
        x1 = min(w, x1 + 1)
        y1 = min(h, y1 + 1)
        result = result.crop((x0, y0, x1, y1))
        
    result.save(out_path, format="PNG", optimize=True)
    return orig.size, result.size, np.sum(np.array(result)[:, :, 3] == 0) / (result.size[0] * result.size[1])

for name in targets:
    src = os.path.join(input_dir, name)
    dst = os.path.join(output_dir, name)
    in_sz, out_sz, tr = make_transparent(src, dst)
    print(f"{name:30} in={in_sz} -> out={out_sz} trans={tr*100:.1f}%")
