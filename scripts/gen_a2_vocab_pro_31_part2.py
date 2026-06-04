import os
import sys
import json
import time
import google.generativeai as genai
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GEMINI_API_KEY")
genai.configure(api_key=api_key)

model = genai.GenerativeModel(
    model_name="gemini-2.5-pro",
    generation_config={
        "temperature": 0.4,
        "response_mime_type": "application/json",
    },
)

categories = [
    {"start": 401, "end": 500, "theme": "N4形容詞・副詞 (N4 Adjectives & Adverbs. e.g., 複雑な、丁寧な、最近、たいてい、きっと)"},
    {"start": 501, "end": 600, "theme": "N4名詞 - 社会・ルール・場所 (N4 Nouns: Society, Rules, Places. e.g., 法律、規則、社会、税金、工場)"},
    {"start": 601, "end": 700, "theme": "N4名詞 - ビジネス・抽象・その他 (N4 Nouns: Business, Abstract concepts. e.g., 経験、理由、会議、予定、遠慮)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
JLPT A2 (N4レベル) の残りの基礎語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは a2_{start:03d} から a2_{end:03d} までの {count} 個生成してください。
すでに1〜400語は作成済みですので、それらと極力重複しないようなN4単語を選んでください。

必須要件：
1. japaneseフィールド：漢字を使用する場合、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 複(ふく)雑(ざつ)な、法(ほう)律(りつ)、経(けい)験(けん)
   ※カタカナやひらがなだけの単語はルビは不要です。（例: パソコン、きっと）
2. englishフィールド：簡潔な英語訳（1〜3語程度）。
3. romajiフィールド：ローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: きっと -> kitto)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」とする。(例: けいけん -> keiken)
   - 長音「ー」は「-」とする。(例: スーパー -> su-pa-)
   - 「じ」は ji、「ず」は zu、「ぢ」は di、「づ」は du、「ふ」は fu、「ち」は chi、「つ」は tsu、「しゃ」は sha、「しゅ」は shu、「しょ」は sho、「じゃ」は ja、「じゅ」は ju、「じょ」は jo。
4. N4レベル（初級後半）の基本的な単語のみにすること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "a2_401", "japanese": "複(ふく)雑(ざつ)な", "english": "complicated", "romaji": "fukuzatsuna" }},
  {{ "id": "a2_402", "japanese": "法(ほう)律(りつ)", "english": "law", "romaji": "houritsu" }}
]
"""

all_words = []

print("Starting A2 vocab Part 2 generation (300 words)...")

for cat in categories:
    cat_start = cat["start"]
    cat_end = cat["end"]
    theme = cat["theme"]
    
    for chunk_start in range(cat_start, cat_end + 1, 20):
        chunk_end = min(chunk_start + 19, cat_end)
        count = chunk_end - chunk_start + 1
        
        prompt = prompt_base.format(theme=theme, start=chunk_start, end=chunk_end, count=count)
        
        print(f"\nGenerating {chunk_start:03d}-{chunk_end:03d} ({theme})...")
        
        retries = 5
        for attempt in range(retries):
            try:
                response = model.generate_content(prompt, request_options={"timeout": 180})
                data = json.loads(response.text)
                
                if len(data) > 0:
                    print(f"  -> Successfully generated {len(data)} words.")
                    all_words.extend(data)
                    break
                else:
                    print(f"  -> Warning: Generated empty list. Retrying...")
            except Exception as e:
                print(f"  -> Error on attempt {attempt+1}: {e}")
                time.sleep(5)

print("\nGeneration complete. Total words generated:", len(all_words))

# Write to a temporary JSON file to be merged later
output_path = os.path.join(os.path.dirname(__file__), '..', 'a2_vocab_part2.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_words, f, ensure_ascii=False, indent=4)

print(f"Successfully saved to {output_path}")
