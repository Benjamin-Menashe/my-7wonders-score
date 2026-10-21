import urllib.request
import re

res = urllib.request.urlopen('http://localhost:3000/help')
html = res.read().decode('utf-8')
scripts = re.findall(r'src="([^"]+)"', html)
print(f'Total scripts in HTML: {len(scripts)}')

found_gw = False
found_cost = False
found_cards = False

for s in scripts:
    url = 'http://localhost:3000' + s
    try:
        data = urllib.request.urlopen(url).read().decode('utf-8', errors='ignore')
        if 'Great Wall' in data:
            print(f'  Found Great Wall in chunk: {s}')
            found_gw = True
        if 'justify-start gap-2.5' in data:
            print(f'  Found justify-start gap-2.5 in chunk: {s}')
            found_cost = True
        if '/15 cards' in data:
            print(f'  Found /15 cards in chunk: {s}')
            found_cards = True
    except Exception as e:
        print(f'  Error fetching {s}: {e}')

print(f"Results: Great Wall={found_gw}, Left-aligned costs={found_cost}, Fraction cards={found_cards}")
