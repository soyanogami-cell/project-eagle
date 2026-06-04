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
    {"start": 601, "end": 700, "theme": "N3動詞 Part 2 (N3 Verbs. e.g., 減る、増える、比べる、確かめる)"},
    {"start": 701, "end": 800, "theme": "N3動詞 Part 3 (N3 Verbs. e.g., 落ち込む、乗り越える、目立つ、隠す)"},
    {"start": 801, "end": 900, "theme": "N3名詞 - 日常生活・トラブル (N3 Nouns: Daily life & Trouble. e.g., 泥棒、火事、渋滞、文句)"},
    {"start": 901, "end": 1000, "theme": "N3名詞 - 仕事・人間関係 (N3 Nouns: Work & Relationships. e.g., 責任、上司、同僚、評判)"},
    {"start": 1001, "end": 1100, "theme": "N3名詞 - 抽象概念 Part 1 (N3 Nouns: Abstract. e.g., 可能性、影響、結果、原因)"},
    {"start": 1101, "end": 1200, "theme": "N3名詞 - 抽象概念 Part 2 (N3 Nouns: Abstract. e.g., 状況、状態、程度、基準)"},
    {"start": 1201, "end": 1300, "theme": "N3形容詞・副詞 Part 2 (N3 Adjectives/Adverbs. e.g., 詳しい、険しい、そっくり、わざと)"},
    {"start": 1301, "end": 1400, "theme": "N3オノマトペ・擬音語 (N3 Onomatopoeia. e.g., ぺらぺら、すっきり、がっかり、うっかり)"},
    {"start": 1401, "end": 1500, "theme": "N3カタカナ語・外来語 (N3 Katakana. e.g., スケジュール、トラブル、システム、リサイクル)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
JLPT B1 (N3レベル) の残りの必須語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは b1_{start:03d} から b1_{end:03d} までの {count} 個生成してください。
すでに1〜600語は作成済みですので、それらと極力重複しないようなN3単語を選んでください。

必須要件：
1. japaneseフィールド：漢字を使用する場合、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 確(たし)かめる、泥(どろ)棒(ぼう)、結(けっ)果(か)
   ※カタカナやひらがなだけの単語はルビは不要です。
2. englishフィールド：簡潔な英語訳（1〜3語程度）。
3. romajiフィールド：ローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: 結果 -> kekka)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」とする。(例: 原因 -> genin, 任意 -> ninni)
   - 長音「ー」は「-」とする。(例: コーヒー -> ko-hi-)
4. N3レベル（中級）の単語のみにすること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "b1_601", "japanese": "比(くら)べる", "english": "to compare", "romaji": "kuraberu" }},
  {{ "id": "b1_602", "japanese": "泥(どろ)棒(ぼう)", "english": "thief", "romaji": "dorobou" }}
]
"""

all_words = []

print("Starting B1 vocab Part 2 generation (900 words)...")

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
output_path = os.path.join(os.path.dirname(__file__), '..', 'b1_vocab_part2.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_words, f, ensure_ascii=False, indent=4)

print(f"Successfully saved to {output_path}")
