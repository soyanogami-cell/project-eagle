import re
import glob

files = glob.glob('./frontend/src/data/questions_n3_reading_*.js')

def pad(s):
    s = re.sub(r'([。、！？!?\n])', r' \1 ', s)
    s = re.sub(r'\s+', ' ', s)
    return s.strip()

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find passage blocks
    blocks = re.findall(r"id:\s*'([a-zA-Z0-9_]+)'[\s\S]*?(?:passage|sentence):\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)'", content)
    
    for qid, pstr, kstr in blocks:
        # Check if kstr has pure kana/alphanumeric/punctuation
        # If it has any kanji, it's BROKEN!
        # \u4e00-\u9faf is CJK Unified Ideographs
        kanji_in_kstr = set(re.findall(r'[\u4e00-\u9faf\u3005]+', kstr))
        
        if kanji_in_kstr:
            print(f"[{qid}] [HAS KANJI IN PRONUNCIATION]: {list(kanji_in_kstr)[:5]}")
        else:
            # Let's check length mismatch
            pWords = pad(pstr).split(' ')
            kWords = pad(kstr).split(' ')
            if len(pWords) != len(kWords):
                print(f"[{qid}] [MISMATCH LENGTH]: {len(pWords)} vs {len(kWords)}")
