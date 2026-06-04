import re

filepath = './frontend/src/data/questions_n3_reading_mid.js'
with open(filepath, 'r') as f:
    text = f.read()

# Passage B: 600万トン
text = text.replace('やくろっぴゃくまんとん', 'やく600まんとん')

# Passage C: 30分
text = text.replace('さん10ぷんじてんしゃに', '30ぷんじてんしゃに')

# Passage F: MOTTAINAI, ワンガリ・マータイ
text = text.replace('わんがりまーたい', 'わんがり・まーたい')
text = text.replace('「もったいない」はこくさいてきにも', '「MOTTAINAI」はこくさいてきにも')

# Passage J: 65歳以上, 30%
text = text.replace('65さいいじょう', '65さいいじょう') # Wait, test_furigana failed on 65さいいじょう? 
# Ah, base has '65歳以上の人口が全体の約30%を'. pronunciation has '65さいいじょうのじんこうがぜんたいのやくさんじゅっぱーせんとを'.
# 'さんじゅっぱーせんと' -> '30%'. Wait! base: '30%', pronunciation: '30パーセント'? If percentage is in base as '%', it must be in pronunciation as well so it aligns!
# Let's replace 'さんじゅっぱーせんと' -> '30%'
text = text.replace('さんじゅっぱーせんと', '30%')

# Check other numbers in Mid-length
# 20万円 (passage D) -> 'ねんかんで20まんえん' -> wait, let's check passage D pronunciation
# base: 20万円以上, pron: 20まんえんいじょう. So this one was fine!

# 10年以上 (passage D) -> base: 10年以上. pron: '10ねんいじょう' -> wait, test_furigana didn't fail on passage D. But check Q1/Q2/Q3 pronunciation fields!
# Q1 wrong answers: 'じゅうねん いじょう せわを つづける' -> base: '10年以上' (wait, base wrong answer: 10年以上). pron: じゅうねん. This WILL fail alignment!
text = text.replace('じゅうねん いじょう せわを', '10ねん いじょう せわを')

# Q10 (Passage J) base wrong answer Q1: 'ぜんたいの じゅっぱーせんと しか' -> replacing 10%
text = text.replace('ぜんたいの じゅっぱーせんと しか', 'ぜんたいの 10% しか')

# Passage A answers: 'サービスする こと' etc.
text = text.replace('てーぶる', 'テーブル') # For katakana ? No, we are using hiragana for pronunciation. But Katakana words are automatically passed through if not kanji. Wait, 'てーぶる' in pronunciation will render as 'テーブル' if base has katakana.
# Wait, QuizView renders the base text and puts pronunciation as ruby ON KANJI. Non-kanji base text is rendered as is (e.g. katakana).
# The pronunciation string must match hiragana for matching algorithm, it's fine if it's hiragana.

with open(filepath, 'w') as f:
    f.write(text)

print("Mid length fixes applied.")
