import json
import re
import os

# Load existing 112 expansion cards from cards_reference_helper.html
with open('cards_reference_helper.html', 'r', encoding='utf-8') as f:
    ref_text = f.read()

m_ref = re.search(r'const CARDS = (\[.*?\]);\s*const AVAILABLE_SYMBOLS', ref_text, re.DOTALL)
expansion_cards = json.loads(m_ref.group(1))

# Load base cards from cards_cost_editor.html
with open('cards_cost_editor.html', 'r', encoding='utf-8') as f:
    cost_text = f.read()

base_cards_raw = []
inside = False
for line in cost_text.splitlines():
    if 'const DEFAULT_CARDS = [' in line:
        inside = True
        continue
    if inside and line.strip().startswith('];'):
        inside = False
        break
    if inside:
        line_clean = line.strip().rstrip(',')
        if line_clean.startswith('{') and line_clean.endswith('}'):
            json_like = re.sub(r'(\b[a-zA-Z_][a-zA-Z0-9_]*\b):', r'"\1":', line_clean)
            try:
                obj = json.loads(json_like)
                base_cards_raw.append(obj)
            except Exception:
                pass

effects_map = {
    "Lumber Yard": "Produces 1 Wood resource each turn.",
    "Stone Pit": "Produces 1 Stone resource each turn.",
    "Ore Vein": "Produces 1 Ore resource each turn.",
    "Clay Pool": "Produces 1 Clay resource each turn.",
    "Forest Cave": "Produces 1 Wood OR 1 Ore resource each turn.",
    "Timber Yard": "Produces 1 Wood OR 1 Stone resource each turn.",
    "Tree Farm": "Produces 1 Wood OR 1 Clay resource each turn.",
    "Mine": "Produces 1 Stone OR 1 Ore resource each turn.",
    "Excavation": "Produces 1 Stone OR 1 Clay resource each turn.",
    "Clay Pit": "Produces 1 Ore OR 1 Clay resource each turn.",
    "Glassworks": "Produces 1 Glass manufactured good each turn.",
    "Press": "Produces 1 Papyrus manufactured good each turn.",
    "Loom": "Produces 1 Cloth manufactured good each turn.",
    "Barracks": "Increases military strength by 1 Shield.",
    "Guard Tower": "Increases military strength by 1 Shield.",
    "Stockade": "Increases military strength by 1 Shield.",
    "Altar": "Gives 3 Victory Points at game end.",
    "Baths": "Gives 3 Victory Points at game end.",
    "Theater": "Gives 3 Victory Points at game end.",
    "Well": "Gives 3 Victory Points at game end.",
    "East Trading Post": "Raw materials purchased from right neighbor cost 1 coin instead of 2.",
    "West Trading Post": "Raw materials purchased from left neighbor cost 1 coin instead of 2.",
    "Trading Post": "Raw materials purchased from both neighbors cost 1 coin instead of 2.",
    "Marketplace": "Manufactured goods purchased from both neighbors cost 1 coin instead of 2.",
    "Tavern": "Immediately gain 4 Coins from the bank.",
    "Apothecary": "Provides 1 Compass science symbol.",
    "Workshop": "Provides 1 Gear science symbol.",
    "Scriptorium": "Provides 1 Tablet science symbol.",
    "Sawmill": "Produces 2 Wood resources each turn.",
    "Quarry": "Produces 2 Stone resources each turn.",
    "Brickyard": "Produces 2 Clay resources each turn.",
    "Foundry": "Produces 2 Ore resources each turn.",
    "Walls": "Increases military strength by 2 Shields.",
    "Stables": "Increases military strength by 2 Shields.",
    "Archery Range": "Increases military strength by 2 Shields.",
    "Training Ground": "Increases military strength by 2 Shields.",
    "Aqueduct": "Gives 5 Victory Points at game end.",
    "Temple": "Gives 4 Victory Points at game end.",
    "Statue": "Gives 4 Victory Points at game end.",
    "Courthouse": "Gives 4 Victory Points at game end.",
    "Caravansery": "Produces 1 raw material (Wood/Stone/Clay/Ore) of your choice each turn.",
    "Forum": "Produces 1 manufactured good (Glass/Papyrus/Cloth) of your choice each turn.",
    "Vineyard": "Gain 1 Coin per Brown card in your City, and 1 Coin per Brown card in neighboring Cities.",
    "Bazar": "Gain 2 Coins per Grey card in your City, and 2 Coins per Grey card in neighboring Cities.",
    "Dispensary": "Provides 1 Compass science symbol.",
    "Laboratory": "Provides 1 Gear science symbol.",
    "Library": "Provides 1 Tablet science symbol.",
    "School": "Provides 1 Tablet science symbol.",
    "Fortifications": "Increases military strength by 3 Shields.",
    "Circus": "Increases military strength by 3 Shields.",
    "Arsenal": "Increases military strength by 3 Shields.",
    "Siege Workshop": "Increases military strength by 3 Shields.",
    "Castrum": "Increases military strength by 3 Shields.",
    "Pantheon": "Gives 7 Victory Points at game end.",
    "Gardens": "Gives 5 Victory Points at game end.",
    "Town Hall": "Gives 6 Victory Points at game end.",
    "Palace": "Gives 8 Victory Points at game end.",
    "Senate": "Gives 6 Victory Points at game end.",
    "Haven": "Gain 1 Coin and 1 VP at game end per Brown card in your City.",
    "Lighthouse": "Gain 1 Coin and 1 VP at game end per Yellow card in your City.",
    "Chamber of Commerce": "Gain 2 Coins and 2 VP at game end per Grey card in your City.",
    "Arena": "Gain 3 Coins and 1 VP at game end for each Wonder stage constructed in your City.",
    "Ludus": "Gain 3 Coins and 1 VP at game end per Red card in your City.",
    "Academy": "Provides 1 Compass science symbol.",
    "Study": "Provides 1 Gear science symbol.",
    "University": "Provides 1 Tablet science symbol.",
    "Observatory": "Provides 1 Gear science symbol.",
    "Lodge": "Provides 1 Compass science symbol."
}

