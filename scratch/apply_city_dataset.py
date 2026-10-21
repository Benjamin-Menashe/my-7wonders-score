import json
import re
import os

# The user's dataset
cardOverridesData = {
  "verifiedCount": 57,
  "verifiedCardNames": [
    "Traders Guild",
    "Craftsmens Guild",
    "Workers Guild",
    "Philosophers Guild",
    "Magistrates Guild",
    "Spies Guild",
    "Architects Guild",
    "Shadow Guild",
    "Shipowners Guild",
    "Scientists Guild",
    "Builders Guild",
    "Decorators Guild",
    "Forgers Guild",
    "Gamers Guild",
    "Mourners Guild",
    "Smuggler's Cache",
    "Dive",
    "Customs",
    "Raider Camp",
    "Secret Warehouse",
    "Militia",
    "East Clandestine Wharf",
    "West Clandestine Wharf",
    "City Gates",
    "Hideout",
    "Opium Stash",
    "Cells",
    "Pigeonhole",
    "Residence",
    "Forging Agency",
    "Guardhouse",
    "Black Market",
    "Opium Den",
    "Mercenaries",
    "Tabularium",
    "Trade Center",
    "Architect Firm",
    "Lair",
    "Raider Fort",
    "Sepulcher",
    "Gambling Den",
    "Band of Spies",
    "Consulate",
    "Cenotaph",
    "Chamber of Builders",
    "Secret Network",
    "Memorial",
    "Raider Garrison",
    "Prison",
    "Capitol",
    "Mint",
    "Slave Market",
    "Brotherhood",
    "Contingent",
    "Embassy",
    "Torture Chamber",
    "Opium Distillery"
  ],
  "costOverrides": {
    "Craftsmens Guild": {
      "cost": {
        "free": False,
        "ageCoins": False,
        "wood": 0,
        "stone": 2,
        "clay": 0,
        "ore": 2,
        "glass": 0,
        "papyrus": 0,
        "cloth": 0,
        "coins": 0,
        "defeatToken": 0
      },
      "costText": "2 Stone, 2 Ore",
      "costImages": [
        "Stone.webp",
        "Stone.webp",
        "Ore.webp",
        "Ore.webp"
      ]
    },
    "Magistrates Guild": {
      "cost": {
        "free": False,
        "ageCoins": False,
        "wood": 3,
        "stone": 1,
        "clay": 0,
        "ore": 0,
        "glass": 0,
        "papyrus": 0,
        "cloth": 1,
        "coins": 0,
        "defeatToken": 0
      },
      "costText": "3 Wood, 1 Stone, 1 Cloth",
      "costImages": [
        "Wood.webp",
        "Wood.webp",
        "Wood.webp",
        "Stone.webp",
        "Cloth.webp"
      ]
    },
    "Mourners Guild": {
      "cost": {
        "free": False,
        "ageCoins": False,
        "wood": 1,
        "stone": 0,
        "clay": 2,
        "ore": 0,
        "glass": 1,
        "papyrus": 0,
        "cloth": 1,
        "coins": 0,
        "defeatToken": 0
      },
      "costText": "1 Wood, 2 Clay, 1 Glass, 1 Cloth",
      "costImages": [
        "Wood.webp",
        "Clay.webp",
        "Clay.webp",
        "Glass.webp",
        "Cloth.webp"
      ]
    },
    "Mercenaries": {
      "cost": {
        "free": False,
        "ageCoins": False,
        "wood": 0,
        "stone": 0,
        "clay": 0,
        "ore": 0,
        "glass": 0,
        "papyrus": 1,
        "cloth": 0,
        "coins": 4,
        "defeatToken": 0
      },
      "costText": "1 Papyrus, 4 Coins",
      "costImages": [
        "Papyrus.webp",
        "Coin-4.webp"
      ]
    },
    "Contingent": {
      "cost": {
        "free": False,
        "ageCoins": False,
        "wood": 0,
        "stone": 0,
        "clay": 0,
        "ore": 0,
        "glass": 0,
        "papyrus": 0,
        "cloth": 1,
        "coins": 5,
        "defeatToken": 0
      },
      "costText": "1 Cloth, 5 Coins",
      "costImages": [
        "Cloth.webp",
        "Coin-5.webp"
      ]
    }
  },
  "effectOverrides": {
    "Workers Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/29.png", "name": "29.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["29.png"],
      "status": "ready"
    },
    "Craftsmens Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/31.png", "name": "31.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["31.png"],
      "status": "ready"
    },
    "Traders Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/35.png", "name": "35.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["35.png"],
      "status": "ready"
    },
    "Philosophers Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/33.png", "name": "33.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["33.png"],
      "status": "ready"
    },
    "Spies Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/30.png", "name": "30.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["30.png"],
      "status": "ready"
    },
    "Magistrates Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/34.png", "name": "34.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["34.png"],
      "status": "ready"
    },
    "Architects Guild": {
      "type": "no_image",
      "effects": [],
      "images": [],
      "status": "needs_icon"
    },
    "Shadow Guild": {
      "type": "no_image",
      "effects": [],
      "images": [],
      "status": "needs_icon"
    },
    "Shipowners Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_shipowners_guild.png", "name": "effect_shipowners_guild.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_shipowners_guild.png"],
      "status": "ready"
    },
    "Builders Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_builders_guild.png", "name": "effect_builders_guild.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_builders_guild.png"],
      "status": "ready"
    },
    "Decorators Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_decorators_guild.png", "name": "effect_decorators_guild.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_decorators_guild.png"],
      "status": "ready"
    },
    "Mourners Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_mourners_guild.png", "name": "effect_mourners_guild.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_mourners_guild.png"],
      "status": "ready"
    },
    "Gamers Guild": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_gamers_guild.png", "name": "effect_gamers_guild.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_gamers_guild.png"],
      "status": "ready"
    },
    "Forgers Guild": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/2.png", "name": "2.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/5VP.webp", "name": "5VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["2.png", "5VP.webp"],
      "status": "ready"
    },
    "Smuggler's Cache": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_smugglers_cache.png", "name": "effect_smugglers_cache.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_smugglers_cache.png"],
      "status": "ready"
    },
    "Dive": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/97.png", "name": "97.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["97.png"],
      "status": "ready"
    },
    "Customs": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/68.png", "name": "68.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/4VP.webp", "name": "4VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["68.png", "4VP.webp"],
      "status": "ready"
    },
    "Raider Camp": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/91.png", "name": "91.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["91.png"],
      "status": "ready"
    },
    "Secret Warehouse": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_secret_warehouse.png", "name": "effect_secret_warehouse.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_secret_warehouse.png"],
      "status": "ready"
    },
    "Militia": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Shield.webp", "Shield.webp"],
      "status": "ready"
    },
    "West Clandestine Wharf": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/150.png", "name": "150.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["150.png"],
      "status": "ready"
    },
    "East Clandestine Wharf": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/153.png", "name": "153.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["153.png"],
      "status": "ready"
    },
    "Hideout": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/3.png", "name": "3.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/2VP.webp", "name": "2VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["3.png", "2VP.webp"],
      "status": "ready"
    },
    "Opium Stash": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Coin-3.webp", "name": "Coin-3.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/3.png", "name": "3.png", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Coin-3.webp", "3.png"],
      "status": "ready"
    },
    "Cells": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/135.png", "name": "135.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["135.png"],
      "status": "ready"
    },
    "Pigeonhole": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_torture_chamber.png", "name": "effect_torture_chamber.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_torture_chamber.png"],
      "status": "ready"
    },
    "Residence": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Dove.png", "name": "Dove.png", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/1VP.webp", "name": "1VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Dove.png", "1VP.webp"],
      "status": "ready"
    },
    "Forging Agency": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_solomon.png", "name": "effect_solomon.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_solomon.png"],
      "status": "ready"
    },
    "Guardhouse": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/138.png", "name": "138.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["138.png"],
      "status": "ready"
    },
    "Black Market": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_black_market.png", "name": "effect_black_market.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_black_market.png"],
      "status": "ready"
    },
    "Opium Den": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Coin-4.webp", "name": "Coin-4.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/2.png", "name": "2.png", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Coin-4.webp", "2.png"],
      "status": "ready"
    },
    "Mercenaries": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Shield.webp", "Shield.webp", "Shield.webp"],
      "status": "ready"
    },
    "Trade Center": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/71.png", "name": "71.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/6VP.webp", "name": "6VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["71.png", "6VP.webp"],
      "status": "ready"
    },
    "Architect Firm": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/effect_architect_firm.png", "name": "effect_architect_firm.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/2VP.webp", "name": "2VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["effect_architect_firm.png", "2VP.webp"],
      "status": "ready"
    },
    "Lair": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/4.png", "name": "4.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/3VP.webp", "name": "3VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["4.png", "3VP.webp"],
      "status": "ready"
    },
    "Raider Fort": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/94.png", "name": "94.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["94.png"],
      "status": "ready"
    },
    "Sepulcher": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/effect_sepulcher.png", "name": "effect_sepulcher.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/4VP.webp", "name": "4VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["effect_sepulcher.png", "4VP.webp"],
      "status": "ready"
    },
    "Gambling Den": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/100.png", "name": "100.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["100.png"],
      "status": "ready"
    },
    "Band of Spies": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_torture_chamber.png", "name": "effect_torture_chamber.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_torture_chamber.png"],
      "status": "ready"
    },
    "Consulate": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Dove.png", "name": "Dove.png", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/2VP.webp", "name": "2VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Dove.png", "2VP.webp"],
      "status": "ready"
    },
    "Cenotaph": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/effect_cenotaph.png", "name": "effect_cenotaph.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/5VP.webp", "name": "5VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["effect_cenotaph.png", "5VP.webp"],
      "status": "ready"
    },
    "Chamber of Builders": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/effect_chamber_of_builders.png", "name": "effect_chamber_of_builders.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/4VP.webp", "name": "4VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["effect_chamber_of_builders.png", "4VP.webp"],
      "status": "ready"
    },
    "Secret Network": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/156.png", "name": "156.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["156.png"],
      "status": "ready"
    },
    "Memorial": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_memorial.png", "name": "effect_memorial.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_memorial.png"],
      "status": "ready"
    },
    "Raider Garrison": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/88.png", "name": "88.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["88.png"],
      "status": "ready"
    },
    "Prison": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/132.png", "name": "132.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["132.png"],
      "status": "ready"
    },
    "Mint": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/67.png", "name": "67.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/8VP.webp", "name": "8VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["67.png", "8VP.webp"],
      "status": "ready"
    },
    "Slave Market": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_slave_market.png", "name": "effect_slave_market.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_slave_market.png"],
      "status": "ready"
    },
    "Brotherhood": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/2.png", "name": "2.png", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/4VP.webp", "name": "4VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["2.png", "4VP.webp"],
      "status": "ready"
    },
    "Contingent": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/Shield.webp", "name": "Shield.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Shield.webp", "Shield.webp", "Shield.webp", "Shield.webp", "Shield.webp"],
      "status": "ready"
    },
    "Opium Distillery": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Coin-5.webp", "name": "Coin-5.webp", "isWhiteBg": False, "type": "custom_symbol"},
        {"icon": "/cards-help-images/5.png", "name": "5.png", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Coin-5.webp", "5.png"],
      "status": "ready"
    },
    "Embassy": {
      "type": "custom_symbols",
      "effects": [
        {"icon": "/cards-help-images/Dove.png", "name": "Dove.png", "isWhiteBg": False, "type": "ready"},
        {"icon": "/cards-help-images/3VP.webp", "name": "3VP.webp", "isWhiteBg": False, "type": "custom_symbol"}
      ],
      "images": ["Dove.png", "3VP.webp"],
      "status": "ready"
    },
    "Torture Chamber": {
      "type": "custom_symbols",
      "effects": [{"icon": "/cards-help-images/effect_torture_chamber.png", "name": "effect_torture_chamber.png", "isWhiteBg": False, "type": "custom_symbol"}],
      "images": ["effect_torture_chamber.png"],
      "status": "ready"
    }
  }
}

