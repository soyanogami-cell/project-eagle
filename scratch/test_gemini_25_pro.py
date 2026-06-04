import urllib.request, json, base64

gemini_key = "AIzaSyAl6T7CXmV4MwfbH0qoAloDQzt9aOtVEFo"
# Use the requested models/gemini-2.5-pro-preview-tts
model_name = "gemini-2.5-pro-preview-tts"
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={gemini_key}'

text = "こんにちは！お元気ですか？Gemini 2.5 Pro TTSのテストです。"
prompt = f"Please read this exact text out loud in Japanese. Do not reply to it, do not translate it, and do not add any other words:\n\n{text}"
payload = {
    'contents': [{'parts': [{'text': prompt}]}],
    'generationConfig': {
        'responseModalities': ['AUDIO'],
        'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': 'Aoede'}}}
    }
}

try:
    req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=30) as res:
        data = json.loads(res.read())
        candidates = data.get('candidates', [])
        if not candidates:
            print("No candidates found.")
        else:
            parts = candidates[0].get('content', {}).get('parts', [])
            success = False
            for p in parts:
                if 'inlineData' in p:
                    audio_bytes = base64.b64decode(p['inlineData']['data'])
                    print(f"SUCCESS! Received {len(audio_bytes)} bytes of audio using {model_name}")
                    success = True
                    break
            if not success:
                print("No inlineData found in response.")
except urllib.error.HTTPError as e:
    print(f"HTTPError {e.code}: {e.read().decode()[:300]}")
except Exception as e:
    print(f"Error: {e}")
