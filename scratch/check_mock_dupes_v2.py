import json
import re
import os

MOCK_FILES = {
    "Mock 1": "./frontend/src/data/courses/jlpt_n2/mock_test_no1.js",
    "Mock 2": "./frontend/src/data/courses/jlpt_n2/mock_test_no2.js",
    "Mock 3": "./frontend/src/data/courses/jlpt_n2/mock_test_no3.js"
}

def load_mock_js(filepath):
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        return []
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    start = content.find('[')
    end = content.rfind(']')
    if start == -1 or end == -1:
        print(f"Failed to find array bounds in {filepath}")
        return []
    json_str = content[start:end+1]
    try:
        return json.loads(json_str)
    except Exception as e:
        print(f"Error parsing JSON from {filepath}: {e}")
        return []

def normalize_text(text):
    if not text:
        return ""
    text = re.sub(r'[\s。、！？!?・()（）「」『』＿_★*]', '', text)
    return text.strip()

def get_listening_script_text(q):
    script = q.get('script', [])
    if not script:
        return ""
    texts = []
    for item in script:
        if isinstance(item, dict):
            texts.append(item.get('text', ''))
        elif isinstance(item, str):
            texts.append(item)
    return " ".join(texts)

def main():
    print("=== N2 Mock Exam Precise Duplicate Check ===")
    
    all_questions = []
    for name, path in MOCK_FILES.items():
        qs = load_mock_js(path)
        print(f"Loaded {len(qs)} questions from {name}")
        for q in qs:
            q['mock_name'] = name
            all_questions.append(q)
            
    print(f"Total questions loaded: {len(all_questions)}\n")
    
    # Let's map questions using a unique hash based on their actual content type
    # For reading: passage + normalized question
    # For listening: normalized script text
    # For grammar/vocab: normalized display + choices/options
    # For syntax: normalized display + options
    
    hashes = {}
    dupes = []
    
    for q in all_questions:
        qtype = q.get('type')
        qid = q.get('id')
        mock = q['mock_name']
        
        # Build unique signature
        sig = ""
        desc = ""
        if qtype == 'reading':
            passage = q.get('passage', '')
            question = q.get('question', '')
            sig = "reading_" + normalize_text(passage)[:100] + "_" + normalize_text(question)[:30]
            desc = f"Reading (Passage: '{passage[:30]}...', Question: '{question}')"
        elif qtype == 'listening':
            script_text = get_listening_script_text(q)
            question = q.get('question', '')
            sig = "listening_" + normalize_text(script_text)[:100] + "_" + normalize_text(question)[:30]
            desc = f"Listening (Script: '{script_text[:40]}...')"
        elif qtype == 'syntax':
            display = q.get('display', '')
            options = "".join(sorted(q.get('options', [])))
            sig = "syntax_" + normalize_text(display) + "_" + normalize_text(options)
            desc = f"Syntax (Display: '{display}', Options: {q.get('options')})"
        else:
            # Vocabulary, grammar_distinction, context_vocab, kanji, kanji_reading, idioms, usage, etc.
            display = q.get('display', '') or q.get('question', '')
            choices = q.get('choices') or q.get('options') or []
            choices_str = "".join(sorted([str(c) for c in choices]))
            sig = f"{qtype}_" + normalize_text(display) + "_" + normalize_text(choices_str)
            desc = f"{qtype} (Display/Question: '{display}', Choices: {choices})"
            
        if sig in hashes:
            dupes.append((hashes[sig], q, desc))
        else:
            hashes[sig] = q
            
    if dupes:
        print(f"\n⚠️ Found {len(dupes)} TRULY duplicate questions:")
        for q1, q2, desc in dupes:
            print(f"\n[DUPLICATE FOUND] {desc}")
            print(f"  - Match A: {q1['mock_name']} (ID: {q1.get('id')})")
            print(f"  - Match B: {q2['mock_name']} (ID: {q2.get('id')})")
            # Print more details to confirm
            if q1.get('kanji'):
                print(f"    Kanji: {q1.get('kanji')}")
            if q1.get('answers'):
                print(f"    Answers: {q1.get('answers')}")
    else:
        print("\n✅ No true duplicate questions found within/across the Mock exams!")
        
    # Let's also check if there are duplicate IDs just to be absolutely sure
    id_map = {}
    id_dupes = []
    for q in all_questions:
        qid = q.get('id')
        if qid in id_map:
            id_dupes.append((qid, id_map[qid], q))
        else:
            id_map[qid] = q
    if id_dupes:
        print(f"\n⚠️ Duplicate IDs:")
        for qid, q1, q2 in id_dupes:
            print(f"  - {qid} in {q1['mock_name']} and {q2['mock_name']}")

if __name__ == "__main__":
    main()
