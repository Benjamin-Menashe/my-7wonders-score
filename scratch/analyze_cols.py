import os
from PIL import Image
import numpy as np

public_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public"

def analyze_cols(rel_path, name, bands):
    p = os.path.join(public_dir, rel_path)
    im = Image.open(p)
    arr = np.array(im)
    lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3
    print(f"\n=== {name} {im.size} ===")
    for y1, y2 in bands:
        sub = lum[y1:y2+1, :]
        non_bg_col = np.sum(sub < 205, axis=0)
        col_starts = []
        print(f"Row band {y1}-{y2}:")
        for x in range(im.size[0]):
            if non_bg_col[x] > 3 and (x == 0 or non_bg_col[x-1] <= 3):
                col_starts.append(x)
            if non_bg_col[x] <= 3 and x > 0 and non_bg_col[x-1] > 3:
                print(f"  col band: {col_starts[-1]} to {x-1}")
        if col_starts and non_bg_col[-1] > 3:
            print(f"  col band: {col_starts[-1]} to {im.size[0]-1}")

analyze_cols("leaders-effects-images/std_color_cards_vp.png", "std_color_cards_vp", [(9, 87), (106, 183)])
analyze_cols("leaders-effects-images/exp_more_cards_vp.png", "exp_more_cards_vp", [(9, 87), (112, 190)])
analyze_cols("leaders-effects-images/std_sets_cards_vp.png", "std_sets_cards_vp", [(5, 57), (77, 140)])
analyze_cols("leaders-effects-images/cit_take4_others_lose.jpeg", "cit_take4_others_lose", [(3, 45)])
