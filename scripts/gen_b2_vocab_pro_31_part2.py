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

# 20 categories to generate 2000 words (from 1001 to 3000)
categories = [
    {"start": 1001, "end": 1100, "theme": "N2動詞 - 心理・感情 (N2 Verbs: Psychology & Emotion. e.g., 慌てる、悩む、焦る、疑う)"},
    {"start": 1101, "end": 1200, "theme": "N2動詞 - 変化・状態 (N2 Verbs: Change & State. e.g., 崩れる、固まる、縮む、優れる)"},
    {"start": 1201, "end": 1300, "theme": "N2動詞 - コミュニケーション (N2 Verbs: Communication. e.g., 述べる、訴える、黙る、従う)"},
    {"start": 1301, "end": 1400, "theme": "N2動詞 - 物理的動作 (N2 Verbs: Physical Action. e.g., 傾く、削る、縛る、注ぐ)"},
    {"start": 1401, "end": 1500, "theme": "N2複合動詞 Part 1 (N2 Compound Verbs. e.g., 引き受ける、取り消す、見直す)"},
    {"start": 1501, "end": 1600, "theme": "N2複合動詞 Part 2 (N2 Compound Verbs. e.g., 追い越す、飛び込む、思い込む)"},
    {"start": 1601, "end": 1700, "theme": "N2名詞 - ビジネス・経済 (N2 Nouns: Business & Economy. e.g., 利益、投資、価格、経営)"},
    {"start": 1701, "end": 1800, "theme": "N2名詞 - 政治・社会・法律 (N2 Nouns: Politics, Society, Law. e.g., 選挙、権利、義務、犯罪)"},
    {"start": 1801, "end": 1900, "theme": "N2名詞 - 医療・健康・科学 (N2 Nouns: Medical, Health, Science. e.g., 症状、診断、成分、現象)"},
    {"start": 1901, "end": 2000, "theme": "N2名詞 - 教育・文化・芸術 (N2 Nouns: Education, Culture, Art. e.g., 哲学、宗教、伝統、演劇)"},
    {"start": 2001, "end": 2100, "theme": "N2名詞 - 抽象概念 Part 1 (N2 Nouns: Abstract. e.g., 傾向、要素、範囲、基準)"},
    {"start": 2101, "end": 2200, "theme": "N2名詞 - 抽象概念 Part 2 (N2 Nouns: Abstract. e.g., 矛盾、限界、確率、過程)"},
    {"start": 2201, "end": 2300, "theme": "N2形容詞 (N2 Adjectives. e.g., 鋭い、鈍い、等しい、険しい)"},
    {"start": 2301, "end": 2400, "theme": "N2な形容詞 (N2 Na-Adjectives. e.g., 曖昧な、妥当な、勝手な、派手な)"},
    {"start": 2401, "end": 2500, "theme": "N2副詞 Part 1 (N2 Adverbs. e.g., 次第に、直ちに、単に、常に)"},
    {"start": 2501, "end": 2600, "theme": "N2副詞 Part 2 (N2 Adverbs. e.g., まさに、むしろ、せめて、わざと)"},
    {"start": 2601, "end": 2700, "theme": "N2オノマトペ (N2 Onomatopoeia. e.g., ぶつぶつ、ごろごろ、こっそり、ばったり)"},
    {"start": 2701, "end": 2800, "theme": "N2慣用句・四字熟語 (N2 Idioms & 4-kanji words. e.g., 一生懸命、絶対絶命、気を失う)"},
    {"start": 2801, "end": 2900, "theme": "N2カタカナ・外来語 Part 1 (N2 Katakana. e.g., コミュニケーション、メディア、トラブル)"},
    {"start": 2901, "end": 3000, "theme": "N2カタカナ・外来語 Part 2 (N2 Katakana. e.g., バランス、プロセス、アピール)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
JLPT B2 (N2レベル) の必須語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは b2_{start:03d} から b2_{end:03d} までの {count} 個生成してください。
すでに1〜1000語は作成済みですので、それらと極力重複しないようなN2単語を選んでください。

必須要件：
1. japaneseフィールド：漢字を使用する場合、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 矛(む)盾(じゅん)、曖(あい)昧(まい)な、傾(かたむ)く
   ※カタカナやひらがなだけの単語はルビは不要です。
2. englishフィールド：簡潔な英語訳（1〜3語程度）。
3. romajiフィールド：ローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: ぶつぶつ -> butsubutsu, きっと -> kitto)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」とする。(例: 限界(げんかい) -> genkai, 任意(にんい) -> ninni)
   - 長音「ー」は「-」とする。(例: プロセス -> purosesu)
4. N2レベル（中上級）の単語のみにすること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "b2_1001", "japanese": "矛(む)盾(じゅん)", "english": "contradiction", "romaji": "mujun" }},
  {{ "id": "b2_1002", "japanese": "曖(あい)昧(まい)な", "english": "vague", "romaji": "aimaina" }}
]
"""

all_words = []

print("Starting B2 vocab Part 2 generation (2000 words)...")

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
output_path = os.path.join(os.path.dirname(__file__), '..', 'b2_vocab_part2.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_words, f, ensure_ascii=False, indent=4)

print(f"Successfully saved to {output_path}")
