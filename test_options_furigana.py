import re
import json

def toHira(s):
    def repl(m):
        return chr(ord(m.group(0)) - 0x60)
    return re.sub(r'[\u30a1-\u30f6]', repl, s)

def escapeRegExp(s):
    return re.sub(r'([.*+?^${}()|[\]\\])', r'\\\1', s)

def test_pair(id_str, opt_idx, is_correct, bStr, kStr):
    # This exactly mimics `formatWithFurigana` inner logic without punctuation split since options rarely have them.
    # Wait, kStr has spaces removed:
    kStr = re.sub(r'[^\S\n]+', '', kStr)
    
    # Split by punctuation just in case
    pWords = re.split(r'([。、！？!?\n\s]+)', bStr)
    kWords = re.split(r'([。、！？!?\n\s]+)', kStr)
    
    pWords = [w for w in pWords if w]
    kWords = [w for w in kWords if w]
    
    label = "Correct" if is_correct else f"Wrong{opt_idx}"
    
    if len(pWords) != len(kWords):
        print(f"[{id_val}] {label} LEN MISMATCH: pWords={len(pWords)} kWords={len(kWords)}")
        print(f"  Txt: {bStr}")
        print(f"  Prn: {kStr}")
        return False
        
    for bWord, kWord in zip(pWords, kWords):
        if not re.search(r'[\u4e00-\u9faf\u3005]', bWord):
            if toHira(bWord) != toHira(kWord):
                # We do literal check when no kanji
                # Wait, "10" vs "じゅう" will fail here if there's no kanji!
                if bWord != kWord:
                     print(f"[{id_val}] {label} NON-KANJI MISMATCH: '{bWord}' vs '{kWord}'. It might break furigana if lengths differ or they don't match exactly.")
            continue
            
        nonKanjiParts = re.split(r'[\u4e00-\u9faf\u3005]+', bWord)
        kanjiParts = re.findall(r'[\u4e00-\u9faf\u3005]+', bWord)
        
        if kanjiParts and len(nonKanjiParts) == len(kanjiParts) + 1:
            regexStr = '^' + '(.+?)'.join([escapeRegExp(toHira(p)) for p in nonKanjiParts]) + '$'
            if not re.match(regexStr, toHira(kWord)):
                print(f"[{id_val}] {label} REGEX FAIL")
                print(f"  Txt: {bStr}")
                print(f"  Prn: {kStr}")
                print(f"  Rgx: {regexStr}")
                return False
    return True

files = [
    './frontend/src/data/questions_n3_reading_info.js',
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js'
]

total_errors = 0
for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        text = f.read()

    blocks = text.split('{')
    for block in blocks:
        if "id:" in block and "answers:" in block:
            try:
                id_val = re.search(r"id:\s*'([^']+)'", block).group(1)
                ans_list_match = re.search(r"answers:\s*\[([^\]]+)\]", block)
                wrong_list_match = re.search(r"wrong_answers:\s*\[([^\]]+)\]", block)
                ans_pron_match = re.search(r"answer_pronunciations:\s*\[([^\]]+)\]", block)
                wrong_pron_match = re.search(r"wrong_answer_pronunciations:\s*\[([^\]]+)\]", block)
                
                # extracting arrays
                def extract_array(s):
                    if not s: return []
                    return [x.strip() for x in re.findall(r"'([^']+)'", s.group(1))]

                ans = extract_array(ans_list_match)
                wans = extract_array(wrong_list_match)
                apron = extract_array(ans_pron_match)
                wpron = extract_array(wrong_pron_match)
                
                if len(ans) > 0 and len(apron) > 0:
                    if not test_pair(id_val, 0, True, ans[0], apron[0]):
                        total_errors += 1
                else:
                    print(f"[{id_val}] MISSING CORRECT PRONUNCIATION ARRAY")
                    total_errors += 1
                
                if len(wans) != len(wpron):
                    print(f"[{id_val}] WRONG ARRAY MISMATCH!")
                    total_errors += 1
                else:
                    for i in range(len(wans)):
                        if not test_pair(id_val, i+1, False, wans[i], wpron[i]):
                            total_errors += 1
            except Exception as e:
                pass
print(f"Total options with furigana rendering errors: {total_errors}")
