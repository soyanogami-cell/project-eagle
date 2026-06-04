import json, re, os, subprocess, tempfile, urllib.request, base64

env_file = ".env"
api_key = None
with open(env_file, 'r') as f:
    for line in f:
        if line.startswith("GOOGLE_CLOUD_TTS_API_KEY="):
            api_key = line.strip().split("=")[1].strip('"\'')
            break
CLOUD_TTS_URL = f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}"

def _req(ssml, rate):
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': rate}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    return base64.b64decode(json.loads(urllib.request.urlopen(req).read().decode())['audioContent'])

def cloud_tts_fast(text):
    return _req(f"<speak><prosody rate='0.85'>{text}</prosody></speak>", 1.0)
def cloud_tts_orig(text):
    return _req(f'<speak><break time="1.5s"/>{text}<break time="1.5s"/></speak>', 0.8)

FFMPEG = "./frontend/node_modules/ffmpeg-static/ffmpeg"
def get_duration(mp3_bytes, tmp_name):
    with open(tmp_name, 'wb') as f: f.write(mp3_bytes)
    res = subprocess.run([FFMPEG, "-i", tmp_name], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
    return float(m.group(1))*3600 + float(m.group(2))*60 + float(m.group(3))

js_path = "frontend/src/data/courses/jlpt_n3/listening_task_custom.js"
with open(js_path, 'r', encoding='utf-8') as f: js_text = f.read()

ids = re.findall(r'id:\s*"([^"]+)"', js_text)
OUT_DIR = "frontend/public/assets/audio/n3_custom"
temp_dir = tempfile.mkdtemp()

fixed = 0
for task_id in ids:
    if not task_id.startswith("n3_listen_task_custom_"): continue
    # n3_listen_task_custom_004 AND 014 were NOT ruined because their files didn't exist when the original script ran!
    # They are still generating or generated properly by build_n3_audio_production.py.
    # To be safe, skip them.
    if task_id in ["n3_listen_task_custom_004", "n3_listen_task_custom_014"]:
        continue
        
    block = js_text[js_text.find(f'"{task_id}"'):][:3000]
    q = re.search(r'"?question"?\s*:\s*"(.*?)"', block)
    if not q: continue
    
    orig_clean = re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', q.group(1))
    if "この後" not in orig_clean: continue
    new_clean = orig_clean.replace("この後", "このあと")

    target_audio = os.path.join(OUT_DIR, f"{task_id}.mp3")
    if not os.path.exists(target_audio): continue

    print(f"Recovering {task_id}...")

    # Calculate D_junk
    D_orig_fast = get_duration(cloud_tts_fast(orig_clean), os.path.join(temp_dir, "of.mp3")) - 0.05
    D_new_fast = get_duration(cloud_tts_fast(new_clean), os.path.join(temp_dir, "nf.mp3"))
    D_orig = get_duration(cloud_tts_orig(orig_clean), os.path.join(temp_dir, "ot.mp3"))
    
    D_junk = D_new_fast + D_orig - D_orig_fast

    # Slice dialogue from ruined file
    dialog_path = os.path.join(temp_dir, "dialog.mp3")
    subprocess.run([FFMPEG, "-y", "-i", target_audio, "-ss", str(D_junk), "-acodec", "copy", dialog_path], capture_output=True)

    # Generate perfect new Question
    perfect_new_q = cloud_tts_orig(new_clean)
    perfect_q_path = os.path.join(temp_dir, "pq.mp3")
    with open(perfect_q_path, "wb") as f: f.write(perfect_new_q)

    # Concat
    list_path = os.path.join(temp_dir, "lst.txt")
    with open(list_path, "w") as f: f.write(f"file 'pq.mp3'\nfile 'dialog.mp3'\n")
    final_path = os.path.join(temp_dir, "final.mp3")
    subprocess.run([FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", list_path, "-c", "copy", final_path], capture_output=True)

    os.replace(final_path, target_audio)
    fixed += 1

print(f"Recovered {fixed} files beautifully.")
