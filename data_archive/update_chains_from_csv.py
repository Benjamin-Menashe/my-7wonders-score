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
    "School": "/chains-help-images/Chain-School.webp",  # Placeholder if needed, but not a destination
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
        
        # Clean and get items
        items = [name_map.get(x.strip().lower(), x.strip()) for x in row if x.strip()]
        
        if not items:
            continue

        # Handle trading post splitting
        if any("trading post" in x.lower() for x in items):
            idx = next(i for i, x in enumerate(items) if "trading post" in x.lower())
            
            # Left Trading Post
            items_left = items.copy()
            items_left[idx] = "East Trading Post"
            
            # Right Trading Post
            items_right = items.copy()
            items_right[idx] = "West Trading Post"
            
            for it in [items_left, items_right]:
                symbols = [image_map.get(it[i+1], "") for i in range(len(it) - 1)]
                chains.append({"steps": it, "symbols": symbols})
        else:
            symbols = [image_map.get(items[i+1], "") for i in range(len(items) - 1)]
            chains.append({"steps": items, "symbols": symbols})

# Generate the chains.ts contents
out = 'export interface ChainData {\n  steps: string[];\n  symbols: string[];\n}\n\n'
out += 'export const chainsData: ChainData[] = [\n'
for c in chains:
    steps_str = json.dumps(c['steps'])
    syms_str = json.dumps(c['symbols'])
    out += f'  {{ steps: {steps_str}, symbols: {syms_str} }},\n'
out += '];\n'

with open('wonderscore/src/data/chains.ts', 'w', encoding='utf-8') as f:
    f.write(out)

print("Successfully generated chains.ts from chains_table.csv")
