import os
import json
import base64
import urllib.request
import urllib.error

keys = {
    "REACT_APP_GEMINI_API_KEY": "AIzaSyDEQGzV5ufv4_CVCtRkQIkqYxyBMyGpPcs",
    "GEMINI_TTS_API_KEY": "AIzaSyDUegZ_5ZPhVzazLYWjqlKobF7sKv1WRwE",
    "GEMINI_TTS_API_KEY_NEW": "AIzaSyD7LFoRDvhWcKn3ry8HoWop4ltf3dEx0a4"
}

models = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-2.5-flash-tts-preview",
    "gemini-2.5-pro-tts",
    "gemini-2.5-flash-preview-tts",
    "gemini-2.0-flash-exp",
    "gemini-3.1-flash-tts-preview"
]

payload = {
    'contents': [{'parts': [{'text': "こんにちは"}]}],
    'generationConfig': {
        'responseModalities': ['AUDIO'],
        'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': "Puck"}}}
    }
}

for key_name, key in keys.items():
    print(f"\n--- Testing Key: {key_name} ---")
    for model in models:
        url = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}'
        req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=10) as res:
                data = json.loads(res.read())
                if 'candidates' in data and len(data['candidates']) > 0:
                    parts = data['candidates'][0].get('content', {}).get('parts', [])
                    if len(parts) > 0 and 'inlineData' in parts[0]:
                        mime = parts[0]['inlineData']['mimeType']
                        print(f"✅ {model}: SUCCESS! MIME: {mime}")
                    else:
                        print(f"❓ {model}: Response received but no audio inlineData found.")
                else:
                    print(f"❓ {model}: Response received but no candidates.")
        except urllib.error.HTTPError as e:
            err_msg = e.read().decode('utf-8')
            try:
                err_json = json.loads(err_msg)
                reason = err_json.get('error', {}).get('message', 'Unknown Error')
            except Exception:
                reason = err_msg[:100]
            print(f"❌ {model}: Failed ({e.code}) - {reason}")
        except Exception as e:
            print(f"❌ {model}: Failed - {e}")
