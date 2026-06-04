import os, json, re

JS_IN_PATH = './frontend/src/data/courses/jlpt_n4/mock1_listening.js'

with open(JS_IN_PATH, 'r', encoding='utf-8') as f:
    content = f.read()

json_str = content[content.find('['):content.rfind(']')+1]
json_str = re.sub(r'//.*', '', json_str) # remove comments

try:
    tasks = json.loads(json_str)
    print(f"Successfully loaded {len(tasks)} tasks.")
    print("First task ID:", tasks[0]["id"])
    print("Last task ID:", tasks[-1]["id"])
except Exception as e:
    print("Error parsing JSON:", e)
