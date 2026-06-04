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
    {"start": 1, "end": 100, "theme": "高度な学術・抽象語彙 Part 1 (Advanced Academic & Abstract Concepts. e.g., 概念、真理、倫理、イデオロギー)"},
    {"start": 101, "end": 200, "theme": "高度な学術・抽象語彙 Part 2 (More advanced Academic & Abstract Concepts)"},
    {"start": 201, "end": 300, "theme": "フォーマルなビジネス・法務 (Formal Business & Law. e.g., 条約、訴訟、融資、契約、賠償)"},
    {"start": 301, "end": 400, "theme": "政治・経済 (Politics & Economy. e.g., 財政、インフレ、官僚、派閥)"},
    {"start": 401, "end": 500, "theme": "難解な四字熟語 (Complex Four-character Idioms. e.g., 魑魅魍魎、当意即妙、森羅万象)"},
    {"start": 501, "end": 600, "theme": "ことわざ・慣用句 (Proverbs & Idiomatic Phrases. e.g., 腑に落ちない、お茶を濁す、釘を刺す)"},
    {"start": 601, "end": 700, "theme": "文語的表現・硬い副詞 (Literary Expressions & Formal Adverbs. e.g., 相まって、如実に、依然として、極めて)"},
    {"start": 701, "end": 800, "theme": "高度な動詞・複合動詞 (Advanced & Compound Verbs. e.g., 鑑みる、網羅する、捗る、企てる)"},
    {"start": 801, "end": 900, "theme": "高度な科学・医療 (Science & Medical. e.g., 遺伝子組換え、免疫不全、量子力学)"},
    {"start": 901, "end": 1000, "theme": "IT・テクノロジー・現代社会問題 (IT, Tech & Modern Social Issues. e.g., 人工知能、少子高齢化、仮想通貨)"}
]

prompt_base = """あなたは日本語教育の専門家で、タイピングゲームのデータ制作者です。
JLPT C1 (N1レベル以上・ネイティブレベル) の語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは c1_{start:03d} から c1_{end:03d} までの {count} 個生成してください。

必須要件：
1. japaneseフィールド：漢字を使用し、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 魑(ち)魅(み)魍(もう)魎(りょう)、概(がい)念(ねん)、鑑(かんが)みる
   ※「概念(がいねん)」のように単語全体に一括でルビを振らないこと。
2. englishフィールド：簡潔な英語訳（1〜3語程度）。
3. romajiフィールド：ルビをローマ字入力したときのキータイプ。以下のタイピングルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: けっか -> kekka)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外（子音の前や語末）は「n」とする。(例: 概念(がいねん) -> gainen, 任意(にんい) -> ninni)
   - 長音「ー」は「-」とする。
   - 「じ」は ji、「ず」は zu、「ぢ」は di、「づ」は du、「ふ」は fu、「ち」は chi、「つ」は tsu、「しゃ」は sha、「しゅ」は shu、「しょ」は sho、「じゃ」は ja、「じゅ」は ju、「じょ」は jo。
4. B2(N2)以下の簡単な単語は含めず、純粋なN1・ネイティブレベルの高度な語彙のみにすること。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "c1_001", "japanese": "概(がい)念(ねん)", "english": "concept", "romaji": "gainen" }},
  {{ "id": "c1_002", "japanese": "魑(ち)魅(み)魍(もう)魎(りょう)", "english": "evil spirits", "romaji": "chimimouryou" }}
]
"""

all_words = []

print("Starting C1 vocab generation (1000 words)...")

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
output_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', 'c1_vocab.js')

js_content = "export const c1_vocab = [\n"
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
