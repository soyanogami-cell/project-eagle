"""
TOEIC 900 ALL Parts Generator — Gemini 2.5 Pro REST API
Part 5: 50 questions with followUp
Part 6: 10 passages × 4 blanks = 40 questions
Part 7: 14 passages = ~30 questions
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
OUT_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'courses', 'toeic_reading')

def call_api(prompt, label, retries=3):
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.6, "responseMimeType": "application/json", "maxOutputTokens": 65536}
    }).encode('utf-8')
    for attempt in range(retries):
        try:
            print(f"  📡 {label} (attempt {attempt+1})...")
            req = urllib.request.Request(API_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=600) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(text)
            if isinstance(data, list) and len(data) > 0:
                print(f"  ✅ {len(data)} items")
                return data
            print("  ⚠️ Empty response")
        except Exception as e:
            print(f"  ❌ {str(e)[:200]}")
            if attempt < retries - 1:
                time.sleep(10)
    return []

# ═══════════════════════════════════════════════════════════════
# PART 5 PROMPTS
# ═══════════════════════════════════════════════════════════════
def p5_prompt(theme, start, count):
    return f"""あなたはTOEIC Part 5問題の作成専門家です。TOEIC 900点目標レベルを{count}問生成。

## レベル（900点 = TOEIC最高難度）
- 800点よりさらに難しい。ネイティブレベルの語彙力が必要
- 語彙: ameliorate, exacerbate, juxtapose, circumvent, promulgate, delineate等
- 文法: 倒置+仮定法の組み合わせ、二重否定の解釈、省略構文
- 品詞: 文全体の構造分析が必要（主節と従属節の見分け）

## テーマ: {theme}

## フォーマット（JSON配列）: 各問にdistractors+followUpQuestion必須
```json
[{{"id":"toeic_900_p5_{start:03d}","type":"toeic_part5","timeLimit":20,"question":"...-------...","options":["A","B","C","D"],"correct":"C","translation":"日本語訳","explanation":"日本語解説（不正解理由も含む）","hint":{{"focus":"👀 着眼点:...","rule":"📚 ルール:..."}},"distractors":{{"B":{{"customMessage":"🚨 惜しい！...","followUpQuestion":{{"id":"toeic_900_p5_f_{start:03d}","type":"toeic_part5","timeLimit":20,"question":"...","options":[...],"correct":"...","translation":"...","explanation":"...","hint":{{"focus":"...","rule":"..."}}}}}}}}}}]
```

必ず{count}問。"""

# ═══════════════════════════════════════════════════════════════
# PART 6 PROMPTS
# ═══════════════════════════════════════════════════════════════
def p6_prompt(themes, sid):
    return f"""あなたはTOEIC Part 6問題の作成専門家です。900点レベルを5パッセージ生成。

## レベル（900点 = 最高難度）
- 抽象度の高い文書（法律文書、学術レポート、技術白書等）
- 文挿入問題は段落全体の論理構成+著者の意図を読む
- 語彙は最上級ビジネス英語

## テーマ: {themes}

## フォーマット: 各パッセージ4 blanks
```json
[{{"id":"toeic_900_p6_{sid:03d}","type":"toeic_part6","passage":"...[blank_1]...[blank_4]...","blanks":[{{"id":"blank_1","options":[...],"correct":"...","explanation":"日本語","hint":"💡...","evidence_highlight":"..."}}]}}]
```

必ず5パッセージ。"""

# ═══════════════════════════════════════════════════════════════
# PART 7 PROMPTS
# ═══════════════════════════════════════════════════════════════
def p7_prompt(bt, themes, sid, count):
    td = {"single":"シングル（200〜300語）。各2問。","double":"ダブル（2文書、===で区切り）。各2問。","triple":"トリプル（3文書、===で区切り）。3問。3文書照合含む。"}
    return f"""あなたはTOEIC Part 7問題の作成専門家です。900点レベルを{count}パッセージ生成。

## タイプ: {td[bt]}
## レベル（900点 = 最高難度）: 三重パラフレーズ、抽象推論、トリプル文書の照合

## テーマ: {themes}