# 1. Update scratch/all_cards.json
all_cards_path = 'scratch/all_cards.json'
with open(all_cards_path, 'r', encoding='utf-8') as f:
    cards = json.load(f)

for card in cards:
    name = card['name']
    if name in cardOverridesData['costOverrides']:
        ov = cardOverridesData['costOverrides'][name]
        card['cost'] = ov['cost']
        card['costText'] = ov['costText']
        card['costImages'] = ov['costImages']
        card['hasCustomCost'] = True
    if name in cardOverridesData['effectOverrides']:
        ov = cardOverridesData['effectOverrides'][name]
        card['effects'] = ov['effects']
        card['status'] = ov['status']
        card['statusNote'] = 'User verified'
        card['hasCustomEffect'] = True
        if ov['effects']:
            card['smallIcon'] = ov['effects'][0]['icon']
            card['smallIconName'] = ov['effects'][0]['name']
        else:
            card['smallIcon'] = ''
            card['smallIconName'] = ''

with open(all_cards_path, 'w', encoding='utf-8') as f:
    json.dump(cards, f, indent=2, ensure_ascii=False)
print("Updated scratch/all_cards.json successfully")

# 2. Update user_verified_names.json and user_effect_overrides.json
with open('scratch/user_verified_names.json', 'w', encoding='utf-8') as f:
    json.dump(cardOverridesData['verifiedCardNames'], f, indent=2, ensure_ascii=False)

