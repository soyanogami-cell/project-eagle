import re
import json

def toHira(s):
    # This is a naive conversion for katakana to hiragana
    def repl(m):
        return chr(ord(m.group(0)) - 0x60)
    return re.sub(r'[\u30a1-\u30f6]', repl, s)

def escapeRegExp(s):
    return re.sub(r'([.*+?^${}()|[\]\\])', r'\\\1', s)

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"(id:\s*'([^']+)'[\s\S]*?passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)')", content)
    
    for full_block, _id, pStr, kStr in blocks:
        # Split sentences exactly like QuizView: /([。、！？!?\n\s]+)/
        pWords = re.split(r'([。、！？!?\n\s]+)', pStr)
        kWords = re.split(r'([。、！？!?\n\s]+)', kStr)
        
        pWords = [w for w in pWords if w]
        kWords = [w for w in kWords if w]
        
        if len(pWords) != len(kWords):
            print(f"[MISMATCH LENGTH] ID: {_id}")
            continue
            
        for bWord, kWord in zip(pWords, kWords):
            if not re.search(r'[\u4e00-\u9faf\u3005]', bWord):
                continue
                
            nonKanjiParts = re.split(r'[\u4e00-\u9faf\u3005]+', bWord)
            kanjiParts = re.findall(r'[\u4e00-\u9faf\u3005]+', bWord)
            
            if kanjiParts and len(nonKanjiParts) == len(kanjiParts) + 1:
                # regex builder
                regexStr = '^' + '(.+?)'.join([escapeRegExp(toHira(p)) for p in nonKanjiParts]) + '$'
                if not re.match(regexStr, toHira(kWord)):
                    print(f"[REGEX FAIL] ID: {_id} -> '{bWord}' vs '{kWord}'")
                    print(f"             Regex: {regexStr}")
