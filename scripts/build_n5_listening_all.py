import os, json, base64, urllib.request, subprocess, time, shutil, re

OUT_DIR = './frontend/public/assets/audio'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def get_voice(speaker):
    speaker = speaker.lower() if speaker else ""
    if "男" in speaker: return "ja-JP-Neural2-C"
    if "女" in speaker: return "ja-JP-Neural2-B"
    return "ja-JP-Neural2-B"

def cloud_tts(text, voice_name="ja-JP-Neural2-B", rate=0.9, pause_before=0.5, pause_after=0.5):
    ssml = f'<speak><break time="{pause_before}s"/><prosody rate="{rate}">{text}</prosody><break time="{pause_after}s"/></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 48000}
    }
    for attempt in range(5):
        try:
            req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            time.sleep(2)
    raise Exception("Cloud TTS failed")

def strip_ruby(text):
    return re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)

def build_listening_file(task, out_name):
    output_path = os.path.join(OUT_DIR, f'{out_name}.mp3')
    print(f"\n=== {out_name} ===")
    
    temp_dir = os.path.join(OUT_DIR, f'temp_{out_name}')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    if task.get("q_pronunciation") or task.get("question"):
        q_text = task.get("q_pronunciation") or task.get("question")
        q_text = strip_ruby(q_text)
        print(f"  [Narrator] {q_text[:40]}...")
        mp3 = cloud_tts(q_text, "ja-JP-Neural2-B", rate=0.85, pause_before=0.5, pause_after=1.5)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp); idx += 1

    if task.get("script"):
        for line in task["script"]:
            voice = get_voice(line["speaker"])
            text = strip_ruby(line["text"])
            print(f"  [{voice[-1]}] {line['speaker']}: {text[:35]}...")
            mp3 = cloud_tts(text, voice, rate=0.9, pause_before=0.5, pause_after=0.8)
            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
            with open(tp, 'wb') as f: f.write(mp3)
            temp_files.append(tp); idx += 1
            time.sleep(0.2)
            
    # Add a brief pause at the end
    silence_ssml = f'<speak><break time="1s"/></speak>'
    payload = {
        'input': {'ssml': silence_ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 48000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        mp3 = base64.b64decode(json.loads(res.read())['audioContent'])
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        with open(tp, 'wb') as f: f.write(mp3)
        temp_files.append(tp); idx += 1

    list_file = os.path.join(temp_dir, 'filelist.txt')
    with open(list_file, 'w') as f:
        for tf in temp_files: f.write(f"file '{os.path.abspath(tf)}'\n")
    
    subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                    '-codec:a', 'libmp3lame', '-b:a', '192k', '-ar', '48000', output_path], capture_output=True)

    for tf in temp_files: os.remove(tf)
    os.remove(list_file)
    shutil.rmtree(temp_dir)
    print(f"  ✅ {out_name}.mp3")

if __name__ == '__main__':
    with open('./frontend/src/data/n5_listening.json', 'r') as f:
        data = json.load(f)
    
    for task in data:
        # Regenerate ALL to be absolutely sure we strip any AI hallucinations
        build_listening_file(task, task['id'])
        time.sleep(0.5)
    
    print("DONE!")
