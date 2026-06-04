import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_021": {
        "script": [
            {"speaker": "女の人", "text": "もうすぐ会議が始まるから、いすを並べておいてくれない？"},
            {"speaker": "1番", "text": "いいえ、いすを並べてください。"}, # Fix: Absolute Contradiction
            {"speaker": "2番", "text": "ええ、ちょうど並べ終わったところです。"}, 
            {"speaker": "3番", "text": "はい、並べないでおきます。"}
        ]
    },
    "n3_listen_quick_custom_029": {
        "script": [
            {"speaker": "男の店員", "text": "ご注文の品は、以上でよろしいでしょうか。"},
            {"speaker": "1番", "text": "はい、以上ではありません。"}, # Fix: Absolute Contradiction
            {"speaker": "2番", "text": "はい、それで全部です。"},
            {"speaker": "3番", "text": "いいえ、以上でよろしいです。"}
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

print("Q21 and Q29 absolute contradictions applied.")
