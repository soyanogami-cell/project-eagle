import re
import os
import json
import urllib.request
import urllib.error
import time

# Setup Gemini API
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
    print("No API key")
    exit(1)

model = "gemini-3.1-flash-lite-preview"
url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"

def translate(text):
    prompt = """
Translate the following Japanese explanation into high-quality, pedagogical English for JLPT N3 students.
Format strictly like this:
[Part 1: Task Comprehension] (Identifying the next action)
💡 Situation: [1-2 sentences summarizing the situation].
[Explain why the incorrect choices are wrong and why the correct choice is the next action. Use double quotes for English translated Japanese keywords.]

Original Japanese:
""" + text
    
    payload = {
        "contents": [{"parts": [{"text": prompt}]}]
    }
    
    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    try:
        response = urllib.request.urlopen(req)
        data = json.loads(response.read())
        return data["candidates"][0]["content"]["parts"][0]["text"].strip()
    except Exception as e:
        print("Error:", e)
        return ""

file_path = "frontend/src/data/courses/jlpt_n3/listening_task_custom.js"
with open(file_path, "r") as f:
    content = f.read()

# Find all untranslated explanations
matches = re.finditer(r'(?:"explanation"|explanation):\s*"(【大問1[^\"]+)"', content)

replacements = []
for m in matches:
    original_text = m.group(1)
    text_to_translate = original_text.replace('\\n', '\n')
    print(f"Translating: {original_text[:20]}...")
    
    translated = translate(text_to_translate)
    time.sleep(1) # Prevent rate limiting
    if translated:
        translated_escaped = translated.replace('\n', '\\n').replace('"', '\\"')
        replacements.append((original_text, translated_escaped))

# Apply replacements
for orig, trans in replacements:
    content = content.replace(f'"{orig}"', f'"{trans}"')

with open(file_path, "w") as f:
    f.write(content)

print(f"Replaced {len(replacements)} explanations.")
