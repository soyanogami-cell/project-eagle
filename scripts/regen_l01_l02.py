"""
Regenerate n5_mock1_l_01.mp3 and n5_mock1_l_02.mp3 using Google Cloud TTS only.
Uses Neural2-B (female) and Neural2-C (male) for dialogue, Neural2-B for narration.
"""
import os, json, base64, urllib.request, subprocess, time

OUT_DIR = './frontend/public/assets/audio/n5_mock1'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

# Voice mapping: Neural2-B = female, Neural2-C = male, Neural2-D = male (alt)
def get_cloud_voice(speaker):
    if "男" in speaker:
        return "ja-JP-Neural2-C"  # Male
    return "ja-JP-Neural2-B"  # Female (default)

def cloud_tts(text, voice_name="ja-JP-Neural2-B", rate=0.9, pause_before=1.0, pause_after=1.0):
    ssml = f'<speak><break time="{pause_before}s"/><prosody rate="{rate}">{text}</prosody><break time="{pause_after}s"/></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 48000}
    }
    for attempt in range(5):
        try:
            req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            wait = min((attempt + 1) * 5, 30)
            print(f"    [Retry {attempt+1}] {e}, waiting {wait}s...")
            time.sleep(wait)
    raise Exception("Cloud TTS failed")

TASKS = [
    {
        "id": "n5_mock1_l_01",
        "question": "男の人と女の人が 話しています。男の人は このあと、何を しますか。",
        "lines": [
            {"speaker": "女の人", "text": "山田さん、すみませんが、この 手紙を 出してきて くれませんか。"},
            {"speaker": "男の人", "text": "はい、わかりました。郵便局へ 行きますか。"},
            {"speaker": "女の人", "text": "いいえ、あの 角の ポストに 入れてください。"},
            {"speaker": "男の人", "text": "はい。切手は はりますか。"},
            {"speaker": "女の人", "text": "もう はってありますから、そのまま 入れてください。"},
            {"speaker": "男の人", "text": "わかりました。"}
        ]
    },
    {
        "id": "n5_mock1_l_02",
        "question": "先生が 学生に 話しています。学生は あした、何時に どこへ 来ますか。",
        "lines": [
            {"speaker": "男の先生", "text": "みなさん、あしたは 工場へ 見学に 行きます。朝 ８時半に 学校の 門の 前に 集まってください。"},
            {"speaker": "男の先生", "text": "９時の バスに 乗りますから、遅れないで くださいね。"},
            {"speaker": "男の先生", "text": "教室では ありませんよ。門の 前です。"}
        ]
    },
    {
        "id": "n5_mock1_l_05",
        "question": "お母さんと 男の子が 話しています。男の子は まず、何を しますか。",
        "lines": [
            {"speaker": "女の人", "text": "たろうくん、ちょっと 手伝って くれる？"},
            {"speaker": "男の子", "text": "いいよ。お皿を 洗えばいい？"},
            {"speaker": "女の人", "text": "ううん、お皿は あとで いいから、先に テーブルを ふいて ちょうだい。"},
            {"speaker": "男の子", "text": "わかった。そのあと、お皿を 洗うね。"},
            {"speaker": "女の人", "text": "ありがとう。"}
        ]
    }
]

for task in TASKS:
    task_id = task["id"]
    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    print(f"\n=== Rebuilding {task_id} (Cloud TTS only) ===")

    temp_dir = os.path.join(OUT_DIR, f'temp_{task_id}')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    # 1) Narrator question
    print(f"  [Narrator] {task['question'][:40]}...")
    mp3 = cloud_tts(task["question"], "ja-JP-Neural2-B", rate=0.85, pause_before=1.0, pause_after=1.5)
    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
    with open(tp, 'wb') as f: f.write(mp3)
    temp_files.append(tp); idx += 1

    # 2) Dialogue lines
    for line in task["lines"]:
        voice = get_cloud_voice(line["speaker"])
        print(f"  [{voice}] {line['speaker']}: {line['text'][:30]}...")
        mp3 = cloud_tts(line["text"], voice, rate=0.9, pause_before=0.8, pause_after=0.8)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp); idx += 1
        time.sleep(0.5)

    # 3) Narrator repeat
    print(f"  [Narrator repeat]")
    mp3 = cloud_tts(task["question"], "ja-JP-Neural2-B", rate=0.85, pause_before=2.0, pause_after=1.0)
    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
    with open(tp, 'wb') as f: f.write(mp3)
    temp_files.append(tp)

    # 4) Concat
    list_file = os.path.join(temp_dir, 'filelist.txt')
    with open(list_file, 'w') as f:
        for tf in temp_files:
            f.write(f"file '{os.path.abspath(tf)}'\n")
    subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                    '-codec:a', 'libmp3lame', '-b:a', '192k', '-ar', '48000', output_path], capture_output=True)

    # Cleanup
    for tf in temp_files: os.remove(tf)
    os.remove(list_file)
    import shutil; shutil.rmtree(temp_dir)
    print(f"  ✅ {output_path} ({os.path.getsize(output_path):,} bytes)")

print("\n=== Done ===")
