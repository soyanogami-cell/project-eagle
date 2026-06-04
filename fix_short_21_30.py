import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Q25
text = text.replace(
    "evidence_highlight: '今は寝る1時間前から本を読むようにしたら、ぐっすり眠れるようになった。'",
    "evidence_highlight: [\n      '寝る前にスマートフォンを見ないようにしている。',\n      '今は寝る1時間前から本を読むようにしたら、ぐっすり眠れるようになった。'\n    ]"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Short 21-30 highlights updated.")
