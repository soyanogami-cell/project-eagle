import os
import json
import base64
import urllib.request
import urllib.error

env_path = os.path.join('..', '.env')
with open(env_path, 'r') as f:
    env = f.read()

cloud_key = None
for l in env.split('\n'):
    if l.startswith('GOOGLE_CLOUD_TTS_API_KEY='):
        cloud_key = l.split('=',1)[1].strip()
        break

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def synthesize_nyao(text, output_file, voice_name="ja-JP-Neural2-B"):
    # Using Neural2-B with max pitch for extreme anime girl effect
    payload = {
        "input": {"text": text},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {
            "audioEncoding": "MP3",
            "speakingRate": 1.15,
            "pitch": 20.0, # +20 semitones (max) - extremely cute/anime
            "volumeGainDb": 3.0
        }
    }
    
    req = urllib.request.Request(
        CLOUD_TTS_URL,
        data=json.dumps(payload).encode('utf-8'),
        headers={'Content-Type': 'application/json'}
    )
    
    try:
        resp = urllib.request.urlopen(req)
        data = json.loads(resp.read().decode('utf-8'))
        mp3 = base64.b64decode(data['audioContent'])
        with open(output_file, 'wb') as f:
            f.write(mp3)
        print(f"✅ Created: {output_file} (Voice: {voice_name}, Pitch: 20.0)")
    except urllib.error.HTTPError as e:
        error_msg = e.read().decode('utf-8')
        print(f"HTTPError on {output_file}: {e.code} - {error_msg}")
    except Exception as e:
        print(f"Error on {output_file}: {e}")

# Use text that forces a high inflection, specifically "nya-o"
synthesize_nyao("にゃお！", "../frontend/public/assets/audio/meow_happy.mp3")
synthesize_nyao("にゃおぉ〜〜ん...", "../frontend/public/assets/audio/meow_sad.mp3")
synthesize_nyao("にゃお、にゃお、にゃお", "../frontend/public/assets/audio/neko_purr.mp3")