## フォーマット:
```json
[{{"id":"toeic_900_p7_{sid:03d}","type":"toeic_part7","passage":"...","questions":[{{"q_id":"q1","question":"...","options":[...],"correct":"...","evidence_highlight":"...","hint":"💡 日本語","explanation":"日本語解説"}}]}}]
```

必ず{count}パッセージ。"""

def write_js(path, export_name, data, comment=""):
    with open(path, 'w', encoding='utf-8') as f:
        f.write(f"// TOEIC 900 — Gemini 2.5 Pro\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n// {comment}\n\n")
        f.write(f"export const {export_name} = " + json.dumps(data, ensure_ascii=False, indent=4) + ";\n")
    print(f"  💾 {os.path.basename(path)}")

def main():
    print("=" * 60)
    print(f"🚀 TOEIC 900 ALL PARTS Generator ({MODEL})")
    print("=" * 60)

    # ── Part 5 (50 questions) ──
    print("\n📋 Part 5 (50 questions + followUp)")
    p5_batches = [
        ("超高難度品詞（分詞構文 vs 動名詞 vs 不定詞の使い分け、複合形容詞の語順）", 1, 8),
        ("時制の最高難度（仮定法倒置+複合時制、時制の一致の例外、混合仮定法）", 9, 8),
        ("前置詞・接続詞の最高難度（複合前置詞、分詞構文との混同、二重否定）", 17, 8),
        ("最上級語彙（ameliorate, exacerbate, juxtapose, circumvent, promulgate等）", 25, 10),
        ("関係詞・倒置・省略の最高難度（前置詞+関係代名詞、否定副詞の倒置）", 35, 8),
        ("複合問題（文法+語彙+文脈の3要素が全て必要な最難関問題）", 43, 8),
    ]
    p5_data = []
    for theme, s, c in p5_batches:
        data = call_api(p5_prompt(theme, s, c), f"P5 Q{s}-{s+c-1}")
        p5_data.extend(data)
        time.sleep(5)

    # ── Part 6 (10 passages) ──
    print("\n📋 Part 6 (10 passages)")
    p6_batches = [
        ("法律文書、規制変更通知、コンプライアンスレポート、知的財産権", 1),
        ("学術研究発表、技術白書、市場分析レポート、リスクアセスメント", 6),
    ]
    p6_data = []
    for themes, sid in p6_batches:
        data = call_api(p6_prompt(themes, sid), f"P6 {sid}-{sid+4}")
        p6_data.extend(data)
        time.sleep(5)

    # ── Part 7 (14 passages) ──
    print("\n📋 Part 7 (14 passages)")
    p7_batches = [
        ("single", "法的通知、投資家向けレター、学術論文の要約、政策提言", 1, 4),
        ("single", "テキストメッセージ（高度な交渉）、専門家によるレビュー記事", 5, 2),
        ("double", "契約書と法的助言メール、研究論文と査読コメント、予算計画と監査報告", 7, 4),
        ("triple", "取締役会議事録+フォローアップメール+最終承認書", 11, 2),
        ("single", "長文分析記事（300語、3問付き）", 13, 2),
    ]
    p7_data = []
    for bt, themes, sid, count in p7_batches:
        data = call_api(p7_prompt(bt, themes, sid, count), f"P7 {sid}-{sid+count-1} ({bt})")
        p7_data.extend(data)
        time.sleep(5)

    # ── Write files ──
    print("\n" + "=" * 60)
    print("💾 Writing files...")
    if p5_data:
        write_js(os.path.join(OUT_DIR, 'level_900_p5.js'), 'part5_unit1', p5_data, f"{len(p5_data)} questions + followUp")
    if p6_data:
        write_js(os.path.join(OUT_DIR, 'level_900_p6.js'), 'part6_unit1', p6_data, f"{len(p6_data)} passages × 4 blanks")
    if p7_data:
        tq = sum(len(p.get('questions',[])) for p in p7_data)
        write_js(os.path.join(OUT_DIR, 'level_900_p7.js'), 'part7_unit1', p7_data, f"{len(p7_data)} passages, {tq} questions")

    print(f"\n🎉 900 COMPLETE! P5:{len(p5_data)} P6:{len(p6_data)} P7:{len(p7_data)}")

if __name__ == "__main__":
    main()
