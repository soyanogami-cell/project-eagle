import re

with open("frontend/src/data/courses/jlpt_n3/listening_task_custom.js", "r") as f:
    text = f.read()

# Splitting by ID to get blocks
blocks = re.split(r'n3_listen_task_custom_(\d+)', text)
ambiguous_tasks = []

for i in range(1, len(blocks), 2):
    task_num = blocks[i]
    task_content = blocks[i+1]
    
    speakers = re.findall(r"speaker:\s*[\"']([^\"']+)[\"']", task_content)
    speakers.extend(re.findall(r"\"speaker\":\s*[\"']([^\"']+)[\"']", task_content))
    speakers = list(set(speakers))
    
    ambig_for_task = []
    for s in speakers:
        if "男" not in s and "女" not in s and "夫" not in s and "妻" not in s and "父" not in s and "母" not in s:
            ambig_for_task.append(s)
            
    if ambig_for_task:
        ambiguous_tasks.append(f"Q{task_num}: {', '.join(ambig_for_task)}")

print("Ambiguous Tasks:")
for t in ambiguous_tasks:
    print(t)
