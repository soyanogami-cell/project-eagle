import glob

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js'
]

replacements = {
    "じゅうねんぶり": "10ねんぶり",
    "にじゅうまんえん": "20まんえん",
    "じゅうねんいじょう": "10ねんいじょう",
    "さんじゅう%": "30%",
}

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)

    if content != new_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
