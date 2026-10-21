import json
import os
import re

workspace_dir = r"c:\Users\user\Documents\7Wonders"
wonderscore_dir = os.path.join(workspace_dir, "wonderscore")

# The 21 cards that were previously missing icons / marked needs_icon
NEW_ICONS = {
    "Architects Guild": "effect_architects_guild.png",
    "Shadow Guild": "effect_shadow_guild.png",
    "Archimedes": "effect_archimedes.png",
    "Leonidas": "effect_leonidas.png",
    "Hammurabi": "effect_hammurabi.png",
    "Phidias": "effect_phidias.png",
    "Hypatia": "effect_hypatia.png",
    "Pericles": "effect_pericles.png",
    "Varro": "effect_varro.png",
    "Praxiteles": "effect_praxiteles.png",
    "Nebuchadnezzar": "effect_nebuchadnezzar.png",
    "Hiram": "effect_hiram.png",
    "Darius": "effect_darius.png",
    "Phryne": "effect_phryne.png",
    "Euryptyle": "effect_euryptyle.png",
    "Cornelia": "effect_cornelia.png",
    "Theano": "effect_theano.png",
    "Justinian": "effect_justinian.png",
    "Plato": "effect_plato.png",
    "Arsinoe": "effect_arsinoe.png",
    "Aristotle": "effect_aristotle.png"
}

# 1. Update cardImages.ts
card_images_path = os.path.join(wonderscore_dir, "src", "data", "cardImages.ts")
with open(card_images_path, "r", encoding="utf-8") as f:
    ci_content = f.read()

# Replace empty strings or set specific mappings
updates = {
    '"Architects Guild": ""': '"Architects Guild": "effect_architects_guild.png"',
    '"Shadow Guild": ""': '"Shadow Guild": "effect_shadow_guild.png"',
    '"Archimedes": ""': '"Archimedes": "effect_archimedes.png"',
    '"Caesar": ""': '"Caesar": ["Shield.webp", "Shield.webp"]',
    '"Darius": ""': '"Darius": "effect_darius.png"',
    '"Hammurabi": ""': '"Hammurabi": "effect_hammurabi.png"',
    '"Hannibal": ""': '"Hannibal": "Shield.webp"',
    '"Hiram": ""': '"Hiram": "effect_hiram.png"',
    '"Hypatia": ""': '"Hypatia": "effect_hypatia.png"',
    '"Justinian": ""': '"Justinian": "effect_justinian.png"',
    '"Leonidas": ""': '"Leonidas": "effect_leonidas.png"',
    '"Nebuchadnezzar": ""': '"Nebuchadnezzar": "effect_nebuchadnezzar.png"',
    '"Pericles": ""': '"Pericles": "effect_pericles.png"',
    '"Phidias": ""': '"Phidias": "effect_phidias.png"',
    '"Phryne": ""': '"Phryne": "effect_phryne.png"',
    '"Plato": ""': '"Plato": "effect_plato.png"',
    '"Praxiteles": ""': '"Praxiteles": "effect_praxiteles.png"',
    '"Sappho": ""': '"Sappho": "2VP.webp"',
    '"Theano": ""': '"Theano": "effect_theano.png"',
    '"Varro": ""': '"Varro": "effect_varro.png"',
    '"Arsinoe": ""': '"Arsinoe": "effect_arsinoe.png"',
    '"Aspasia": ""': '"Aspasia": ["Dove.png", "2VP.webp"]',
    '"Cornelia": ""': '"Cornelia": "effect_cornelia.png"',
    '"Euryptyle": ""': '"Euryptyle": "effect_euryptyle.png"'
}

for k, v in updates.items():
    if k in ci_content:
        ci_content = ci_content.replace(k, v)
    else:
        print(f"Note: {k} not found directly in cardImages.ts")

with open(card_images_path, "w", encoding="utf-8") as f:
    f.write(ci_content)
print("Updated cardImages.ts successfully.")

# 2. Update symbols.json
symbols_path = os.path.join(workspace_dir, "scratch", "symbols.json")
with open(symbols_path, "r", encoding="utf-8") as f:
    symbols = json.load(f)

existing_symbol_names = {s["name"] for s in symbols}
for card_name, icon_file in NEW_ICONS.items():
    if icon_file not in existing_symbol_names:
        cat = "Guilds Effects" if "Guild" in card_name else "Leaders Effects"
        symbols.append({
            "name": icon_file,
            "category": cat,
            "label": card_name
        })
        existing_symbol_names.add(icon_file)

with open(symbols_path, "w", encoding="utf-8") as f:
    json.dump(symbols, f, indent=2)
print("Updated symbols.json successfully.")

print("Step 1 & 2 complete.")
