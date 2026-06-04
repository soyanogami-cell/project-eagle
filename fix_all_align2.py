import glob

files = [
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_short.js'
]

replacements = {
    # n3_r6_02, 03, 04
    "やくいちまんかいの": "やく1まんかいの",
    "いちまんとおりみつけたのだ": "1まんとおりみつけたのだ",
    
    # n3_r6_09, 10, 11, 12
    "いちかつきに": "1かげつに",
    "いちさつも": "1さつも",
    "いちひ10ふん": "1にち10ふん",

    # n3_r7_01, 02
    "ごまえいち〇とき〜ごごごとき": "ごぜん10じ〜ごご5じ",

    # n3_r7_03, 04
    "はち,000えん": "8,000えん",

    # n3_r7_05, 06
    "おとな（おおがくせいいじょう）：1,800えん": "おとな（だいがくせいいじょう）：1,800えん",
    "ようじ（さんさいいじょう）：900えん": "ようじ（3さいいじょう）：900えん",
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    if content != new_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for filepath in files:
    process_file(filepath)
