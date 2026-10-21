import os
from PIL import Image
import numpy as np
from collections import deque

public_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public"
out_dir = os.path.join(public_dir, "cards-help-images")
os.makedirs(out_dir, exist_ok=True)

# Also keep copies in leaders-effects-images and effects-help-images if ever needed
leaders_dir = os.path.join(public_dir, "leaders-effects-images")
effects_dir = os.path.join(public_dir, "effects-help-images")

def clean_and_make_transparent(crop_img, bg_threshold=210, sat_threshold=28):
    im = crop_img.convert("RGBA")
    arr = np.array(im)
    h, w = arr.shape[:2]
    
    # Calculate luminosity and saturation
    lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3
    max_c = np.max(arr[:, :, :3], axis=2)
    min_c = np.min(arr[:, :, :3], axis=2)
    saturation = max_c - min_c
    
    # BFS flood fill from all perimeter pixels that are neutral and bright
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()
    
    # 1. Seed along all 4 outer edges
    for x in range(w):
        for y in [0, 1, h - 2, h - 1]:
            if not visited[y, x] and lum[y, x] >= (bg_threshold - 10):
                visited[y, x] = True
                queue.append((y, x))
    for y in range(h):
        for x in [0, 1, w - 2, w - 1]:
            if not visited[y, x] and lum[y, x] >= (bg_threshold - 10):
                visited[y, x] = True
                queue.append((y, x))
                
    # 2. Seed corner patches (5x5)
    for cy in [0, h - 1]:
        for cx in [0, w - 1]:
            for dy in range(max(0, cy - 3), min(h, cy + 4)):
                for dx in range(max(0, cx - 3), min(w, cx + 4)):
                    if not visited[dy, dx] and lum[dy, dx] >= (bg_threshold - 15):
                        visited[dy, dx] = True
                        queue.append((dy, dx))
                        
    # 3. BFS expansion: background is light neutral color
    while queue:
        cy, cx = queue.popleft()
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                l = lum[ny, nx]
                s = saturation[ny, nx]
                # Background criterion:
                # - Either moderately bright neutral: lum >= bg_threshold & sat <= sat_threshold
                # - Or very bright near-white: lum >= 235 & sat <= 40
                if (l >= bg_threshold and s <= sat_threshold) or (l >= 235 and s <= 40):
                    visited[ny, nx] = True
                    queue.append((ny, nx))
                    
    # 4. Clean up any 1px scan line or edge artifact at border rows/cols
    # If border pixel is not visited but row below/above is transparent background, clear it
    for x in range(w):
        if not visited[0, x] and (visited[min(h-1, 1), x] or visited[min(h-1, 2), x]):
            visited[0, x] = True
        if not visited[h-1, x] and (visited[max(0, h-2), x] or visited[max(0, h-3), x]):
            visited[h-1, x] = True
    for y in range(h):
        if not visited[y, 0] and (visited[y, min(w-1, 1)] or visited[y, min(w-1, 2)]):
            visited[y, 0] = True
        if not visited[y, w-1] and (visited[y, max(0, w-2)] or visited[y, max(0, w-3)]):
            visited[y, w-1] = True

    # Set background alpha to 0
    arr[visited, 3] = 0
    
    # 5. Defringe / feather transition border pixels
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
                    if l >= 195 and s <= 32:
                        alpha = int(max(0, min(255, (235 - l) * 6.5)))
                        arr[y, x, 3] = min(arr[y, x, 3], alpha)
                        
    result = Image.fromarray(arr)
    # Trim transparent bounds with 1px padding
    bbox = result.getbbox()
    if bbox:
        x0 = max(0, bbox[0] - 1)
        y0 = max(0, bbox[1] - 1)
        x1 = min(w, bbox[2] + 1)
        y1 = min(h, bbox[3] + 1)
        result = result.crop((x0, y0, x1, y1))
        
    return result

