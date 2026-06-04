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
        print(f"JSON Error in {filepath}: {e}")
        return []

def main():
    print("=== N2 Mock Exams Structural Quality & Bug Audit ===")
    
    total_errors = 0
    
    for name, path in MOCK_FILES.items():
        qs = load_mock_js(path)
        print(f"\nAnalyzing {name} ({len(qs)} questions)...")
        
        issues = []
        ids = set()
        
        for idx, q in enumerate(qs):
            qid = q.get('id', f'MISSING_ID_at_index_{idx}')
            qtype = q.get('type')
            
            # Check ID uniqueness
            if qid in ids:
                issues.append((qid, "Duplicate ID in same mock exam"))
            ids.add(qid)
            
            # Check basic fields
            if not qtype:
                issues.append((qid, "Missing type"))
                continue
                
            # Check explanation
            exp = q.get('explanation')
            if not exp:
                issues.append((qid, "Missing explanation object"))
            else:
                if not exp.get('ja'):
                    issues.append((qid, "Missing Japanese explanation ('explanation.ja')"))
                if not exp.get('en'):
                    issues.append((qid, "Missing English explanation ('explanation.en')"))
                    
            # Type-specific structural checks
            if qtype == 'kanji_reading':
                # Must have question, pronunciation, kanji, hiragana (array), options
                question = q.get('question') or q.get('display')
                kanji = q.get('kanji')
                hiragana = q.get('hiragana')
                options = q.get('options')
                
                if not question:
                    issues.append((qid, "Missing question text"))
                if not kanji:
                    issues.append((qid, "Missing target kanji"))
                if not isinstance(hiragana, list) or len(hiragana) == 0:
                    issues.append((qid, f"hiragana must be a non-empty list (got {type(hiragana)})"))
                if not isinstance(options, list) or len(options) != 4:
                    issues.append((qid, f"options must be a list of 4 items (got {len(options) if isinstance(options, list) else type(options)})"))
                else:
                    correct = hiragana[0] if isinstance(hiragana, list) and len(hiragana) > 0 else None
                    if correct not in options:
                        issues.append((qid, f"Correct answer '{correct}' not found in options {options}"))
                        
            elif qtype == 'kanji':
                # Must have question, pronunciation (q_pronunciation or pronunciation), kanji (array), hiragana (string), options
                question = q.get('question') or q.get('display')
                kanji = q.get('kanji')
                hiragana = q.get('hiragana')
                options = q.get('options')
                
                if not question:
                    issues.append((qid, "Missing question text"))
                if not isinstance(kanji, list) or len(kanji) == 0:
                    issues.append((qid, f"kanji must be a non-empty list (got {type(kanji)})"))
                if not hiragana:
                    issues.append((qid, "Missing hiragana string"))
                if not isinstance(options, list) or len(options) != 4:
                    issues.append((qid, f"options must be a list of 4 items (got {len(options) if isinstance(options, list) else type(options)})"))
                else:
                    correct = kanji[0] if isinstance(kanji, list) and len(kanji) > 0 else None
                    if correct not in options:
                        issues.append((qid, f"Correct answer '{correct}' not found in options {options}"))
                        
            elif qtype in ['context_vocab', 'grammar_distinction', 'idioms', 'usage', 'paraphrase']:
                # Must have display or question, choices, answers
                display = q.get('display') or q.get('question')
                choices = q.get('choices') or q.get('options')
                answers = q.get('answers')
                
                if not display:
                    issues.append((qid, "Missing display or question text"))
                if not isinstance(choices, list) or len(choices) != 4:
                    issues.append((qid, f"choices/options must be a list of 4 items (got {len(choices) if isinstance(choices, list) else type(choices)})"))
                if not isinstance(answers, list) or len(answers) == 0:
                    issues.append((qid, f"answers must be a non-empty list (got {type(answers)})"))
                else:
                    correct = answers[0]
                    if correct not in choices:
                        issues.append((qid, f"Correct answer '{correct}' not found in choices {choices}"))
                        
            elif qtype == 'syntax':
                # Star sentence puzzle: display, options, answers
                display = q.get('display') or q.get('question')
                options = q.get('options')
                answers = q.get('answers')
                
                if not display:
                    issues.append((qid, "Missing display text"))
                if not isinstance(options, list) or len(options) != 4:
                    issues.append((qid, f"options must be a list of 4 items (got {len(options) if isinstance(options, list) else type(options)})"))
                if not isinstance(answers, list) or len(answers) == 0:
                    issues.append((qid, f"answers must be a non-empty list (got {type(answers)})"))
                else:
                    correct = answers[0]
                    if correct not in options:
                        issues.append((qid, f"Correct answer '{correct}' not found in options {options}"))
                        
            elif qtype == 'reading':
                # Passage reading: passage, question, answers, wrong_answers
                passage = q.get('passage')
                question = q.get('question')
                answers = q.get('answers')
                wrong_answers = q.get('wrong_answers')
                
                if not passage:
                    issues.append((qid, "Missing passage"))
                if not question:
                    issues.append((qid, "Missing question"))
                if not isinstance(answers, list) or len(answers) == 0:
                    issues.append((qid, "Missing or empty answers list"))
                if not isinstance(wrong_answers, list) or len(wrong_answers) != 3:
                    issues.append((qid, f"wrong_answers must be a list of 3 items (got {len(wrong_answers) if isinstance(wrong_answers, list) else type(wrong_answers)})"))
                else:
                    correct = answers[0] if len(answers) > 0 else None
                    if correct in wrong_answers:
                        issues.append((qid, f"Correct answer '{correct}' is included in wrong_answers {wrong_answers}"))
                        
            elif qtype in ['listening', 'listening_task', 'listening_point', 'listening_summary', 'listening_quick', 'listening_integrated', 'listening_reply']:
                # Listening with script/audio: script or audioPath or audioText
                answers = q.get('answers')
                choices = q.get('choices') or q.get('options') or []
                wrong_answers = q.get('wrong_answers') or []
                
                # Check answers is present
                if not isinstance(answers, list) or len(answers) == 0:
                    issues.append((qid, "Missing or empty answers list"))
                else:
                    correct = answers[0]
                    if choices:
                        if correct not in choices:
                            issues.append((qid, f"Correct answer '{correct}' not found in choices {choices}"))
                    elif wrong_answers:
                        if len(wrong_answers) != 3 and len(wrong_answers) != 2: # immediate reply has 3 choices total
                            issues.append((qid, f"Unexpected number of wrong answers: {len(wrong_answers)}"))
                        if correct in wrong_answers:
                            issues.append((qid, f"Correct answer '{correct}' is in wrong answers"))
                            
        if issues:
            print(f"  ⚠️ Found {len(issues)} structural issues in {name}:")
            for qid, error in issues:
                print(f"    - [{qid}] {error}")
                total_errors += 1
        else:
            print("  ✅ All questions are structurally correct, robust, and clean!")
            
    print("\n" + "="*50)
    if total_errors == 0:
        print("🎉 Audit complete! Zero bugs or structural errors were found in any N2 Mock Exam file.")
    else:
        print(f"⚠️ Audit complete! Found {total_errors} bugs or structural issues that need fixing.")

if __name__ == "__main__":
    main()
