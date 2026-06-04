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

PROMPT = """あなたはJLPT試験問題の品質管理専門家です。以下のN4模擬試験（聴解・リスニング）をチェックしてください。

**チェック観点：**
1. 悪問チェック: 正解が複数ありえないか（最重要）
2. answerがchoicesに正確に含まれているか
3. スクリプト(script)の内容から、正解が論理的に導き出せるか

問題なし→「✅ 全問OK」 / 問題あり→「❌ ID: xxx / 問題点 / 修正案」

```javascript
{content}
```"""

path = './frontend/src/data/courses/jlpt_n4/mock1_listening.js'
with open(path, 'r') as f:
    content = f.read()

print("=== Checking listening ===")
res = call_gemini(PROMPT.format(content=content))
if res: print(res)
else: print("  ❌ Failed")
print("=== Done ===")
