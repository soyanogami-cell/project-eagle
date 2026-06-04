import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    # Fixes for Chunk 2 based on user feedback
    "n3_listen_quick_custom_004": {
        "script": [
            {"speaker": "男の課長", "text": "田中くん、明日の会議の資料、もうできた？"},
            {"speaker": "1番", "text": "はい、さきほど課長の机に置いておきました。"},
            {"speaker": "2番", "text": "はい、明日作ります。"}, # Fix: "はい" (Yes, it's done) but "明日作ります" (I will make it tomorrow). An absolute logical contradiction.
            {"speaker": "3番", "text": "いいえ、もう作ってくださいました。"} # Fix: Using give/receive verb wrongly.
        ],
        "answer": "1",
        "explanation": "「資料はもうできたか」の確認です。「置いておいた（＝完了）」の1番が正解。2番は「はい」と言いつつ未来のこと「明日作る」と言っており論理が破綻しています。3番は敬語と授受表現の誤用です。"
    },
    "n3_listen_quick_custom_006": {
        "script": [
            {"speaker": "女の人", "text": "お客様にお茶を出すのは、後の方がいいでしょうか。"},
            {"speaker": "1番", "text": "そうだね、皆さんが揃ってからにしよう。"},
            {"speaker": "2番", "text": "いいえ、後の方がいいですね。"}, # Fix: "いいえ" (No) with "後の方がいい" (Later is better). A clear contradiction.
            {"speaker": "3番", "text": "ええ、急いで飲んでください。"}  # Fix: Asking the colleague to drink the customer's tea. Meaningless.
        ],
        "answer": "1",
        "explanation": "「後の方がいいか」の相談に対し、「揃ってからにしよう」と同意している1番が正解。2番は「いいえ」と否定しておきながら「後の方がいい」と続けており矛盾しています。"
    },
    
    # New Chunk 3
    "n3_listen_quick_custom_007": {
        "script": [
            {"speaker": "男の人", "text": "すみません、このパソコン、使ってもよろしいでしょうか。"},
            {"speaker": "1番", "text": "はい、使ってしまいました。"},
            {"speaker": "2番", "text": "いいえ、使うそうです。"},
            {"speaker": "3番", "text": "あ、どうぞ。もう使い終わりましたから。"}
        ],
        "answer": "3",
        "explanation": "許可を求める表現「使ってもよろしいでしょうか」に対する応答です。許可を与えている3番が正解。1番は「〜てしまう」の誤用、2番は伝聞（そうです）になっており不自然です。",
        "english": "(Male) Excuse me, may I use this computer?\n1. Yes, I have accidentally used it.\n2. No, I heard they will use it.\n3. Oh, go ahead. I have already finished using it."
    },
    "n3_listen_quick_custom_008": {
        "script": [
            {"speaker": "女の部下", "text": "部長、こちらの重い荷物、私がお持ちしましょうか。"},
            {"speaker": "1番", "text": "ああ、ありがとう。じゃあお願いするよ。"},
            {"speaker": "2番", "text": "ええ、私が持ちますから。"},
            {"speaker": "3番", "text": "いえ、お持ちしてください。"}
        ],
        "answer": "1",
        "explanation": "「お持ちしましょうか」という申し出に対する応答です。感謝して頼む1番が正解。2番は「ええ」と肯定しておきながら自分が持つと言っており矛盾します。3番は「お持ちしてください」が誤った敬語表現です。",
        "english": "(Female Subordinate) Manager, shall I carry this heavy luggage for you?\n1. Ah, thank you. I'll ask you to do that then.\n2. Yes, because I will carry it.\n3. No, please carry it (incorrect honorifics)."
    },
    "n3_listen_quick_custom_009": {
        "script": [
            {"speaker": "女の人", "text": "あのう、会議室の鍵はどうすればいいですか。"},
            {"speaker": "1番", "text": "はい、どうすればいいです。"},
            {"speaker": "2番", "text": "終わったら、受付に返しておいて。"},
            {"speaker": "3番", "text": "いいえ、まだ開いていませんよ。"}
        ],
        "answer": "2",
        "explanation": "「どうすればいいか」という指示を仰ぐ質問です。「受付に返して」と指示している2番が自然です。1番は質問をオウム返ししており不適切。3番はYes/Noで答える質問ではないため「いいえ」がおかしいです。",
        "english": "(Female) Um, what should I do with the meeting room key?\n1. Yes, what should we do.\n2. When you're done, please return it to the reception.\n3. No, it's not open yet."
    },

    # New Chunk 4
    "n3_listen_quick_custom_010": {
        "script": [
            {"speaker": "男の人", "text": "えっ、田中さん、来月で会社辞めちゃうの？"},
            {"speaker": "1番", "text": "うん、来月辞めないって言ってたよ。"},
            {"speaker": "2番", "text": "そうなんだよ。私も昨日聞いてびっくりしたよ。"},
            {"speaker": "3番", "text": "ええ、早く会社を辞めてください。"}
        ],
        "answer": "2",
        "explanation": "驚きを伴う確認に対する返答です。事実を認めて共感している2番が正解。1番は肯定（うん）しながら「辞めない」と言っており矛盾しています。3番は意味不明な命令です。",
        "english": "(Male) Eh, Tanaka is quitting the company next month?\n1. Yeah, he said he isn't quitting next month.\n2. That's right. I was surprised when I heard it yesterday too.\n3. Yes, please quit the company quickly."
    },
    "n3_listen_quick_custom_011": {
        "script": [
            {"speaker": "女の人", "text": "あ〜あ、せっかくの旅行なのに、ずっと雨だね。"},
            {"speaker": "1番", "text": "本当だね。明日こそ晴れるといいな。"},
            {"speaker": "2番", "text": "うん、せっかくだからね。"},
            {"speaker": "3番", "text": "いいえ、たまには雨も降りません。"}
        ],
        "answer": "1",
        "explanation": "残念な状況に対する同意と同調の表現です。同調して前向きな言葉を言う1番が正解。2番は「せっかく」の使い方が不自然で会話が成立していません。3番は文法が破綻しています。",
        "english": "(Female) Sigh, we're finally on a trip, but it's been raining the whole time.\n1. It really is. I hope it's sunny tomorrow.\n2. Yeah, since it's precious.\n3. No, sometimes it also doesn't rain."
    },
    "n3_listen_quick_custom_012": {
        "script": [
            {"speaker": "男の人", "text": "この前のテスト、思ったより難しかったよね？"},
            {"speaker": "1番", "text": "ううん、難しかったよ。"},
            {"speaker": "2番", "text": "そう？全然難しそうだよ。"},
            {"speaker": "3番", "text": "うん、時間が全然足りなかったよ。"}
        ],
        "answer": "3",
        "explanation": "同意を求める質問「難しかったよね？」に対する応答です。「うん」と肯定し、「時間が足りなかった」と理由を添えている3番が正解。1番は「ううん（否定）」なのに「難しかった」と矛盾。2番は過去の事実に対して「〜そう（推量）」を使っており不自然です。",
        "english": "(Male) The recent test was harder than expected, wasn't it?\n1. No, it was hard.\n2. Really? It seems completely hard.\n3. Yeah, I totally ran out of time."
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

print("Updated Chunk 3 and 4, fixed Chunk 2 based on feedback.")
