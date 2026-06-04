"""
N2 Question Generator v3 — REST API direct (no deprecated SDK)
Uses gemini-2.5-pro via REST API for reliability.
API key from .env (GEMINI_RUBY_API_KEY) — never hardcoded.
"""
import os, sys, json, time, urllib.request, urllib.error
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEY = os.getenv("GEMINI_RUBY_API_KEY")
if not API_KEY:
    print("❌ GEMINI_RUBY_API_KEY not found"); sys.exit(1)

MODEL = "gemini-2.5-pro"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def call_api(prompt, label, retries=3):
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.6, "responseMimeType": "application/json"}
    }).encode('utf-8')
    for attempt in range(retries):
        try:
            print(f"    📡 {label} (attempt {attempt+1})...")
            req = urllib.request.Request(API_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=300) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(text)
            if isinstance(data, list) and len(data) > 0:
                print(f"    ✅ {len(data)} items")
                return data
            print("    ⚠️ Empty response")
        except Exception as e:
            err_str = str(e)[:120]
            print(f"    ❌ {err_str}")
            if attempt < retries - 1:
                time.sleep(8)
    return []

def write_js(filepath, export_name, data):
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(f"// Auto-generated — Gemini 2.5 Pro via REST API\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        f.write(f"export const {export_name} = ")
        f.write(json.dumps(data, ensure_ascii=False, indent=4))
        f.write(";\n")
    print(f"  💾 {os.path.basename(filepath)} ({len(data)} items)")

# ═══════════════════════════════════════════════════════════════════
# PROMPTS (5 questions each)
# ═══════════════════════════════════════════════════════════════════

def p_short(batch, themes):
    s = batch * 5 + 1
    return f"""あなたはJLPT N2試験の読解問題作成の専門家です。「内容理解・短文」を5問生成。
- passageは2〜3文（80〜120字）。N2語彙・文法使用。テーマ: {themes}
- pronunciationは全文ひらがな（カタカナそのまま）
- 不正解はもっともらしいが本文と矛盾するもの
JSON配列: [{{"id":"n2_rs_{s}","type":"reading","timeLimit":90,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{{"en":"...","ja":"..."}}}}]
IDはn2_rs_{s}〜n2_rs_{s+4}。必ず5問。"""

def p_mid(batch, themes):
    s = batch * 5 + 1
    return f"""あなたはJLPT N2試験の読解問題作成の専門家です。「内容理解・中文」を5問生成。
- passageは4〜6文（150〜250字）。論理的構成。接続詞（一方で、したがって等）使用。
- テーマ: {themes}
- pronunciationは全文ひらがな
- 「筆者の主張」「因果関係」など多様な問い方
JSON配列: [{{"id":"n2_rm_{s}","type":"reading","timeLimit":120,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{{"en":"...","ja":"..."}}}}]
IDはn2_rm_{s}〜n2_rm_{s+4}。必ず5問。"""

def p_long(batch, themes):
    s = batch * 5 + 1
    return f"""あなたはJLPT N2試験の読解問題作成の専門家です。「内容理解・長文」を5問生成。
- passageは8〜12文（300〜500字）。段落構成（問題提起→展開→反論→結論）。
- テーマ: {themes}
- pronunciationは全文ひらがな
- 要旨、筆者意図、具体例の役割を問う
JSON配列: [{{"id":"n2_rl_{s}","type":"reading","timeLimit":180,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{{"en":"...","ja":"..."}}}}]
IDはn2_rl_{s}〜n2_rl_{s+4}。必ず5問。"""

def p_info(batch, themes):
    s = batch * 5 + 1
    return f"""あなたはJLPT N2試験の読解問題作成の専門家です。「情報検索」を5問生成。
- passageはお知らせ、広告、募集、イベント案内等の実用文書。条件分岐含む。
- テーマ: {themes}
- pronunciationは全文ひらがな。特定情報の正確な読み取りを問う。
JSON配列: [{{"id":"n2_ri_{s}","type":"reading","timeLimit":120,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{{"en":"...","ja":"..."}}}}]
IDはn2_ri_{s}〜n2_ri_{s+4}。必ず5問。"""

def p_cv(batch, themes):
    s = 31 + batch * 5
    return f"""あなたはJLPT N2の語彙問題の専門家です。「文脈語彙」を5問生成。
文中の空欄に最も適切な語彙を選ぶ問題。4つの選択肢は似た意味だが正解は1つ。
テーマ: {themes}
重複禁止: 疲弊、波紋、直面、一任、施行、酌量、対立、絶大、抜本的、憶測、頑として、微妙、精巧、温厚、命運、逼迫、傲慢、競争、狼狽、迅速、枯渇、奮闘、改ざん、規範、糸口、旋風
JSON配列: [{{"id":"n2_cv_{s}","type":"context_vocab","display":"...の ___ を...","pronunciation":"...の ___ を...","answers":["正解"],"choices":["正解","A","B","C"],"english":"...","explanation":{{"en":"...","ja":"..."}}}}]
IDはn2_cv_{s}〜n2_cv_{s+4}。必ず5問。"""

def p_gd(batch, gp):
    s = 31 + batch * 5
    return f"""あなたはJLPT N2の文法問題の専門家です。「文法弁別」を5問生成。
似た文法パターンの使い分けを問う。扱う文法: {gp}
JSON配列: [{{"id":"n2_gd_{s}","type":"grammar_distinction","display":"...に ___ ...。","pronunciation":"...に ___ ...。","answers":["正解"],"choices":["正解","A","B","C"],"english":"...","explanation":{{"en":"...","ja":"..."}}}}]
IDはn2_gd_{s}〜n2_gd_{s+4}。必ず5問。"""

# ═══════════════════════════════════════════════════════════════════
# BATCHES
# ═══════════════════════════════════════════════════════════════════

batches = [
    ("reading_short", p_short, [
        (0, "健康維持、ストレス解消、食生活、運動効果、睡眠"),
        (1, "SNS影響、デジタルデバイド、情報リテラシー、AI、リモートワーク"),
        (2, "環境問題、リサイクル、省エネ、食品ロス、持続可能性"),
    ]),
    ("reading_mid", p_mid, [
        (0, "ワークライフバランス、働き方改革、副業、キャリア、人材育成"),
        (1, "多文化共生、グローバル化、言語教育、異文化理解、海外生活"),
        (2, "少子高齢化、年金、介護、地方創生、都市集中"),
    ]),
    ("reading_long", p_long, [
        (0, "AIと人間の共存、技術革新と倫理、自動化と雇用、デジタル化"),
        (1, "伝統文化と現代、世代間ギャップ、価値観多様化、社会規範変容"),
    ]),
    ("reading_info", p_info, [
        (0, "セミナー案内、図書館お知らせ、イベント告知、求人広告、旅行プラン"),
        (1, "料理教室、健康診断、ボランティア募集、コンクール応募、賃貸案内"),
    ]),
    ("context_vocab", p_cv, [
        (0, "ビジネス・経済"),
        (1, "政治・社会"),
        (2, "感情・心理"),
        (3, "学術・教育"),
        (4, "医療・健康"),
        (5, "日常・人間関係"),
    ]),
    ("grammar_distinction", p_gd, [
        (0, "〜てからというもの vs 〜て以来, 〜に先立って vs 〜に際して, 〜をよそに vs 〜をものともせず, 〜つつも vs 〜ながらも, 〜にしたがって vs 〜につれて"),
        (1, "〜あげく vs 〜末に, 〜かと思ったら vs 〜たとたん, 〜向けに vs 〜向きに, 〜に限って vs 〜に限り, 〜ものの vs 〜とはいえ"),
        (2, "〜だけに vs 〜だけのことはある, 〜とは限らない vs 〜わけではない, 〜にかけては vs 〜に関しては, 〜ぶりに vs 〜以来, 〜に至るまで vs 〜にわたって"),
        (3, "〜を契機に vs 〜をきっかけに, 〜に沿って vs 〜に応じて, 〜をはじめ vs 〜を中心に, 〜ともなると vs 〜ともなれば, 〜てしょうがない vs 〜てたまらない"),
        (4, "〜最中に vs 〜ところに, 〜ように vs 〜ために, 〜ばこそ vs 〜からこそ, 〜ならでは vs 〜こそ, 〜てはじめて vs 〜てこそ"),
        (5, "〜にしたところで vs 〜にしたって, 〜かのように vs 〜みたいに, 〜に至っては vs 〜ともなると, 〜もかまわず vs 〜をよそに, 〜としたら vs 〜とすれば"),
    ]),
]

def main():
    total_batches = sum(len(b[2]) for b in batches)
    print("=" * 60)
    print(f"🚀 N2 Generator v3 — REST API ({MODEL})")
    print(f"   {total_batches} API calls × 5問 = 最大{total_batches*5}問")
    print("=" * 60)

    results = {b[0]: [] for b in batches}
    call_num = 0

    for category, prompt_fn, batch_list in batches:
        label_map = {
            "reading_short": "📖 Short Reading",
            "reading_mid": "📖 Mid Reading",
            "reading_long": "📖 Long Reading",
            "reading_info": "📖 Info Retrieval",
            "context_vocab": "📝 Context Vocab",
            "grammar_distinction": "📐 Grammar Distinction",
        }
        print(f"\n{label_map.get(category, category)} ({len(batch_list)} batches × 5問)")
        
        for batch_idx, theme in batch_list:
            call_num += 1
            print(f"  [{call_num}/{total_batches}] Batch {batch_idx+1}:")
            data = call_api(prompt_fn(batch_idx, theme), f"{category}_{batch_idx+1}")
            results[category].extend(data)
            time.sleep(2)

    # Write files
    print("\n" + "=" * 60)
    print("💾 Writing files...")
    fmap = {
        'reading_short':       ('questions_n2_reading_short.js',           'n2_reading_short'),
        'reading_mid':         ('questions_n2_reading_mid.js',             'n2_reading_mid'),
        'reading_long':        ('questions_n2_reading_long.js',            'n2_reading_long'),
        'reading_info':        ('questions_n2_reading_info.js',            'n2_reading_info'),
        'context_vocab':       ('questions_n2_context_vocab_v2.js',        'n2_context_vocab_v2'),
        'grammar_distinction': ('questions_n2_grammar_distinction_v2.js',  'n2_grammar_distinction_v2'),
    }
    total = 0
    for key, (fn, exp) in fmap.items():
        d = results.get(key, [])
        if d:
            write_js(os.path.join(DATA_DIR, fn), exp, d)
            total += len(d)

    print("\n" + "=" * 60)
    print(f"🎉 COMPLETE! {total} questions total")
    for key, (fn, _) in fmap.items():
        c = len(results.get(key, []))
        print(f"  {'✅' if c else '❌'} {fn}: {c}問")

if __name__ == "__main__":
    main()
