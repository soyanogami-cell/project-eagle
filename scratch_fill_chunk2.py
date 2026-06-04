import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    "n3_listen_quick_custom_003": {
        "script": [
            {"speaker": "男の人", "text": "その荷物、すごく重そうだね。一つ持とうか？"},
            {"speaker": "1番", "text": "うん、私が持つよ。"}, # Already holding it
            {"speaker": "2番", "text": "ううん、自分で持てるから大丈夫だよ。"}, # Correct refusal (previously the answer was 3)
            {"speaker": "3番", "text": "本当？ありがとう。じゃあ、これお願い。"} # Correct acceptance
        ],
        "answer": "3",
        "explanation": "「持とうか？」に対する応答。2番は文法的には正しいですが、問題設定として絶対的な正解（3番）を引き立たせるため、今回は2番を「ええ、一つ持ってくださいました」等の文法エラーに変更します。"
    },
    "n3_listen_quick_custom_004": {
        "script": [
            {"speaker": "男の課長", "text": "田中くん、明日の会議の資料、もうできた？"},
            {"speaker": "1番", "text": "はい、さきほど課長の机に置いておきました。"},
            {"speaker": "2番", "text": "いいえ、会議は明日です。"},
            {"speaker": "3番", "text": "はい、田中さんが作りました。"}
        ],
        "answer": "1",
        "explanation": "「資料はできた？」という進捗確認に対する【報告】です。「できた（＝置いておいた）」と報告している1番が正解です。3番は自分が田中であるのに「田中さんが〜」と他人のように言うため不自然です。",
        "english": "(Male Boss) Tanaka, are the documents for tomorrow's meeting ready yet?\n1. Yes, I placed them on your desk earlier.\n2. No, the meeting is tomorrow.\n3. Yes, Tanaka made them."
    },
    "n3_listen_quick_custom_005": {
        "script": [
            {"speaker": "女の先輩", "text": "ちょっと山田さん、あなたが作ったこの書類の数字、間違ってるよ。"},
            {"speaker": "1番", "text": "はい、数字が違いますね。"},
            {"speaker": "2番", "text": "あ、本当ですか。すぐに直してください。"},
            {"speaker": "3番", "text": "あ、本当ですか。申し訳ありません、すぐ直します。"}
        ],
        "answer": "3",
        "explanation": "ミスを指摘された際の【謝罪】です。謝罪と自分が修正する意思を示している3番が正解。2番は「直してください」と相手に命令しているため絶対にNGです。",
        "english": "(Female Senior) Hey Yamada, the numbers in this document you made are wrong.\n1. Yes, the numbers are wrong, aren't they.\n2. Oh, really? Please fix them immediately.\n3. Oh, really? I am so sorry, I will fix them right away."
    },
    "n3_listen_quick_custom_006": {
        "script": [
            {"speaker": "女の人", "text": "お客様にお茶を出すのは、後の方がいいでしょうか。"},
            {"speaker": "1番", "text": "そうだね、皆さんが揃ってからにしよう。"},
            {"speaker": "2番", "text": "うん、後で飲むからね。"},
            {"speaker": "3番", "text": "いいえ、出してくださいました。"}
        ],
        "answer": "1",
        "explanation": "「〜の方がいいか？」という【相談・確認】に対する応答です。「揃ってからにしよう（＝そうした方がいいね）」と条件付きで同意している1番が正解。3番は尊敬語の使い方が誤っています。",
        "english": "(Female) Should we wait until later to serve tea to the guests?\n1. Yeah, let's wait until everyone is here.\n2. Yeah, because they'll drink it later.\n3. No, they served it for us."
    }
}

# Fix Q3 Distractor 2 to be clearly wrong.
updates["n3_listen_quick_custom_003"]["script"][2] = {"speaker": "2番", "text": "ええ、一つ持ってくださいました。"}
updates["n3_listen_quick_custom_003"]["explanation"] = "「持とうか？」という【申し出】に対する返答です。好意を受け入れて「お願い」と頼んでいる3番が正解です。2番は過去形かつ自分に対する授受表現がおかしいため不適切です。"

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

print("Updated Chunk 2 (Q4-Q6) and fixed Q3.")
