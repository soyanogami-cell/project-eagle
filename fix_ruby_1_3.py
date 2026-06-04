import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r') as f:
    content = f.read()

# Task 1: Passage A
content = content.replace('どひしゅくじつ', 'どにちしゅくじつ') # 土日祝日
content = content.replace('しょうがくせいいか', 'しょうがくせいいか') # This is actually correct. Wait, passage A has 小学生以下. The user reported 小中学生 as ちいなかがくせい.
# Wait, let's look at Passage A: 
# ・がくせい（ちゅうがくせい・こうこうせい） : this is fine.
# ・こども（しょうがくせいいか）: this is fine.
# どひしゅくじつ -> どにちしゅくじつ
content = content.replace('どひしゅくじつ', 'どにちしゅくじつ')

# Task 2: Passage B
content = content.replace('しょめて', 'はじめて') # 初めて -> はじめて
content = content.replace('やすこころ', 'あんしん') # 安心 -> あんしん
content = content.replace('つきあやま', 'げっしゃ') # 月謝 -> げっしゃ
content = content.replace('いち8:00', '18:00') # 一8:00 -> 18:00
content = content.replace('ことまえに', 'じぜんに') # 事前に -> じぜんに

# Task 3: Passage C
content = content.replace('ちいなかがくせい', 'しょうちゅうがくせい') # 小中学生 -> しょうちゅうがくせい
content = content.replace('のあえい', 'のじょうえい') # の上映 -> のじょうえい (20:00以降の上映 -> 20:00いこうのじょうえい)

with open(filepath, 'w') as f:
    f.write(content)

print("Tasks 1-3 applied.")
