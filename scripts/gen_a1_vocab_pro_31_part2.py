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
    {"start": 301, "end": 400, "theme": "基本的な形容詞・副詞 Part 2 (Basic Adjectives & Adverbs. e.g., 赤い、青い、丸い、とても、少し)"},
    {"start": 401, "end": 500, "theme": "基本的な動詞 Part 2 (Basic Verbs & Daily Routine. e.g., 終わる、始まる、乗る、降る、貸す)"},
    {"start": 501, "end": 600, "theme": "名詞 - 学校・モノ・体 (Nouns: School, Objects, Body parts. e.g., 鉛筆、頭、目、教室、机)"},
    {"start": 601, "end": 700, "theme": "名詞 - 自然・動物・交通 (Nouns: Nature, Animals, Transport. e.g., 犬、猫、木、空、電車)"},
    {"start": 701, "end": 800, "theme": "基本的なカタカナ語・身の回りの名詞 (Basic Katakana & Miscellaneous. e.g., ドア、シャワー、テレビ、カメラ)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
JLPT A1 (N5レベル) の残りの基礎語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは a1_{start:03d} から a1_{end:03d} までの {count} 個生成してください。
すでに1〜300語（挨拶、数字、基本的な名詞・動詞）は作成済みですので、それらと極力重複しないような基本的なN5単語を選んでください。

必須要件：
1. japaneseフィールド：漢字を使用する場合、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 鉛(えん)筆(ぴつ)、始(はじ)まる、大(おお)きい
   ※カタカナやひらがなだけの単語はルビは不要です。（例: テレビ、とても）
2. englishフィールド：簡潔な英語訳（1〜3語程度）。
3. romajiフィールド：ローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: きっぷ -> kippu)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」とする。(例: えんぴつ -> enpitsu)
   - 長音「ー」は「-」とする。(例: コーヒー -> ko-hi-)
4. N5レベル（超初級）の誰でも知っている基本的な単語のみにすること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "a1_301", "japanese": "赤(あか)い", "english": "red", "romaji": "akai" }},
  {{ "id": "a1_302", "japanese": "テレビ", "english": "TV", "romaji": "terebi" }}
]
"""

all_words = []

print("Starting A1 vocab Part 2 generation (500 words)...")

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
output_path = os.path.join(os.path.dirname(__file__), '..', 'a1_vocab_part2.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_words, f, ensure_ascii=False, indent=4)

print(f"Successfully saved to {output_path}")
