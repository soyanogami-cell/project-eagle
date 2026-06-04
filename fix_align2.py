import re

files = [
    './frontend/src/data/questions_n3_reading_info.js',
]

replacements = {
    "いち,はち00": "1,800",
    "いち,よん00": "1,400",
    "いち,000": "1,000",
    "きゅう00": "900",
    "いち,に00": "1,200",
    "に0:00": "20:00",
    "いち,さん00": "1,300",
    "ろく〇さい": "60さい",
    "いち,いち00": "1,100",
    "いちはちさい": "18さい",
    "きゅう,はち00": "9,800",
    "ろく,500": "6,500",
    "ご,はち00": "5,800",
    "なな:00": "7:00",
    "にさん:00": "23:00",
    "にいち:00": "21:00",
    "にゅうかいきん": "にゅうかいきん",
    "げつがくいち,000": "げつがく1,000",
    "にかい": "2かい", # Wait, we must be careful with にかい. "にかい" could mean "二階" or "二回". In passage it is "2回/2階".
    "に5,000えん": "25,000えん",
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