base_card_images = {
    "Lumber Yard": ["Wood.webp"],
    "Stone Pit": ["Stone.webp"],
    "Ore Vein": ["Ore.webp"],
    "Clay Pool": ["Clay.webp"],
    "Forest Cave": ["Wood.webp", "Ore.webp"],
    "Timber Yard": ["Wood.webp", "Stone.webp"],
    "Tree Farm": ["Wood.webp", "Clay.webp"],
    "Mine": ["Stone.webp", "Ore.webp"],
    "Excavation": ["Stone.webp", "Clay.webp"],
    "Clay Pit": ["Ore.webp", "Clay.webp"],
    "Glassworks": ["Glass.webp"],
    "Press": ["Papyrus.webp"],
    "Loom": ["Cloth.webp"],
    "Barracks": ["Shield.webp"],
    "Guard Tower": ["Shield.webp"],
    "Stockade": ["Shield.webp"],
    "Altar": ["3VP.webp"],
    "Baths": ["3VP.webp"],
    "Theater": ["3VP.webp"],
    "Well": ["3VP.webp"],
    "East Trading Post": ["East.png"],
    "West Trading Post": ["West.png"],
    "Trading Post": ["Post.png"],
    "Marketplace": ["Market.png"],
    "Tavern": ["Tavern.png"],
    "Apothecary": ["Compass.webp"],
    "Workshop": ["Gear.webp"],
    "Scriptorium": ["Tablet.webp"],
    "Sawmill": ["Wood.webp", "Wood.webp"],
    "Quarry": ["Stone.webp", "Stone.webp"],
    "Brickyard": ["Clay.webp", "Clay.webp"],
    "Foundry": ["Ore.webp", "Ore.webp"],
    "Walls": ["Shield.webp", "Shield.webp"],
    "Stables": ["Shield.webp", "Shield.webp"],
    "Archery Range": ["Shield.webp", "Shield.webp"],
    "Training Ground": ["Shield.webp", "Shield.webp"],
    "Aqueduct": ["5VP.webp"],
    "Temple": ["4VP.webp"],
    "Statue": ["4VP.webp"],
    "Courthouse": ["4VP.webp"],
    "Caravansery": ["Car.png"],
    "Forum": ["Forum.png"],
    "Vineyard": ["Vine.png"],
    "Bazar": ["Bazar.png"],
    "Dispensary": ["Compass.webp"],
    "Laboratory": ["Gear.webp"],
    "Library": ["Tablet.webp"],
    "School": ["Tablet.webp"],
    "Fortifications": ["Shield.webp", "Shield.webp", "Shield.webp"],
    "Circus": ["Shield.webp", "Shield.webp", "Shield.webp"],
    "Arsenal": ["Shield.webp", "Shield.webp", "Shield.webp"],
    "Siege Workshop": ["Shield.webp", "Shield.webp", "Shield.webp"],
    "Castrum": ["Shield.webp", "Shield.webp", "Shield.webp"],
    "Pantheon": ["7VP.webp"],
    "Gardens": ["5VP.webp"],
    "Town Hall": ["6VP.webp"],
    "Palace": ["8VP.webp"],
    "Senate": ["6VP.webp"],
    "Haven": ["Brown.png"],
    "Lighthouse": ["Yellow.png"],
    "Chamber of Commerce": ["Gray.png"],
    "Arena": ["Arena.png"],
    "Ludus": ["Red.png"],
    "Academy": ["Compass.webp"],
    "Study": ["Gear.webp"],
    "University": ["Tablet.webp"],
    "Observatory": ["Gear.webp"],
    "Lodge": ["Compass.webp"]
}

