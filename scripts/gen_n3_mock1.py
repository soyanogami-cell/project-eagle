import json
import random

vocab_questions = []
# Kanji Reading (8 questions)
for i in range(1, 9):
    vocab_questions.append({
        "id": f"n3_mock1_v_{i}", "type": "kanji_reading", "examSection": "VOCAB",
        "kanji": [f"漢字{i}"], "hiragana": [f"かんじ{i}"], "options": [f"かんじ{i}", f"がんじ{i}", f"かんし{i}", f"がんし{i}"],
        "english": [f"Kanji {i} meaning"]
    })

# Kanji Writing (6 questions)
for i in range(9, 15):
    vocab_questions.append({
        "id": f"n3_mock1_v_{i}", "type": "kanji", "examSection": "VOCAB",
        "kanji": [f"単語{i}"], "hiragana": [f"たんご{i}"], "options": [f"単語{i}", f"単語{i}A", f"単語{i}B", f"単語{i}C"],
        "english": [f"Word {i} meaning"]
    })

# Word Meaning (11 questions)
for i in range(15, 26):
    vocab_questions.append({
        "id": f"n3_mock1_v_{i}", "type": "word", "examSection": "VOCAB",
        "kanji": [f"語彙{i}"], "hiragana": [f"ごい{i}"], "options": [f"語彙{i}", f"ダミーA{i}", f"ダミーB{i}", f"ダミーC{i}"],
        "english": [f"Vocab {i} meaning"]
    })

# Contextual Nouns/Usage (10 questions)
for i in range(26, 36):
    vocab_questions.append({
        "id": f"n3_mock1_v_{i}", "type": "grammar_adaptive", "examSection": "VOCAB",
        "japanese": f"これはテストの（　　　）です。",
        "english": f"This is the blank of the test.",
        "options": ["正解", "間違い", "答え", "質問"],
        "correct": "正解",
        "distractors": { "間違い": { "nuanceExplanation": "Wrong" }, "答え": { "nuanceExplanation": "Wrong" }, "質問": { "nuanceExplanation": "Wrong" } }
    })

grammar_questions = []
# Grammar Form (13 questions)
for i in range(1, 14):
    grammar_questions.append({
        "id": f"n3_mock1_g_{i}", "type": "grammar", "examSection": "GRAMMAR",
        "display": f"私は昨日、学校へ（　　　）。",
        "answers": ["行きました"], "choices": ["行きました", "行きます", "行く", "行って"],
        "english": ["I went to school yesterday."],
        "explanation": "Past tense."
    })

# Syntax / Ordering (5 questions)
for i in range(14, 19):
    grammar_questions.append({
        "id": f"n3_mock1_g_{i}", "type": "syntax", "examSection": "GRAMMAR",
        "display": "（　　） （　★　） （　　） （　　）。",
        "answers": ["2"], "choices": ["は", "私", "学生", "です"],
        "english": ["I am a student."],
        "explanation": "私は学生です。"
    })

# Text Grammar (5 questions)
for i in range(19, 24):
    grammar_questions.append({
        "id": f"n3_mock1_g_{i}", "type": "grammar", "examSection": "GRAMMAR",
        "display": f"文章の中の文法問題 {i} （　　　）",
        "answers": ["だから"], "choices": ["だから", "しかし", "つまり", "また"],
        "english": ["Therefore"],
        "explanation": "Conjunction."
    })

reading_questions = []
# Short Reading (4 questions)
for i in range(1, 5):
    reading_questions.append({
        "id": f"n3_mock1_r_{i}", "type": "reading", "examSection": "READING",
        "passage": f"これは短い読解問題のパッセージ {i} です。注意して読んでください。",
        "question": "筆者が言いたいことは何ですか。",
        "answers": ["注意して読むこと"], "choices": ["注意して読むこと", "早く読むこと", "読まないこと", "書くこと"],
        "english": "What does the author want to say?",
        "explanation": "It says to read carefully."
    })

