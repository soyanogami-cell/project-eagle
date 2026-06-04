import json, re

path = 'frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

data_block = re.search(r'export const listeningQuickResponseData = (\[.*?\]);', text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

ordered_data = []
for i, item in enumerate(data):
    num_str = str(i+1).zfill(2)
    new_item = {
        "id": item.get("id", f"n3_listen_quick_custom_{str(i+1).zfill(3)}"),
        "type": "listening_quick_response",
        "category": "listening",
        "subCategory": "quick_response",
        "lessonId": f"quick_{num_str}",
        "options": ["1", "2", "3"],
        "answer": item.get("answer"),
        "script": item.get("script"),
        "explanation": item.get("explanation"),
        "course": "jlpt_n3",
        "english": item.get("english")
    }
    ordered_data.append(new_item)

new_text = "export const listeningQuickResponseData = [\n"
for item in ordered_data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, 'w', encoding='utf-8') as f:
    f.write(new_text)

print("Standardized all 60 items.")
