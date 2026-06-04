import os, json, urllib.request

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]

API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent?key={gemini_key}'

def check_questions(js_path, level):
    with open(js_path, 'r', encoding='utf-8') as f:
        content = f.read()
    json_str = content[content.find('['):content.rfind(']')+1]
    
    prompt = f"""
以下のJSONデータは、JLPT {level}の模擬試験（リスニング）の問題データです。
「悪問（答えが複数解釈できる、N{level}のレベルを超えている、不自然な日本語、トラップが理不尽など）」が含まれていないか、プロの日本語教師およびテスト作成者の視点で厳格にチェックしてください。
もし悪問や修正すべき微細な点があれば指摘し、すべて完璧であれば「悪問は一切なし」と結論付けてください。

JSONデータ:
{json_str}
"""
    payload = {
        'contents': [{'parts': [{'text': prompt}]}]
    }
    
    print(f"Sending {level} data to Gemini 3.1 Pro API for analysis...")
    req = urllib.request.Request(API_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as res:
            response = json.loads(res.read())
            text = response['candidates'][0]['content']['parts'][0]['text']
            print(f"\n=== {level} Analysis Result ===")
            print(text)
            print("===========================\n")
    except Exception as e:
        print(f"Error calling API for {level}:", e)

if __name__ == '__main__':
    check_questions('./frontend/src/data/courses/jlpt_n5/mock1_listening.js', 'N5')
    check_questions('./frontend/src/data/courses/jlpt_n4/mock1_listening.js', 'N4')
