export interface CardCost {
  free?: boolean;
  coins?: number;
  wood?: number;
  stone?: number;
  clay?: number;
  ore?: number;
  glass?: number;
  papyrus?: number;
  cloth?: number;
  images: string[];
}

export const cardCostsData: Record<string, CardCost> = {
  // --- AGE I (28 cards) ---
  "Lumber Yard": {
    free: true,
    images: []
  },
  "Stone Pit": {
    free: true,
    images: []
  },
  "Ore Vein": {
    free: true,
    images: []
  },
  "Clay Pool": {
    free: true,
    images: []
  },
  "Forest Cave": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Timber Yard": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Tree Farm": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Mine": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Excavation": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Clay Pit": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Glassworks": {
    free: true,
    images: []
  },
  "Press": {
    free: true,
    images: []
  },
  "Loom": {
    free: true,
    images: []
  },
  "Barracks": {
    ore: 1,
    images: ["/costs-help-images/Ore.webp"]
  },
  "Guard Tower": {
    clay: 1,
    images: ["/costs-help-images/Clay.webp"]
  },
  "Stockade": {
    wood: 1,
    images: ["/costs-help-images/Wood.webp"]
  },
  "Altar": {
    free: true,
    images: []
  },
  "Baths": {
    stone: 1,
    images: ["/costs-help-images/Stone.webp"]
  },
  "Well": {
    free: true,
    images: []
  },
  "Theater": {
    free: true,
    images: []
  },
  "East Trading Post": {
    free: true,
    images: []
  },
  "West Trading Post": {
    free: true,
    images: []
  },
  "Trading Post": {
    free: true,
    images: []
  },
  "Marketplace": {
    free: true,
    images: []
  },
  "Tavern": {
    free: true,
    images: []
  },
  "Apothecary": {
    cloth: 1,
    images: ["/costs-help-images/Cloth.webp"]
  },
  "Scriptorium": {
    papyrus: 1,
    images: ["/costs-help-images/Papyrus.webp"]
  },
  "Workshop": {
    glass: 1,
    images: ["/costs-help-images/Glass.webp"]
  },

  // --- AGE II (23 cards) ---
  "Sawmill": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Quarry": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Foundry": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Brickyard": {
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Archery Range": {
    wood: 2,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp"]
  },
  "Stables": {
    wood: 1,
    stone: 0,
    clay: 1,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Training Ground": {
    wood: 1,
    ore: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Walls": {
    stone: 3,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp"]
  },
  "Courthouse": {
    clay: 2,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Cloth.webp"]
  },
  "Statue": {
    wood: 1,
    ore: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Temple": {
    wood: 1,
    clay: 1,
    glass: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp"]
  },
  "Aqueduct": {
    stone: 3,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp"]
  },
  "Caravansery": {
    wood: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp"]
  },
  "Forum": {
    clay: 2,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp"]
  },
  "Vineyard": {
    free: true,
    images: []
  },
  "Bazar": {
    free: true,
    images: []
  },
  "Dispensary": {
    ore: 2,
    glass: 1,
    images: ["/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp"]
  },
  "Library": {
    stone: 2,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Cloth.webp"]
  },
  "School": {
    wood: 1,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Laboratory": {
    clay: 2,
    papyrus: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },

  // --- AGE III (20 cards) ---
  "Arsenal": {
    wood: 2,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Circus": {
    clay: 3,
    ore: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Fortifications": {
    stone: 1,
    ore: 3,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Siege Workshop": {
    wood: 1,
    clay: 3,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp"]
  },
  "Castrum": {
    wood: 1,
    stone: 1,
    clay: 1,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Gardens": {
    wood: 1,
    clay: 2,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Senate": {
    wood: 2,
    stone: 1,
    clay: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp"]
  },
  "Town Hall": {
    stone: 2,
    ore: 1,
    glass: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp"]
  },
  "Pantheon": {
    clay: 2,
    ore: 1,
    glass: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Palace": {
    wood: 1,
    stone: 1,
    clay: 1,
    ore: 1,
    glass: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Haven": {
    wood: 1,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Chamber of Commerce": {
    clay: 2,
    papyrus: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Ludus": {
    wood: 1,
    clay: 1,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Lighthouse": {
    stone: 1,
    glass: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Glass.webp"]
  },
  "Arena": {
    stone: 2,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Academy": {
    wood: 1,
    stone: 1,
    glass: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Glass.webp"]
  },
  "Lodge": {
    clay: 2,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "University": {
    wood: 2,
    glass: 1,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Observatory": {
    ore: 2,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  "Study": {
    wood: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },

  // --- GUILDS, CITIES & LEADERS ---
  "Workers Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Wood.webp"
    ],
    "wood": 1,
    "stone": 1,
    "clay": 2,
    "ore": 1
  },
  "Craftsmens Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp"
    ],
    "stone": 2,
    "ore": 2
  },
  "Traders Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Cloth.webp",
      "/costs-help-images/Papyrus.webp",
      "/costs-help-images/Glass.webp"
    ],
    "glass": 1,
    "papyrus": 1,
    "cloth": 1
  },
  "Philosophers Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Cloth.webp",
      "/costs-help-images/Papyrus.webp"
    ],
    "clay": 3,
    "papyrus": 1,
    "cloth": 1
  },
  "Spies Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Glass.webp"
    ],
    "clay": 3,
    "glass": 1
  },
  "Magistrates Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Cloth.webp"
    ],
    "wood": 3,
    "stone": 1,
    "cloth": 1
  },
  "Architects Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Cloth.webp",
      "/costs-help-images/Papyrus.webp"
    ],
    "clay": 3,
    "papyrus": 1,
    "cloth": 1
  },
  "Shadow Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Cloth.webp"
    ],
    "wood": 1,
    "stone": 2,
    "cloth": 1
  },
  "Shipowners Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Glass.webp",
      "/costs-help-images/Papyrus.webp"
    ],
    "wood": 3,
    "glass": 1,
    "papyrus": 1
  },
  "Scientists Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Papyrus.webp"
    ],
    "wood": 2,
    "ore": 2,
    "papyrus": 1
  },
  "Builders Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Glass.webp"
    ],
    "stone": 2,
    "clay": 2,
    "glass": 1
  },
  "Decorators Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Papyrus.webp"
    ],
    "wood": 2,
    "stone": 1,
    "papyrus": 1
  },
  "Forgers Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Cloth.webp"
    ],
    "clay": 1,
    "ore": 2,
    "cloth": 1
  },
  "Gamers Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Clay.webp"
    ],
    "wood": 1,
    "stone": 1,
    "clay": 1,
    "ore": 1
  },
  "Mourners Guild": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Glass.webp"
    ],
    "wood": 2,
    "clay": 2,
    "glass": 1
  },
  "Residence": {
    "free": true,
    "images": []
  },
  "Pigeonhole": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Militia": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Hideout": {
    "free": true,
    "images": []
  },
  "Opium Stash": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Raider Camp": {
    "free": true,
    "images": []
  },
  "Cells": {
    "free": true,
    "images": []
  },
  "Smuggler's Cache": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "West Clandestine Wharf": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "East Clandestine Wharf": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Secret Warehouse": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "City Gates": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Customs": {
    "free": true,
    "images": []
  },
  "Dive": {
    "free": true,
    "images": []
  },
  "Consulate": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp"
    ]
  },
  "Band of Spies": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Mercenaries": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Wood.webp"
    ]
  },
  "Lair": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Wood.webp"
    ]
  },
  "Opium Den": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Raider Fort": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Ore.webp"
    ]
  },
  "Guardhouse": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp"
    ]
  },
  "Black Market": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Cloth.webp"
    ]
  },
  "Architect Firm": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Papyrus.webp"
    ]
  },
  "Tabularium": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Trade Center": {
    "free": false,
    "images": [
      "/costs-help-images/Cloth.webp"
    ]
  },
  "Gambling Den": {
    "free": true,
    "images": []
  },
  "Sepulcher": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Papyrus.webp"
    ]
  },
  "Forging Agency": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Embassy": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Papyrus.webp"
    ]
  },
  "Torture Chamber": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Contingent": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Cloth.webp"
    ]
  },
  "Brotherhood": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Papyrus.webp"
    ]
  },
  "Opium Distillery": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Raider Garrison": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Prison": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Clay.webp"
    ]
  },
  "Capitol": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Glass.webp",
      "/costs-help-images/Papyrus.webp"
    ]
  },
  "Mint": {
    "free": false,
    "images": [
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Glass.webp",
      "/costs-help-images/Cloth.webp"
    ]
  },
  "Chamber of Builders": {
    "free": false,
    "images": [
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Cloth.webp"
    ]
  },
  "Cenotaph": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Secret Network": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Papyrus.webp",
      "/costs-help-images/Cloth.webp"
    ]
  },
  "Slave Market": {
    "free": false,
    "images": [
      "/costs-help-images/Clay.webp",
      "/costs-help-images/Ore.webp",
      "/costs-help-images/Glass.webp"
    ]
  },
  "Memorial": {
    "free": false,
    "images": [
      "/costs-help-images/Wood.webp",
      "/costs-help-images/Stone.webp",
      "/costs-help-images/Clay.webp"
    ]
  },
  "Alexander": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Amytis": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Archimedes": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Aristotle": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Bilkis": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Caesar": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-5.webp"
    ]
  },
  "Cleopatra": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Croesus": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Darius": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Diocletian": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Enheduanna": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Euclid": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-5.webp"
    ]
  },
  "Gorgo": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Hammurabi": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Hannibal": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Hatshepsut": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Hiram": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Hypatia": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Imhotep": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Justinian": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Leonidas": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Maecenas": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Midas": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Nebuchadnezzar": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Nefertiti": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Nero": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Nitocris": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Octavia": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Pericles": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-6.webp"
    ]
  },
  "Phidias": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Phryne": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Plato": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Praxiteles": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Ptolemy": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-5.webp"
    ]
  },
  "Pythagoras": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-5.webp"
    ]
  },
  "Ramses": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-5.webp"
    ]
  },
  "Sappho": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Solomon": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Telesilla": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Theano": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Tomyris": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Varro": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Vitruvius": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-1.webp"
    ]
  },
  "Xenophon": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Zenobia": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-2.webp"
    ]
  },
  "Agrippina": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Caligula": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Arsinoe": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Berenice": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Cynisca": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Aspasia": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Cornelia": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Euryptyle": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-3.webp"
    ]
  },
  "Makeda": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  },
  "Aganice": {
    "free": false,
    "images": [
      "/costs-help-images/Coin-4.webp"
    ]
  }
};
