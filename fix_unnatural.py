import re

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

# Map kanji digit sequences back to arabic digits
k_to_a = str.maketrans('〇一二三四五六七八九', '0123456789')

replacements = []

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    blocks = re.findall(r"(id:\s*'[^']+'[\s\S]*?passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)')", content)
    
    for full_block, passage, pronunciation in blocks:
        # Find unnatural sequences
        kanji_nums = re.findall(r"[〇一二三四五六七八九]{2,}|[〇一二三四五六七八九]+[〇一二三四五六七八九：:〜〜歳円年月日分時回%％]", passage)
        # Filter out natural ones like "一年" -> keep them if we want? Actually, "1年" is also fine.
        # The user said "一〇分" is unnatural.
        if kanji_nums:
            print(f"---\nFound in {filepath}:")
            print("Kanji nums:", kanji_nums)
            print("Passage snippet:", passage[:50].replace('\n', ' '))
