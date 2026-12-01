export interface EffectData {
  description: string;
  images: string[];
  sources?: string[];
}

export const effectsData: EffectData[] = [
  {
    "description": "At the end of the game, gain the number of indicated victory points.",
    "images": [
      "/effects-help-images/46.jpeg"
    ],
    "sources": [
      "Forgers Guild",
      "Altar",
      "Well",
      "Baths",
      "Theater",
      "Statue",
      "Aqueduct",
      "Courthouse",
      "Temple",
      "Gardens",
      "Palace",
      "Pantheon",
      "Senate",
      "Town Hall",
      "Customs",
      "City Gates",
      "Hideout",
      "Residence",
      "Tabularium",
      "Trade Center",
      "Architect Firm",
      "Lair",
      "Sepulcher",
      "Consulate",
      "Cenotaph",
      "Chamber of Builders",
      "Capitol",
      "Mint",
      "Brotherhood",
      "Embassy"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce the indicated common resource for each resource symbol in your City.",
    "images": [
      "/effects-help-images/916.jpeg"
    ],
    "sources": [
      "Clay Pool",
      "Stone Pit",
      "Lumber Yard",
      "Ore Vein",
      "Foundry",
      "Quarry",
      "Sawmill",
      "Brickyard"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce the indicated rare resource for each resource symbol in your City.",
    "images": [
      "/effects-help-images/920.jpg"
    ],
    "sources": [
      "Glassworks",
      "Press",
      "Loom"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce your choice of one of the indicated resources.",
    "images": [
      "/effects-help-images/928.jpg"
    ],
    "sources": [
      "Mine",
      "Excavation",
      "Tree Farm",
      "Forest Cave",
      "Timber Yard",
      "Clay Pit",
      "Caravansery",
      "Forum"
    ]
  },
  {
    "description": "Once this symbol enters play, you can buy common resources (Wood, Stone, Ore, and Clay) from your neighbor (on the left or right according to the arrow) for 1 Coin instead of 2.",
    "images": [
      "/effects-help-images/923.jpg"
    ],
    "sources": [
      "West Trading Post",
      "East Trading Post"
    ]
  },
  {
    "description": "Once this symbol enters play, you can buy rare resources (Glass, Cloth, and Papyrus) from your neighbors for 1 Coin instead of 2.",
    "images": [
      "/effects-help-images/25.jpeg"
    ],
    "sources": [
      "Marketplace"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, pay 1 Coin less for a resource you buy from the neighbor on your right or left (according to the arrow). Clarification: This discount stacks with the Marketplace and Trading Posts: the first resource you buy can therefore be free.",
    "images": [
      "/effects-help-images/9150.jpg"
    ],
    "sources": [
      "West Clandestine Wharf",
      "East Clandestine Wharf"
    ]
  },
  {
    "description": "Once this symbol enters play, pay 1 Coin less each time you buy the starting resource from your neighbors’ Wonder boards.",
    "images": [
      "/effects-help-images/147.jpeg"
    ],
    "sources": [
      "Smuggler's Cache"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce one extra resource (of your choice) among those you already produce with your Brown cards, Grey cards, or starting resource. Clarification: Resources produced by Yellow or Black cards or Wonder stages do not apply.",
    "images": [
      "/effects-help-images/141.jpeg"
    ],
    "sources": [
      "Secret Warehouse"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce one resource (of your choice) that you do not produce with your Brown cards, Grey cards, or starting resource. Clarification: Resources produced by Yellow or Black cards or Wonder stages do not apply.",
    "images": [
      "/effects-help-images/144.jpeg"
    ],
    "sources": [
      "Black Market"
    ]
  },
  {
    "description": "At the end of the game, gain the indicated science symbol and add it to your collection of Green cards.",
    "images": [
      "/effects-help-images/918.jpg"
    ],
    "sources": [
      "Apothecary",
      "Scriptorium",
      "Workshop",
      "Dispensary",
      "School",
      "Library",
      "Laboratory",
      "Academy",
      "Lodge",
      "Observatory",
      "Study",
      "University"
    ]
  },
  {
    "description": "At the end of the game, gain your choice of 1 science symbol and add it to your collection of Green cards.",
    "images": [
      "/effects-help-images/21.jpeg"
    ],
    "sources": [
      "Scientists Guild"
    ]
  },
  {
    "description": "At the end of the game, gain 1 science symbol that is shown on a Green card in one of your neighbors’ Cities. Clarification: You can only apply this effect once per neighbor.",
    "images": [
      "/effects-help-images/128.jpeg"
    ],
    "sources": [
      "Pigeonhole",
      "Band of Spies",
      "Torture Chamber"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take the number of Coins indicated (from the reserve) and add them to your Treasure.",
    "images": [
      "/effects-help-images/22.jpeg"
    ],
    "sources": [
      "Tavern",
      "Opium Stash",
      "Opium Den",
      "Opium Distillery"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately gain the number of Coins (from the reserve) shown in the center. Your neighbors each immediately gain the number of Coins shown to the left and right respectively.",
    "images": [
      "/effects-help-images/997.jpg"
    ],
    "sources": [
      "Dive",
      "Gambling Den"
    ]
  },
  {
    "description": "Once this symbol enters play, all players except you immediately gain the number of Coins shown (from the reserve).",
    "images": [
      "/effects-help-images/68.jpeg"
    ],
    "sources": [
      "Customs",
      "Trade Center",
      "Mint"
    ]
  },
  {
    "description": "Once this symbol enters play, all players except you lose the number of Coins shown. Coins are put back in the reserve.",
    "images": [
      "/effects-help-images/80.png"
    ],
    "sources": [
      "Forgers Guild",
      "Hideout",
      "Opium Stash",
      "Opium Den",
      "Opium Distillery",
      "Lair",
      "Brotherhood"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take the number of indicated Coins (from the reserve) for each card of this color in your and your neighbors’ Cities. Cards of this color that your neighbors constructed that same turn are counted too.",
    "images": [
      "/effects-help-images/926.jpg"
    ],
    "sources": [
      "Vineyard",
      "Bazaar"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for every 3 Coins in your neighbors’ Treasure. (Limited to a maximum of 10 victory points)",
    "images": [
      "/effects-help-images/62.png"
    ],
    "sources": [
      "Gamers Guild"
    ]
  },
  {
    "description": "Once this symbol enters play, increase your military strength by the number of indicated military symbols.",
    "images": [
      "/effects-help-images/47.jpeg"
    ],
    "sources": [
      "Stockade",
      "Guard Tower",
      "Barracks",
      "Walls",
      "Training Ground",
      "Archery Range",
      "Stables",
      "Siege Workshop",
      "Fortifications",
      "Circus",
      "Arsenal",
      "Castrum",
      "Militia",
      "Mercenaries",
      "Contingent"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take a Diplomacy token (from the reserve) and place it on your Wonder board.",
    "images": [
      "/effects-help-images/106.jpeg"
    ],
    "sources": [
      "Residence",
      "Consulate",
      "Embassy"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately gain the Military Victory token worth the shown amount. Your neighbors each immediately take a Debt worth -1.",
    "images": [
      "/effects-help-images/94.jpeg"
    ],
    "sources": [
      "Raider Camp",
      "Raider Fort",
      "Raider Garrison"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately gain 2 Coins (from the reserve) for each Military Defeat token you have. Then discard all your Military Defeat tokens.",
    "images": [
      "/effects-help-images/103.jpeg"
    ],
    "sources": [
      "Memorial"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately gain 1 Coin (from the reserve) for each Military Victory token (regardless of value) that you have in your City. Additionally, at the end of the game, gain 1 victory point for each Military Victory token (regardless of value) that you have in your City.",
    "images": [
      "/effects-help-images/159.jpeg"
    ],
    "sources": [
      "Slave Market"
    ]
  },
  {
    "description": "Once this symbol enters play, all players except you lose 1 Coin for each Military Victory token they have (regardless of value). Coins are put back in the reserve.",
    "images": [
      "/effects-help-images/85.jpeg"
    ],
    "sources": [
      "Sepulcher",
      "Cenotaph"
    ]
  },
  {
    "description": "At the end of the game, gain the number of victory points shown for each Military Victory token of this value.",
    "images": [
      "/effects-help-images/9135.jpg"
    ],
    "sources": [
      "Cells",
      "Guardhouse",
      "Prison"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for each Military Victory token in your neighbors’ Cities.",
    "images": [
      "/effects-help-images/63.png"
    ],
    "sources": [
      "Mourners Guild"
    ]
  },
  {
    "description": "At the end of the game, gain the number of indicated victory points for each card of this color in your neighbors’ Cities.",
    "images": [
      "/effects-help-images/929.jpg"
    ],
    "sources": [
      "Magistrates Guild",
      "Architects Guild",
      "Traders Guild",
      "Spies Guild",
      "Philosophers Guild",
      "Workers Guild",
      "Craftsmens Guild",
      "Shadow Guild",
      "Diplomats Guild"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for each Brown, Grey, and Purple card (including this one) in your City.",
    "images": [
      "/effects-help-images/52.jpeg"
    ],
    "sources": [
      "Shipowners Guild"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take the number of indicated Coins (from the reserve) for each card of this color in your City. Additionally, at the end of the game, gain the number of victory points indicated for each card of this color in your City.",
    "images": [
      "/effects-help-images/954.jpg"
    ],
    "sources": [
      "Chamber of Commerce",
      "Haven",
      "Lighthouse",
      "Ludus",
      "Secret Network"
    ]
  },
  {
    "description": "At the end of the turn during which this symbol enters play, take all of the Age cards in the discard. Choose one and construct it for free. Clarification: If several of these effects trigger in the same turn, resolve them in this order: 1. Solomon, 2. Halicarnassus, 3. Carthage, 4. The Great Wall (萬里長城), 5. Manneken Pis, 6. Forging Agency.",
    "images": [
      "/effects-help-images/60.jpeg"
    ],
    "sources": [
      "Forging Agency"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for each Wonder stage constructed in your and your neighbors’ Cities.",
    "images": [
      "/effects-help-images/50.jpeg"
    ],
    "sources": [
      "Builders Guild"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take 3 Coins (from the reserve) for each Wonder stage you have constructed. Additionally, at the end of the game, gain 1 victory point for each stage of your Wonder you have constructed.",
    "images": [
      "/effects-help-images/49.jpeg"
    ],
    "sources": [
      "Arena"
    ]
  },
  {
    "description": "At the end of the game, gain 7 victory points only if all stages of your Wonder are constructed.",
    "images": [
      "/effects-help-images/57.jpeg"
    ],
    "sources": [
      "Decorators Guild"
    ]
  },
  {
    "description": "Once this symbol enters play, all players except you lose 1 Coin for each Wonder stage they have constructed. Coins are put back in the reserve.",
    "images": [
      "/effects-help-images/82.jpeg"
    ],
    "sources": [
      "Chamber of Builders"
    ]
  },
  {
    "description": "Once this symbol enters play, you no longer pay resources to construct the stages of your Wonder. You must still pay any Coin costs shown.",
    "images": [
      "/effects-help-images/162.jpeg"
    ],
    "sources": [
      "Architect Firm"
    ]
  }
];

export const ageCardsEffects = effectsData;

export const leaderCardsEffects: EffectData[] = [
  {
    "description": "At the end of the game, gain the number of indicated victory points.",
    "images": [
      "/leaders-effects-images/46.jpeg"
    ],
    "sources": [
      "Nefertiti",
      "Cleopatra",
      "Sappho",
      "Zenobia",
      "Aspasia"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, you can buy any resource from the reserve by paying 1 Coin.",
    "images": [
      "/leaders-effects-images/std_buy_reserve.jpeg"
    ],
    "sources": [
      "Bilkis"
    ]
  },
  {
    "description": "Once this symbol enters play, pay 1 fewer resource (your choice) to construct cards of this color.",
    "images": [
      "/leaders-effects-images/std_discount_cards.png"
    ],
    "sources": [
      "Hammurabi",
      "Leonidas",
      "Archimedes"
    ]
  },
  {
    "description": "Once this symbol enters play, pay 1 fewer resource (your choice) to construct the stages of your Wonder.",
    "images": [
      "/leaders-effects-images/std_wonder_discount.jpeg"
    ],
    "sources": [
      "Imhotep"
    ]
  },
  {
    "description": "Once this symbol enters play, you may construct all Purple cards for free.",
    "images": [
      "/leaders-effects-images/std_purple_free.jpeg"
    ],
    "sources": [
      "Ramses"
    ]
  },
  {
    "description": "Once this symbol enters play, recruit all your next Leaders for free.",
    "images": [
      "/leaders-effects-images/std_leaders_free.jpeg"
    ],
    "sources": [
      "Maecenas"
    ]
  },
  {
    "description": "Once this symbol enters play, once per Age, you can construct a Black card for free.",
    "images": [
      "/leaders-effects-images/cit_black_card_free.jpeg"
    ],
    "sources": [
      "Caligula"
    ]
  },
  {
    "description": "At the end of the game, gain the indicated science symbol and add it to your collection of Green cards.",
    "images": [
      "/leaders-effects-images/918.jpg"
    ],
    "sources": [
      "Euclid",
      "Ptolemy",
      "Pythagoras"
    ]
  },
  {
    "description": "At the end of the game, you can replace 1 science symbol in your City or on your Leaders with the science symbol of your choice.",
    "images": [
      "/leaders-effects-images/exp_replace_science.png"
    ],
    "sources": [
      "Aganice"
    ]
  },
  {
    "description": "At the end of the game, gain 1 extra science symbol: whichever one you have the most of. In case of tie between multiple science symbols, choose one of the tied symbols.",
    "images": [
      "/leaders-effects-images/exp_extra_science_most.png"
    ],
    "sources": [
      "Enheduanna"
    ]
  },
  {
    "description": "At the end of the game, gain 3 extra victory points for each complete set of 3 different science symbols you have in your City.",
    "images": [
      "/leaders-effects-images/std_science_set_vp.jpeg"
    ],
    "sources": [
      "Aristotle"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take the number of Coins indicated (from the reserve) and add them to your Treasure.",
    "images": [
      "/leaders-effects-images/22.jpeg"
    ],
    "sources": [
      "Croesus"
    ]
  },
  {
    "description": "As soon as this symbol enters play, immediately take 4 Coins (from the reserve). All other players lose as many Coins as the current Age (1, 2, or 3).",
    "images": [
      "/leaders-effects-images/cit_take4_others_lose.jpeg"
    ],
    "sources": [
      "Arsinoe"
    ]
  },
  {
    "description": "At the end of the game, gain 1 extra victory point for each complete set of 3 Coins you have in your City.",
    "images": [
      "/leaders-effects-images/std_coins_vp.jpeg"
    ],
    "sources": [
      "Midas"
    ]
  },
  {
    "description": "At the end of the game, gain 5 victory points only if you have more Coins in your Treasure than each of your neighbors, counted separately.",
    "images": [
      "/leaders-effects-images/exp_more_coins_vp.jpeg"
    ],
    "sources": [
      "Makeda"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, when you gain Coins from the reserve, you take 1 extra Coin.",
    "images": [
      "/leaders-effects-images/exp_extra_coin_reserve.jpeg"
    ],
    "sources": [
      "Berenice"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn and per neighbor, gain 1 Coin (from the reserve) after buying a resource from them.",
    "images": [
      "/leaders-effects-images/exp_coin_after_buy.png"
    ],
    "sources": [
      "Hatshepsut"
    ]
  },
  {
    "description": "Once this symbol enters play, each time you construct a card for free through chains, immediately gain 2 Coins (from the reserve).",
    "images": [
      "/leaders-effects-images/std_chain_coins.jpeg"
    ],
    "sources": [
      "Vitruvius"
    ]
  },
  {
    "description": "Once this symbol enters play, each time you construct a Yellow card, immediately gain 2 Coins (from the reserve).",
    "images": [
      "/leaders-effects-images/std_yellow_coins.jpeg"
    ],
    "sources": [
      "Xenophon"
    ]
  },
  {
    "description": "Once this symbol enters play, each time you construct a Black card, immediately gain 2 Coins (from the reserve).",
    "images": [
      "/leaders-effects-images/cit_black_card_coins.jpeg"
    ],
    "sources": [
      "Diocletian"
    ]
  },
  {
    "description": "Once this symbol enters play, each time you construct a stage of your Wonder, immediately gain 2 Coins (from the reserve). All other players lose 1 Coin.",
    "images": [
      "/leaders-effects-images/cit_stage_coins_loss.jpeg"
    ],
    "sources": [
      "Octavia"
    ]
  },
  {
    "description": "Once this symbol enters play, increase your military strength by the number of indicated military symbols.",
    "images": [
      "/leaders-effects-images/47.jpeg"
    ],
    "sources": [
      "Hannibal",
      "Caesar"
    ]
  },
  {
    "description": "At the end of the game, gain 1 extra victory point for each Military Victory token you have in your City.",
    "images": [
      "/leaders-effects-images/std_mil_token_vp.jpeg"
    ],
    "sources": [
      "Alexander"
    ]
  },
  {
    "description": "At the end of the game, for each pair of identical Military Victory tokens you have, gain victory points equal to the value of these tokens (1, 3, or 5).",
    "images": [
      "/leaders-effects-images/exp_mil_pairs_vp.jpeg"
    ],
    "sources": [
      "Gorgo"
    ]
  },
  {
    "description": "Once this symbol enters play, each time you gain a Military Victory token, immediately gain 2 Coins (from the reserve).",
    "images": [
      "/leaders-effects-images/std_mil_victory_coins.jpeg"
    ],
    "sources": [
      "Nero"
    ]
  },
  {
    "description": "As soon as this symbol enters play, immediately gain a Military Victory token for the current Age (1, 3, or 5).",
    "images": [
      "/leaders-effects-images/exp_mil_token_age.jpeg"
    ],
    "sources": [
      "Nitocris"
    ]
  },
  {
    "description": "As soon as this symbol enters play, immediately discard all your Military Defeat tokens. All other players discard 1 of their Military Victory tokens (their choice), if they have any.",
    "images": [
      "/leaders-effects-images/exp_discard_mil.png"
    ],
    "sources": [
      "Telesilla"
    ]
  },
  {
    "description": "At the end of the game, gain 6 victory points if you have no Military Defeat tokens in your City.",
    "images": [
      "/leaders-effects-images/exp_no_defeat_vp.jpeg"
    ],
    "sources": [
      "Cynisca"
    ]
  },
  {
    "description": "Once this symbol enters play, each time you take a Military Defeat token during the Resolution of Military Conflicts, give the Defeat token to your winning neighbor.",
    "images": [
      "/leaders-effects-images/exp_defeat_to_neighbor.jpeg"
    ],
    "sources": [
      "Tomyris"
    ]
  },
  {
    "description": "Once this symbol enters play, take 1 Diplomacy token (from the reserve) and place it on your Wonder board.",
    "images": [
      "/leaders-effects-images/cit_diplomacy_token.jpeg"
    ],
    "sources": [
      "Aspasia"
    ]
  },
  {
    "description": "At the end of the turn during which this symbol enters play, take all of the Age cards in the discard. Choose one and construct it for free. Clarification: If several of these effects trigger in the same turn, resolve them in this order: 1. Solomon, 2. Halicarnassus, 3. Carthage, 4. The Great Wall (萬里長城), 5. Manneken Pis, 6. Forging Agency.",
    "images": [
      "/leaders-effects-images/60.jpeg"
    ],
    "sources": [
      "Solomon"
    ]
  },
  {
    "description": "At the end of the game, gain the number of victory points indicated for each card of this color in your City (1 VP for Brown, Green, Yellow, Blue, or Black; 2 VP for Red, Grey, or Purple).",
    "images": [
      "/leaders-effects-images/std_color_cards_vp.png"
    ],
    "sources": [
      "Darius",
      "Phidias",
      "Nebuchadnezzar",
      "Pericles",
      "Praxiteles",
      "Varro",
      "Hypatia",
      "Hiram"
    ]
  },
  {
    "description": "At the end of the game, gain 5 victory points only if you have more cards of this color in your City than each of your neighbors, counted separately.",
    "images": [
      "/leaders-effects-images/exp_more_cards_vp.png"
    ],
    "sources": [
      "Phryne",
      "Cornelia",
      "Euryptyle",
      "Theano"
    ]
  },
  {
    "description": "At the end of the game, gain the number of victory points indicated for each complete set of Age cards in these colors in your City (3 VP for each Blue-Red-Green set; 7 VP for each full set of all colors).",
    "images": [
      "/leaders-effects-images/std_sets_cards_vp.png"
    ],
    "sources": [
      "Justinian",
      "Plato"
    ]
  },
  {
    "description": "At the end of the game, gain 2 victory points for each Wonder stage constructed in your City.",
    "images": [
      "/leaders-effects-images/std_wonder_stages_vp.jpeg"
    ],
    "sources": [
      "Amytis"
    ]
  },
  {
    "description": "At the end of the game, gain 7 victory points if this Leader is the only Leader face up in your City.",
    "images": [
      "/leaders-effects-images/exp_only_leader_vp.jpeg"
    ],
    "sources": [
      "Agrippina"
    ]
  }
];

export const wonderStagesEffects: EffectData[] = [
  {
    "description": "At the end of the game, gain the number of indicated victory points.",
    "images": [
      "/wonders-effects-images/46.jpeg"
    ],
    "sources": [
      "Olympia",
      "Byzantium",
      "Carthage",
      "Ur",
      "Halikarnassos",
      "Rhodos",
      "Gizah",
      "Ephesos",
      "Babylon",
      "Petra",
      "Alexandria",
      "Abu Simbel",
      "Roma"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce your choice of one of the indicated resources.",
    "images": [
      "/wonders-effects-images/928.jpg"
    ],
    "sources": [
      "Alexandria"
    ]
  },
  {
    "description": "Once this symbol enters play, once per turn, produce one resource (of your choice) that you do not produce with your Brown cards, Grey cards, or starting resource. Clarification: Resources produced by Yellow or Black cards or Wonder stages do not apply.",
    "images": [
      "/wonders-effects-images/144.jpeg"
    ],
    "sources": [
      "Great Wall"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take the number of Coins indicated (from the reserve) and add them to your Treasure.",
    "images": [
      "/wonders-effects-images/22.jpeg"
    ],
    "sources": [
      "Carthage",
      "Rhodos",
      "Ephesos",
      "Great Wall"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately gain the number of Coins (from the reserve) shown in the center. Your neighbors each immediately gain the number of Coins shown to the left and right respectively.",
    "images": [
      "/wonders-effects-images/997.jpg"
    ],
    "sources": [
      "Great Wall"
    ]
  },
  {
    "description": "Once this symbol enters play, all players except you lose the number of Coins shown. Coins are put back in the reserve.",
    "images": [
      "/wonders-effects-images/80.png"
    ],
    "sources": [
      "Petra",
      "Great Wall"
    ]
  },
  {
    "description": "At the end of the game, gain your choice of 1 science symbol and add it to your collection of Green cards.",
    "images": [
      "/wonders-effects-images/21.jpeg"
    ],
    "sources": [
      "Carthage",
      "Babylon",
      "Great Wall"
    ]
  },
  {
    "description": "At the end of the game, gain 1 science symbol that is shown on a Green card in one of your neighbors’ Cities. Clarification: You can only apply this effect once per neighbor.",
    "images": [
      "/wonders-effects-images/128.jpeg"
    ],
    "sources": [
      "Great Wall"
    ]
  },
  {
    "description": "Once this symbol enters play, increase your military strength by the number of indicated military symbols.",
    "images": [
      "/wonders-effects-images/47.jpeg"
    ],
    "sources": [
      "Carthage",
      "Rhodos",
      "Great Wall"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take a Diplomacy token (from the reserve) and place it on your Wonder board.",
    "images": [
      "/wonders-effects-images/106.jpeg"
    ],
    "sources": [
      "Byzantium",
      "Great Wall"
    ]
  },
  {
    "description": "At the end of the turn during which this symbol enters play, take all of the Age cards in the discard. Choose one and construct it for free. Clarification: If several of these effects trigger in the same turn, resolve them in this order: 1. Solomon, 2. Halicarnassus, 3. Carthage, 4. The Great Wall (萬里長城), 5. Manneken Pis, 6. Forging Agency.",
    "images": [
      "/wonders-effects-images/60.jpeg"
    ],
    "sources": [
      "Carthage",
      "Halikarnassos",
      "Great Wall"
    ]
  },
  {
    "description": "Once this symbol enters play, you can play the card that is normally discarded at the end of each Age, following the normal rules. This card is considered a new turn and is played after all other players have played their last card.",
    "images": [
      "/wonders-effects-images/59.jpeg"
    ],
    "sources": [
      "Babylon"
    ]
  },
  {
    "description": "Once this symbol enters play, you can construct the first Age card in each Age for free.",
    "images": [
      "/wonders-effects-images/61.png"
    ],
    "sources": [
      "Olympia"
    ]
  },
  {
    "description": "Once this symbol enters play, you can construct the last Age card in each Age for free.",
    "images": [
      "/wonders-effects-images/51.png"
    ],
    "sources": [
      "Olympia"
    ]
  },
  {
    "description": "Once this symbol enters play, you can construct the first Age card in each color for free.",
    "images": [
      "/wonders-effects-images/58.jpeg"
    ],
    "sources": [
      "Olympia"
    ]
  },
  {
    "description": "You do not produce a starting resource, but you recruit all of your Leaders for free.",
    "images": [
      "/wonders-effects-images/won_leaders_free.jpeg"
    ],
    "sources": [
      "Roma"
    ]
  },
  {
    "description": "You do not produce a starting resource, but you recruit all of your Leaders for 2 Coins less than their initial cost. Your neighbors recruit all of their Leaders for 1 Coin less.",
    "images": [
      "/wonders-effects-images/won_leaders_discount.jpeg"
    ],
    "sources": [
      "Roma"
    ]
  },
  {
    "description": "As soon as this symbol enters play, immediately and randomly draw 4 Leader cards from those in the box and add them to your hand of Leaders.",
    "images": [
      "/wonders-effects-images/won_draw4_leaders.png"
    ],
    "sources": [
      "Roma"
    ]
  },
  {
    "description": "As soon as this symbol enters play, you may immediately recruit an extra Leader and pay its cost. Clarification: This Leader cannot be sold for Coins and cannot be used to construct a wonder stage.",
    "images": [
      "/wonders-effects-images/won_recruit_extra.png"
    ],
    "sources": [
      "Roma"
    ]
  },
  {
    "description": "As soon as this symbol enters play, choose one of your recruited Leaders and place it on the board's reserved space. You no longer benefit from this Leader's effect. At the end of the game, gain victory points equal to double the Leader's cost. (Note: If cost depends on the Age, gain 6 VP).",
    "images": [
      "/wonders-effects-images/won_bury_leader.jpeg"
    ],
    "sources": [
      "Abu Simbel"
    ]
  },
  {
    "description": "Once this symbol enters play, take the corresponding Participation pawn from the box, and place it on your Wonder board.",
    "images": [
      "/wonders-effects-images/9189.jpg"
    ],
    "sources": [
      "Ur"
    ]
  },
  {
    "description": "Once this symbol enters play, take any Participation pawn from the box and place it on your Wonder board.",
    "images": [
      "/wonders-effects-images/9190.jpg"
    ],
    "sources": [
      "Ur"
    ]
  }
];

export const edificesEffects: EffectData[] = [
  {
    "description": "Once this symbol enters play, once per turn, produce your choice of one of the indicated resources.",
    "images": [
      "/edifice-help-images/928.jpg"
    ],
    "sources": [
      "Factory",
      "River Port"
    ]
  },
  {
    "description": "Once this symbol enters play, immediately take the number of Coins indicated (from the reserve) and add them to your Treasure.",
    "images": [
      "/edifice-help-images/22.jpeg"
    ],
    "sources": [
      "Money Changer",
      "Auction House",
      "Gold Reserves"
    ]
  },
  {
    "description": "Once this symbol enters play, lose the indicated number of Coins. Return the Coins to the reserve.",
    "images": [
      "/edifice-help-images/204.png"
    ],
    "sources": [
      "Money Changer",
      "Auction House",
      "Gold Reserves"
    ]
  },
  {
    "description": "Once this symbol enters play, increase your military strength by the number of indicated military symbols.",
    "images": [
      "/edifice-help-images/47.jpeg"
    ],
    "sources": [
      "Curtain Wall",
      "Concentric Castle"
    ]
  },
  {
    "description": "Once this symbol enters play, take the corresponding Military Victory token (from the reserve) and place it in your City.",
    "images": [
      "/edifice-help-images/9200.jpg"
    ],
    "sources": [
      "Outpost",
      "Staging Camp"
    ]
  },
  {
    "description": "Once this symbol enters play, take this Military Victory token (from the reserve) and place it in your City. Then, discard all your Military Defeat tokens.",
    "images": [
      "/edifice-help-images/9198.jpg"
    ],
    "sources": [
      "Military School"
    ]
  },
  {
    "description": "Once this symbol enters play, lose any 2 Military Victory tokens. Return the tokens to the reserve.",
    "images": [
      "/edifice-help-images/192.png"
    ],
    "sources": [
      "Concentric Castle"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for each Blue card in your City.",
    "images": [
      "/edifice-help-images/202.png"
    ],
    "sources": [
      "Amphitheater"
    ]
  },
  {
    "description": "At the end of the game, gain 2 victory points for each complete set of Brown and Grey cards in your City.",
    "images": [
      "/edifice-help-images/205.png"
    ],
    "sources": [
      "Artisan District"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for each different color of Age cards in your City.",
    "images": [
      "/edifice-help-images/195.png"
    ],
    "sources": [
      "Archives"
    ]
  },
  {
    "description": "At the end of the game, you may apply the effect of one Purple card in your City a second time.",
    "images": [
      "/edifice-help-images/196.png"
    ],
    "sources": [
      "Agora"
    ]
  },
  {
    "description": "Once this symbol enters play, remove any card of the corresponding color from your City. Put the card in the discard.",
    "images": [
      "/edifice-help-images/9194.jpg"
    ],
    "sources": [
      "Curtain Wall",
      "Artisan District",
      "Belvedere",
      "Outpost",
      "Factory",
      "Amphitheater",
      "River Port",
      "Staging Camp",
      "Archives",
      "Agora",
      "Military School"
    ]
  },
  {
    "description": "At the end of the game, gain 1 victory point for each Wonder stage constructed in your City.",
    "images": [
      "/edifice-help-images/197.png"
    ],
    "sources": [
      "Belvedere"
    ]
  }
];

export const edificeCardsEffects = edificesEffects;

export interface LeaderEffectData extends EffectData {
  section?: string;
}

export const leadersEffectsData: LeaderEffectData[] = [
  ...leaderCardsEffects,
  ...wonderStagesEffects,
];
