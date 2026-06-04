"""
Regenerate Expression 021-040 audio with Hybrid TTS
- Narrator: Cloud TTS ja-JP-Neural2-B
- Characters: Gemini 3.1 Flash TTS Preview (Kore=female, Iapetus=male)
Matching the voice configuration used for 001-020.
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
if not keys:
    # Fallback to REACT_APP_GEMINI_API_KEY
    for l in env.split('\n'):
        if l.startswith('REACT_APP_GEMINI_API_KEY='):
            val = l.split('=',1)[1].strip()
            if val not in keys:
                keys.append(val)

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
gemini_call_counter = 0

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

def get_gemini_voice(speaker):
    """Match the voice mapping used in build_n3_expression_audio_hybrid.py for consistency"""
    if "男" in speaker: return "Iapetus"
    if "女" in speaker: return "Kore"
    if "学生" in speaker: return "Iapetus"  # male student default
    return "Iapetus"  # fallback

def cloud_tts(text, voice_name="ja-JP-Neural2-B", rate="0.85"):
    ssml = f"<speak><prosody rate='{rate}'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'),
                                headers={'Content-Type': 'application/json'})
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
        key = keys[gemini_call_counter % len(keys)]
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
                wait = min((attempt + 1) * 20, 120)
                print(f"    ⏳ Rate limited, waiting {wait}s...")
                time.sleep(wait)
            else:
                raise
    return None

def pcm_to_mp3(pcm_data, mp3_path):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(24000)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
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

# Load JSON data
js_path = './frontend/src/data/courses/jlpt_n3/listening_expression_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    text = f.read()

match = re.search(r'export const listeningExpressionData = (\[.*?\]);', text, re.DOTALL)
if not match:
    print("Could not find JSON array.")
    exit(1)

tasks = json.loads(match.group(1))

# Target only tasks 021-040 (indices 20-39)
target_tasks = tasks[20:40]
print(f"Regenerating {len(target_tasks)} expression audio files (021-040) with Hybrid TTS...\n")
print(f"Using {len(keys)} Gemini API key(s)\n")

success = 0
errors = []

for i, task in enumerate(target_tasks):
    task_id = task["id"]
    print(f"[{i+1}/{len(target_tasks)}] === {task_id} ===")

    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')

    temp_dir = os.path.join(OUT_DIR, 'temp_regen_hybrid')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        if not task.get("script"):
            print("  ❌ No script found. Skipping.")
            continue

        for line in task["script"]:
            speaker = line["speaker"]
            clean_text = strip_ruby(line["text"])

            if "ナレーター" in speaker:
                print(f"  [Cloud Neural2-B] {clean_text[:50]}")
                mp3 = cloud_tts(clean_text, voice_name="ja-JP-Neural2-B", rate="0.85")
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(tp, 'wb') as f: f.write(mp3)
                temp_files.append(tp)
                temp_files.append(silence_1_5s)
                idx += 1
            else:
                match_prefix = re.match(r'^(一|二|三|四)番[。、](.*)$', clean_text)
                voice_name = get_gemini_voice(speaker)

                if match_prefix:
                    number_text = match_prefix.group(1) + "番。"
                    dialogue_text = match_prefix.group(2).strip()

                    # Narrator reads the number
                    print(f"  [Cloud Neural2-B] {number_text}")
                    mp3_num = cloud_tts(number_text, voice_name="ja-JP-Neural2-B", rate="0.90")
                    tp_num = os.path.join(temp_dir, f'{idx:03d}_num.mp3')
                    with open(tp_num, 'wb') as f: f.write(mp3_num)
                    temp_files.append(tp_num)
                    temp_files.append(silence_0_5s)
                    idx += 1

                    # Gemini TTS reads the dialogue
                    print(f"  [Gemini {voice_name}] {speaker}: {dialogue_text[:40]}")
                    pcm = gemini_tts(dialogue_text, voice_name=voice_name)
                    if pcm:
                        tp_diag = os.path.join(temp_dir, f'{idx:03d}_diag.mp3')
                        pcm_to_mp3(pcm, tp_diag)
                        temp_files.append(tp_diag)
                    else:
                        print(f"    ⚠️ Gemini TTS returned None, using Cloud TTS fallback")
                        mp3_fb = cloud_tts(dialogue_text, voice_name="ja-JP-Neural2-C" if "男" in speaker else "ja-JP-Wavenet-A", rate="0.85")
                        tp_fb = os.path.join(temp_dir, f'{idx:03d}_diag.mp3')
                        with open(tp_fb, 'wb') as f: f.write(mp3_fb)
                        temp_files.append(tp_fb)

                    temp_files.append(silence_2_0s)
                    idx += 1
                    time.sleep(4)
                else:
                    print(f"  [Gemini {voice_name}] {speaker}: {clean_text[:40]}")
                    pcm = gemini_tts(clean_text, voice_name=voice_name)
                    if pcm:
                        tp_diag = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        pcm_to_mp3(pcm, tp_diag)
                        temp_files.append(tp_diag)
                    idx += 1
                    time.sleep(4)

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
        print(f"  ✅ {task_id}.mp3 ({size:,} bytes)\n")
        success += 1

    except Exception as e:
        print(f"  ❌ Error: {e}")
        errors.append(task_id)

    # Cleanup temp
    for path in os.listdir(temp_dir):
        if not path.startswith("silence"):
            try: os.remove(os.path.join(temp_dir, path))
            except: pass

print(f"\n=== Complete: {success}/{len(target_tasks)} succeeded ===")
if errors:
    print(f"Errors: {errors}")
