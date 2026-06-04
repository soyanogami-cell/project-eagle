import re

with open('frontend/src/data/courses/jlpt_n3/listening_task_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Try matching questions
blocks = re.finditer(r'id: "n3_listen_task_custom_(\d{3})",([\s\S]*?)(?=\n    \{|\n\];|\Z)', text)

with open('ruby_review_p1.md', 'w', encoding='utf-8') as out:
    for block in blocks:
        task_id = block.group(1)
        content = block.group(2)
        q_match = re.search(r'question:\s*"(.*?)"', content)
        q_str = q_match.group(1) if q_match else "MISSING"
        
        # Grab lines between ruby_options: [ and ],
        ro_match = re.search(r'ruby_options:\s*\[(.*?)\]\s*,', content, re.DOTALL)
        if ro_match:
            ro_text = ro_match.group(1)
            options = re.findall(r'"(.*?)"', ro_text)
        else:
            options = []
            
        out.write(f"### Task {task_id}\n")
        out.write(f"- **Q**: `{q_str}`\n")
        for i, opt in enumerate(options):
            out.write(f"- **Opt{i+1}**: `{opt}`\n")
        out.write("\n")

