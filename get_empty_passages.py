import re
import json

files = [
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

unique_passages = set()

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"(id:\s*'[^']+'[\s\S]*?passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']*)')", content)
    for _id, pstr, kstr in blocks:
        if kstr == '':
            unique_passages.add(pstr)

for i, p in enumerate(list(unique_passages)):
    print(f"=== PAS {i} ===")
    print(p)
