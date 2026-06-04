import os, json, base64, urllib.request, subprocess

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def synthesize_nyao(text, output_file):
    payload = {
        "input": {"text": text},
        "voice": {"languageCode": "ja-JP", "name": "ja-JP-Neural2-B"},
        "audioConfig": {
            "audioEncoding": "MP3",
            "speakingRate": 1.1,
            "pitch": 20.0,
            "volumeGainDb": 3.0
        }
    }
    
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    resp = urllib.request.urlopen(req)
    data = json.loads(resp.read().decode('utf-8'))
    mp3 = base64.b64decode(data['audioContent'])
    
    temp_file = output_file + ".tmp.mp3"
    with open(temp_file, 'wb') as f:
        f.write(mp3)
        
    ffmpeg_cmd = [
        "./frontend/node_modules/ffmpeg-static/ffmpeg", "-y",
        "-i", temp_file,
        "-filter:a", "asetrate=24000*1.35,atempo=1/1.35",
        output_file
    ]
    subprocess.run(ffmpeg_cmd, capture_output=True)
    os.remove(temp_file)
    print(f"✅ Created ULTRA HIGH PITCH: {output_file}")

synthesize_nyao("にゃお！", "./frontend/public/assets/audio/meow_happy.mp3")
synthesize_nyao("にゃおぉ〜〜ん...", "./frontend/public/assets/audio/meow_sad.mp3")
synthesize_nyao("にゃお、にゃお、にゃお♡", "./frontend/public/assets/audio/neko_purr.mp3")
