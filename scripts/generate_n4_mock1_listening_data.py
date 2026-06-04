import os, json, urllib.request, time

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]
API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key={gemini_key}'

def call_gemini(prompt, max_retries=5):
    payload = {
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {'temperature': 0.7, 'maxOutputTokens': 30000}
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(API_URL, data=json.dumps(payload).encode(),
                                         headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=120) as res:
                data = json.loads(res.read())
                return data['candidates'][0]['content']['parts'][0]['text']
        except Exception as e:
            print(f"  [Retry {attempt+1}] {e}")
            time.sleep(10)
    return None

PROMPT = """あなたはJLPT試験問題の専門家です。JLPT N4レベルの聴解（リスニング）セクションの模擬試験問題データを作成してください。
今回は「課題理解（8問）」と「ポイント理解（7問）」、「発話表現（5問）」、「即時応答（8問）」の計28問のデータを作成します。

**公式N4出題構成：**
- 問題1: 課題理解 (taskLabel: 課題理解) — 8問
- 問題2: ポイント理解 (taskLabel: ポイント理解) — 7問
- 問題3: 発話表現 (taskLabel: 発話表現) — 5問 (picture: '...' または 'none' を設定)
- 問題4: 即時応答 (taskLabel: 即時応答) — 8問

**データ構造のルール：**
1. idは "n4_mock1_l_01" から "n4_mock1_l_28" まで連番
2. examSection: "LISTENING"
3. type: "listening"
4. audioPath: `/assets/audio/n4_mock1/n4_mock1_l_01.mp3` のように設定
5. scriptフィールド: 以下のJSON配列形式で設定
   [
     { speaker: "N", text: "ナレーターのセリフ（問題提示など）" },
     { speaker: "M", text: "男の人/学生などのセリフ" },
     { speaker: "F", text: "女の人/学生などのセリフ" },
     { speaker: "N", text: "問題の繰り返し" }
   ]
   ※ 即時応答の場合は { speaker: "M", text: "..." }, { speaker: "F", text: "1. ... 2. ... 3. ..." } のような形式。
   ※ N（ナレーター）は音声合成時にGoogle Cloud Neural2-Bを使用し、M/FはGeminiの声を使用します。
6. choices: 4つの選択肢（即時応答は3つ）。ポイント理解や課題理解などで「絵がない問題」を想定し、すべてテキストの選択肢にしてください。
7. answer: choicesの中の1つと完全一致
8. explanation: 答えの根拠（スクリプト内のヒント部分）を日本語で解説

**出力形式：** JavaScript配列形式のJSONで出力してください。
```javascript
export const n4_mock1_listening = [
    // ... 28問
];
```
必ず28問すべてのオブジェクトを出力してください。"""

print("=== Generating N4 Listening Data (28 questions) ===")
result = call_gemini(PROMPT)
if result:
    code = result
    if '```javascript' in code:
        code = code.split('```javascript')[1].split('```')[0]
    elif '```js' in code:
        code = code.split('```js')[1].split('```')[0]
    elif '```' in code:
        code = code.split('```')[1].split('```')[0]
    
    OUT_DIR = './frontend/src/data/courses/jlpt_n4'
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(OUT_DIR, 'mock1_listening.js'), 'w') as f:
        f.write(code.strip() + '\n')
    print("  ✅ Listening data saved!")
else:
    print("  ❌ Generation failed")
