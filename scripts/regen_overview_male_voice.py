"""
Regenerate Overview audio files that contain male speakers.
Changes Puck → Orus for a deeper, clearly-male voice in Japanese.
"""
import os, json, re, time, base64, urllib.request, subprocess, wave

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={gemini_key}'

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

def get_voice(speaker):
    """Orus for male (deep & mature), Kore for female"""
    if "男" in speaker: return "Orus"
    if "女" in speaker: return "Kore"
    if "先生" in speaker: return "Orus"
    return "Orus"  # fallback

def cloud_tts_narrate(text, rate=0.85):
    ssml = f'<speak><prosody rate="{rate}">{text}</prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        return base64.b64decode(data['audioContent'])

def gemini_tts_speak(text, voice_name):
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    while True:
        try:
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                if 'content' not in data['candidates'][0]:
                    print("  [API Warning] No content in response, using Cloud TTS fallback")
                    return None
                parts = data['candidates'][0]['content']['parts']
                for p in parts:
                    if 'inlineData' in p:
                        return base64.b64decode(p['inlineData']['data'])
            return None
        except urllib.error.HTTPError as e:
            if e.code == 429:
                print("  [Rate Limit] Sleeping 30s...")
                time.sleep(30)
            else:
                raise

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

# Parse the overview data
js_path = './frontend/src/data/courses/jlpt_n3/listening_overview_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    text = f.read()

match = re.search(r'export const listeningOverviewData = (\[.*?\]);', text, re.DOTALL)
if not match:
    print("Could not find JSON array.")
    exit(1)

tasks = json.loads(match.group(1))

# Only regenerate tasks with male speakers
male_tasks = []
for t in tasks:
    has_male = any('"男' in json.dumps(line, ensure_ascii=False) for line in t.get('script', []) if line.get('speaker', '') != 'ナレーター')
    if has_male:
        male_tasks.append(t)

print(f"Found {len(male_tasks)} tasks with male speakers to regenerate\n")

success = 0
errors = []

for i, task in enumerate(male_tasks):
    task_id = task["id"]
    print(f"[{i+1}/{len(male_tasks)}] === {task_id} ===")

    temp_dir = os.path.join(OUT_DIR, 'temp_regen')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    try:
        for line in task["script"]:
            speaker = line["speaker"]
            clean_text = strip_ruby(line["text"])
            # Handle escaped newlines in text
            clean_text = clean_text.replace("\\n\\n", "\n\n").replace("\\n", "\n")

            if "ナレーター" in speaker:
                print(f"  [Neural2-B] ナレーター: {clean_text[:40]}")
                mp3_bytes = cloud_tts_narrate(clean_text)
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(tp, 'wb') as f: f.write(mp3_bytes)
                temp_files.append(tp)
            else:
                voice = get_voice(speaker)
                # Split long text into paragraphs
                paragraphs = [p.strip() for p in clean_text.split("\n\n") if p.strip()]

                if len(paragraphs) > 1:
                    for pi, para in enumerate(paragraphs):
                        print(f"  [Gemini {voice}] {speaker} Part {pi+1}: {para[:40]}...")
                        pcm = gemini_tts_speak(para, voice)
                        if pcm:
                            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                            pcm_to_mp3(pcm, tp)
                            temp_files.append(tp)
                        else:
                            print("  [Fallback] Using Cloud TTS")
                            fallback = cloud_tts_narrate(para)
                            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                            with open(tp, 'wb') as f: f.write(fallback)
                            temp_files.append(tp)
                        idx += 1
                        time.sleep(2)
                    continue
                else:
                    print(f"  [Gemini {voice}] {speaker}: {clean_text[:40]}...")
                    pcm = gemini_tts_speak(clean_text, voice)
                    if pcm:
                        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        pcm_to_mp3(pcm, tp)
                        temp_files.append(tp)
                    else:
                        print("  [Fallback] Using Cloud TTS")
                        fallback = cloud_tts_narrate(clean_text)
                        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        with open(tp, 'wb') as f: f.write(fallback)
                        temp_files.append(tp)

            idx += 1
            time.sleep(2)

        output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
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

    # Clean up temp dir
    for f in os.listdir(temp_dir):
        os.remove(os.path.join(temp_dir, f))

try:
    os.rmdir(os.path.join(OUT_DIR, 'temp_regen'))
except: pass

print(f"\n=== Complete: {success}/{len(male_tasks)} succeeded ===")
if errors:
    print(f"Errors: {errors}")