# Mid Reading (6 questions)
for i in range(5, 11):
    reading_questions.append({
        "id": f"n3_mock1_r_{i}", "type": "reading", "examSection": "READING",
        "passage": f"これは中くらいの長さの読解パッセージ {i} です。中くらいの長さの読解パッセージ {i} です。中くらいの長さの読解パッセージ {i} です。",
        "question": "正しいものはどれですか。",
        "answers": ["中くらいである"], "choices": ["中くらいである", "短い", "長い", "わからない"],
        "english": "Which is correct?",
        "explanation": "It says mid length."
    })

# Long Reading (4 questions)
for i in range(11, 15):
    reading_questions.append({
        "id": f"n3_mock1_r_{i}", "type": "reading", "examSection": "READING",
        "passage": f"これは長い読解パッセージ {i} です。長い読解パッセージ {i} です。長い読解パッセージ {i} です。長い読解パッセージ {i} です。長い読解パッセージ {i} です。",
        "question": "全体のテーマは何ですか。",
        "answers": ["長さについて"], "choices": ["長さについて", "短さについて", "色について", "音について"],
        "english": "What is the overall theme?",
        "explanation": "It talks about length."
    })

# Info Retrieval (2 questions)
for i in range(15, 17):
    reading_questions.append({
        "id": f"n3_mock1_r_{i}", "type": "reading", "examSection": "READING",
        "passage": f"お知らせ {i}：参加費は500円です。時間は午後3時からです。",
        "question": "参加費はいくらですか。",
        "answers": ["500円"], "choices": ["500円", "1000円", "無料", "300円"],
        "english": "How much is the fee?",
        "explanation": "It says 500 yen."
    })

listening_questions = []
# Task Comprehension (6 questions)
for i in range(1, 7):
    listening_questions.append({
        "id": f"n3_mock1_l_{i}", "type": "listening", "examSection": "LISTENING",
        "audioUrl": "https://example.com/audio.mp3",
        "answers": ["1"], "choices": ["1", "2", "3", "4"],
        "english": "Listening Question",
        "explanation": "Audio says 1.",
        "script": [{"speaker": "男", "text": "1ですね。"}, {"speaker": "女", "text": "はい、1です。"}]
    })

# Point Comprehension (6 questions)
for i in range(7, 13):
    listening_questions.append({
        "id": f"n3_mock1_l_{i}", "type": "listening", "examSection": "LISTENING",
        "audioUrl": "https://example.com/audio.mp3",
        "answers": ["2"], "choices": ["1", "2", "3", "4"],
        "english": "Listening Question",
        "explanation": "Audio says 2.",
        "script": [{"speaker": "男", "text": "2ですね。"}, {"speaker": "女", "text": "はい、2です。"}]
    })

# Overview Comprehension (3 questions)
for i in range(13, 16):
    listening_questions.append({
        "id": f"n3_mock1_l_{i}", "type": "listening", "examSection": "LISTENING",
        "audioUrl": "https://example.com/audio.mp3",
        "answers": ["3"], "choices": ["1", "2", "3", "4"],
        "english": "Listening Question",
        "explanation": "Audio says 3.",
        "script": [{"speaker": "男", "text": "3ですね。"}, {"speaker": "女", "text": "はい、3です。"}]
    })

# Verbal Expression (4 questions)
for i in range(16, 20):
    listening_questions.append({
        "id": f"n3_mock1_l_{i}", "type": "listening", "examSection": "LISTENING",
        "audioUrl": "https://example.com/audio.mp3",
        "answers": ["1"], "choices": ["1", "2", "3"],
        "english": "Expression Question",
        "explanation": "Expression 1 is correct."
    })

# Quick Response (9 questions)
for i in range(20, 29):
    listening_questions.append({
        "id": f"n3_mock1_l_{i}", "type": "listening", "examSection": "LISTENING",
        "audioUrl": "https://example.com/audio.mp3",
        "answers": ["2"], "choices": ["1", "2", "3"],
        "english": "Quick Response",
        "explanation": "Response 2 is natural."
    })

all_questions = vocab_questions + grammar_questions + reading_questions + listening_questions

with open('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n3/mock_test_no1.js', 'w', encoding='utf-8') as f:
    f.write("export const n3_mock_no1_pool = [\n")
    for q in all_questions:
        f.write("    " + json.dumps(q, ensure_ascii=False) + ",\n")
    f.write("];\n")

print(f"Generated {len(all_questions)} questions.")
