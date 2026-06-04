import re
import json

filepath = 'frontend/src/data/questions_jlpt_n2.js'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# We only care about n2_particles, n2_conjugations, n2_syntax.
# Let's extract items from these arrays.
questions = []

# Find all blocks like: { id: 'n2_s_5', type: 'syntax', ... }
matches = re.finditer(r'\{\s*id:\s*[\'"](n2_[pcs]_\d+)[\'"](.*?)\}', content, re.DOTALL)

for match in matches:
    qid = match.group(1)
    body = match.group(2)
    # Check if explanation has both en and ja
    if 'ja:' not in body or 'en:' not in body:
        # Extract fields to send to Gemini
        # We need display, english, choices, answers
        
        display_m = re.search(r'display:\s*[\'"](.*?)[\'"]', body)
        display = display_m.group(1) if display_m else ""
        
        english_m = re.search(r'english:\s*[\'"](.*?)[\'"]', body)
        if not english_m:
            english_m = re.search(r'english:\s*\[[\'"](.*?)[\'"]\]', body)
        english = english_m.group(1) if english_m else ""
        
        choices_m = re.search(r'choices:\s*\[(.*?)\]', body)
        choices = choices_m.group(1) if choices_m else ""
        
        answers_m = re.search(r'answers:\s*\[(.*?)\]', body)
        answers = answers_m.group(1) if answers_m else ""
        
        if not display and 'kanji:' in body:
             kanji_m = re.search(r'kanji:\s*\[[\'"](.*?)[\'"]\]', body)
             display = kanji_m.group(1) if kanji_m else ""

        questions.append({
            "id": qid,
            "display": display,
            "english": english,
            "choices": choices,
            "answers": answers
        })

print(f"Found {len(questions)} questions missing full explanations.")

with open('missing_explanations.json', 'w', encoding='utf-8') as f:
    json.dump(questions, f, ensure_ascii=False, indent=2)

