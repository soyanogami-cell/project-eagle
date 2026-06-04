"""
TOEIC 800 Part 6 + Part 7 Generator — Gemini 2.5 Pro REST API
Part 6: 10 passages × 4 blanks = 40 questions
Part 7: 14 passages × ~2 questions = 30 questions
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

def p6_prompt(themes, start_id):
    return f"""あなたはTOEIC Part 6（長文穴埋め）問題の作成専門家です。
TOEIC 800点目標レベルのPart 6問題を5パッセージ生成してください。

## レベル定義（800点）
- 700点より明確に難しい
- 品詞問題は分詞構文の選択、複合形容詞が出る
- 時制問題は仮定法の倒置（Had we known...）、未来完了進行形
- 語彙はビジネス上級（corroborate, proliferate, ameliorate等）
- 文挿入は段落全体の論理構成を把握しないと解けない

## テーマ: {themes}

## 出力フォーマット（JSON配列）
各パッセージに4つのblanks。構造:
```json
[{{"id":"toeic_800_p6_{start_id:03d}","type":"toeic_part6","passage":"...[blank_1]...[blank_2]...[blank_3]...[blank_4]...","blanks":[{{"id":"blank_1","options":["A","B","C","D"],"correct":"C","explanation":"日本語解説","hint":"💡 ヒント","evidence_highlight":"根拠テキスト"}}]}}]
```

## ルール
1. explanationは日本語。不正解の理由も述べる
2. blanks内訳: 品詞1 + 時制/語彙1 + 文挿入1 + コロケーション/語彙1
3. evidence_highlightはpassage内のテキスト
4. IDは toeic_800_p6_{start_id:03d}〜{start_id+4:03d}

必ず5パッセージ返してください。"""

def p7_prompt(batch_type, themes, start_id, count):
    type_desc = {
        "single": "シングルパッセージ（150〜250語）。各2問。",
        "double": "ダブルパッセージ（2文書を「===」で区切る）。各2問。1問目は1文書目のみ、2問目はクロスリファレンス。",
        "triple": "トリプルパッセージ（3文書を「===」で区切る）。3問。3文書を照合する問題を含む。",
    }
    return f"""あなたはTOEIC Part 7（読解）問題の作成専門家です。
TOEIC 800点目標レベルのPart 7問題を{count}パッセージ生成してください。

## タイプ: {type_desc[batch_type]}

## レベル定義（800点）
- 二重パラフレーズ（本文→設問→選択肢で2段階言い換え）
- 推論問題は複数段落の情報を統合
- ダブル/トリプルパッセージのクロスリファレンス必須

## テーマ: {themes}

## 出力フォーマット:
```json
[{{"id":"toeic_800_p7_{start_id:03d}","type":"toeic_part7","passage":"...","questions":[{{"q_id":"q1","question":"...","options":["A","B","C","D"],"correct":"A","evidence_highlight":"根拠","hint":"💡 日本語ヒント","explanation":"日本語解説"}}]}}]
```

## ルール
1. explanation/hintは日本語
2. evidence_highlightはpassage内テキスト
3. 正解はパラフレーズ（本文と同じ単語を使わない）
4. IDは toeic_800_p7_{start_id:03d}〜

必ず{count}パッセージ返してください。"""

def main():
    print("=" * 60)
    print(f"🚀 TOEIC 800 Part 6 & Part 7 Generator ({MODEL})")
    print("=" * 60)

    # ── Part 6 ──
    print("\n📋 Part 6 (10 passages)")
    p6_batches = [
        ("M&A発表、IR報告、株主総会、コーポレートガバナンス、CSR活動", 1),
        ("技術仕様書、特許申請、研究開発報告、製品ロードマップ、IT導入", 6),
    ]
    p6_data = []
    for themes, sid in p6_batches:
        data = call_api(p6_prompt(themes, sid), f"P6 {sid}-{sid+4}")
        p6_data.extend(data)
        time.sleep(5)

    # ── Part 7 ──
    print("\n📋 Part 7 (14 passages)")
    p7_batches = [
        ("single", "企業買収のプレスリリース、コンサルティング契約、法務部からの通知、監査報告", 1, 5),
        ("single", "テキストメッセージ（チャット）、技術サポートチケット、不動産の案内", 6, 3),
        ("double", "契約書と修正依頼、研修案内と参加者メール、製品仕様書と顧客レビュー", 9, 4),
        ("triple", "会議の議事録、フォローアップメール、最終報告書", 13, 1),
        ("single", "長文ニュース記事（300語、3問付き）", 14, 1),
    ]
    p7_data = []
    for bt, themes, sid, count in p7_batches:
        data = call_api(p7_prompt(bt, themes, sid, count), f"P7 {sid}-{sid+count-1} ({bt})")
        p7_data.extend(data)
        time.sleep(5)

    # ── Write files ──
    if p6_data:
        path = os.path.join(OUT_DIR, 'level_800_p6.js')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(f"// TOEIC 800 Part 6 — Gemini 2.5 Pro\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n// {len(p6_data)} passages × 4 blanks\n\n")
            f.write("export const part6_unit1 = " + json.dumps(p6_data, ensure_ascii=False, indent=4) + ";\n")
        print(f"\n💾 level_800_p6.js ({len(p6_data)} passages)")

    if p7_data:
        path = os.path.join(OUT_DIR, 'level_800_p7.js')
        total_q = sum(len(p.get('questions', [])) for p in p7_data)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(f"// TOEIC 800 Part 7 — Gemini 2.5 Pro\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n// {len(p7_data)} passages, {total_q} questions\n\n")
            f.write("export const part7_unit1 = " + json.dumps(p7_data, ensure_ascii=False, indent=4) + ";\n")
        print(f"💾 level_800_p7.js ({len(p7_data)} passages, {total_q} questions)")

    print(f"\n🎉 800 COMPLETE! P6: {len(p6_data)} passages, P7: {len(p7_data)} passages")

if __name__ == "__main__":
    main()
