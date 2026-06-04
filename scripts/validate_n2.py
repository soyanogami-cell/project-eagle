import os
import json
import re
import sys

DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data')

FILES_TO_CHECK = [
    'questions_n2_reading_short.js',
    'questions_n2_reading_mid.js',
    'questions_n2_reading_long.js',
    'questions_n2_reading_info.js',
    'questions_n2_context_vocab_v2.js',
    'questions_n2_grammar_distinction_v2.js',
    'questions_n2_idioms.js',
    'questions_n2_business.js',
    'questions_n2_kanji_traps.js',
    'questions_n2_adverbs.js'
]

def load_js_data(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    match = re.search(r'export const \w+ = (\[.*\]);', content, re.DOTALL)
    if not match:
        print(f"Error parsing {filepath}")
        return []
    
    try:
        return json.loads(match.group(1))
    except json.JSONDecodeError as e:
        print(f"JSON Error in {filepath}: {e}")
        return []

def check_questions():
    print("🔍 悪問チェック開始...\n" + "-"*50)
    total_q = 0
    bad_questions = []

    for filename in FILES_TO_CHECK:
        filepath = os.path.join(DATA_DIR, filename)
        if not os.path.exists(filepath):
            continue
            
        data = load_js_data(filepath)
        total_q += len(data)
        
        for q in data:
            issues = []
            
            # Common fields
            if not q.get('id'): issues.append("IDなし")
            if not q.get('answers') or len(q['answers']) == 0: issues.append("正解なし")
            if not q.get('explanation') or not q['explanation'].get('ja'): issues.append("日本語解説なし")
            
            answer = q['answers'][0] if q.get('answers') else ""
            
            # Reading specific
            if q.get('type') == 'reading':
                if not q.get('passage'): issues.append("本文なし")
                if not q.get('question'): issues.append("質問文なし")
                if not q.get('wrong_answers') or len(q['wrong_answers']) != 3: 
                    issues.append("不正解の数が3つではない")
                else:
                    wrong_answers = q['wrong_answers']
                    if answer in wrong_answers:
                        issues.append(f"正解 '{answer}' が不正解の中に含まれている")
                    if len(set(wrong_answers)) != len(wrong_answers):
                        issues.append("不正解の選択肢に重複がある")
                        
            # Vocab / Grammar / Idioms / Weakness specific
            elif q.get('type') in ['context_vocab', 'grammar_distinction']:
                if not q.get('display'): issues.append("問題文(display)なし")
                if not q.get('choices') or len(q['choices']) != 4:
                    issues.append("選択肢の数が4つではない")
                else:
                    choices = q['choices']
                    if answer not in choices:
                        issues.append(f"正解 '{answer}' が選択肢に含まれていない")
                    if len(set(choices)) != len(choices):
                        issues.append("選択肢に重複がある")

            if issues:
                bad_questions.append({
                    'file': filename,
                    'id': q.get('id', 'UNKNOWN'),
                    'issues': issues
                })

    print(f"✅ 全 {total_q} 問のチェック完了\n")
    
    if not bad_questions:
        print("🎉 悪問は見つかりませんでした！全てのデータは正常です。")
    else:
        print(f"⚠️ {len(bad_questions)} 問の悪問・不備が見つかりました:\n")
        for bad in bad_questions:
            print(f"[{bad['file']}] ID: {bad['id']}")
            for issue in bad['issues']:
                print(f"  - {issue}")

if __name__ == "__main__":
    check_questions()
