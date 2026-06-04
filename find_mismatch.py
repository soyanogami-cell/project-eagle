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

    blocks = re.findall(r"id:\s*'([^']+)'[\s\S]*?(answers?:\s*\[[^\]]+\])[\s\S]*?(answer_pronunciations?:\s*\[[^\]]+\])", content)
    for qid, ans, ans_pron in blocks:
        if re.search(r'\d+', ans) and not re.search(r'\d+', ans_pron):
            results.append((qid, filepath, ans, ans_pron))
            
    blocks_w = re.findall(r"id:\s*'([^']+)'[\s\S]*?(wrong_answers?:\s*\[[^\]]+\])[\s\S]*?(wrong_answer_pronunciations?:\s*\[[^\]]+\])", content)
    for qid, ans, ans_pron in blocks_w:
        if re.search(r'\d+', ans) and not re.search(r'\d+', ans_pron):
            results.append((qid, filepath, "wrong", ans, ans_pron))

print(f"Found {len(results)} items needing manual numeral sync.")
for r in results:
    print(r)