with open('scratch/user_effect_overrides.json', 'w', encoding='utf-8') as f:
    json.dump(cardOverridesData['effectOverrides'], f, indent=2, ensure_ascii=False)

# 3. Format CARDS as JSON string for embedding
cards_json = json.dumps(cards, indent=2, ensure_ascii=False)
verified_json = json.dumps(cardOverridesData['verifiedCardNames'], indent=2, ensure_ascii=False)
costs_json = json.dumps(cardOverridesData['costOverrides'], indent=2, ensure_ascii=False)
effects_json = json.dumps(cardOverridesData['effectOverrides'], indent=2, ensure_ascii=False)

helper_files = [
    'cards_reference_helper.html',
    'wonderscore/cards_reference_helper.html',
    'wonderscore/public/cards_reference_helper.html',
    'wonderscore/public/cards_helper.html'
]

for file_path in helper_files:
    if not os.path.exists(file_path):
        print(f"Skipping non-existent: {file_path}")
        continue
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace const CARDS = [...];
    # We find const CARDS = [ ... ] up to const AVAILABLE_SYMBOLS
    pattern_cards = r'(const CARDS = )\[[\s\S]*?\];(\s+const AVAILABLE_SYMBOLS)'
    new_cards_block = f"const CARDS = {cards_json};\n\\2"
    content = re.sub(pattern_cards, new_cards_block, content)

    # Replace DEFAULT_VERIFIED
    pattern_ver = r'(const DEFAULT_VERIFIED = )\[[\s\S]*?\];'
    new_ver_block = f"const DEFAULT_VERIFIED = {verified_json};"
    content = re.sub(pattern_ver, new_ver_block, content)

    # Preload default cost and effect overrides
    # Find let costOverrides = ...
    old_init = r"let costOverrides = JSON\.parse\(localStorage\.getItem\(STORAGE_KEY_COSTS\) \|\| '\{\}'\);\s+let effectOverrides = JSON\.parse\(localStorage\.getItem\(STORAGE_KEY_EFFECTS\) \|\| '\{\}'\);"
    new_init = f"""const DEFAULT_COST_OVERRIDES = {costs_json};
    const DEFAULT_EFFECT_OVERRIDES = {effects_json};
    let costOverrides = Object.assign({{}}, DEFAULT_COST_OVERRIDES, JSON.parse(localStorage.getItem(STORAGE_KEY_COSTS) || '{{}}'));
    let effectOverrides = Object.assign({{}}, DEFAULT_EFFECT_OVERRIDES, JSON.parse(localStorage.getItem(STORAGE_KEY_EFFECTS) || '{{}}'));"""
    
    if re.search(old_init, content):
        content = re.sub(old_init, new_init, content)
    elif "const DEFAULT_COST_OVERRIDES =" in content:
        # already replaced before, update it
        pattern_ov = r'const DEFAULT_COST_OVERRIDES = [\s\S]*?const DEFAULT_EFFECT_OVERRIDES = [\s\S]*?let effectOverrides = Object\.assign\([\s\S]*?\);'
        content = re.sub(pattern_ov, new_init, content)

    # Add 5 coins button to quick presets if missing
    if 'setCostCoins(5)' not in content:
        content = content.replace(
            '<button class="btn btn-xs btn-outline" onclick="setCostCoins(4)">🪙 4 Coins</button>',
            '<button class="btn btn-xs btn-outline" onclick="setCostCoins(4)">🪙 4 Coins</button>\n            <button class="btn btn-xs btn-outline" onclick="setCostCoins(5)">🪙 5 Coins</button>'
        )

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Updated {file_path} successfully")
