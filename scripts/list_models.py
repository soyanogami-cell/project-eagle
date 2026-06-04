import json
import urllib.request

env_vars = {}
with open('.env', 'r') as f:
    for line in f:
        line = line.strip()
        if line and '=' in line and not line.startswith('#'):
            key, val = line.split('=', 1)
            env_vars[key] = val

api_key = env_vars.get('GEMINI_TTS_API_KEY_NEW') or env_vars.get('REACT_APP_GEMINI_API_KEY')

url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
try:
    with urllib.request.urlopen(url) as response:
        result = json.loads(response.read().decode())
        for model in result.get('models', []):
            if 'generateContent' in model.get('supportedGenerationMethods', []):
                print(model['name'])
except Exception as e:
    print("Error:", e)
    if hasattr(e, 'read'):
        print(e.read().decode())
