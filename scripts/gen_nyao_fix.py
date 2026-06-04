import os, json, base64, urllib.request

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def synthesize_nyao(text, output_file):
    payload = {
        "input": {"text": text},
        # Wavenet-A is a very popular voice often used for cute/anime assistants in Japan
        "voice": {"languageCode": "ja-JP", "name": "ja-JP-Wavenet-A"},
        "audioConfig": {
            "audioEncoding": "MP3",
            "speakingRate": 1.15,
            "pitch": 18.0, # High pitch, but not distorted
            "volumeGainDb": 3.0
        }
    }
    
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    resp = urllib.request.urlopen(req)
    data = json.loads(resp.read().decode('utf-8'))
    mp3 = base64.b64decode(data['audioContent'])
    
    with open(output_file, 'wb') as f:
        f.write(mp3)
    print(f"✅ Created Natural Anime Voice: {output_file}")

synthesize_nyao("にゃお！", "./frontend/public/assets/audio/meow_happy.mp3")
synthesize_nyao("にゃおぉ〜〜ん...", "./frontend/public/assets/audio/meow_sad.mp3")
synthesize_nyao("にゃお、にゃお、にゃお", "./frontend/public/assets/audio/neko_purr.mp3")
