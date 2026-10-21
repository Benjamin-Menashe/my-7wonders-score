import re
import json

with open('wonderscore/src/data/cardCosts.ts', 'r', encoding='utf-8') as f:
    text = f.read()
cost_keys = re.findall(r'"([^"]+)":\s*\{', text)
print('cardCosts keys:', len(cost_keys))

with open('wonderscore/src/data/cardImages.ts', 'r', encoding='utf-8') as f:
    text2 = f.read()
img_keys = re.findall(r'"([^"]+)":\s*', text2)
print('cardImages keys:', len(img_keys))

with open('wonderscore/src/data/cards.ts', 'r', encoding='utf-8') as f:
    text3 = f.read()
cards_keys = re.findall(r'name:\s*"([^"]+)"', text3)
print('cards.ts names:', len(cards_keys))
