import re

with open('./frontend/src/data/questions_n3_reading_short.js', 'r') as f:
    text = f.read()

# basic string manipulation
blocks = text.split('{')
i = 1
for block in blocks:
    if "evidence_highlight:" in block and "id:" in block:
        try:
            id_val = re.search(r"id:\s*'([^']+)'", block).group(1)
            ans_val = re.search(r"correct:\s*'([^']+)'", block).group(1)
            p_val = re.search(r"passage:\s*'([^']+)'", block).group(1)
            ev_val = re.search(r"evidence_highlight:\s*('[^']+'|\[[\s\S]*?\])", block).group(1)
            print(f"--- Q{i}: {id_val} ---")
            print(f"Ans: {ans_val}")
            print(f"Ev: {ev_val}\n")
            if i >= 4:
                break
            i += 1
        except Exception as e:
            pass
