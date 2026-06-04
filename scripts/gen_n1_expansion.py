"""
N1 Massive Expansion Generator — REST API
Generates +280 questions across all weak categories:
- Context Nouns: +30 (context_vocab style with explanations)
- Context Verbs: +30
- Context Adjectives: +30
- Particles: +30
- Context Vocab: +30
- Grammar Distinction: +30
- Conjugations: +20
- Syntax: +20
- Reading: +30
- Listening: +20
- Greetings: +10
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
                wait = 10 * (attempt + 1)
                print(f"    ⏳ Waiting {wait}s...")
                time.sleep(wait)
    return []

# ============================================================
# PROMPT BUILDERS
# ============================================================

def prompt_context_nouns(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「抽象名詞」を使った文脈穴埋め問題を **必ず5問** 生成してください。

要件：
- N1レベルの高難度な抽象名詞（概念、矛盾、前提、弊害、権限、措置、変遷など）を文脈の中で正しく使い分けさせる問題
- 4つの選択肢はすべてN1レベルの抽象名詞で、紛らわしいもの
- 日英バイリンガル解説を必ず含む（正解の理由 + 各不正解の意味も解説）

JSON配列のみ出力:
[
    {{
        "id": "n1_cn_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る言葉を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation of the sentence",
        "explanation": {{ "en": "Why the answer is correct, and what each wrong choice means...", "ja": "なぜ正解か、他の選択肢の意味も含めて詳しく..." }}
    }}
]
IDは n1_cn_{start_id} 〜 n1_cn_{start_id+4}。必ず5問。"""

