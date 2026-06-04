import os, json, re, base64, urllib.request, subprocess, wave, time

OUT_DIR = './frontend/public/assets/audio/n1_mock2'
JS_IN_PATH = './frontend/src/data/courses/jlpt_n1/mock_test_no2.js'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'

os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
# Use the working developer key
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={gemini_key}'

def clean_furigana(text):
    return re.sub(r'\[([^\]]+)\]\([^\)]+\)', r'\1', text)

def cloud_tts(text, rate=0.85, is_end=False, max_retries=10, voice_name='ja-JP-Neural2-B'):
    cleaned_text = clean_furigana(text)
    if is_end:
        ssml = f'<speak><prosody rate="{rate}"><break time="2s"/>{cleaned_text}</prosody></speak>'
    else:
        ssml = f'<speak><prosody rate="{rate}"><break time="1s"/>{cleaned_text}<break time="1s"/></prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            wait = min((attempt + 1) * 10, 60)
            print(f"    [Cloud TTS Error] {type(e).__name__}: {e}, retrying in {wait}s...")
            time.sleep(wait)
    raise Exception(f"Cloud TTS failed after {max_retries} retries")

def gemini_tts(text, voice_name, max_retries=5):
    cleaned_text = clean_furigana(text)
    payload = {
        'contents': [{'parts': [{'text': cleaned_text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=30) as res:
                data = json.loads(res.read())
                candidates = data.get('candidates', [])
                if not candidates:
                    raise ValueError("No candidates in response")
                parts = candidates[0].get('content', {}).get('parts', [])
                for p in parts:
                    if 'inlineData' in p:
                        return base64.b64decode(p['inlineData']['data'])
                raise ValueError("No inlineData found in response parts")
        except urllib.error.HTTPError as e:
            if e.code in (429, 403, 503):
                print(f"    [Gemini TTS {e.code}] Rate limited/Forbidden, falling back to Cloud TTS...")
                return None
            else:
                print(f"    [Gemini TTS HTTPError] {e.code}: {e.read().decode()}")
                return None
        except Exception as e:
            wait = min((attempt + 1) * 5, 20)
            print(f"    [Gemini TTS Error] {type(e).__name__}: {e}, retrying in {wait}s...")
            time.sleep(wait)
    return None

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    if os.path.exists(wav_path):
        os.remove(wav_path)

def is_narrator(speaker):
    speaker = str(speaker)
    return speaker in ["N", "ナレーター", "質問", "問題"] or speaker.endswith("番") or speaker.endswith("号") or (speaker and speaker[0].isdigit())

def build_audio():
    if not os.path.exists(JS_IN_PATH):
        print(f"❌ Input file {JS_IN_PATH} does not exist yet. Please wait for generator task.")
        return

    with open(JS_IN_PATH, 'r', encoding='utf-8') as f:
        content = f.read()
    
    json_str = content[content.find('['):content.rfind(']')+1]
    # Remove single line comments which might break json.loads
    json_str = re.sub(r'(?m)^\s*//.*$', '', json_str)
    tasks = json.loads(json_str)

    modified = False

    for task in tasks:
        if task.get("type") != "listening":
            continue

        task_id = task["id"]
        
        # Assign images to listening_task questions (reusing mock1 assets for N1 task option visuals)
        if "listening_task" in task_id and "image" not in task:
            img_options = ["/assets/images/n1_mock1/task_office.png", "/assets/images/n1_mock1/task_graph.png", "/assets/images/n1_mock1/task_store.png"]
            img_choice = img_options[sum(ord(c) for c in task_id) % len(img_options)]
            task["image"] = img_choice
            modified = True
            
        if "audio" not in task:
            task["audio"] = f"/assets/audio/n1_mock2/{task_id}.mp3"
            modified = True
        
        output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
        if os.path.exists(output_path):
            print(f"  Skipping {task_id}, already exists.")
            continue
            
        print(f"\n=== Rebuilding {task_id} ===")
        temp_dir = os.path.join(OUT_DIR, f'temp_{task_id[-6:]}')
        os.makedirs(temp_dir, exist_ok=True)
        temp_files = []
        idx = 0

        script_lines = task.get("script", [])
        if not script_lines:
            print(f"  WARNING: {task_id} has no script! Skipping audio gen.")
            continue
        
        for i, line in enumerate(script_lines):
            speaker = line.get("speaker", "N")
            text = line.get("text", "")
            
            is_end = (i == len(script_lines) - 1)
            
            if is_narrator(speaker):
                # Narrator uses Google Cloud TTS ja-JP-Neural2-B
                print(f"  [Cloud TTS ja-JP-Neural2-B] Narrator: {text[:30]}...")
                mp3 = cloud_tts(text, voice_name='ja-JP-Neural2-B', is_end=is_end)
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(tp, 'wb') as f: f.write(mp3)
                temp_files.append(tp)
            else:
                # Conversation uses Gemini 3.1 Flash TTS
                voice = "Aoede" if ("女" in speaker or "女性" in speaker or "F" in speaker or "妻" in speaker or "母" in speaker) else "Puck"
                print(f"  [Gemini {voice}] {speaker}: {text[:30]}...")
                pcm = gemini_tts(text, voice)
                if pcm:
                    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    pcm_to_mp3(pcm, tp)
                    temp_files.append(tp)
                else:
                    # Fallback to premium Cloud TTS Neural2 voices
                    fallback_voice = 'ja-JP-Neural2-B' if voice == "Aoede" else 'ja-JP-Neural2-D'
                    print(f"  [Fallback Cloud TTS {fallback_voice}] {speaker}: {text[:30]}...")
                    mp3 = cloud_tts(text, voice_name=fallback_voice, is_end=is_end)
                    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    with open(tp, 'wb') as f: f.write(mp3)
                    temp_files.append(tp)
            idx += 1
            time.sleep(1.0) # Rate limiting protection

        # Concat
        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files:
                f.write(f"file '{os.path.abspath(tf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                        '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

        for tf in temp_files: os.remove(tf)
        os.remove(list_file)
        import shutil
        shutil.rmtree(temp_dir)
        print(f"  ✅ {output_path} ({os.path.getsize(output_path):,} bytes)")

    if modified:
        print("\n📝 Updating mock_test_no2.js with audio paths...")
        with open(JS_IN_PATH, 'w', encoding='utf-8') as f:
            f.write(f"// Auto-generated — N1 Mock Exam No.2\n")
            f.write(f"export const n1_mock_no2_pool = ")
            f.write(json.dumps(tasks, ensure_ascii=False, indent=4))
            f.write(";\n")
        print("✅ mock_test_no2.js updated successfully.")

if __name__ == '__main__':
    build_audio()
    print("\n=== All Done ===")
