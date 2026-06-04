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
    # Remove all whitespace, punctuation, brackets, ruby parenthesis, and underscores
    text = re.sub(r'[\s。、！？!?・()（）「」『』＿_★*]', '', text)
    return text.strip()

def main():
    print("=== N2 Mock Exam Duplicate Check ===")
    
    all_questions = []
    
    # Load all questions
    for name, path in MOCK_FILES.items():
        qs = load_mock_js(path)
        print(f"Loaded {len(qs)} questions from {name}")
        for q in qs:
            # Keep track of which mock exam this question belongs to
            q['mock_name'] = name
            all_questions.append(q)
            
    print(f"Total questions loaded: {len(all_questions)}\n")
    
    # 1. Check ID duplicates
    id_map = {}
    id_dupes = []
    for q in all_questions:
        qid = q.get('id')
        if qid in id_map:
            id_dupes.append((qid, id_map[qid], q))
        else:
            id_map[qid] = q
            
    if id_dupes:
        print(f"⚠️ Found {len(id_dupes)} Duplicate IDs:")
        for qid, q1, q2 in id_dupes:
            print(f"  - ID: {qid} is in both {q1['mock_name']} and {q2['mock_name']}")
    else:
        print("✅ No duplicate IDs found.")
        
    print("-" * 50)
    
    # 2. Check Question/Display text duplicates
    text_map = {}
    text_dupes = []
    
    for q in all_questions:
        # Some questions use 'question', some 'display', some might have 'passage'
        text_source = q.get('question') or q.get('display') or ""
        if not text_source and q.get('type') == 'reading':
            # For reading, if no question is set, use passage
            text_source = q.get('passage') or ""
        elif not text_source and q.get('type') == 'listening' and q.get('script'):
            # For listening, combine script texts
            text_source = " ".join([item.get('text', '') for item in q.get('script', []) if isinstance(item, dict)])
            
        norm = normalize_text(text_source)
        if not norm:
            continue
            
        # Also include type and choices/answers in the hash/normalization to avoid false positives (e.g. general instructions)
        # e.g. "Choose the correct usage of..." is not a duplicate if the word is different.
        if "の使い方が最も正しいものを選びなさい" in text_source or "使い方が最も正しいもの" in text_source:
            # It's a usage question, append the target word (often in pronunciation or options or first choice)
            word = q.get('kanji') or q.get('hiragana') or ""
            if isinstance(word, list) and len(word) > 0:
                word = word[0]
            norm += f"_usage_{word}"
            
        if norm in text_map:
            text_dupes.append((text_source, text_map[norm], q))
        else:
            text_map[norm] = q
            
    if text_dupes:
        print(f"⚠️ Found {len(text_dupes)} Duplicate Questions (by question/display content):")
        for text, q1, q2 in text_dupes:
            print(f"\n[Duplicate Question]")
            print(f"  - Mock Exam A: {q1['mock_name']} (ID: {q1.get('id')}, Type: {q1.get('type')})")
            print(f"  - Mock Exam B: {q2['mock_name']} (ID: {q2.get('id')}, Type: {q2.get('type')})")
            print(f"  - Content: {text[:150]}")
            if q1.get('answers') or q1.get('choices'):
                print(f"  - Mock A answers: {q1.get('answers') or q1.get('choices')}")
            if q2.get('answers') or q2.get('choices'):
                print(f"  - Mock B answers: {q2.get('answers') or q2.get('choices')}")
    else:
        print("✅ No duplicate question/display contents found.")
        
    print("-" * 50)
    
    # 3. Check for duplicates between Mock exams and standard N2 JS database
    # Let's scan frontend/src/data/ for any other questions_n2_*.js files
    print("Checking duplicates against standard N2 database files...")
    n2_db_dir = "./frontend/src/data"
    db_files = [f for f in os.listdir(n2_db_dir) if f.startswith("questions_n2_") and f.endswith(".js")]
    
    db_questions = []
    for db_file in db_files:
        path = os.path.join(n2_db_dir, db_file)
        qs = load_mock_js(path)
        for q in qs:
            q['db_file'] = db_file
            db_questions.append(q)
            
    print(f"Loaded {len(db_questions)} questions from {len(db_files)} standard N2 database files.")
    
    db_text_map = {}
    for q in db_questions:
        text_source = q.get('question') or q.get('display') or ""
        if not text_source and q.get('type') == 'reading':
            text_source = q.get('passage') or ""
        norm = normalize_text(text_source)
        if not norm:
            continue
        if "の使い方が最も正しいものを選びなさい" in text_source or "使い方が最も正しいもの" in text_source:
            word = q.get('kanji') or q.get('hiragana') or ""
            if isinstance(word, list) and len(word) > 0:
                word = word[0]
            norm += f"_usage_{word}"
        db_text_map[norm] = q
        
    cross_dupes = []
    for q in all_questions:
        text_source = q.get('question') or q.get('display') or ""
        if not text_source and q.get('type') == 'reading':
            text_source = q.get('passage') or ""
        norm = normalize_text(text_source)
        if not norm:
            continue
        if "の使い方が最も正しいものを選びなさい" in text_source or "使い方が最も正しいもの" in text_source:
            word = q.get('kanji') or q.get('hiragana') or ""
            if isinstance(word, list) and len(word) > 0:
                word = word[0]
            norm += f"_usage_{word}"
            
        if norm in db_text_map:
            cross_dupes.append((text_source, db_text_map[norm], q))
            
    if cross_dupes:
        print(f"⚠️ Found {len(cross_dupes)} Mock Exam questions that are duplicate of standard N2 study questions:")
        for text, q_db, q_mock in cross_dupes[:20]:  # Limit to 20 for brief display
            print(f"\n[Cross-File Duplicate]")
            print(f"  - Standard DB File: {q_db['db_file']} (ID: {q_db.get('id')})")
            print(f"  - Mock Exam: {q_mock['mock_name']} (ID: {q_mock.get('id')})")
            print(f"  - Content: {text[:100]}...")
        if len(cross_dupes) > 20:
            print(f"\n... and {len(cross_dupes) - 20} more cross-file duplicates.")
    else:
        print("✅ No duplicates found between Mock exams and standard N2 study database.")

if __name__ == "__main__":
    main()
