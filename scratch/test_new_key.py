import os, urllib.request, json, time

key = "AIzaSyANJE4WQtwl8jjknSNqHtWpALyBrUBbBcI"
model = "gemini-3.1-flash-tts-preview"

print(f"\nTesting key {key} with {model}")
url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
payload = {
    "contents": [{"parts": [{"text": "テスト。"}]}],
    "generationConfig": {
        "responseModalities": ["AUDIO"],
        "speechConfig": {
             "voiceConfig": {
                  "prebuiltVoiceConfig": {
                       "voiceName": "Aoede"
                  }
             }
        }
    }
}

req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
try:
    start = time.time()
    with urllib.request.urlopen(req, timeout=10) as response:
        res_data = response.read()
        data = json.loads(res_data)
        print(f"  Result: SUCCESS in {time.time() - start:.2f}s")
except urllib.error.HTTPError as e:
    err_out = e.read().decode('utf-8')
    print(f"  Result: HTTP {e.code} - {err_out[:200]}")
except Exception as e:
    print(f"  Result: Error - {e}")
