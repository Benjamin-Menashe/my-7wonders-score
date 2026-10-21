import json
import re
import shutil

helper_path = r"c:\Users\user\Documents\7Wonders\cards_reference_helper.html"

with open(helper_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. CARDS
match_cards = re.search(r"const CARDS = (\[.*?\]);\s*\n\s*const AVAILABLE_SYMBOLS =", content, re.DOTALL)
if not match_cards:
    raise ValueError("Could not find CARDS in helper HTML")

cards = json.loads(match_cards.group(1))
print("Loaded CARDS count:", len(cards))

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

# User custom symbols from prompt
MULTI_SYMBOLS = {
    "Caesar": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
    ],
    "Hannibal": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
    ],
    "Aspasia": [
        {"icon": "/cards-help-images/Dove.png", "name": "Dove.png", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/2VP.webp", "name": "2VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
    ],
    "Militia": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
    ],
    "Mercenaries": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
    ],
    "Contingent": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
    ]
}

# Update CARDS array
for c in cards:
    name = c["name"]
    if name in NEW_ICONS:
        fn = NEW_ICONS[name]
        c["effects"] = [{
            "icon": f"/cards-help-images/{fn}",
            "name": fn,
            "isWhiteBg": False,
            "type": "custom_symbol"
        }]
        c["smallIcon"] = f"/cards-help-images/{fn}"
        c["smallIconName"] = fn
        c["status"] = "ready"
        c["statusNote"] = "Icon ready"
    elif name in MULTI_SYMBOLS:
        c["effects"] = MULTI_SYMBOLS[name]
        c["smallIcon"] = MULTI_SYMBOLS[name][0]["icon"]
        c["smallIconName"] = MULTI_SYMBOLS[name][0]["name"]
        c["status"] = "ready"
        c["statusNote"] = "Icon ready"

# 2. AVAILABLE_SYMBOLS
match_symbols = re.search(r"const AVAILABLE_SYMBOLS = (\[.*?\]);\s*\n\s*// Storage Keys", content, re.DOTALL)
if not match_symbols:
    raise ValueError("Could not find AVAILABLE_SYMBOLS in helper HTML")

symbols = json.loads(match_symbols.group(1))
existing_syms = {s["name"] for s in symbols}
for name, fn in NEW_ICONS.items():
    if fn not in existing_syms:
        cat = "Guilds Effects" if "Guild" in name else "Leaders Effects"
        symbols.append({
            "name": fn,
            "category": cat,
            "label": name
        })
        existing_syms.add(fn)

# 3. DEFAULT_EFFECT_OVERRIDES
match_effects = re.search(r"const DEFAULT_EFFECT_OVERRIDES = (\{.*?\});\s*\n\s*let costOverrides = Object\.assign", content, re.DOTALL)
if not match_effects:
    raise ValueError("Could not find DEFAULT_EFFECT_OVERRIDES in helper HTML")

effect_overrides = json.loads(match_effects.group(1))

# Update with user's effect overrides and new icons
for name, fn in NEW_ICONS.items():
    effect_overrides[name] = {
        "type": "custom_symbols",
        "effects": [
            {
                "icon": f"/cards-help-images/{fn}",
                "name": fn,
                "isWhiteBg": False,
                "type": "custom_symbol"
            }
        ],
        "images": [fn],
        "status": "ready"
    }

for name, effs in MULTI_SYMBOLS.items():
    effect_overrides[name] = {
        "type": "custom_symbols",
        "effects": effs,
        "images": [e["name"] for e in effs],
        "status": "ready"
    }

# 4. DEFAULT_VERIFIED
all_verified = [c["name"] for c in cards]

# Replace in content
cards_json = json.dumps(cards, indent=2)
symbols_json = json.dumps(symbols, indent=2)
verified_json = json.dumps(all_verified, indent=2)
effects_json = json.dumps(effect_overrides, indent=2)

content = content[:match_cards.start(1)] + cards_json + content[match_cards.end(1):]

match_symbols = re.search(r"const AVAILABLE_SYMBOLS = (\[.*?\]);\s*\n\s*// Storage Keys", content, re.DOTALL)
content = content[:match_symbols.start(1)] + symbols_json + content[match_symbols.end(1):]

match_verified = re.search(r"const DEFAULT_VERIFIED = (\[.*?\]);\s*\n\s*let storedVerified =", content, re.DOTALL)
content = content[:match_verified.start(1)] + verified_json + content[match_verified.end(1):]

match_effects = re.search(r"const DEFAULT_EFFECT_OVERRIDES = (\{.*?\});\s*\n\s*let costOverrides = Object\.assign", content, re.DOTALL)
content = content[:match_effects.start(1)] + effects_json + content[match_effects.end(1):]

# Write to root helper
with open(helper_path, "w", encoding="utf-8") as f:
    f.write(content)
print("Updated root cards_reference_helper.html successfully.")

# Copy to other 3 locations
destinations = [
    r"c:\Users\user\Documents\7Wonders\wonderscore\cards_reference_helper.html",
    r"c:\Users\user\Documents\7Wonders\wonderscore\public\cards_reference_helper.html",
    r"c:\Users\user\Documents\7Wonders\wonderscore\public\cards_helper.html"
]

for dest in destinations:
    shutil.copy2(helper_path, dest)
    print(f"Copied to {dest}")

print("All 4 helper HTML files updated and synced successfully!")
