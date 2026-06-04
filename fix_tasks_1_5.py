import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r') as f:
    text = f.read()

# Q02
text = text.replace('まいあさろくじにおきて', 'まいあさ6じにおきて')
text = text.replace('まいあさ ろくじに おきる', 'まいあさ 6じに おきる')

# Q07
text = text.replace('さん10ぷんもまたされた', '30ぷんもまたされた')
text = text.replace('さん10ぷん まったが', '30ぷん まったが')

# Q10 (5本 -> ごほん is fine, 1本もない -> いっぽん もない should be 1ぽん もない)
text = text.replace('いっぽん もないことに', '1ぽん もないことに')

# Q11 (1番の -> いちばんの should be 1ばんの)
text = text.replace('いちばんの りゆうは', '1ばんの りゆうは')

# Q12
text = text.replace('さんねんになる', '3ねんになる')
text = text.replace('いちねんはひらがなと', '1ねんはひらがなと')
text = text.replace('3ねんかんで', '3ねんかんで') # Already correct? Base: 3年間で
text = text.replace('さんねんかんで', '3ねんかんで') # Just in case
text = text.replace('いちばん むずかしかった', '1ばん むずかしかった') # Base wrong answer: 1番難しかった (Wait, check base text: Is it 1番 or 一番?)
# I will just write a function to fix specific things securely

with open(filepath, 'w') as f:
    f.write(text)

