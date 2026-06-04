import os
import json
import time
import google.generativeai as genai
from dotenv import load_dotenv
from google.generativeai.types import HarmCategory, HarmBlockThreshold
import sys

# Flush output immediately for logging
sys.stdout.reconfigure(line_buffering=True)

load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")
genai.configure(api_key=api_key)

generation_config = {
    "temperature": 0.4,
    "top_p": 0.95,
    "top_k": 40,
    "max_output_tokens": 8192,
    "response_mime_type": "application/json",
}

safety_settings = {
    HarmCategory.HARM_CATEGORY_HARASSMENT: HarmBlockThreshold.BLOCK_NONE,
    HarmCategory.HARM_CATEGORY_HATE_SPEECH: HarmBlockThreshold.BLOCK_NONE,
    HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT: HarmBlockThreshold.BLOCK_NONE,
    HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
}

model = genai.GenerativeModel(
    model_name="gemini-2.5-flash",
    generation_config=generation_config,
    safety_settings=safety_settings,
    system_instruction="""You are a world-class Japanese linguist and AI database architect.
Your task is to generate Japanese vocabulary for the "C2+" level (God Level / Ultimate Native Mastery).
These are words that even 99% of native Japanese speakers cannot read or use in daily life without special education (e.g., Kanji Kentei 1st grade, Classical Literature scholars, Esoteric Buddhism monks).

Output strictly as a JSON array of objects. Do not include markdown code blocks.

Schema:
[
  {
    "id": "c2plus_0001",
    "japanese": "魑魅魍魎(ちみもうりょう)",
    "english": "evil spirits of mountains and rivers",
    "level": "c2+",
    "category": "究極の四字熟語 (Ultimate 4-Kanji Idioms)"
  }
]

CRITICAL RULES:
1. 'japanese' MUST contain BOTH Kanji and the hiragana reading inside parentheses (ruby). e.g., "顳顬(こめかみ)". If it's pure hiragana/katakana, just output the string without parentheses.
2. 'english' MUST be an accurate English translation.
3. Every single generation request will ask for exactly 20 words.
4. Output NOTHING but valid JSON.
"""
)

# 1000 words total = 50 batches of 20
categories = [
    ("漢検1級レベルの超難読漢字 (Kanji Kentei 1st Grade Extreme Obscure Readings)", 10), # 200 words
    ("古典文学・古語・歴史的表現 (Classical Japanese & Historical Expressions)", 10), # 200 words
    ("究極の四字熟語・故事成語 (Ultimate 4-Kanji Idioms & Proverbs)", 10), # 200 words
    ("仏教・神道・密教の高度な専門用語 (Esoteric Shinto & Buddhism Terminology)", 10), # 200 words
    ("極限の専門用語・死語 (Extreme Jargon & Archaic Terms)", 10) # 200 words
]

output_file = "c2plus_vocab_part1.json"
all_words = []

if os.path.exists(output_file):
    with open(output_file, 'r', encoding='utf-8') as f:
        try:
            all_words = json.load(f)
        except:
            pass

word_id_counter = len(all_words) + 1

for cat_name, num_batches in categories:
    existing_in_cat = len([w for w in all_words if w.get('category') == cat_name])
    batches_done = existing_in_cat // 20
    
    for batch_idx in range(batches_done, num_batches):
        start_id = word_id_counter
        end_id = start_id + 19
        
        prompt = f"""Generate 20 UNIQUE Japanese vocabulary words for the C2+ level.
Category: {cat_name}
Word IDs should range from c2plus_{start_id:04d} to c2plus_{end_id:04d}.
Make sure these are EXTREMELY difficult (Kanji Kentei 1-kyuu, classical, etc) but real Japanese words.
DO NOT repeat words from previous batches.
"""
        print(f"Generating {start_id:04d}-{end_id:04d} ({cat_name})...")
        
        retries = 3
        for attempt in range(retries):
            try:
                response = model.generate_content(prompt)
                text = response.text.strip()
                if text.startswith("```json"):
                    text = text[7:]
                if text.endswith("```"):
                    text = text[:-3]
                text = text.strip()
                    
                batch_data = json.loads(text)
                if len(batch_data) == 20:
                    all_words.extend(batch_data)
                    word_id_counter += 20
                    with open(output_file, 'w', encoding='utf-8') as f:
                        json.dump(all_words, f, ensure_ascii=False, indent=4)
                    print(f"  -> Successfully generated 20 words.")
                    break
                else:
                    print(f"  -> Expected 20 words, got {len(batch_data)}. Retrying...")
            except Exception as e:
                print(f"  -> Error on attempt {attempt+1}: {e}")
                time.sleep(5)
        else:
            print(f"Failed to generate batch {start_id}-{end_id} after {retries} attempts.")

print(f"\nGeneration complete. Total words generated: {len(all_words)}")
print(f"Successfully saved to {output_file}")
