import os, json, urllib.request, time

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]
API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key={gemini_key}'

N5_VOCAB_PATH = './frontend/src/data/courses/jlpt_n5/mock1_vocab.js'
N5_GRAMMAR_PATH = './frontend/src/data/courses/jlpt_n5/mock1_grammar_reading.js'
OUT_DIR = './frontend/src/data/courses/jlpt_n4'
os.makedirs(OUT_DIR, exist_ok=True)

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

# Read N5 examples for reference
with open(N5_VOCAB_PATH, 'r') as f:
    n5_vocab_example = f.read()[:3000]
with open(N5_GRAMMAR_PATH, 'r') as f:
    n5_grammar_example = f.read()[:4000]

# ============================================================
# Step 1: Generate N4 Vocab (35 questions)
# ============================================================
print("=== Generating N4 Vocab (35 questions) ===")
vocab_prompt = f"""あなたはJLPT試験問題の専門家です。JLPT N4レベルの語彙セクションの模擬試験問題を作成してください。

**公式N4出題構成に厳密に従ってください：**
- 問題1: 漢字読み (kanji_reading) — 9問
- 問題2: 漢字表記 (kanji) — 6問  
- 問題3: 文脈規定 (grammar, taskLabel: 文脈規定) — 10問
- 問題4: 言い換え類義 (paraphrase) — 5問
- 問題5: 用法 (grammar, taskLabel: 用法) — 5問

**重要なルール：**
1. N4レベルの語彙・漢字を使用すること（N5より難しく、N3より易しい）
2. 全ての選択肢は4つ
3. 正解が1つだけに絞れること（悪問・曖昧な問題は絶対に作らない）
4. 誤答の選択肢も自然で、学習者が間違えやすいものにすること
5. explanationは日本語で、英語の訳も()内に含めること

**出力形式：** 以下のJavaScript配列形式のJSONで出力してください。余分なテキストは不要です。
```javascript
export const n4_mock1_vocab = [
    {{
        id: "n4_mock1_v_01",
        examSection: "VOCAB",
        type: "kanji_reading",  // or "kanji", "grammar", "paraphrase"
        taskLabel: "漢字読み",  // or "漢字表記", "文脈規定", "言い換え類義", "用法"
        question: "...",
        choices: ["...", "...", "...", "..."],
        answer: "...",
        explanation: "..."
    }},
    // ... 35問
];
```

N5の例（参考）：
{n5_vocab_example}

N4レベルの漢字例：会議、経験、届ける、届く、相談、予定、説明、特別、経済、文化、政治、届け先、届出、届け出る、届ける、届く、届け、届出、届け先、届出、届け出る
N4レベルの語彙例：予約、複雑、丈夫、おしゃれ、がっかり、うっかり、しっかり、片付ける、届ける、売り切れる

35問すべてをJavaScript形式で出力してください。"""

vocab_result = call_gemini(vocab_prompt)
if vocab_result:
    # Extract JS code
    code = vocab_result
    if '```javascript' in code:
        code = code.split('```javascript')[1].split('```')[0]
    elif '```js' in code:
        code = code.split('```js')[1].split('```')[0]
    elif '```' in code:
        code = code.split('```')[1].split('```')[0]
    
    with open(os.path.join(OUT_DIR, 'mock1_vocab.js'), 'w') as f:
        f.write(code.strip() + '\n')
    print("  ✅ Vocab saved!")
else:
    print("  ❌ Vocab generation failed")

time.sleep(5)

