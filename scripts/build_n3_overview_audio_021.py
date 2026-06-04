"""
N3 Listening Audio Generator for Overview 021 - Hybrid (Neural2 + Gemini TTS)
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

def get_gemini_voice(speaker):
    s = speaker
    if "男" in s or "夫" in s or "父" in s or "管理人" in s or "患者" in s:
        return "Puck"
    if "女" in s or "母" in s or "妻" in s:
        return "Kore"
    if any(k in s for k in ["先生", "教授"]):
        return "Puck"
    return "Puck"

def cloud_tts_narrate(text, rate=0.8):
    ssml = f'<speak><break time="1.5s"/>{text}<break time="1.5s"/></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': rate}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        return base64.b64decode(data['audioContent'])

def cloud_tts_narrate_end(text, rate=0.8):
    ssml = f'<speak><break time="2s"/>{text}</speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': rate}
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
    js_text = f.read()

tasks = []
ids = re.findall(r'n3_listen_overview_custom_\d{3}', js_text)
ids = list(dict.fromkeys(ids))

for task_id in ids:
    start_idx = js_text.find(f'"{task_id}"')
    if start_idx == -1:
        start_idx = js_text.find(task_id)
    block = js_text[start_idx:start_idx+5000]
    q_match = re.search(r'"question":\s*"(.*?)"', block)
    question = q_match.group(1) if q_match else ""
    script_match = re.search(r'"script":\s*\[([\s\S]*?)\]\s*,\s*"options"', block)
    lines = []
    if script_match:
        for m in re.finditer(r'(?:"speaker"|speaker):\s*"([^"]+)",\s*(?:"text"|text):\s*"([^"]+)"', script_match.group(1)):
            lines.append({"speaker": m.group(1), "text": m.group(2)})
    tasks.append({"id": task_id, "question": question, "lines": lines})

# Target only 021
targets = [t for t in tasks if t["id"] == "n3_listen_overview_custom_021"]

for task in targets:
    task_id = task["id"]
    print(f"\n=== Generating {task_id} ===")
    temp_dir = os.path.join(OUT_DIR, 'temp_overview_021')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    for line in task["lines"]:
        if line["speaker"] == "ナレーター":
            # Use Cloud TTS for narrator
            print(f"  [Cloud TTS] {line['speaker']}: {line['text'][:40]}...")
            if idx == 0:
                mp3_bytes = cloud_tts_narrate(line["text"])
            else:
                mp3_bytes = cloud_tts_narrate_end(line["text"])
            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(tp, 'wb') as f: f.write(mp3_bytes)
            temp_files.append(tp)
        else:
            # Use Gemini TTS for dialogue
            voice = get_gemini_voice(line["speaker"])
            # For long texts with \n, split into paragraphs and generate separately
            text = line["text"].replace("\\n\\n", "\n\n").replace("\\n", "\n")
            paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
            
            if len(paragraphs) > 1:
                for pi, para in enumerate(paragraphs):
                    print(f"  [Gemini] {line['speaker']} → {voice} | Part {pi+1}: {para[:40]}...")
                    pcm = gemini_tts_speak(para, voice)
                    if pcm:
                        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        pcm_to_mp3(pcm, tp)
                        temp_files.append(tp)
                    else:
                        print("  [Fallback] Using Cloud TTS")
                        fallback_mp3 = cloud_tts_narrate(para)
                        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                        with open(tp, 'wb') as f: f.write(fallback_mp3)
                        temp_files.append(tp)
                    idx += 1
                    time.sleep(2)
                continue
            else:
                print(f"  [Gemini] {line['speaker']} → {voice} | {line['text'][:40]}...")
                pcm = gemini_tts_speak(line["text"], voice)
                if pcm:
                    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    pcm_to_mp3(pcm, tp)
                    temp_files.append(tp)
                else:
                    print("  [Fallback] Using Cloud TTS")
                    fallback_mp3 = cloud_tts_narrate(line["text"])
                    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
                    with open(tp, 'wb') as f: f.write(fallback_mp3)
                    temp_files.append(tp)
        idx += 1
        time.sleep(1)

    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    list_file = os.path.join(temp_dir, 'filelist.txt')
    with open(list_file, 'w') as f:
        for tf in temp_files:
            f.write(f"file '{os.path.abspath(tf)}'\n")
    subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                    '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

    for tf in temp_files: os.remove(tf)
    os.remove(list_file)
    os.rmdir(temp_dir)
    print(f"  [Success] {output_path} ({os.path.getsize(output_path):,} bytes)")

print("\n=== Done ===")
