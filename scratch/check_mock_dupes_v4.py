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

def get_answers_str(q):
    ans = q.get('answers') or []
    # Sometimes vocabulary questions use 'kanji' or 'hiragana' for correct answer
    kanji = q.get('kanji')
    hiragana = q.get('hiragana')
    
    parts = []
    if ans:
        parts.extend([str(a) for a in ans])
    if kanji:
        if isinstance(kanji, list):
            parts.extend([str(k) for k in kanji])
        else:
            parts.append(str(kanji))
    if hiragana:
        if isinstance(hiragana, list):
            parts.extend([str(h) for h in hiragana])
        else:
            parts.append(str(hiragana))
            
    return "_".join(sorted(list(set(parts))))

def main():
    print("=== N2 Mock Exam Duplicate Check v4 (Sentence & Answer Match) ===")
    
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
    
    # Generic question titles that shouldn't trigger duplicate alerts unless passage matches
    generic_questions = {
        normalize_text("このお知らせで、最も伝えたいことは何か。"),
        normalize_text("この文章で筆者が最も言いたいことは何か。"),
        normalize_text("次の文章を読んで、後の問いに答えなさい。"),
        normalize_text("次の問いに対する最も適当な答えを選びなさい。"),
    }
    
    for q in all_questions:
        qtype = q.get('type')
        qid = q.get('id')
        mock = q['mock_name']
        
        display = q.get('display') or q.get('question') or ""
        norm_display = normalize_text(display)
        
        # Skip purely generic questions
        if norm_display in generic_questions and qtype == 'reading':
            continue
            
        ans_str = get_answers_str(q)
        norm_ans = normalize_text(ans_str)
        
        # Signature is type, normalized display, and normalized answers
        sig = f"{qtype}_{norm_display}_{norm_ans}"
        
        if not norm_display:
            continue
            
        if sig in hashes:
            dupes.append((hashes[sig], q))
        else:
            hashes[sig] = q
            
    if dupes:
        print(f"\n⚠️ Found {len(dupes)} duplicate questions (same sentence and answer, even if choices or options slightly differ):")
        for q1, q2 in dupes:
            print(f"\n[DUPLICATE FOUND]")
            print(f"  - Match A: {q1['mock_name']} (ID: {q1.get('id')}, Type: {q1.get('type')})")
            print(f"  - Match B: {q2['mock_name']} (ID: {q2.get('id')}, Type: {q2.get('type')})")
            print(f"    Sentence: {q1.get('display') or q1.get('question')}")
            print(f"    Answer A: {get_answers_str(q1)}")
            print(f"    Answer B: {get_answers_str(q2)}")
    else:
        print("\n✅ No duplicate questions found using sentence + answer matching.")

if __name__ == "__main__":
    main()
