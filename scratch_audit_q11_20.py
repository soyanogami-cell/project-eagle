import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_011": {
        "script": [
            {"speaker": "女の人", "text": "あ〜あ、せっかくの旅行なのに、ずっと雨だね。"},
            {"speaker": "1番", "text": "本当だね。明日こそ晴れるといいな。"},
            {"speaker": "2番", "text": "うん、全然雨が降らないからね。"}, # Fix: Absolute Contradiction
            {"speaker": "3番", "text": "いいえ、とてもいい天気ですね。"} # Fix: Absolute Contradiction
        ]
    },
    "n3_listen_quick_custom_012": {
        "script": [
            {"speaker": "男の人", "text": "この前のテスト、思ったより難しかったよね？"},
            {"speaker": "1番", "text": "ううん、難しかったよ。"},
            {"speaker": "2番", "text": "はい、全然難しくありませんでした。"}, # Fix: Absolute Contradiction
            {"speaker": "3番", "text": "うん、時間が全然足りなかったよ。"}
        ]
    },
    "n3_listen_quick_custom_015": {
        "script": [
            {"speaker": "男の駅員", "text": "お客様、危ないですので黄色い線の内側まで下がってお待ちください。"},
            {"speaker": "1番", "text": "あ、すみません。"},
            {"speaker": "2番", "text": "はい、あなたが下がってください。"},
            {"speaker": "3番", "text": "はい、黄色い線の外側ですね。"} # Fix: Absolute Contradiction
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

print("Q11-Q20 absolute contradictions applied.")
