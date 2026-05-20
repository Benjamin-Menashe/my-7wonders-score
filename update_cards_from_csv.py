import csv
import json

cards = []

with open('card_distribution.csv', mode='r', encoding='utf-8') as f:
    reader = csv.reader(f)
    header = next(reader)
    
    # Col 0: Age
    # Col 1: Card Name
    # Col 2: Color
    # Col 3-8: player count counts columns
    for row in reader:
        if not row or len(row) < 3:
            continue
            
        age_str = row[0].strip()
        name = row[1].strip()
        color = row[2].strip().lower()
        
        if not age_str or not name:
            continue
            
        age = int(age_str)
        
        # Build counts array
        counts = []
        for col_idx, player_count in [(3, 3), (4, 4), (5, 5), (6, 6), (7, 7), (8, 8)]:
            if col_idx < len(row) and row[col_idx].strip():
                try:
                    val = int(row[col_idx].strip())
                    # Add that player count threshold val times
                    counts.extend([player_count] * val)
                except ValueError:
                    pass
        
        cards.append({
            "name": name,
            "age": age,
            "counts": counts,
            "type": color
        })

# Generate cards.ts content preserving exact order
out = 'export interface CardData {\n  name: string;\n  age: number;\n  counts: number[];\n  type: string;\n}\n\n'
out += 'export const baseCards: CardData[] = [\n'

for c in cards:
    counts_str = json.dumps(c['counts'])
    out += f'  {{ name: "{c["name"]}", age: {c["age"]}, counts: {counts_str}, type: "{c["type"]}" }},\n'
out += '];\n'

with open('wonderscore/src/data/cards.ts', 'w', encoding='utf-8') as f:
    f.write(out)

print(f"Successfully compiled {len(cards)} cards from card_distribution.csv into cards.ts")
