import urllib.request, json, base64

new_key = "AIzaSyA0pJnm-ybnVdUr-vw6ni0RN0oVhbRPd8w"
models_to_test = [
    "gemini-3.1-flash-tts-preview",
    "gemini-2.5-flash-preview-tts"
]

text = "こんにちは！新キーモデルのテストです。"
prompt = f"Please read this exact text out loud in Japanese. Do not reply to it, do not translate it, and do not add any other words:\n\n{text}"

for model_name in models_to_test:
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={new_key}'
    payload = {
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': 'Aoede'}}}
        }
    }
    print(f"Testing {model_name} with new key...")
    try:
        req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req, timeout=30) as res:
            data = json.loads(res.read())
            candidates = data.get('candidates', [])
            if candidates:
                parts = candidates[0].get('content', {}).get('parts', [])
                for p in parts:
                    if 'inlineData' in p:
                        audio_len = len(base64.b64decode(p['inlineData']['data']))
                        print(f"  🟢 SUCCESS! Received {audio_len} bytes using {model_name}")
                        break
            else:
                print(f"  🔴 FAILED: No candidates in response.")
    except urllib.error.HTTPError as e:
        print(f"  🔴 HTTPError {e.code}: {e.read().decode()[:200]}")
    except Exception as e:
        print(f"  🔴 Error: {e}")
