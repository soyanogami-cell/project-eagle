import re

with open('frontend/src/data/courses/jlpt_n3/listening_task_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Match blocks
blocks = re.finditer(r'(?:"id"|id):\s*"n3_listen_task_custom_\d{3}",([\s\S]*?)(?=\n\s*\{|\n\];|\Z)', text)

errors = []
count = 0
for b in blocks:
    count += 1
    task_match = re.search(r'n3_listen_task_custom_\d{3}', b.group(0))
    if not task_match: continue
    task_id = task_match.group(0)
    
    q_match = re.search(r'(?:"question"|question):\s*"(.*?)"', b.group(0))
    if q_match:
        q_text = q_match.group(1)
        stripped = re.sub(r'\[.*?\]\(.*?\)', '', q_text)
        naked_kanji = re.findall(r'[一-龥]+', stripped)
        if naked_kanji:
            errors.append(f"[{task_id}] Q: {naked_kanji} in -> {q_text}")
            
    ro_match = re.search(r'(?:"ruby_options"|ruby_options):\s*\[(.*?)\]\s*(?:,|})', b.group(0), re.DOTALL)
    if ro_match:
        ro_text = ro_match.group(1)
        options = re.findall(r'"(.*?)"', ro_text)
        for i, opt in enumerate(options):
            stripped = re.sub(r'\[.*?\]\(.*?\)', '', opt)
            naked_kanji = re.findall(r'[一-龥]+', stripped)
            if naked_kanji:
                errors.append(f"[{task_id}] Opt{i+1}: {naked_kanji} in -> {opt}")

print(f"Scanned {count} blocks.")
print("ERRORS:")
print("\n".join(errors))
print("TOTAL ERRORS:", len(errors))
