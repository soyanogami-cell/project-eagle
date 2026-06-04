import os, json, base64, urllib.request, subprocess, time

OUT_DIR = './frontend/public/assets/audio/eiken_3'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

# For English Eiken listening, we need English voices!
VOICE_MAP = {
    "Man":   "en-US-Journey-D",
    "Woman": "en-US-Journey-F",
    "Option 1": "en-US-Journey-D",
    "Option 2": "en-US-Journey-D",
    "Option 3": "en-US-Journey-D",
    "Option 4": "en-US-Journey-D",
}
NARRATOR_VOICE = "en-US-Neural2-A" # usually male/female standard

def get_voice(speaker):
    # Try exact match
    if speaker in VOICE_MAP:
        return VOICE_MAP[speaker]
    # Fallback heuristics
    s_low = speaker.lower()
    if 'woman' in s_low or 'girl' in s_low:
        return "en-US-Journey-F"
    if 'man' in s_low or 'boy' in s_low:
        return "en-US-Journey-D"
    
    # Narrator or default
    return "en-US-Journey-D"

def cloud_tts_neural(text, rate=0.9, retries=5):
    """Narrator voice (English)"""
    ssml = f'<speak><prosody rate="{rate}"><break time="1s"/>{text}<break time="1s"/></prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'en-US', 'name': NARRATOR_VOICE},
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

def journey_tts(text, voice_name, retries=5):
    """Journey voices for dialogs"""
    payload = {
        'input': {'text': text},
        'voice': {'languageCode': 'en-US', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 48000}
    }
    for attempt in range(retries):
        try:
            req = urllib.request.Request(TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            wait = min((attempt + 1) * 5, 30)
            print(f"    [Journey Error] {e}, retry in {wait}s...")
            time.sleep(wait)
    raise Exception(f"Journey TTS failed for {voice_name}")

def make_silence(duration_ms, path):
    subprocess.run([FFMPEG, '-y', '-f', 'lavfi', '-i', f'anullsrc=r=48000:cl=mono',
                    '-t', str(duration_ms/1000), '-codec:a', 'libmp3lame', '-b:a', '128k', path],
                   capture_output=True)

def build_audio():
    with open('eiken3_listening.json', 'r', encoding='utf-8') as f:
        tasks = json.load(f)

    sil_800 = os.path.join(OUT_DIR, '_sil800.mp3')
    sil_500 = os.path.join(OUT_DIR, '_sil500.mp3')
    sil_1500 = os.path.join(OUT_DIR, '_sil1500.mp3')
    if not os.path.exists(sil_800): make_silence(800, sil_800)
    if not os.path.exists(sil_500): make_silence(500, sil_500)
    if not os.path.exists(sil_1500): make_silence(1500, sil_1500)

    for task in tasks:
        tid = task["id"]
        out_path = os.path.join(OUT_DIR, f'{tid}.mp3')
        if os.path.exists(out_path):
            print(f"  Skip {tid} (exists)")
            continue

        print(f"\\n=== {tid} ===")
        temp_dir = os.path.join(OUT_DIR, f'_tmp_{tid}')
        os.makedirs(temp_dir, exist_ok=True)
        parts = []
        idx = 0

        # Part 3 passages might not have "lines", but the generated schema uses "lines" for everything!
        if task.get("lines"):
            for line in task["lines"]:
                voice = get_voice(line["speaker"])
                print(f"  [{voice}] {line['speaker']}: {line['text'][:30]}...")
                
                # Use Narrator logic for Option N lines so it is slower, otherwise use Journey
                if line['speaker'].startswith('Option'):
                    mp3 = cloud_tts_neural(line["text"], rate=0.9)
                else:
                    mp3 = journey_tts(line["text"], voice)
                    
                p = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(p, 'wb') as f: f.write(mp3)
                parts.append(p); idx += 1
                
                if line['speaker'].startswith('Option'):
                    parts.append(sil_1500); idx += 1 # Longer gap between options
                else:
                    parts.append(sil_500); idx += 1

        # Question text at the end (for Part 2/3)
        if task.get("question"):
            print(f"  [Neural2-A] Q: {task['question'][:40]}...")
            parts.append(sil_800); idx += 1
            mp3 = cloud_tts_neural(f"Question: {task['question']}", rate=0.9)
            p = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(p, 'wb') as f: f.write(mp3)
            parts.append(p); idx += 1

        # Concat with ffmpeg
        listf = os.path.join(temp_dir, 'list.txt')
        with open(listf, 'w') as f:
            for pf in parts:
                f.write(f"file '{os.path.abspath(pf)}'\n")
        
        result = subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', listf,
                        '-codec:a', 'libmp3lame', '-b:a', '192k', '-ar', '48000', out_path], capture_output=True, text=True)

        if result.returncode != 0:
            print(f"  [FFMPEG ERROR] {result.stderr}")
        
        import shutil
        sz = os.path.getsize(out_path) if os.path.exists(out_path) else 0
        if sz > 0:
            shutil.rmtree(temp_dir)
        print(f"  ✅ {out_path} ({sz:,} bytes)")

    for sf in [sil_800, sil_500, sil_1500]:
        if os.path.exists(sf): os.remove(sf)

if __name__ == '__main__':
    build_audio()
    print("\\n=== All Done ===")
