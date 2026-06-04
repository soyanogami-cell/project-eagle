import re

with open('./frontend/src/data/questions_n3_reading_short.js', 'r') as f:
    text = f.read()

blocks = text.split('{')
i = 1
for block in blocks:
    if "evidence_highlight:" in block and "id:" in block:
        if i >= 21 and i <= 30:
            try:
                id_val = re.search(r"id:\s*'([^']+)'", block).group(1)
                ans_val = re.search(r"answers:\s*\[\s*'([^']+)'\s*\]", block).group(1)
                p_val = re.search(r"passage:\s*'([^']+)'", block).group(1)
                exp_val = re.search(r"explanation:\s*'([^']+)'", block).group(1)
                ev_val = re.search(r"evidence_highlight:\s*('[^']+'|\[[\s\S]*?\])", block).group(1)
                print(f"--- Q{i}: {id_val} ---")
                print(f"Passage: {p_val}")
                print(f"Ans: {ans_val}")
                print(f"Exp: {exp_val}")
                print(f"Ev: {ev_val}\n")
            except Exception as e:
                pass
        i += 1
