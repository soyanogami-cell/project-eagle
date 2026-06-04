import os
import json
import re
import traceback

DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

def validate_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # Extract JSON array part
        match = re.search(r'export const \w+\s*=\s*(\[.*\]);?', content, re.DOTALL)
        if not match:
            print(f"❌ {os.path.basename(filepath)}: Could not parse JS array structure.")
            return 0, 0

        data = json.loads(match.group(1))
        
        bad_questions = 0
        total_questions = len(data)

        for i, q in enumerate(data):
            issues = []
            
            # Check basic structure
            if 'id' not in q:
                issues.append("Missing 'id'")
            if 'type' not in q:
                issues.append("Missing 'type'")
                
            # Check for empty or missing essential fields
            if q.get('type') in ['context_vocab', 'particle', 'grammar_distinction']:
                if 'display' not in q or not q['display']:
                    issues.append("Missing or empty 'display'")
                if 'choices' not in q or len(q['choices']) != 4:
                    issues.append(f"Choices must be exactly 4, got {len(q.get('choices', []))}")
                if 'answers' not in q or not q['answers']:
                    issues.append("Missing 'answers'")
                elif q['answers'][0] not in q.get('choices', []):
                    issues.append(f"Answer '{q['answers'][0]}' not in choices {q.get('choices', [])}")
            
            # Check reading specific
            elif q.get('type') == 'reading':
                if 'passage' not in q or not q['passage']:
                    issues.append("Missing 'passage'")
                if 'question' not in q or not q['question']:
                    issues.append("Missing 'question'")
                if 'answers' not in q or not q['answers']:
                    issues.append("Missing 'answers'")
                if 'wrong_answers' not in q or len(q['wrong_answers']) != 3:
                    issues.append("Missing exactly 3 wrong_answers")

            # Check explanation
            if 'explanation' not in q:
                issues.append("Missing 'explanation'")
            elif not isinstance(q['explanation'], dict):
                issues.append("'explanation' must be an object (en/ja)")
            else:
                if 'ja' not in q['explanation'] or not q['explanation']['ja']:
                    issues.append("Missing 'explanation.ja'")

            if issues:
                bad_questions += 1
                print(f"⚠️ {os.path.basename(filepath)} - Question '{q.get('id', i)}' has issues: {', '.join(issues)}")

        return total_questions, bad_questions

    except Exception as e:
        print(f"❌ Error processing {os.path.basename(filepath)}: {e}")
        return 0, 0


def main():
    print("=" * 50)
    print("🔍 Validating N1 Data Files")
    print("=" * 50)

    files_to_check = [
        "questions_n1_yojijukugo.js",
        "questions_n1_context_nouns.js",
        "questions_n1_context_verbs.js",
        "questions_n1_context_adj.js",
        "questions_n1_particles_v2.js",
        "questions_n1_context_vocab_v2.js",
        "questions_n1_grammar_dist_v2.js",
        "questions_n1_conjugations_v2.js",
        "questions_n1_syntax_v2.js",
        "questions_n1_greetings_v2.js",
        "questions_n1_reading_v2.js"
    ]

    total_q = 0
    total_bad = 0

    for f in files_to_check:
        filepath = os.path.join(DATA_DIR, f)
        if os.path.exists(filepath):
            tot, bad = validate_file(filepath)
            total_q += tot
            total_bad += bad
        else:
            print(f"⏭️  Skipping {f} (not found)")

    print("-" * 50)
    if total_bad == 0:
        print(f"✅ All {total_q} questions passed validation! No bad questions found.")
    else:
        print(f"❌ Found {total_bad} bad questions out of {total_q} total.")


if __name__ == "__main__":
    main()