def prompt_context_verbs(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「高度な動詞」を使った文脈穴埋め問題を **必ず5問** 生成してください。

要件：
- N1レベルの難しい動詞（促す、覆す、携わる、欺く、凌ぐ、省みる、免れる、怠る、遮る、損なう等）
- 文脈から正しい動詞を選ばせる問題
- 選択肢4つすべてN1動詞で紛らわしいもの
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_cv2_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る動詞を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_cv2_{start_id} 〜 n1_cv2_{start_id+4}。必ず5問。"""

def prompt_context_adj(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「形容詞・形容表現」を使った文脈穴埋め問題を **必ず5問** 生成してください。

要件：
- N1レベルの難しい形容詞・副詞（膨大、緻密、顕著、漠然、軽率、斬新、煩わしい、著しい等）
- ニュアンスの違いを問う問題
- 選択肢4つすべてN1形容詞/副詞
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_ca_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る言葉を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_ca_{start_id} 〜 n1_ca_{start_id+4}。必ず5問。"""

def prompt_particles(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「複合助詞・文法表現」を問う文脈穴埋め問題を **必ず5問** 生成してください。

要件：
- N1で頻出の複合助詞（〜をものともせず、〜にひきかえ、〜をおいて、〜ならでは、〜たりとも、〜にかたくない、〜のきらいがある等）
- 紛らわしい助詞を選択肢に並べる
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_p2_{start_id}",
        "type": "particle",
        "display": "文中の ___ に入る助詞/表現を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": ["English translation"],
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_p2_{start_id} 〜 n1_p2_{start_id+4}。必ず5問。"""

def prompt_context_vocab(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「文脈語彙（名詞・動詞・形容詞混合）」穴埋め問題を **必ず5問** 生成してください。

要件：
- N1頻出語彙（横暴、遂行、顕著、堅実、手腕、脆弱、暫定、看過等）
- 新聞・論文・ビジネスで使われる硬い語彙を問う
- 紛らわしい選択肢4つ + 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_cx_{start_id}",
        "type": "context_vocab",
        "display": "問題文の ___ に入る言葉を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_cx_{start_id} 〜 n1_cx_{start_id+4}。必ず5問。"""

def prompt_grammar_distinction(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「文法弁別」問題を **必ず5問** 生成してください。

要件：
- N1で紛らわしい文法表現の使い分けを問う（〜ものを vs 〜ものの、〜ばこそ vs 〜からこそ、〜にせよ vs 〜にしろ、〜きらいがある vs 〜おそれがある等）
- 文脈の中で正しい文法を選ばせる穴埋め形式
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_gd2_{start_id}",
        "type": "grammar_distinction",
        "display": "問題文の ___ に入る表現を選ぶ。",
        "pronunciation": "問題文のひらがな読み。",
        "answers": ["正解"],
        "choices": ["正解", "不正解1", "不正解2", "不正解3"],
        "english": "English translation",
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_gd2_{start_id} 〜 n1_gd2_{start_id+4}。必ず5問。"""

def prompt_conjugations(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「上級文法パターン」を **必ず5つ** 生成してください。

要件：
- N1で頻出の文法パターン（〜にかまけて、〜もさることながら、〜いかんによっては、〜めく、〜ながらに、〜たが最後、〜なりに等）
- 既存の30問と重複しないこと
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_c2_{start_id}",
        "type": "conjugation",
        "kanji": ["〜文法パターン"],
        "hiragana": ["〜ひらがな"],
        "english": ["English meaning"],
        "baseVerb": "short description",
        "explanation": {{ "en": "Detailed explanation with example sentence...", "ja": "詳細な解説と例文..." }}
    }}
]
IDは n1_c2_{start_id} 〜 n1_c2_{start_id+4}。必ず5つ。"""

def prompt_reading(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「読解問題」を **必ず2問** 生成してください。

要件：
- 300〜500字程度の論説文（社会問題、文化論、科学、哲学等のテーマ）
- 筆者の主張や論旨を問う設問
- 正解1つ + 不正解3つ（もっともらしいダミー）
- 日英バイリンガル解説必須
- timeLimit: 120

JSON配列のみ出力:
[
    {{
        "id": "n1_r2_{start_id}",
        "type": "reading",
        "timeLimit": 120,
        "passage": "本文（300〜500字）",
        "pronunciation": "本文のひらがな読み",
        "question": "設問",
        "q_pronunciation": "設問のひらがな読み",
        "answers": ["正解"],
        "wrong_answers": ["不正解1", "不正解2", "不正解3"],
        "english": ["English translation of the question"],
        "explanation": {{ "en": "Detailed explanation...", "ja": "詳細な解説..." }}
    }}
]
IDは n1_r2_{start_id} と n1_r2_{start_id+1}。必ず2問。"""

def prompt_syntax(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「文の組み立て（語順整序）」問題を **必ず5問** 生成してください。

要件：
- 文の一部が空欄（___ ___ ★ ___ ）になっており、4つの選択肢を正しい順序に並べる問題
- ★の位置に来る選択肢が正解（answers）
- N1レベルの文法（〜べく、〜ゆえ、〜にたえない、〜を余儀なくされる等）を含む文
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_s2_{start_id}",
        "type": "syntax",
        "display": "文の前半 ___ ___ ★ ___ 文の後半。",
        "english": ["English translation"],
        "answers": ["★の位置に来る選択肢"],
        "choices": ["選択肢1", "選択肢2", "選択肢3", "選択肢4"],
        "hiragana": "完成した文のひらがな全文",
        "explanation": {{ "en": "Correct order: A + B + C + D", "ja": "「A」「B」「C」「D」の順。" }}
    }}
]
IDは n1_s2_{start_id} 〜 n1_s2_{start_id+4}。必ず5問。"""

def prompt_greetings(start_id):
    return f"""あなたはJLPT N1試験の専門家です。N1レベルの「最上級の格式表現・挨拶」を **必ず5つ** 生成してください。

要件：
- N1で出題されるレベルの格式高い挨拶や書面表現
- 既存の30問（厚く御礼申し上げます、ご査収のほど等）と重複しないこと
- 日英バイリンガル解説必須

JSON配列のみ出力:
[
    {{
        "id": "n1_g2_{start_id}",
        "type": "greeting",
        "kanji": ["漢字表記"],
        "hiragana": ["ひらがな読み"],
        "english": ["English translation"],
        "explanation": {{ "en": "Usage context and nuance...", "ja": "使い方のニュアンス..." }}
    }}
]
IDは n1_g2_{start_id} 〜 n1_g2_{start_id+4}。必ず5つ。"""

# ============================================================
# MAIN RUNNER
# ============================================================

def save_file(results, filename, var_name, category_name):
    filepath = os.path.join(DATA_DIR, filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(f"// Auto-generated — N1 {category_name}\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        f.write(f"export const {var_name} = ")
        f.write(json.dumps(results, ensure_ascii=False, indent=4))
        f.write(";\n")
    print(f"💾 Saved {len(results)} questions to {filename}")

def run_generation():
    print("=" * 60)
    print("🚀 N1 MASSIVE EXPANSION GENERATOR (+280 questions)")
    print("=" * 60)
    
    # Define all tasks: (name, prompt_func, filename, var_name, batches, items_per_batch)
    tasks = [
        ("Context Nouns",       prompt_context_nouns,       "questions_n1_context_nouns.js",     "n1_context_nouns",     6, 5),
        ("Context Verbs",       prompt_context_verbs,       "questions_n1_context_verbs.js",     "n1_context_verbs",     6, 5),
        ("Context Adjectives",  prompt_context_adj,         "questions_n1_context_adj.js",       "n1_context_adj",       6, 5),
        ("Particles v2",        prompt_particles,           "questions_n1_particles_v2.js",      "n1_particles_v2",      6, 5),
        ("Context Vocab v2",    prompt_context_vocab,       "questions_n1_context_vocab_v2.js",  "n1_context_vocab_v2",  6, 5),
        ("Grammar Distinction", prompt_grammar_distinction, "questions_n1_grammar_dist_v2.js",   "n1_grammar_dist_v2",   6, 5),
        ("Conjugations v2",     prompt_conjugations,        "questions_n1_conjugations_v2.js",   "n1_conjugations_v2",   4, 5),
        ("Syntax v2",           prompt_syntax,              "questions_n1_syntax_v2.js",         "n1_syntax_v2",         4, 5),
        ("Greetings v2",        prompt_greetings,           "questions_n1_greetings_v2.js",      "n1_greetings_v2",      2, 5),
    ]
    
    total_generated = 0
    
    for name, prompt_func, filename, var_name, num_batches, items in tasks:
        print(f"\n{'='*50}")
        print(f"📘 Generating: {name} ({num_batches * items} questions)")
        print(f"{'='*50}")
        results = []
        start_id = 1
        
        for i in range(num_batches):
            data = call_api(prompt_func(start_id), f"{name} Batch {i+1}/{num_batches}", expected=items)
            results.extend(data)
            start_id += len(data) if data else items
            time.sleep(3)  # Rate limit buffer
        
        save_file(results, filename, var_name, name)
        total_generated += len(results)
    
    # Reading is special: 2 items per batch, 15 batches = 30 questions
    print(f"\n{'='*50}")
    print(f"📘 Generating: Reading Comprehension (30 questions)")
    print(f"{'='*50}")
    reading_results = []
    reading_id = 1
    for i in range(15):
        data = call_api(prompt_reading(reading_id), f"Reading Batch {i+1}/15", expected=2)
        reading_results.extend(data)
        reading_id += len(data) if data else 2
        time.sleep(4)  # Reading needs more time
    
    save_file(reading_results, "questions_n1_reading_v2.js", "n1_reading_v2", "Reading")
    total_generated += len(reading_results)
    
    print(f"\n{'='*60}")
    print(f"🎉 DONE! Total generated: {total_generated} questions")
    print(f"{'='*60}")

if __name__ == "__main__":
    run_generation()
