import re

with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Hacky way to extract the objects
ids = list(dict.fromkeys(re.findall(r'n3_listen_point_custom_\d{3}', text)))

bad_ids = []

for task_id in ids:
    idx = text.find(f'"{task_id}"')
    if idx == -1: idx = text.find(task_id)
    block = text[idx:idx+3000]
    
    hq = re.search(r'"?hint_keyword"?\s*:\s*"(.*?)"', block)
    hint = hq.group(1) if hq else ""
    
    sm = re.search(r'"?script"?\s*:\s*\[([\s\S]*?)\]\s*,', block)
    script_lines = []
    if sm:
        for m in re.finditer(r'"?text"?\s*:\s*"([^"]+)"', sm.group(1)):
            script_lines.append(m.group(1))
            
    found = False
    for line in script_lines:
        if hint in line:
            found = True
            break
            
    if not found:
        # We need to give out the precise replacement!
        print(f"FAILED: {task_id}")
        print(f"OLD_HINT: {hint}")
        print("SCRIPT_LINES:")
        for l in script_lines:
            print(f"  - {l}")
        print("-" * 40)
        bad_ids.append(task_id)

print(f"Total bad hints: {len(bad_ids)}")
