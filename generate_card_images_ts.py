import csv

data = []
with open('card-images.csv', mode='r', encoding='utf-8') as f:
    reader = csv.reader(f)
    next(reader)
    for row in reader:
        if len(row) >= 2 and row[0].strip() and row[1].strip():
            data.append((row[0].strip(), row[1].strip()))

out = "export const cardImagesData: Record<string, string> = {\n"
for name, img in data:
    out += f'  "{name}": "{img}",\n'
out += "};\n"

with open('wonderscore/src/data/cardImages.ts', 'w', encoding='utf-8') as f:
    f.write(out)

print("Updated cardImages.ts")
