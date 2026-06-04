import os, urllib.request, json

keys = {
    "REACT_APP_GEMINI_API_KEY": "AIzaSyDEQGzV5ufv4_CVCtRkQIkqYxyBMyGpPcs",
    "GEMINI_TTS_API_KEY": "AIzaSyDUegZ_5ZPhVzazLYWjqlKobF7sKv1WRwE",
    "GEMINI_TTS_API_KEY_NEW": "AIzaSyD7LFoRDvhWcKn3ry8HoWop4ltf3dEx0a4",
    "HARDCODED_KEY_USER": "AIzaSyAl6T7CXmV4MwfbH0qoAloDQzt9aOtVEFo"
}

model = "gemini-3.1-flash-tts-preview"
payload = {
    "contents": [{"parts": [{"text": "テスト。"}]}],
    "generationConfig": {
        "responseModalities": ["AUDIO"],
        "speechConfig": {
             "voiceConfig": {
                  "prebuiltVoiceConfig": {
                       "voiceName": "Aoede"
                  }
             }
        }
    }
}

for name, key in keys.items():
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            res_data = response.read()
            data = json.loads(res_data)
            print(f"Key {name}: SUCCESS")
    except urllib.error.HTTPError as e:
        err_out = e.read().decode('utf-8')
        print(f"Key {name}: HTTP {e.code} - {err_out[:150]}")
    except Exception as e:
        print(f"Key {name}: Error - {e}")
