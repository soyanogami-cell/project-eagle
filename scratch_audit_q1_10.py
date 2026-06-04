import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_001": {
        "script": [
            {"speaker": "男の人", "text": "ねえ、少し暑くない？エアコンつけてもらえる？"},
            {"speaker": "1番", "text": "うん、わかった。すぐつけるね。"},
            {"speaker": "2番", "text": "いいえ、つけてもいいですよ。"}, # Fix: Absolute Contradiction
            {"speaker": "3番", "text": "はい、消しておいてください。"} # Fix: Absolute Contradiction
        ],
        "explanation": "依頼に対する応答。1番が正解。2番は「いいえ」で断りつつ許可を出す矛盾。3番は「はい」と肯定しつつ「消して」と述べており論理が絶対矛盾しています。"
    },
    "n3_listen_quick_custom_005": {
        "script": [
            {"speaker": "女の先輩", "text": "ちょっと山田さん、あなたが作ったこの書類の数字、間違ってるよ。"},
            {"speaker": "1番", "text": "はい、私が間違えていませんでした。"}, # Fix: Absolute contradiction
            {"speaker": "2番", "text": "いいえ、すぐに直してください。"}, # Fix: Absolute contradiction
            {"speaker": "3番", "text": "あ、本当ですか。申し訳ありません、すぐ直します。"}
        ],
        "explanation": "ミスを指摘された謝罪。3番が正解。1番は「はい」と肯定しつつ「間違えていない」と矛盾。2番は「いいえ」と否定しつつ相手に修正を命令しており不正解です。"
    }
}

for item in data:
    if item["id"] in updates:
        for k, v in updates[item["id"]].items():
            if isinstance(v, list):
                # script is list of dicts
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

print("Q1 and Q5 absolute contradiction applied.")
