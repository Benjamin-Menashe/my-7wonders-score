import os
from PIL import Image
import numpy as np

p = r"c:\Users\user\Documents\7Wonders\wonderscore\public\leaders-effects-images\std_discount_cards.png"
im = Image.open(p)
arr = np.array(im)
h, w = arr.shape[:2]
lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3

# Archimedes is between x=0 and x=80
# Find where lum < 200
sub_arch = (lum[:, :85] < 200)
# Find bounding box
ys, xs = np.where(sub_arch)
print("Archimedes non-bg range:", "y:", np.min(ys), np.max(ys), "x:", np.min(xs), np.max(xs))

# Check columns around x=65..75
for x in range(65, 82):
    non_bg_in_col = np.sum(lum[:, x] < 200)
    print(f"col {x}: non_bg count={non_bg_in_col}")
