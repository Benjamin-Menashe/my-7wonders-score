import os
from PIL import Image
import numpy as np

folder = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'

targets = [
    'effect_architects_guild.png', 'effect_shadow_guild.png', 'effect_archimedes.png',
    'effect_darius.png', 'effect_hammurabi.png', 'effect_hypatia.png', 'effect_justinian.png',
    'effect_nebuchadnezzar.png', 'effect_pericles.png', 'effect_phidias.png', 'effect_phryne.png',
    'effect_plato.png', 'effect_praxiteles.png', 'effect_theano.png', 'effect_varro.png',
    'effect_arsinoe.png', 'effect_cornelia.png', 'effect_euryptyle.png',
    'effect_hiram.png', 'effect_leonidas.png'
]

for name in targets:
    p = os.path.join(folder, name)
    im = Image.open(p).convert('RGBA')
    arr = np.array(im)
    h, w = arr.shape[:2]
    # Check pixels where brightness > 220
    lum = (arr[:, :, 0].astype(int) + arr[:, :, 1].astype(int) + arr[:, :, 2].astype(int)) // 3
    is_bright = (lum >= 220)
    print(f"{name:30} size={w:3d}x{h:3d} | bright_pct={np.mean(is_bright)*100:5.1f}% | corners_lum={[lum[0,0], lum[0,-1], lum[-1,0], lum[-1,-1]]}")
