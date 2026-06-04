import os
import json

levels = ['a1', 'a2', 'b1']
for level in levels:
    js_file = f'frontend/src/data/typer/{level}_vocab.js'
    json_file = f'{level}_vocab_part2.json'
    
    if not os.path.exists(js_file) or not os.path.exists(json_file):
        print(f"Missing files for {level}")
        continue
        
    with open(json_file, 'r', encoding='utf-8') as f:
        new_data = json.load(f)
        
    with open(js_file, 'r', encoding='utf-8') as f:
        js_content = f.read()
        
    # Format the new_data as a string of JS objects
    new_objects = []
    for item in new_data:
        eng_escaped = item['english'].replace('"', '\\"')
        jap_escaped = item['japanese'].replace("'", "\\'")
        romaji = item.get('romaji', '')
        obj_str = "  {\n"
        obj_str += f"    id: '{item['id']}',\n"
        obj_str += f"    japanese: '{jap_escaped}',\n"
        obj_str += f"    english: \"{eng_escaped}\",\n"
        obj_str += f"    romaji: '{romaji}'\n"
        obj_str += "  }"
        new_objects.append(obj_str)
        
    new_data_str = ",\n" + ",\n".join(new_objects) + "\n];\n"
    
    parts = js_content.rsplit('];', 1)
    if len(parts) == 2:
        # Check if the array already has a trailing comma
        if parts[0].strip().endswith(','):
            new_content = parts[0].rstrip() + "\n" + ",\n".join(new_objects) + "\n];\n"
        else:
            new_content = parts[0].rstrip() + new_data_str
        with open(js_file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Successfully merged {len(new_data)} words into {level}_vocab.js!")
        
        # Rename the json file so we don't merge it twice
        os.rename(json_file, json_file + '.merged')
    else:
        print(f"Failed to find end of array in {level}")
