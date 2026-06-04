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

# 30 categories to generate 3000 words (from 1001 to 4000)
categories = [
    {"start": 1001, "end": 1100, "theme": "N1名詞 - 高度な政治・行政 (N1 Nouns: Advanced Politics/Admin. e.g., 覇権、更迭、汚職)"},
    {"start": 1101, "end": 1200, "theme": "N1名詞 - 高度な経済・金融 (N1 Nouns: Economy/Finance. e.g., 融資、負債、為替)"},
    {"start": 1201, "end": 1300, "theme": "N1名詞 - 法律・司法 (N1 Nouns: Law/Justice. e.g., 訴訟、賠償、告訴)"},
    {"start": 1301, "end": 1400, "theme": "N1名詞 - 高度な医療・科学 (N1 Nouns: Medical/Science. e.g., 免疫、遺伝、細胞)"},
    {"start": 1401, "end": 1500, "theme": "N1名詞 - 思想・哲学・心理 (N1 Nouns: Philosophy/Psychology. e.g., 倫理、悟り、衝動)"},
    {"start": 1501, "end": 1600, "theme": "N1名詞 - 伝統文化・芸術・宗教 (N1 Nouns: Culture/Arts/Religion. e.g., 信仰、風習、流儀)"},
    {"start": 1601, "end": 1700, "theme": "N1名詞 - 社会問題・事件 (N1 Nouns: Social Issues. e.g., 虐待、偽装、紛争)"},
    {"start": 1701, "end": 1800, "theme": "N1名詞 - 組織・ビジネスプロセス (N1 Nouns: Business Process. e.g., 昇進、決済、査定)"},
    {"start": 1801, "end": 1900, "theme": "N1抽象名詞 - 概念・関係性 Part 1 (N1 Abstract Nouns. e.g., 葛藤、摩擦、相違)"},
    {"start": 1901, "end": 2000, "theme": "N1抽象名詞 - 概念・関係性 Part 2 (N1 Abstract Nouns. e.g., 便宜、措置、見解)"},
    {"start": 2001, "end": 2100, "theme": "N1動詞 - 思考・心理 (N1 Verbs: Thought/Psychology. e.g., 悟る、企てる、省みる)"},
    {"start": 2101, "end": 2200, "theme": "N1動詞 - 表現・伝達 (N1 Verbs: Expression. e.g., ぼやく、なじる、唱える)"},
    {"start": 2201, "end": 2300, "theme": "N1動詞 - 変化・状態・関係 (N1 Verbs: Change/State. e.g., 衰える、関わる、免れる)"},
    {"start": 2301, "end": 2400, "theme": "N1動詞 - 物理的動作・操作 (N1 Verbs: Physical Action. e.g., 操る、弾く、阻む)"},
    {"start": 2401, "end": 2500, "theme": "N1複合動詞 Part 1 (N1 Compound Verbs. e.g., 申し入れる、立て替える)"},
    {"start": 2501, "end": 2600, "theme": "N1複合動詞 Part 2 (N1 Compound Verbs. e.g., 打ち明ける、食い違う)"},
    {"start": 2601, "end": 2700, "theme": "N1い形容詞 (N1 I-Adjectives. e.g., 著しい、煩わしい、ふさわしい)"},
    {"start": 2701, "end": 2800, "theme": "N1な形容詞 (N1 Na-Adjectives. e.g., 巧みな、愚かな、密かな)"},
    {"start": 2801, "end": 2900, "theme": "N1副詞 Part 1 (N1 Adverbs. e.g., あえて、いっそ、極めて)"},
    {"start": 2901, "end": 3000, "theme": "N1副詞 Part 2 (N1 Adverbs. e.g., 断然、到底、一向に)"},
    {"start": 3001, "end": 3100, "theme": "N1オノマトペ Part 1 (N1 Onomatopoeia. e.g., ぎっしり、だぶだぶ)"},
    {"start": 3101, "end": 3200, "theme": "N1オノマトペ Part 2 (N1 Onomatopoeia. e.g., ちやほや、どんより)"},
    {"start": 3201, "end": 3300, "theme": "N1四字熟語 Part 1 (N1 4-Kanji Idioms. e.g., 自業自得、一期一会)"},
    {"start": 3301, "end": 3400, "theme": "N1四字熟語 Part 2 (N1 4-Kanji Idioms. e.g., 千載一遇、試行錯誤)"},
    {"start": 3401, "end": 3500, "theme": "N1ことわざ・慣用句 Part 1 (N1 Proverbs/Idioms. e.g., 気が置けない、耳が痛い)"},
    {"start": 3501, "end": 3600, "theme": "N1ことわざ・慣用句 Part 2 (N1 Proverbs/Idioms. e.g., 顔が広い、手を抜く)"},
    {"start": 3601, "end": 3700, "theme": "N1高度なカタカナ語 Part 1 (N1 Katakana. e.g., インセンティブ、コンプライアンス)"},
    {"start": 3701, "end": 3800, "theme": "N1高度なカタカナ語 Part 2 (N1 Katakana. e.g., パラダイム、シナジー)"},
    {"start": 3801, "end": 3900, "theme": "N1接続詞・連体詞 (N1 Conjunctions/Pre-nouns. e.g., もしくは、ゆえに、いかなる)"},
    {"start": 3901, "end": 4000, "theme": "N1その他の難読語・高度な表現 (N1 Hard Readings/Advanced. e.g., 健気、躊躇、相応しい)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
JLPT C1 (N1レベル) の必須語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは c1_{start:03d} から c1_{end:03d} までの {count} 個生成してください。
すでに1〜1000語は作成済みですので、それらと極力重複しないようなN1レベルの高度な単語を選んでください。

必須要件：
1. japaneseフィールド：漢字を使用する場合、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 葛(かっ)藤(とう)、躊(ちゅう)躇(ちょ)、煩(わずら)わしい
   ※カタカナやひらがなだけの単語はルビは不要です。
2. englishフィールド：簡潔な英語訳（1〜3語程度）。
3. romajiフィールド：ローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: 葛藤 -> kattou)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」とする。(例: 限界(げんかい) -> genkai, 任意(にんい) -> ninni)
   - 長音「ー」は「-」とする。(例: インセンティブ -> insentibu)
4. N1レベル（上級）の単語のみにすること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "c1_1001", "japanese": "葛(かっ)藤(とう)", "english": "conflict", "romaji": "kattou" }},
  {{ "id": "c1_1002", "japanese": "躊(ちゅう)躇(ちょ)", "english": "hesitation", "romaji": "chuucho" }}
]
"""

all_words = []

print("Starting C1 vocab Part 2 generation (3000 words)...")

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
output_path = os.path.join(os.path.dirname(__file__), '..', 'c1_vocab_part2.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(all_words, f, ensure_ascii=False, indent=4)

print(f"Successfully saved to {output_path}")
