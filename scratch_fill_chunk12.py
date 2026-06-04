import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

new_questions = [
    {
        "id": "n3_listen_quick_custom_041",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "もう、遅いよ！30分も待ったんだからね。"},
            {"speaker": "1番", "text": "ごめん、電車が遅れちゃって。"},
            {"speaker": "2番", "text": "いいえ、30分も待ちません。"},
            {"speaker": "3番", "text": "はい、本当に遅いですね。"}
        ],
        "answer": "1",
        "explanation": "遅刻に対する非難への応答です。謝りながら理由を説明する1番が自然。2番は被害者側であるかのような否定。3番は自分が遅刻したのに他人事のように相槌を打っており不自然です。",
        "english": "(Female) Jeez, you're late! I waited for 30 minutes, you know.\n1. Sorry, the train was delayed.\n2. No, I won't wait for 30 minutes.\n3. Yes, you are really late."
    },
    {
        "id": "n3_listen_quick_custom_042",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "ごめん、今日ちょっと財布忘れちゃって。千円貸してくれない？"},
            {"speaker": "1番", "text": "はい、ごちそうさまでした。"},
            {"speaker": "2番", "text": "いいよ。明日絶対返してよ。"},
            {"speaker": "3番", "text": "いいえ、千円借りないでください。"}
        ],
        "answer": "2",
        "explanation": "お金を貸してほしいという依頼への応答です。承諾して条件を出す2番が正解。1番はご飯をごちそうになった時の言葉で脈絡がありません。3番は自分の意志ではなく相手に「借りないで命令」しており不自然です。",
        "english": "(Male) Sorry, I forgot my wallet today. Could you lend me 1,000 yen?\n1. Yes, thank you for the meal.\n2. Sure. Make sure you definitely pay it back tomorrow.\n3. No, please do not borrow 1,000 yen."
    },
    {
        "id": "n3_listen_quick_custom_043",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "ああ、やっとレポートが終わった！これで安心だわ。"},
            {"speaker": "1番", "text": "本当にお疲れ様。頑張ったね。"},
            {"speaker": "2番", "text": "いいえ、まだ終わっていませんよ。"},
            {"speaker": "3番", "text": "ええ、安心しないでください。"}
        ],
        "answer": "1",
        "explanation": "作業完了による安心感への共感・ねぎらいです。「お疲れ様」とねぎらう1番が正解。2番は本人が終わったと言っているのに否定。3番は安心している相手に「安心するな」と謎の命令をしています。",
        "english": "(Female) Ahh, I finally finished the report! I feel relieved now.\n1. Really, good job. You worked hard.\n2. No, you haven't finished yet.\n3. Yes, please do not feel relieved."
    },
    {
        "id": "n3_listen_quick_custom_044",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "お世話になっております。山田課長はいらっしゃいますか？"},
            {"speaker": "1番", "text": "はい、山田課長はいらっしゃいます。"},
            {"speaker": "2番", "text": "申し訳ありません。山田はあいにく席を外しております。"},
            {"speaker": "3番", "text": "いいえ、課長の山田ではありません。"}
        ],
        "answer": "2",
        "explanation": "社外からの電話に対する、自社の人間の所在の返答。身内（山田）には役職（課長）を付けず呼び捨てにし、謙譲語を使うのがビジネスマナーなので2番が正解。1番は身内に「課長」「いらっしゃいます（尊敬語）」を使っており典型的な敬語エラーです。",
        "english": "(Male) Thank you for your continued support. Is Section Manager Yamada there?\n1. Yes, Section Manager Yamada is here. (Honorific error)\n2. I am very sorry. Yamada is unfortunately away from his desk.\n3. No, this is not Section Manager Yamada."
    },
    {
        "id": "n3_listen_quick_custom_045",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "コーヒーか紅茶、どちらになさいますか。"},
            {"speaker": "1番", "text": "はい、どちらにしましょうか。"},
            {"speaker": "2番", "text": "じゃあ、コーヒーをお願いします。"},
            {"speaker": "3番", "text": "いいえ、コーヒーか紅茶ですね。"}
        ],
        "answer": "2",
        "explanation": "二者択一の質問（AかBか）に対する応答です。コーヒーを選ぶ2番が正解。二択の質問に対し、1番や3番のように「はい／いいえ」で答えたりオウム返しするのは不完全なコミュニケーションです。",
        "english": "(Female) Would you like coffee or tea?\n1. Yes, which shall we have.\n2. Then, I'd like coffee please.\n3. No, it's coffee or tea."
    },
    {
        "id": "n3_listen_quick_custom_046",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "明日の会社説明会、やっぱりスーツで行ったほうがいいかな？"},
            {"speaker": "1番", "text": "いいえ、スーツで行ったほうがいいよ。"},
            {"speaker": "2番", "text": "ううん、私服でも大丈夫みたいだよ。"},
            {"speaker": "3番", "text": "はい、スーツで行かないでください。"}
        ],
        "answer": "2",
        "explanation": "助言や確認を求める質問への適切な回答です。「私服でも大丈夫」と回答した2番が正解。1番は「いいえ（否定）」と「スーツで行ったほうがいい（肯定）」が矛盾。3番は「はい（肯定）」と「行かないで（禁止・否定）」が矛盾。",
        "english": "(Male) For tomorrow's company information session, I wonder if it's better to go in a suit after all?\n1. No, it's better to go in a suit.\n2. No, it seems like casual clothes are fine too.\n3. Yes, please do not go in a suit."
    },
    {
        "id": "n3_listen_quick_custom_047",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "本日は、貴重なお時間をいただきありがとうございます。"},
            {"speaker": "1番", "text": "ええ、とても貴重なお時間でした。"},
            {"speaker": "2番", "text": "こちらこそ、本日はよろしくお願いします。"},
            {"speaker": "3番", "text": "はい、また私の時間をあげます。"}
        ],
        "answer": "2",
        "explanation": "ビジネスでの面談始めのお礼に対する受け答えです。「こちらこそ」と返す2番が最も自然。1番や3番は自分が相手のために時間を「割いてやった」という横柄な態度になり、大きく文脈を外れます。",
        "english": "(Male) Thank you for giving us your precious time today.\n1. Yes, it was a very precious time.\n2. The pleasure is mine, I look forward to working with you today.\n3. Yes, I will give you my time again."
    },
    {
        "id": "n3_listen_quick_custom_048",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "すみません、今おっしゃったこと、もう一度教えていただけませんか。"},
            {"speaker": "1番", "text": "ええ、さっき一度言いましたから。"},
            {"speaker": "2番", "text": "もちろんです。どこが分かりませんでしたか。"},
            {"speaker": "3番", "text": "いいえ、もう一度教えてください。"}
        ],
        "answer": "2",
        "explanation": "聞き返し、再説明の依頼への受け答えです。「もちろんです」と快諾する2番が正解。1番は「ええ（Yes）」と言いながら実質的に断っており不自然で失礼。3番は自分が言ったことなのに「教えてください」と立場が逆転しています。",
        "english": "(Female) Excuse me, could you please tell me what you just said one more time?\n1. Yes, because I just said it once.\n2. Of course. What part didn't you understand?\n3. No, please tell me one more time."
    },
    {
        "id": "n3_listen_quick_custom_049",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "男の人", "text": "そろそろ時間だし、帰ろうか。"},
            {"speaker": "1番", "text": "ええ、やっと着いたね。"},
            {"speaker": "2番", "text": "うん、また明日ね。"},
            {"speaker": "3番", "text": "いいえ、そろそろ帰ります。"}
        ],
        "answer": "2",
        "explanation": "帰宅の打診へのあいさつです。同意して別れを告げる2番が正解。1番は帰る時間なのに「到着した」と言っており矛盾。3番は「いいえ」と否定しつつ「帰ります」と続けており、完全な論理矛盾です。",
        "english": "(Male) It's about time, shall we go home?\n1. Yeah, we finally arrived.\n2. Yeah, see you tomorrow.\n3. No, I will go home soon."
    },
    {
        "id": "n3_listen_quick_custom_050",
        "type": "listening_quick_response",
        "course": "jlpt_n3",
        "script": [
            {"speaker": "女の人", "text": "ケーキ買ってきたんだけど、食べる？"},
            {"speaker": "1番", "text": "わあ、ありがとう！ちょうど甘いものが食べたかったんだ。"},
            {"speaker": "2番", "text": "いいえ、ケーキを買ってきません。"},
            {"speaker": "3番", "text": "はい、食べないでおきましょう。"}
        ],
        "answer": "1",
        "explanation": "食べ物の差し入れ・勧誘に対する反応です。喜んで受け入れる1番が正解。2番は「買ってきた」と言われているのに、相手に「買ってこない」と未来・習慣の否定をしており不自然。3番は「はい」と肯定しつつ「食べない」と矛盾。",
        "english": "(Female) I bought some cake, do you want to eat some?\n1. Wow, thank you! I was just craving something sweet.\n2. No, I will not buy cake.\n3. Yes, let's not eat it."
    }
]

data.extend(new_questions)

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print(f"Added Q41-Q50. Total items now: {len(data)}")
