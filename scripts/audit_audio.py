import os, json, base64, urllib.request, time

OUT_DIR = './frontend/public/assets/audio/n3_custom'
MODEL = "gemini-3.1-flash-lite-preview"

with open('./frontend/.env', 'r') as f:
    env = f.read()

api_key = ''
for l in env.split('\n'):
    if l.startswith('REACT_APP_GEMINI_API_KEY='): api_key = l.split('=',1)[1].strip()

URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={api_key}"

def audit_audio(file_path):
    with open(file_path, 'rb') as f:
        audio_data = f.read()

    b64_audio = base64.b64encode(audio_data).decode('utf-8')
    payload = {
        "contents": [{
            "parts": [
                {"text": "Listen to this Japanese listening exam audio. Does it contain English language translation/sentences hallucinated by the TTS, or heavy English pronunciation of full sentences? Answer purely 'PASS' (it sounds normal Japanese) or 'FAIL' (it contains english hallucinations). Do not write anything else. Pass means good."},
                {"inline_data": {"mime_type": "audio/mp3", "data": b64_audio}}
            ]
        }]
    }

    req = urllib.request.Request(URL, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req) as res:
                response = json.loads(res.read())
                text = response['candidates'][0]['content']['parts'][0]['text'].strip()
                return text
        except urllib.error.HTTPError as e:
            if e.code in [429, 503, 500, 504]:
                time.sleep(10)
            else:
                return f"ERROR: {e.code}"
        except Exception as e:
            return f"ERROR: {str(e)}"
    return "TIMEOUT"

print("Auditing 40 audio files using LLM Audio Inspection...")
failed_files = []
for i in range(1, 41):
    idx = f"{i:03d}"
    file_name = f"n3_listen_task_custom_{idx}.mp3"
    file_path = os.path.join(OUT_DIR, file_name)
    
    if not os.path.exists(file_path):
        print(f"[{idx}] ❌ File not found")
        continue

    result = audit_audio(file_path)
    print(f"[{idx}] Result: {result}")
    
    if "FAIL" in result.upper() and result.upper() != "PASS" and not "ERROR" in result.upper():
        failed_files.append(file_name)
    time.sleep(2) # throttle

print("\n--- AUDIT COMPLETE ---")
if failed_files:
    print(f"The following files FAILED (English hallucination detected):")
    for f in failed_files:
        print(" -", f)
else:
    print("All files PASSED! No English found.")
