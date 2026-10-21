import os
from PIL import Image

public_dir = r"c:\Users\user\Documents\7Wonders\wonderscore\public"
im_disc = Image.open(os.path.join(public_dir, "leaders-effects-images", "std_discount_cards.png"))
print("im_disc size:", im_disc.size)

# Let's inspect where the tiles are in im_disc
# What is std_discount_cards?
# In 7 Wonders Leaders:
# Archimedes gives discount on blue/green/etc? Wait, Archimedes gives 1 free science card per age!
# Wait! Let's check what std_discount_cards has.
