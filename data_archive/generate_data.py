import os

lines = []
with open(r"c:\Users\user\Documents\7Wonders\pdf_dump_all.txt", "r", encoding="utf-8") as f:
    lines = [l.strip() for l in f.readlines()]

start_idx = 0
for i, line in enumerate(lines):
    if line == "LODGE":
        start_idx = i
        break

# If we found LODGE, let's look for the matching counts.
# We noticed the counts start 44 lines before LODGE.
# Wait, let's just generate the standard 7 Wonders card list. It's much easier and less fragile.
cards = [
    # AGE I
    {"name": "Lumber Yard", "age": 1, "counts": [3, 4]},
    {"name": "Stone Pit", "age": 1, "counts": [3, 5]},
    {"name": "Clay Pool", "age": 1, "counts": [3, 5]},
    {"name": "Ore Vein", "age": 1, "counts": [3, 4]},
    {"name": "Tree Farm", "age": 1, "counts": [6]},
    {"name": "Excavation", "age": 1, "counts": [4]},
    {"name": "Clay Pit", "age": 1, "counts": [3]},
    {"name": "Timber Yard", "age": 1, "counts": [3]},
    {"name": "Forest Cave", "age": 1, "counts": [5]},
    {"name": "Mine", "age": 1, "counts": [6]},
    {"name": "Loom", "age": 1, "counts": [3, 6]},
    {"name": "Glassworks", "age": 1, "counts": [3, 6]},
    {"name": "Press", "age": 1, "counts": [3, 6]},
    {"name": "Pawnshop", "age": 1, "counts": [4, 7]},
    {"name": "Baths", "age": 1, "counts": [3, 7]},
    {"name": "Altar", "age": 1, "counts": [3, 5]},
    {"name": "Theater", "age": 1, "counts": [3, 6]},
    {"name": "Tavern", "age": 1, "counts": [4, 5, 7]},
    {"name": "East Trading Post", "age": 1, "counts": [3, 7]},
    {"name": "West Trading Post", "age": 1, "counts": [3, 7]},
    {"name": "Marketplace", "age": 1, "counts": [3, 6]},
    {"name": "Apothecary", "age": 1, "counts": [3, 5]},
    {"name": "Workshop", "age": 1, "counts": [3, 7]},
    {"name": "Scriptorium", "age": 1, "counts": [3, 4]},
    {"name": "Stockade", "age": 1, "counts": [3, 7]},
    {"name": "Barracks", "age": 1, "counts": [3, 5]},
    {"name": "Guard Tower", "age": 1, "counts": [3, 4]},
    
    # AGE II
    {"name": "Sawmill", "age": 2, "counts": [3, 4]},
    {"name": "Quarry", "age": 2, "counts": [3, 4]},
    {"name": "Brickyard", "age": 2, "counts": [3, 4]},
    {"name": "Foundry", "age": 2, "counts": [3, 4]},
    {"name": "Loom", "age": 2, "counts": [3, 5]},
    {"name": "Glassworks", "age": 2, "counts": [3, 5]},
    {"name": "Press", "age": 2, "counts": [3, 5]},
    {"name": "Aqueduct", "age": 2, "counts": [3, 7]},
    {"name": "Temple", "age": 2, "counts": [3, 6]},
    {"name": "Statue", "age": 2, "counts": [3, 7]},
    {"name": "Courthouse", "age": 2, "counts": [3, 5]},
    {"name": "Forum", "age": 2, "counts": [3, 6, 7]},
    {"name": "Caravansery", "age": 2, "counts": [3, 5, 6]},
    {"name": "Vineyard", "age": 2, "counts": [3, 6]},
    {"name": "Bazar", "age": 2, "counts": [4, 7]},
    {"name": "Dispensary", "age": 2, "counts": [3, 4]},
    {"name": "Laboratory", "age": 2, "counts": [3, 5]},
    {"name": "Library", "age": 2, "counts": [3, 6]},
    {"name": "School", "age": 2, "counts": [3, 7]},
    {"name": "Walls", "age": 2, "counts": [3, 7]},
    {"name": "Training Ground", "age": 2, "counts": [3, 6, 7]},
    {"name": "Stables", "age": 2, "counts": [3, 5]},
    {"name": "Archery Range", "age": 2, "counts": [3, 6]},
    
    # AGE III
    {"name": "Pantheon", "age": 3, "counts": [3, 6]},
    {"name": "Gardens", "age": 3, "counts": [3, 4]},
    {"name": "Town Hall", "age": 3, "counts": [3, 5, 6]},
    {"name": "Palace", "age": 3, "counts": [3, 7]},
    {"name": "Senate", "age": 3, "counts": [3, 5]},
    {"name": "Haven", "age": 3, "counts": [3, 4]},
    {"name": "Lighthouse", "age": 3, "counts": [3, 6]},
    {"name": "Chamber of Commerce", "age": 3, "counts": [4, 6]},
    {"name": "Arena", "age": 3, "counts": [3, 5, 7]},
    {"name": "Lodge", "age": 3, "counts": [3, 6]},
    {"name": "Observatory", "age": 3, "counts": [3, 7]},
    {"name": "University", "age": 3, "counts": [3, 4]},
    {"name": "Academy", "age": 3, "counts": [3, 7]},
    {"name": "Study", "age": 3, "counts": [3, 5]},
    {"name": "Fortifications", "age": 3, "counts": [3, 7]},
    {"name": "Circus", "age": 3, "counts": [4, 5, 6]},
    {"name": "Arsenal", "age": 3, "counts": [3, 4, 7]},
    {"name": "Siege Workshop", "age": 3, "counts": [3, 5]},
]

