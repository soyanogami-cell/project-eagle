import re
import json

def num_to_kanji(match):
    num_str = match.group()
    # Simple mapping for individual digits
    kanji_digits = str.maketrans('0123456789', '〇一二三四五六七八九')
    return num_str.translate(kanji_digits)

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find passage: ... and replace numbers inside it
    # We must only replace inside passage: '...'
    def replace_in_passage(match):
        passage_content = match.group(1)
        # Convert digits to kanji
        new_passage = re.sub(r'\d+', num_to_kanji, passage_content)
        return "passage: '" + new_passage + "',"
    
    new_content = re.sub(r"passage:\s*'([^']+)',", replace_in_passage, content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)

print("Converted digits to kanji in all passages.")
