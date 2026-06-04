import json
import time

P1 = "ラジオやネット配信のパーソナリティ（テーマ：現代のトレンドや悩み）"
P2 = "会社や学校での全体アナウンス（テーマ：ルールの変更とお願い）"
P3 = "友人同士の相談・グチ（テーマ：日常のトラブル）"
P4 = "施設の館内放送（テーマ：新しいサービスの案内）"
P5 = "インタビュー・スピーチ（テーマ：成功の秘訣と価値観）"
P6 = "留守番電話のメッセージ（テーマ：要件の伝達）"
P7 = "家への訪問（テーマ：挨拶や持参物に関する対応）"
P8 = "男女の学生の会話（テーマ：キャンパスライフや進路）"

pillars = [P1, P2, P3, P4, P5, P6, P7, P8]

prompts = []
for index in range(1, 33):
    pillar = pillars[(index - 1) % 8]
    prompt = f"""
You are an expert JLPT N3 teacher. Create a listening comprehension question for N3 Part 3 "概要理解" (Overview Comprehension).
Format your output as a SINGLE valid JSON object. Do not output anything else.

Core Theme: {pillar}
Question ID: n3_listen_overview_custom_{index:03d}

STRICT JSON SCHEMA:
{{
    "id": "n3_listen_overview_custom_XXX",
    "type": "listening",
    "hideTopPlayer": true,
    "category": "jlpt_n3",
    "subCategory": "overview",
    "audioUrl": "/assets/audio/n3_custom/n3_listen_overview_custom_XXX.mp3",
    "question": "What is asked at the end (e.g. 男の人は何について話していますか。)",
    "script": [
        {{ "speaker": "ナレーター", "text": "ラジオで女の人が話しています。" }},
        {{ "speaker": "女の人", "text": "body text..." }},
        {{ "speaker": "ナレーター", "text": "女の人は何について話していますか。" }},
        {{ "speaker": "ナレーター", "text": "一番。..." }},
        {{ "speaker": "ナレーター", "text": "二番。..." }},
        {{ "speaker": "ナレーター", "text": "三番。..." }},
        {{ "speaker": "ナレーター", "text": "四番。..." }}
    ],
    "options": [
        "option 1 without number", "option 2", "option 3", "option 4"
    ],
    "ruby_options": [
        "markdown ruby string 1", "...", "...", "..."
    ],
    "correctAnswer": "exactly matches one option string",
    "hint_keyword": "exact substring from the script body text",
    "explanation": "[Part 3: Overview Comprehension]\\n💡 Situation: ... \\nExplanation text in English."
}}

RULES:
1. `script`: MUST start with narrator giving the situation. Then one or multiple speakers talking. At the end, narrator repeats the question, then narrator reads 1番, 2番, 3番, 4番.
2. `ruby_options`: EVERY SINGLE kanji MUST have ruby syntax `[漢字](ルビ)`. No naked kanji!
3. N3 Grammar & Vocab ONLY. The script should be lengthy enough to require listening for the "overview/main point" rather than a specific detail.
"""
    prompts.append(prompt)

print(f"Generated {len(prompts)} prompts. Ready to call Gemini API if provided.")
