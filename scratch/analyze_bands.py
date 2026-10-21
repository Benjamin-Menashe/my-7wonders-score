import os
from PIL import Image
import numpy as np

public_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public"

def analyze_crop_file(rel_path, name):
    p = os.path.join(public_dir, rel_path)
    im = Image.open(p)
    arr = np.array(im)
    lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3
    print(f"\n=== {name} {im.size} ===")
    # Print vertical splits if any
    non_bg_row = np.sum(lum < 205, axis=1)
    print("Rows with non-bg:")
    row_starts = []
    for y in range(im.size[1]):
        if non_bg_row[y] > 5 and (y == 0 or non_bg_row[y-1] <= 5):
            row_starts.append(y)
        if non_bg_row[y] <= 5 and y > 0 and non_bg_row[y-1] > 5:
            print(f"  row band: {row_starts[-1]} to {y-1}")
    if row_starts and non_bg_row[-1] > 5:
        print(f"  row band: {row_starts[-1]} to {im.size[1]-1}")

analyze_crop_file("leaders-effects-images/std_color_cards_vp.png", "std_color_cards_vp")
analyze_crop_file("leaders-effects-images/exp_more_cards_vp.png", "exp_more_cards_vp")
analyze_crop_file("leaders-effects-images/std_sets_cards_vp.png", "std_sets_cards_vp")
analyze_crop_file("leaders-effects-images/cit_take4_others_lose.jpeg", "cit_take4_others_lose")
