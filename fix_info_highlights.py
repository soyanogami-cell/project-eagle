import re
import json

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# I will just write a python script that does replace on specific questions.

# Q4: Cコースに1か月通うといくら？
text = text.replace(
    "evidence_highlight: '※Cコースのみ、材料費が別途500円/回かかります。'",
    "evidence_highlight: [\n      'Cコース（お菓子）：毎週日曜日 10:00〜12:00　月4回　月謝 10,000円',\n      '※Cコースのみ、材料費が別途500円/回かかります。'\n    ]"
)

# Q7: プールも使いたい場合
text = text.replace(
    "evidence_highlight: '※②③のプランでプールを利用する場合、別途 月額1,000円'",
    "evidence_highlight: [\n      '②デイタイム（平日 10:00-17:00）：6,500円',\n      '※②③のプランでプールを利用する場合、別途 月額1,000円'\n    ]"
)

# Q8: 今月中にフルタイム会員に入会
text = text.replace(
    "evidence_highlight: '※今月中に入会の方は入会金無料！'",
    "evidence_highlight: [\n      '【入会金】10,000円',\n      '①フルタイム（いつでも利用可）：9,800円',\n      '※今月中に入会の方は入会金無料！'\n    ]"
)

# Q15: アパートに入居するのに最初
# Wait, Q15 uses `evidence_highlight: '【家賃】68,000円／月\\n【管理費】5,000円／月\\n【敷金】2か月分／【礼金】1か月分'`
# It's contiguous, so leave it. BUT wait, an array is cleaner and avoids '\\n' issues.
text = text.replace(
    "evidence_highlight: '【家賃】68,000円／月\\n【管理費】5,000円／月\\n【敷金】2か月分／【礼金】1か月分'",
    "evidence_highlight: [\n      '【家賃】68,000円／月',\n      '【管理費】5,000円／月',\n      '【敷金】2か月分／【礼金】1か月分'\n    ]"
)

# Q18: 英会話グループレッスンに入学する
text = text.replace(
    "evidence_highlight: '・グループレッスン（最大4名）：月額12,000円（週1回、50分）'",
    "evidence_highlight: [\n      '・グループレッスン（最大4名）：月額12,000円（週1回、50分）',\n      '・入学金：10,000円（全コース共通）',\n      '・教材費：別途（レベルにより2,000円〜5,000円）'\n    ]"
)

# Let's fix Q2 as well for array:
text = text.replace(
    "evidence_highlight: '4月から、インターネットで本の予約ができるようになりました。\\n※利用には図書カードの登録が必要です。\\n※DVDとCDの予約はできません。'",
    "evidence_highlight: [\n      '4月から、インターネットで本の予約ができるようになりました。',\n      '※利用には図書カードの登録が必要です。',\n      '※DVDとCDの予約はできません。'\n    ]"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Info highlights updated.")
