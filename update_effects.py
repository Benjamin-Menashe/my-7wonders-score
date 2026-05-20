import os
import json

md_path = r'c:\Users\user\Documents\7Wonders\effects_mapping.md'
ts_path = r'c:\Users\user\Documents\7Wonders\wonderscore\src\data\effects.ts'

effects_data = []

with open(md_path, 'r', encoding='utf-8') as f:
    for line in f:
        line = line.strip()
        if line.startswith('|') and not line.startswith('|---') and not line.startswith('| Image'):
            parts = [p.strip() for p in line.split('|')]
            if len(parts) >= 3:
                images_str = parts[1]
                desc = parts[2]
                
                if images_str:
                    images_list = [img.strip() for img in images_str.split(',') if img.strip()]
                    if len(images_list) > 0 and desc:
                        effects_data.append({
                            'description': desc,
                            'images': images_list
                        })

img_dir = r'c:\Users\user\Documents\7Wonders\wonderscore\public\effects-help-images'
if os.path.exists(img_dir):
    existing_files = os.listdir(img_dir)
    name_map = {}
    for fname in existing_files:
        base = os.path.splitext(fname)[0]
        name_map[base] = fname

    for effect in effects_data:
        new_images = []
        for img in effect['images']:
            base = os.path.splitext(img)[0]
            if base in name_map:
                new_images.append(f'/effects-help-images/{name_map[base]}')
            else:
                new_images.append(f'/effects-help-images/{img}')
        effect['images'] = new_images

with open(ts_path, 'w', encoding='utf-8') as f:
    f.write('export interface EffectData {\n')
    f.write('  description: string;\n')
    f.write('  images: string[];\n')
    f.write('}\n\n')
    f.write('export const effectsData: EffectData[] = [\n')
    for effect in effects_data:
        desc = effect['description'].replace('\"', '\\\"')
        imgs = json.dumps(effect['images'])
        f.write(f'  {{ description: "{desc}", images: {imgs} }},\n')
    f.write('];\n')
print('Updated effects.ts')
