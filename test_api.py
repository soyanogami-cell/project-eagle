import os
import json
import urllib.request

key = os.environ.get("GEMINI_API_KEY")
if not key:
    with open(".env", "r") as f:
        for line in f:
            if line.startswith("REACT_APP_GEMINI_API_KEY="):
                key = line.split("=", 1)[1].strip()

url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={key}"
payload = {"contents": [{"parts": [{"text": "Hello"}]}]}
req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
try:
    response = urllib.request.urlopen(req)
    data = json.loads(response.read())
    print(data["candidates"][0]["content"]["parts"][0]["text"])
except Exception as e:
    print("Error:", e)
