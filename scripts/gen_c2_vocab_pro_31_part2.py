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
        "temperature": 0.5, # Slightly higher temperature for more obscure words
        "response_mime_type": "application/json",
    },
)

domains = [
    "高度な医療・生命科学・解剖学 (Advanced Medical & Life Sciences)",
    "高度な物理学・化学・天文学 (Advanced Physics, Chemistry & Astronomy)",
    "高度な情報工学・数学・統計 (Advanced Computer Science, Math & Stats)",
    "法律・法曹用語・契約・裁判 (Advanced Law & Legal proceedings)",
    "高度な経済学・金融工学・会計 (Advanced Economics, Finance & Accounting)",
    "哲学・思想・論理学・倫理 (Philosophy, Ideology, Logic & Ethics)",
    "宗教学・神話・伝承・民俗学 (Religion, Mythology, Folklore)",
    "文学・古典・修辞技法・詩的表現 (Literature, Classics, Poetic expressions)",
    "超難解な四字熟語・故事成語 (Extremely obscure 4-Kanji Idioms & Proverbs)",
    "難解な専門的ビジネス・行政用語 (Specialized Business & Administrative jargon)"
]

categories = []
current_id = 1001

for i in range(9): # 9 iterations
    for domain in domains:
        categories.append({
            "start": current_id,
            "end": current_id + 99,
            "theme": f"{domain} Part {i+1}"
        })
        current_id += 100

prompt_base = """あなたは日本語と言語学の最高峰の専門家です。
JLPT N1を遥かに凌駕する、C2レベル（超上級・ネイティブの教養層レベル）の語彙をJSON配列で生成してください。
今回のテーマは「{theme}」です。
IDは c2_{start:03d} から c2_{end:03d} までの {count} 個生成してください。
非常に難解で、専門書や文学、高度なビジネスシーンでしか登場しないようなマニアックな語彙を極力選んでください。

必須要件：
1. japaneseフィールド：漢字を使用する場合、読みがな（ルビ）を丸括弧で囲んでください。
   ルール：必ず「各漢字（または意味のまとまり）の直後」にルビを配置する。
   例: 瑕(か)疵(し)担(たん)保(ぽ)責(せき)任(にん)、跳(ちょう)梁(りょう)跋(ばっ)扈(こ)
   ※カタカナやひらがなだけの単語はルビは不要です。
2. englishフィールド：専門的かつ正確な英語訳（1〜4語程度）。
3. romajiフィールド：ローマ字入力したときのキータイプ。以下のルールを厳密に守ること：
   - 促音「っ」は次の子音を重ねる (例: 葛藤 -> kattou)
   - 「ん」は、次に母音(a,i,u,e,o)またはyが来る場合のみ「nn」とする。それ以外は「n」とする。
   - 長音「ー」は「-」とする。
4. N1以下のありふれた単語は絶対に含めないこと。

出力形式は必ずJSON配列のみとしてください。
例:
[
  {{ "id": "c2_1001", "japanese": "瑕(か)疵(し)", "english": "defect / flaw", "romaji": "kashi" }},
  {{ "id": "c2_1002", "japanese": "跳(ちょう)梁(りょう)跋(ばっ)扈(こ)", "english": "rampant evil / dominating", "romaji": "chouryoubakko" }}
]
"""

# To avoid massive memory issues and save progress, we will append to the file directly
output_path = os.path.join(os.path.dirname(__file__), '..', 'c2_vocab_part2.json')
with open(output_path, 'w', encoding='utf-8') as f:
    f.write('[\n')

print("Starting C2 vocab Part 2 monumental generation (9000 words)...")

total_generated = 0

for idx, cat in enumerate(categories):
    start = cat["start"]
    end = cat["end"]
    theme = cat["theme"]
    count = end - start + 1
    
    prompt = prompt_base.format(theme=theme, start=start, end=end, count=count)
    
    print(f"\n[{idx+1}/{len(categories)}] Generating {start:03d}-{end:03d} ({theme})...")
    
    retries = 5
    success = False
    for attempt in range(retries):
        try:
            response = model.generate_content(prompt, request_options={"timeout": 240})
            data = json.loads(response.text)
            
            if len(data) > 0:
                print(f"  -> Successfully generated {len(data)} words.")
                
                # Append to JSON file (removing brackets and managing commas)
                with open(output_path, 'a', encoding='utf-8') as f:
                    for i, word in enumerate(data):
                        json_str = json.dumps(word, ensure_ascii=False)
                        f.write(f"  {json_str}")
                        if not (idx == len(categories) - 1 and i == len(data) - 1):
                            f.write(",\n")
                        else:
                            f.write("\n")
                
                total_generated += len(data)
                success = True
                break
            else:
                print(f"  -> Warning: Generated empty list. Retrying...")
        except Exception as e:
            print(f"  -> Error on attempt {attempt+1}: {e}")
            time.sleep(5)
    
    if not success:
        print(f"  -> FAILED to generate chunk {start}-{end} after {retries} retries. Skipping.")
    
    # Sleep to avoid rate limits
    time.sleep(5)

# Close the JSON array
with open(output_path, 'a', encoding='utf-8') as f:
    f.write(']\n')

print(f"\nMonumental generation complete. Total words generated: {total_generated}/9000")
print(f"Successfully saved to {output_path}")
