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
  }
};
