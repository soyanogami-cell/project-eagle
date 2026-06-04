import os, json, base64, urllib.request

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro-preview-tts:generateContent?key={gemini_key}'

payload = {
    'contents': [{'parts': [{'text': "こんにちは"}]}],
    'generationConfig': {
        'responseModalities': ['AUDIO'],
        'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': "Puck"}}}
    }
}
req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
try:
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        mime = data['candidates'][0]['content']['parts'][0]['inlineData']['mimeType']
        print(f"SUCCESS MIME type: {mime}")
except urllib.error.HTTPError as e:
    print("ERROR:", e.read().decode())
except Exception as e:
    print("ERROR:", e)
