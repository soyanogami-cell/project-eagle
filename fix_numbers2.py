import re
import glob

files = glob.glob('./frontend/src/data/questions_n3_reading_*.js')

replacements = {
    "だいいち〇かい": "だい10かい",
    "に〇ひ": "20日",      # Wait, in pron it was に〇ひ(ひ)? "に〇ひ（ひ）" -> "20にち（にち）" ? Actually to align it perfectly, just use digits if the passage uses digits. 
    "いち0:00": "10:00",
    "いちに:00": "12:00",
    "いちよん:00": "14:00",
    "いちろく:00": "16:00",
    "いちなな:00": "17:00",
    "三〇%": "30%",
}

# General conversions
def kanji_num_to_ascii(match):
    kanji_to_num = {
        '〇': '0', '一': '1', '二': '2', '三': '3', '四': '4',
        '五': '5', '六': '6', '七': '7', '八': '8', '九': '9'
    }
    s = match.group(0)
    return "".join([kanji_to_num.get(c, c) for c in s])

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    # Any pattern "[二三四五六七八九]〇"
    new_content = re.sub(r'[一二三四五六七八九〇]+〇%?', kanji_num_to_ascii, new_content)
    
    if content != new_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
    else:
        print(f"No changes for {filepath}")

for filepath in files:
    process_file(filepath)
