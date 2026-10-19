export interface WikiEntity {
  name: string;
  category: 'Wonder Board' | 'Leader' | 'Age Card' | 'Guild' | 'City Card';
  cost?: string;
  effect?: string;
  age?: string;
}

export const wikiEntities: WikiEntity[] = [
  {
    "name": "Alexandria",
    "category": "Wonder Board"
  },
  {
    "name": "Babylon",
    "category": "Wonder Board"
  },
  {
    "name": "Ephesos",
    "category": "Wonder Board"
  },
  {
    "name": "Gizah",
    "category": "Wonder Board"
  },
  {
    "name": "Halikarnassos",
    "category": "Wonder Board"
  },
  {
    "name": "Olympia",
    "category": "Wonder Board"
  },
  {
    "name": "Rhodos",
    "category": "Wonder Board"
  },
  {
    "name": "Byzantium",
    "category": "Wonder Board"
  },
  {
    "name": "Petra",
    "category": "Wonder Board"
  },
  {
    "name": "Great Wall",
    "category": "Wonder Board"
  },
  {
    "name": "Carthage",
    "category": "Wonder Board"
  },
  {
    "name": "Ur",
    "category": "Wonder Board"
  },
  {
    "name": "Roma",
    "category": "Wonder Board"
  },
  {
    "name": "Abu Simbel",
    "category": "Wonder Board"
  },
  {
    "name": "Manneken Pis",
    "category": "Wonder Board"
  },
  {
    "name": "Alexander",
    "category": "Leader"
  },
  {
    "name": "Amytis",
    "category": "Leader"
  },
  {
    "name": "Archimedes",
    "category": "Leader"
  },
  {
    "name": "Aristotle",
    "category": "Leader"
  },
  {
    "name": "Bilkis",
    "category": "Leader"
  },
  {
    "name": "Caesar",
    "category": "Leader"
  },
  {
    "name": "Cleopatra",
    "category": "Leader"
  },
  {
    "name": "Croesus",
    "category": "Leader"
  },
  {
    "name": "Darius",
    "category": "Leader"
  },
  {
    "name": "Democritus",
    "category": "Leader"
  },
  {
    "name": "Diocletian",
    "category": "Leader"
  },
  {
    "name": "Enheduanna",
    "category": "Leader"
  },
  {
    "name": "Euclid",
    "category": "Leader"
  },
  {
    "name": "Hammurabi",
    "category": "Leader"
  },
  {
    "name": "Hannibal",
    "category": "Leader"
  },
  {
    "name": "Hatshepsut",
    "category": "Leader"
  },
  {
    "name": "Hero",
    "category": "Leader"
  },
  {
    "name": "Hypatia",
    "category": "Leader"
  },
  {
    "name": "Imhotep",
    "category": "Leader"
  },
  {
    "name": "Justinian",
    "category": "Leader"
  },
  {
    "name": "Leonidas",
    "category": "Leader"
  },
  {
    "name": "Maecenas",
    "category": "Leader"
  },
  {
    "name": "Midas",
    "category": "Leader"
  },
  {
    "name": "Nebuchadnezzar",
    "category": "Leader"
  },
  {
    "name": "Nefertiti",
    "category": "Leader"
  },
  {
    "name": "Nero",
    "category": "Leader"
  },
  {
    "name": "Pericles",
    "category": "Leader"
  },
  {
    "name": "Phidias",
    "category": "Leader"
  },
  {
    "name": "Plato",
    "category": "Leader"
  },
  {
    "name": "Praxiteles",
    "category": "Leader"
  },
  {
    "name": "Ptolemy",
    "category": "Leader"
  },
  {
    "name": "Ramses",
    "category": "Leader"
  },
  {
    "name": "Sappho",
    "category": "Leader"
  },
  {
    "name": "Solomon",
    "category": "Leader"
  },
  {
    "name": "Strabo",
    "category": "Leader"
  },
  {
    "name": "Thales",
    "category": "Leader"
  },
  {
    "name": "Theano",
    "category": "Leader"
  },
  {
    "name": "Varro",
    "category": "Leader"
  },
  {
    "name": "Vitruvius",
    "category": "Leader"
  },
  {
    "name": "Xenophon",
    "category": "Leader"
  },
  {
    "name": "Zenobia",
    "category": "Leader"
  },
  {
    "name": "Agrippina",
    "category": "Leader"
  },
  {
    "name": "Caligula",
    "category": "Leader"
  },
  {
    "name": "Octavia",
    "category": "Leader"
  },
  {
    "name": "Telesilla",
    "category": "Leader"
  },
  {
    "name": "Aspasia",
    "category": "Leader"
  },
  {
    "name": "Arsinoe",
    "category": "Leader"
  },
  {
    "name": "Gorgo",
    "category": "Leader"
  },
  {
    "name": "Berenice",
    "category": "Leader"
  },
  {
    "name": "Phryne",
    "category": "Leader"
  },
  {
    "name": "Cornelia",
    "category": "Leader"
  },
  {
    "name": "Cynisca",
    "category": "Leader"
  },
  {
    "name": "Tomyris",
    "category": "Leader"
  },
  {
    "name": "Makeda",
    "category": "Leader"
  },
  {
    "name": "Euryptyle",
    "category": "Leader"
  },
  {
    "name": "Lumber Yard",
    "category": "Age Card"
  },
  {
    "name": "Ore Vein",
    "category": "Age Card"
  },
  {
    "name": "Stone Pit",
    "category": "Age Card"
  },
  {
    "name": "Clay Pool",
    "category": "Age Card"
  },
  {
    "name": "Timber Yard",
    "category": "Age Card"
  },
  {
    "name": "Clay Pit",
    "category": "Age Card"
  },
  {
    "name": "Excavation",
    "category": "Age Card"
  },
  {
    "name": "Forest Cave",
    "category": "Age Card"
  },
  {
    "name": "Tree Farm",
    "category": "Age Card"
  },
  {
    "name": "Mine",
    "category": "Age Card"
  },
  {
    "name": "Sawmill",
    "category": "Age Card"
  },
  {
    "name": "Foundry",
    "category": "Age Card"
  },
  {
    "name": "Quarry",
    "category": "Age Card"
  },
  {
    "name": "Brickyard",
    "category": "Age Card"
  },
  {
    "name": "Glassworks",
    "category": "Age Card"
  },
  {
    "name": "Press",
    "category": "Age Card"
  },
  {
    "name": "Loom",
    "category": "Age Card"
  },
  {
    "name": "Altar",
    "category": "Age Card"
  },
  {
    "name": "Theater",
    "category": "Age Card"
  },
  {
    "name": "Well",
    "category": "Age Card"
  },
  {
    "name": "Baths",
    "category": "Age Card"
  },
  {
    "name": "Courthouse",
    "category": "Age Card"
  },
  {
    "name": "Temple",
    "category": "Age Card"
  },
  {
    "name": "Statue",
    "category": "Age Card"
  },
  {
    "name": "Aqueduct",
    "category": "Age Card"
  },
  {
    "name": "Gardens",
    "category": "Age Card"
  },
  {
    "name": "Senate",
    "category": "Age Card"
  },
  {
    "name": "Town Hall",
    "category": "Age Card"
  },
  {
    "name": "Pantheon",
    "category": "Age Card"
  },
  {
    "name": "Palace",
    "category": "Age Card"
  },
  {
    "name": "Tavern",
    "category": "Age Card"
  },
  {
    "name": "West Trading Post",
    "category": "Age Card"
  },
  {
    "name": "East Trading Post",
    "category": "Age Card"
  },
  {
    "name": "Marketplace",
    "category": "Age Card"
  },
  {
    "name": "Caravansery",
    "category": "Age Card"
  },
  {
    "name": "Forum",
    "category": "Age Card"
  },
  {
    "name": "Vineyard",
    "category": "Age Card"
  },
  {
    "name": "Bazaar",
    "category": "Age Card"
  },
  {
    "name": "Lighthouse",
    "category": "Age Card"
  },
  {
    "name": "Haven",
    "category": "Age Card"
  },
  {
    "name": "Chamber of Commerce",
    "category": "Age Card"
  },
  {
    "name": "Ludus",
    "category": "Age Card"
  },
  {
    "name": "Arena",
    "category": "Age Card"
  },
  {
    "name": "Guard Tower",
    "category": "Age Card"
  },
  {
    "name": "Barracks",
    "category": "Age Card"
  },
  {
    "name": "Stockade",
    "category": "Age Card"
  },
  {
    "name": "Stables",
    "category": "Age Card"
  },
  {
    "name": "Archery Range",
    "category": "Age Card"
  },
  {
    "name": "Walls",
    "category": "Age Card"
  },
  {
    "name": "Training Ground",
    "category": "Age Card"
  },
  {
    "name": "Arsenal",
    "category": "Age Card"
  },
  {
    "name": "Siege Workshop",
    "category": "Age Card"
  },
  {
    "name": "Fortifications",
    "category": "Age Card"
  },
  {
    "name": "Circus",
    "category": "Age Card"
  },
  {
    "name": "Castrum",
    "category": "Age Card"
  },
  {
    "name": "Scriptorium",
    "category": "Age Card"
  },
  {
    "name": "Apothecary",
    "category": "Age Card"
  },
  {
    "name": "Workshop",
    "category": "Age Card"
  },
  {
    "name": "Dispensary",
    "category": "Age Card"
  },
  {
    "name": "Laboratory",
    "category": "Age Card"
  },
  {
    "name": "Library",
    "category": "Age Card"
  },
  {
    "name": "School",
    "category": "Age Card"
  },
  {
    "name": "University",
    "category": "Age Card"
  },
  {
    "name": "Study",
    "category": "Age Card"
  },
  {
    "name": "Lodge",
    "category": "Age Card"
  },
  {
    "name": "Academy",
    "category": "Age Card"
  },
  {
    "name": "Observatory",
    "category": "Age Card"
  },
  {
    "name": "Smuggler's Cache",
    "category": "City Card"
  },
  {
    "name": "West Clandestine Wharf",
    "category": "City Card"
  },
  {
    "name": "East Clandestine Wharf",
    "category": "City Card"
  },
  {
    "name": "Secret Warehouse",
    "category": "City Card"
  },
  {
    "name": "City Gates",
    "category": "City Card"
  },
  {
    "name": "Customs",
    "category": "City Card"
  },
  {
    "name": "Dive",
    "category": "City Card"
  },
  {
    "name": "Opium Stash",
    "category": "City Card"
  },
  {
    "name": "Hideout",
    "category": "City Card"
  },
  {
    "name": "Raider Camp",
    "category": "City Card"
  },
  {
    "name": "Cells",
    "category": "City Card"
  },
  {
    "name": "Militia",
    "category": "City Card"
  },
  {
    "name": "Residence",
    "category": "City Card"
  },
  {
    "name": "Pigeonhole",
    "category": "City Card"
  },
  {
    "name": "Black Market",
    "category": "City Card"
  },
  {
    "name": "Architect Firm",
    "category": "City Card"
  },
  {
    "name": "Tabularium",
    "category": "City Card"
  },
  {
    "name": "Trade Center",
    "category": "City Card"
  },
  {
    "name": "Gambling Den",
    "category": "City Card"
  },
  {
    "name": "Opium Den",
    "category": "City Card"
  },
  {
    "name": "Lair",
    "category": "City Card"
  },
  {
    "name": "Sepulcher",
    "category": "City Card"
  },
  {
    "name": "Raider Fort",
    "category": "City Card"
  },
  {
    "name": "Guardhouse",
    "category": "City Card"
  },
  {
    "name": "Mercenaries",
    "category": "City Card"
  },
  {
    "name": "Consulate",
    "category": "City Card"
  },
  {
    "name": "Band of Spies",
    "category": "City Card"
  },
  {
    "name": "Forging Agency",
    "category": "City Card"
  },
  {
    "name": "Capitol",
    "category": "City Card"
  },
  {
    "name": "Mint",
    "category": "City Card"
  },
  {
    "name": "Opium Distillery",
    "category": "City Card"
  },
  {
    "name": "Brotherhood",
    "category": "City Card"
  },
  {
    "name": "Chamber of Builders",
    "category": "City Card"
  },
  {
    "name": "Cenotaph",
    "category": "City Card"
  },
  {
    "name": "Secret Network",
    "category": "City Card"
  },
  {
    "name": "Slave Market",
    "category": "City Card"
  },
  {
    "name": "Raider Garrison",
    "category": "City Card"
  },
  {
    "name": "Prison",
    "category": "City Card"
  },
  {
    "name": "Contingent",
    "category": "City Card"
  },
  {
    "name": "Embassy",
    "category": "City Card"
  },
  {
    "name": "Memorial",
    "category": "City Card"
  },
  {
    "name": "Torture Chamber",
    "category": "City Card"
  },
  {
    "name": "Workers Guild",
    "category": "Guild"
  },
  {
    "name": "Craftsmens Guild",
    "category": "Guild"
  },
  {
    "name": "Traders Guild",
    "category": "Guild"
  },
  {
    "name": "Philosophers Guild",
    "category": "Guild"
  },
  {
    "name": "Spies Guild",
    "category": "Guild"
  },
  {
    "name": "Strategists Guild",
    "category": "Guild"
  },
  {
    "name": "Shipowners Guild",
    "category": "Guild"
  },
  {
    "name": "Scientists Guild",
    "category": "Guild"
  },
  {
    "name": "Magistrates Guild",
    "category": "Guild"
  },
  {
    "name": "Builders Guild",
    "category": "Guild"
  },
  {
    "name": "Architects Guild",
    "category": "Guild"
  },
  {
    "name": "Mourners Guild",
    "category": "Guild"
  },
  {
    "name": "Gamers Guild",
    "category": "Guild"
  },
  {
    "name": "Courtesans Guild",
    "category": "Guild"
  },
  {
    "name": "Diplomats Guild",
    "category": "Guild"
  }
];
