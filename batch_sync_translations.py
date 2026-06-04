import urllib.request
import json
import re
import concurrent.futures

api_key = "AIzaSyANJE4WQtwl8jjknSNqHtWpALyBrUBbBcI"
url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"

path = "frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js"
with open(path, "r", encoding="utf-8") as f:
    text = f.read()

data_block_match = re.search(r"export const listeningQuickResponseData = (\[.*?\]);", text, re.DOTALL)
data_block = data_block_match.group(1)
data_block_clean = re.sub(r',\s*\]', ']', data_block)
data = json.loads(data_block_clean)

def sync_item(item):
    prompt = f"""
You are an expert JLPT N3 EdTech content creator.
Here is a Japanese Listening Quick Response question:
{json.dumps(item['script'], ensure_ascii=False)}

The correct answer is Option {item['answer']}.

OUTPUT A JSON OBJECT with exactly two keys: "english" and "explanation".

1. "english": Provide an accurate English translation of the dialogue. Format exactly like this:
(Male/Female prompt speaker name) Prompt text.
1. Option 1 text.
2. Option 2 text.
3. Option 3 text.
Ensure the logic/grammar (especially contradictions) in the Japanese is preserved literally in the English translation.

2. "explanation": A highly detailed, single paragraph explaining WHY the correct option is correct (quote its text), and specifically quoting the other two incorrect options to show exactly why they contain logical contradictions, tense mismatches, or honorific errors according to N3 grammar.
"""
    payload = {
        "contents": [{"parts":[{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json"
        }
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        resp = urllib.request.urlopen(req)
        result = json.loads(resp.read().decode())
        response_text = result['candidates'][0]['content']['parts'][0]['text'].strip()
        parsed = json.loads(response_text)
        return item['id'], parsed.get('english'), parsed.get('explanation')
    except Exception as e:
        print(f"Error on {item['id']}: {e}")
        return item['id'], None, None

print("Starting generation for 60 items...")
updates = {}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
    futures = [executor.submit(sync_item, item) for item in data]
    for future in concurrent.futures.as_completed(futures):
        item_id, eng, exp = future.result()
        if exp and eng:
            updates[item_id] = {"english": eng, "explanation": exp.replace("\n", " ")}
            print(f"Completed {item_id}")

for item in data:
    if item["id"] in updates:
        item["english"] = updates[item["id"]]["english"]
        item["explanation"] = updates[item["id"]]["explanation"]

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print(f"Successfully synchronized {len(updates)} translations and explanations.")
