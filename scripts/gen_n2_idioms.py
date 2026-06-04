"""
N2 Idioms & Proverbs Generator — REST API
Generates 30 questions (15 Yojijukugo, 15 Kanyouku) for JLPT N2.
"""
import os, sys, json, time, urllib.request
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEY = os.getenv("GEMINI_RUBY_API_KEY")
MODEL = "gemini-2.5-pro"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def call_api(prompt, label, retries=3):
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
            if isinstance(data, list) and len(data) == 5:
                print(f"    ✅ {len(data)} items")
                return data
            print(f"    ⚠️ Invalid item count ({len(data)}), retrying...")
        except Exception as e:
            print(f"    ❌ Error: {str(e)[:120]}")
            if attempt < retries - 1:
                time.sleep(5)
    return []

def prompt_yoji(batch, start_id):
    return f"""あなたはJLPT N2語彙の専門家です。N2レベルで頻出する「四字熟語」の文脈語彙問題を **必ず5問** 生成してください。
（例：一喜一憂、半信半疑、絶体絶命、試行錯誤、千載一遇、以心伝心、臨機応変など）
重複は避けてください。

JSON配列のみ出力:
[
    {{
        "id": "n2_idm_{start_id}",
        "type": "context_vocab",
        "display": "文章の中に ___ がある。",
        "pronunciation": "ぶんしょうのなかに ___ がある。",
        "answers": ["正解の四字熟語"],
        "choices": ["正解の四字熟語", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "...", "ja": "..." }}
    }}
]
IDは n2_idm_{start_id} 〜 n2_idm_{start_id+4}。必ず5問。不正解の選択肢も四字熟語にすること。"""

def prompt_kanyou(batch, start_id):
    return f"""あなたはJLPT N2語彙の専門家です。N2レベルで頻出する「慣用句・ことわざ」の文脈語彙問題を **必ず5問** 生成してください。
（例：気が置けない、耳が痛い、頭が下がる、手を焼く、骨を折る、口を挟む、水に流すなど）
重複は避けてください。

JSON配列のみ出力:
[
    {{
        "id": "n2_idm_{start_id}",
        "type": "context_vocab",
        "display": "文章の中に ___ がある。",
        "pronunciation": "ぶんしょうのなかに ___ がある。",
        "answers": ["正解の慣用句"],
        "choices": ["正解の慣用句", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "...", "ja": "..." }}
    }}
]
IDは n2_idm_{start_id} 〜 n2_idm_{start_id+4}。必ず5問。不正解の選択肢も慣用句にすること。"""

def main():
    print("=" * 60)
    print("🚀 N2 Idioms & Proverbs Generator")
    print("=" * 60)
    results = []
    
    # 3 batches of Yojijukugo (15 questions)
    for i in range(3):
        start_id = i * 5 + 1
        data = call_api(prompt_yoji(i, start_id), f"Yojijukugo Batch {i+1}")
        results.extend(data)
        time.sleep(2)
        
    # 3 batches of Kanyouku (15 questions)
    for i in range(3):
        start_id = 16 + i * 5
        data = call_api(prompt_kanyou(i, start_id), f"Kanyouku Batch {i+1}")
        results.extend(data)
        time.sleep(2)

    filepath = os.path.join(DATA_DIR, 'questions_n2_idioms.js')
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(f"// Auto-generated — N2 Idioms & Proverbs\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        f.write(f"export const n2_idioms = ")
        f.write(json.dumps(results, ensure_ascii=False, indent=4))
        f.write(";\n")
        
    print("\n" + "=" * 60)
    print(f"🎉 COMPLETE! {len(results)} questions written to questions_n2_idioms.js")

if __name__ == "__main__":
    main()
