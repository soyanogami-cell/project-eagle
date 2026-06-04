import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r') as f:
    content = f.read()

# Fix Passage F
content = content.replace('6がつとおか', '6がつ10か')
content = content.replace('7がつじゅうごにち', '7がつ15にち')

# Fix Passage G
content = content.replace('じゅうがつはつか', '10がつ20か')
content = content.replace('じゅうがつとおか', '10がつ10か')
content = content.replace('3っかまえ', '3かまえ')

# Fix Passage H
content = content.replace('ふたりにゅうきょか', '2にんにゅうきょか')
content = content.replace('5がつついたち', '5がつ1にち')
content = content.replace('おとな ふたりと こども ひとりで', 'おとな 2にんと こども 1にんで')

with open(filepath, 'w') as f:
    f.write(content)

print("Alignment fixes applied.")
