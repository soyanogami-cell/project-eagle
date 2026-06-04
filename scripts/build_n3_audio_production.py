"""
N3 Listening Audio Generator v5 - Production (Neural2 + Gemini TTS + Voice Variety)
- Narrator: ja-JP-Neural2-B via Cloud TTS (SSML, rate 0.8) — all 40 questions
- Characters: Gemini 3.1 Flash TTS Preview — varied voices per question
"""
import os, json, re, time, base64, urllib.request, subprocess, wave

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key_1 = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY=')][0]
gemini_key_2 = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('REACT_APP_GEMINI_API_KEY=')][0]
gemini_key_3 = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_KEYS = [gemini_key_1, gemini_key_2, gemini_key_3]
gemini_call_counter = 0  # round-robin counter

# ============================================================
# Utility: Strip markdown ruby before TTS
# ============================================================
def strip_ruby(text):
    text = re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)
    return text.replace('この後', 'このあと')

# ============================================================
# Voice Assignment Map (per question, per speaker)
# ============================================================
VOICE_ASSIGNMENT = {
    "n3_listen_task_custom_001": {"女の部長": "Kore", "男の人": "Puck"},
    "n3_listen_task_custom_002": {"男の先輩": "Charon", "女の人": "Aoede"},
    "n3_listen_task_custom_003": {"女の同僚": "Aoede", "男の人": "Iapetus"},
    "n3_listen_task_custom_004": {"女の上司": "Kore", "男の人": "Puck"},
    "n3_listen_task_custom_005": {"男の先輩": "Charon", "女の人": "Zephyr"},
    "n3_listen_task_custom_006": {"女の同僚": "Zephyr", "男の人": "Iapetus"},
    "n3_listen_task_custom_007": {"男の上司": "Orus", "女の人": "Aoede"},
    "n3_listen_task_custom_008": {"女の先輩": "Zephyr", "男の人": "Puck"},
    "n3_listen_task_custom_009": {"男のお客様": "Fenrir", "女の人": "Aoede"},
    "n3_listen_task_custom_010": {"女の先輩": "Kore", "男の人": "Puck"},

    "n3_listen_task_custom_011": {"男の先生": "Orus", "男の学生": "Puck"},
    "n3_listen_task_custom_012": {"女の学生": "Leda", "男の学生": "Puck"},
    "n3_listen_task_custom_013": {"女の学生": "Leda", "図書館の人": "Aoede", "図書館員（男性）": "Orus"},
    "n3_listen_task_custom_014": {"男の学生": "Iapetus", "女の先輩": "Kore"},
    "n3_listen_task_custom_015": {"男の先生": "Orus", "男の学生": "Iapetus", "小林君": "Iapetus"},
    "n3_listen_task_custom_016": {"男の先輩": "Orus", "女の学生": "Leda"},
    "n3_listen_task_custom_017": {"寮の学生": "Iapetus", "管理人": "Orus"},
    "n3_listen_task_custom_018": {"女の学生": "Leda", "学生課の職員": "Orus"},
    "n3_listen_task_custom_019": {"女の学生": "Aoede", "男の学生": "Iapetus"},
    "n3_listen_task_custom_020": {"女の学生": "Leda", "男の教授": "Orus"},

    "n3_listen_task_custom_021": {"男の人": "Iapetus", "近所の女": "Kore"},
    "n3_listen_task_custom_022": {"女の人": "Aoede", "郵便局員": "Orus"},
    "n3_listen_task_custom_023": {"病院の受付": "Kore", "男の患者": "Iapetus"},
    "n3_listen_task_custom_024": {"男の人": "Iapetus", "店員": "Orus"},
    "n3_listen_task_custom_025": {"女の人": "Kore", "警察官": "Orus"},
    "n3_listen_task_custom_026": {"市役所の職員": "Orus", "男の人": "Iapetus"},
    "n3_listen_task_custom_027": {"男の人": "Iapetus", "女の人": "Aoede"},
    "n3_listen_task_custom_028": {"サポートセンター": "Orus", "女の人": "Kore"},
    "n3_listen_task_custom_029": {"男の人": "Iapetus", "美容師": "Aoede"},
    "n3_listen_task_custom_030": {"女の人": "Leda", "管理所の人": "Fenrir"},

    "n3_listen_task_custom_031": {"男の人": "Iapetus", "女の人": "Aoede"},
    "n3_listen_task_custom_032": {"女の人": "Zephyr", "男の人": "Puck"},
    "n3_listen_task_custom_033": {"男の人": "Iapetus", "女の人": "Leda"},
    "n3_listen_task_custom_034": {"女の人": "Aoede", "男の人": "Puck"},
    "n3_listen_task_custom_035": {"女の人": "Kore", "男の人": "Iapetus"},
    "n3_listen_task_custom_036": {"女の人": "Zephyr", "男の人": "Puck"},
    "n3_listen_task_custom_037": {"男の人": "Puck", "女の人": "Aoede"},
    "n3_listen_task_custom_038": {"男の人": "Iapetus", "女の人": "Kore"},
    "n3_listen_task_custom_039": {"男の人": "Puck", "女の人": "Zephyr"},
    "n3_listen_task_custom_040": {"男の人": "Iapetus", "女の人": "Leda"},
}

