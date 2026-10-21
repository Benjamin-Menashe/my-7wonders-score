import json

# User provided dataset
user_dataset = {
  "verifiedCount": 15,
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
    "Mourners Guild"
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
    }
  },
  "effectOverrides": {
    "Workers Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/29.png",
          "name": "29.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["29.png"],
      "status": "ready"
    },
    "Craftsmens Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/31.png",
          "name": "31.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["31.png"],
      "status": "ready"
    },
    "Traders Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/35.png",
          "name": "35.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["35.png"],
      "status": "ready"
    },
    "Philosophers Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/33.png",
          "name": "33.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["33.png"],
      "status": "ready"
    },
    "Spies Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/30.png",
          "name": "30.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["30.png"],
      "status": "ready"
    },
    "Magistrates Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/34.png",
          "name": "34.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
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
      "effects": [
        {
          "icon": "/cards-help-images/effect_shipowners_guild.png",
          "name": "effect_shipowners_guild.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["effect_shipowners_guild.png"],
      "status": "ready"
    },
    "Builders Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/effect_builders_guild.png",
          "name": "effect_builders_guild.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["effect_builders_guild.png"],
      "status": "ready"
    },
    "Decorators Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/effect_decorators_guild.png",
          "name": "effect_decorators_guild.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["effect_decorators_guild.png"],
      "status": "ready"
    },
    "Mourners Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/effect_mourners_guild.png",
          "name": "effect_mourners_guild.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["effect_mourners_guild.png"],
      "status": "ready"
    },
    "Gamers Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/effect_gamers_guild.png",
          "name": "effect_gamers_guild.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["effect_gamers_guild.png"],
      "status": "ready"
    },
    "Forgers Guild": {
      "type": "custom_symbols",
      "effects": [
        {
          "icon": "/cards-help-images/2.png",
          "name": "2.png",
          "isWhiteBg": False,
          "type": "custom_symbol"
        },
        {
          "icon": "/cards-help-images/5VP.webp",
          "name": "5VP.webp",
          "isWhiteBg": False,
          "type": "custom_symbol"
        }
      ],
      "images": ["2.png", "5VP.webp"],
      "status": "ready"
    }
  }
}

# Update all_cards.json
with open('scratch/all_cards.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

for card in cards:
    name = card['name']
    # Cost overrides
    if name in user_dataset['costOverrides']:
        ov = user_dataset['costOverrides'][name]
        card['cost'] = ov['cost']
        card['costText'] = ov['costText']
        card['costImages'] = ov['costImages']
        card['hasCustomCost'] = True
    # Effect overrides
    if name in user_dataset['effectOverrides']:
        eff_ov = user_dataset['effectOverrides'][name]
        card['effects'] = eff_ov['effects']
        card['status'] = eff_ov['status']
        if eff_ov['effects']:
            card['smallIcon'] = eff_ov['effects'][0]['icon']
            card['smallIconName'] = eff_ov['effects'][0]['name']
        else:
            card['smallIcon'] = ""
            card['smallIconName'] = ""

with open('scratch/all_cards.json', 'w', encoding='utf-8') as f:
    json.dump(cards, f, indent=2)

print("Updated scratch/all_cards.json with verified Guild cards")