ts_content = "export interface CardData {\n  name: string;\n  age: number;\n  counts: number[];\n}\n\n"
ts_content += "export const baseCards: CardData[] = [\n"
for c in cards:
    ts_content += f'  {{ name: "{c["name"]}", age: {c["age"]}, counts: {c["counts"]} }},\n'
ts_content += "];\n"

with open(r"c:\Users\user\Documents\7Wonders\wonderscore\src\data\cards.ts", "w") as out:
    out.write(ts_content)
    
# Now write chains.ts
chains = [
    {"base": "Baths", "symbol": "💧", "upgrade": "Aqueduct"},
    {"base": "Altar", "symbol": "🌙", "upgrade": "Temple"},
    {"base": "Theater", "symbol": "🎭", "upgrade": "Statue"},
    {"base": "East Trading Post", "symbol": "🪙", "upgrade": "Forum"},
    {"base": "West Trading Post", "symbol": "🪙", "upgrade": "Forum"},
    {"base": "Apothecary", "symbol": "⚗️", "upgrade": "Stables"},
    {"base": "Apothecary", "symbol": "⚗️", "upgrade": "Dispensary"},
    {"base": "Workshop", "symbol": "⚙️", "upgrade": "Laboratory"},
    {"base": "Workshop", "symbol": "⚙️", "upgrade": "Archery Range"},
    {"base": "Scriptorium", "symbol": "📖", "upgrade": "Courthouse"},
    {"base": "Scriptorium", "symbol": "📖", "upgrade": "Library"},
    {"base": "Temple", "symbol": "☀️", "upgrade": "Pantheon"},
    {"base": "Statue", "symbol": "🏛️", "upgrade": "Gardens"},
    {"base": "Laboratory", "symbol": "🧪", "upgrade": "Siege Workshop"},
    {"base": "Laboratory", "symbol": "🧪", "upgrade": "Observatory"},
    {"base": "Library", "symbol": "📚", "upgrade": "Senate"},
    {"base": "Library", "symbol": "📚", "upgrade": "University"},
    {"base": "Dispensary", "symbol": "⚕️", "upgrade": "Lodge"},
    {"base": "Dispensary", "symbol": "⚕️", "upgrade": "Arena"},
    {"base": "School", "symbol": "🎓", "upgrade": "Academy"},
    {"base": "School", "symbol": "🎓", "upgrade": "Study"}
]

ts_chains = "export interface ChainData {\n  base: string;\n  symbol: string;\n  upgrade: string;\n}\n\n"
ts_chains += "export const chainsData: ChainData[] = [\n"
for c in chains:
    ts_chains += f'  {{ base: "{c["base"]}", symbol: "{c["symbol"]}", upgrade: "{c["upgrade"]}" }},\n'
ts_chains += "];\n"

with open(r"c:\Users\user\Documents\7Wonders\wonderscore\src\data\chains.ts", "w", encoding="utf-8") as out:
    out.write(ts_chains)
