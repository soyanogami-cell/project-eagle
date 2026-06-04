import os, json, re, base64, urllib.request, subprocess, wave, time

OUT_DIR = './frontend/public/assets/audio/n4_mock1'
JS_IN_PATH = './frontend/src/data/courses/jlpt_n4/mock1_listening.js'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'

os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={gemini_key}'

def cloud_tts(text, rate=0.85, is_end=False, max_retries=10):
    if is_end:
        ssml = f'<speak><prosody rate="{rate}"><break time="2s"/>{text}</prosody></speak>'
    else:
        ssml = f'<speak><prosody rate="{rate}"><break time="1s"/>{text}<break time="1s"/></prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            wait = min((attempt + 1) * 10, 60)
            print(f"    [Cloud TTS Error] {type(e).__name__}, retrying in {wait}s...")
            time.sleep(wait)
    raise Exception(f"Cloud TTS failed after {max_retries} retries")

def gemini_tts(text, voice_name, max_retries=10):
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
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
            if e.code == 429:
                wait = min((attempt + 1) * 10, 60)
                print(f"    [429] Rate limited, waiting {wait}s...")
                time.sleep(wait)
            elif e.code == 400:
                print(f"    [400] Bad Request: {e.read().decode()}")
                print(f"    Falling back to Cloud TTS...")
                return None
            else:
                raise
        except Exception as e:
            wait = min((attempt + 1) * 10, 60)
            print(f"    [{type(e).__name__}] {e}, retrying in {wait}s...")
            time.sleep(wait)
    return None

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

def build_audio():
    with open(JS_IN_PATH, 'r', encoding='utf-8') as f:
        content = f.read()
    
    json_str = content[content.find('['):content.rfind(']')+1]
    json_str = re.sub(r'//.*', '', json_str)
    tasks = json.loads(json_str)

    for task in tasks:
        task_id = task["id"]
        print(f"\n=== Rebuilding {task_id} ===")
        output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
        if os.path.exists(output_path):
            print(f"  Skipping {task_id}, already exists.")
            continue
            
        temp_dir = os.path.join(OUT_DIR, f'temp_{task_id[-2:]}')
        os.makedirs(temp_dir, exist_ok=True)
        temp_files = []
        idx = 0

        script_lines = task.get("script", [])
        
        for i, line in enumerate(script_lines):
            speaker = line["speaker"]
            text = line["text"]
            
            if speaker == "N":
                print(f"  [Cloud TTS] Narrator: {text[:30]}...")
                # If it's the last narrator line in task Label 1 or 2, give it more space
                is_end = (i == len(script_lines)-1 and task["taskLabel"] in ["課題理解", "ポイント理解"])
                mp3 = cloud_tts(text, is_end=is_end)
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(tp, 'wb') as f: f.write(mp3)
                temp_files.append(tp)
            else:
                # "M" = male student/man, "F" = female student/woman
                voice = "Puck" if speaker == "M" else "Aoede"
                print(f"  [Gemini {voice}] {speaker}: {text[:30]}...")
                pcm = gemini_tts(text, voice)
                if pcm:
                    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    pcm_to_mp3(pcm, tp)
                    temp_files.append(tp)
                else:
                    print(f"  [Fallback Cloud TTS] {speaker}: {text[:30]}...")
                    mp3 = cloud_tts(text)
                    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    with open(tp, 'wb') as f: f.write(mp3)
                    temp_files.append(tp)
            idx += 1
            time.sleep(2) # avoid rate limit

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

if __name__ == '__main__':
    build_audio()
    print("\n=== All Done ===")
