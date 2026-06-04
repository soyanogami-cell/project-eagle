import os
import json
import random
import urllib.request
import time
import re
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
API_KEY = os.getenv("GEMINI_RUBY_API_KEY")
MODEL = "gemini-2.5-pro"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def evaluate_explanation(item):
    prompt = f"""You are an expert JLPT N1 instructor evaluating AI-generated explanations.
Evaluate the following question and explanation.
Rate the explanation out of 10 based on:
1. Accuracy: Does it correctly explain the correct answer?
2. Comprehensiveness: Does it explain why the wrong choices are wrong? (Crucial for N1 vocabulary/grammar).
3. Clarity: Is the Japanese and English natural and easy to understand?

[Data]
Type: {item.get('type')}
Context/Question: {item.get('display') or item.get('passage', '') + " " + item.get('question', '')}
Correct Answer: {item.get('answers', [])}
Choices: {item.get('choices') or item.get('wrong_answers', []) + item.get('answers', [])}
Explanation (EN): {item.get('explanation', {}).get('en', 'Missing')}
Explanation (JA): {item.get('explanation', {}).get('ja', 'Missing')}

Output strictly in JSON format:
{{
    "score": <int 0-10>,
    "feedback": "<brief feedback in Japanese explaining why points were deducted, or '完璧です' if 10>"
}}"""

    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.1, "responseMimeType": "application/json"}
    }).encode('utf-8')

    for _ in range(3):
        try:
            req = urllib.request.Request(API_URL, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=60) as resp:
                result = json.loads(resp.read().decode('utf-8'))
            text = result["candidates"][0]["content"]["parts"][0]["text"]
            return json.loads(text)
        except Exception as e:
            time.sleep(2)
    return {"score": 0, "feedback": "API Error"}

def load_all_questions():
    files = [
        "questions_n1_yojijukugo.js", "questions_n1_context_nouns.js",
        "questions_n1_context_verbs.js", "questions_n1_context_adj.js",
        "questions_n1_particles_v2.js", "questions_n1_context_vocab_v2.js",
        "questions_n1_grammar_dist_v2.js", "questions_n1_conjugations_v2.js",
        "questions_n1_syntax_v2.js", "questions_n1_reading_v2.js"
    ]
    all_q = []
    for f in files:
        filepath = os.path.join(DATA_DIR, f)
        if os.path.exists(filepath):
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
                match = re.search(r'export const \w+\s*=\s*(\[.*\]);?', content, re.DOTALL)
                if match:
                    data = json.loads(match.group(1))
                    for q in data:
                        q['_source'] = f
                    all_q.extend(data)
    return all_q

def main():
    questions = load_all_questions()
    if not questions:
        print("No questions found.")
        return
        
    # Sample 15 random questions to evaluate
    sample_size = 15
    sampled = random.sample(questions, min(sample_size, len(questions)))
    
    print(f"🔍 Evaluator Agent: Checking explanation quality for {len(sampled)} randomly selected items...\n")
    
    total_score = 0
    issues = []
    
    for i, q in enumerate(sampled):
        res = evaluate_explanation(q)
        score = res.get('score', 0)
        feedback = res.get('feedback', 'No feedback')
        total_score += score
        
        status = "✅" if score >= 8 else "⚠️" if score >= 5 else "❌"
        print(f"[{i+1}/{len(sampled)}] {status} Score: {score}/10 | File: {q.get('_source')}")
        if score < 9:
            print(f"    ↳ Feedback: {feedback}")
            issues.append(q.get('id', 'Unknown ID'))
            
        time.sleep(1) # rate limiting
        
    avg = total_score / len(sampled)
    print("\n" + "="*50)
    print(f"📊 Average Explanation Quality Score: {avg:.1f} / 10")
    print("="*50)
    
    if avg >= 8.5:
        print("✨ 判定: 非常に高品質です。解説の大部分が、正解の理由と不正解の理由を的確に説明しています。")
    elif avg >= 7.0:
        print("🆗 判定: 実用レベルですが、一部の解説で「なぜ他の選択肢がダメなのか」の記述が薄い場合があります。")
    else:
        print("🚨 判定: 改善が必要です。多くの解説で詳細が不足しています。")

if __name__ == "__main__":
    main()
