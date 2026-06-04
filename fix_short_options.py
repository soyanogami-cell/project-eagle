import re

filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# n3_r4_06
text = text.replace(
    "wrong_answer_pronunciations: ['じゅうねん たつと ともだちの かおは わからなく なるので さびしい'",
    "wrong_answer_pronunciations: ['10ねん たつと ともだちの かおは わからなく なるので さびしい'"
)

# n3_r4_08
text = text.replace(
    "'でんしゃで どうがを みるのが いちばん たのしい じかんの すごしかただ'",
    "'でんしゃで どうがを みるのが 1ばん たのしい じかんの すごしかただ'"
)

# n3_r4_23
text = text.replace(
    "'いそがしい じかんたいに はたらかなかった から'",
    "'いそがしい じかんたいに はたらかなくなった から'"
)

# n3_r4_26
text = text.replace(
    "answer_pronunciations: ['いちにちを はじめる ために かかせない たいせつな しゅうかん']",
    "answer_pronunciations: ['1にちを はじめる ために かかせない たいせつな しゅうかん']"
)

# n3_r4_40
text = text.replace(
    "answer_pronunciations: ['あいてに てまを かけて もうしわけない きもちが あるから']",
    "answer_pronunciations: ['あいてに てまを かけて もうしわけないという きもちが あるから']"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Short option rubys updated.")
