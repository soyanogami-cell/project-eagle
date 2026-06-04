import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r') as f:
    content = f.read()

# Task 7: Passage G
content = content.replace('ひてい', 'にってい') # 日程 -> にってい
content = content.replace('10つき20ひ', 'じゅうがつはつか') # 10月20日 -> 10がつ20か (wait, 20日ははつか)
content = content.replace('10がつ10か（すい）', 'じゅうがつとおか（すい）') 
content = content.replace('ひこうのこうよう', 'にっこうのこうよう') # 日光 -> にっこう
content = content.replace('あつあ', 'しゅうごう') # 集合 -> しゅうごう
content = content.replace('ひるしょくか', 'ちゅうしょくだい') # 昼食代 -> ちゅうしょくだい
content = content.replace('ひるしょく', 'ちゅうしょく') # 昼食 -> ちゅうしょく
content = content.replace('おんせんか', 'おんせんだい') # 温泉代 -> おんせんだい
content = content.replace('さいすくさいこうにんずう', 'さいしょうさいこうにんずう') # 最少催行人数 -> さいしょうさいこうにんずう
content = content.replace('3ひまえ', '3っかまえ') # 3日前 -> みっかまえ

# Task 8: Passage H
content = content.replace('かんとり', 'まどり') # 間取り -> まどり
content = content.replace('2かつきふん', '2かげつぶん') # 2か月分 -> 2かげつぶん
content = content.replace('1かつきふん', '1かげつぶん')
content = content.replace('もよえき', 'もよりえき') # 最寄駅 -> もよりえき
content = content.replace('2ひとにゅうきょか', 'ふたりにゅうきょか') # 2人入居可 -> ふたりにゅうきょか
content = content.replace('5つき1ひ', '5がつついたち') # 5月1日 -> ごがつついたち
content = content.replace('ほしょうひと', 'ほしょうにん') # 保証人 -> ほしょうにん

# Task 9: Passage I
content = content.replace('さんべつコース', 'レベルべつコース') # 産別 -> レベルべつ (Assuming translation error from レベル別)
content = content.replace('さいおお4めい', 'さいだい4めい') # 最大 -> さいだい
content = content.replace('さいおお6めい', 'さいだい6めい')
content = content.replace('なかこくご', 'ちゅうごくご') # 中国語 -> ちゅうごくご
content = content.replace('はいまなきん', 'にゅうがくきん') # 入学金 -> にゅうがくきん
content = content.replace('まえひまでに', 'ぜんじつまでに') # 前日までに -> ぜんじつまでに

# Task 10: Passage J
content = content.replace('そだいゴミ', 'そだいゴミ') # 粗大 -> そだい (correct)
content = content.replace('ことまえもうしこみせい', 'じぜんもうしこみせい') # 事前申込制 -> じぜんもうしこみせい
content = content.replace('いちてんにつき', 'いってんにつき') # 一点につき -> いってんにつき
content = content.replace('つうじょうつうり', 'つうじょうどおり') # 通常通り -> つうじょうどおり

# Also fix the original text in Passage I: 産別 -> レベル別
content = content.replace('産別コース', 'レベル別コース')

with open(filepath, 'w') as f:
    f.write(content)

print("Tasks 7-10 applied.")
