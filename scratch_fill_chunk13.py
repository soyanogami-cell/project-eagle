import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

new_questions = [
    {
        "id": "n3_listen_quick_custom_051",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "課長、先ほどの会議の資料ですが、机の上に置かせていただきました。"},
            {"speaker": "1番", "text": "うん、ありがとう。後で読んでおくよ。"},
            {"speaker": "2番", "text": "いいえ、課長ではありません。"},
            {"speaker": "3番", "text": "はい、机の上に置いてくださいますね。"}
        ],
        "answer": "1",
        "explanation": "部下からの丁寧な報告に対する上司の返答です。「ありがとう」と感謝を伝える1番が正解。2番は急に自分が課長であることを否定する文脈破綻。3番はすでに置いたのに未来形＋相手の動作なのに尊敬語エラーで不正解。",
        "english": "(Male) Section Manager, regarding the materials from the earlier meeting, I've placed them on your desk.\n1. Yeah, thanks. I'll read them later.\n2. No, I am not the section manager.\n3. Yes, you will kindly place them on the desk."
    },
    {
        "id": "n3_listen_quick_custom_052",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "すみません、たいへん失礼ですが、お名前は何とおっしゃいましたっけ。"},
            {"speaker": "1番", "text": "はい、まだ何も言っていませんよ。"},
            {"speaker": "2番", "text": "ああ、経理部の田中です。"},
            {"speaker": "3番", "text": "いいえ、何とおっしゃいましたか。"}
        ],
        "answer": "2",
        "explanation": "相手の名前を忘れてしまった時の丁寧な聞き返しです。名前を名乗る2番が正解。1番は「おっしゃる」を単なる「言う」の意味に捉えて反論しており失礼。3番は質問をオウム返ししておりコミュニケーションエラーです。",
        "english": "(Female) Excuse me, it's very rude of me, but what did you say your name was again?\n1. Yes, I haven't said anything yet.\n2. Ah, I'm Tanaka from the accounting department.\n3. No, what did you say?"
    },
    {
        "id": "n3_listen_quick_custom_053",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の店員", "text": "お客様、申し訳ありませんが、店内での撮影はご遠慮いただいております。"},
            {"speaker": "1番", "text": "あ、すみません。すぐに消しますね。"},
            {"speaker": "2番", "text": "はい、遠慮せずにどんどん撮影します。"},
            {"speaker": "3番", "text": "いいえ、撮影をご遠慮ください。"}
        ],
        "answer": "1",
        "explanation": "「ご遠慮ください（＝しないで下さい）」という婉曲的な禁止に対する反応です。謝罪と対処をする1番が正解。2番は「遠慮する」の意味を履き違えています。3番は注意された側が注意をやり返しており不適切です。",
        "english": "(Female Clerk) Customer, I'm sorry but we ask that you refrain from taking photos inside the store.\n1. Oh, I'm sorry. I'll delete them right away.\n2. Yes, I will take lots of photos without holding back.\n3. No, please refrain from taking photos."
    },
    {
        "id": "n3_listen_quick_custom_054",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "田中さん、学校を卒業した後は国に帰るつもりですか。"},
            {"speaker": "1番", "text": "はい、卒業したばかりです。"},
            {"speaker": "2番", "text": "いいえ、日本で就職しようと思っています。"},
            {"speaker": "3番", "text": "いいえ、国に帰るつもりです。"}
        ],
        "answer": "2",
        "explanation": "卒業後の進路予定に対する質問。帰国を否定して日本での就職を答える2番が自然。1番は未来の「つもり」を聞かれているのに過去の事実を答えています。3番は「いいえ」と否定しながら「帰るつもり」と同調しており矛盾です。",
        "english": "(Male) Tanaka-san, after graduating from school, do you plan to return to your country?\n1. Yes, I just graduated.\n2. No, I'm planning to get a job in Japan.\n3. No, I intend to return to my country."
    },
    {
        "id": "n3_listen_quick_custom_055",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "えっ、この山の資料、全部今日中にコピーするんですか？"},
            {"speaker": "1番", "text": "うん、急ぎだから手伝ってくれると助かるな。"},
            {"speaker": "2番", "text": "はい、今日中には絶対に終わりません。"},
            {"speaker": "3番", "text": "いいえ、まだコピーしませんでした。"}
        ],
        "answer": "1",
        "explanation": "量に対する驚きを含む確認への応答です。事実を認めて手伝いを頼む1番が正解。2番は「はい（＝今日中にする）」と言いつつ「終わらない」と自己矛盾。3番は未来の予定について聞かれているのに過去形で答えています。",
        "english": "(Female) Eh, are we really going to copy this entire mountain of documents by today?\n1. Yeah, it's urgent so it would help me if you could assist.\n2. Yes, it will absolutely not be finished by today.\n3. No, I didn't copy it yet."
    },
    {
        "id": "n3_listen_quick_custom_056",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "お先に失礼します。"},
            {"speaker": "1番", "text": "ごちそうさまでした。"},
            {"speaker": "2番", "text": "お疲れ様でした。"},
            {"speaker": "3番", "text": "お大事にしてください。"}
        ],
        "answer": "2",
        "explanation": "定番の挨拶問題。「お先に〜」で先に帰る人に対しては、「お疲れ様でした」と返すのが日本のビジネスの定型句です。他はシチュエーションが全く異なります。",
        "english": "(Male) Excuse me for leaving ahead of you.\n1. Thank you for the meal.\n2. Thank you for your hard work.\n3. Please take care of yourself (get well soon)."
    },
    {
        "id": "n3_listen_quick_custom_057",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "明日のお花見、もし雨が降ったらどうする？"},
            {"speaker": "1番", "text": "うん、雨が降ったね。"},
            {"speaker": "2番", "text": "その時は中止にしよう。"},
            {"speaker": "3番", "text": "いいえ、雨は決して降りません。"}
        ],
        "answer": "2",
        "explanation": "条件（〜たら）の問いかけへの応答です。「その時（＝雨が降った時）は中止にする」と代替案を出す2番が正解。1番は未来のことに対してすでに完了した過去形。3番はどうするのかという質問に答えておらず意味不明です。",
        "english": "(Female) For tomorrow's cherry blossom viewing, what should we do if it rains?\n1. Yeah, it rained didn't it.\n2. If that happens, let's cancel it.\n3. No, it will absolutely not rain."
    },
    {
        "id": "n3_listen_quick_custom_058",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "山田さん、日本に来た時より日本語がずいぶん上手になりましたね。"},
            {"speaker": "1番", "text": "いえいえ、まだまだ勉強中ですよ。"},
            {"speaker": "2番", "text": "はい、とても上手になりましたね。"},
            {"speaker": "3番", "text": "いいえ、もっと日本に来てくださいね。"}
        ],
        "answer": "1",
        "explanation": "能力を褒められた時の謙遜の返しです。まだ未熟であるという態度を示す1番が最も自然。2番は相手の言葉を繰り返して威張っているように見えます。3番は文脈が噛み合っていません。",
        "english": "(Male) Yamada-san, your Japanese has become much better than when you first came to Japan.\n1. No, no, I am still in the middle of studying.\n2. Yes, you have become very good, haven't you.\n3. No, please come to Japan more."
    },
    {
        "id": "n3_listen_quick_custom_059",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "もう！最近全然連絡くれなかったじゃない。どうしてたの？"},
            {"speaker": "1番", "text": "ごめん、仕事が忙しくて余裕がなかったんだ。"},
            {"speaker": "2番", "text": "いいえ、全然連絡をくれませんでしたね。"},
            {"speaker": "3番", "text": "はい、どうしていましたか。"}
        ],
        "answer": "1",
        "explanation": "親しい間柄での非難と質問に対する弁明です。謝りながら事情を説明する1番が自然。2番は「自分が連絡をしなかった」ことを指摘されているのに、相手が連絡をくれなかったと逆の立場になっています。3番は相手の質問のオウム返しです。",
        "english": "(Female) Jeez! You haven't contacted me at all lately. What have you been up to?\n1. Sorry, I was so busy with work I didn't have any free time.\n2. No, you didn't contact me at all.\n3. Yes, what had you been up to?"
    },
    {
        "id": "n3_listen_quick_custom_060",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の店員", "text": "お待たせいたしました。こちらのご注文でよろしいでしょうか。"},
            {"speaker": "1番", "text": "ええ、それでお願いします。"},
            {"speaker": "2番", "text": "はい、お待たせいたしましたね。"},
            {"speaker": "3番", "text": "いいえ、以上でよろしいです。"}
        ],
        "answer": "1",
        "explanation": "接客時での注文の最終確認への応答です。「それでお願い」と承認する1番が正解。2番は店員の挨拶をそのままオウム返ししており異常。3番は「いいえ（No）」と打ち消しておきながら「よろしい（OK）」と自己矛盾しています。",
        "english": "(Male Clerk) Sorry to keep you waiting. Is this correct for your order?\n1. Yes, please proceed with that.\n2. Yes, you kept me waiting, didn't you.\n3. No, that is fine."
    }
]

data.extend(new_questions)

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print(f"Added Q51-Q60. Total items now: {len(data)}")
