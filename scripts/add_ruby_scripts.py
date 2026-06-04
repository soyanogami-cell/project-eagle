"""
Add ruby annotations to N3 listening script text using Gemini API.
Usage: python3 scripts/add_ruby_scripts.py <file> <export_name>
Example: python3 scripts/add_ruby_scripts.py listening_expression_custom.js listeningExpressionData
"""
import os, sys, json, re, urllib.request, time

# --- Config ---
with open('.env', 'r') as f:
    env = f.read()
API_KEY = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_RUBY_API_KEY=')][0]
GEMINI_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent?key={API_KEY}'

PROMPT_TEMPLATE = """以下の日本語テキストリスト（JSON配列）の各テキストに、漢字のルビを付けてください。

ルール:
1. フォーマット: [漢字](ひらがな)
2. 送り仮名は含めない: ○ [食](た)べる  ✗ [食べ](たべ)る
3. ○ [行](い)って ✗ [行って](いって)
4. ○ [出来上](できあ)がる ✗ [出来上がる](できあがる)
5. ひらがな・カタカナ・数字・記号はそのまま残す
6. 人名にもルビを付ける（例: [田中](たなか)、[佐藤](さとう)）
7. 既に [漢字](ひらがな) 形式のルビがあるテキストはそのまま返す
8. 「人」は文脈で ひと/にん/じん を使い分ける（「男の人」→[男](おとこ)の[人](ひと)）
9. 元のテキストの意味や文字を変えないこと
10. 「コピー機」のようなカタカナ＋漢字の複合語は漢字部分だけルビ: コピー[機](き)

入力JSON:
{input_json}

出力は同じ順序のJSON配列（文字列の配列）で返してください。JSON以外のテキストは含めないでください。"""

def call_gemini(texts, max_retries=5):
    prompt = PROMPT_TEMPLATE.format(input_json=json.dumps(texts, ensure_ascii=False, indent=2))
    payload = {
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {'temperature': 0.1, 'maxOutputTokens': 16384}
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(GEMINI_URL, data=json.dumps(payload).encode('utf-8'),
                                        headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=180) as res:
                data = json.loads(res.read())
                text = data['candidates'][0]['content']['parts'][0]['text']
                # Extract JSON from response (may be wrapped in ```json ... ```)
                text = re.sub(r'^```json\s*', '', text.strip())
                text = re.sub(r'\s*```$', '', text.strip())
                return json.loads(text)
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                wait = min((attempt + 1) * 10, 60)
                print(f"    [{e.code}] {'Rate limited' if e.code == 429 else 'Service unavailable'}, waiting {wait}s... (attempt {attempt+1}/{max_retries})")
                time.sleep(wait)
            else:
                print(f"    [HTTP {e.code}] Error: {e.read().decode()[:200]}")
                raise
        except json.JSONDecodeError as e:
            print(f"    [JSON Error] Could not parse response, retrying... ({e})")
            print(f"    Raw text: {text[:200]}")
            if attempt < max_retries - 1:
                time.sleep(5)
            else:
                return None
        except Exception as e:
            wait = min((attempt + 1) * 10, 60)
            print(f"    [Error] {type(e).__name__}: {e}, retrying in {wait}s... (attempt {attempt+1}/{max_retries})")
            time.sleep(wait)
    return None

def post_process(original, ruby_text):
    """Post-process ruby text to fix common issues"""
    # Verify strip_ruby recovers original
    stripped = re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', ruby_text)
    if stripped != original:
        print(f"    [WARN] strip_ruby mismatch!")
        print(f"      Original: {original[:60]}")
        print(f"      Stripped: {stripped[:60]}")
        return None  # Skip this one
    return ruby_text

def process_file(js_path, export_name):
    """Process a JS data file and add ruby to script text fields"""
    with open(js_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Use Node.js to extract data as JSON
    node_cmd = f'''node -e "
const data = require('{os.path.abspath(js_path)}').{export_name};
const out = data.map(q => ({{
  id: q.id,
  scripts: (q.script || []).map(l => ({{speaker: l.speaker, text: l.text}}))
}}));
console.log(JSON.stringify(out));
"'''
    import subprocess
    result = subprocess.run(node_cmd, shell=True, capture_output=True, text=True, cwd=os.path.dirname(js_path) or '.')
    if result.returncode != 0:
        print(f"Error extracting data: {result.stderr}")
        return
    
    questions = json.loads(result.stdout)
    
    # Collect all unique texts that need ruby
    all_texts = []
    text_to_questions = {}  # map text -> list of (q_idx, line_idx)
    
    for qi, q in enumerate(questions):
        for li, line in enumerate(q['scripts']):
            t = line['text']
            if '[' not in t:  # Skip if already has ruby
                if t not in text_to_questions:
                    text_to_questions[t] = []
                    all_texts.append(t)
                text_to_questions[t].append((qi, li))
    
    print(f"Total unique texts to process: {len(all_texts)}")
    
    # Process in batches of 10
    BATCH_SIZE = 5
    ruby_map = {}  # original -> ruby
    
    for i in range(0, len(all_texts), BATCH_SIZE):
        batch = all_texts[i:i+BATCH_SIZE]
        print(f"\nBatch {i//BATCH_SIZE + 1}/{(len(all_texts)-1)//BATCH_SIZE + 1} ({len(batch)} texts)...")
        
        ruby_batch = call_gemini(batch)
        if ruby_batch is None or len(ruby_batch) != len(batch):
            print(f"  [ERROR] Batch returned {len(ruby_batch) if ruby_batch else 'None'} results, expected {len(batch)}")
            continue
        
        for orig, ruby in zip(batch, ruby_batch):
            processed = post_process(orig, ruby)
            if processed:
                ruby_map[orig] = processed
                print(f"  ✅ {orig[:40]}...")
            else:
                print(f"  ❌ SKIPPED: {orig[:40]}...")
        
        time.sleep(2)  # Rate limit courtesy
    
    # Apply replacements to the JS file
    updated_content = content
    applied = 0
    skipped = 0
    
    for orig, ruby in ruby_map.items():
        # Only replace within "text": "..." fields
        old_pattern = f'"text": "{orig}"'
        new_pattern = f'"text": "{ruby}"'
        if old_pattern in updated_content:
            updated_content = updated_content.replace(old_pattern, new_pattern)
            applied += 1
        else:
            # Try single quotes or other patterns
            old_pattern2 = f"text: \"{orig}\""
            new_pattern2 = f"text: \"{ruby}\""
            if old_pattern2 in updated_content:
                updated_content = updated_content.replace(old_pattern2, new_pattern2)
                applied += 1
            else:
                skipped += 1
                print(f"  [WARN] Could not find in file: {orig[:40]}...")
    
    # Write back
    with open(js_path, 'w', encoding='utf-8') as f:
        f.write(updated_content)
    
    print(f"\n{'='*60}")
    print(f"Applied: {applied}, Skipped: {skipped}, Total unique: {len(all_texts)}")
    print(f"File updated: {js_path}")

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: python3 add_ruby_scripts.py <js_file> <export_name>")
        sys.exit(1)
    
    js_file = sys.argv[1]
    export_name = sys.argv[2]
    process_file(js_file, export_name)