items_to_process = [
    # 1. std_discount_cards.png
    ("leaders-effects-images/std_discount_cards.png", "effect_archimedes.png", (5, 9, 74, 78)),
    ("leaders-effects-images/std_discount_cards.png", "effect_leonidas.png", (100, 9, 169, 78)),
    ("leaders-effects-images/std_discount_cards.png", "effect_hammurabi.png", (193, 9, 262, 78)),

    # 2. std_color_cards_vp.png - Row 1
    ("leaders-effects-images/std_color_cards_vp.png", "effect_phidias.png", (6, 9, 85, 88)),
    ("leaders-effects-images/std_color_cards_vp.png", "effect_hypatia.png", (102, 9, 180, 88)),
    ("leaders-effects-images/std_color_cards_vp.png", "effect_pericles.png", (197, 9, 276, 88)),
    ("leaders-effects-images/std_color_cards_vp.png", "effect_varro.png", (293, 9, 370, 88)),

    # 2. std_color_cards_vp.png - Row 2
    ("leaders-effects-images/std_color_cards_vp.png", "effect_praxiteles.png", (6, 105, 85, 184)),
    ("leaders-effects-images/std_color_cards_vp.png", "effect_nebuchadnezzar.png", (103, 105, 184, 184)),
    ("leaders-effects-images/std_color_cards_vp.png", "effect_hiram.png", (198, 105, 275, 184)),
    ("leaders-effects-images/std_color_cards_vp.png", "effect_darius.png", (294, 105, 371, 184)),

    # 3. exp_more_cards_vp.png - Row 1
    ("leaders-effects-images/exp_more_cards_vp.png", "effect_phryne.png", (9, 9, 169, 88)),
    ("leaders-effects-images/exp_more_cards_vp.png", "effect_euryptyle.png", (217, 9, 373, 88)),

    # 3. exp_more_cards_vp.png - Row 2
    ("leaders-effects-images/exp_more_cards_vp.png", "effect_cornelia.png", (8, 111, 168, 191)),
    ("leaders-effects-images/exp_more_cards_vp.png", "effect_theano.png", (217, 111, 373, 191)),

    # 4. std_sets_cards_vp.png
    ("leaders-effects-images/std_sets_cards_vp.png", "effect_justinian.png", (14, 5, 188, 58)),
    ("leaders-effects-images/std_sets_cards_vp.png", "effect_plato.png", (7, 77, 193, 141)),

    # 5. cit_take4_others_lose.jpeg
    ("leaders-effects-images/cit_take4_others_lose.jpeg", "effect_arsinoe.png", (3, 3, 98, 46)),
    ("leaders-effects-images/cit_take4_others_lose.jpeg", "effect_arsinoe_loss.png", (52, 3, 98, 46)),

    # 6. 929.jpg (Architects Guild & Shadow Guild)
    ("effects-help-images/929.jpg", "effect_architects_guild.png", (7, 508, 318, 634)),
    ("effects-help-images/929.jpg", "effect_shadow_guild.png", (395, 508, 708, 634)),
]

print("Processing clean transparent icons...")
for src_rel, filename, crop_box in items_to_process:
    src_path = os.path.join(public_dir, src_rel)
    im_src = Image.open(src_path)
    cropped = im_src.crop(crop_box)
    
    clean_im = clean_and_make_transparent(cropped)
    
    # Save into cards-help-images
    dest1 = os.path.join(out_dir, filename)
    clean_im.save(dest1, "PNG", optimize=True)
    
    # Also save into leaders-effects-images / effects-help-images if relevant
    if "leaders" in src_rel:
        clean_im.save(os.path.join(leaders_dir, filename), "PNG", optimize=True)
    if "effects" in src_rel:
        clean_im.save(os.path.join(effects_dir, filename), "PNG", optimize=True)
        
    arr = np.array(clean_im)
    alpha = arr[:, :, 3]
    trans_pct = np.sum(alpha == 0) / (clean_im.size[0] * clean_im.size[1]) * 100
    print(f"Saved {filename:28}: size={clean_im.size[0]:3d}x{clean_im.size[1]:3d}, transparent={trans_pct:4.1f}%")

print("\nDone generating all clean transparent icons!")
