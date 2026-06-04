import os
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
  "temperature": 0.4,
  "response_mime_type": "application/json",
}

model = genai.GenerativeModel(
  model_name="gemini-2.5-pro",
  generation_config=generation_config,
)

prompt = """
You are a Japanese linguistics expert.
Please generate EXACTLY 150 vocabulary words suitable for JLPT N2 (Upper-Intermediate / B2) level for a typing game.
The words MUST NOT overlap with basic beginner or lower intermediate words.

Focus on:
1. Politics, Law, Economics
2. Healthcare, Medical, Science

Constraints:
1. The length should ideally be 5 to 15 keystrokes (romaji).
2. "japanese" field MUST include ruby in parentheses after each kanji word block.
   Example: 哲(てつ)学(がく), 経(けい)済(ざい)
3. "romaji" field MUST be the exact typing keystrokes.
4. "id" must start from "b2_301" and go up to "b2_450".

Output strictly a JSON array matching this schema:
[
  { "id": "b2_301", "japanese": "哲(てつ)学(がく)", "english": "philosophy", "romaji": "tetsugaku" }
]
"""

print("Calling Gemini 2.5 Pro API for 150 words...")
try:
    response = model.generate_content(prompt)
    print("Response received!")
    data = json.loads(response.text)
    
    output_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', 'b2_vocab_part3.json')
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
        
    print(f"Successfully generated {len(data)} words and saved to {output_path}")
except Exception as e:
    print(f"Error: {e}")
