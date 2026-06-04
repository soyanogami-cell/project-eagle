import os, json, urllib.request

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]

url = f'https://texttospeech.googleapis.com/v1/voices?key={cloud_key}'
try:
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        ja_voices = [v['name'] for v in data['voices'] if 'ja-JP' in v['languageCodes']]
        print("Available ja-JP voices:", ja_voices)
except Exception as e:
    print(f"Error: {e}")
