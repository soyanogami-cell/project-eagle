import re

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # \u二〇三b -> \u203b
    new_content = content.replace(r'\u二〇三b', r'\u203b')
    new_content = new_content.replace(r'\u二〇〇b', r'\u200b') # Just in case

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)

