import re

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace all instances of 一〇分 with 10分
    content = content.replace("一〇分", "10分")
    # Replace all instances of じゅっぷん with 10ぷん
    # Note: To be safe, we only replace 'じゅっぷん' if we find '10分' somewhere or we just globally replace it?
    # Global 'じゅっぷん' -> '10ぷん' might affect other legitimate words? No, じゅっぷん is literally 10 minutes.
    content = content.replace("じゅっぷん", "10ぷん")

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Fixed 一〇分")

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace 三〇分
    content = content.replace("三〇分", "30分")
    content = content.replace("さんじゅっぷん", "30ぷん")

    # Replace 五〇分
    content = content.replace("五〇分", "50分")
    content = content.replace("ごじゅっぷん", "50ぷん")

    # Replace 八〇歳
    content = content.replace("八〇歳", "80歳")
    content = content.replace("はちじゅっさい", "80さい")
    
    # Replace 三五歳
    content = content.replace("三五歳", "35歳")
    content = content.replace("さんじゅうごさい", "35さい")
    
    # Replace 四〇歳
    content = content.replace("四〇歳", "40歳")
    content = content.replace("よんじゅっさい", "40さい")
    
    # Replace 六五歳
    content = content.replace("六五歳", "65歳")
    content = content.replace("ろくじゅうごさい", "65さい")
    
    # Replace 二〇歳
    # Wait, 二〇歳 should be 20歳. And はたち is the pronunciation.
    content = content.replace("二〇歳", "20歳")
    # If the reading is 'はたち', we should leave it as 'はたち', but then '20' won't match 'はたち'.
    # Because 20 != はたち, formatWithFurigana will FAIL!
    # Wait! If reading is はたち, the kanji is '20歳'.
    # If we want 20歳(はたち), the pronunciation should be '20歳(はたち)' or similar? No, the base word has NO kanji in "20". It only has kanji in "歳".
    # So if `baseText` is `20歳` and `kanaText` is `はたち`, kanji match fails, so it fallback-renders `20歳`.
    # To fix this, we'd need them to match exactly.
    # What if we just leave `二〇歳`? No, "二〇歳" is quite natural. But "20歳" is better. Let's not touch 20歳 for now.

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Fixed other timings and ages")
