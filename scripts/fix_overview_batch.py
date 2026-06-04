"""
Fix Overview Audio - Batch regenerate 17 broken files
Narrator: Cloud TTS ja-JP-Neural2-B
Dialogue: Gemini 2.5 Flash TTS (gemini-2.5-flash-preview-tts)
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
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key={gemini_key}'

# 17 broken IDs
BROKEN_IDS = [
    "n3_listen_overview_custom_001", "n3_listen_overview_custom_004",
    "n3_listen_overview_custom_006", "n3_listen_overview_custom_009",
    "n3_listen_overview_custom_014", "n3_listen_overview_custom_016",
    "n3_listen_overview_custom_017", "n3_listen_overview_custom_018",
    "n3_listen_overview_custom_019", "n3_listen_overview_custom_020",
    "n3_listen_overview_custom_023", "n3_listen_overview_custom_024",
    "n3_listen_overview_custom_025", "n3_listen_overview_custom_026",
    "n3_listen_overview_custom_028", "n3_listen_overview_custom_030",
    "n3_listen_overview_custom_032",
]

def strip_ruby(text):
    return re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\\1', text)

def get_voice(speaker):
    if "女" in speaker or "母" in speaker or "妻" in speaker:
        return "Kore"
    if "男" in speaker or "父" in speaker or "夫" in speaker:
        return "Puck"
    if "先生" in speaker or "教授" in speaker:
        return "Puck"
    return "Puck"

def cloud_tts(text, rate=0.8, is_end=False):
    if is_end:
        ssml = f'<speak><break time="2s"/>{text}</speak>'
    else:
        ssml = f'<speak><break time="1.5s"/>{text}<break time="1.5s"/></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': rate}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(),
                                headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        return base64.b64decode(json.loads(res.read())['audioContent'])

def gemini_tts(text, voice_name, retries=5):
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    for attempt in range(retries):
        try:
            req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(),
                                        headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                if 'content' not in data.get('candidates', [{}])[0]:
                    print(f'      [Warning] No content, attempt {attempt+1}')
                    time.sleep(5)
                    continue
                for p in data['candidates'][0]['content']['parts']:
                    if 'inlineData' in p:
                        return base64.b64decode(p['inlineData']['data'])
            return None
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = min((attempt + 1) * 15, 60)
                print(f'      [Rate Limit] Waiting {wait}s...')
                time.sleep(wait)
            else:
                print(f'      [Error] {e.code} {e.reason}')
                return None
    return None

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path],
                   capture_output=True)
    os.remove(wav_path)

# Parse JS data
js_path = './frontend/src/data/courses/jlpt_n3/listening_overview_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

tasks = []
ids = list(dict.fromkeys(re.findall(r'n3_listen_overview_custom_\d{3}', js_text)))
for task_id in ids:
    start_idx = js_text.find(f'"{task_id}"')
    if start_idx == -1:
        start_idx = js_text.find(task_id)
    block = js_text[start_idx:start_idx+6000]
    q_match = re.search(r'"question":\s*"(.*?)"', block)
    question = q_match.group(1) if q_match else ""
    script_match = re.search(r'"script":\s*\[([\s\S]*?)\]\s*,\s*"options"', block)
    lines = []
    if script_match:
        for m in re.finditer(r'"speaker":\s*"([^"]+)"[\s\S]*?"text":\s*"([^"]+)"', script_match.group(1)):
            lines.append({"speaker": m.group(1), "text": m.group(2)})
    tasks.append({"id": task_id, "question": question, "lines": lines})

targets = [t for t in tasks if t["id"] in BROKEN_IDS]
print(f"=== Fixing {len(targets)} broken overview audio files ===\n")

success = 0
errors = []

for i, task in enumerate(targets):
    task_id = task["id"]
    print(f"[{i+1}/{len(targets)}] {task_id}")
    
    temp_dir = os.path.join(OUT_DIR, 'temp_overview_fix')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0
    
    try:
        for line in task["lines"]:
            clean_text = strip_ruby(line["text"])
            
            if line["speaker"] == "ナレーター":
                print(f"  [Cloud TTS] ナレーター: {clean_text[:40]}...")
                mp3 = cloud_tts(clean_text, is_end=(idx > 0))
                tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                with open(tp, 'wb') as f:
                    f.write(mp3)
                temp_files.append(tp)
            else:
                voice = get_voice(line["speaker"])
                # Split long texts into paragraphs
                paragraphs = [p.strip() for p in clean_text.replace("\\n\\n", "\n\n").replace("\\n", "\n").split("\n\n") if p.strip()]
                
                if len(paragraphs) > 1:
                    for pi, para in enumerate(paragraphs):
                        print(f"  [Gemini Flash] {line['speaker']} → {voice} | Part {pi+1}: {para[:35]}...")
                        pcm = gemini_tts(para, voice)
                        if pcm:
                            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                            pcm_to_mp3(pcm, tp)
                            temp_files.append(tp)
                        else:
                            print(f"    [Fallback] Cloud TTS")
                            fb_voice = 'ja-JP-Neural2-B' if '女' not in line['speaker'] else 'ja-JP-Neural2-A'
                            mp3 = cloud_tts(para, rate=0.9)
                            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                            with open(tp, 'wb') as f:
                                f.write(mp3)
                            temp_files.append(tp)
                        idx += 1
                        time.sleep(2)
                    continue
                else:
                    print(f"  [Gemini Flash] {line['speaker']} → {voice}: {clean_text[:35]}...")
                    pcm = gemini_tts(clean_text, voice)
                    if pcm:
                        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        pcm_to_mp3(pcm, tp)
                        temp_files.append(tp)
                    else:
                        print(f"    [Fallback] Cloud TTS")
                        mp3 = cloud_tts(clean_text, rate=0.9)
                        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        with open(tp, 'wb') as f:
                            f.write(mp3)
                        temp_files.append(tp)
            
            idx += 1
            time.sleep(1)
        
        # Concat
        output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
        list_file = os.path.join(temp_dir, 'filelist.txt')
        with open(list_file, 'w') as f:
            for tf in temp_files:
                f.write(f"file '{os.path.abspath(tf)}'\n")
        subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                        '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)
        
        for tf in temp_files:
            os.remove(tf)
        os.remove(list_file)
        try:
            os.rmdir(temp_dir)
        except:
            pass
        
        size = os.path.getsize(output_path)
        dur_out = subprocess.run([FFMPEG, '-i', output_path], capture_output=True, text=True)
        dur = ""
        for l in dur_out.stderr.split('\n'):
            if 'Duration' in l:
                dur = l.strip()
        print(f"  ✅ {size:,} bytes | {dur}")
        success += 1
        
    except Exception as e:
        print(f"  ❌ Error: {e}")
        errors.append(task_id)
        for tf in temp_files:
            if os.path.exists(tf):
                os.remove(tf)
        try:
            os.rmdir(temp_dir)
        except:
            pass
    
    print()

print(f"{'='*50}")
print(f"Complete: {success}/{len(targets)} succeeded")
if errors:
    print(f"Failed: {errors}")
print(f"{'='*50}")
