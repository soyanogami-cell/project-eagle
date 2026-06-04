import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_042": {
        "script": [
            {"speaker": "男の人", "text": "ごめん、今日ちょっと財布忘れちゃって。千円貸してくれない？"},
            {"speaker": "1番", "text": "はい、ごちそうさまでした。"},
            {"speaker": "2番", "text": "いいよ。明日絶対返してよ。"}, 
            {"speaker": "3番", "text": "はい、絶対に貸しません。"} # Fix: Absolute Contradiction
        ]
    },
    "n3_listen_quick_custom_043": {
        "script": [
            {"speaker": "女の人", "text": "ああ、やっとレポートが終わった！これで安心だわ。"},
            {"speaker": "1番", "text": "本当にお疲れ様。頑張ったね。"},
            {"speaker": "2番", "text": "はい、まだ終わっていませんからね。"}, # Fix: Absolute Contradiction
            {"speaker": "3番", "text": "いいえ、早く終わらせてください。"} # Fix: Absolute Contradiction
        ]
    },
    "n3_listen_quick_custom_047": {
        "script": [
            {"speaker": "男の人", "text": "本日は、貴重なお時間をいただきありがとうございます。"},
            {"speaker": "1番", "text": "いいえ、私に貴重な時間をください。"}, # Fix: Absolute Contradiction
            {"speaker": "2番", "text": "こちらこそ、本日はよろしくお願いします。"},
            {"speaker": "3番", "text": "はい、あなたのお時間をいただきました。"} # Fix: Absolute Contradiction
        ]
    },
    "n3_listen_quick_custom_048": {
        "script": [
            {"speaker": "女の人", "text": "すみません、今おっしゃったこと、もう一度教えていただけませんか。"},
            {"speaker": "1番", "text": "はい、決して教えませんよ。"}, # Fix: Absolute Contradiction
            {"speaker": "2番", "text": "もちろんです。どこが分かりませんでしたか。"},
            {"speaker": "3番", "text": "いいえ、もう一度教えてください。"}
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

print("Q41-Q60 absolute contradictions applied.")
