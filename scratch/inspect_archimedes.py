import os
from PIL import Image
import numpy as np

folder = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'
im = Image.open(os.path.join(folder, 'effect_archimedes.png')).convert('RGBA')
arr = np.array(im)
h, w = arr.shape[:2]
lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3

print("effect_archimedes:")
for threshold in [240, 230, 220, 210, 200, 180, 150]:
    print(f"  lum >= {threshold}: {np.sum(lum >= threshold)} / {h*w} ({np.sum(lum >= threshold)/(h*w)*100:.1f}%)")

# What does the image look like?
# Let's print a small ascii representation of lum > 200
for y in range(0, h, 3):
    line = "".join("." if lum[y, x] > 210 else "#" for x in range(0, w, 2))
    print(line)
