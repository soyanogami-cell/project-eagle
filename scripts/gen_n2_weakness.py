"""
N2 Weakness Killer Generator — REST API
Generates 60 questions:
- 20 Business & Keigo
- 20 Kanji Traps
- 20 Adverbs & Onomatopoeia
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

def base_prompt(start_id, theme, examples, extra_instructions):
    return f"""あなたはJLPT N2試験の専門家です。N2レベルで頻出の「{theme}」に特化した文脈穴埋め問題を **必ず5問** 生成してください。
{extra_instructions}
例：{examples}
重複は避けてください。選択肢は必ず4つ用意してください。

JSON配列のみ出力:
[
    {{
        "id": "n2_wk_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る言葉を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation of the sentence",
        "explanation": {{ "en": "Why it is correct...", "ja": "なぜ正解か、他の選択肢の意味も含めて..." }}
    }}
]
IDは n2_wk_{start_id} 〜 n2_wk_{start_id+4}。必ず5問。"""

def prompt_business(batch, start_id):
    extra = "正しい尊敬語・謙譲語の使い分けや、ビジネスメールの定型表現を問う問題にしてください。"
    examples = "社長が「おっしゃった」vs「申した」、メールでの「拝見しました」vs「ご覧になりました」など。"
    return base_prompt(start_id, "ビジネス敬語・メール表現", examples, extra)

def prompt_kanji(batch, start_id):
    extra = "視覚的に非常に似ている漢字（同形異義語、部首違いなど）を選択肢に並べ、正しい漢字の語彙を選ばせる問題にしてください。選択肢はすべて漢字の熟語にしてください。"
    examples = "微小 vs 徴小、徹底 vs 徹低、待機 vs 侍機 など、パッと見で間違えやすいもの。"
    return base_prompt(start_id, "似ている漢字の引っかけ（視覚的トラップ）", examples, extra)

def prompt_adverbs(batch, start_id):
    extra = "ニュアンスの違いが分かりにくい、N2特有の副詞やオノマトペ（擬音語・擬態語）を問う問題にしてください。"
    examples = "こっそり vs すっきり vs あっさり、ずらりと vs ぐるりと、いきいき など。"
    return base_prompt(start_id, "オノマトペ・副詞", examples, extra)

def run_generation():
    print("=" * 60)
    print("🚀 N2 Weakness Killer Generator (60 questions)")
    print("=" * 60)
    
    tasks = [
        ("Business & Keigo", prompt_business, "questions_n2_business.js", "n2_business"),
        ("Kanji Traps", prompt_kanji, "questions_n2_kanji_traps.js", "n2_kanji_traps"),
        ("Adverbs & Onomatopoeia", prompt_adverbs, "questions_n2_adverbs.js", "n2_adverbs")
    ]
    
    global_id = 1
    for name, prompt_func, filename, var_name in tasks:
        print(f"\n--- Generating {name} ---")
        results = []
        for i in range(4): # 4 batches * 5 = 20 questions
            data = call_api(prompt_func(i, global_id), f"{name} Batch {i+1}")
            results.extend(data)
            global_id += len(data) if data else 5
            time.sleep(2)
            
        filepath = os.path.join(DATA_DIR, filename)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(f"// Auto-generated — {name}\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
            f.write(f"export const {var_name} = ")
            f.write(json.dumps(results, ensure_ascii=False, indent=4))
            f.write(";\n")
        print(f"✅ Saved {len(results)} to {filename}")

if __name__ == "__main__":
    run_generation()
