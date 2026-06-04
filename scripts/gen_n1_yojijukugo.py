"""
N1 Yojijukugo & Proverbs Generator — REST API
Generates 50 questions:
- 30 Yojijukugo (四字熟語) context questions
- 20 Proverbs/Idioms (ことわざ・慣用句) context questions
"""
import os, sys, json, time, urllib.request
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEY = os.getenv("GEMINI_RUBY_API_KEY")
MODEL = "gemini-2.5-pro"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def call_api(prompt, label, expected=5, retries=3):
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.7, "responseMimeType": "application/json"}
    }).encode('utf-8')
    for attempt in range(retries):
        try:
            print(f"    📡 {label} (attempt {attempt+1})...")
            req = urllib.request.Request(API_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=300) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(text)
            if isinstance(data, list) and len(data) == expected:
                print(f"    ✅ {len(data)} items")
                return data
            elif isinstance(data, list) and len(data) > 0:
                print(f"    ⚠️ Got {len(data)} instead of {expected}, using what we got")
                return data[:expected]
            print(f"    ⚠️ Invalid response, retrying...")
        except Exception as e:
            print(f"    ❌ Error: {str(e)[:120]}")
            if attempt < retries - 1:
                wait = 5 * (attempt + 1)
                time.sleep(wait)
    return []

def prompt_yoji(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「四字熟語」を使った文脈穴埋め問題を **必ず5問** 生成してください。

要件：
- N1で頻出かつ高度な四字熟語（例：暗中模索、一喜一憂、絶体絶命、言語道断、本末転倒、試行錯誤、千載一遇、臨機応変など）
- 文脈から最も適切な四字熟語を選ばせる問題
- 選択肢4つはすべて四字熟語にすること
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_yj_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る言葉を選ぶ。",
        "pronunciation": "問題文のひらがな読み（四字熟語部分は空欄なので読まない）。",
        "answers": ["正解の四字熟語"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation of the sentence",
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_yj_{start_id} 〜 n1_yj_{start_id+4}。必ず5問。"""

def prompt_proverbs(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「ことわざ・高度な慣用句」を使った文脈穴埋め問題を **必ず5問** 生成してください。

要件：
- N1で頻出のことわざや慣用句（例：水を差す、骨を折る、的を射る、油を売る、耳にたこができる、気が置けないなど）
- 文脈から最も適切な表現を選ばせる問題
- 選択肢4つはすべて慣用句・ことわざにすること
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_pr_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る言葉を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_pr_{start_id} 〜 n1_pr_{start_id+4}。必ず5問。"""

def run_generation():
    print("=" * 60)
    print("🚀 N1 Yojijukugo & Proverbs Generator (50 questions)")
    print("=" * 60)
    
    results = []
    
    # 30 Yojijukugo
    print(f"\n--- Generating Yojijukugo (30 questions) ---")
    yoji_id = 1
    for i in range(6):
        data = call_api(prompt_yoji(yoji_id), f"Yojijukugo Batch {i+1}/6")
        results.extend(data)
        yoji_id += len(data) if data else 5
        time.sleep(2)
        
    # 20 Proverbs
    print(f"\n--- Generating Proverbs (20 questions) ---")
    prov_id = 1
    for i in range(4):
        data = call_api(prompt_proverbs(prov_id), f"Proverbs Batch {i+1}/4")
        results.extend(data)
        prov_id += len(data) if data else 5
        time.sleep(2)
        
    filepath = os.path.join(DATA_DIR, "questions_n1_yojijukugo.js")
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(f"// Auto-generated — N1 Yojijukugo & Proverbs\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        f.write(f"export const n1_yojijukugo = ")
        f.write(json.dumps(results, ensure_ascii=False, indent=4))
        f.write(";\n")
    print(f"✅ Saved {len(results)} questions to questions_n1_yojijukugo.js")

if __name__ == "__main__":
    run_generation()
