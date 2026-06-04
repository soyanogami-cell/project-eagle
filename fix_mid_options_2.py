import re

filepath = './frontend/src/data/questions_n3_reading_mid.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# n3_r5_12
text = text.replace(
    "'ペットは じゅうねん いじょう いきる ので、わかい ひと だけが かった ほうが いい'",
    "'ペットは 10ねん いじょう いきる ので、わかい ひと だけが かった ほうが いい'"
)

# n3_r5_18 (Remove comma)
text = text.replace(
    "'いちど うすれた「もったいない」の せいしんが、かんきょうもんだいを つうじて ふたたび ちゅうもく されている'",
    "'いちど うすれた「もったいない」の せいしんが かんきょうもんだいを つうじて ふたたび ちゅうもく されている'"
)

# n3_r5_21
text = text.replace(
    "'テレワークは やめて ぜんいんが まいにち しゅっしゃ する べきだ'",
    "'テレワークは やめて ぜんいんが まいにち しゅっしゃ すべきだ'"
)
text = text.replace(
    "'テレワークは こそだてちゅうの ひと だけが りよう する べきだ'",
    "'テレワークは こそだてちゅうの ひと だけが りよう すべきだ'"
)

# n3_r5_24
text = text.replace(
    "'ゲームは こどもに あくえいきょう なので すべて きんし する べきだ'",
    "'ゲームは こどもに あくえいきょう なので すべて きんし すべきだ'"
)

# n3_r5_27
text = text.replace(
    "'げんきんも のこしつつ、じょじょに キャッシュレスに いこう する べきだ'",
    "'げんきんも のこしつつ、じょじょに キャッシュレスに いこう すべきだ'"
)
text = text.replace(
    "'げんきんは ふべん なので、すぐに すべて キャッシュレスに する べきだ'",
    "'げんきんは ふべん なので、すぐに すべて キャッシュレスに すべきだ'"
)

# n3_r5_30
text = text.replace(
    "'ボランティアは ぎむかして ぜんいんが さんか する べきだ'",
    "'ボランティアは ぎむかして ぜんいんが さんか すべきだ'"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Mid option rubys updated.")
