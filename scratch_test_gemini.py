import urllib.request
import json

api_key = "AIzaSyANJE4WQtwl8jjknSNqHtWpALyBrUBbBcI"
url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
payload = {
    "contents": [{"parts":[{"text": "Translate 'hello' to French."}]}]
}
req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
try:
    resp = urllib.request.urlopen(req)
    result = json.loads(resp.read().decode())
    print(result['candidates'][0]['content']['parts'][0]['text'].strip())
except Exception as e:
    print("Error:", e)
