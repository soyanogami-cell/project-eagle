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

def generate_explanation(item):
    prompt = f"""
You are an expert JLPT N3 teacher writing detailed English explanations for a listening 'Quick Response' question.
The user wants to know EXACTLY why the correct option is correct, and exactly why the wrong options are wrong.
You must QUOTE what the options actually say (can use English translation) in your explanation to make it crystal clear.

Here is the dialogue and English translations of the options:
{item['english']}

The correct answer is Option {item['answer']}.

Write a single, highly detailed paragraph in English explaining:
1. What the context of the prompt is.
2. Why Option {item['answer']} is the correct and natural response (quote it!).
3. Why the other two options are incorrect (e.g. "Option X contradicts by saying 'Y'", "Option Z is a logical error because 'W'"), quoting them specifically to show the flaw.

Keep it to 3-5 sentences total. Do NOT use bullet points or line breaks. Make it read smoothly as a single paragraph. Do not start with "Here is an explanation". Just give the text.
"""
    payload = {
        "contents": [{"parts":[{"text": prompt}]}],
        "systemInstruction": {"parts":[{"text": "You are a professional JLPT N3 EdTech content creator. Write only the explanation paragraph output."}]},
        "generationConfig": {"temperature": 0.2}
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        resp = urllib.request.urlopen(req)
        result = json.loads(resp.read().decode())
        return item['id'], result['candidates'][0]['content']['parts'][0]['text'].strip().replace("\n", " ")
    except Exception as e:
        print(f"Error on {item['id']}: {e}")
        return item['id'], None

print("Starting generation for 60 explanations...")
updates = {}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
    futures = [executor.submit(generate_explanation, item) for item in data]
    for future in concurrent.futures.as_completed(futures):
        item_id, exp = future.result()
        if exp:
            updates[item_id] = exp
            print(f"Completed {item_id}")

for item in data:
    if item["id"] in updates:
        item["explanation"] = updates[item["id"]]

new_text = "export const listeningQuickResponseData = [\n"
for item in data:
    new_text += f"    {json.dumps(item, ensure_ascii=False)},\n"
new_text += "];\n"

with open(path, "w", encoding="utf-8") as f:
    f.write(new_text)

print(f"Successfully updated {len(updates)} explanations.")
