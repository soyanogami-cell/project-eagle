import re
import glob

files = glob.glob('./frontend/src/data/questions_n3_reading_*.js')

kanji_to_num = {
    '〇': '0', '一': '1', '二': '2', '三': '3', '四': '4',
    '五': '5', '六': '6', '七': '7', '八': '8', '九': '9'
}

def to_ascii(match):
    s = match.group(0)
    ans = ""
    for char in s:
        ans += kanji_to_num.get(char, char)
    return ans

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    patterns = [
        # Match digits followed by specific units (adding 時, 冊, 週間, 階建)
        r'[一二三四五六七八九〇]+(年|月|日|円|名|号室|歳|階|万円|万|回|分|時|冊|週間|丁|番|号)',
        # Slash format e.g. 一二/二九
        r'[一二三四五六七八九〇]+/[一二三四五六七八九〇]+',
        # Contains multiple zeros or combo that is definitely a number (e.g. 〇〇)
        r'[一二三四五六七八九〇]*〇〇+[一二三四五六七八九〇]*',
        # Sequences of numbers attached to 〜 or :
        r'[一二三四五六七八九〇]+[〜:~]',
        r'[〜:~][一二三四五六七八九〇]+',
    ]

    new_content = content
    for p in patterns:
        new_content = re.sub(p, to_ascii, new_content)

    if content != new_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
    else:
        print(f"No changes for {filepath}")

for filepath in files:
    process_file(filepath)
