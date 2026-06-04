import json
import urllib.request
import base64
import subprocess
import os

api_key = None
with open(".env", "r") as f:
    for line in f:
        if line.startswith("GOOGLE_CLOUD_TTS_API_KEY="):
            api_key = line.strip().split("=")[1].strip('"\'')
            break

text = "男の人はこの後、まず何をしなければなりませんか。"
ssml = f"<speak><prosody rate='0.85'>{text}</prosody></speak>"
payload = {
    "input": {"ssml": ssml},
    "voice": {"languageCode": "ja-JP", "name": "ja-JP-Neural2-B"},
    "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
}
req = urllib.request.Request(f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}", data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
with urllib.request.urlopen(req) as r:
    data = base64.b64decode(json.loads(r.read().decode('utf-8'))['audioContent'])

with open("test.mp3", "wb") as f: f.write(data)

FFMPEG = "./frontend/node_modules/ffmpeg-static/ffmpeg"
res = subprocess.run([FFMPEG, "-i", "test.mp3"], capture_output=True, text=True)
import re
m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
print("FFMPEG Duration:", m.group(0))

os.system("ls -l test.mp3")
