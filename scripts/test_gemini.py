import os
import json
import urllib.request
import re

# Read .env
env_vars = {}
with open('.env', 'r') as f:
    for line in f:
        line = line.strip()
        if line and '=' in line and not line.startswith('#'):
            key, val = line.split('=', 1)
            env_vars[key] = val

api_key = env_vars.get('GEMINI_TTS_API_KEY_NEW') or env_vars.get('REACT_APP_GEMINI_API_KEY')

with open('frontend/src/data/courses/eiken_5/mock1_vocab.js', 'r') as f:
    vocab = f.read()

data = json.dumps({
    "contents": [{
        "parts": [{"text": f"以下のデータは英検5級の模擬試験問題です。\n悪問（正解が複数ある、範囲外、不自然）がないかプロの視点でチェックしてください。\n{vocab[:1000]}"}]
    }]
})

url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"

req = urllib.request.Request(url, data=data.encode('utf-8'), headers={'Content-Type': 'application/json'})
try:
    with urllib.request.urlopen(req) as response:
        result = json.loads(response.read().decode())
        print(result['candidates'][0]['content']['parts'][0]['text'])
except Exception as e:
    print("Error:", e)
    if hasattr(e, 'read'):
        print(e.read().decode())
