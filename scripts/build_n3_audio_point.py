"""
N3 Listening Point Comprehension Generator (Neural2 + Gemini TTS + Voice Variety)
- Introduces a 15-second silent pause after the initial question for option reading time.
"""
import os, json, re, time, base64, urllib.request, subprocess, wave

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('frontend/.env', 'r') as f:
    env = f.read()

cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')]
if not cloud_key:
    # try root env
    with open('.env', 'r') as f: env = f.read()
    cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')]

cloud_key = cloud_key[0]
gemini_key_1 = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY=')][0]
gemini_key_2 = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('REACT_APP_GEMINI_API_KEY=')][0]
gemini_key_3 = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_KEYS = [gemini_key_1, gemini_key_2, gemini_key_3]
gemini_call_counter = 0

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

# We will assign voices simply by parsing speaker name
def get_voice(speaker):
    if "女" in speaker: return "Kore"
    if "上司" in speaker: return "Orus"
    if "店員" in speaker: return "Charon"
    if "案内" in speaker: return "Aoede"
    if "ガイド" in speaker: return "Zephyr"
    return "Iapetus"

def create_silent_mp3(out_path, duration_ms=15000):
    wav_path = out_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(24000)
        wf.writeframes(b'\x00' * (24000 * 2 * duration_ms // 1000))
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', out_path], capture_output=True)
    os.remove(wav_path)

def cloud_tts(text, rate=0.85, is_end=False):
    if is_end:
        ssml = f'<speak><prosody rate="{rate}"><break time="2s"/>{text}</prosody></speak>'
    else:
        ssml = f'<speak><prosody rate="{rate}"><break time="1s"/>{text}</prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        return base64.b64decode(json.loads(res.read())['audioContent'])

def gemini_tts(text, voice_name, max_retries=20):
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
                    if 'inlineData' in p: return base64.b64decode(p['inlineData']['data'])
                return None
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < max_retries - 1:
                wait = min((attempt + 1) * 20, 120)
                print(f"    ⏳ Rate limited (key), waiting {wait}s...")
                time.sleep(wait)
            else: raise
    return None

def pcm_to_mp3(pcm_data, mp3_path):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(24000)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

js_path = './frontend/src/data/courses/jlpt_n3/listening_point_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

tasks = []
ids = list(dict.fromkeys(re.findall(r'n3_listen_point_custom_\d{3}', js_text)))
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

print(f"Parsed {len(tasks)} point tasks. Starting generation...\n")

success = 0
for i, task in enumerate(tasks):
    task_id = task["id"]
    print(f"[{i+1}/{len(tasks)}] === {task_id} ===")
    
    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    if os.path.exists(output_path) and os.path.getsize(output_path) > 100000:
        print(f"  ⏩ Skip (already exists: {os.path.getsize(output_path):,} bytes)")
        success += 1
        continue

    temp_dir = os.path.join(OUT_DIR, 'temp_point')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        # 1) Narrator Target Question
        clean_question = strip_ruby(task["question"])
        print(f"  [Neural2-B] {clean_question[:40]}")
        mp3 = cloud_tts(clean_question)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp); idx += 1

        # 2) PAUSE 15 SECONDS (Point Comprehension specific)
        print(f"  [PAUSE] 15 seconds reading time...")
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        create_silent_mp3(tp, 15000)
        temp_files.append(tp); idx += 1

        # 3) Dialogue
        for line in task["lines"]:
            voice = get_voice(line["speaker"])
            clean_text = strip_ruby(line["text"])
            print(f"  [Gemini {voice}] {line['speaker']}: {clean_text[:25]}...")
            pcm = gemini_tts(clean_text, voice)
            if pcm:
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                pcm_to_mp3(pcm, tp)
                temp_files.append(tp)
            idx += 1
            time.sleep(6)

        # 4) Narrator Repeat
        print(f"  [Neural2-B] Repeat")
        mp3 = cloud_tts(clean_question, is_end=True)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp)

        # Concat
        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files: f.write(f"file '{os.path.abspath(tf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                        '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

        for tf in temp_files: os.remove(tf)
        os.remove(list_file)
        success += 1
        print(f"  ✅ {task_id}.mp3 generated.")
    except Exception as e:
        print(f"  ❌ Error: {e}")

