import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    # Fix Q20 based on user request
    "n3_listen_quick_custom_020": {
        "script": [
            {"speaker": "女の人", "text": "これ、北海道のお土産です。よかったら皆さんで召し上がってください。"},
            {"speaker": "1番", "text": "わあ、ありがとうございます。いただきます。"},
            {"speaker": "2番", "text": "ええ、後で私が召し上がります。"}, # Perfect Keigo mismatch trap
            {"speaker": "3番", "text": "はい、どうぞ召し上がってください。"}
        ]
    },

    # Chunk 9 (Q25-Q28)
    "n3_listen_quick_custom_025": {
        "script": [
            {"speaker": "男の人", "text": "あ、ごめんなさい！お借りした本、少し破ってしまったんです。"},
            {"speaker": "1番", "text": "ええ、破っていないから大丈夫ですよ。"},
            {"speaker": "2番", "text": "あら。でも、読めるなら気にしないで。"},
            {"speaker": "3番", "text": "いいえ、とても綺麗に読みましたね。"}
        ],
        "answer": "2",
        "explanation": "謝罪に対する許しの表現です。「気にしないで」と許容する2番が正解。1番は本人が破ったと言っているのに「破っていない」と事実を否定。3番は本が破れたのに「綺麗」と言っており矛盾。",
        "english": "(Male) Ah, I'm sorry! I accidentally tore the book I borrowed from you a little bit.\n1. Yes, you didn't tear it so it's okay.\n2. Oh. But if it's still readable, don't worry about it.\n3. No, you read it very cleanly."
    },
    "n3_listen_quick_custom_026": {
        "script": [
            {"speaker": "女の人", "text": "お客さん、傘をお忘れですよ！"},
            {"speaker": "1番", "text": "あ、すみません。気づきませんでした。"},
            {"speaker": "2番", "text": "いいえ、まだ忘れません。"},
            {"speaker": "3番", "text": "はい、どうぞ忘れてください。"}
        ],
        "answer": "1",
        "explanation": "忘れ物の指摘に対する応答です。謝って受け取る1番が自然です。2番は「これから忘れない」という未来の話になっており不自然。3番は相手に忘れるよう命令する文法エラーです。",
        "english": "(Female) Customer, you forgot your umbrella!\n1. Ah, excuse me. I didn't notice.\n2. No, I won't forget it yet.\n3. Yes, please go ahead and forget it."
    },
    "n3_listen_quick_custom_027": {
        "script": [
            {"speaker": "男の人", "text": "今週の土曜日、みんなで映画を見に行くんだけど、一緒にどう？"},
            {"speaker": "1番", "text": "いいね！でも、土曜日はちょっと予定があって。"},
            {"speaker": "2番", "text": "うん、私も一緒に行かないよ。"},
            {"speaker": "3番", "text": "そうだね、土曜日は暇だったから。"}
        ],
        "answer": "1",
        "explanation": "誘いに対するやんわりとした断りです。誘いを肯定しつつ予定を理由に断る1番が自然。2番は「うん」と肯定しつつ「行かないよ」と矛盾。3番は未来の誘いに対して過去形（暇だった）で答えており時制エラーです。",
        "english": "(Male) We're all going to see a movie this Saturday, would you like to join us?\n1. Sounds good! But I have some plans on Saturday.\n2. Yeah, I won't go with you either.\n3. Right, because I was free on Saturday."
    },
    "n3_listen_quick_custom_028": {
        "script": [
            {"speaker": "女の人", "text": "すみません、このコピー機、どうやって両面コピーするんでしょうか。"},
            {"speaker": "1番", "text": "いいえ、コピー機はあちらです。"},
            {"speaker": "2番", "text": "このボタンを押してから、スタートを押せばできますよ。"},
            {"speaker": "3番", "text": "はい、コピーするんでしょうか。"}
        ],
        "answer": "2",
        "explanation": "方法の手順（どうやって）を尋ねる質問です。「〜すればできる」と解決策を提示する2番が正解。1番は「How」ではなく場所（Where）を答えています。3番は質問をオウム返ししており会話になりません。",
        "english": "(Female) Excuse me, how do I make double-sided copies on this machine?\n1. No, the copy machine is over there.\n2. If you press this button and then press start, it will do it.\n3. Yes, will you make copies?"
    },

    # Chunk 10 (Q29-Q31)
    "n3_listen_quick_custom_029": {
        "script": [
            {"speaker": "男の店員", "text": "ご注文の品は、以上でよろしかったでしょうか。"},
            {"speaker": "1番", "text": "はい、以上でよろしかったですよ。"},
            {"speaker": "2番", "text": "はい、それで全部です。"},
            {"speaker": "3番", "text": "いいえ、以上でよろしいです。"}
        ],
        "answer": "2",
        "explanation": "接客時特有のフレーズ「よろしかったでしょうか」に対する客側の応答です。「それで全部だ」と認める2番が自然。1番は客側が店員に過去形の接客用語をオウム返ししており不自然（バイト敬語の乱用エラー）。3番は「いいえ」と打ち消しつつ「よろしい」と矛盾。",
        "english": "(Male Clerk) Would that be all for your order?\n1. Yes, that would be all for it.\n2. Yes, that is everything.\n3. No, that is fine."
    },
    "n3_listen_quick_custom_030": {
        "script": [
            {"speaker": "男の部下", "text": "課長、今夜もしお時間がございましたら、一杯いかがですか。"},
            {"speaker": "1番", "text": "ええ、時間がないから行こうか。"},
            {"speaker": "2番", "text": "ごめん、今日は用事があるからまた誘って。"},
            {"speaker": "3番", "text": "いいえ、一杯いかがですか。"}
        ],
        "answer": "2",
        "explanation": "目下から目上への誘いに対する、目上からの断りです。「用事があるからまた今度」という2番が自然。1番は「時間がないから行く」と論理破綻。3番は自分のセリフをそのままオウム返ししています。",
        "english": "(Male Subordinate) Section Chief, if you have time tonight, how about a drink?\n1. Yes, since I have no time, let's go.\n2. Sorry, I have errands today so please invite me again.\n3. No, how about a drink?"
    },
    "n3_listen_quick_custom_031": {
        "script": [
            {"speaker": "女の部下", "text": "すみません、少し熱があるので、今日は早退させていただきたいんですが。"},
            {"speaker": "1番", "text": "無理しないで、早く帰って休んで。"},
            {"speaker": "2番", "text": "いいえ、とても元気そうですね。"},
            {"speaker": "3番", "text": "はい、私が早退します。"}
        ],
        "answer": "1",
        "explanation": "早退の許可（させていただきたい）に対する上司の応答です。「無理せず休んで」と気遣う1番が正解。2番は本人が熱があると言っているのに「元気そう」と否定し許可を出さない理不尽な対応。3番は上司の手柄のように「私が早退する」と主語がすり替わっています。",
        "english": "(Female Subordinate) Excuse me, I have a slight fever, so I'd like to leave early today.\n1. Don't push yourself, go home early and rest.\n2. No, you look very healthy.\n3. Yes, I will leave early."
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

print("Updated Chunk 9 and 10.")
