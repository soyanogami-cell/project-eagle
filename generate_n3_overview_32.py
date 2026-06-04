import os
import json
import time
import urllib.request

# Load API key
env_file = "frontend/.env"
api_key = None
with open(env_file, 'r') as f:
    for line in f:
        if line.startswith("REACT_APP_GEMINI_API_KEY="):
            api_key = line.strip().split("=")[1].strip('"\'')
            break

if not api_key:
    raise ValueError("API Key not found.")

P1 = "ラジオやネット配信のパーソナリティ（テーマ：現代のトレンドや悩み）"
P2 = "会社や学校での全体アナウンス（テーマ：ルールの変更とお願い）"
P3 = "友人同士の相談・グチ（テーマ：日常のトラブル）"
P4 = "施設の館内放送（テーマ：新しいサービスの案内）"
P5 = "インタビュー・スピーチ（テーマ：成功の秘訣と価値観）"
P6 = "留守番電話のメッセージ（テーマ：要件の伝達）"
P7 = "家への訪問（テーマ：挨拶や持参物に関する対応）"
P8 = "男女の学生の会話（テーマ：キャンパスライフや進路）"

pillars = [P1, P2, P3, P4, P5, P6, P7, P8]
file_path = "frontend/src/data/courses/jlpt_n3/listening_overview_custom.js"

# Initialize file if empty
with open(file_path, "w", encoding="utf-8") as f:
    f.write("export const listeningOverviewData = [\n];")

def call_gemini(prompt):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    data = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.7}
    }
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})
    
    with urllib.request.urlopen(req) as response:
        res_data = json.loads(response.read().decode('utf-8'))
        return res_data['candidates'][0]['content']['parts'][0]['text']

for index in range(1, 33):
    pillar = pillars[(index - 1) % 8]
    prompt = f"""
You are an expert JLPT N3 teacher. Create a listening comprehension question for N3 Part 3 "概要理解" (Overview Comprehension).
Generate exactly 1 valid JSON object. DO NOT output code blocks or markdown wrappers. JUST the raw JSON.

Core Theme: {pillar} (Ensure the context is VERY specific to this theme).
Question ID: n3_listen_overview_custom_{index:03d}

STRICT JSON SCHEMA TO OUTPUT:
{{
    "id": "n3_listen_overview_custom_{index:03d}",
    "type": "listening",
    "hideTopPlayer": true,
    "category": "jlpt_n3",
    "subCategory": "overview",
    "audioUrl": "/assets/audio/n3_custom/n3_listen_overview_custom_{index:03d}.mp3",
    "question": "男の人は何について話していますか。/ 一番言いたいことは何ですか。/ etc (MUST BE A BROAD OVERVIEW QUESTION)",
    "script": [
        {{ "speaker": "ナレーター", "text": "ラジオで女の人が話しています。" }},
        {{ "speaker": "女の人", "text": "body text (must be quite long and detailed, N3 grammar)..." }},
        {{ "speaker": "ナレーター", "text": "女の人は何について話していますか。" }},
        {{ "speaker": "ナレーター", "text": "一番。..." }},
        {{ "speaker": "ナレーター", "text": "二番。..." }},
        {{ "speaker": "ナレーター", "text": "三番。..." }},
        {{ "speaker": "ナレーター", "text": "四番。..." }}
    ],
    "options": [
        "option 1 exactly as spoken but without the '一番' part", 
        "option 2 exactly as spoken", 
        "option 3 exactly as spoken", 
        "option 4 exactly as spoken"
    ],
    "ruby_options": [
        "markdown ruby string 1", "markdown ruby string 2", "markdown ruby string 3", "markdown ruby string 4"
    ],
    "correctAnswer": "exactly matches the correct option text",
    "hint_keyword": "exact substring from the script body text",
    "explanation": "[Part 3: Overview Comprehension]\\n💡 Situation: ... \\nExplanation text in Japanese explaining why it's the correct theme."
}}

RULES:
1. `script`: MUST start with narrator giving the situation. NO QUESTION IS ASKED UNTIL THE VERY END.
2. At the end of the script: Narrator repeats the question, then reads 1番, 2番, 3番, 4番.
3. `options`: Just the text of the 4 options. (Without '1番', just the text).
4. `ruby_options`: EVERY SINGLE kanji in the options MUST have ruby syntax `[漢字](ルビ)`. No naked kanji!
5. N3 Grammar & Vocab ONLY. Make the speaker talk AT LENGTH so it feels like a real test.
6. The correctAnswer MUST EXACTLY matching one of the items in `options`.
7. DO NOT USE MARKDOWN ```json ... ``` formatting. ONLY RAW JSON string.
"""
    
    print(f"Generating for {index:03d} ({pillar})...")
    
    max_retries = 3
    for attempt in range(max_retries):
        try:
            raw_text = call_gemini(prompt).strip()
            if raw_text.startswith("```json"):
                raw_text = raw_text[7:-3].strip()
            elif raw_text.startswith("```"):
                raw_text = raw_text[3:-3].strip()
                
            data = json.loads(raw_text)
            
            # Save to file right away
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            
            # Remove closing bracket
            content = content.replace("\n];", "")
            if index > 1:
                content += ",\n"
            else:
                content += "\n"
                
            content += json.dumps(data, ensure_ascii=False, indent=4) + "\n];"
            
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(content)
                
            print(f"Success for index {index:03d}")
            break
        except Exception as e:
            print(f"Error on attempt {attempt+1}: {str(e)}")
            time.sleep(2)

    time.sleep(1) # prevent API rate limit

print("Generation complete!")