# ============================================================
# Step 2: Generate N4 Grammar + Reading (35 questions)
# ============================================================
print("\n=== Generating N4 Grammar & Reading (35 questions) ===")
grammar_prompt = f"""あなたはJLPT試験問題の専門家です。JLPT N4レベルの文法・読解セクションの模擬試験問題を作成してください。

**公式N4出題構成に厳密に従ってください：**
- 問題1: 文法形式の判断 (grammar, taskLabel: 文法形式) — 15問
- 問題2: 文の組み立て (syntax) — 5問
- 問題3: 文章の文法 (grammar_passage) — 5問（1つのパッセージから5問）
- 問題4: 内容理解・短文 (reading, taskLabel: 内容理解（短文）) — 4問
- 問題5: 内容理解・中文 (reading, taskLabel: 内容理解（中文）) — 4問（2パッセージ×2問）
- 問題6: 情報検索 (reading, taskLabel: 情報検索) — 2問

**N4文法の重要パターン：**
- ～てしまう、～ている、～てある、～ておく、～てみる
- 条件形（～たら、～ば、～と、～なら）
- 受身（～られる）、使役（～させる）、可能形
- ～そうだ（様態・伝聞）、～ようだ、～らしい
- ～ことにする/なる、～ようにする/なる
- ～はずだ、～つもりだ、～ために、～ように
- ～のに、～ても、～し～し
- 授受（てあげる、てもらう、てくれる）

**syntax（文の組み立て）問題の形式：**
display: "... ＿＿ ＿＿ ★ ＿＿ ..."
question: "... ___ ___ _★_ ___ ..."
choices: 4つの語句
answers: [[正しい語順の配列]]
answer: ★に入る語句
correctOrder: [正しい語順のインデックス配列]

**grammar_passage問題の形式：**
同一のpassageを共有し、(1)～(5)の穴埋め

**reading問題：**
passageフィールドに読解文を入れ、questionで内容を問う

**出力形式：** JavaScript配列形式で。余分なテキストは不要。

N5の文法・読解の例（参考）：
{n5_grammar_example}

35問すべてをJavaScript形式で出力してください。export const n4_mock1_grammar_reading = [...];"""

grammar_result = call_gemini(grammar_prompt)
if grammar_result:
    code = grammar_result
    if '```javascript' in code:
        code = code.split('```javascript')[1].split('```')[0]
    elif '```js' in code:
        code = code.split('```js')[1].split('```')[0]
    elif '```' in code:
        code = code.split('```')[1].split('```')[0]
    
    with open(os.path.join(OUT_DIR, 'mock1_grammar_reading.js'), 'w') as f:
        f.write(code.strip() + '\n')
    print("  ✅ Grammar & Reading saved!")
else:
    print("  ❌ Grammar & Reading generation failed")

time.sleep(5)

# ============================================================
# Step 3: Validate all questions with Gemini
# ============================================================
print("\n=== Validating all questions for quality ===")
vocab_file = os.path.join(OUT_DIR, 'mock1_vocab.js')
grammar_file = os.path.join(OUT_DIR, 'mock1_grammar_reading.js')

files_to_check = []
if os.path.exists(vocab_file):
    with open(vocab_file, 'r') as f:
        files_to_check.append(('vocab', f.read()))
if os.path.exists(grammar_file):
    with open(grammar_file, 'r') as f:
        files_to_check.append(('grammar_reading', f.read()))

for name, content in files_to_check:
    print(f"\n  Checking {name}...")
    check_prompt = f"""以下のJLPT N4模擬試験の問題をチェックしてください。

以下の観点で問題を検証し、問題がある場合はその問題のIDと修正案を出力してください：
1. **悪問チェック**: 正解が複数考えられる問題はないか
2. **レベルチェック**: N4レベルとして適切か（N5レベルすぎないか、N3レベルすぎないか）
3. **誤答選択肢チェック**: 誤答の選択肢が不自然すぎないか
4. **文法的正確性**: 問題文や選択肢に文法ミスはないか
5. **answer整合性**: answerフィールドがchoicesの中に正確に含まれているか

問題がなければ「全問OK」と出力。
問題がある場合は以下の形式で：
- ID: n4_mock1_v_XX
  問題点: ...
  修正案: ...

```
{content[:15000]}
```"""
    
    result = call_gemini(check_prompt)
    if result:
        print(result)
    else:
        print("  ❌ Validation failed")

print("\n=== All Done ===")
