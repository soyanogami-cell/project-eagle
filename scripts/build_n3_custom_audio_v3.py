"""
N3 Listening Audio Generator v3 - Cloud TTS Only (Neural2 + Chirp3 HD)
All audio via Google Cloud Text-to-Speech API.
- Narrator: ja-JP-Neural2-B (SSML, rate 0.8) — same as N5
- Male characters: ja-JP-Chirp3-HD-Puck
- Female characters: ja-JP-Chirp3-HD-Kore
"""
import os, json, re, time, base64, urllib.request, subprocess

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

# Load API key from .env
with open('.env', 'r') as f:
    env = f.read()
api_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]

TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}'

# Voice mapping
VOICE_MAP = {
    "narrator": "ja-JP-Neural2-B",          # JLPT公式ナレーター風（N5と共通）
    "male_default": "ja-JP-Chirp3-HD-Puck",  # 男性キャラ
    "female_default": "ja-JP-Chirp3-HD-Kore", # 女性キャラ（落ち着いた声）
}

def get_voice(speaker):
    s = speaker
    if "男" in s or "夫" in s or "父" in s or "管理人" in s:
        return VOICE_MAP["male_default"]
    if "女" in s or "母" in s or "妻" in s:
        return VOICE_MAP["female_default"]
    # その他（先生、店員、医者、警察官、郵便局員、受付 etc）
    if any(k in s for k in ["先生", "教授", "警察", "店員", "局員", "受付", "職員", "センター", "図書館"]):
        return VOICE_MAP["male_default"]
    if "小林" in s:
        return VOICE_MAP["male_default"]
    if "寮の学生" in s:
        return VOICE_MAP["male_default"]
    if "患者" in s:
        return VOICE_MAP["male_default"]
    return VOICE_MAP["male_default"]

def synthesize(text, voice_name, rate=1.0, use_ssml=False):
    """Cloud TTS APIで音声を生成し、MP3バイトを返す"""
    if use_ssml:
        inp = {'ssml': text}
    else:
        inp = {'text': text}

    payload = {
        'input': inp,
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': rate}
    }
    req = urllib.request.Request(TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        return base64.b64decode(data['audioContent'])

# --- Parse JS data ---
js_path = './frontend/src/data/courses/jlpt_n3/listening_task_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

tasks = []
ids = re.findall(r'n3_listen_task_custom_\d{3}', js_text)
ids = list(dict.fromkeys(ids))

for task_id in ids:
    start_idx = js_text.find(f'"{task_id}"')
    if start_idx == -1:
        start_idx = js_text.find(task_id)
    block = js_text[start_idx:start_idx+3000]

    q_match = re.search(r'question:\s*"(.*?)"', block)
    question = q_match.group(1) if q_match else ""

    script_match = re.search(r'script:\s*\[([\s\S]*?)\]\s*,', block)
    lines = []
    if script_match:
        for m in re.finditer(r'(?:"speaker"|speaker):\s*"([^"]+)",\s*(?:"text"|text):\s*"([^"]+)"', script_match.group(1)):
            lines.append({"speaker": m.group(1), "text": m.group(2)})

    tasks.append({"id": task_id, "question": question, "lines": lines})

print(f"Parsed {len(tasks)} tasks.")

# --- Generate (limit to first N) ---
LIMIT = 1  # テスト: 1問だけ
targets = tasks[:LIMIT]

for task in targets:
    task_id = task["id"]

    if not re.match(r"^n3_listen_task_custom_\d{3}$", task_id):
        print(f"Security Error: {task_id}")
        continue

    print(f"\n=== Generating {task_id} ===")
    temp_files = []
    temp_dir = os.path.join(OUT_DIR, 'temp')
    os.makedirs(temp_dir, exist_ok=True)
    idx = 0

    # 1) Narrator: question (SSML with pauses, rate 0.8)
    print(f"  [Narrator] {task['question'][:40]}")
    ssml = f'<speak><break time="1.5s"/>{task["question"]}<break time="1.5s"/></speak>'
    mp3 = synthesize(ssml, VOICE_MAP["narrator"], rate=0.8, use_ssml=True)
    temp_path = os.path.join(temp_dir, f'{task_id}_{idx:03d}.mp3')
    with open(temp_path, 'wb') as f: f.write(mp3)
    temp_files.append(temp_path)
    idx += 1

    # 2) Each dialogue line (Chirp3 HD, rate 0.9)
    for line in task["lines"]:
        voice = get_voice(line["speaker"])
        print(f"  [{line['speaker']}] → {voice.split('-')[-1]} | {line['text'][:30]}...")
        mp3 = synthesize(line["text"], voice, rate=0.9)
        temp_path = os.path.join(temp_dir, f'{task_id}_{idx:03d}.mp3')
        with open(temp_path, 'wb') as f: f.write(mp3)
        temp_files.append(temp_path)
        idx += 1

    # 3) Narrator repeat (SSML, rate 0.8)
    print(f"  [Narrator repeat] {task['question'][:40]}")
    ssml_end = f'<speak><break time="2s"/>{task["question"]}</speak>'
    mp3 = synthesize(ssml_end, VOICE_MAP["narrator"], rate=0.8, use_ssml=True)
    temp_path = os.path.join(temp_dir, f'{task_id}_{idx:03d}.mp3')
    with open(temp_path, 'wb') as f: f.write(mp3)
    temp_files.append(temp_path)

    # 4) Concatenate all MP3 files with ffmpeg
    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    list_file = os.path.join(temp_dir, 'filelist.txt')
    with open(list_file, 'w') as f:
        for tf in temp_files:
            f.write(f"file '{os.path.abspath(tf)}'\n")

    subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                    '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

    # Cleanup
    for tf in temp_files: os.remove(tf)
    os.remove(list_file)
    os.rmdir(temp_dir)

    size = os.path.getsize(output_path)
    print(f"  [Success] {output_path} ({size:,} bytes)")

print("\n=== Done ===")
