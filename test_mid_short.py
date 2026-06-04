import re
import glob

files = glob.glob('./frontend/src/data/questions_n3_reading_{mid,short}.js')

bad_count = 0
for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"id:\s*'([a-zA-Z0-9_]+)'[\s\S]*?(?:passage|sentence):\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)'", content)
    
    for qid, pstr, kstr in blocks:
        kanji_in_kstr = set(re.findall(r'[\u4e00-\u9faf\u3005]+', kstr))
        if kanji_in_kstr:
            bad_count += 1
            print(f"[{qid}] [HAS KANJI IN PRONUNCIATION]: {list(kanji_in_kstr)[:5]}")

print(f"Total bad in mid/short: {bad_count}")
