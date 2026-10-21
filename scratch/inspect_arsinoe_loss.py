import os
from PIL import Image
import numpy as np

p1 = r"c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images\Coin-A.webp"
im1 = Image.open(p1)
print("Coin-A.webp:", im1.size, im1.mode)

p2 = r"c:\Users\user\Documents\7Wonders\wonderscore\public\leaders-effects-images\cit_take4_others_lose.jpeg"
im2 = Image.open(p2)
loss_crop = im2.crop((52, 0, 98, im2.height))
print("Loss crop:", loss_crop.size)

# Save both to test_out for inspection
out_dir = r"c:\Users\user\Documents\7Wonders\scratch\test_out"
loss_crop.save(os.path.join(out_dir, "loss_crop.png"))
