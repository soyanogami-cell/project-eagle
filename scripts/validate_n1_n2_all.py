"""
Comprehensive N1 & N2 Data Validator
Checks for structural bugs, missing fields, answer/choice mismatches, etc.
"""
import os, json, re, sys

DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def load_js_array(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    match = re.search(r'export const \w+\s*=\s*(\[.*?\]);?\s*$', content, re.DOTALL)
    if not match:
        return None, "Could not parse JS array"
    try:
        return json.loads(match.group(1)), None
    except json.JSONDecodeError as e:
        return None, f"JSON parse error: {e}"

def validate_question(q, filename):
    issues = []
    qid = q.get('id', '???')
    qtype = q.get('type', '')

    # Universal checks
    if not q.get('id'):
        issues.append("Missing 'id'")
    if not qtype:
        issues.append("Missing 'type'")

    # Context vocab / particle / grammar_distinction
    if qtype in ('context_vocab', 'particle', 'grammar_distinction'):
        if not q.get('display'):
            issues.append("Missing 'display'")
        choices = q.get('choices', [])
        answers = q.get('answers', [])
        if len(choices) != 4:
            issues.append(f"choices count={len(choices)}, expected 4")
        if not answers:
            issues.append("Missing 'answers'")
        elif answers[0] not in choices:
            issues.append(f"Answer '{answers[0]}' NOT in choices {choices}")
        # Check for duplicate choices
        if len(set(choices)) != len(choices):
            issues.append(f"Duplicate choices detected: {choices}")

    # Reading
    elif qtype == 'reading':
        if not q.get('passage'):
            issues.append("Missing 'passage'")
        if not q.get('question'):
            issues.append("Missing 'question'")
        answers = q.get('answers', [])
        wrong = q.get('wrong_answers', [])
        if not answers:
            issues.append("Missing 'answers'")
        if len(wrong) != 3:
            issues.append(f"wrong_answers count={len(wrong)}, expected 3")

    # Syntax
    elif qtype == 'syntax':
        choices = q.get('choices', [])
        answers = q.get('answers', [])
        if len(choices) != 4:
            issues.append(f"choices count={len(choices)}, expected 4")
        if not answers:
            issues.append("Missing 'answers'")
        elif answers[0] not in choices:
            issues.append(f"Star answer '{answers[0]}' NOT in choices")

    # Conjugation / greeting (flashcard style)
    elif qtype in ('conjugation', 'greeting'):
        if not q.get('kanji') and not q.get('hiragana'):
            issues.append("Missing both 'kanji' and 'hiragana'")

    # Kanji
    elif qtype == 'kanji':
        pass  # Kanji has its own structure

    # Explanation check (for all non-kanji types)
    if qtype not in ('kanji', 'kanji_reading', 'ad'):
        exp = q.get('explanation')
        if not exp:
            issues.append("Missing 'explanation'")
        elif isinstance(exp, dict):
            if not exp.get('ja'):
                issues.append("Empty 'explanation.ja'")
            if not exp.get('en'):
                issues.append("Empty 'explanation.en'")

    return issues

def scan_directory(prefix):
    """Scan all files matching prefix in DATA_DIR"""
    results = {"total": 0, "bad": 0, "files": 0, "details": []}
    
    for fname in sorted(os.listdir(DATA_DIR)):
        if not fname.startswith(f"questions_{prefix}") or not fname.endswith('.js'):
            continue
        
        filepath = os.path.join(DATA_DIR, fname)
        data, err = load_js_array(filepath)
        
        if err:
            print(f"  ❌ {fname}: {err}")
            results["details"].append((fname, "PARSE_ERROR", err))
            continue
        
        results["files"] += 1
        file_bad = 0
        
        for q in data:
            results["total"] += 1
            issues = validate_question(q, fname)
            if issues:
                results["bad"] += 1
                file_bad += 1
                results["details"].append((fname, q.get('id', '???'), issues))
        
        status = "✅" if file_bad == 0 else "⚠️"
        print(f"  {status} {fname}: {len(data)} questions, {file_bad} issues")
    
    return results

def main():
    print("=" * 60)
    print("🔍 N2 & N1 Comprehensive Bug Check")
    print("=" * 60)

    # Also check the main monolith file
    mono_n1 = os.path.join(DATA_DIR, "questions_jlpt_n1.js")
    
    print("\n📘 N2 Data Files:")
    n2 = scan_directory("n2_")
    
    print("\n📘 N1 Data Files (new v2 + yojijukugo):")
    n1_new = scan_directory("n1_")
    
    # Check monolith N1 file separately
    print("\n📘 N1 Monolith (questions_jlpt_n1.js):")
    if os.path.exists(mono_n1):
        data, err = load_js_array(mono_n1)
        if err:
            print(f"  ❌ {err}")
        else:
            mono_bad = 0
            mono_details = []
            for q in data:
                issues = validate_question(q, "questions_jlpt_n1.js")
                if issues:
                    mono_bad += 1
                    mono_details.append(("questions_jlpt_n1.js", q.get('id', '???'), issues))
            status = "✅" if mono_bad == 0 else "⚠️"
            print(f"  {status} questions_jlpt_n1.js: {len(data)} questions, {mono_bad} issues")
            if mono_details:
                for fname, qid, issues in mono_details[:10]:
                    print(f"    ⚠️ {qid}: {', '.join(issues)}")
                if len(mono_details) > 10:
                    print(f"    ... and {len(mono_details) - 10} more")

    # Summary
    total_q = n2["total"] + n1_new["total"]
    total_bad = n2["bad"] + n1_new["bad"]
    
    print("\n" + "=" * 60)
    print(f"📊 SUMMARY")
    print(f"   N2: {n2['files']} files, {n2['total']} questions, {n2['bad']} issues")
    print(f"   N1 (new): {n1_new['files']} files, {n1_new['total']} questions, {n1_new['bad']} issues")
    print("=" * 60)

    # Print all issues
    all_details = n2["details"] + n1_new["details"]
    if all_details:
        print("\n🐛 Issues found:")
        for fname, qid, issues in all_details:
            print(f"  [{fname}] {qid}: {', '.join(issues) if isinstance(issues, list) else issues}")
    else:
        print("\n✅ No bugs found! All data is clean.")

if __name__ == "__main__":
    main()
