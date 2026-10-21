import os
from PIL import Image
import numpy as np

p = r"c:\Users\user\Documents\7Wonders\wonderscore\public\leaders-effects-images\std_discount_cards.png"
im = Image.open(p)
arr = np.array(im)
h, w = arr.shape[:2]
lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3

# Print ascii for columns 60 to 110 (between Archimedes and Leonidas)
print("Between Archimedes and Leonidas:")
for y in range(0, h, 4):
    line = "".join("." if lum[y, x] > 220 else "#" for x in range(50, 110, 2))
    print(f"{y:2d}: {line}")
