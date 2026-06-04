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
            {"speaker": "2番", "text": "ええと、エアコンはあそこだよ。"},
            {"speaker": "3番", "text": "うん、消しておくね。"}
        ],
        "answer": "1",
        "explanation": "「エアコンをつけてもらえる？」という【依頼】に対する適切な応答を聞き取ります。「すぐつけるね」と応じている1番が正解です。3番は「消す（turn off）」と言っているため不適切です。",
        "english": "(Male) Hey, isn't it a little hot? Could you turn on the air conditioner?\n1. Yeah, got it. I'll turn it on right away.\n2. Umm, the air conditioner is over there.\n3. Yeah, I'll keep it off."
    },
    "n3_listen_quick_custom_002": {
        "script": [
            {"speaker": "女の人", "text": "そろそろお昼にしない？駅前の新しいレストランに行ってみようよ。"},
            {"speaker": "1番", "text": "ええ、もう行きません。"},
            {"speaker": "2番", "text": "いいね！そうしよう。"},
            {"speaker": "3番", "text": "うん、美味しかったね。"}
        ],
        "answer": "2",
        "explanation": "「お昼にしない？」「行ってみようよ」という【提案】に対する返答です。賛同している2番が正解です。3番は過去形（美味しかった）になっているため不自然です。",
        "english": "(Female) Why don't we have lunch soon? Let's go check out that new restaurant in front of the station.\n1. No, I won't go anymore.\n2. Sounds great! Let's do that.\n3. Yeah, it was delicious."
    },
    "n3_listen_quick_custom_003": {
        "script": [
            {"speaker": "男の人", "text": "その荷物、すごく重そうだね。一つ持とうか？"},
            {"speaker": "1番", "text": "うん、私が持つよ。"},
            {"speaker": "2番", "text": "いや、重くないよ。持つね。"},
            {"speaker": "3番", "text": "本当？ありがとう。じゃあ、これお願い。"}
        ],
        "answer": "3",
        "explanation": "「持とうか？」という【申し出】に対する返答です。好意を受け入れて「お願い」と頼んでいる3番が正解です。1番は自分が持つと言っており、文脈が噛み合いません。",
        "english": "(Male) That baggage looks really heavy. Shall I carry one for you?\n1. Yeah, I'll carry it.\n2. No, it's not heavy. I'll hold it.\n3. Really? Thank you. Here, take this one."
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

print("Updated Chunk 1 (Q1-Q3).")
