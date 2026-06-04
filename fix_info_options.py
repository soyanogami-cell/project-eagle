import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Fix Q1: 5さつ instead of ごさつ
text = text.replace("answer_pronunciations: ['ごさつ']", "answer_pronunciations: ['5さつ']")
text = text.replace("wrong_answer_pronunciations: ['さんさつ', 'じゅっさつ', 'にさつ']", "wrong_answer_pronunciations: ['3さつ', '10さつ', '2さつ']")

# Fix Q2: DVD and CD
text = text.replace(
    "answer_pronunciations: ['ほんの よやくは できるが、ディーブイディーと シーディーの よやくは できない']",
    "answer_pronunciations: ['ほんの よやくは できるが、DVDと CDの よやくは できない']"
)
text = text.replace(
    "wrong_answer_pronunciations: ['としょカードが なくても だれでも すぐに りよう できる', 'ほんも ディーブイディーも シーディーも すべて よやく できる', 'インターネットよやくは らいねんの 4がつ から はじまる']",
    "wrong_answer_pronunciations: ['としょカードが なくても だれでも すぐに りよう できる', 'ほんも DVDも CDも すべて よやく できる', 'インターネットよやくは らいねんの 4がつ から はじまる']"
)

# Fix Q3: 8,000えん instead of はっせんえん
text = text.replace("answer_pronunciations: ['はっせんえん']", "answer_pronunciations: ['8,000えん']")
text = text.replace(
    "wrong_answer_pronunciations: ['いちまんえん', 'はっせんごひゃくえん', 'いちまんごひゃくえん']",
    "wrong_answer_pronunciations: ['10,000えん', '8,500えん', '10,500えん']"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Info option rubys updated.")
