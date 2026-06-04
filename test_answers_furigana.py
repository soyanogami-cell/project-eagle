import re
import os

def clean_text(s):
    # Remove non-kanji/kana characters from both strings to compare character counts
    return re.sub(r'[^\w\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]', '', s).replace('_', '')

def check_file(filepath):
    print(f"\nChecking {filepath}...")
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            text = f.read()
    except Exception as e:
        print(f"Error reading file: {e}")
        return

    blocks = text.split('{')
    errors = 0
    for block in blocks:
        if "id:" in block and "answers:" in block:
            try:
                id_val = re.search(r"id:\s*'([^']+)'", block).group(1)
                
                # Extract answers
                ans_match = re.search(r"answers:\s*\[\s*'([^']+)'\s*\]", block)
                wrong_ans_match = re.search(r"wrong_answers:\s*\[(.*?)\]", block, re.DOTALL)
                
                ans_pron_match = re.search(r"answer_pronunciations:\s*\[\s*'([^']+)'\s*\]", block)
                wrong_ans_pron_match = re.search(r"wrong_answer_pronunciations:\s*\[(.*?)\]", block, re.DOTALL)
                
                if ans_match and ans_pron_match:
                    a = ans_match.group(1)
                    ap = ans_pron_match.group(1).replace(' ', '')
                    if len(clean_text(a)) != len(clean_text(ap)):
                        print(f"[{id_val}] Correct Answer Mismatch:")
                        print(f"  Txt: {a}")
                        print(f"  Prn: {ap}")
                        errors += 1

                if wrong_ans_match and wrong_ans_pron_match:
                    was = re.findall(r"'([^']+)'", wrong_ans_match.group(1))
                    waps = re.findall(r"'([^']+)'", wrong_ans_pron_match.group(1))
                    if len(was) == len(waps):
                        for j in range(len(was)):
                            w = was[j]
                            wp = waps[j].replace(' ', '')
                            if len(clean_text(w)) != len(clean_text(wp)):
                                print(f"[{id_val}] Wrong Answer {j+1} Mismatch:")
                                print(f"  Txt: {w}")
                                print(f"  Prn: {wp}")
                                errors += 1
                    else:
                        print(f"[{id_val}] Array length mismatch! {len(was)} vs {len(waps)}")
                        errors += 1
            except Exception as e:
                pass
    if errors == 0:
        print("  All good!")

files_to_check = [
    './frontend/src/data/questions_n3_reading_info.js',
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js'
]

for f in files_to_check:
    check_file(f)

