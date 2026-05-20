import json

cards = [
    # AGE I
    {"name": "Lumber Yard", "age": 1, "counts": [3, 4], "type": "brown"},
    {"name": "Stone Pit", "age": 1, "counts": [3, 5], "type": "brown"},
    {"name": "Clay Pool", "age": 1, "counts": [3, 5], "type": "brown"},
    {"name": "Ore Vein", "age": 1, "counts": [3, 4], "type": "brown"},
    {"name": "Tree Farm", "age": 1, "counts": [6], "type": "brown"},
    {"name": "Excavation", "age": 1, "counts": [4], "type": "brown"},
    {"name": "Clay Pit", "age": 1, "counts": [3], "type": "brown"},
    {"name": "Timber Yard", "age": 1, "counts": [3], "type": "brown"},
    {"name": "Forest Cave", "age": 1, "counts": [5], "type": "brown"},
    {"name": "Mine", "age": 1, "counts": [6], "type": "brown"},
    {"name": "Loom", "age": 1, "counts": [3, 6], "type": "gray"},
    {"name": "Glassworks", "age": 1, "counts": [3, 6], "type": "gray"},
    {"name": "Press", "age": 1, "counts": [3, 6], "type": "gray"},
    {"name": "Pawnshop", "age": 1, "counts": [4, 7], "type": "blue"},
    {"name": "Baths", "age": 1, "counts": [3, 7], "type": "blue"},
    {"name": "Altar", "age": 1, "counts": [3, 5], "type": "blue"},
    {"name": "Theater", "age": 1, "counts": [3, 6], "type": "blue"},
    {"name": "Tavern", "age": 1, "counts": [4, 5, 7], "type": "yellow"},
    {"name": "East Trading Post", "age": 1, "counts": [3, 7], "type": "yellow"},
    {"name": "West Trading Post", "age": 1, "counts": [3, 7], "type": "yellow"},
    {"name": "Marketplace", "age": 1, "counts": [3, 6], "type": "yellow"},
    {"name": "Apothecary", "age": 1, "counts": [3, 5], "type": "green"},
    {"name": "Workshop", "age": 1, "counts": [3, 7], "type": "green"},
    {"name": "Scriptorium", "age": 1, "counts": [3, 4], "type": "green"},
    {"name": "Stockade", "age": 1, "counts": [3, 7], "type": "red"},
    {"name": "Barracks", "age": 1, "counts": [3, 5], "type": "red"},
    {"name": "Guard Tower", "age": 1, "counts": [3, 4], "type": "red"},
    
    # AGE II
    {"name": "Sawmill", "age": 2, "counts": [3, 4], "type": "brown"},
    {"name": "Quarry", "age": 2, "counts": [3, 4], "type": "brown"},
    {"name": "Brickyard", "age": 2, "counts": [3, 4], "type": "brown"},
    {"name": "Foundry", "age": 2, "counts": [3, 4], "type": "brown"},
    {"name": "Loom", "age": 2, "counts": [3, 5], "type": "gray"},
    {"name": "Glassworks", "age": 2, "counts": [3, 5], "type": "gray"},
    {"name": "Press", "age": 2, "counts": [3, 5], "type": "gray"},
    {"name": "Aqueduct", "age": 2, "counts": [3, 7], "type": "blue"},
    {"name": "Temple", "age": 2, "counts": [3, 6], "type": "blue"},
    {"name": "Statue", "age": 2, "counts": [3, 7], "type": "blue"},
    {"name": "Courthouse", "age": 2, "counts": [3, 5], "type": "blue"},
    {"name": "Forum", "age": 2, "counts": [3, 6, 7], "type": "yellow"},
    {"name": "Caravansery", "age": 2, "counts": [3, 5, 6], "type": "yellow"},
    {"name": "Vineyard", "age": 2, "counts": [3, 6], "type": "yellow"},
    {"name": "Bazar", "age": 2, "counts": [4, 7], "type": "yellow"},
    {"name": "Dispensary", "age": 2, "counts": [3, 4], "type": "green"},
    {"name": "Laboratory", "age": 2, "counts": [3, 5], "type": "green"},
    {"name": "Library", "age": 2, "counts": [3, 6], "type": "green"},
    {"name": "School", "age": 2, "counts": [3, 7], "type": "green"},
    {"name": "Walls", "age": 2, "counts": [3, 7], "type": "red"},
    {"name": "Training Ground", "age": 2, "counts": [3, 6, 7], "type": "red"},
    {"name": "Stables", "age": 2, "counts": [3, 5], "type": "red"},
    {"name": "Archery Range", "age": 2, "counts": [3, 6], "type": "red"},
    
    # AGE III
    {"name": "Pantheon", "age": 3, "counts": [3, 6], "type": "blue"},
    {"name": "Gardens", "age": 3, "counts": [3, 4], "type": "blue"},
    {"name": "Town Hall", "age": 3, "counts": [3, 5, 6], "type": "blue"},
    {"name": "Palace", "age": 3, "counts": [3, 7], "type": "blue"},
    {"name": "Senate", "age": 3, "counts": [3, 5], "type": "blue"},
    {"name": "Haven", "age": 3, "counts": [3, 4], "type": "yellow"},
    {"name": "Lighthouse", "age": 3, "counts": [3, 6], "type": "yellow"},
    {"name": "Chamber of Commerce", "age": 3, "counts": [4, 6], "type": "yellow"},
    {"name": "Arena", "age": 3, "counts": [3, 5, 7], "type": "yellow"},
    {"name": "Lodge", "age": 3, "counts": [3, 6], "type": "green"},
    {"name": "Observatory", "age": 3, "counts": [3, 7], "type": "green"},
    {"name": "University", "age": 3, "counts": [3, 4], "type": "green"},
    {"name": "Academy", "age": 3, "counts": [3, 7], "type": "green"},
    {"name": "Study", "age": 3, "counts": [3, 5], "type": "green"},
    {"name": "Fortifications", "age": 3, "counts": [3, 7], "type": "red"},
    {"name": "Circus", "age": 3, "counts": [4, 5, 6], "type": "red"},
    {"name": "Arsenal", "age": 3, "counts": [3, 4, 7], "type": "red"},
    {"name": "Siege Workshop", "age": 3, "counts": [3, 5], "type": "red"},
    
    # GUILDS (Age III) - They actually use a different count formula, but for distribution visual we can say they are Purple.
    {"name": "Workers Guild", "age": 3, "counts": [3], "type": "purple"},
    {"name": "Craftsmens Guild", "age": 3, "counts": [3], "type": "purple"},
    {"name": "Magistrates Guild", "age": 3, "counts": [3], "type": "purple"},
    {"name": "Spies Guild", "age": 3, "counts": [3], "type": "purple"},
    {"name": "Philosophers Guild", "age": 3, "counts": [3], "type": "purple"},
    {"name": "Builders Guild", "age": 3, "counts": [3], "type": "purple"},
    
    # CITIES (Black cards) - 1 per player per age, for now we will just show them as general black cards with "counts" logic handled separately or statically.
    {"name": "Black City Card", "age": 1, "counts": [3,4,5,6,7,8], "type": "black"},
    {"name": "Black City Card", "age": 2, "counts": [3,4,5,6,7,8], "type": "black"},
    {"name": "Black City Card", "age": 3, "counts": [3,4,5,6,7,8], "type": "black"},
]

