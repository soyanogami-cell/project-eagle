import json
import re
import os
import subprocess
import urllib.request
import base64
import tempfile
import time

env_file = ".env"
api_key = None
with open(env_file, 'r') as f:
    for line in f:
        if line.startswith("GOOGLE_CLOUD_TTS_API_KEY="):
            api_key = line.strip().split("=")[1].strip('"\'')
            break

CLOUD_TTS_URL = f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}"

def cloud_tts(text, voice_name="ja-JP-Neural2-B"):
    ssml = f"<speak><prosody rate='0.85'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as response:
        return base64.b64decode(json.loads(response.read().decode('utf-8'))['audioContent'])

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

js_path = "frontend/src/data/courses/jlpt_n3/listening_task_custom.js"
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

ids = re.findall(r'id:\s*"([^"]+)"', js_text)

OUT_DIR = "frontend/public/assets/audio/n3_custom"
FFMPEG = "./frontend/node_modules/ffmpeg-static/ffmpeg"
temp_dir = tempfile.mkdtemp()

fixed_count = 0
for task_id in ids:
    if not task_id.startswith("n3_listen_task_custom_"): continue

    idx = js_text.find(f'"{task_id}"')
    if idx == -1: idx = js_text.find(task_id)
    block = js_text[idx:idx+3000]
    q = re.search(r'"?question"?\s*:\s*"(.*?)"', block)
    question = q.group(1) if q else ""

    orig_clean = strip_ruby(question)
    
    if "この後" not in orig_clean:
        continue

    target_audio = os.path.join(OUT_DIR, f"{task_id}.mp3")
    if not os.path.exists(target_audio):
        print(f"File missing, skipping: {target_audio}")
        continue
    
    print(f"Fixing {task_id}...")

    # 1. Generate original text (what was used originally)
    orig_mp3 = cloud_tts(orig_clean)
    orig_path = os.path.join(temp_dir, "orig.mp3")
    with open(orig_path, "wb") as f: f.write(orig_mp3)

    # Get exact duration using ffmpeg
    res = subprocess.run([FFMPEG, "-i", orig_path], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
    if not m:
        print("Could not find duration!")
        continue
    h, m_m, s = float(m.group(1)), float(m.group(2)), float(m.group(3))
    duration = h*3600 + m_m*60 + s
    # subtract 0.05 seconds just to ensure we don't clip the next spoken dialog
    duration = duration - 0.05

    # 2. Slice off the first 'duration' seconds from the target audio
    cropped_path = os.path.join(temp_dir, "cropped.mp3")
    subprocess.run([FFMPEG, "-y", "-i", target_audio, "-ss", str(duration), "-acodec", "copy", cropped_path], capture_output=True)

    # 3. Generate new text
    new_clean = orig_clean.replace("この後", "このあと")
    new_mp3 = cloud_tts(new_clean)
    new_path = os.path.join(temp_dir, "new.mp3")
    with open(new_path, "wb") as f: f.write(new_mp3)

    # 4. Concat new_path and cropped_path
    list_path = os.path.join(temp_dir, "list.txt")
    with open(list_path, "w") as f:
        f.write(f"file 'new.mp3'\nfile 'cropped.mp3'\n")
    
    final_path = os.path.join(temp_dir, "final.mp3")
    subprocess.run([FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", list_path, "-c", "copy", final_path], capture_output=True)

    # 5. Overwrite original
    os.replace(final_path, target_audio)
    fixed_count += 1
    print(f"Done replacing {task_id}")

print(f"All {fixed_count} fixes applied!")
