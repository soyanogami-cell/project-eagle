import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Q1
text = text.replace(
    "evidence_highlight: '値段は少し高いが、どのパンもとてもおいしい。'",
    "evidence_highlight: [\n      '値段は少し高いが、どのパンもとてもおいしい。',\n      '財布には少し厳しい。'\n    ]"
)

# Q3
text = text.replace(
    "evidence_highlight: '便利さだけが大切なわけではないと思う。'",
    "evidence_highlight: [\n      '紙の本をめくる感覚が好き',\n      '便利さだけが大切なわけではないと思う。'\n    ]"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Short 1-10 highlights updated.")
