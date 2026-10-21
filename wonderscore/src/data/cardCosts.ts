export interface CardCost {
  free?: boolean;
  coins?: number;
  ageCoins?: boolean;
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
  // --- AGE I ---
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
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Timber Yard": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Tree Farm": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Mine": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Excavation": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Clay Pit": {
    free: false,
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
    free: false,
    ore: 1,
    images: ["/costs-help-images/Ore.webp"]
  },
  "Guard Tower": {
    free: false,
    clay: 1,
    images: ["/costs-help-images/Clay.webp"]
  },
  "Stockade": {
    free: false,
    wood: 1,
    images: ["/costs-help-images/Wood.webp"]
  },
  "Altar": {
    free: true,
    images: []
  },
  "Baths": {
    free: false,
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
    free: false,
    cloth: 1,
    images: ["/costs-help-images/Cloth.webp"]
  },
  "Scriptorium": {
    free: false,
    papyrus: 1,
    images: ["/costs-help-images/Papyrus.webp"]
  },
  "Workshop": {
    free: false,
    glass: 1,
    images: ["/costs-help-images/Glass.webp"]
  },
  // --- AGE II ---
  "Sawmill": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Quarry": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Foundry": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Brickyard": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Archery Range": {
    free: false,
    wood: 2,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp"]
  },
  "Stables": {
    free: false,
    wood: 1,
    clay: 1,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Training Ground": {
    free: false,
    wood: 1,
    ore: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Walls": {
    free: false,
    stone: 3,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp"]
  },
  "Courthouse": {
    free: false,
    clay: 2,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Cloth.webp"]
  },
  "Statue": {
    free: false,
    wood: 1,
    ore: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Temple": {
    free: false,
    wood: 1,
    clay: 1,
    glass: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp"]
  },
  "Aqueduct": {
    free: false,
    stone: 3,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp"]
  },
  "Caravansery": {
    free: false,
    wood: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp"]
  },
  "Forum": {
    free: false,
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
    free: false,
    ore: 2,
    glass: 1,
    images: ["/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp"]
  },
  "Library": {
    free: false,
    stone: 2,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Cloth.webp"]
  },
  "School": {
    free: false,
    wood: 1,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Laboratory": {
    free: false,
    clay: 2,
    papyrus: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },
  // --- AGE III ---
  "Arsenal": {
    free: false,
    wood: 2,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Circus": {
    free: false,
    clay: 3,
    ore: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Fortifications": {
    free: false,
    clay: 1,
    ore: 3,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Siege Workshop": {
    free: false,
    wood: 1,
    clay: 3,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp"]
  },
  "Castrum": {
    free: false,
    wood: 1,
    clay: 2,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Gardens": {
    free: false,
    wood: 1,
    clay: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp"]
  },
  "Senate": {
    free: false,
    wood: 2,
    stone: 1,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp"]
  },
  "Town Hall": {
    free: false,
    stone: 3,
    glass: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Glass.webp"]
  },
  "Pantheon": {
    free: false,
    clay: 2,
    ore: 1,
    glass: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Palace": {
    free: false,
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
    free: false,
    wood: 1,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Chamber of Commerce": {
    free: false,
    clay: 2,
    papyrus: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Ludus": {
    free: false,
    stone: 1,
    ore: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp"]
  },
  "Lighthouse": {
    free: false,
    stone: 1,
    glass: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Glass.webp"]
  },
  "Arena": {
    free: false,
    clay: 2,
    ore: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Academy": {
    free: false,
    stone: 3,
    glass: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Glass.webp"]
  },
  "Lodge": {
    free: false,
    clay: 2,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "University": {
    free: false,
    wood: 2,
    glass: 1,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Observatory": {
    free: false,
    ore: 2,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  "Study": {
    free: false,
    wood: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  // --- GUILDS ---
  "Workers Guild": {
    free: false,
    wood: 1,
    stone: 1,
    clay: 1,
    ore: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Craftsmens Guild": {
    free: false,
    stone: 2,
    ore: 2,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Traders Guild": {
    free: false,
    glass: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Philosophers Guild": {
    free: false,
    clay: 3,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Spies Guild": {
    free: false,
    clay: 2,
    glass: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp"]
  },
  "Magistrates Guild": {
    free: false,
    wood: 3,
    stone: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Cloth.webp"]
  },
  "Architects Guild": {
    free: false,
    clay: 1,
    ore: 3,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Shadow Guild": {
    free: false,
    wood: 1,
    stone: 2,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Shipowners Guild": {
    free: false,
    wood: 3,
    glass: 1,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Scientists Guild": {
    free: false,
    wood: 2,
    ore: 2,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Builders Guild": {
    free: false,
    stone: 3,
    clay: 2,
    glass: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp"]
  },
  "Decorators Guild": {
    free: false,
    stone: 1,
    ore: 2,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Forgers Guild": {
    free: false,
    ore: 3,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  "Gamers Guild": {
    free: false,
    wood: 1,
    stone: 1,
    clay: 1,
    ore: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Mourners Guild": {
    free: false,
    wood: 1,
    clay: 2,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  // --- CITIES (BLACK CARDS) ---
  "Residence": {
    free: false,
    clay: 1,
    images: ["/costs-help-images/Clay.webp"]
  },
  "Pigeonhole": {
    free: false,
    coins: 1,
    ore: 1,
    images: ["/costs-help-images/Coin-1.webp", "/costs-help-images/Ore.webp"]
  },
  "Militia": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Hideout": {
    free: true,
    images: []
  },
  "Opium Stash": {
    free: true,
    images: []
  },
  "Raider Camp": {
    free: true,
    images: []
  },
  "Cells": {
    free: true,
    images: []
  },
  "Smuggler's Cache": {
    free: true,
    images: []
  },
  "West Clandestine Wharf": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "East Clandestine Wharf": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Secret Warehouse": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "City Gates": {
    free: false,
    coins: 1,
    wood: 1,
    images: ["/costs-help-images/Coin-1.webp", "/costs-help-images/Wood.webp"]
  },
  "Customs": {
    free: true,
    images: []
  },
  "Dive": {
    free: true,
    images: []
  },
  "Consulate": {
    free: false,
    clay: 1,
    papyrus: 1,
    images: ["/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Band of Spies": {
    free: false,
    coins: 2,
    stone: 1,
    clay: 1,
    images: ["/costs-help-images/Coin-2.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp"]
  },
  "Mercenaries": {
    free: false,
    coins: 4,
    papyrus: 1,
    images: ["/costs-help-images/Papyrus.webp", "/costs-help-images/Coin-4.webp"]
  },
  "Lair": {
    free: false,
    wood: 1,
    glass: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Glass.webp"]
  },
  "Opium Den": {
    free: false,
    papyrus: 1,
    images: ["/costs-help-images/Papyrus.webp"]
  },
  "Raider Fort": {
    free: false,
    coins: 1,
    clay: 1,
    ore: 1,
    images: ["/costs-help-images/Coin-1.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp"]
  },
  "Guardhouse": {
    free: false,
    coins: 2,
    wood: 1,
    ore: 1,
    images: ["/costs-help-images/Coin-2.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp"]
  },
  "Black Market": {
    free: false,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Architect Firm": {
    free: false,
    coins: 1,
    papyrus: 1,
    images: ["/costs-help-images/Coin-1.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Tabularium": {
    free: false,
    coins: 2,
    wood: 1,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Coin-2.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Trade Center": {
    free: false,
    stone: 1,
    clay: 1,
    papyrus: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Gambling Den": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Sepulcher": {
    free: false,
    stone: 1,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  "Forging Agency": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Embassy": {
    free: false,
    stone: 1,
    papyrus: 1,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Papyrus.webp", "/costs-help-images/Cloth.webp"]
  },
  "Torture Chamber": {
    free: false,
    coins: 3,
    ore: 2,
    glass: 1,
    images: ["/costs-help-images/Coin-3.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Glass.webp"]
  },
  "Contingent": {
    free: false,
    coins: 5,
    cloth: 1,
    images: ["/costs-help-images/Cloth.webp", "/costs-help-images/Coin-5.webp"]
  },
  "Brotherhood": {
    free: false,
    wood: 2,
    ore: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Cloth.webp"]
  },
  "Opium Distillery": {
    free: false,
    wood: 1,
    glass: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Glass.webp"]
  },
  "Raider Garrison": {
    free: false,
    coins: 2,
    stone: 2,
    cloth: 1,
    images: ["/costs-help-images/Coin-2.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Cloth.webp"]
  },
  "Prison": {
    free: false,
    coins: 2,
    clay: 1,
    ore: 2,
    papyrus: 1,
    images: ["/costs-help-images/Coin-2.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Capitol": {
    free: false,
    coins: 2,
    stone: 2,
    clay: 2,
    glass: 1,
    papyrus: 1,
    images: ["/costs-help-images/Coin-2.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Mint": {
    free: false,
    wood: 2,
    clay: 1,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  "Chamber of Builders": {
    free: false,
    wood: 1,
    clay: 1,
    glass: 1,
    papyrus: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Cenotaph": {
    free: false,
    stone: 1,
    clay: 2,
    glass: 1,
    cloth: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Clay.webp", "/costs-help-images/Glass.webp", "/costs-help-images/Cloth.webp"]
  },
  "Secret Network": {
    free: false,
    stone: 1,
    papyrus: 1,
    images: ["/costs-help-images/Stone.webp", "/costs-help-images/Papyrus.webp"]
  },
  "Slave Market": {
    free: false,
    wood: 2,
    ore: 2,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Wood.webp", "/costs-help-images/Ore.webp", "/costs-help-images/Ore.webp"]
  },
  "Memorial": {
    free: false,
    wood: 1,
    stone: 1,
    cloth: 1,
    images: ["/costs-help-images/Wood.webp", "/costs-help-images/Stone.webp", "/costs-help-images/Cloth.webp"]
  },
  // --- LEADERS ---
  "Alexander": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Amytis": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Archimedes": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Aristotle": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Bilkis": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Caesar": {
    free: false,
    coins: 5,
    images: ["/costs-help-images/Coin-5.webp"]
  },
  "Cleopatra": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Croesus": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Darius": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Diocletian": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Enheduanna": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Euclid": {
    free: false,
    coins: 5,
    images: ["/costs-help-images/Coin-5.webp"]
  },
  "Gorgo": {
    free: false,
    coins: 5,
    images: ["/costs-help-images/Coin-5.webp"]
  },
  "Hammurabi": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Hannibal": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Hatshepsut": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Hiram": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Hypatia": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Imhotep": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Justinian": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Leonidas": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Maecenas": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Midas": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Nebuchadnezzar": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Nefertiti": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Nero": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Nitocris": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Octavia": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Pericles": {
    free: false,
    coins: 6,
    images: ["/costs-help-images/Coin-6.webp"]
  },
  "Phidias": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Phryne": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Plato": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Praxiteles": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Ptolemy": {
    free: false,
    coins: 5,
    images: ["/costs-help-images/Coin-5.webp"]
  },
  "Pythagoras": {
    free: false,
    coins: 5,
    images: ["/costs-help-images/Coin-5.webp"]
  },
  "Ramses": {
    free: false,
    coins: 5,
    images: ["/costs-help-images/Coin-5.webp"]
  },
  "Sappho": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Solomon": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Telesilla": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Theano": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Tomyris": {
    free: false,
    coins: 4,
    images: ["/costs-help-images/Coin-4.webp"]
  },
  "Varro": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Vitruvius": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Xenophon": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Zenobia": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Agrippina": {
    free: false,
    coins: 1,
    images: ["/costs-help-images/Coin-1.webp"]
  },
  "Caligula": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Arsinoe": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Berenice": {
    free: false,
    coins: 2,
    images: ["/costs-help-images/Coin-2.webp"]
  },
  "Cynisca": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Aspasia": {
    free: false,
    coins: 3,
    images: ["/costs-help-images/Coin-3.webp"]
  },
  "Cornelia": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Euryptyle": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Makeda": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  },
  "Aganice": {
    free: false,
    ageCoins: true,
    images: ["/costs-help-images/Coin-A.webp"]
  }
};
