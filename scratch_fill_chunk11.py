import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

# Extract inner array
data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

new_questions = [
    {
        "id": "n3_listen_quick_custom_032",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "危ないから、その箱の上には乗らないで。"},
            {"speaker": "1番", "text": "はい、気をつけて乗ります。"},
            {"speaker": "2番", "text": "ごめんなさい、すぐ降ります。"},
            {"speaker": "3番", "text": "いいえ、降りないでください。"}
        ],
        "answer": "2",
        "explanation": "「乗らないで」という禁止・注意に対する応答です。「ごめんなさい」と謝り「降りる」と言っている2番が正解。1番は「乗らないで」と言われているのに「はい、乗ります」と矛盾。3番は相手に命令しており意味不明です。",
        "english": "(Male) It's dangerous, so don't step on top of that box.\n1. Yes, I'll step on it carefully.\n2. I'm sorry, I'll get down right away.\n3. No, please don't get down."
    },
    {
        "id": "n3_listen_quick_custom_033",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "さっきお願いした資料のコピー、やっぱりやらなくていいよ。"},
            {"speaker": "1番", "text": "はい、じゃあもう準備をやめておきます。"},
            {"speaker": "2番", "text": "いいえ、やらなくていいですよ。"},
            {"speaker": "3番", "text": "ええ、急いでやりますから。"}
        ],
        "answer": "1",
        "explanation": "指示の取り消し（やらなくていい）への応答です。指示に従って「やめておく」と答えた1番が正解。2番は相手の言葉を繰り返して許可を出しているような不自然な敬語。3番は「やらなくていい」と言われているのに「急いでやる」と矛盾。",
        "english": "(Female) About the document copies I asked you for earlier, you don't actually have to do them.\n1. Yes, then I will stop preparing.\n2. No, you don't have to do it.\n3. Yes, because I will do it in a hurry."
    },
    {
        "id": "n3_listen_quick_custom_034",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "すみません、もしよかったらこちらの席、どうぞ。"},
            {"speaker": "1番", "text": "はい、どうぞ座ってください。"},
            {"speaker": "2番", "text": "あ、ありがとうございます。助かります。"},
            {"speaker": "3番", "text": "いいえ、どうぞお構いなく座ります。"}
        ],
        "answer": "2",
        "explanation": "席を譲られた際の適切な受け答えです。感謝して受け入れる2番が正解。1番は席を譲られておきながら相手に座るように命令。3番は「お構いなく」の使い方と自分の動作へのつながりが不自然です。",
        "english": "(Male) Excuse me, if you'd like, please take this seat.\n1. Yes, please go ahead and sit.\n2. Ah, thank you very much. That helps.\n3. No, please don't mind me sitting."
    },
    {
        "id": "n3_listen_quick_custom_035",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の駅員", "text": "お客様、このマフラー、あちらに落ちていましたよ。"},
            {"speaker": "1番", "text": "あ、私のです。ありがとうございます。"},
            {"speaker": "2番", "text": "はい、落としてみてください。"},
            {"speaker": "3番", "text": "いいえ、駅員のじゃありませんよ。"}
        ],
        "answer": "1",
        "explanation": "落とし物を拾ってもらった際の応答です。自分のものだと感謝して受け取る1番が正解。2番は「落としてみて命令」で意味不明。3番は「あなた（駅員）のではない」と言い放っており文脈的におかしいです。",
        "english": "(Female Station Attendant) Customer, this scarf was dropped over there.\n1. Ah, that's mine. Thank you very much.\n2. Yes, please try dropping it.\n3. No, it's not the station attendant's."
    },
    {
        "id": "n3_listen_quick_custom_036",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "今日の飲み会、鈴木さんも一緒に行きませんか。"},
            {"speaker": "1番", "text": "すみません、今日はちょっと用事があって。"},
            {"speaker": "2番", "text": "ええ、私も一緒に行けません。"},
            {"speaker": "3番", "text": "はい、鈴木さんも断りましたね。"}
        ],
        "answer": "1",
        "explanation": "誘いに対するやんわりとした断りです。理由（用事）を添えて断る1番が最も自然。2番は「ええ(Yes)」と肯定しながら「行けない」と矛盾。3番はそもそも自分が鈴木さんとして誘われているのに他人事に聞こえます。",
        "english": "(Male) Suzuki-san, won't you come with us to the drinking party today?\n1. I'm sorry, I have some errands today.\n2. Yes, I can't go with you either.\n3. Yes, Suzuki-san also refused, didn't he."
    },
    {
        "id": "n3_listen_quick_custom_037",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "ええっと、明日の会議は午後3時からで間違いないですよね。"},
            {"speaker": "1番", "text": "はい、3時からに変更してください。"},
            {"speaker": "2番", "text": "いいえ、2時からだそうですよ。"},
            {"speaker": "3番", "text": "はい、3時からではありません。"}
        ],
        "answer": "2",
        "explanation": "予定の確認に対する応答です。「間違いないですよね？」に対して「いいえ」と訂正する2番が正解。1番は確認に対して唐突に変更の命令。3番は「はい」と肯定しつつ「3時ではない」と矛盾しています。",
        "english": "(Female) Um, there's no mistake that tomorrow's meeting is from 3 PM, right?\n1. Yes, please change it to 3 PM.\n2. No, I heard it's from 2 PM.\n3. Yes, it is not from 3 PM."
    },
    {
        "id": "n3_listen_quick_custom_038",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "山田さん、顔色が悪いけど、少し横になったら？"},
            {"speaker": "1番", "text": "ええ、顔色がとても悪いですね。"},
            {"speaker": "2番", "text": "そうね、少し休ませてもらうわ。"},
            {"speaker": "3番", "text": "いいえ、少し横になります。"}
        ],
        "answer": "2",
        "explanation": "心配からの提案（〜たら？）に対する応答。提案を受け入れて休む2番が自然。1番は自分の顔色が悪いと言われたのに、相手のことのようにオウム返し。3番は「いいえ」と断りつつ「横になる」と矛盾。",
        "english": "(Male) Yamada-san, you look pale, how about you lie down for a bit?\n1. Yes, your complexion is very bad.\n2. Yes, I'll take a short rest.\n3. No, I will lie down for a bit."
    },
    {
        "id": "n3_listen_quick_custom_039",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "今日は午後から寒くなるらしいから、上着を持っていった方がいいよ。"},
            {"speaker": "1番", "text": "うん、そうするよ。ありがとう。"},
            {"speaker": "2番", "text": "はい、持っていかない方がいいですね。"},
            {"speaker": "3番", "text": "いいえ、上着を持っていきます。"}
        ],
        "answer": "1",
        "explanation": "助言（〜した方がいい）に対する応答。これに同意して感謝する1番が正解。2番は「はい」といいつつ助言と逆の行動をとる矛盾。3番は「いいえ」といいつつ助言通りの行動をとる矛盾。",
        "english": "(Female) It seems like it's going to get cold from the afternoon today, so you'd better bring a jacket.\n1. Yeah, I'll do that. Thanks.\n2. Yes, it's better not to bring one.\n3. No, I will bring a jacket."
    },
    {
        "id": "n3_listen_quick_custom_040",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の店員", "text": "こちらのランチセットには、お飲み物がつきますが。"},
            {"speaker": "1番", "text": "じゃあ、ホットコーヒーをお願いします。"},
            {"speaker": "2番", "text": "はい、飲み物がつきました。"},
            {"speaker": "3番", "text": "いいえ、ランチセットをお願いします。"}
        ],
        "answer": "1",
        "explanation": "接客時、「飲み物がつきますが（何にしますか）」という暗黙の問いかけです。飲み物を指定する1番が正解。2番は「ついた」と過去形になっており不自然。3番はすでにランチセットを頼んでいる文脈に噛み合いません。",
        "english": "(Male Clerk) This lunch set comes with a drink, so...\n1. Then, I'd like a hot coffee please.\n2. Yes, a drink came with it.\n3. No, I'll have the lunch set please."
    }
]

data.extend(new_questions)

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print(f"Added Q32-Q40. Total items now: {len(data)}")
