import os
from PIL import Image
import numpy as np

public_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public"
out_dir = os.path.join(public_dir, "cards-help-images")
os.makedirs(out_dir, exist_ok=True)

def save_clean_tile(im, filename):
    # trim near-white
    arr = np.array(im)
    is_white = (arr[:, :, :3] > 235).all(axis=2)
    y_idxs = np.where(~is_white.all(axis=1))[0]
    x_idxs = np.where(~is_white.all(axis=0))[0]
    trimmed = im.crop((x_idxs[0], y_idxs[0], x_idxs[-1] + 1, y_idxs[-1] + 1))
    
    # composite on white RGBA
    comp = Image.new("RGBA", trimmed.size, (255, 255, 255, 255))
    if trimmed.mode != "RGBA":
        trimmed = trimmed.convert("RGBA")
    comp = Image.alpha_composite(comp, trimmed)
    dest = os.path.join(out_dir, filename)
    comp.save(dest, "PNG")
    print(f"Saved {filename}: {comp.size}")

# 1. std_discount_cards.png
im_disc = Image.open(os.path.join(public_dir, "leaders-effects-images", "std_discount_cards.png"))
save_clean_tile(im_disc.crop((4, 0, 79, im_disc.height)), "effect_archimedes.png")
save_clean_tile(im_disc.crop((98, 0, 174, im_disc.height)), "effect_leonidas.png")
save_clean_tile(im_disc.crop((191, 0, 267, im_disc.height)), "effect_hammurabi.png")

# 2. std_color_cards_vp.png
im_col = Image.open(os.path.join(public_dir, "leaders-effects-images", "std_color_cards_vp.png"))
row_defs = [
    [("effect_phidias.png", (4, 84)), ("effect_hypatia.png", (99, 181)), ("effect_pericles.png", (194, 275)), ("effect_varro.png", (289, 370))],
    [("effect_praxiteles.png", (4, 84)), ("effect_nebuchadnezzar.png", (99, 181)), ("effect_hiram.png", (194, 275)), ("effect_darius.png", (289, 370))]
]
y_ranges = [(8, 88), (104, 183)]
for r_idx, items in enumerate(row_defs):
    y1, y2 = y_ranges[r_idx]
    for fn, (x1, x2) in items:
        save_clean_tile(im_col.crop((x1, y1, x2, y2)), fn)

# 3. exp_more_cards_vp.png
im_more = Image.open(os.path.join(public_dir, "leaders-effects-images", "exp_more_cards_vp.png"))
save_clean_tile(im_more.crop((0, 0, 193, 101)), "effect_phryne.png")
save_clean_tile(im_more.crop((193, 0, 386, 101)), "effect_euryptyle.png")
save_clean_tile(im_more.crop((0, 101, 193, 202)), "effect_cornelia.png")
save_clean_tile(im_more.crop((193, 101, 386, 202)), "effect_theano.png")

# 4. std_sets_cards_vp.png
im_sets = Image.open(os.path.join(public_dir, "leaders-effects-images", "std_sets_cards_vp.png"))
save_clean_tile(im_sets.crop((0, 0, 197, 74)), "effect_justinian.png")
save_clean_tile(im_sets.crop((0, 74, 197, 148)), "effect_plato.png")

# 5. cit_take4_others_lose.jpeg
im_arsinoe = Image.open(os.path.join(public_dir, "leaders-effects-images", "cit_take4_others_lose.jpeg"))
save_clean_tile(im_arsinoe, "effect_arsinoe.png")

# 6. 929.jpg for Architects Guild & Shadow Guild
im_guilds = Image.open(os.path.join(public_dir, "effects-help-images", "929.jpg"))
save_clean_tile(im_guilds.crop((7, 508, 318, 634)), "effect_architects_guild.png")
save_clean_tile(im_guilds.crop((395, 508, 708, 634)), "effect_shadow_guild.png")

print("All missing effect images generated successfully!")
