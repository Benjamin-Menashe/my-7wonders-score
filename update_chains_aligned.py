import csv
import json

# Card mapping to proper capitalization and split behavior
name_map = {
    "well": "Well",
    "statue": "Statue",
    "baths": "Baths",
    "aqueduct": "Aqueduct",
    "altar": "Altar",
    "pantheon": "Pantheon",
    "theater": "Theater",
    "gardens": "Gardens",
    "marketplace": "Marketplace",
    "caravansery": "Caravansery",
    "lighthouse": "Lighthouse",
    "forum": "Forum",
    "haven": "Haven",
    "apothecary": "Apothecary",
    "stables": "Stables",
    "dispensary": "Dispensary",
    "arena": "Arena",
    "lodge": "Lodge",
    "workshop": "Workshop",
    "archery range": "Archery Range",
    "laboratory": "Laboratory",
    "siege workshop": "Siege Workshop",
    "observatory": "Observatory",
    "scriptorium": "Scriptorium",
    "courthouse": "Courthouse",
    "library": "Library",
    "senate": "Senate",
    "university": "University",
    "school": "School",
    "academy": "Academy",
    "study": "Study",
    "walls": "Walls",
    "fortifications": "Fortifications",
    "training ground": "Training Ground",
    "trading post": "Trading Post",
    "circus": "Circus"
}

# Image mapping based on building name
image_map = {
    "Statue": "/chains-help-images/Chain-Statue.webp",
    "Aqueduct": "/chains-help-images/Chain-Aqueduct.webp",
    "Pantheon": "/chains-help-images/Chain-Pantheon.webp",
    "Gardens": "/chains-help-images/Chain-Gardens.webp",
    "Caravansery": "/chains-help-images/Chain-Caravansery.webp",
    "Lighthouse": "/chains-help-images/Chain-Lighthouse.webp",
    "Forum": "/chains-help-images/Chain-Forum.webp",
    "Haven": "/chains-help-images/Chain-Haven.webp",
    "Stables": "/chains-help-images/Chain-Stables.webp",
    "Dispensary": "/chains-help-images/Chain-Dispensary.webp",
    "Arena": "/chains-help-images/Chain-Arena.webp",
    "Lodge": "/chains-help-images/Chain-Lodge.webp",
    "Archery Range": "/chains-help-images/Chain-Range.webp",
    "Laboratory": "/chains-help-images/Chain-Laboratory.webp",
    "Siege Workshop": "/chains-help-images/Chain-Siege.webp",
    "Observatory": "/chains-help-images/Chain-Observatory.webp",
    "Courthouse": "/chains-help-images/Chain-Courthouse.webp",
    "Library": "/chains-help-images/Chain-Library.webp",
    "Senate": "/chains-help-images/Chain-Senate.webp",
    "University": "/chains-help-images/Chain-University.webp",
    "Academy": "/chains-help-images/Chain-Academy.webp",
    "Study": "/chains-help-images/Chain-Study.webp",
    "Fortifications": "/chains-help-images/Chain-Fort.webp",
    "Circus": "/chains-help-images/Chain-Circus.webp"
}

chains = []

with open('chains_table.csv', mode='r', encoding='utf-8') as f:
    reader = csv.reader(f)
    header = next(reader)
    for row in reader:
        if not row or len(row) < 3:
            continue
        
        # Parse fields
        c1 = row[0].strip().lower()
        c2 = row[1].strip().lower()
        c3 = row[2].strip().lower()
        
        age1 = name_map.get(c1, "") if c1 else ""
        age2 = name_map.get(c2, "") if c2 else ""
        age3 = name_map.get(c3, "") if c3 else ""
        
        # Base templates
        def build_chain(a1, a2, a3):
            sym12 = image_map.get(a2, "") if (a1 and a2) else ""
            sym23 = image_map.get(a3, "") if (a2 and a3) else ""
            sym13 = image_map.get(a3, "") if (a1 and a3 and not a2) else ""
            return {
                "age1": a1,
                "age2": a2,
                "age3": a3,
                "symbol12": sym12,
                "symbol23": sym23,
                "symbol13": sym13
            }
            
        chains.append(build_chain(age1, age2, age3))

# Write aligned chains.ts
out = 'export interface ChainData {\n'
out += '  age1: string;\n'
out += '  age2: string;\n'
out += '  age3: string;\n'
out += '  symbol12: string;\n'
out += '  symbol23: string;\n'
out += '  symbol13: string;\n'
out += '}\n\n'
out += 'export const chainsData: ChainData[] = [\n'

for c in chains:
    out += f'  {{\n'
    out += f'    age1: "{c["age1"]}",\n'
    out += f'    age2: "{c["age2"]}",\n'
    out += f'    age3: "{c["age3"]}",\n'
    out += f'    symbol12: "{c["symbol12"]}",\n'
    out += f'    symbol23: "{c["symbol23"]}",\n'
    out += f'    symbol13: "{c["symbol13"]}"\n'
    out += f'  }},\n'
out += '];\n'

with open('wonderscore/src/data/chains.ts', 'w', encoding='utf-8') as f:
    f.write(out)

print("Successfully generated strictly aligned chains.ts!")
