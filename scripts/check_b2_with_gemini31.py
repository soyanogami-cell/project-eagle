import os
import sys
import json
import re
import google.generativeai as genai
from dotenv import load_dotenv

# Force unbuffered output
sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GEMINI_API_KEY")
genai.configure(api_key=api_key)

# Read the B2 vocab file
vocab_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', 'b2_vocab.js')
with open(vocab_path, 'r', encoding='utf-8') as f:
    content = f.read()

entries = re.findall(r'\{[^}]+\}', content)
print(f"Found {len(entries)} entries total", flush=True)

# Split into 6 chunks of ~100
chunk_size = 100
chunks = []
for i in range(0, len(entries), chunk_size):
    chunks.append("\n".join(entries[i:i+chunk_size]))

model = genai.GenerativeModel(
    model_name="gemini-3.1-pro-preview",
    generation_config={
        "temperature": 0.1,
        "response_mime_type": "application/json",
    },
)

prompt_template = """あなたは日本語言語学とタイピングゲームの専門家です。
以下のタイピングゲーム用語彙データを厳密にレビューしてください。

各エントリについて確認する点:
1. ルビの正確性: 漢字の読みがなが正しいか
2. ローマ字入力の正確性: romajiフィールドがルビをローマ字入力した場合に完全に一致するか
   - 「ん」→ nn（次に母音やyが来る場合）、n（子音の前や語末）
   - 促音「っ」→ 次の子音を重ねる
   - 長音「ー」→ "-"
   - 「じ」→ ji, 「ず」→ zu
3. 英語訳の正確性

問題があるエントリのみをJSON配列で出力。問題なしなら空配列[]を返す。
形式: {"id":"b2_XXX","issue":"問題の説明","suggested_fix":"修正案"}

データ:
"""

all_issues = []
for i, chunk in enumerate(chunks):
    print(f"Chunk {i+1}/{len(chunks)}...", flush=True)
    try:
        response = model.generate_content(
            prompt_template + chunk,
            request_options={"timeout": 120}
        )
        issues = json.loads(response.text)
        if issues:
            print(f"  {len(issues)} issue(s)!", flush=True)
            for issue in issues:
                print(f"    {issue.get('id','?')}: {issue.get('issue','?')}", flush=True)
            all_issues.extend(issues)
        else:
            print(f"  OK ✓", flush=True)
    except Exception as e:
        print(f"  Error: {e}", flush=True)

output_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', 'b2_review_results.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_issues, f, ensure_ascii=False, indent=4)

print(f"\nTotal issues: {len(all_issues)}", flush=True)
print(f"Saved to: {output_path}", flush=True)
