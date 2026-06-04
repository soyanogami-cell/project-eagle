import os, json, urllib.request, time

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]
API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key={gemini_key}'

def call_gemini(prompt, max_retries=5):
    payload = {
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {'temperature': 0.2, 'maxOutputTokens': 8000}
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

PROMPT_TEMPLATE = """あなたはJLPT試験問題の品質管理専門家です。以下のN4模擬試験問題を厳密にチェックしてください。

**チェック観点：**
1. 悪問チェック: 正解が複数ありえないか（最重要）
2. answerがchoicesに正確に含まれているか
3. N4レベルとして適切か
4. 誤答選択肢が不自然すぎないか
5. 問題文・選択肢に文法ミスがないか
6. syntax問題のcorrectOrderとanswersの整合性
7. grammar_passage問題のpassageと問題番号の整合性

**出力形式：**
- 問題がなければ「✅ 全問OK — 悪問なし」
- 問題があれば：
  ❌ ID: xxx
  問題点: ...
  修正案: ...

```javascript
{content}
```"""

for fname in ['mock1_vocab.js', 'mock1_grammar_reading.js']:
    path = f'./frontend/src/data/courses/jlpt_n4/{fname}'
    print(f"\n=== Checking {fname} ===")
    with open(path, 'r') as f:
        content = f.read()
    result = call_gemini(PROMPT_TEMPLATE.format(content=content))
    if result:
        print(result)
    else:
        print("  ❌ API call failed")
    time.sleep(3)

print("\n=== Done ===")
