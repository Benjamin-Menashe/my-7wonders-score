import os
from PIL import Image
import numpy as np

p = r"c:\Users\user\Documents\7Wonders\scratch\test_out_trans\effect_archimedes.png"
im = Image.open(p)
arr = np.array(im)
h, w = arr.shape[:2]
alpha = arr[:, :, 3]

print("test_out_trans effect_archimedes:")
print("size:", w, h)
print("trans pixels:", np.sum(alpha == 0), f"({np.sum(alpha == 0)/(w*h)*100:.1f}%)")

# Let's see the ascii representation of alpha == 0
for y in range(0, h, 3):
    line = "".join(" " if alpha[y, x] == 0 else "#" for x in range(0, w, 2))
    print(f"{y:2d}: {line}")
