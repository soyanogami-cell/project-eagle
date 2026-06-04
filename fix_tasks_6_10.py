import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r') as f:
    text = f.read()

# Q22: '1年で最も幸せだと感じる'
text = text.replace('いちねんでもっともしあわせだ', '1ねんでもっともしあわせだ')
text = text.replace('いちねん で もっとも しあわせ だ', '1ねん で もっとも しあわせ だ')

# Q25: '寝る1時間前から'
text = text.replace('いちじかんまえから', '1じかんまえから')

# Q26: '1日のスタートだ', 'この5分間だけは', '1日が始まらない'
text = text.replace('いちにちのすたーとだ', '1にちのすたーとだ')
text = text.replace('ごふんかんだけは', '5ふんかんだけは')
text = text.replace('いちにちがはじまらない', '1にちがはじまらない')

# Q37: '1日中いても', 'Wi-Fiも無料で使える'
text = text.replace('いちにちじゅういても', '1にちじゅういても')
# For Wi-Fi: Base text uses Wi-Fi. Furi script thinks 'W', 'i', '-', 'F', 'i' are all non-kanji.
# Thus pronunciation must have Wi-Fi exactly! Base has 'Wi-Fi'.
# So 'わいふぁいも' -> 'Wi-Fiも'
text = text.replace('わいふぁいもむりょうでつかえる', 'Wi-Fiもむりょうでつかえる')

# Q40: Typo in pronunciation: 'というこことがあるてんだ'
text = text.replace('というこことがあるてんだ', 'ということがあるてんだ')

with open(filepath, 'w') as f:
    f.write(text)

print("Tasks 6-10 applied.")
