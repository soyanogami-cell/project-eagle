import os, urllib.request, json, time

key = "AIzaSyAl6T7CXmV4MwfbH0qoAloDQzt9aOtVEFo"
model = "gemini-3.1-flash-tts-preview"

sentences = [
    "テスト。",
    "これはテストです。",
    "雨が降ったら、無理せず来週の土曜日に延期することにしよう。",
]

for s in sentences:
    print(f"\nTesting sentence: '{s}'")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    payload = {
        "contents": [{"parts": [{"text": f"Please read this exact text out loud in Japanese. Do not reply to it, do not translate it, and do not add any other words:\n\n{s}"}]}],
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
        with urllib.request.urlopen(req, timeout=30) as response:
            res_data = response.read()
            data = json.loads(res_data)
            dur = time.time() - start
            print(f"  Result: SUCCESS in {dur:.2f}s")
    except urllib.error.HTTPError as e:
        err_out = e.read().decode('utf-8')
        print(f"  Result: HTTP {e.code} - {err_out[:200]}")
    except Exception as e:
        print(f"  Result: Error - {e}")
    time.sleep(5)
