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
    print("=== N2 Mock Exam Precise Duplicate Check v3 ===")
    
    all_questions = []
    for name, path in MOCK_FILES.items():
        qs = load_mock_js(path)
        print(f"Loaded {len(qs)} questions from {name}")
        for q in qs:
            q['mock_name'] = name
            all_questions.append(q)
            
    print(f"Total questions loaded: {len(all_questions)}\n")
    
    hashes = {}
    dupes = []
    
    for q in all_questions:
        qtype = q.get('type')
        qid = q.get('id')
        mock = q['mock_name']
        
        # Build unique signature
        sig = ""
        desc = ""
        
        # Gather text content that identifies this question
        passage = q.get('passage', '')
        question = q.get('question', '')
        display = q.get('display', '')
        script_text = get_listening_script_text(q)
        tts = q.get('tts', '')
        audio_text = q.get('audioText', '')
        
        content_text = passage + question + display + script_text + tts + audio_text
        norm_content = normalize_text(content_text)
        
        choices = q.get('choices') or q.get('options') or []
        choices_str = "".join(sorted([str(c) for c in choices]))
        norm_choices = normalize_text(choices_str)
        
        sig = f"{qtype}_{norm_content}_{norm_choices}"
        desc = f"{qtype} (Content Snippet: '{content_text[:60]}...')"
            
        if sig in hashes:
            dupes.append((hashes[sig], q, desc))
        else:
            hashes[sig] = q
            
    if dupes:
        print(f"\n⚠️ Found {len(dupes)} TRULY duplicate questions across N2 Mock Exams:")
        for q1, q2, desc in dupes:
            print(f"\n[DUPLICATE FOUND] {desc}")
            print(f"  - Match A: {q1['mock_name']} (ID: {q1.get('id')})")
            print(f"  - Match B: {q2['mock_name']} (ID: {q2.get('id')})")
            if q1.get('question') or q1.get('display'):
                print(f"    Text: {q1.get('question') or q1.get('display')}")
            if q1.get('answers'):
                print(f"    Answers: {q1.get('answers')}")
    else:
        print("\n✅ No true duplicate questions found within/across the Mock exams!")
        
    print("-" * 50)
    
    # 2. Check against standard N2 database files as well
    print("Checking against standard N2 database files...")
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
    
    db_hashes = {}
    for q in db_questions:
        qtype = q.get('type')
        passage = q.get('passage', '')
        question = q.get('question', '')
        display = q.get('display', '')
        script_text = get_listening_script_text(q)
        tts = q.get('tts', '')
        audio_text = q.get('audioText', '')
        
        content_text = passage + question + display + script_text + tts + audio_text
        norm_content = normalize_text(content_text)
        
        choices = q.get('choices') or q.get('options') or []
        choices_str = "".join(sorted([str(c) for c in choices]))
        norm_choices = normalize_text(choices_str)
        
        sig = f"{qtype}_{norm_content}_{norm_choices}"
        db_hashes[sig] = q
        
    cross_dupes = []
    for q in all_questions:
        qtype = q.get('type')
        passage = q.get('passage', '')
        question = q.get('question', '')
        display = q.get('display', '')
        script_text = get_listening_script_text(q)
        tts = q.get('tts', '')
        audio_text = q.get('audioText', '')
        
        content_text = passage + question + display + script_text + tts + audio_text
        norm_content = normalize_text(content_text)
        
        choices = q.get('choices') or q.get('options') or []
        choices_str = "".join(sorted([str(c) for c in choices]))
        norm_choices = normalize_text(choices_str)
        
        sig = f"{qtype}_{norm_content}_{norm_choices}"
        
        if sig in db_hashes:
            cross_dupes.append((db_hashes[sig], q))
            
    if cross_dupes:
        print(f"\n⚠️ Found {len(cross_dupes)} Mock Exam questions that are duplicate of standard N2 study questions:")
        for q_db, q_mock in cross_dupes:
            print(f"\n[CROSS-FILE DUPLICATE FOUND]")
            print(f"  - Standard DB File: {q_db['db_file']} (ID: {q_db.get('id')})")
            print(f"  - Mock Exam: {q_mock['mock_name']} (ID: {q_mock.get('id')})")
            print(f"  - Content Snippet: {(q_db.get('question') or q_db.get('display') or q_db.get('passage') or '')[:80]}...")
            if q_db.get('answers'):
                print(f"  - Answers: {q_db.get('answers')}")
    else:
        print("\n✅ No duplicates found between Mock exams and standard N2 study database.")

if __name__ == "__main__":
    main()
