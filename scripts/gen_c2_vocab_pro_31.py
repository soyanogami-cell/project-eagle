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
    model_name="gemini-3.1-pro-preview",
    generation_config={
        "temperature": 0.4,
        "response_mime_type": "application/json",
    },
)

categories = [
    {"start": 1, "end": 100, "theme": "超難関四字熟語 (Ultra-complex four-character idioms. e.g., 抜山蓋世、百鬼夜行、阿鼻叫喚、画竜点睛)"},
    {"start": 101, "end": 200, "theme": "古語・歴史的表現 (Classical Japanese & Historical Terms. e.g., 侘び寂び、もののふ、言霊、無常)"},
    {"start": 201, "end": 300, "theme": "高度な学術用語・哲学 (Highly Specialized Academic/Philosophy Terms. e.g., 弁証法、形而上学、パラダイムシフト)"},
    {"start": 301, "end": 400, "theme": "稀少な動詞・形容詞 (Rare Verbs & Adjectives. e.g., 寿ぐ、唆す、夥しい、芳しい、忌まわしい)"},
    {"start": 401, "end": 500, "theme": "仏教・神道用語・宗教 (Buddhist & Shinto Terminology. e.g., 曼荼羅、輪廻転生、涅槃、御神体)"},
    {"start": 501, "end": 600, "theme": "高度な比喩・ことわざ・故事成語 (Advanced Metaphors & Idioms. e.g., 蟷螂の斧、塞翁が馬、背水之陣)"},
    {"start": 601, "end": 700, "theme": "難読漢字の一般語彙 (Difficult Kanji Readings for native speakers. e.g., 躊躇う、誤魔化す、相殺、云々)"},
    {"start": 701, "end": 800, "theme": "高度な政治・国際関係・思想 (Advanced Geopolitics & Ideologies. e.g., 覇権主義、排外主義、民族自決、地政学)"},
    {"start": 801, "end": 900, "theme": "高度な医療・科学・数学 (Advanced STEM concepts. e.g., 漸近線、自己免疫疾患、超弦理論、不可逆)"},
    {"start": 901, "end": 1000, "theme": "究極の教養語彙 (Ultimate Liberal Arts Vocab. e.g., 諦観、ニヒリズム、形骸化、忖度、カタルシス)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
今回はJLPT N1をも超越した「C2レベル（超上級・ネイティブの教養層レベル）」の語彙をJSON配列で生成してください。
テーマは「{theme}」です。
IDは c2_{start:03d} から c2_{end:03d} までの {count} 個生成してください。

必須要件：
1. japaneseフィールド：漢字を使用し、読みがな（ルビ）を丸括弧で囲むこと。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 魑(ち)魅(み)魍(もう)魎(りょう)、形(けい)而(じ)上(じょう)学(がく)
2. englishフィールド：簡潔な英語訳（1〜4語程度）。
3. romajiフィールド：ルビをローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」。(例: 任意(にんい) -> ninni)
   - 長音「ー」は「-」とする。
   - 「じ」は ji、「ず」は zu、「ぢ」は di、「づ」は du、「ふ」は fu、「ち」は chi、「つ」は tsu、「しゃ」は sha、「しゅ」は shu、「しょ」は sho。
4. C2レベルにふさわしい、日本人の大人でも読めない人がいるような教養ある難解な語彙を選定すること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "c2_001", "japanese": "形(けい)而(じ)上(じょう)学(がく)", "english": "metaphysics", "romaji": "keijijougaku" }}
]
"""

all_words = []

print("Starting C2 vocab generation (1000 words)...")

for cat in categories:
    start = cat["start"]
    end = cat["end"]
    theme = cat["theme"]
    count = end - start + 1
    
    prompt = prompt_base.format(theme=theme, start=start, end=end, count=count)
    
    print(f"\nGenerating {start:03d}-{end:03d} ({theme})...")
    
    retries = 3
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
            time.sleep(2)

print("\nGeneration complete. Total words generated:", len(all_words))

# Write to file
output_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', 'c2_vocab.js')

js_content = "export const c2_vocab = [\n"
for i, word in enumerate(all_words):
    js_content += f'    {{ id: "{word["id"]}", japanese: "{word["japanese"]}", english: "{word["english"]}", romaji: "{word["romaji"]}" }}'
    if i < len(all_words) - 1:
        js_content += ",\n"
    else:
        js_content += "\n"
js_content += "];\n"

with open(output_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Successfully saved to {output_path}")
