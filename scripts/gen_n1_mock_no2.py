import os, sys, json, time, urllib.request, urllib.error
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEYS = [
    "AIzaSyBQXlm6Msv-bABjwxOKj4yrjqtmhO9nRTM",
    "AIzaSyCZ7BhiR9wA4XgHZlqcVnpuxa8KGrcnSg4",
    os.getenv("GOOGLE_API_KEY"),
    os.getenv("GEMINI_TTS_API_KEY"),
    os.getenv("GEMINI_TTS_API_KEY_NEW"),
    os.getenv("GEMINI_RUBY_API_KEY"),
    os.getenv("REACT_APP_GEMINI_API_KEY")
]
API_KEYS = [k for k in API_KEYS if k]
if not API_KEYS:
    print("❌ No API Keys found"); sys.exit(1)

current_key_idx = 0
MODEL = "gemini-2.5-pro"
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'courses', 'jlpt_n1')

def call_api(prompt, label, retries=15):
    global current_key_idx
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.6, "responseMimeType": "application/json"}
    }).encode('utf-8')
    for attempt in range(retries):
        api_key = API_KEYS[current_key_idx]
        api_url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={api_key}"
        try:
            print(f"    📡 {label} (attempt {attempt+1}, key {current_key_idx+1}/{len(API_KEYS)})...")
            headers = {
                "Content-Type": "application/json",
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            }
            req = urllib.request.Request(api_url, data=body, headers=headers, method="POST")
            with urllib.request.urlopen(req, timeout=300) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            data = json.loads(text)
            if isinstance(data, list) and len(data) > 0:
                print(f"    ✅ {len(data)} items")
                return data
            print("    ⚠️ Empty response")
        except urllib.error.HTTPError as e:
            err_str = str(e)[:120]
            print(f"    ❌ {err_str}")
            if e.code in (429, 403, 400):
                current_key_idx = (current_key_idx + 1) % len(API_KEYS)
                print(f"    🔄 Switched to API key {current_key_idx+1}")
            time.sleep(5)
        except Exception as e:
            err_str = str(e)[:120]
            print(f"    ❌ {err_str}")
            time.sleep(5)
    return []

# Prompts
def p_vocab(type_id, count, prompt_desc, example):
    return f"""あなたはJLPT N1問題作成の専門家です。{prompt_desc}を{count}問生成してください。
全く新しく、実際の試験（N1）レベルで作成してください。
形式:
[
  {example}
]
IDは必ず「n1_m2_{type_id}_1」から連番で振ってください。必ず{count}問出力してください。
"""

