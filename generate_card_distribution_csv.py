import re
import csv

# Read cards.ts file content
with open('wonderscore/src/data/cards.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Regular expression to extract card details
# { name: "Lumber Yard", age: 1, counts: [3, 4], type: "brown" }
pattern = re.compile(r'\{\s*name:\s*"([^"]+)",\s*age:\s*(\d+),\s*counts:\s*\[([^\]]+)\],\s*type:\s*"([^"]+)"\s*\}')
matches = pattern.findall(content)

cards = []
seen = set()

for name, age, counts_str, card_type in matches:
    age = int(age)
    counts = [int(x.strip()) for x in counts_str.split(',')]
    
    # Avoid duplicates of exact same card name in the same age
    key = (age, name)
    if key in seen:
        continue
    seen.add(key)
    
    # Let's see which player counts this card is active in by default
    # If the user has counts list:
    # We can prepopulate the columns based on counts!
    # For example, in 7 Wonders, counts [3, 4] means it's available at 3+ and 4+ players?
    # Actually, in the cards.ts, does counts array contain the exact player thresholds where a copy is added?
    # Yes, e.g. counts: [3, 4] means 1 copy at 3+ players, 1 copy at 4+ players.
    # So we can output empty or prefilled columns to make it easy for the user!
    # Let's map counts to prefilled counts columns:
    # 3_players, 4_players, 5_players, 6_players, 7_players
    p3 = counts.count(3)
    p4 = counts.count(4)
    p5 = counts.count(5)
    p6 = counts.count(6)
    p7 = counts.count(7)
    
    cards.append({
        "Age": age,
        "Card Name": name,
        "Color": card_type,
        "3 Players": p3,
        "4 Players": p4,
        "5 Players": p5,
        "6 Players": p6,
        "7 Players": p7
    })

# Sort cards by Age, then Name
cards.sort(key=lambda x: (x["Age"], x["Card Name"]))

# Write to CSV
with open('card_distribution.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(["Age", "Card Name", "Color", "3 Players", "4 Players", "5 Players", "6 Players", "7 Players"])
    for c in cards:
        writer.writerow([
            c["Age"],
            c["Card Name"],
            c["Color"],
            c["3 Players"],
            c["4 Players"],
            c["5 Players"],
            c["6 Players"],
            c["7 Players"]
        ])

print("Successfully generated card_distribution.csv!")
