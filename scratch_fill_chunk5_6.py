import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    # Chunk 5
    "n3_listen_quick_custom_013": {
        "script": [
            {"speaker": "男の人", "text": "すみません、窓際の席がいいんですが、空いていますか。"},
            {"speaker": "1番", "text": "ええと、確認しますので少々お待ちくださいませ。"},
            {"speaker": "2番", "text": "はい、窓が開いていますよ。"},
            {"speaker": "3番", "text": "いいえ、まだ座っていません。"}
        ],
        "answer": "1",
        "explanation": "「席が空いているか」の確認に対する店員の応答です。「確認する」という1番が正解。2番は物理的な窓の開閉と勘違いしています。3番は自分が座っていないという無関係な返答です。",
        "english": "(Male) Excuse me, I'd like a window seat, is there one available?\n1. Um, let me check, please wait a moment.\n2. Yes, the window is open.\n3. No, I am not sitting yet."
    },
    "n3_listen_quick_custom_014": {
        "script": [
            {"speaker": "女の薬剤師", "text": "このお薬は、お食事が終わってから飲んでくださいね。"},
            {"speaker": "1番", "text": "はい、もう飲み終わりました。"},
            {"speaker": "2番", "text": "はい、わかりました。ご飯の後ですね。"},
            {"speaker": "3番", "text": "いいえ、もう食べ終わりましたよ。"}
        ],
        "answer": "2",
        "explanation": "薬の飲み方の指示（食後）に対する確認です。指示を理解した2番が正解。1番はまだ飲んでいない薬に対して「飲み終わった」と過去形で矛盾。3番は「いいえ」と打ち消しつつ「食べた」と辻褄が合わない返答です。",
        "english": "(Female Pharmacist) Please take this medicine after you finish eating.\n1. Yes, I've already finished drinking it.\n2. Yes, I understand. After a meal, right.\n3. No, I've already finished eating."
    },
    "n3_listen_quick_custom_015": {
        "script": [
            {"speaker": "男の駅員", "text": "お客様、危ないですので黄色い線の内側まで下がってお待ちください。"},
            {"speaker": "1番", "text": "あ、すみません。"},
            {"speaker": "2番", "text": "はい、あなたが下がってください。"},
            {"speaker": "3番", "text": "いいえ、電車はもう待ちません。"}
        ],
        "answer": "1",
        "explanation": "駅員からの注意・指示に対する応答です。謝りながら指示に従う1番が正解。2番は駅員に下がるよう命令しており不自然。3番は「待ちません」と全く文脈に合わないことを言っています。",
        "english": "(Male Station Attendant) Customers, it's dangerous, so please step back inside the yellow line to wait.\n1. Oh, I'm sorry.\n2. Yes, please step back.\n3. No, I won't wait for the train anymore."
    },

    # Chunk 6
    "n3_listen_quick_custom_016": {
        "script": [
            {"speaker": "女の人", "text": "山田さん、明日からハワイに旅行に行くらしいよ。"},
            {"speaker": "1番", "text": "どうしてハワイに行かないの？"},
            {"speaker": "2番", "text": "へえ、いいなあ。羨ましい。"},
            {"speaker": "3番", "text": "ええ、もうハワイに行ったそうですね。"}
        ],
        "answer": "2",
        "explanation": "第三者の予定についての伝聞（〜らしい）に対する相槌です。羨ましがっている2番が正解。1番は旅行に行くと言っているのに「行かないの」と矛盾。3番は「明日から」と言われているのに過去形「行ったそう」になっています。",
        "english": "(Female) I heard Yamada is going on a trip to Hawaii starting tomorrow.\n1. Why isn't he going to Hawaii?\n2. Wow, that's nice. I'm jealous.\n3. Yes, I heard he already went to Hawaii."
    },
    "n3_listen_quick_custom_017": {
        "script": [
            {"speaker": "男の人", "text": "最近、パソコンの見すぎでずっと目が疲れているんですよね。"},
            {"speaker": "1番", "text": "たまには少し休んだ方がいいですよ。"},
            {"speaker": "2番", "text": "はい、どうか目が疲れないでください。"},
            {"speaker": "3番", "text": "いいえ、あなたは疲れていないそうです。"}
        ],
        "answer": "1",
        "explanation": "体調不良の訴えに対する【助言】です。「〜た方がいい」とアドバイスしている1番が正解。2番の「〜ないでください」は命令・禁止の文法としては不自然。3番は本人が疲れていると言っているのに伝聞で否定しています。",
        "english": "(Male) Lately, my eyes have been constantly tired from looking at the computer too much.\n1. You should rest a little sometimes.\n2. Yes, please somehow don't let your eyes be tired.\n3. No, I heard you are not tired."
    },
    "n3_listen_quick_custom_018": {
        "script": [
            {"speaker": "女の人", "text": "あのラーメン屋さん、こんなに並んでるってことは美味しいんだろうね。"},
            {"speaker": "1番", "text": "うん、全然並んでないみたいだね。"},
            {"speaker": "2番", "text": "本当に。いつか一度食べてみたいね。"},
            {"speaker": "3番", "text": "ええ、とても美味しいですね。"}
        ],
        "answer": "2",
        "explanation": "推量（美味しいんだろう）に対する同意です。「私も食べてみたい」と同感を示す2番が正解。1番は見えている事実（並んでいる）を否定しており矛盾。3番はまだ食べていないのに「美味しいですね（断定）」を使っているため、N3の典型的な引っかけです。",
        "english": "(Female) Since there's such a long line at that ramen shop, it must be delicious.\n1. Yeah, seems like there's no line at all.\n2. Really. I'd love to try it sometime.\n3. Yes, it is very delicious."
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

print("Updated Chunk 5 and 6.")
