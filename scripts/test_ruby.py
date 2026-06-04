import json
import urllib.request
env_file = "frontend/.env"
api_key = None
with open(env_file, 'r') as f:
    for line in f:
        if line.startswith("REACT_APP_GOOGLE_CLOUD_API_KEY="):
            api_key = line.strip().split("=")[1].strip('"\'')
            break

text = "男の人はこの後、まず何をしなければなりませんか。"
ssml = f"<speak><prosody rate='0.85'>{text}</prosody></speak>"
payload = {
    "input": {"ssml": ssml},
    "voice": {"languageCode": "ja-JP", "name": "ja-JP-Neural2-B"},
    "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
}
req = urllib.request.Request(f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}", data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
try:
    with urllib.request.urlopen(req) as r:
        print("Success")
except Exception as e:
    print(e.read())
