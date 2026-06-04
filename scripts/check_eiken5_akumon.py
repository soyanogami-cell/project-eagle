import os, json, urllib.request, re

with open('.env', 'r') as f:
    env = f.read()
# Try GEMINI_TTS_API_KEY_NEW or standard API key
keys = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=') or l.startswith('GEMINI_API_KEY=')]
if not keys:
    print("No Gemini API key found in .env!")
    exit(1)
gemini_key = keys[0]

API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent?key={gemini_key}'

def extract_json_array(js_path):
    with open(js_path, 'r', encoding='utf-8') as f:
        content = f.read()
    # Find the array brackets
    start = content.find('[')
    end = content.rfind(']')
    if start != -1 and end != -1:
        return content[start:end+1]
    return "[]"

def check_eiken_questions():
    files = {
        '短文の語句空所補充 (Vocab)': 'frontend/src/data/courses/eiken_5/mock1_vocab.js',
        '会話文の文空所補充 (Conversation)': 'frontend/src/data/courses/eiken_5/mock1_conversation.js',
        '語句整序 (Syntax/Word Order)': 'frontend/src/data/courses/eiken_5/mock1_syntax.js',
        'リスニング (Listening)': 'frontend/src/data/courses/eiken_5/mock1_listening.js'
    }
    
    all_data = {}
    for section, path in files.items():
        if os.path.exists(path):
            all_data[section] = json.loads(extract_json_array(path))
            print(f"Loaded {len(all_data[section])} questions for {section}.")
        else:
            print(f"File not found: {path}")

    prompt = f"""
以下のJSONデータは、実用英語技能検定（英検）5級の模擬試験データ（全32問）です。
「悪問（正解が複数考えられる、英検5級の出題範囲を超えている単語や文法、不自然な英語表現、引っかけが理不尽すぎるなど）」が含まれていないか、プロの英語教師およびテスト作成者の視点で厳格にチェックしてください。

【評価のポイント】
1. Eiken Grade 5 (CEFR A1前半レベル、中学1年生修了程度) の語彙・文法として適切か。
2. 選択肢の中で正解が明確に1つに定まるか。
3. リスニングパートのスクリプトや質問文に違和感はないか。

もし悪問や修正すべき微細な点があれば指摘し、すべて完璧であれば「悪問は一切なし」と結論付けてください。

JSONデータ:
{json.dumps(all_data, ensure_ascii=False, indent=2)}
"""

    payload = {
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {
            'temperature': 0.1
        }
    }
    
    print("\nSending Eiken 5 data to Gemini 3.1 Pro API for 'Akumon' (bad question) analysis...")
    req = urllib.request.Request(API_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as res:
            response = json.loads(res.read())
            text = response['candidates'][0]['content']['parts'][0]['text']
            print(f"\n=== Gemini 3.1 Pro Analysis Result ===\n")
            print(text)
            print("\n======================================")
    except Exception as e:
        print("Error calling API:", e)
        if hasattr(e, 'read'):
            print(e.read().decode())

if __name__ == '__main__':
    check_eiken_questions()
