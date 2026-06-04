import os
import json
import re
import time
import google.generativeai as genai
from dotenv import load_dotenv

# Load Environment Variables
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GEMINI_API_KEY")

if not api_key:
    print("Error: GOOGLE_API_KEY not found in .env")
    exit(1)

genai.configure(api_key=api_key)

generation_config = {
  "temperature": 0.2,
  "response_mime_type": "application/json",
}

# Using flash for large scale batch processing to avoid rate limits
model = genai.GenerativeModel(
  model_name="gemini-1.5-flash",
  generation_config=generation_config,
)

def process_file(filepath):
    print(f"Processing {filepath}...")
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract JSON part
    match = re.search(r'export const \w+ = (\[.*?\]);', content, re.DOTALL)
    if not match:
        print(f"Failed to parse {filepath}")
        return

    json_str = match.group(1)
    
    # Clean up JS specific things like unquoted keys if necessary
    # In our case it's usually valid JSON but might have trailing commas
    json_str = re.sub(r',\s*]', ']', json_str)
    
    import ast
    try:
        vocab = json.loads(json_str)
    except json.JSONDecodeError:
        try:
            # Using ast.literal_eval is safer for JS-like objects than eval
            # Replace true/false with True/False
            json_str = json_str.replace("true", "True").replace("false", "False")
            vocab = ast.literal_eval(json_str)
        except Exception as e:
            print("Failed to parse JS object:", e)
            return

    # Process in batches of 50
    batch_size = 50
    
    for i in range(0, len(vocab), batch_size):
        batch = vocab[i:i+batch_size]
        
        # Check if batch needs processing
        needs_processing = [w for w in batch if 'example' not in w]
        if not needs_processing:
            continue
            
        print(f"Generating sentences for items {i+1} to {i+len(batch)}...")
        
        prompt = f"""
        You are a Japanese linguistics expert. 
        For each vocabulary word provided, generate a short, natural Japanese example sentence suitable for its JLPT level.
        
        Input list of words:
        {json.dumps([{"id": w["id"], "japanese": w["japanese"]} for w in needs_processing], ensure_ascii=False)}
        
        Constraints:
        1. Keep sentences short (ideally 10-25 romaji keystrokes).
        2. "example" field MUST include ruby in parentheses after each kanji block. e.g., 猫(ねこ)が好(す)きです
        3. "example_romaji" field MUST be the exact typing keystrokes for the sentence.
        4. "example_english" field MUST be the English translation.
        
        Output strictly a JSON array matching the exact input order:
        [
          {{
            "id": "word_id",
            "example": "猫(ねこ)が好(す)きです",
            "example_romaji": "nekogasukidesu",
            "example_english": "I like cats."
          }}
        ]
        """
        
        try:
            response = model.generate_content(prompt)
            data = json.loads(response.text)
            
            # Map back to vocab array
            data_map = {item['id']: item for item in data}
            for item in vocab[i:i+batch_size]:
                if item['id'] in data_map:
                    item['example'] = data_map[item['id']]['example']
                    item['example_romaji'] = data_map[item['id']]['example_romaji']
                    item['example_english'] = data_map[item['id']]['example_english']
                    
            print(f"Batch {i//batch_size + 1} complete.")
            # Save intermediate progress so we don't lose data
            save_vocab(filepath, vocab, content)
            time.sleep(2) # Rate limit padding
            
        except Exception as e:
            print(f"Error on batch {i//batch_size + 1}: {e}")
            break

def save_vocab(filepath, vocab, original_content):
    # Format back to JS
    var_name = re.search(r'export const (\w+) =', original_content).group(1)
    js_content = f"export const {var_name} = {json.dumps(vocab, ensure_ascii=False, indent=2)};\n"
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(js_content)
    print(f"Saved progress to {filepath}")

if __name__ == "__main__":
    base_dir = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer')
    # Run for a1_vocab first as a demo, but only one batch to test
    process_file(os.path.join(base_dir, 'a1_vocab.js'))
