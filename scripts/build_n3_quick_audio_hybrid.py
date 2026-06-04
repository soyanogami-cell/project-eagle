"""
N3 Listening Quick Response Audio Generator - Hybrid TTS
- Narrator (1番, 2番, 3番): ja-JP-Neural2-B (Cloud TTS)
- Prompt & Reponses: Gemini 3.1 Flash TTS Preview
"""
import os, json, re, time, base64, urllib.request, subprocess, wave

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()

cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
keys = []
for l in env.split('\n'):
    if l.startswith('GEMINI_TTS_API_KEY_NEW='):
        val = l.split('=',1)[1].strip()
        if val not in keys:
            keys.append(val)

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
gemini_call_counter = 0

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

def cloud_tts(text, voice_name="ja-JP-Neural2-B", rate="0.90"):
    ssml = f"<speak><prosody rate='{rate}'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        return base64.b64decode(json.loads(res.read())['audioContent'])

def gemini_tts(text, voice_name, max_retries=999999):
    global gemini_call_counter
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    for attempt in range(max_retries):
        key = keys[gemini_call_counter % len(keys)]
        gemini_call_counter += 1
        url = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={key}'
        try:
            req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                return base64.b64decode(data['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < max_retries - 1:
                wait = min((attempt + 1) * 20, 120)
                print(f"    ⏳ Rate limited (key {gemini_call_counter % len(keys)}), waiting {wait}s...")
                time.sleep(wait)
            else:
                raise
    return None

def pcm_to_mp3(pcm_data, mp3_path):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(24000)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

def generate_silence(duration, out_path):
    if not os.path.exists(out_path):
        subprocess.run([FFMPEG, '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(duration), '-q:a', '2', out_path], capture_output=True)

silence_1_0s = os.path.join(OUT_DIR, 'silence_1_0s.mp3')
silence_0_5s = os.path.join(OUT_DIR, 'silence_0_5s.mp3')
generate_silence(1.0, silence_1_0s)
generate_silence(0.5, silence_0_5s)

js_path = './frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

ids = list(dict.fromkeys(re.findall(r'n3_listen_quick_custom_\d{3}', js_text)))
tasks = []
for task_id in ids:
    idx = js_text.find(f'"{task_id}"')
    if idx == -1: idx = js_text.find(task_id)
    block = js_text[idx:idx+1500]
    sm = re.search(r'"?script"?\s*:\s*\[([\s\S]*?)\]\s*,', block)
    lines = []
    if sm:
        for m in re.finditer(r'\{[^}]*"speaker"\s*:\s*"([^"]+)"[^}]*"text"\s*:\s*"([^"]+)"[^}]*\}', sm.group(1)):
            lines.append({"speaker": m.group(1), "text": m.group(2)})
    tasks.append({"id": task_id, "script": lines})

print(f"Parsed {len(tasks)} quick response tasks. Starting Generation...\n")

for i, task in enumerate(tasks):
    task_id = task["id"]
    print(f"[{i+1}/{len(tasks)}] === {task_id} ===")
    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    
    if os.path.exists(output_path) and os.path.getsize(output_path) > 50000:
        print(f"  ⏩ Skip (already exists)")
        continue

    temp_dir = os.path.join(OUT_DIR, 'temp_quick')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        if not task["script"]: continue

        prompt_speaker = task["script"][0]["speaker"]
        prompt_voice = "Iapetus" if "男" in prompt_speaker else "Kore"
        response_voice = "Kore" if "男" in prompt_speaker else "Iapetus"

        for line in task["script"]:
            speaker = line["speaker"]
            clean_text = strip_ruby(line["text"])

            if "番" in speaker:
                print(f"  [Neural2-B] {speaker}。")
                mp3_num = cloud_tts(f"{speaker}。")
                tp_num = os.path.join(temp_dir, f'{idx:03d}_num.mp3')
                with open(tp_num, 'wb') as f: f.write(mp3_num)
                temp_files.append(tp_num); idx += 1
                temp_files.append(silence_0_5s)

                print(f"  [Gemini {response_voice}] {clean_text}")
                pcm = gemini_tts(clean_text, response_voice)
                tp_diag = os.path.join(temp_dir, f'{idx:03d}.mp3')
                pcm_to_mp3(pcm, tp_diag)
                temp_files.append(tp_diag); idx += 1
                temp_files.append(silence_1_0s)
                time.sleep(3)
            else:
                print(f"  [Gemini {prompt_voice}] {speaker}: {clean_text}")
                pcm = gemini_tts(clean_text, prompt_voice)
                tp_diag = os.path.join(temp_dir, f'{idx:03d}.mp3')
                pcm_to_mp3(pcm, tp_diag)
                temp_files.append(tp_diag); idx += 1
                temp_files.append(silence_1_0s)
                time.sleep(3)

        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files: f.write(f"file '{os.path.abspath(tf)}'\n")
        
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file, '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

        for tf in temp_files:
            if "silence" not in tf and os.path.exists(tf): os.remove(tf)
        if os.path.exists(list_file): os.remove(list_file)

        print(f"  ✅ {task_id}.mp3 generated")
    except Exception as e:
        print(f"  ❌ Error: {e}")
