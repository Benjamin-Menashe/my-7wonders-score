import os
from PIL import Image
import numpy as np

folder = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'

def inspect(name):
    p = os.path.join(folder, name)
    im = Image.open(p).convert('RGBA')
    arr = np.array(im)
    h, w = arr.shape[:2]
    print(f"=== {name} ({w}x{h}) ===")
    print("Top row min/max/mean RGB:", np.min(arr[0,:,:3], axis=0), np.max(arr[0,:,:3], axis=0), np.mean(arr[0,:,:3], axis=0))
    print("Bottom row min/max/mean RGB:", np.min(arr[-1,:,:3], axis=0), np.max(arr[-1,:,:3], axis=0), np.mean(arr[-1,:,:3], axis=0))
    print("Left col min/max/mean RGB:", np.min(arr[:,0,:3], axis=0), np.max(arr[:,0,:3], axis=0), np.mean(arr[:,0,:3], axis=0))
    print("Right col min/max/mean RGB:", np.min(arr[:,-1,:3], axis=0), np.max(arr[:,-1,:3], axis=0), np.mean(arr[:,-1,:3], axis=0))

inspect("effect_shadow_guild.png")
inspect("effect_architects_guild.png")
inspect("effect_archimedes.png")
inspect("effect_arsinoe.png")
