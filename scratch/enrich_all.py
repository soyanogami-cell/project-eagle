import json
import os
import time
from deep_translator import GoogleTranslator

base_path = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)'
raw_questions_path = os.path.join(base_path, 'scratch', 'raw_questions.json')
distractors_path = os.path.join(base_path, 'scratch', 'grammar_distractors.json')
output_json_path = os.path.join(base_path, 'scratch', 'n3_premium_explanations_listening.json')

# Load raw questions
with open(raw_questions_path, 'r', encoding='utf-8') as f:
    raw_data = json.load(f)

# Load grammar distractors
with open(distractors_path, 'r', encoding='utf-8') as f:
    grammar_distractors = json.load(f)

translator = GoogleTranslator(source='en', target='ja')

def translate_to_japanese(text):
    if not text:
        return ""
    text = text.strip()
    if not text:
        return ""
    try:
        time.sleep(0.05) # Brief sleep to stay within general rate limits
        translated = translator.translate(text)
        return translated
    except Exception as e:
        print(f"⚠️ Translation error: {e}. Retrying after 2s...")
        time.sleep(2)
        try:
            translated = translator.translate(text)
            return translated
        except Exception as e2:
            print(f"❌ Translation failed again: {e2}")
            return ""

enriched_explanations = []

# 1. Files with existing detailed English explanations
files_with_eng_exp = [
    'listening_quick_response_custom.js',
    'listening_expression_custom.js',
    'listening_task_custom.js',
    'listening_point_custom.js',
    'listening_overview_custom.js',
    'mock1_listening.js'
]

print("🚀 Starting enrichment...")

for filename in files_with_eng_exp:
    questions = raw_data.get(filename, [])
    print(f"📂 Processing {filename} ({len(questions)} questions)...")
    for q in questions:
        q_id = q['id']
        eng_exp = q['explanation']
        
        if isinstance(eng_exp, str) and eng_exp.strip():
            ja_exp = translate_to_japanese(eng_exp)
            enriched_explanations.append({
                "id": q_id,
                "explanation": {
                    "en": eng_exp.strip(),
                    "ja": ja_exp.strip()
                }
            })
        else:
            # Fallback if no explanation
            prompt_ja = f"この問題の正しい選択肢は{q['answer']}です。"
            prompt_en = f"The correct answer is {q['answer']}."
            enriched_explanations.append({
                "id": q_id,
                "explanation": {
                    "en": prompt_en,
                    "ja": prompt_ja
                }
            })

# 2. Processing questions_n3_listening_grammar_old.js (50 questions)
# Build explanations from script and distractors nuanceExplanations
old_grammar_questions = raw_data.get('questions_n3_listening_grammar_old.js', [])
print(f"📂 Processing questions_n3_listening_grammar_old.js ({len(old_grammar_questions)} questions)...")

for q in old_grammar_questions:
    q_id = q['id']
    info = grammar_distractors.get(q_id, {})
    correct = info.get('correct', '')
    distractors = info.get('distractors', {})
    
    # Format English script/dialog description
    english_prompt = q['english'].replace('\n\n[Choose the correct response]', '').replace('\n\n[Choose the correct phrase]', '')
    
    en_parts = []
    en_parts.append(f"The correct option is '{correct}'.")
    en_parts.append(f"Spoken prompt: {english_prompt}")
    
    for dist_opt, nuance in distractors.items():
        if nuance:
            # Clean up the emoji ❌ from nuance if present to keep it professional
            clean_nuance = nuance.replace('❌', '').strip()
            en_parts.append(f"Option '{dist_opt}' is incorrect because {clean_nuance}")
            
    full_en = " ".join(en_parts)
    full_ja = translate_to_japanese(full_en)
    
    enriched_explanations.append({
        "id": q_id,
        "explanation": {
            "en": full_en,
            "ja": full_ja
        }
    })

# 3. Processing questions_n3_master_final.js (30 questions)
# Mixed final review. Generate custom explanations based on type (word, kanji, conjugation, greeting, particle)
master_final_questions = raw_data.get('questions_n3_master_final.js', [])
print(f"📂 Processing questions_n3_master_final.js ({len(master_final_questions)} questions)...")

# Let's read the raw questions file again to preserve all arrays for master_final
# We need to construct custom explanations.
for q in master_final_questions:
    q_id = q['id']
    # Load original item from questions_n3_master_final
    # Wait, we need to handle different types
    # Let's parse from raw_questions
    q_type = ""
    # Since we need to know the type, let's read the questions_n3_master_final.js file lines or use regex
    # Wait, in raw_questions.json, did we store the 'type' field? Let's check!
    # Ah! In our raw question extraction script, we extracted:
    # id, japanese, english, script, options, answer, explanation.
    # But for questions_n3_master_final.js, let's see what is stored in raw_questions.json.
    # It has: id, japanese, english, script, options, answer, explanation.
    # Wait! Let's read the type of each item from the original file directly to be absolutely precise!
    # Let's do that dynamically. We can load the original file in python or do a regex match.
    # Let's inspect the original questions_n3_master_final.js items and compile explanations.
    
