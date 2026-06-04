import re

with open('frontend/src/data/courses/jlpt_n3/listening_task_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Match `"id": "..."` or `id: "..."`
blocks = re.finditer(r'(?:"id"|id):\s*"n3_listen_task_custom_(\d{3})",([\s\S]*?)(?=\n\s*\{|\n\];|\Z)', text)

out = []
for block in blocks:
    task_id = block.group(1)
    content = block.group(2)
    # Match `"question"` or `question`
    q_match = re.search(r'(?:"question"|question):\s*"(.*?)"', content)
    q_str = q_match.group(1) if q_match else "MISSING"
    
    # Grab lines between ruby_options: [ and ]
    ro_match = re.search(r'(?:"ruby_options"|ruby_options):\s*\[(.*?)\]\s*(?:,|})', content, re.DOTALL)
    if ro_match:
        options = re.findall(r'"(.*?)"', ro_match.group(1))
    else:
        options = []
        
    out.append(f"### Task {task_id}")
    out.append(f"- **Q**: `{q_str}`")
    for i, opt in enumerate(options):
        out.append(f"- **Opt{i+1}**: `{opt}`")
    out.append("")

with open('ruby_review_p1_all.md', 'w', encoding='utf-8') as f:
    f.write("\n".join(out))

print("Dump complete")
