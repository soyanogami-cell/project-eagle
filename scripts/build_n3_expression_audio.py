import os, json, re, time, base64, urllib.request, subprocess

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('REACT_APP_GEMINI_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

def get_voice(speaker):
    if "男" in speaker: return "ja-JP-Neural2-C"
    if "女" in speaker: return "ja-JP-Wavenet-A"
    if "先生" in speaker: return "ja-JP-Neural2-D"
    return "ja-JP-Wavenet-A" # fallback

def cloud_tts(text, voice_name="ja-JP-Neural2-B"):
    ssml = f"<speak><prosody rate='0.85'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'),
                                headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as response:
        return base64.b64decode(json.loads(response.read().decode('utf-8'))['audioContent'])

def pcm_to_mp3(pcm_data, out_path):
    import wave
    raw_path = out_path + '.raw'
    wav_path = out_path + '.wav'
    with open(raw_path, 'wb') as f: f.write(pcm_data)
    with wave.open(wav_path, 'wb') as wav_file:
        wav_file.setnchannels(1)
        wav_file.setsampwidth(2)
        wav_file.setframerate(24000)
        with open(raw_path, 'rb') as raw_file:
            wav_file.writeframes(raw_file.read())
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', out_path], capture_output=True)
    os.remove(raw_path)
    os.remove(wav_path)

# Load JSON
js_path = './frontend/src/data/courses/jlpt_n3/listening_expression_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    text = f.read()

# Extract the JSON array
match = re.search(r'export const listeningExpressionData = (\[.*?\]);', text, re.DOTALL)
if not match:
    print("Could not find JSON array.")
    exit(1)

try:
    tasks = json.loads(match.group(1))
except Exception as e:
    print("Error parsing JSON:", e)
    exit(1)

success = 0
errors = []

for i, task in enumerate(tasks):
    task_id = task["id"]
    print(f"[{i+1}/{len(tasks)}] === {task_id} ===")

    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    if os.path.exists(output_path) and os.path.getsize(output_path) > 30000:
        print(f"  ⏩ Skip (already exists: {os.path.getsize(output_path):,} bytes)")
        success += 1
        continue

    temp_dir = os.path.join(OUT_DIR, 'temp_expression')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        # Loop script
        for line in task["script"]:
            speaker = line["speaker"]
            clean_text = strip_ruby(line["text"])
            
            # Use cloud TTS for all voices
            if "ナレーター" in speaker:
                print(f"  [Neural2-B] {clean_text[:40]}")
                mp3 = cloud_tts(clean_text, "ja-JP-Neural2-B")
            else:
                voice = get_voice(speaker)
                print(f"  [{voice}] {speaker}: {clean_text[:25]}...")
                mp3 = cloud_tts(clean_text, voice)
            
            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(tp, 'wb') as f: f.write(mp3)
            temp_files.append(tp)
            time.sleep(0.5) # Slight throttle for Cloud TTS to avoid limits

            idx += 1

        # Concat
        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files:
                f.write(f"file '{os.path.abspath(tf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                        '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

        for tf in temp_files: os.remove(tf)
        os.remove(list_file)

        size = os.path.getsize(output_path)
        print(f"  ✅ {task_id}.mp3 ({size:,} bytes)")
        success += 1

    except Exception as e:
        print(f"  ❌ Error: {e}")
        errors.append(task_id)

print(f"Complete: {success}/{len(tasks)} succeeded")
