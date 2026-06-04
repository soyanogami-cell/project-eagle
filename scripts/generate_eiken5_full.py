import os, json, urllib.request, re

with open('.env', 'r') as f:
    env = f.read()
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY_NEW=')][0]

API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent?key={gemini_key}'

import time

def call_gemini(prompt, retries=3):
    payload = {
        'contents': [{'parts': [{'text': prompt}]}]
    }
    req = urllib.request.Request(API_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    
    for attempt in range(retries):
        try:
            with urllib.request.urlopen(req, timeout=180) as res:
                response = json.loads(res.read())
                text = response['candidates'][0]['content']['parts'][0]['text']
                if "```" in text:
                    text = re.search(r'```(?:json)?(.*?)```', text, re.DOTALL).group(1)
                return json.loads(text.strip())
        except Exception as e:
            print(f"Error calling Gemini (Attempt {attempt+1}/{retries}):", e)
            time.sleep(2)
    return None

def generate_conversation():
    print("Generating Eiken 5 Conversation...")
    prompt = """あなたはプロの英語教師であり、英検教材作成者です。
英検5級の模擬試験（大問2：会話文の文空所補充）のJSONデータを作成してください。
要件: 5問。日常会話（挨拶、買い物、電話、食事など）。
出力フォーマット:
[
  {
    "id": "eiken5_mock1_c_01",
    "type": "word",
    "question": "A: (　　　), Tom.\\nB: Good morning, Mr. Smith.",
    "options": ["Good morning", "Good night", "Thank you", "I'm sorry"],
    "correct": "Good morning",
    "explanation": "Bが「おはようございます」と返しているので、Aも「おはようございます」と挨拶しています。"
  }
]
"""
    data = call_gemini(prompt)
    if data:
        with open('./frontend/src/data/courses/eiken_5/mock1_conversation.js', 'w', encoding='utf-8') as f:
            f.write("export const eiken5_mock1_conversation = " + json.dumps(data, indent=4, ensure_ascii=False) + ";\n")

def generate_syntax():
    print("Generating Eiken 5 Syntax...")
    prompt = """あなたは英検教材作成者です。
英検5級の模擬試験（大問3：日本文付き短文の語句整序）のJSONデータを作成してください。
要件: 5問。与えられた日本文に合うように、4つの語句を並べ替えて、2番目（★）に入るものを選ぶ形式。
出力フォーマット:
[
  {
    "id": "eiken5_mock1_s_01",
    "type": "syntax",
    "english": "I like music.",
    "display": "わたしは音楽が好きです。\\nI ＿＿ ＿＿ ★ ＿＿ .",
    "choices": ["like", "music", "very", "much"], // <- 必ず4つの選択肢を含めること
    "answers": ["music"], // <- ★（2番目）に入る正解の選択肢の文字列
    "hiragana": "I like music.",
    "explanation": {
      "en": "The correct order is 'I like music very much'. The 3rd word (★) is 'music'.",
      "ja": "正しい語順は I like music very much. となります。2番目の空白（★）には music が入ります。"
    }
  }
]
※ 実際の英検5級のように基本的なSVOや助動詞(can)、疑問文などを使用してください。choicesは4つの英単語・フレーズの配列です。
"""
    data = call_gemini(prompt)
    if data:
        with open('./frontend/src/data/courses/eiken_5/mock1_syntax.js', 'w', encoding='utf-8') as f:
            f.write("export const eiken5_mock1_syntax = " + json.dumps(data, indent=4, ensure_ascii=False) + ";\n")

def generate_listening1():
    print("Generating Eiken 5 Listening Part 1...")
    prompt = """英検5級の模擬試験（リスニング第1部：応答文選択）のJSONデータを10問作成してください。
要件: 相手の短い発話（イラスト付きを想定）に対して、最も適切な返答を3つの選択肢から選ぶ。
出力フォーマット:
[
  {
    "id": "eiken5_mock1_l1_01",
    "type": "listening",
    "question": "音声: Thank you very much.",
    "options": ["1. You're welcome.", "2. I'm sorry.", "3. Good morning."],
    "correct": "1. You're welcome.",
    "explanation": "「ありがとうございます」とお礼を言われているので、「どういたしまして(You're welcome.)」と返すのが適切です。"
  }
]
"""
    data = call_gemini(prompt)
    if data:
        with open('./frontend/src/data/courses/eiken_5/mock1_listening1.js', 'w', encoding='utf-8') as f:
            f.write("export const eiken5_mock1_listening1 = " + json.dumps(data, indent=4, ensure_ascii=False) + ";\n")

def generate_listening2():
    print("Generating Eiken 5 Listening Part 2...")
    prompt = """英検5級の模擬試験（リスニング第2部：会話の内容一致）のJSONデータを5問作成してください。
要件: 2人の会話（A→B→A→B程度）を聞き、その内容に関する質問に4つの選択肢から答える。
出力フォーマット:
[
  {
    "id": "eiken5_mock1_l2_01",
    "type": "listening",
    "question": "会話: \\nA: Do you like tennis, Bob?\\nB: No, I don't.\\nA: What sports do you like?\\nB: I like soccer.\\n質問: What sport does Bob like?",
    "options": ["Tennis.", "Soccer.", "Baseball.", "Swimming."],
    "correct": "Soccer.",
    "explanation": "Bobは「サッカーが好きだ」と答えています。"
  }
]
"""
    data = call_gemini(prompt)
    if data:
        with open('./frontend/src/data/courses/eiken_5/mock1_listening2.js', 'w', encoding='utf-8') as f:
            f.write("export const eiken5_mock1_listening2 = " + json.dumps(data, indent=4, ensure_ascii=False) + ";\n")

def generate_listening3():
    print("Generating Eiken 5 Listening Part 3...")
    prompt = """英検5級の模擬試験（リスニング第3部：文の内容一致）のJSONデータを10問作成してください。
要件: 短いパッセージ（自己紹介、お店のアナウンスなど）を聞き、それに関する質問に4つの選択肢から答える。
出力フォーマット:
[
  {
    "id": "eiken5_mock1_l3_01",
    "type": "listening",
    "question": "パッセージ: Hello. I am Ken. I am twelve years old. I like dogs. I have two dogs.\\n質問: How many dogs does Ken have?",
    "options": ["One.", "Two.", "Three.", "Four."],
    "correct": "Two.",
    "explanation": "Kenは「I have two dogs.（2匹の犬を飼っています）」と言っています。"
  }
]
"""
    data = call_gemini(prompt)
    if data:
        with open('./frontend/src/data/courses/eiken_5/mock1_listening3.js', 'w', encoding='utf-8') as f:
            f.write("export const eiken5_mock1_listening3 = " + json.dumps(data, indent=4, ensure_ascii=False) + ";\n")

if __name__ == '__main__':
    generate_conversation()
    generate_syntax()
    generate_listening1()
    generate_listening2()
    generate_listening3()
    print("Done generating all Eiken 5 mock data.")
