import os
import re
from PIL import Image
import numpy as np

with open(r'c:\Users\user\Documents\7Wonders\wonderscore\src\data\cardImages.ts', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r':\s*(\[[^\]]+\]|"[^"]+")', text)

img_names = set()
for m in matches:
    clean = m.strip('[] \t\r\n')
    for item in clean.split(','):
        s = item.strip(' "\'\t\r\n')
        if not s:
            continue
        if s.endswith('.png') or s.endswith('.webp') or s.endswith('.jpg') or s.endswith('.jpeg'):
            img_names.add(os.path.basename(s))
        elif '/' in s:
            for part in s.split('/'):
                p = part.strip()
                if p:
                    img_names.add(p)
        else:
            img_names.add(s)

print(f'Total distinct image references in cardImages.ts: {len(img_names)}')

folder = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'

opaque = []
for name in sorted(img_names):
    found = None
    for ext in ['', '.png', '.webp', '.jpg', '.jpeg']:
        candidate = os.path.join(folder, name + ext if not name.endswith(ext) else name)
        if os.path.exists(candidate):
            found = candidate
            break
    if not found:
        for ext in ['', '.png', '.webp']:
            candidate = os.path.join(folder, name.capitalize() + ext)
            if os.path.exists(candidate):
                found = candidate
                break
    if not found:
        print(f'NOT FOUND IN FOLDER: {name}')
        continue
    
    im = Image.open(found).convert('RGBA')
    arr = np.array(im)
    alpha = arr[:, :, 3]
    trans_ratio = np.sum(alpha == 0) / alpha.size
    if trans_ratio < 0.05:
        opaque.append((os.path.basename(found), im.size, trans_ratio))

print('\nOPAQUE IMAGES IN cardImages.ts:')
for fn, sz, tr in opaque:
    print(f'  {fn:35} {sz} trans={tr*100:.1f}%')
