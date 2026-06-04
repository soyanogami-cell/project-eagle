import os, urllib.request, json, base64

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def test_cloud_voice(voice_name):
    print(f"\nTesting Google Cloud TTS voice: {voice_name}")
    payload = {
        'input': {'text': 'これはテストです。声の調子はどうですか？'},
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as res:
            audio_content = base64.b64decode(json.loads(res.read())['audioContent'])
            out_file = f"test_{voice_name.split('-')[-1]}.mp3"
            with open(out_file, 'wb') as f:
                f.write(audio_content)
            print(f"  Result: SUCCESS, saved to {out_file} ({len(audio_content)} bytes)")
    except Exception as e:
        print(f"  Result: Error - {e}")

test_cloud_voice('ja-JP-Chirp3-HD-Aoede')
test_cloud_voice('ja-JP-Chirp3-HD-Puck')
