import re

with open('./frontend/src/data/questions_n3_reading_info.js', 'r', encoding='utf-8') as f:
    content = f.read()

fixes = {
    '六つき一〇日': '6がつ10か',
    '七つき一五日': '7がつ15にち',
    '一〇つき二〇日': '10がつ20か',
    '一〇つき一〇日': '10がつ10か',
    'さいだいよんめい': 'さいだい4めい',
    'さいだいろくめい': 'さいだい6めい',
    # check others
    '一〇月二〇日': '10がつ20か'
}

for old, new in fixes.items():
    content = content.replace(old, new)


with open('./frontend/src/data/questions_n3_reading_info.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed remaining pron anchors")