batches = [
    # Vocabulary (25)
    ("kanji_reading", 6, "「漢字読み」", '''{"id":"...","type":"kanji_reading","examSection":"VOCABULARY","isMock":true,"mode":"EN_TO_JP","display":"この制度の___に努める。","pronunciation":"このせいどの___につとめる。","kanji":"普及","hiragana":["ふきゅう"],"options":["ふきゅう","ふぎゅう","ほきゅう","ほぎゅう"],"english":"Strive to popularize this system.","explanation":{"en":"...","ja":"..."}}'''),
    ("context_vocab", 7, "「文脈規定（最適な語彙を選ぶ）」", '''{"id":"...","type":"context_vocab","examSection":"VOCABULARY","isMock":true,"display":"彼の発言は周囲に大きな___を呼んだ。","pronunciation":"かれのはつげんはしゅういにおおきな___をよんだ。","answers":["波紋"],"choices":["波紋","波乱","波浪","波及"],"english":"His remarks caused a great stir around him.","explanation":{"en":"...","ja":"..."}}'''),
    ("paraphrase", 6, "「言い換え類義語」", '''{"id":"...","type":"context_vocab","examSection":"VOCABULARY","isMock":true,"display":"彼は___として意見を変えなかった。","pronunciation":"かれは___としていけんをかえなかった。","answers":["頑な"],"choices":["頑な","断固","確固","強固"],"english":"He stubbornly refused to change his opinion.","explanation":{"en":"...","ja":"..."}}'''),
    ("usage", 6, "「用法（最も適切な使い方）」", '''{"id":"...","type":"context_vocab","examSection":"VOCABULARY","isMock":true,"display":"「妥協」という言葉の使い方が最も正しいものを選びなさい。","pronunciation":"「だきょう」ということばのつかいかたがもっともただしいものをえらびなさい。","answers":["双方が妥協して、ついに合意に達した。"],"choices":["双方が妥協して、ついに合意に達した。","明日は妥協して映画に行こう。","テストの点数が悪くて妥協した。","この料理は妥協して作られている。"],"english":"Choose the correct usage of 'Dakyo' (compromise).","explanation":{"en":"...","ja":"..."}}'''),
    
    # Grammar (20)
    ("grammar_form", 10, "「文の文法1（文法形式の判断）」", '''{"id":"...","type":"grammar_distinction","examSection":"GRAMMAR","isMock":true,"display":"試験が近づく___、焦りを感じる。","pronunciation":"しけんがちかづく___、あせりを感じる。","answers":["につれて"],"choices":["につれて","に際して","とともに","を契機に"],"english":"As the exam approaches, I feel rushed.","explanation":{"en":"...","ja":"..."}}'''),
    ("syntax", 5, "「文の文法2（文の組み立て、星印）」", '''{"id":"...","type":"syntax","examSection":"GRAMMAR","isMock":true,"display":"あんなひどいことを___ ★ ___許せない。","pronunciation":"あんなひどいことを___ ★ ___ゆるせない。","options":["言った","彼","だけは","が"],"answers":["だけは"],"english":"I can never forgive him for saying such a terrible thing.","explanation":{"en":"...","ja":"..."}}'''),
    ("text_grammar", 5, "「文章の文法（接続詞や文末表現）」", '''{"id":"...","type":"grammar_distinction","examSection":"GRAMMAR","isMock":true,"display":"（文脈を想定して）これ___、私の意見です。","pronunciation":"これ___、わたしのいけんです。","answers":["にすぎない"],"choices":["にすぎない","こそが","ばかりに","でさえ"],"english":"This is merely my opinion.","explanation":{"en":"...","ja":"..."}}'''),
    
    # Reading (26)
    ("reading_short", 4, "「内容理解・短文（200字程度）」", '''{"id":"...","type":"reading","examSection":"READING","isMock":true,"timeLimit":90,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("reading_mid", 9, "「内容理解・中文（500字程度）」", '''{"id":"...","type":"reading","examSection":"READING","isMock":true,"timeLimit":120,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("reading_long", 4, "「内容理解・長文（1000字程度）」", '''{"id":"...","type":"reading","examSection":"READING","isMock":true,"timeLimit":180,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("reading_integrated", 3, "「統合理解（2つの文章の比較）」", '''{"id":"...","type":"reading","examSection":"READING","isMock":true,"timeLimit":180,"passage":"Aの文章：... Bの文章：...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("reading_opinion", 4, "「主張理解・長文（1000字程度）」", '''{"id":"...","type":"reading","examSection":"READING","isMock":true,"timeLimit":180,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("reading_info", 2, "「情報検索（チラシや案内文）」", '''{"id":"...","type":"reading","examSection":"READING","isMock":true,"timeLimit":120,"passage":"...","pronunciation":"...","question":"...","q_pronunciation":"...","answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    
    # Listening (37)
    ("listening_task", 6, "「聴解・課題理解（次に何をするか等。N、M、Fの台本）」", '''{"id":"...","type":"listening","examSection":"LISTENING","isMock":true,"script":[{"speaker":"N","text":"男の人と女の人が話しています。"},{"speaker":"M","text":"..."},{"speaker":"F","text":"..."}],"answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("listening_point", 7, "「聴解・ポイント理解（理由など。N、M、Fの台本）」", '''{"id":"...","type":"listening","examSection":"LISTENING","isMock":true,"script":[{"speaker":"N","text":"男の人と女の人が話しています。"},{"speaker":"M","text":"..."},{"speaker":"F","text":"..."}],"answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("listening_summary", 6, "「聴解・概要理解（全体のテーマ。N、M、Fの台本）」", '''{"id":"...","type":"listening","examSection":"LISTENING","isMock":true,"script":[{"speaker":"N","text":"男の人が話しています。"},{"speaker":"M","text":"..."}],"answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("listening_quick", 14, "「聴解・即時応答（短い一言への返答。N、M、Fの台本）」", '''{"id":"...","type":"listening","examSection":"LISTENING","isMock":true,"script":[{"speaker":"N","text":"1番"},{"speaker":"M","text":"..."}],"answers":["正解（最も自然な返答）"],"wrong_answers":["不自然な返答A","不自然な返答B"],"english":"...","explanation":{"en":"...","ja":"..."}}'''),
    ("listening_integrated", 4, "「聴解・統合理解（長い会話。N、M、Fの台本）」", '''{"id":"...","type":"listening","examSection":"LISTENING","isMock":true,"script":[{"speaker":"N","text":"男の人と女の人が話しています。"},{"speaker":"M","text":"..."},{"speaker":"F","text":"..."}],"answers":["正解"],"wrong_answers":["A","B","C"],"english":"...","explanation":{"en":"...","ja":"..."}}''')
]

def main():
    print("🚀 Generating Complete N1 Mock Exam No.2 (108 questions)...")
    all_data = []
    
    for type_id, count, desc, example in batches:
        parts = []
        rem = count
        while rem > 0:
            c = min(rem, 3 if "reading" not in type_id and "listening_integrated" not in type_id else 2) 
            rem -= c
            prompt = p_vocab(f"{type_id}_{len(parts)}", c, desc, example)
            res = call_api(prompt, f"{type_id} chunk ({c} items)")
            parts.extend(res)
            time.sleep(2)
        all_data.extend(parts)

    os.makedirs(DATA_DIR, exist_ok=True)
    out_path = os.path.join(DATA_DIR, 'mock_test_no2.js')
    
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(f"// Auto-generated — N1 Mock Exam No.2\n")
        f.write(f"export const n1_mock_no2_pool = ")
        f.write(json.dumps(all_data, ensure_ascii=False, indent=4))
        f.write(";\n")
        
    print(f"🎉 Generated {len(all_data)} questions and saved to {out_path}!")

if __name__ == "__main__":
    main()
