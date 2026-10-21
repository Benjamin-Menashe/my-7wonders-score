import re

with open(r'c:\Users\user\Documents\7Wonders\wonderscore\src\data\effects.ts', 'r', encoding='utf-8') as f:
    content = f.read()

targets = [
    'Architects Guild', 'Shadow Guild', 'Archimedes',
    'Darius', 'Hammurabi', 'Hypatia', 'Justinian',
    'Nebuchadnezzar', 'Pericles', 'Phidias', 'Phryne',
    'Plato', 'Praxiteles', 'Theano', 'Varro',
    'Arsinoe', 'Cornelia', 'Euryptyle',
    'Hiram', 'Leonidas'
]

for t in targets:
    pattern = r'\{[^{}]*"' + re.escape(t) + r'"[^{}]*\}'
    matches = re.findall(pattern, content)
    if matches:
        for block in matches:
            imgs = re.findall(r'"images":\s*(\[[^\]]+\])', block)
            print(f"{t}: images = {imgs}")
    else:
        print(f"{t}: NOT FOUND in effects.ts")
