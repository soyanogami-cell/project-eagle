import urllib.request, json

gemini_key = "AIzaSyAl6T7CXmV4MwfbH0qoAloDQzt9aOtVEFo"
GEMINI_URL = f"https://generativelanguage.googleapis.com/v1beta/models?key={gemini_key}"

req = urllib.request.Request(GEMINI_URL)
try:
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        print("=== Available Models ===")
        for model in data.get('models', []):
            name = model['name']
            modes = model.get('supportedGenerationMethods', [])
            print(f"- {name} (modes: {modes})")
except Exception as e:
    print("ERROR:", e)
