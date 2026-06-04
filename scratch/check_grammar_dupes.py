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

def normalize_grammar_point(ans):
    if not ans:
        return ""
    # Normalize variants like "かねない" and "しかねない" to just "かねない"
    # or "ものだ" / "ことだ" etc.
    val = ans.strip()
    if val.endswith("かねない"):
        return "かねない"
    if val.endswith("末に"):
        return "末に"
    if val.endswith("どころではない"):
        return "どころではない"
    if val.endswith("ものがある"):
        return "ものがある"
    if val.endswith("ものだ"):
        return "ものだ"
    return val

def main():
    print("=== N2 Mock Exam Duplicate Grammar Check (Within Same Exam) ===")
    
    for name, path in MOCK_FILES.items():
        qs = load_mock_js(path)
        print(f"\nAnalyzing {name} ({len(qs)} questions)...")
        
        grammar_types = ['grammar_distinction']
        
        grammar_map = {}
        dupes = []
        
        for q in qs:
            qtype = q.get('type')
            if qtype not in grammar_types:
                continue
                
            ans = q.get('answers') or []
            if not ans:
                continue
                
            ans_val = ans[0]
            norm_g = normalize_grammar_point(ans_val)
            
            if norm_g in grammar_map:
                dupes.append((norm_g, grammar_map[norm_g], q))
            else:
                grammar_map[norm_g] = q
                
        if dupes:
            print(f"  ⚠️ Found {len(dupes)} duplicate grammar points tested in {name}:")
            for gp, q1, q2 in dupes:
                print(f"    - Grammar Point: '{gp}' is tested twice:")
                print(f"      1. ID: {q1.get('id')}, Sent: {q1.get('display') or q1.get('question')}")
                print(f"      2. ID: {q2.get('id')}, Sent: {q2.get('display') or q2.get('question')}")
        else:
            print("  ✅ No duplicate grammar points tested in this exam.")

if __name__ == "__main__":
    main()
