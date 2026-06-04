"""
Enrich N2 Data script
Uses Gemini to generate English and Japanese detailed explanations for questions missing them,
then updates the JS file.
"""
import os, sys, json, time, urllib.request, re
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEY = os.getenv("GEMINI_RUBY_API_KEY")
MODEL = "gemini-2.5-pro"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
JS_FILE = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'questions_jlpt_n2.js')

def call_api(prompt, retries=3):
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.2, "responseMimeType": "application/json"}
    }).encode('utf-8')
    for attempt in range(retries):
        try:
            req = urllib.request.Request(API_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=300) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(text)
            return data
        except Exception as e:
            print(f"    ❌ Error: {str(e)[:120]}")
            if attempt < retries - 1:
                time.sleep(5)
    return {}

def main():
    with open('missing_explanations.json', 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    print(f"Starting enrichment for {len(questions)} questions...")
    
    # Process in batches of 5
    batch_size = 5
    explanations = {}
    
    for i in range(0, len(questions), batch_size):
        batch = questions[i:i+batch_size]
        print(f"  Processing batch {i//batch_size + 1}...")
        
        prompt = "あなたはJLPT N2文法の専門家です。以下の並べ替え問題（Syntax）のIDリストに対して、なぜその語順になるのか、文法のポイントを詳しく解説する英語(en)と日本語(ja)の解説をJSONで出力してください。\n"
        prompt += "出力形式: { \"n2_s_5\": { \"en\": \"...\", \"ja\": \"...\" }, ... }\n"
        for q in batch:
            prompt += f"ID: {q['id']}, 問題: {q['display']}, 選択肢: {q['choices']}, 正解: {q['answers']}\n"
            
        res = call_api(prompt)
        if res:
            explanations.update(res)
            print(f"    ✅ Got {len(res)} explanations")
        time.sleep(2)

    if not explanations:
        print("Failed to get any explanations.")
        return

    # Now update the JS file
    with open(JS_FILE, 'r', encoding='utf-8') as f:
        content = f.read()

    for qid, exp in explanations.items():
        en_text = exp.get('en', '').replace("'", "\\'")
        ja_text = exp.get('ja', '').replace("'", "\\'")
        
        # We look for the object with this ID and replace its explanation block.
        # Regex to find the explanation block for this specific ID.
        # pattern: id: 'qid', ... explanation: { ... } }
        pattern = re.compile(rf"(id:\s*['\"]{qid}['\"].*?explanation:\s*\{{)(.*?)(\}}\s*\}})", re.DOTALL)
        
        def repl(match):
            return f"{match.group(1)} en: '{en_text}', ja: '{ja_text}' {match.group(3)}"
            
        content, count = pattern.subn(repl, content)
        if count > 0:
            print(f"    Updated {qid} in JS file.")
        else:
            print(f"    ⚠️ Failed to find/update {qid} in JS file.")
            
    with open(JS_FILE, 'w', encoding='utf-8') as f:
        f.write(content)
        
    print("✨ Enrichment complete!")

if __name__ == "__main__":
    main()