type_to_color_label = {
    'brown': 'Brown (Raw Material)',
    'gray': 'Grey (Manufactured Good)',
    'blue': 'Blue (Civilian Structure)',
    'yellow': 'Yellow (Commercial Structure)',
    'red': 'Red (Military Structure)',
    'green': 'Green (Scientific Structure)'
}

def format_cost_details(c):
    if c.get('free'):
        return 'Free', []
    parts = []
    images = []
    if c.get('coins'):
        qty = c['coins']
        parts.append(f"{qty} Coin" if qty == 1 else f"{qty} Coins")
        images.append(f"Coin-{qty}.webp" if qty <= 6 else "Coin-A.webp")
    for res, file in [('wood', 'Wood.webp'), ('stone', 'Stone.webp'), ('clay', 'Clay.webp'),
                      ('ore', 'Ore.webp'), ('glass', 'Glass.webp'), ('papyrus', 'Papyrus.webp'),
                      ('cloth', 'Cloth.webp')]:
        qty = c.get(res, 0)
        if qty > 0:
            parts.append(f"{qty} {res.capitalize()}")
            for _ in range(qty):
                images.append(file)
    if not parts:
        return 'Free', []
    return ', '.join(parts), images

# Build base cards list
processed_base_cards = []
for b in base_cards_raw:
    cost_text_str, cost_images_list = format_cost_details(b)
    name = b['name']
    eff_desc = effects_map.get(name, f"Card effect for {name}.")
    eff_imgs = base_card_images.get(name, [])
    
    effects_objs = []
    for img in eff_imgs:
        effects_objs.append({
            "icon": f"/cards-help-images/{img}",
            "name": img,
            "isWhiteBg": False,
            "type": "ready"
        })
        
    card_obj = {
        "name": name,
        "category": f"Age {b['age']}",
        "cardType": b['type'],
        "age": b['age'],
        "cost": {
            "free": b.get('free', False),
            "coins": b.get('coins', 0),
            "wood": b.get('wood', 0),
            "stone": b.get('stone', 0),
            "clay": b.get('clay', 0),
            "ore": b.get('ore', 0),
            "glass": b.get('glass', 0),
            "papyrus": b.get('papyrus', 0),
            "cloth": b.get('cloth', 0)
        },
        "costText": cost_text_str,
        "costImages": cost_images_list,
        "exactEffect": eff_desc,
        "colorTarget": type_to_color_label.get(b['type'], b['type'].capitalize()),
        "rulebookImage": "",
        "smallIcon": effects_objs[0]['icon'] if effects_objs else "",
        "smallIconName": effects_objs[0]['name'] if effects_objs else "",
        "status": "ready" if effects_objs else "needs_icon",
        "statusNote": "Configured",
        "effects": effects_objs
    }
    processed_base_cards.append(card_obj)

print(f"Processed {len(processed_base_cards)} base cards.")

# Now clean up expansion cards: ensure .jpeg in smallIcon or effects are updated to .png
for c in expansion_cards:
    # Set cardType for expansion cards
    if c.get('category') == 'Guild':
        c['cardType'] = 'purple'
    elif c.get('category') == 'City Card':
        c['cardType'] = 'black'
    elif c.get('category') == 'Leader':
        c['cardType'] = 'leader'
        
    # Update any .jpeg/.jpg in effects to .png
    if 'effects' in c:
        for eff in c['effects']:
            if eff.get('icon'):
                eff['icon'] = re.sub(r'\.(jpe?g)$', '.png', eff['icon'])
            if eff.get('name'):
                eff['name'] = re.sub(r'\.(jpe?g)$', '.png', eff['name'])
    if c.get('smallIcon'):
        c['smallIcon'] = re.sub(r'\.(jpe?g)$', '.png', c['smallIcon'])
    if c.get('smallIconName'):
        c['smallIconName'] = re.sub(r'\.(jpe?g)$', '.png', c['smallIconName'])

# Combine: Base cards first (Age 1, 2, 3), then Guilds, Cities, Leaders
all_cards = processed_base_cards + expansion_cards
print(f"Total unified cards: {len(all_cards)}")

with open('scratch/all_cards.json', 'w', encoding='utf-8') as f:
    json.dump(all_cards, f, indent=2)
