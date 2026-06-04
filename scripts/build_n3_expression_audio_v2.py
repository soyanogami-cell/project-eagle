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

def get_cloud_voice(speaker):
    if "男" in speaker: return "ja-JP-Neural2-C"
    if "女" in speaker: return "ja-JP-Wavenet-A"
    if "先生" in speaker: return "ja-JP-Neural2-D"
    return "ja-JP-Wavenet-A" # fallback

def cloud_tts(text, voice_name="ja-JP-Neural2-B", rate="0.85"):
    ssml = f"<speak><prosody rate='{rate}'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'),
                                headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as response:
        return base64.b64decode(json.loads(response.read().decode('utf-8'))['audioContent'])

def gemini_tts(text, voice="Aoede"):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={gemini_key}"
    payload = {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}
        },
    }
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'),
                                         headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as response:
                res_json = json.loads(response.read().decode('utf-8'))
                b64_pcm = res_json['candidates'][0]['content']['parts'][0]['inlineData']['data']
                return base64.b64decode(b64_pcm)
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait_time = 15 * (attempt + 1)
                print(f"    [429 Too Many Requests] Retrying in {wait_time}s...")
                time.sleep(wait_time)
            else:
                raise Exception(f"HTTP Error {e.code}: {e.reason}")
        except Exception as e:
            print(f"Gemini TTS error: {e}")
            raise e
    raise Exception("Failed to generate Gemini TTS after 5 attempts due to 429 Too Many Requests.")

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

def generate_silence(duration, out_path):
    if not os.path.exists(out_path):
        subprocess.run([FFMPEG, '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(duration), '-q:a', '2', out_path], capture_output=True)

# Generate Silence MP3s
silence_1_5s = os.path.join(OUT_DIR, 'silence_1_5s.mp3')
silence_0_5s = os.path.join(OUT_DIR, 'silence_0_5s.mp3')
silence_2_0s = os.path.join(OUT_DIR, 'silence_2_0s.mp3')
generate_silence(1.5, silence_1_5s)
generate_silence(0.5, silence_0_5s)
generate_silence(2.0, silence_2_0s)

# Load JSON
js_path = './frontend/src/data/courses/jlpt_n3/listening_expression_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    text = f.read()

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

for i, task in enumerate([tasks[31], tasks[33]]):
    task_id = task["id"]
    print(f"[{i+1}/2] === {task_id} (Cloud TTS Fast Run) ===")

    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')

    temp_dir = os.path.join(OUT_DIR, 'temp_expression_v2')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        # Loop script
        for line in task["script"]:
            speaker = line["speaker"]
            clean_text = strip_ruby(line["text"])
            
            if "ナレーター" in speaker:
                print(f"  [Neural2-B] {clean_text[:40]}")
                mp3 = cloud_tts(clean_text, voice_name="ja-JP-Neural2-B", rate="0.85")
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(tp, 'wb') as f: f.write(mp3)
                temp_files.append(tp)
                
                # Insert 1.5s pause after narrator situation (if it's the prompt)
                temp_files.append(silence_1_5s)
                idx += 1
            else:
                # Character speech: Split prefix (一番。) from dialogue if present
                match_prefix = re.match(r'^(一|二|三|四)番[。、](.*)$', clean_text)
                if match_prefix:
                    number_text = match_prefix.group(1) + "番。"
                    dialogue_text = match_prefix.group(2).strip()
                    
                    # Narrator reads the number
                    print(f"  [Neural2-B Narrator] {number_text}")
                    mp3_num = cloud_tts(number_text, voice_name="ja-JP-Neural2-B", rate="0.90")
                    tp_num = os.path.join(temp_dir, f'{idx:03d}_num.mp3')
                    with open(tp_num, 'wb') as f: f.write(mp3_num)
                    temp_files.append(tp_num)
                    
                    # 0.5s pause after number
                    temp_files.append(silence_0_5s)
                    idx += 1

                    # Cloud TTS reads the dialogue
                    dialogue_voice = get_cloud_voice(speaker)
                    print(f"  [Cloud {dialogue_voice}] {speaker}: {dialogue_text}")
                    mp3_diag = cloud_tts(dialogue_text, voice_name=dialogue_voice, rate="0.85")
                    tp_diag = os.path.join(temp_dir, f'{idx:03d}_diag.mp3')
                    with open(tp_diag, 'wb') as f: f.write(mp3_diag)
                    temp_files.append(tp_diag)
                    
                    # 2.0s pause after dialogue completion
                    temp_files.append(silence_2_0s)
                    idx += 1
                else:
                    # No number prefix found, just Cloud TTS
                    dialogue_voice = get_cloud_voice(speaker)
                    print(f"  [Cloud {dialogue_voice}] {speaker}: {clean_text}")
                    mp3_diag = cloud_tts(clean_text, voice_name=dialogue_voice, rate="0.85")
                    tp_diag = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    with open(tp_diag, 'wb') as f: f.write(mp3_diag)
                    temp_files.append(tp_diag)
                    idx += 1

        # Concat
        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files:
                f.write(f"file '{os.path.abspath(tf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                        '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

        for tf in temp_files:
            if "silence" not in tf and os.path.exists(tf): os.remove(tf)
        if os.path.exists(list_file): os.remove(list_file)

        size = os.path.getsize(output_path)
        print(f"  ✅ {task_id}.mp3 ({size:,} bytes)")
        success += 1

    except Exception as e:
        print(f"  ❌ Error: {e}")
        errors.append(task_id)

print(f"Complete: {success} succeeded")
