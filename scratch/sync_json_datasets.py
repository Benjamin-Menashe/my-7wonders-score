import json
import re

helper_path = r"c:\Users\user\Documents\7Wonders\cards_reference_helper.html"
with open(helper_path, "r", encoding="utf-8") as f:
    content = f.read()

match_cards = re.search(r"const CARDS = (\[.*?\]);\s*\n\s*const AVAILABLE_SYMBOLS =", content, re.DOTALL)
cards = json.loads(match_cards.group(1))

# Write all_cards.json
with open(r"c:\Users\user\Documents\7Wonders\scratch\all_cards.json", "w", encoding="utf-8") as f:
    json.dump(cards, f, indent=2)
print("Updated scratch/all_cards.json")

# Write cards_verified_dataset.json
with open(r"c:\Users\user\Documents\7Wonders\wonderscore\cards_verified_dataset.json", "w", encoding="utf-8") as f:
    json.dump(cards, f, indent=2)
print("Updated wonderscore/cards_verified_dataset.json")

# Write user_effect_overrides.json
match_effects = re.search(r"const DEFAULT_EFFECT_OVERRIDES = (\{.*?\});\s*\n\s*let costOverrides = Object\.assign", content, re.DOTALL)
effect_overrides = json.loads(match_effects.group(1))
with open(r"c:\Users\user\Documents\7Wonders\scratch\user_effect_overrides.json", "w", encoding="utf-8") as f:
    json.dump(effect_overrides, f, indent=2)
print("Updated scratch/user_effect_overrides.json")
