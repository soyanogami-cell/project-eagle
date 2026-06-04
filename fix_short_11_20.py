import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Q12
text = text.replace(
    "evidence_highlight: 'あの時あきらめなくてよかったと心から思う。'",
    "evidence_highlight: [\n      '自分の成長を感じている。',\n      'あの時あきらめなくてよかったと心から思う。'\n    ]"
)

# Q18
text = text.replace(
    "evidence_highlight: 'いつも出発の前日になって慌てて準備を始める。'",
    "evidence_highlight: [\n      '旅行は好きだが、計画を立てるのは苦手だ。',\n      'いつも出発の前日になって慌てて準備を始める。'\n    ]"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Short 11-20 highlights updated.")
