import urllib.request, json

keys = {
    "REACT_APP_GEMINI_API_KEY": "AIzaSyDEQGzV5ufv4_CVCtRkQIkqYxyBMyGpPcs",
    "GEMINI_TTS_API_KEY": "AIzaSyDUegZ_5ZPhVzazLYWjqlKobF7sKv1WRwE",
    "GEMINI_TTS_API_KEY_NEW": "AIzaSyD7LFoRDvhWcKn3ry8HoWop4ltf3dEx0a4",
    "HARDCODED_KEY": "AIzaSyAl6T7CXmV4MwfbH0qoAloDQzt9aOtVEFo"
}

models = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]

def test_key_model(key_name, key_val, model_name):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={key_val}"
    payload = {
        "contents": [{"parts": [{"text": "テスト"}]}],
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
    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            data = json.loads(response.read().decode('utf-8'))
            print(f"  [SUCCESS] {key_name} + {model_name}")
            return True
    except urllib.error.HTTPError as e:
        err = e.read().decode('utf-8')
        print(f"  [FAIL] {key_name} + {model_name} -> HTTP {e.code}: {err[:120]}")
        return False
    except Exception as e:
        print(f"  [FAIL] {key_name} + {model_name} -> Error: {e}")
        return False

for name, val in keys.items():
    print(f"Testing key: {name} ({val[:8]}...)")
    for model in models:
        test_key_model(name, val, model)
