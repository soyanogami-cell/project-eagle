import os
import sys
import json
import time
import re
import google.generativeai as genai
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GEMINI_API_KEY")
genai.configure(api_key=api_key)

model = genai.GenerativeModel(
    model_name="gemini-3.1-pro-preview",
    generation_config={
        "temperature": 0.2,
        "response_mime_type": "application/json",
    },
)

# Load A1 vocab
a1_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', 'a1_vocab.js')
with open(a1_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Simple regex to extract JSON-like objects
matches = re.findall(r'{[^}]+id:\s*"a1_\d+"[^}]+}', content)
vocab_list = []
for match in matches:
    # Quick parse
    id_match = re.search(r'id:\s*"([^"]+)"', match)
    jap_match = re.search(r'japanese:\s*"([^"]+)"', match)
    eng_match = re.search(r'english:\s*"([^"]+)"', match)
    rom_match = re.search(r'romaji:\s*"([^"]+)"', match)
    if id_match and jap_match and eng_match and rom_match:
        vocab_list.append({
            "id": id_match.group(1),
            "japanese": jap_match.group(1),
            "english": eng_match.group(1),
            "romaji": rom_match.group(1)
        })

print(f"Loaded {len(vocab_list)} A1 words for checking.")

# Split into 10 tasks
num_tasks = 10
chunk_size = len(vocab_list) // num_tasks + (1 if len(vocab_list) % num_tasks != 0 else 0)
chunks = [vocab_list[i:i + chunk_size] for i in range(0, len(vocab_list), chunk_size)]

prompt_base = """あなたは日本語教育の専門家です。Soya Eagle Typerというタイピングゲームの「A1レベル（超初級）」の語彙データ品質を検証してください。

以下のJSON配列に含まれる語彙データについて、以下の3点を確認し、修正が必要なもの【のみ】を配列で返してください。（問題がない場合は空の配列 [] を返してください）

【チェック項目】
1. A1レベルの妥当性：A1（CEFR A1 / JLPT N5〜N4相当）として難しすぎないか、不自然な日本語ではないか。
2. ルビの形式：漢字や意味のまとまりの直後に丸括弧でルビが振られているか。単語全体に一括でルビが振られていないか。
3. ローマ字の整合性：
   - 促音「っ」は次の子音を重ねる(例: けっか -> kekka)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」。それ以外は「n」。(例: 任意(にんい) -> ninni, 万一(まんいち) -> mannichi)
   - 長音「ー」は「-」とする。

【出力JSONの形式】
[
  {{
    "id": "修正対象のID",
    "issue": "問題点の具体的な説明",
    "suggested_fix": {{
      "japanese": "修正後のjapanese",
      "english": "修正後のenglish",
      "romaji": "修正後のromaji"
    }}
  }}
]

対象データ:
{data_json}
"""

all_issues = []

print("Starting 10-task review using gemini-3.1-pro-preview...")

for idx, chunk in enumerate(chunks):
    print(f"\nTask {idx + 1}/{len(chunks)} (Checking {len(chunk)} words)...")
    prompt = prompt_base.format(data_json=json.dumps(chunk, ensure_ascii=False, indent=2))
    
    retries = 3
    for attempt in range(retries):
        try:
            response = model.generate_content(prompt, request_options={"timeout": 120})
            issues = json.loads(response.text)
            
            if len(issues) > 0:
                print(f"  -> Found {len(issues)} issues in this chunk.")
                all_issues.extend(issues)
            else:
                print("  -> Perfect! No issues found in this chunk.")
            break
        except Exception as e:
            print(f"  -> Error on attempt {attempt+1}: {e}")
            time.sleep(2)

output_path = os.path.join(os.path.dirname(__file__), '..', 'a1_review_results.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_issues, f, ensure_ascii=False, indent=2)

print(f"\nReview complete! Found a total of {len(all_issues)} issues.")
print(f"Results saved to {output_path}")
