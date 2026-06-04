import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_029": {
        "script": [
            {"speaker": "男の店員", "text": "ご注文の品は、以上でよろしいでしょうか。"},
            {"speaker": "1番", "text": "はい、以上でよろしいですよ。"}, # Mismatched honorific repetition
            {"speaker": "2番", "text": "はい、それで全部です。"}, # Correct
            {"speaker": "3番", "text": "いいえ、以上でよろしいです。"} # Contradiction (No, but it is fine)
        ],
        "answer": "2",
        "explanation": "店員からの確認に対する応答です。「それで全部だ」と認める2番が自然。1番は客側が店員に接客用語をオウム返ししており不自然。3番は「いいえ」と打ち消しつつ「よろしい」と矛盾。",
        "english": "(Male Clerk) Would that be all for your order?\n1. Yes, that is fine.\n2. Yes, that is everything.\n3. No, that is fine."
    }
}

for item in data:
    if item["id"] in updates:
        for k, v in updates[item["id"]].items():
            item[k] = v

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print("Fixed Q29 Baito Keigo.")
