import os, json, base64, urllib.request, subprocess, time

OUT_DIR = './frontend/public/assets/audio/n5_mock1'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

# ━━━━━━━━━━━━━ Voice Casting ━━━━━━━━━━━━━
VOICE_MAP = {
    "女の人":   "ja-JP-Chirp3-HD-Aoede",
    "男の人":   "ja-JP-Chirp3-HD-Puck",
    "男の先生": "ja-JP-Chirp3-HD-Charon",
    "女の先生": "ja-JP-Chirp3-HD-Kore",
    "男の子":   "ja-JP-Chirp3-HD-Fenrir",
    "女の学生": "ja-JP-Chirp3-HD-Leda",
    "男の学生": "ja-JP-Chirp3-HD-Enceladus",
}
NARRATOR_VOICE = "ja-JP-Neural2-B"

def get_voice(speaker):
    return VOICE_MAP.get(speaker, "ja-JP-Chirp3-HD-Puck")

# ━━━━━━━━━━━━━ TTS Functions ━━━━━━━━━━━━━
def cloud_tts_neural(text, rate=0.85, is_end=False, retries=5):
    """Neural2-B narrator with SSML support"""
    if is_end:
        ssml = f'<speak><prosody rate="{rate}"><break time="2s"/>{text}</prosody></speak>'
    else:
        ssml = f'<speak><prosody rate="{rate}"><break time="1s"/>{text}<break time="1s"/></prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': NARRATOR_VOICE},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 48000}
    }
    for attempt in range(retries):
        try:
            req = urllib.request.Request(TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            wait = min((attempt + 1) * 5, 30)
            print(f"    [Neural2 Error] {e}, retry in {wait}s...")
            time.sleep(wait)
    raise Exception("Neural2 TTS failed")

def chirp3_hd_tts(text, voice_name, retries=5):
    """Chirp 3: HD voice (text only, no SSML)"""
    # Replace full-width number prefixes with hiragana to prevent misreading
    text = text.replace('１。', 'いち。').replace('２。', 'に。').replace('３。', 'さん。').replace('４。', 'よん。')
    payload = {
        'input': {'text': text},
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 48000}
    }
    for attempt in range(retries):
        try:
            req = urllib.request.Request(TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            wait = min((attempt + 1) * 5, 30)
            print(f"    [Chirp3 Error] {e}, retry in {wait}s...")
            time.sleep(wait)
    raise Exception(f"Chirp3 HD TTS failed for {voice_name}")

def make_silence(duration_ms, path):
    """Generate silence MP3 using ffmpeg"""
    subprocess.run([FFMPEG, '-y', '-f', 'lavfi', '-i', f'anullsrc=r=48000:cl=mono',
                    '-t', str(duration_ms/1000), '-codec:a', 'libmp3lame', '-b:a', '128k', path],
                   capture_output=True)

# ━━━━━━━━━━━━━ Task Data (24 questions) ━━━━━━━━━━━━━
TASKS = [
    {"id": "n5_mock1_l_01", "type": "listening_task", "taskLabel": "課題理解",
     "question": "男の人と女の人が 話しています。男の人は このあと、何を しますか。",
     "lines": [
         {"speaker": "女の人", "text": "山田さん、すみませんが、この 手紙を 出してきて くれませんか。"},
         {"speaker": "男の人", "text": "はい、わかりました。郵便局へ 行きますか。"},
         {"speaker": "女の人", "text": "いいえ、あの 角の ポストに 入れてください。"},
         {"speaker": "男の人", "text": "はい。切手は はりますか。"},
         {"speaker": "女の人", "text": "もう はってありますから、そのまま 入れてください。"},
         {"speaker": "男の人", "text": "わかりました。"}]},
    {"id": "n5_mock1_l_02", "type": "listening_task", "taskLabel": "課題理解",
     "question": "先生が 学生に 話しています。学生は あした、何時に どこへ 来ますか。",
     "lines": [
         {"speaker": "男の先生", "text": "みなさん、あしたは 工場へ 見学に 行きます。朝 ８時半に 学校の 門の 前に 集まってください。"},
         {"speaker": "男の先生", "text": "９時の バスに 乗りますから、遅れないで くださいね。"},
         {"speaker": "男の先生", "text": "教室では ありませんよ。門の 前です。"}]},
    {"id": "n5_mock1_l_03", "type": "listening_task", "taskLabel": "課題理解",
     "question": "病院で 男の人と 女の人が 話しています。男の人は いつ くすりを 飲みますか。",
     "lines": [
         {"speaker": "女の人", "text": "この くすりは １日に ３回、ごはんの あとに 飲んでください。"},
         {"speaker": "男の人", "text": "はい。朝と 昼と 夜の ごはんの あとですね。"},
         {"speaker": "女の人", "text": "あ、すみません。朝と 夜だけです。昼は 飲まないで ください。"},
         {"speaker": "男の人", "text": "わかりました。朝と 夜ですね。"}]},
    {"id": "n5_mock1_l_04", "type": "listening_task", "taskLabel": "課題理解",
     "question": "男の人と 女の人が 話しています。女の人は どの ケーキを 買いますか。",
     "lines": [
         {"speaker": "男の人", "text": "すみません、この ケーキを ３つ ください。"},
         {"speaker": "女の人", "text": "わたしも 買いたいです。ええと、いちごの ケーキと チョコレートの ケーキが ありますね。"},
         {"speaker": "男の人", "text": "いちごの ケーキは ひとつ 400円で、チョコレートの ケーキは ひとつ 300円ですよ。"},
         {"speaker": "女の人", "text": "じゃあ、わたしは チョコレートの ケーキを ふたつ お願いします。"}]},
    {"id": "n5_mock1_l_05", "type": "listening_task", "taskLabel": "課題理解",
     "question": "お母さんと 男の子が 話しています。男の子は まず、何を しますか。",
     "lines": [
         {"speaker": "女の人", "text": "たろうくん、ちょっと 手伝って くれる？"},
         {"speaker": "男の子", "text": "いいよ。お皿を 洗えばいい？"},
         {"speaker": "女の人", "text": "ううん、お皿は あとで いいから、先に テーブルを ふいて ちょうだい。"},
         {"speaker": "男の子", "text": "わかった。そのあと、お皿を 洗うね。"},
         {"speaker": "女の人", "text": "ありがとう。"}]},
    {"id": "n5_mock1_l_06", "type": "listening_task", "taskLabel": "課題理解",
     "question": "男の人と 女の人が 電話で 話しています。女の人は 何を 持って行きますか。",
     "lines": [
         {"speaker": "男の人", "text": "もしもし、あしたの パーティーだけど、飲み物は 僕が 買っていくね。"},
         {"speaker": "女の人", "text": "わかったわ。じゃあ、わたしは くだものを 買っていくわね。"},
         {"speaker": "男の人", "text": "あ、くだものは もう 田中さんが 買ってきてくれることになったんだ。だから、ケーキを お願いできる？"},
         {"speaker": "女の人", "text": "わかった。ケーキね。買っていくわ。"}]},
    {"id": "n5_mock1_l_07", "type": "listening_task", "taskLabel": "課題理解",
     "question": "会社で 女の人と 男の人が 話しています。男の人は いつ コピーを しますか。",
     "lines": [
         {"speaker": "女の人", "text": "すずきさん、この 会議の 資料、３０枚 コピーして くれませんか。"},
         {"speaker": "男の人", "text": "はい、いいですよ。会議は 今日の 午後３時から ですね。"},
         {"speaker": "女の人", "text": "ええ。でも、その前に わたしが 読みますから、お昼休みまでに お願いします。"},
         {"speaker": "男の人", "text": "わかりました。午前中に やっておきます。"}]},
    {"id": "n5_mock1_l_08_task", "type": "listening_task", "taskLabel": "課題理解",
     "question": "女の人と 男の人が 話しています。女の人は これから まず どこへ 行きますか。",
     "lines": [
         {"speaker": "女の人", "text": "すみません。図書館は この 近くに ありますか。"},
         {"speaker": "男の人", "text": "図書館ですか。ええ、ありますよ。この 道を まっすぐ 行って、右に 曲がると あります。"},
         {"speaker": "女の人", "text": "ありがとうございます。あ、でも その前に 銀行へ 行かなければ なりません。銀行は どこですか。"},
         {"speaker": "男の人", "text": "銀行は あの 駅の 隣に ありますよ。"},
         {"speaker": "女の人", "text": "そうですか。じゃあ、まず 銀行へ 行きます。ありがとうございます。"}]},
    # Task 2: ポイント理解 (6 questions)
    {"id": "n5_mock1_l_08", "type": "listening_point", "taskLabel": "ポイント理解",
     "question": "女の人と 男の人が 話しています。男の人は いつ デパートへ 行きますか。",
     "lines": [
         {"speaker": "女の人", "text": "あした、いっしょに デパートへ 行きませんか。"},
         {"speaker": "男の人", "text": "あしたですか。あしたは ちょっと 用事が あります。あさっては どうですか。"},
         {"speaker": "女の人", "text": "あさっての 日曜日は わたしが だめなんです。来週の 土曜日は どうですか。"},
         {"speaker": "男の人", "text": "来週の 土曜日ですね。はい、いいですよ。"}]},
    {"id": "n5_mock1_l_09", "type": "listening_point", "taskLabel": "ポイント理解",
     "question": "男の人と 女の人が 話しています。女の人の 誕生日は いつですか。",
     "lines": [
         {"speaker": "男の人", "text": "やまださん、誕生日は いつですか。"},
         {"speaker": "女の人", "text": "１２月 ５日です。"},
         {"speaker": "男の人", "text": "えっ、１２月 １５日ですか。わたしの 弟と 同じです。"},
         {"speaker": "女の人", "text": "いいえ、１５日 ではありません。５日です。"},
         {"speaker": "男の人", "text": "ああ、そうですか。"}]},
    {"id": "n5_mock1_l_10", "type": "listening_point", "taskLabel": "ポイント理解",
     "question": "先生と 学生が 話しています。学生は 何で 学校へ 来ますか。",
     "lines": [
         {"speaker": "男の先生", "text": "ワンさんは 毎日、どうやって 学校へ 来ますか。"},
         {"speaker": "女の学生", "text": "電車と バスで 来ます。"},
         {"speaker": "男の先生", "text": "時間は どのくらい かかりますか。"},
         {"speaker": "女の学生", "text": "電車で ３０分、バスで １５分 かかります。"},
         {"speaker": "男の先生", "text": "たいへんですね。"}]},
    {"id": "n5_mock1_l_11", "type": "listening_point", "taskLabel": "ポイント理解",
     "question": "男の人と 女の人が 話しています。男の人は 何が すきですか。",
     "lines": [
         {"speaker": "女の人", "text": "田中さんは、くだものが すきですか。"},
         {"speaker": "男の人", "text": "はい、すきです。"},
         {"speaker": "女の人", "text": "どんな くだものが すきですか。りんごですか、みかんですか。"},
         {"speaker": "男の人", "text": "りんごも みかんも すきですが、いちばん 好きなのは ぶどうです。"}]},
    {"id": "n5_mock1_l_12", "type": "listening_point", "taskLabel": "ポイント理解",
     "question": "女の人と 男の人が 話しています。男の人は 休みの 日に 何を しますか。",
     "lines": [
         {"speaker": "女の人", "text": "すずきさんは 休みの 日に 何を しますか。スポーツを しますか。"},
         {"speaker": "男の人", "text": "いいえ、スポーツは あまり しません。"},
         {"speaker": "女の人", "text": "じゃあ、本を 読みますか。"},
         {"speaker": "男の人", "text": "本も あまり 読みません。うちで 音楽を 聞きます。"},
         {"speaker": "女の人", "text": "そうですか。"}]},
    {"id": "n5_mock1_l_13", "type": "listening_point", "taskLabel": "ポイント理解",
     "question": "学生が 先生に 話しています。学生の 国は 今、何時ですか。",
     "lines": [
         {"speaker": "男の学生", "text": "先生、今 日本は 午後２時ですね。"},
         {"speaker": "女の先生", "text": "ええ、そうですよ。アリさんの 国は 今 何時ですか。"},
         {"speaker": "男の学生", "text": "わたしの 国は 日本より ４時間 遅いですから、午前１０時です。"},
         {"speaker": "女の先生", "text": "そうですか。朝ですね。"}]},
    # Task 3: 発話表現 (5 questions)
    {"id": "n5_mock1_l_14", "type": "listening_expression", "taskLabel": "発話表現",
     "question": "ごはんを 食べる 前に、何と 言いますか。",
     "lines": [
         {"speaker": "男の人", "text": "１。ごちそうさまでした。"},
         {"speaker": "男の人", "text": "２。いただきます。"},
         {"speaker": "男の人", "text": "３。いってきます。"}]},
    {"id": "n5_mock1_l_15", "type": "listening_expression", "taskLabel": "発話表現",
     "question": "先生の 部屋に 入ります。何と 言いますか。",
     "lines": [
         {"speaker": "女の学生", "text": "１。ごめんください。"},
         {"speaker": "女の学生", "text": "２。しつれいします。"},
         {"speaker": "女の学生", "text": "３。おねがいします。"}]},
    {"id": "n5_mock1_l_16", "type": "listening_expression", "taskLabel": "発話表現",
     "question": "朝、友だちに 会いました。何と 言いますか。",
     "lines": [
         {"speaker": "男の子", "text": "１。おはよう。"},
         {"speaker": "男の子", "text": "２。こんばんは。"},
         {"speaker": "男の子", "text": "３。おやすみ。"}]},
    {"id": "n5_mock1_l_17", "type": "listening_expression", "taskLabel": "発話表現",
     "question": "友だちの えんぴつを 借りたいです。何と 言いますか。",
     "lines": [
         {"speaker": "女の人", "text": "１。えんぴつを 借りてください。"},
         {"speaker": "女の人", "text": "２。えんぴつを 貸しても いいですか。"},
         {"speaker": "女の人", "text": "３。えんぴつを 貸して ください。"}]},
    {"id": "n5_mock1_l_18", "type": "listening_expression", "taskLabel": "発話表現",
     "question": "家を 出ます。家族に 何と 言いますか。",
     "lines": [
         {"speaker": "男の人", "text": "１。いってきます。"},
         {"speaker": "男の人", "text": "２。いってらっしゃい。"},
         {"speaker": "男の人", "text": "３。ただいま。"}]},
    # Task 4: 即時応答 (6 questions)
    {"id": "n5_mock1_l_19", "type": "listening_quick", "taskLabel": "即時応答",
     "question": "",
     "lines": [
         {"speaker": "男の人", "text": "あのう、お名前は？"},
         {"speaker": "女の人", "text": "１。はい、そうです。"},
         {"speaker": "女の人", "text": "２。田中です。"},
         {"speaker": "女の人", "text": "３。アメリカから 来ました。"}]},
    {"id": "n5_mock1_l_20", "type": "listening_quick", "taskLabel": "即時応答",
     "question": "",
     "lines": [
         {"speaker": "女の人", "text": "お茶、もう いっぱい いかがですか。"},
         {"speaker": "男の人", "text": "１。いいえ、けっこうです。"},
         {"speaker": "男の人", "text": "２。はい、そうです。"},
         {"speaker": "男の人", "text": "３。どういたしまして。"}]},
    {"id": "n5_mock1_l_21", "type": "listening_quick", "taskLabel": "即時応答",
     "question": "",
     "lines": [
         {"speaker": "男の人", "text": "駅まで 歩いて 何分ですか。"},
         {"speaker": "女の人", "text": "１。１５分です。"},
         {"speaker": "女の人", "text": "２。１５分 あります。"},
         {"speaker": "女の人", "text": "３。１５分 かかります。"}]},
    {"id": "n5_mock1_l_22", "type": "listening_quick", "taskLabel": "即時応答",
     "question": "",
     "lines": [
         {"speaker": "女の人", "text": "この りんご、おいしいですね。"},
         {"speaker": "男の人", "text": "１。はい、とても おいしいです。"},
         {"speaker": "男の人", "text": "２。いいえ、とても おいしいです。"},
         {"speaker": "男の人", "text": "３。はい、とても おいしくないです。"}]},
    {"id": "n5_mock1_l_23", "type": "listening_quick", "taskLabel": "即時応答",
     "question": "",
     "lines": [
         {"speaker": "男の人", "text": "あした、いっしょに 映画を 見ませんか。"},
         {"speaker": "女の人", "text": "１。ええ、見ません。"},
         {"speaker": "女の人", "text": "２。ええ、いいですね。"},
         {"speaker": "女の人", "text": "３。いいえ、いいですね。"}]},
    {"id": "n5_mock1_l_24", "type": "listening_quick", "taskLabel": "即時応答",
     "question": "",
     "lines": [
         {"speaker": "女の人", "text": "はじめまして。どうぞ よろしく おねがいします。"},
         {"speaker": "男の人", "text": "１。こちらこそ、よろしく おねがいします。"},
         {"speaker": "男の人", "text": "２。ありがとう ございます。"},
         {"speaker": "男の人", "text": "３。ごめんください。"}]},
]

# ━━━━━━━━━━━━━ Build Audio ━━━━━━━━━━━━━
def build_audio():
    # Pre-generate silence files
    sil_800 = os.path.join(OUT_DIR, '_sil800.mp3')
    sil_500 = os.path.join(OUT_DIR, '_sil500.mp3')
    if not os.path.exists(sil_800): make_silence(800, sil_800)
    if not os.path.exists(sil_500): make_silence(500, sil_500)

    for task in TASKS:
        tid = task["id"]
        out_path = os.path.join(OUT_DIR, f'{tid}.mp3')
        if os.path.exists(out_path):
            print(f"  Skip {tid} (exists)")
            continue

        print(f"\n=== {tid} ===")
        temp_dir = os.path.join(OUT_DIR, f'_tmp_{tid}')
        os.makedirs(temp_dir, exist_ok=True)
        parts = []
        idx = 0

        # 1) Narrator question
        if task.get("question"):
            print(f"  [Neural2-B] Q: {task['question'][:40]}...")
            mp3 = cloud_tts_neural(task["question"])
            p = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(p, 'wb') as f: f.write(mp3)
            parts.append(p); idx += 1
            # Add silence after narrator
            parts.append(sil_800); idx += 1

        # 2) Dialogue lines
        for line in task["lines"]:
            voice = get_voice(line["speaker"])
            short = voice.split('-')[-1]
            print(f"  [Chirp3-HD {short}] {line['speaker']}: {line['text'][:30]}...")
            mp3 = chirp3_hd_tts(line["text"], voice)
            p = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(p, 'wb') as f: f.write(mp3)
            parts.append(p); idx += 1
            # Silence between lines
            parts.append(sil_500); idx += 1

        # 3) Narrator repeat (tasks 1 & 2 only)
        if task.get("question") and task["type"] in ["listening_task", "listening_point"]:
            parts.append(sil_800)
            print(f"  [Neural2-B] Repeat")
            mp3 = cloud_tts_neural(task["question"], is_end=True)
            p = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(p, 'wb') as f: f.write(mp3)
            parts.append(p)

        # 4) Concat with ffmpeg
        listf = os.path.join(temp_dir, 'list.txt')
        with open(listf, 'w') as f:
            for pf in parts:
                f.write(f"file '{os.path.abspath(pf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', listf,
                        '-codec:a', 'libmp3lame', '-b:a', '192k', '-ar', '48000', out_path], capture_output=True)

        # Cleanup temp (keep silence files)
        import shutil
        shutil.rmtree(temp_dir)
        sz = os.path.getsize(out_path) if os.path.exists(out_path) else 0
        print(f"  ✅ {out_path} ({sz:,} bytes)")

    # Cleanup silence files
    for sf in [sil_800, sil_500]:
        if os.path.exists(sf): os.remove(sf)

if __name__ == '__main__':
    build_audio()
    print("\n=== All Done ===")
