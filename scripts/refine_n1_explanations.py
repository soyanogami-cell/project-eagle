import os
import json
import urllib.request
import time
import re
from dotenv import load_dotenv
import concurrent.futures

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEY = os.getenv("GEMINI_RUBY_API_KEY")
MODEL = "gemini-2.5-pro"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def refine_explanation(item):
    prompt = f"""あなたはJLPT N1の専門講師です。以下の問題の既存の解説を「完全に網羅的」に書き直してください。
既存の解説は正解の理由は説明できていますが、**不正解の選択肢すべて（3つ）について、なぜこの文脈では使えないのかの理由が欠けている**可能性があります。

[問題データ]
文脈: {item.get('display', '')}
正解: {item.get('answers', [])}
全選択肢: {item.get('choices', [])}
現在の解説(JA): {item.get('explanation', {}).get('ja', '')}
現在の解説(EN): {item.get('explanation', {}).get('en', '')}

[要件]
1. 「正解」の意味と文法構造を詳しく説明すること。
2. 「不正解の選択肢３つ」すべてについて、具体的に言及し、なぜこの文脈に合わないのか（意味の違い、接続の違いなど）を説明すること。
3. 日本語と英語の両方で出力すること。

出力フォーマット（JSONのみ）:
{{
    "en": "Detailed English explanation covering the correct answer and WHY ALL THREE wrong choices are incorrect.",
    "ja": "正解の理由と、3つの不正解の選択肢すべてがなぜダメなのかを網羅した詳細な日本語の解説。"
}}"""

    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.2, "responseMimeType": "application/json"}
    }).encode('utf-8')

    for _ in range(3):
        try:
            req = urllib.request.Request(API_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=60) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            return item, json.loads(text)
        except Exception as e:
            time.sleep(5)
    return item, item.get('explanation')

def process_file(filename, var_name):
    filepath = os.path.join(DATA_DIR, filename)
    if not os.path.exists(filepath):
        print(f"File {filename} not found.")
        return

    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    match = re.search(r'export const \w+\s*=\s*(\[.*\]);?', content, re.DOTALL)
    if not match:
        print(f"Could not parse {filename}")
        return

    data = json.loads(match.group(1))
    
    print(f"🔄 Refining {len(data)} items in {filename} concurrently...")
    
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
        futures = {executor.submit(refine_explanation, item): i for i, item in enumerate(data)}
        for future in concurrent.futures.as_completed(futures):
            idx = futures[future]
            try:
                item, new_exp = future.result()
                if new_exp and 'ja' in new_exp and 'en' in new_exp:
                    data[idx]['explanation'] = new_exp
                print(f"  ✅ Finished item {idx+1}/{len(data)}")
            except Exception as exc:
                print(f"  ❌ Item {idx+1} generated an exception: {exc}")

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(f"// Auto-generated & Refined — {var_name}\n// {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        f.write(f"export const {var_name} = ")
        f.write(json.dumps(data, ensure_ascii=False, indent=4))
        f.write(";\n")
    print(f"✅ Saved refined {filename}")

if __name__ == "__main__":
    print("=" * 50)
    print("✨ N1 Explanation Refiner (Concurrent)")
    print("=" * 50)
    process_file("questions_n1_grammar_dist_v2.js", "n1_grammar_dist_v2")
    process_file("questions_n1_particles_v2.js", "n1_particles_v2")
    print("Done!")
