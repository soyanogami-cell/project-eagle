import os
import re
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GEMINI_API_KEY")

if not api_key:
    print("Error: GOOGLE_API_KEY not found in .env")
    exit(1)

genai.configure(api_key=api_key)

generation_config = {
  "temperature": 0.2, # Low temperature for strict adherence to rules
  "response_mime_type": "application/json",
}

model = genai.GenerativeModel(
  model_name="gemini-2.5-pro",
  generation_config=generation_config,
)

file_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'questions_positive_japanese.js')

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract phrases that don't have wrong_answers yet (excluding pos_brt_ since they already have them)
pattern = r"\{ id: '(pos_(?!brt_)[^']+)', type: 'phrase', kanji: \['([^']+)'(?:, '[^']+')*\], hiragana: \['([^']+)'(?:, '[^']+')*\](?!.*?wrong_answers).*?\}"
matches = re.findall(pattern, content)

print(f"Found {len(matches)} phrases to process.")

input_data = []
for m in matches:
    input_data.append({
        "id": m[0],
        "kanji": m[1],
        "hiragana": m[2]
    })

# Process in chunks of 30 to avoid huge prompts
chunk_size = 30
all_results = {}

for i in range(0, len(input_data), chunk_size):
    chunk = input_data[i:i+chunk_size]
    print(f"Processing chunk {i//chunk_size + 1}...")
    
    prompt = f"""
You are an expert Japanese linguistics teacher creating a quiz for Japanese learners.
I will give you a list of positive Japanese phrases. For each phrase, you must generate EXACTLY 3 "wrong answers" (wrong_answers) written in HIRAGANA (with spaces if the original has spaces).

STRICT RULES for wrong answers (to prevent unfair questions / 悪問):
1. MUST BE ONE OF THESE:
   - Complete antonyms (e.g., だいじょうぶ -> だめだ)
   - Obvious reading mistakes/typos (e.g., だいじょうぶ -> たいじょうぶ)
   - Unnatural particles (e.g., わたしは -> わたしを)

2. ABSOLUTELY DO NOT INCLUDE THESE (ZERO TOLERANCE):
   - NO Pronoun swaps (e.g., swapping わたし / ぼく / おれ). These can be correct depending on the speaker.
   - NO Politeness level swaps (e.g., changing です to だ, or します to する). These can be correct depending on context.
   - NO Synonyms (e.g., がんばる to 努力する). These are too similar and confusing.

Input Data:
{json.dumps(chunk, ensure_ascii=False, indent=2)}

Output strictly a JSON array of objects matching this schema:
[
  {{ "id": "pos_af_1", "wrong_answers": ["wrong1", "wrong2", "wrong3"] }}
]
"""
    try:
        response = model.generate_content(prompt)
        res_json = json.loads(response.text)
        for item in res_json:
            all_results[item['id']] = item['wrong_answers']
    except Exception as e:
        print(f"Error calling Gemini: {e}")

# Now inject the wrong_answers back into the file content
def inject_wrong_answers(match):
    full_match = match.group(0)
    id_val = match.group(1)
    if id_val in all_results:
        w_ans = all_results[id_val]
        w_ans_str = f"wrong_answers: ['{w_ans[0]}', '{w_ans[1]}', '{w_ans[2]}'], "
        # Insert after english array
        return re.sub(r"(english: \[[^\]]+\](?:, )?)", r"\1" + w_ans_str, full_match)
    return full_match

new_content = re.sub(r"\{ id: '(pos_(?!brt_)[^']+)', type: 'phrase', kanji: \['([^']+)'(?:, '[^']+')*\], hiragana: \['([^']+)'(?:, '[^']+')*\].*?\}", inject_wrong_answers, content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Successfully injected wrong_answers into questions_positive_japanese.js")
