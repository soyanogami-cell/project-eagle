import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace(
    "'じゅうねん たつと ともだちの かおは わからなくなる ので さびしい'",
    "'10ねん たつと ともだちの かおは わからなくなる ので さびしい'"
)
text = text.replace(
    "'じゅうねん たつと ともだちの かおは わからなくなるので さびしい'",
    "'10ねん たつと ともだちの かおは わからなくなるので さびしい'"
)

text = text.replace(
    "'いそがしい じかんたいに はたらかなかった から'",
    "'いそがしい じかんたいに はたらかなくなった から'"
)

text = text.replace(
    "'いちにちを はじめる ために かかせない たいせつな しゅうかん'",
    "'1にちを はじめる ために かかせない たいせつな しゅうかん'"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Short option rubys updated.")
