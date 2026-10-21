import os
from PIL import Image
import numpy as np

public_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public"

def inspect_file(rel_path, name):
    p = os.path.join(public_dir, rel_path)
    im = Image.open(p)
    arr = np.array(im)
    lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3
    print(f"\n=== {name} ({im.size}) ===")
    # non-bg count per column
    non_bg_col = np.sum(lum < 205, axis=0)
    for x in range(0, im.size[0]):
        if non_bg_col[x] > 0 and (x == 0 or non_bg_col[x-1] == 0 or x == im.size[0]-1 or non_bg_col[x+1] == 0 or non_bg_col[x] < 10):
            print(f"  x={x:3d}: count={non_bg_col[x]:2d}")

inspect_file("leaders-effects-images/std_discount_cards.png", "std_discount_cards")