ts_content = "export interface CardData {\n  name: string;\n  age: number;\n  counts: number[];\n  type: string;\n}\n\n"
ts_content += "export const baseCards: CardData[] = [\n"
for c in cards:
    ts_content += f'  {{ name: "{c["name"]}", age: {c["age"]}, counts: {c["counts"]}, type: "{c["type"]}" }},\n'
ts_content += "];\n"

with open(r"c:\Users\user\Documents\7Wonders\wonderscore\src\data\cards.ts", "w", encoding="utf-8") as out:
    out.write(ts_content)
    
# Now rewrite chains.ts
# The user wants multi-step chains on a single row!
# Example: Marketplace -> Caravansery -> Lighthouse

chains = [
    {"steps": ["Baths", "Aqueduct"], "symbols": ["💧"]},
    {"steps": ["Altar", "Temple", "Pantheon"], "symbols": ["🌙", "☀️"]},
    {"steps": ["Theater", "Statue", "Gardens"], "symbols": ["🎭", "🏛️"]},
    {"steps": ["East Trading Post", "Forum"], "symbols": ["🪙"]},
    {"steps": ["West Trading Post", "Forum"], "symbols": ["🪙"]},
    {"steps": ["Marketplace", "Caravansery", "Lighthouse"], "symbols": ["⚖️", "⚓"]},
    {"steps": ["Apothecary", "Stables"], "symbols": ["⚗️"]},
    {"steps": ["Apothecary", "Dispensary", "Lodge"], "symbols": ["⚗️", "⚕️"]},
    {"steps": ["Apothecary", "Dispensary", "Arena"], "symbols": ["⚗️", "⚕️"]},
    {"steps": ["Workshop", "Laboratory", "Siege Workshop"], "symbols": ["⚙️", "🧪"]},
    {"steps": ["Workshop", "Laboratory", "Observatory"], "symbols": ["⚙️", "🧪"]},
    {"steps": ["Workshop", "Archery Range"], "symbols": ["⚙️"]},
    {"steps": ["Scriptorium", "Courthouse"], "symbols": ["📖"]},
    {"steps": ["Scriptorium", "Library", "Senate"], "symbols": ["📖", "📚"]},
    {"steps": ["Scriptorium", "Library", "University"], "symbols": ["📖", "📚"]},
    {"steps": ["School", "Academy"], "symbols": ["🎓"]},
    {"steps": ["School", "Study"], "symbols": ["🎓"]}
]

ts_chains = "export interface ChainData {\n  steps: string[];\n  symbols: string[];\n}\n\n"
ts_chains += "export const chainsData: ChainData[] = [\n"
for c in chains:
    ts_chains += f'  {{ steps: {json.dumps(c["steps"])}, symbols: {json.dumps(c["symbols"])} }},\n'
ts_chains += "];\n"

with open(r"c:\Users\user\Documents\7Wonders\wonderscore\src\data\chains.ts", "w", encoding="utf-8") as out:
    out.write(ts_chains)
