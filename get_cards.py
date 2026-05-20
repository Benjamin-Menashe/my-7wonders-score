import re

with open('wonderscore/src/data/cards.ts', 'r', encoding='utf-8') as f:
    text = f.read()
    names = re.findall(r'name:\s*\"([^\"]+)\"', text)
    print(sorted(list(set(names))))