def get_voice(task_id, speaker):
    """問題IDと話者名からGeminiボイスを取得"""
    assignment = VOICE_ASSIGNMENT.get(task_id, {})
    if speaker in assignment:
        return assignment[speaker]
    # フォールバック
    if "男" in speaker: return "Iapetus"
    if "女" in speaker: return "Kore"
    return "Iapetus"

def cloud_tts(text, rate=0.85, is_end=False):
    """Cloud TTS Neural2-B ナレーション → MP3 bytes"""
    if is_end:
        ssml = f'<speak><prosody rate="{rate}"><break time="2s"/>{text}</prosody></speak>'
    else:
        ssml = f'<speak><prosody rate="{rate}"><break time="1.5s"/>{text}<break time="1.5s"/></prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        return base64.b64decode(json.loads(res.read())['audioContent'])

def gemini_tts(text, voice_name, max_retries=20):
    """Gemini 3.1 Flash TTS → RAW PCM bytes (with retry on 429, dual-key round-robin)"""
    global gemini_call_counter
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    for attempt in range(max_retries):
        key = GEMINI_KEYS[gemini_call_counter % len(GEMINI_KEYS)]
        gemini_call_counter += 1
        url = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={key}'
        try:
            req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                for p in data['candidates'][0]['content']['parts']:
                    if 'inlineData' in p:
                        return base64.b64decode(p['inlineData']['data'])
                return None
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < max_retries - 1:
                wait = min((attempt + 1) * 20, 120)  # Max wait 120s
                print(f"    ⏳ Rate limited (key {gemini_call_counter % 2}), waiting {wait}s...")
                time.sleep(wait)
            else:
                raise
    return None

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):

    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

# --- Parse JS data ---
js_path = './frontend/src/data/courses/jlpt_n3/listening_task_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

tasks = []
ids = list(dict.fromkeys(re.findall(r'n3_listen_task_custom_\d{3}', js_text)))
for task_id in ids:
    idx = js_text.find(f'"{task_id}"')
    if idx == -1: idx = js_text.find(task_id)
    block = js_text[idx:idx+3000]
    q = re.search(r'"?question"?\s*:\s*"(.*?)"', block)
    question = q.group(1) if q else ""
    sm = re.search(r'"?script"?\s*:\s*\[([\s\S]*?)\]\s*,', block)
    lines = []
    if sm:
        for m in re.finditer(r'"?speaker"?\s*:\s*"([^"]+)",\s*"?text"?\s*:\s*"([^"]+)"', sm.group(1)):
            lines.append({"speaker": m.group(1), "text": m.group(2)})
    tasks.append({"id": task_id, "question": question, "lines": lines})

print(f"Parsed {len(tasks)} tasks. Starting generation...\n")

# --- Generate ALL 40 ---
success = 0
errors = []

for i, task in enumerate(tasks):
    task_id = task["id"]
    if not re.match(r"^n3_listen_task_custom_\d{3}$", task_id):
        continue

    print(f"[{i+1}/40] === {task_id} ===")

    # Skip already completed files (>100KB means real audio, not empty)
    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    if os.path.exists(output_path) and os.path.getsize(output_path) > 100000:
        print(f"  ⏩ Skip (already exists: {os.path.getsize(output_path):,} bytes)")
        success += 1
        continue

    temp_dir = os.path.join(OUT_DIR, 'temp')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        # 1) Narrator (Cloud TTS)
        clean_question = strip_ruby(task["question"])
        print(f"  [Neural2-B] {clean_question[:40]}")
        mp3 = cloud_tts(clean_question)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp); idx += 1

        # 2) Dialogue (Gemini TTS with variety)
        for line in task["lines"]:
            voice = get_voice(task_id, line["speaker"])
            clean_text = strip_ruby(line["text"])
            print(f"  [Gemini {voice}] {line['speaker']}: {clean_text[:25]}...")
            pcm = gemini_tts(clean_text, voice)
            if pcm:
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                pcm_to_mp3(pcm, tp)
                temp_files.append(tp)
            idx += 1
            time.sleep(6)

        # 3) Narrator repeat (Cloud TTS)
        print(f"  [Neural2-B] Repeat")
        mp3 = cloud_tts(clean_question, is_end=True)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp)

        # 4) Concat
        output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files:
                f.write(f"file '{os.path.abspath(tf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                        '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

        for tf in temp_files: os.remove(tf)
        os.remove(list_file)
        try: os.rmdir(temp_dir)
        except: pass

        size = os.path.getsize(output_path)
        print(f"  ✅ {task_id}.mp3 ({size:,} bytes)")
        success += 1

    except Exception as e:
        print(f"  ❌ Error: {e}")
        errors.append(task_id)
        # Cleanup on error
        for tf in temp_files:
            if os.path.exists(tf): os.remove(tf)
        try: os.rmdir(temp_dir)
        except: pass

print(f"\n{'='*50}")
print(f"Complete: {success}/40 succeeded")
if errors:
    print(f"Failed: {errors}")
print(f"{'='*50}")
