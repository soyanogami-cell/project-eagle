import json, urllib.request, base64, subprocess, os

env_file = ".env"
api_key = None
with open(env_file, 'r') as f:
    for line in f:
        if line.startswith("GOOGLE_CLOUD_TTS_API_KEY="):
            api_key = line.strip().split("=")[1].strip('"\'')
            break
CLOUD_TTS_URL = f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}"

def cloud_tts_fast(text):
    ssml = f"<speak><prosody rate='0.85'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": "ja-JP-Neural2-B"},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    return base64.b64decode(json.loads(urllib.request.urlopen(req).read().decode())['audioContent'])

def cloud_tts_orig(text):
    ssml = f'<speak><break time="1.5s"/>{text}<break time="1.5s"/></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': 0.8}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    return base64.b64decode(json.loads(urllib.request.urlopen(req).read().decode())['audioContent'])

def get_duration(mp3_bytes, tmp_name):
    with open(tmp_name, 'wb') as f: f.write(mp3_bytes)
    res = subprocess.run(["./frontend/node_modules/ffmpeg-static/ffmpeg", "-i", tmp_name], capture_output=True, text=True)
    import re
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
    return float(m.group(1))*3600 + float(m.group(2))*60 + float(m.group(3))

text_orig = "男の人はこの後、まず何をしなければなりませんか。"
text_new = "男の人はこのあと、まず何をしなければなりませんか。"

D_orig_fast = get_duration(cloud_tts_fast(text_orig), "orig_fast.mp3") - 0.05
D_new_fast = get_duration(cloud_tts_fast(text_new), "new_fast.mp3")
D_orig = get_duration(cloud_tts_orig(text_orig), "orig_true.mp3")

print(f"D_orig_fast = {D_orig_fast}")
print(f"D_new_fast = {D_new_fast}")
print(f"D_orig (True Orig Q) = {D_orig}")

D_junk = D_new_fast + D_orig - D_orig_fast
print(f"I should slice the ruined file at D_junk = {D_junk}")

