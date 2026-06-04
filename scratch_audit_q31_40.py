import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_031": {
        "script": [
            {"speaker": "女の部下", "text": "すみません、少し熱があるので、今日は早退させていただきたいんですが。"},
            {"speaker": "1番", "text": "無理しないで、早く帰って休んで。"}, 
            {"speaker": "2番", "text": "はい、早く帰らないでください。"}, # Fix: Absolute Contradiction
            {"speaker": "3番", "text": "はい、私が早退します。"}
        ]
    }
}

for item in data:
    if item["id"] in updates:
        for k, v in updates[item["id"]].items():
            if isinstance(v, list):
                for i in range(len(v)):
                    if "text" in v[i]:
                        item["script"][i]["text"] = v[i]["text"]
            else:
                item[k] = v

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print("Q31 absolute contradiction applied.")
