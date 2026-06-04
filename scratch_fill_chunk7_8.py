import json, re

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL).group(1)
data_block = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block)

updates = {
    # Chunk 7
    "n3_listen_quick_custom_019": {
        "script": [
            {"speaker": "男の人", "text": "この前の資料づくり、手伝ってくれて本当に助かったよ。"},
            {"speaker": "1番", "text": "いいえ、とても助かりましたよ。"},
            {"speaker": "2番", "text": "ううん、こちらこそ勉強になったよ。"},
            {"speaker": "3番", "text": "ええ、手伝ってくれましたからね。"}
        ],
        "answer": "2",
        "explanation": "手伝ってくれたことへの感謝に対する応答です。「こちらこそ勉強になった」と謙遜する2番が正解。1番は自分が「助かった」と受け身のような形になり不自然。3番は自分が手伝ったのに「手伝ってくれた」と授受表現が逆転しています。",
        "english": "(Male) You really saved me by helping with creating those documents the other day.\n1. No, I was very much saved.\n2. No worries, I learned a lot myself.\n3. Yes, because you helped me."
    },
    "n3_listen_quick_custom_020": {
        "script": [
            {"speaker": "女の人", "text": "これ、北海道のお土産です。よかったら皆さんで召し上がってください。"},
            {"speaker": "1番", "text": "わあ、ありがとうございます。いただきます。"},
            {"speaker": "2番", "text": "ええ、私が皆さんで召し上がります。"},
            {"speaker": "3番", "text": "はい、どうぞ召し上がってください。"}
        ],
        "answer": "1",
        "explanation": "お土産を渡された時の適切な応答です。「ありがとうございます。いただきます」と受け取る1番が正解。2番は自分自身の動作に尊敬語（召し上がる）を使っており文法エラー。3番は相手の言葉を繰り返しているだけで不自然です。",
        "english": "(Female) Here is a souvenir from Hokkaido. Please enjoy it with everyone if you'd like.\n1. Wow, thank you. We will enjoy it.\n2. Yes, I will honorably eat with everyone.\n3. Yes, please honorably eat it."
    },
    "n3_listen_quick_custom_021": {
        "script": [
            {"speaker": "女の人", "text": "さっきのスピーチ、すごく聞きやすくて素晴らしかったです！"},
            {"speaker": "1番", "text": "いえいえ、皆さんが真剣に聞いてくれたおかげです。"},
            {"speaker": "2番", "text": "はい、とても素晴らしいスピーチでしたよね。"},
            {"speaker": "3番", "text": "いいえ、誰も聞いてくれませんでした。"}
        ],
        "answer": "1",
        "explanation": "褒められた際の謙遜の表現です。「皆さんのおかげです」とへりくだる1番が一番自然です。2番は自分で「素晴らしいスピーチでした」と自画自賛しており不適切。3番は「いいえ」と否定しつつ不自然なネガティブ発言をしています。",
        "english": "(Female) Your speech earlier was very easy to listen to and wonderful!\n1. Not at all, it's thanks to everyone listening so seriously.\n2. Yes, it was a very wonderful speech, wasn't it.\n3. No, nobody listened to me."
    },

    # Chunk 8
    "n3_listen_quick_custom_022": {
        "script": [
            {"speaker": "女の人", "text": "お電話ありがとうございます。申し訳ありませんが、田中はただいま席を外しております。"},
            {"speaker": "1番", "text": "そうですか。じゃあ、また後でかけ直します。"},
            {"speaker": "2番", "text": "いいえ、席を外していませんよ。"},
            {"speaker": "3番", "text": "はい、田中さんは席を外します。"}
        ],
        "answer": "1",
        "explanation": "電話口での「不在である」という伝達に対する応答です。「またかけ直す」という1番が正解。2番は受付の言葉を否定しており論理破綻。3番は現在の状態ではなく未来形になっており不自然です。",
        "english": "(Female Receptionist) Thank you for calling. I'm sorry, but Tanaka is away from his desk right now.\n1. I see. Then I will call back later.\n2. No, he is not away from his desk.\n3. Yes, Tanaka will leave his desk."
    },
    "n3_listen_quick_custom_023": {
        "script": [
            {"speaker": "男の人", "text": "明日の打ち合わせですが、1時間ほど遅らせていただくことは可能でしょうか。"},
            {"speaker": "1番", "text": "ええ、1時間も早くなるんですか。"},
            {"speaker": "2番", "text": "いいえ、明日の打ち合わせは可能です。"},
            {"speaker": "3番", "text": "そうですね、では午後2時からに変更しましょう。"}
        ],
        "answer": "3",
        "explanation": "スケジュールの変更（遅らせる）の打診への応答です。「変更しましょう」と応じている3番が正解。1番は「遅らせる（delay）」を「早くなる」と勘違い。2番は「いいえ」と断りつつ「可能」と続けており矛盾しています。",
        "english": "(Male) Regarding tomorrow's meeting, would it be possible to delay it by about an hour?\n1. Yes, will it be a whole hour earlier?\n2. No, tomorrow's meeting is possible.\n3. I see, then let's change it to 2 PM."
    },
    "n3_listen_quick_custom_024": {
        "script": [
            {"speaker": "男の人", "text": "もしよろしければ、戻られましたら折り返しお電話をいただけますか。"},
            {"speaker": "1番", "text": "はい、戻る予定はありません。"},
            {"speaker": "2番", "text": "かしこまりました。そのようにお伝えします。"},
            {"speaker": "3番", "text": "いいえ、折り返し電話してください。"}
        ],
        "answer": "2",
        "explanation": "不在時の伝言（戻ったら電話がほしい）への応答です。「伝達する（伝える）」と承諾した2番が正解。1番は「はい」と肯定しながら「予定はない」と矛盾。3番は「いいえ」と断りつつ、相手側に電話するよう求めておりチグハグです。",
        "english": "(Male) If it's alright, could you have him call me back when he returns?\n1. Yes, he has no plans to return.\n2. Understood. I will pass on that message.\n3. No, please call back."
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

print("Updated Chunk 7 and 8.")
