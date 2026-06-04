path = "frontend/src/data/questions_n3_listening.js"
with open(path, "r", encoding="utf-8") as f:
    lines = f.readlines()

import_statement = "import { n3_listening_task as custom_task } from './courses/jlpt_n3/listening_task_custom.js';\nexport const n3_listening_task = custom_task;\n"

# Search for the start and end of n3_listening_task
start_idx = -1
end_idx = -1

for i, line in enumerate(lines):
    if line.startswith("export const n3_listening_task = ["):
        start_idx = i
        break

if start_idx != -1:
    for i in range(start_idx+1, len(lines)):
        if lines[i].startswith("export const n3_listening_point"):
            # The closing brackets are usually right before this
            end_idx = i - 2
            break

if start_idx != -1 and end_idx != -1:
    new_content = lines[:start_idx] + [import_statement] + lines[end_idx+1:]
    with open(path, "w", encoding="utf-8") as f:
        f.writelines(new_content)
    print("Successfully replaced n3_listening_task with imported custom_task.")
else:
    print(f"Failed to find bounds: start={start_idx}, end={end_idx}")

