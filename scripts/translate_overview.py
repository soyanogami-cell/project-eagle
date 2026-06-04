import os, re, json, urllib.request

with open('.env', 'r') as f:
    env = f.read()

key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY=')][0]

def translate_explanation(text):
    # text will have literal \n, unescape them for translation
    text_unescaped = text.replace('\\n', '\n')
    prompt = f"Translate the following explanation to English. Keep the format exact, just translate the Japanese text into natural, helpful English for a student studying JLPT N3. Keep the '[Part 3: Overview Comprehension]' and 'Situation 👀:' prefixes intact.\n\n{text_unescaped}"
    payload = {
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {'temperature': 0.1}
    }
    url = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={key}'
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    while True:
        try:
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                trans = data['candidates'][0]['content']['parts'][0]['text'].strip()
                trans = trans.replace('"', '\\"').replace('\n', '\\n')
                return trans
        except urllib.error.HTTPError as e:
            if e.code in [429, 503]:
                import time
                print(f"Error {e.code}, sleeping 5 seconds...")
                time.sleep(5)
            else:
                print("Error", e)
                return text
        except Exception as e:
            print("Error", e)
            return text

js_path = './frontend/src/data/courses/jlpt_n3/listening_overview_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

def replacer(match):
    original = match.group(1)
    if not re.search(r'[あ-んア-ン一-龥]', original):
        return match.group(0)
    print(f"Translating...")
    translated = translate_explanation(original)
    return f'"explanation": "{translated}"'

new_text = re.sub(r'"explanation":\s*"((?:\\.|[^"\\])*)"', replacer, js_text)

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(new_text)

print("Done")
