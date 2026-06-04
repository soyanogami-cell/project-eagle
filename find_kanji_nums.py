import re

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

        passages = re.findall(r"passage:\s*'([^']+)'", content)
        for p in passages:
            matches = re.finditer(r"[〇一二三四五六七八九]{2,}|[〇一二三四五六七八九]+[〇一二三四五六七八九：:〜〜歳円年月日分時回]", p)
            for m in matches:
                results.append((m.group(0), p[max(0, m.start()-5):m.end()+5]))

for r in set(results):
    print(r)
