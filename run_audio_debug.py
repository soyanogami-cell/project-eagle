import urllib.request
import urllib.error
import urllib.parse
import json
import os

key = os.environ.get("GEMINI_API_KEY")
if not key:
    with open(".env", "r") as f:
        for line in f:
            if line.startswith("REACT_APP_GEMINI_API_KEY="):
                key = line.split("=", 1)[1].strip()

url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key={key}"
payload = {
    "contents": [{"parts": [{"text": "Testing rate limit"}]}],
    "generationConfig": {
        "responseModalities": ["AUDIO"]
    }
}
req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})

try:
    response = urllib.request.urlopen(req)
    print("Success: API works!")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print(e.read().decode('utf-8'))
except Exception as e:
    print("Other error:", e)
