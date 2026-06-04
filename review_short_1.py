import re

with open('./frontend/src/data/questions_n3_reading_short.js', 'r') as f:
    text = f.read()

# Using basic string manipulation since regex over js objects is hard
blocks = text.split('{')
i = 1
for block in blocks:
    if "evidence_highlight:" in block and "id:" in block:
        try:
            id_val = re.search(r"id:\s*'([^']+)'", block).group(1)
            q_val = re.search(r"question:\s*'([^']+)'", block).group(1)
            exp_val = re.search(r"explanation:\s*'([^']+)'", block).group(1)
            ev_val = re.search(r"evidence_highlight:\s*('[^']+'|\[[\s\S]*?\])", block).group(1)
            print(f"--- Q{i}: {id_val} ---")
            print(f"Q: {q_val}")
            print(f"Exp: {exp_val}")
            print(f"Ev: {ev_val}\n")
            if i >= 10:
                break
            i += 1
        except Exception as e:
            pass
