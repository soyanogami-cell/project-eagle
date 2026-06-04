import re

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

# Simple mapping of kanji to arabic
k_to_a = str.maketrans('〇一二三四五六七八九', '0123456789')

# We want to replace multi-kanji digit blocks and time/money signatures back to Arabic in passage.
# e.g. "一〇分" -> "10分"
# And we must also find the corresponding substring in pronunciation!

# Let's do this by iterating over blocks.
for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"(id:\s*'[^']+'[\s\S]*?passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)')", content)
    
    for full_block, passage, pronunciation in blocks:
        # Find continuous sequences of Kanji digits of length >= 2, or length 1 if near time/money markers
        k_nums = re.findall(r"[〇一二三四五六七八九]{2,}|[〇一二三四五六七八九]+(?=[：:〜〜歳円年月日分時回%％])", passage)
        # Note: sorting by length descending to replace longest first
        k_nums = sorted(list(set(k_nums)), key=len, reverse=True)
        
        if not k_nums: continue
        
        new_passage = passage
        new_pronunciation = pronunciation
        
        for kn in k_nums:
            arabic = kn.translate(k_to_a)
            # Passage replacement
            new_passage = new_passage.replace(kn, arabic)
            
            # Now how do we replace the hiragana pronunciation?
            # We simply use a mapping dictionary for the known numbers!
            # It's a heuristic but works for most N3 tests!
            h_map = {
                '10': ['じゅう', 'じゅっ', 'とお'],
                '20': ['にじゅう', 'にじゅっ', 'はたち'],
                '30': ['さんじゅう', 'さんじゅっ'],
                '40': ['よんじゅう', 'よんじゅっ'],
                '50': ['ごじゅう', 'ごじゅっ'],
                '60': ['ろくじゅう', 'ろくじゅっ'],
                '80': ['はちじゅう', 'はちじゅっ'],
                '90': ['きゅうじゅう', 'きゅうじゅっ'],
                '100': ['ひゃく', 'びゃく', 'ぴゃく'],
                '500': ['ごひゃく'],
                '1000': ['せん', 'ぜん'],
                '1200': ['せんにひゃく'],
                '2000': ['にせん'],
                '3000': ['さんぜん'],
                '4000': ['よんせん'],
                '5000': ['ごせん'],
                '6000': ['ろくせん'],
                '7000': ['ななせん'],
                '8000': ['はっせん'],
                '9000': ['きゅうせん'],
                '10000': ['いちまん'],
                '12000': ['いちまんにせん'],
                '24000': ['にまんよんせん'],
                '2013': ['にせんじゅうさん'],
                '12': ['じゅうに'],
                '13': ['じゅうさん'],
                '14': ['じゅうよん', 'じゅうし'],
                '15': ['じゅうご'],
                '16': ['じゅうろく'],
                '18': ['じゅうはち'],
                '19': ['じゅうく'],
                '21': ['にじゅういち'],
                '23': ['にじゅうさん'],
                '25': ['にじゅうご'],
                '29': ['にじゅうく'],
                '31': ['さんじゅういち'],
                '35': ['さんじゅうご'],
                '39': ['さんじゅうく'],
                '68': ['ろくじゅうはち'],
                '201': ['にひゃくいち', 'にまるいち'],
                '1': ['いち', 'いっ', 'ひと'],
                '2': ['に', 'ふた'],
                '3': ['さん', 'みっ'],
                '4': ['よん', 'よ', 'し', 'よっ'],
                '5': ['ご', 'いつ'],
                '6': ['ろく', 'ろっ', 'むっ'],
                '7': ['なな', 'しち'],
                '8': ['はち', 'はっ', 'やっ'],
                '9': ['きゅう', 'く', 'ここの'],
                '0': ['れい', 'ゼロ', 'まる']
            }
            
            # Attempt to replace hiragana with Arabic in the pronunciation string.
            # E.g., if kn is '一〇', arabic is '10', we look for 'じゅっ' or 'じゅう'
            # followed by the NEXT kanji's kana? No, just directly replace the kana chunks.
            # WAIT! Replacing 'に' with '2' globally might ruin other words like 'にほん' -> '2ほん'!
            # So ONLY do the replacement if it is adjacent to known time/money words?
            pass
            
            # Print to evaluate
            # print(f"  {kn} -> {arabic}")