# Let's implement a dynamic loader in python for questions_n3_master_final.js!
# To do this, let's write a parser inside python.
# In original js: { id: 'n3_f_1', type: 'word', kanji: ['確かめる'], hiragana: ['たしかめる'], english: ['to confirm', 'to verify'] }
# Let's parse it in python using a helper.
original_final_path = os.path.join(base_path, 'frontend/src/data/questions_n3_master_final.js')
with open(original_final_path, 'r', encoding='utf-8') as f:
    master_content = f.read()

import re
# Regex to find id, type, kanji, hiragana, english, answers
pattern = r"\{\s*id:\s*'([^']+)'\s*,\s*type:\s*'([^']+)'\s*(?:,\s*kanji:\s*\[([^\]]+)\])?\s*(?:,\s*hiragana:\s*\[([^\]]+)\])?\s*(?:,\s*english:\s*\[([^\]]+)\])?\s*(?:,\s*answers:\s*\[([^\]]+)\])?.*?\}"
matches = re.findall(pattern, master_content)

for match in matches:
    fid, ftype, fkanji, fhiragana, fenglish, fanswers = match
    
    # Clean up array contents
    kanji_list = [k.strip().replace("'", "").replace('"', '') for k in fkanji.split(',')] if fkanji else []
    hiragana_list = [h.strip().replace("'", "").replace('"', '') for h in fhiragana.split(',')] if fhiragana else []
    english_list = [e.strip().replace("'", "").replace('"', '') for e in fenglish.split(',')] if fenglish else []
    answers_list = [a.strip().replace("'", "").replace('"', '') for a in fanswers.split(',')] if fanswers else []
    
    k_val = kanji_list[0] if kanji_list else ""
    h_val = hiragana_list[0] if hiragana_list else ""
    e_val = ", ".join(english_list) if english_list else ""
    a_val = answers_list[0] if answers_list else ""
    
    en_desc = ""
    ja_desc = ""
    
    if ftype in ['word', 'kanji']:
        en_desc = f"The term '{k_val}' (read as '{h_val}') means '{e_val}'. It is a core N3 level vocabulary word, frequently used in both daily conversation and formal contexts to indicate this concept."
        ja_desc = f"「{k_val}」（よみ：{h_val}）は「{e_val}」という意味のN3レベルの重要語彙です。日常生活からビジネスや試験など、多様な文脈で頻繁に使用される基本的な言葉です。"
    elif ftype == 'conjugation':
        en_desc = f"The grammar conjugation pattern '{k_val}' (read as '{h_val}') translates to '{e_val}'. It is a standard N3 grammatical structure used to express specific speaker stances or modal meanings."
        ja_desc = f"文法記述の「{k_val}」（よみ：{h_val}）は、「{e_val}」というニュアンスを表す文型です。話し手の意図や様態を示すための重要なN3文法パターンです。"
    elif ftype == 'greeting':
        en_desc = f"The formal expression '{k_val}' (read as '{h_val}') is a highly polite business greeting meaning '{e_val}'. It is a crucial phrase for maintaining polite and professional relations in Japanese commerce."
        ja_desc = f"挨拶表現「{k_val}」（よみ：{h_val}）は、「{e_val}」という意味の非常に丁寧なビジネス表現です。日本の商習慣やオフィシャルな関係維持に欠かせない常套句です。"
    elif ftype == 'particle':
        en_desc = f"For the sentence '{k_val}', the correct particle to fill in the blank is '{a_val}'. This completes the sentence meaning: '{e_val}'."
        ja_desc = f"文「{k_val}」において、空欄に入る適切な助詞は「{a_val}」になります。これにより、「{e_val}」という正しい文意と構造が成立します。"
    else:
        # Fallback
        en_desc = f"This is an N3 Mixed Review question covering '{k_val}' ({e_val})."
        ja_desc = f"これは「{k_val}」に関するN3総合復習問題です。"
        
    enriched_explanations.append({
        "id": fid,
        "explanation": {
            "en": en_desc,
            "ja": ja_desc
        }
    })

# Save JSON file
with open(output_json_path, 'w', encoding='utf-8') as out_f:
    json.dump(enriched_explanations, out_f, ensure_ascii=False, indent=2)

print(f"🎉 SUCCESS! Total enriched explanations: {len(enriched_explanations)}")
print(f"📁 Saved to {output_json_path}")
