import json
import re
import os

# 1. AVAILABLE SYMBOLS from public/cards-help-images
src_dir = r'c:\Users\user\Documents\7Wonders\wonderscore\public\cards-help-images'
files = sorted(os.listdir(src_dir))

def categorize_and_label(f):
    base, ext = os.path.splitext(f)
    
    # VP
    if 'VP' in base:
        return 'VP', f'{base} Points'
    # Coins
    if base.startswith('Coin-'):
        num = base.replace('Coin-', '')
        return 'Coins', f'{num} Coin' if num == '1' else f'{num} Coins' if num.isdigit() else 'Coin Token'
    # Basic Resources
    resources = ['Wood', 'Stone', 'Clay', 'Ore', 'Glass', 'Papyrus', 'Cloth']
    if base in resources:
        return 'Resources', base
    # Science
    if base in ['Compass', 'Gear', 'Tablet', 'Any_Science', 'Spy_Science']:
        return 'Science', base.replace('_', ' ')
    # Military & Tokens
    if base in ['Shield', 'Dove', 'Defeat_Token', 'Victory_Token', 'Debt_Token', 'Wonder_Stage', 'Discard_Free']:
        return 'Military & Tokens', base.replace('_', ' ')
    # Card Colors
    if base in ['Brown', 'Gray', 'Yellow', 'Blue', 'Green', 'Red', 'Purple', 'Black']:
        return 'Card Colors', f'{base} Card'
    # Commercial
    if base in ['Arena', 'Bazar', 'Car', 'Forum', 'Market', 'Post', 'Tavern', 'Vine', 'East', 'West']:
        return 'Commercial', base
    # Guild Effects
    if base.startswith('effect_') and 'guild' in base:
        clean = base.replace('effect_', '').replace('_', ' ').title()
        return 'Guilds Effects', clean
    # Leader Effects
    leaders = ['aganice', 'agrippina', 'alexander', 'amytis', 'aristotle', 'berenice', 'bilkis',
               'caligula', 'cynisca', 'diocletian', 'enheduanna', 'gorgo', 'hatshepsut',
               'imhotep', 'maecenas', 'makeda', 'midas', 'nero', 'nitocris', 'octavia',
               'ramses', 'solomon', 'telesilla', 'tomyris', 'vitruvius', 'xenophon']
    if base.startswith('effect_'):
        name_part = base.replace('effect_', '')
        if any(l in name_part for l in leaders):
            return 'Leaders Effects', name_part.replace('_', ' ').title()
        else:
            return 'Cities & Effects', name_part.replace('_', ' ').title()
    # Numbered cutouts / newly added icons
    if base.isdigit():
        return 'Numbered Cutouts', f'Cutout #{base}'
    
    return 'Other Symbols', base.replace('_', ' ')

available_symbols = []
for f in files:
    cat, label = categorize_and_label(f)
    available_symbols.append({
        'name': f,
        'category': cat,
        'label': label
    })

print(f"Generated {len(available_symbols)} available symbols.")

# Save to scratch/symbols.json
with open('scratch/symbols.json', 'w', encoding='utf-8') as f:
    json.dump(available_symbols, f, indent=2)
