import os
import json
import urllib.request
import base64
import re
import time

OUT_DIR = './frontend/public/assets/audio/n3_custom'
os.makedirs(OUT_DIR, exist_ok=True)

key = os.environ.get("GEMINI_API_KEY")
if not key:
    try:
        with open(".env", "r") as f:
            for line in f:
                if line.startswith("REACT_APP_GEMINI_API_KEY="):
                    key = line.split("=", 1)[1].strip()
    except Exception:
        pass

if not key:
    print("Error: No API key found.")
    exit(1)

model = "gemini-3.1-flash-tts-preview"
url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"

js_path = './frontend/src/data/courses/jlpt_n3/listening_task_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

# Use regex to dynamically trace blocks for all 40 questions regardless of quote styles
tasks = []
ids = re.findall(r'n3_listen_task_custom_\d{3}', js_text)
ids = list(dict.fromkeys(ids)) # Remove duplicates since the JS might have it in audioUrl too

for task_id in ids:
    # Get a 3000-character block starting from the ID declaration
    start_idx = js_text.find(f'"{task_id}"')
    if start_idx == -1:
        start_idx = js_text.find(f' {task_id}')
        if start_idx == -1:
            start_idx = js_text.find(task_id)
            
    block = js_text[start_idx:start_idx+3000]
    
    q_match = re.search(r'question:\s*"(.*?)"', block)
    question = q_match.group(1) if q_match else ""

    # Extract script array robustly
    script_match = re.search(r'script:\s*\[([\s\S]*?)\]\s*,', block)
    script_text = ""
    if script_match:
        speaker_lines = re.finditer(r'(?:"speaker"|speaker):\s*"([^"]+)",\s*(?:"text"|text):\s*"([^"]+)"', script_match.group(1))
        for match in speaker_lines:
            script_text += f"{match.group(1)}: {match.group(2)}\n"
    
    tasks.append({"id": task_id, "question": question, "script": script_text})

print(f"Parsed {len(tasks)} tasks.")

# Process all 40 items
tests = tasks

for task in tests:
    print(f"Generating for {task['id']}...")
    prompt = f"問題ナレーション：\n{task['question']}\n\n会話：\n{task['script']}"
    
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": { "voiceConfig": { "prebuiltVoiceConfig": { "voiceName": "Aoede" } } }
        }
    }
    
    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as response:
            res_data = response.read()
            data = json.loads(res_data)
            
            audio_part = None
            if "candidates" in data and len(data["candidates"]) > 0:
                parts = data["candidates"][0].get("content", {}).get("parts", [])
                for p in parts:
                    if "inlineData" in p and p["inlineData"]["mimeType"].startswith("audio/"):
                        audio_part = p
                        break
            
            if audio_part:
                b64 = audio_part["inlineData"]["data"]
                # Safety Regex Lock
                if not re.match(r"^n3_listen_task_custom_\d{3}$", task['id']):
                    print(f"Security Error: Task ID {task['id']} invalid.")
                    continue
                
                out_path = os.path.join(OUT_DIR, f"{task['id']}.mp3")
                with open(out_path, "wb") as f:
                    f.write(base64.b64decode(b64))
                print(f"[Success] Saved {out_path} ({len(b64)} bytes base64)")
            else:
                print("No audio returned.")
    except urllib.error.HTTPError as e:
        print("HTTP Error:", e.code, e.read().decode('utf-8'))
    
    time.sleep(2)
