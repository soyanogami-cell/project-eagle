import urllib.request, json, time, os

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]
GEMINI_URL = f'https://generativelanguage.googleapis.com/v1beta/models?key={gemini_key}'

req = urllib.request.Request(GEMINI_URL)
try:
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        for model in data.get('models', []):
            if 'tts' in model['name'] or '2.5' in model['name']:
                print(model['name'])
except Exception as e:
    print("ERROR:", e)
