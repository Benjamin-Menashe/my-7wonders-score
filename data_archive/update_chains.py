import json

chains = [
  {"steps": ["Baths", "Aqueduct"], "symbols": ["/chains-help-images/Chain-Aqueduct.webp"]},
  {"steps": ["Altar", "Temple", "Pantheon"], "symbols": ["/chains-help-images/Chain-Pantheon.webp", "/chains-help-images/Chain-Pantheon.webp"]},
  {"steps": ["Theater", "Statue", "Gardens"], "symbols": ["/chains-help-images/Chain-Statue.webp", "/chains-help-images/Chain-Gardens.webp"]},
  {"steps": ["East Trading Post", "Forum", "Haven"], "symbols": ["/chains-help-images/Chain-Forum.webp", "/chains-help-images/Chain-Haven.webp"]},
  {"steps": ["West Trading Post", "Forum", "Haven"], "symbols": ["/chains-help-images/Chain-Forum.webp", "/chains-help-images/Chain-Haven.webp"]},
  {"steps": ["Marketplace", "Caravansery", "Lighthouse"], "symbols": ["/chains-help-images/Chain-Caravansery.webp", "/chains-help-images/Chain-Lighthouse.webp"]},
  {"steps": ["Apothecary", "Stables"], "symbols": ["/chains-help-images/Chain-Stables.webp"]},
  {"steps": ["Apothecary", "Dispensary", "Lodge"], "symbols": ["/chains-help-images/Chain-Dispensary.webp", "/chains-help-images/Chain-Lodge.webp"]},
  {"steps": ["Apothecary", "Dispensary", "Arena"], "symbols": ["/chains-help-images/Chain-Dispensary.webp", "/chains-help-images/Chain-Arena.webp"]},
  {"steps": ["Workshop", "Laboratory", "Siege Workshop"], "symbols": ["/chains-help-images/Chain-Laboratory.webp", "/chains-help-images/Chain-Siege.webp"]},
  {"steps": ["Workshop", "Laboratory", "Observatory"], "symbols": ["/chains-help-images/Chain-Laboratory.webp", "/chains-help-images/Chain-Observatory.webp"]},
  {"steps": ["Workshop", "Archery Range"], "symbols": ["/chains-help-images/Chain-Range.webp"]},
  {"steps": ["Scriptorium", "Courthouse"], "symbols": ["/chains-help-images/Chain-Courthouse.webp"]},
  {"steps": ["Scriptorium", "Library", "Senate"], "symbols": ["/chains-help-images/Chain-Library.webp", "/chains-help-images/Chain-Senate.webp"]},
  {"steps": ["Scriptorium", "Library", "University"], "symbols": ["/chains-help-images/Chain-Library.webp", "/chains-help-images/Chain-University.webp"]},
  {"steps": ["School", "Academy"], "symbols": ["/chains-help-images/Chain-Academy.webp"]},
  {"steps": ["School", "Study"], "symbols": ["/chains-help-images/Chain-Study.webp"]},
  {"steps": ["Stockade", "Fortifications"], "symbols": ["/chains-help-images/Chain-Fort.webp"]},
  {"steps": ["Guard Tower", "Barracks", "Circus"], "symbols": ["/chains-help-images/Chain-Circus.webp", "/chains-help-images/Chain-Circus.webp"]},
]

out = 'export interface ChainData {\n  steps: string[];\n  symbols: string[];\n}\n\n'
out += 'export const chainsData: ChainData[] = [\n'
for c in chains:
    steps_str = json.dumps(c['steps'])
    syms_str = json.dumps(c['symbols'])
    out += f'  {{ steps: {steps_str}, symbols: {syms_str} }},\n'
out += '];\n'

with open('c:/Users/user/Documents/7Wonders/wonderscore/src/data/chains.ts', 'w', encoding='utf-8') as f:
    f.write(out)
