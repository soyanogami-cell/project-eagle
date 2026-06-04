import re
import json

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

results = []

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    blocks = re.findall(r"id:\s*'([^']+)'[\s\S]*?(passage:[^\n]+)\n\s*(pronunciation:[^\n]+)", content)
    for qid, p, pr in blocks:
        if re.search(r'[0-9a-zA-Z]', p):
            has_all = True
            for match in re.finditer(r'[0-9]+', p):
                if match.group() not in pr:
                    has_all = False
            if not has_all or re.search(r'[a-zA-Z]', p):
                results.append((qid, filepath, p, pr))

print(f"Found {len(results)} items needing spaces.")
for qid, f, p, pr in results:
    print(f"[{qid}] {f}")
    # print(f"  {p}")
    # print(f"  {pr}")
