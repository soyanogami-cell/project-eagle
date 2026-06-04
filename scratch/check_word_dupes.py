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

def get_word_target(q):
    kanji = q.get('kanji')
    hiragana = q.get('hiragana')
    if kanji:
        if isinstance(kanji, list) and len(kanji) > 0:
            return kanji[0]
        return str(kanji)
    if hiragana:
        if isinstance(hiragana, list) and len(hiragana) > 0:
            return hiragana[0]
        return str(hiragana)
    
    # For context_vocab / usage
    ans = q.get('answers') or []
    if ans:
        return ans[0]
    return ""

def main():
    print("=== N2 Mock Exam Duplicate Word Check (Within the Same Exam) ===")
    
    for name, path in MOCK_FILES.items():
        qs = load_mock_js(path)
        print(f"\nAnalyzing {name} ({len(qs)} questions)...")
        
        # We only check vocabulary/kanji/grammar/idiom question types for duplicate words
        vocab_types = ['kanji_reading', 'kanji', 'context_vocab', 'idioms', 'usage', 'paraphrase']
        
        word_map = {}
        dupes = []
        
        for q in qs:
            qtype = q.get('type')
            if qtype not in vocab_types:
                continue
                
            word = get_word_target(q)
            if not word or len(word) < 2:  # Skip single-char words or empty
                continue
                
            if word in word_map:
                dupes.append((word, word_map[word], q))
            else:
                word_map[word] = q
                
        if dupes:
            print(f"  ⚠️ Found {len(dupes)} duplicate words tested in {name}:")
            for word, q1, q2 in dupes:
                print(f"    - Word: '{word}' is tested twice:")
                print(f"      1. ID: {q1.get('id')}, Type: {q1.get('type')}, Sent: {q1.get('display') or q1.get('question')}")
                print(f"      2. ID: {q2.get('id')}, Type: {q2.get('type')}, Sent: {q2.get('display') or q2.get('question')}")
        else:
            print("  ✅ No duplicate words tested in this exam.")

if __name__ == "__main__":
    main()
