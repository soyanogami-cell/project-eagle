import re

files = [
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

passages_found = {}

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"(id:\s*'[^']+'[\s\S]*?passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']*)')", content)
    for _id, pstr, kstr in blocks:
        if pstr not in passages_found:
            passages_found[pstr] = []
        if kstr != '':
            passages_found[pstr].append(kstr)

for i, (p, kstrs) in enumerate(passages_found.items()):
    if len(kstrs) == 0:
        print(f"Passage {i} has NO pronunciations at all!")
    else:
        print(f"Passage {i} has at least 1 pronunciation.")
