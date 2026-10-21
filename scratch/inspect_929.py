import os
from PIL import Image
import numpy as np

p = r"c:\Users\user\Documents\7Wonders\wonderscore\public\effects-help-images\929.jpg"
im = Image.open(p)
print("929.jpg size:", im.size)

# Crop 1: Architects Guild
crop1 = im.crop((7, 508, 318, 634))
print("Architects guild crop size:", crop1.size)

# Crop 2: Shadow Guild
crop2 = im.crop((395, 508, 708, 634))
print("Shadow guild crop size:", crop2.size)

# Check edges of crop1 and crop2
arr1 = np.array(crop1)
arr2 = np.array(crop2)
print("Crop1 top row min:", np.min(arr1[0, :, :3], axis=0))
print("Crop1 bottom row min:", np.min(arr1[-1, :, :3], axis=0))
print("Crop2 top row min:", np.min(arr2[0, :, :3], axis=0))
print("Crop2 bottom row min:", np.min(arr2[-1, :, :3], axis=0))
