import re

filepath = './frontend/src/data/questions_n3_reading_long.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Fix pronunciation: おもようだ -> じゅうようだ
text = text.replace("おもようだ", "じゅうようだ")

# Fix typo in answers: 恋れずに -> 恐れずに
text = text.replace("恋れずに", "恐れずに")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Long reading typos fixed.")
