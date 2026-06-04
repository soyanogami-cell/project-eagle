import re

with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Match blocks
blocks = re.finditer(r'id: "n3_listen_point_custom_\d{3}",([\s\S]*?)(?=\n    \{|\n\];)', text)

errors = []

for b in blocks:
    task_id = re.search(r'n3_listen_point_custom_\d{3}', b.group(0)).group(0)
    q_match = re.search(r'question:\s*"(.*?)"', b.group(0))
    if q_match:
        q_text = q_match.group(1)
        # remove already rubied text `[漢字](かんじ)`
        stripped = re.sub(r'\[.*?\]\(.*?\)', '', q_text)
        naked_kanji = re.findall(r'[一-龥]+', stripped)
        if naked_kanji:
            errors.append(f"[{task_id}] Q: {naked_kanji} in -> {q_text}")
            
    ro_match = re.search(r'ruby_options:\s*\[(.*?)\]\s*,', b.group(0), re.DOTALL)
    if ro_match:
        ro_text = ro_match.group(1)
        options = re.findall(r'"(.*?)"', ro_text)
        for i, opt in enumerate(options):
            stripped = re.sub(r'\[.*?\]\(.*?\)', '', opt)
            naked_kanji = re.findall(r'[一-龥]+', stripped)
            if naked_kanji:
                errors.append(f"[{task_id}] Opt{i+1}: {naked_kanji} in -> {opt}")

if not errors:
    print("SUCCESS: Zero naked kanji found in 40 generated questions and options!")
else:
    for e in errors:
        print(e)
