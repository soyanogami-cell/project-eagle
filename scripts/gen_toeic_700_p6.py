"""
TOEIC 700 Part 6 Generator — Gemini 2.5 Pro REST API
Generates 10 passages × 4 blanks = 40 questions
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

# ── Existing 600-level Part 6 sample (for format reference) ──
SAMPLE_P6 = '''{
    "id": "toeic_600_p6_001", "type": "toeic_part6",
    "passage": "To: All Department Heads\\nFrom: Chief Operating Officer\\nSubject: Annual Budget Review\\n\\nDear Colleagues,\\n\\nAs we approach the end of the fiscal year, I would like to remind everyone that budget proposals for next year are due by November 15. Each department must submit a [blank_1] report outlining projected expenses and revenue targets.\\n\\nPlease ensure that your proposals reflect any [blank_2] changes in operational costs. The finance team will review all submissions and provide feedback within two weeks of the deadline.\\n\\n[blank_3] If you require [blank_4] with the budgeting process, please contact the finance department directly.\\n\\nBest regards,\\nDavid Chen\\nCOO",
    "blanks": [
        { "id": "blank_1", "options": ["comprehend", "comprehensive", "comprehension", "comprehensively"], "correct": "comprehensive", "explanation": "冠詞 a と名詞 report の間には『形容詞』が必要です。comprehensive（包括的な/形容詞）が正解です。", "hint": "💡 「a ___ report」の形で、冠詞と名詞の間に入る品詞は？", "evidence_highlight": "a" },
        { "id": "blank_2", "options": ["significance", "significant", "significantly", "signify"], "correct": "significant", "explanation": "名詞 changes を修飾するには『形容詞』が必要です。significant（重大な/形容詞）が正解です。", "hint": "💡 「___ changes」の形で、名詞を修飾する品詞は？", "evidence_highlight": "changes" },
        { "id": "blank_3", "options": ["Your cooperation in meeting this deadline is greatly appreciated.", "Please visit our website to download the new software.", "The annual company picnic is scheduled for next month.", "We apologize for the inconvenience this delay may cause."], "correct": "Your cooperation in meeting this deadline is greatly appreciated.", "explanation": "【文挿入問題】空所の前で「期限から2週間以内にフィードバックを提供する」と述べています。期限に対する協力を感謝する一文が最も自然に入ります。", "hint": "💡 直前の文にある「the deadline（期限）」に注目！", "evidence_highlight": "within two weeks of the deadline." },
        { "id": "blank_4", "options": ["assist", "assisting", "assistance", "assisted"], "correct": "assistance", "explanation": "動詞 require（必要とする）の目的語になる『名詞』が必要です。assistance（支援/名詞）が正解です。", "hint": "💡 require（必要とする）の目的語になる品詞は？", "evidence_highlight": "require" }
    ]
}'''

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
                print(f"  ✅ {len(data)} passages generated")
                return data
            print("  ⚠️ Empty response")
        except Exception as e:
            print(f"  ❌ {str(e)[:200]}")
            if attempt < retries - 1:
                time.sleep(10)
    return []

def build_prompt(batch_idx, themes, start_id):
    return f"""あなたはTOEIC Part 6（長文穴埋め）問題の作成専門家です。
TOEIC 700点目標レベルのPart 6問題を5パッセージ生成してください。

## レベル定義（700点）
- 600点レベルより難しく、800点レベルより簡単
- 品詞問題は「副詞の位置」「分詞形容詞」など一段上の知識が必要
- 時制問題は「仮定法」「倒置」も含む
- 語彙問題はビジネス上級語彙（implement, facilitate, comply等）
- 文挿入問題は前後の論理展開を正確に読む必要がある

## テーマ
{themes}

## 出力フォーマット（JSON配列）
以下のサンプルと完全に同じ構造で出力してください:
{SAMPLE_P6}

## 重要ルール
1. passageはビジネスメール、社内連絡、製品レビュー、ニュース記事等
2. 各passageに4つのblanks（blank_1〜blank_4）
3. blanks内訳: 品詞1問 + 時制/語彙1問 + 文挿入1問 + コロケーション/語彙1問
4. explanationは必ず日本語で書く。不正解の理由も1つずつ述べる
5. hintは日本語で書く
6. evidence_highlightはpassage内に存在するテキスト
7. 文挿入問題のoptionsは完全な英文4つ（1つが正解、3つはダミー）
8. IDは toeic_700_p6_{start_id:03d} 〜 toeic_700_p6_{start_id+4:03d}
9. typeは必ず "toeic_part6"

必ず5パッセージ（JSON配列の要素5つ）を返してください。"""

def main():
    print("=" * 60)
    print(f"🚀 TOEIC 700 Part 6 Generator ({MODEL})")
    print("=" * 60)

    theme_batches = [
        (1, "社内研修・人事異動・パフォーマンスレビュー・従業員表彰・福利厚生"),
        (6, "製品リコール・品質管理・サプライチェーン・製造業・物流改善"),
    ]

    all_passages = []
    for start_id, themes in theme_batches:
        data = call_api(build_prompt(0, themes, start_id), f"Passages {start_id}-{start_id+4}")
        all_passages.extend(data)
        time.sleep(5)

    if not all_passages:
        print("❌ No data generated"); sys.exit(1)

    # Write output
    outpath = os.path.join(OUT_DIR, 'level_700_p6.js')
    with open(outpath, 'w', encoding='utf-8') as f:
        f.write(f"// TOEIC 700 Part 6 — Auto-generated by Gemini 2.5 Pro\n")
        f.write(f"// {time.strftime('%Y-%m-%d %H:%M:%S')}\n")
        f.write(f"// {len(all_passages)} passages × 4 blanks = {len(all_passages)*4} questions\n\n")
        f.write("export const part6_unit1 = ")
        f.write(json.dumps(all_passages, ensure_ascii=False, indent=4))
        f.write(";\n")

    print(f"\n💾 {outpath}")
    print(f"🎉 {len(all_passages)} passages ({len(all_passages)*4} blanks) written!")

if __name__ == "__main__":
    main()
