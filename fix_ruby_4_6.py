import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r') as f:
    content = f.read()

# Task 4: Passage D
content = content.replace('えいぎょうじかんなか', 'えいぎょうじかんちゅう') # 営業時間中 -> えいぎょうじかんちゅう
content = content.replace('へいひ', 'へいじつ') # 平日 -> へいじつ
content = content.replace('どひしゅく：', 'どにちしゅく：') # 土日祝 -> どにちしゅく
content = content.replace('りようするばあ、', 'りようするばあい、') # する場合 -> するばあい (There was a typo 'ばあ' in passage D: りようするばあ、べつと)

# Task 5: Passage E
content = content.replace('なかおうこうえん', 'ちゅうおうこうえん') # 中央公園 -> ちゅうおうこうえん
content = content.replace('ちゅういことこう', 'ちゅういじこう') # 注意事項 -> ちゅういじこう
content = content.replace('しょみちたいけん', 'しょどうたいけん') # 書道体験 -> しょどうたいけん
content = content.replace('ひとき', 'にちじ') # 日時 -> にちじ
content = content.replace('うてんのばあは', 'うてんのばあいは') # 雨天の場合は -> うてんのばあいは (Wait, original says うてんのばあは)
content = content.replace('おりかみ', 'おりがみ') # 折り紙 -> おりがみ
content = content.replace('ことまえよやく', 'じぜんよやく') # 事前予約 -> じぜんよやく

# Task 6: Passage F
# (Checked beforehand, passages F seems mostly fine since we fixed it earlier: ごまえ->ごぜん, みなが->しんちょう, うつじかん->うけつけじかん)
# Just looking up passage F in previous text:
# 6がつ10か（か）～7がつ15にち（か） -> Maybe 10日はとおか？ Let's change it.
content = content.replace('6がつ10か（か）', '6がつとおか（か）')
content = content.replace('15にち', 'じゅうごにち')
# よやくふよう -> よやくふよう (ok)
# いのけんさは -> いのけんさは (ok)

with open(filepath, 'w') as f:
    f.write(content)

print("Tasks 4-6 applied.")
