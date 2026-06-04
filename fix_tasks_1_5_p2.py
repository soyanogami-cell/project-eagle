filepath = './frontend/src/data/questions_n3_reading_short.js'
with open(filepath, 'r') as f:
    text = f.read()

# Q13: '毎日30分のウォーキングを欠かさない' vs 'まいにちさん10ぷんのうぉーきんぐをかかさない'
text = text.replace('まいにちさん10ぷんの', 'まいにち30ぷんの')
text = text.replace('まいにち 30ふん あるかなければならない', 'まいにち 30ぷん あるかなければならない')

# Q19: '「午後3時以降はカフェインを取らないように」と言われた' vs '「ごごさんじいこうはかふぇいんをとらないように」といわれた'
text = text.replace('ごごさんじいこう', 'ごご3じいこう')
text = text.replace('ごご さんじ いこう', 'ごご 3じ いこう')

with open(filepath, 'w') as f:
    f.write(text)
