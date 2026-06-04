import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Extract each question block to examine question, explanation, and evidence_highlight
pattern = r'\{\s*id:\s*\'[^\']+\'[\s\S]*?(?:explanation:\s*(?:\'[^\']*\'|"[^"]*"|`[^`]*`))[\s\S]*?evidence_highlight:\s*(?:\'[^\']+\'|\[[^\]]+\]|\'[^\']*\'|"[^"]*"|`[^`]*`)[\s\S]*?\}'

matches = re.findall(pattern, text)

for i, match in enumerate(matches):
    if i >= 4:
        break
    id_match = re.search(r'id:\s*\'([^\']+)\'', match)
    q_match = re.search(r'question:\s*\'([^\']+)\'', match)
    a_match = re.search(r'correct:\s*\'([^\']+)\'', match)
    exp_match = re.search(r'explanation:\s*\'([^\']+)\'', match)
    ev_match = re.search(r'evidence_highlight:\s*(\'[^\']+\'|\[[^\]]+\]|\'[^\']*\'|"[^"]*"|`[^`]*`)', match)
    
    qid = id_match.group(1) if id_match else 'None'
    q = q_match.group(1) if q_match else 'None'
    a = a_match.group(1) if a_match else 'None'
    exp = exp_match.group(1) if exp_match else 'None'
    ev = ev_match.group(1) if ev_match else 'None'
    
    print(f"--- Q{i+1}: {qid} ---")
    print(f"Q: {q}")
    print(f"A: {a}")
    print(f"Explanation: {exp}")
    print(f"Evidence: {ev}\n")
