import os
import json
import urllib.request
import urllib.error

keys = {
    "GOOGLE_API_KEY": "AIzaSyDEQGzV5ufv4_CVCtRkQIkqYxyBMyGpPcs",
    "GOOGLE_CLOUD_TTS_API_KEY": "AIzaSyDFc1BbNUnrIUnlarAVQCVVX8ODyjiL2UY"
}

payload = {
    'input': {'text': "こんにちは。お元気ですか。"},
    'voice': {'languageCode': 'ja-JP', 'name': "ja-JP-Chirp3-HD-Puck"},
    'audioConfig': {'audioEncoding': 'MP3'}
}

for name, key in keys.items():
    print(f"\n--- Testing Key for Google Cloud TTS: {name} ---")
    url = f"https://texttospeech.googleapis.com/v1/text:synthesize?key={key}"
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=10) as res:
            data = json.loads(res.read())
            if 'audioContent' in data:
                print(f"✅ {name}: SUCCESS! Audio size: {len(data['audioContent'])} bytes")
            else:
                print(f"❓ {name}: Response received but no audioContent.")
    except urllib.error.HTTPError as e:
        err_msg = e.read().decode('utf-8')
        try:
            err_json = json.loads(err_msg)
            reason = err_json.get('error', {}).get('message', 'Unknown Error')
        except Exception:
            reason = err_msg[:100]
        print(f"❌ {name}: Failed ({e.code}) - {reason}")
    except Exception as e:
        print(f"❌ {name}: Failed - {e}")
