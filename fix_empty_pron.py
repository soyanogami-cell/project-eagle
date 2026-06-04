import re

files = [
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

# We pull any passage that has an empty pronunciation.
# But since they share passages, we can actually just COPY the pronunciation from the first instance that DOES have it!
# Wait! In 'test_empty.py', we saw that SOME passages NEVER had a pronunciation!
# Which ones NEVER had a pronunciation?
# Passage 3, 4, 5, 6, 12, 13,... wait, NO!
# The output for check_first_pron.py earlier said:
# Passage 0 has at least 1 (ゴミ)
# Passage 1 has at least 1 (外国語)
# Passage 2 has at least 1 (語学学校)
# Passage 3 has NO pronunciations at all! (市民健康診断)
# Passage 4 has NO pronunciations at all! (サンライトハイツ)
# Passage 5 has NO pronunciations at all! (勉強は学生の時にするもの)
# Passage 6 has NO pronunciations at all! (SNSを使っていると)
# Passage 7 has at least 1 (和食)
# Passage 8 has at least 1 (くだもの日帰りバスツアー)
# Wait, why did `check_first_pron.py` say SNS had NO pronunciations, but `check_first_pron.py` v1 said `SNS has pronunciation!`?
# Oh! v1 `check_first_pron.py` accidentally checked if 'SNS' was in ANY block that had a pronunciation. For example, "SNS" might be in a multiple-choice question string? No, `SNS` in passage D. 
# The truth is: 9 passages were fully blank. 

# Let's do string replacement for Kanji to Kana for the remaining ones.
# We will read 'missing_passages.json' which we know is now empty, so wait. We already OVERWROTE them with our badly-punctuated versions!
# Let's pull the current `pstr` and `kstr` from the file!

with open('./frontend/src/data/questions_n3_reading_long.js', 'r', encoding='utf-8') as f:
    text_long = f.read()

with open('./frontend/src/data/questions_n3_reading_info.js', 'r', encoding='utf-8') as f:
    text_info = f.read()

def get_blocks(text):
    return re.findall(r"(passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)')", text)

# For every block, let's just make 'kstr' EXACTLY 'pstr' BUT we replace the Kanji words using a dictionary!
# Because if kstr has EXACTLY the same tokens, spacing, and numbers as pstr, formatWithFurigana will NEVER mismatch length or regex!

word_map = {
    # 勉強は学生...
    '勉強': 'べんきょう', '学生': 'がくせい', '時': 'とき', '思っている': 'おもっている', '人': 'ひと', '多いかもしれない': 'おおいかもしれない',
    '実際': 'じっさい', '大人': 'おとな', '学ぶ': 'まなぶ', '仕事': 'しごと', '必要': 'ひつよう', '身': 'み', '趣味': 'しゅみ', '分野': 'ぶんや',
    '深めたり': 'ふかめたり', '人生': 'じんせい', '豊か': 'ゆたか', '最近': 'さいきん', '五歳': 'ごさい', '始めたり': 'はじめたり',
    '定年後': 'ていねんご', '大学': 'だいがく', '入ったり': 'はいったり', '遅すぎる': 'おそすぎる', '考え方': 'かんがえかた', '広がっている': 'ひろがっている',
    '講座': 'こうざ', '動画': 'どうが', '自宅': 'じたく', '専門的': 'せんもんてき', '知識': 'ちしき', '環境': 'かんきょう', '整ってきた': 'ととのってきた',
    '大切': 'たいせつ', '気持ち': 'きもち', '持ち続ける': 'もちつづける', '年齢': 'ねんれい', '関係': 'かんけい', '自体': 'じたい',
    '生活': 'せいかつ', '張り': 'はり', '与え': 'あたえ', '心': 'こころ', '若々しく': 'わかわかしく', '保つ': 'たもつ', '力': 'ちから', '思う': 'おもう',

    # SNS...
    '使っていると': 'つかっていると', '他': 'ほか', '自分': 'じぶん', '比べ': 'くらべ', '友達': 'ともだち', '食事': 'しょくじ',
    '海外旅行': 'かいがいりょこう', '出': 'で', '見ると': 'みると', '感じる': 'かんじる', '載せられている': 'のせられている', '写真': 'しゃしん',
    '投稿': 'とうこう', '一部分': 'いちぶぶん', '過ぎない': 'すぎない', '詰': 'つめ', '選んで': 'えらんで', '載せている': 'のせている',
    '異なる': 'ことなる', '数': 'かず', '気': 'き', '価値': 'かち', '他人': 'たにん', '評価': 'ひょうか', '決めて': 'きめて',
    '危険': 'きけん', '面': 'めん', '遠く': 'とおく', '保てたり': 'たもてたり', '新しい': 'あたらしい', '情報': 'じょうほう',
    '得たり': 'えたり', '中': 'なか', '世界': 'せかい', '現実': 'げんじつ', '混同': 'こんどう', '輝いている': 'かがやいている', '部分': 'ぶぶん',
    '見て落ち込む': 'みておちこむ', '日常': 'にちじょう', '小さな': 'ちいさな', '幸せ': 'しあわせ', '目': 'め', '向ける': 'むける',

    # 外国語...
    '外国語': 'がいこくご', '方法': 'ほうほう', '教科書': 'きょうかしょ', '文法': 'ぶんぽう', '映画': 'えいが', '自然': 'しぜん',
    '覚える': 'おぼえる', '毎日': 'まいにち', '10分': '10ぷん', '共通': 'きょうつう', '継続': 'けいぞく', '短期間': 'たんきかん',
    '集中的': 'しゅうちゅうてき', '忘れて': 'わすれて', '少しずつ': 'すこしずつ', '長く続けた': 'ながくつづけた', '効果的': 'こうかてき',
    '完璧': 'かんぺき', '楽しむ': 'たのしむ', '重要': 'じゅうよう', '間違える': 'まちがえる', '恐れて': 'おそれて', '話せる': 'はなせる',
    '言語学習': 'げんごがくしゅう', '一番良い': 'いちばんよい', '合った': 'あった', '見つけ': 'みつけ', '楽しみ': 'たのしみ', '続ける': 'つづける',
    '上達': 'じょうたつ', '近道': 'ちかみち',

    # 和食...
    '食文化': 'しょくぶんか', '2013年': '2013ねん', '無形文化遺産': 'むけいぶんかいさん', '登録': 'とうろく', '和食': 'わしょく',
    '呼ばれる': 'よばれる', '伝統的': 'でんとうてき', '栄養': 'えいよう', '季節': 'きせつ', '食材': 'しょくざい', '特徴': 'とくちょう',
    '食生活': 'しょくせいかつ', '大': 'おお', '変化': 'へんか', '弁当': 'べんとう', '食べる': 'たべる', '増え': 'ふえ', '家庭': 'かてい',
    '野菜': 'やさい', '魚': 'さかな', '中心': 'ちゅうしん', '作る': 'つくる', '機会': 'きかい', '減っている': 'へっている',
    '特に': 'とくに', '若い世代': 'わかいせだい', '洋食': 'ようしょく', '肉料理': 'にくりょうり', '好む': 'このむ', '傾向': 'けいこう',
    '強い': 'つよい', '一方': 'いっぽう', '人気': 'にんき', '高まっている': 'たかまっている', '世界中': 'せかいじゅう', '愛されている': 'あいされている',
    '健康': 'けんこう', '意識': 'いしき', '高い': 'たかい', '外国人': 'がいこくじん', '理想的': 'りそうてき', '誇るべき': 'ほこるべき',
    '次': 'つぎ', '伝えて': 'つたえて', '行く': 'いく',

    # ゴミ...
    '燃える': 'もえる', '毎週': 'まいしゅう', '月曜日': 'げつようび', '木曜日': 'もくようび', '出して': 'だして', '燃えない': 'もえない',
    '火曜日': 'かようび', '第一': 'だいいち', '第三': 'だいさん', '水曜日': 'すいようび', '第二': 'だいに', '第四': 'だいよん',
    '金曜日': 'きんようび', '粗大': 'そだい', '事前申込制': 'じぜんもうしこみせい', '電話': 'でんわ', '予約': 'よやく', '料金': 'りょうきん',
    '一点': 'いってん', '500円': '500えん', '貼って': 'はって', '注意': 'ちゅうい', '祝日': 'しゅくじつ', '場合': 'ばあい',
    '通常通り': 'つうじょうどおり', '収集': 'しゅうしゅう', '年末年始': 'ねんまつねんし', '休み': 'やすみ',

    # 語学学校...
    '国際語学学校': 'こくさいごがくがっこう', '産別': 'さんべつ', '案内': 'あんない', '英会話': 'えいかいわ', '最大': 'さいだい',
    '四名': 'よんめい', '月額': 'げつがく', '12,000円': '12,000えん', '週': 'しゅう', '一回': 'いっかい', '50分': '50ぷん',
    '25,000円': '25,000えん', '中国語': 'ちゅうごくご', '六名': 'ろくめい', '10,000円': '10,000えん', '入学金': 'にゅうがくきん',
    '全': 'ぜん', '教材費': 'きょうざいひ', '別途': 'べっと', '2,000円': '2,000えん', '5,000円': '5,000えん', '無料体験': 'むりょうたいけん',
    '各': 'かく', '要予約': 'ようよやく', '限り': 'かぎり', '日時': 'にちじ', '変更可': 'へんこうか', '前日': 'ぜんじつ', '連絡': 'れんらく',

    # 健康診断...
    '市民健康診断': 'しみんけんこうしんだん', '対象': 'たいしょう', '住む': 'すむ', '20歳以上': '20さいいじょう', '方': 'かた',
    '期間': 'きかん', '六月一〇日': '6がつ10か', '七月一五日': '7がつ15にち', '保健': 'ほけん', '二階': 'にかい', '検診室': 'けんしんしつ',
    '午前': 'ごぜん', '部': 'ぶ', '午後': 'ごご', '費用': 'ひよう', '無料': 'むりょう', '40歳以上': '40さいいじょう',
    '20歳': '20さい', '三九歳': '39さい', '検査内容': 'けんさないよう', '身長': 'しんちょう', '体重': 'たいじゅう', '血圧': 'けつあつ',
    '血液検査': 'けつえきけんさ', '尿検査': 'にょうけんさ', '胃': 'い', '含まれません': 'ふくまれません', '希望': 'きぼう',
    '不要': 'ふよう', '直接会場': 'ちょくせつかいじょう', '越しください': 'こしください',

    # サンライトハイツ...
    '入居者募集': 'にゅうきょしゃぼしゅう', '二〇一号室': '201ごうしつ', '間取り': 'まどり', '洋室六帖': 'ようしつろくじょう',
    '和室四': 'わしつよん', '五帖': 'ごじょう', '家賃': 'やちん', '68,000円': '68,000えん', '月': 'つき', '管理費': 'かんりひ',
    '敷金': 'しききん', '二か月分': 'にかげつぶん', '礼金': 'れいきん', '一か月分': 'いっかげつぶん', '最寄駅': 'もよりえき',
    '徒歩八分': 'とほはっぷん', '設備': 'せつび', '条件': 'じょうけん', '二人入居可': 'ふたりにゅうきょか', '楽器演奏不可': 'がっきえんそうふか',
    '入居可能日': 'にゅうきょかのうび', '五月一日': '5がつ1にち', '保証人': 'ほしょうにん', '保証会社': 'ほしょうがいしゃ', '利用': 'りよう',

    # バスツアー
    '日帰り': 'ひがえり', '日光': 'にっこう', '紅葉': 'こうよう', '温泉': 'おんせん', '楽しむ旅': 'たのしむたび', '日程': 'にってい',
    '一〇月二〇日': '10がつ20か', '集合': 'しゅうごう', '駅北口': 'えききたぐち', '出発': 'しゅっぱつ', '行程': 'こうてい',
    '東照宮': 'とうしょうぐう', '明智平': 'あけちだいら', '中禅寺': 'ちゅうぜんじ', '入浴': 'にゅうよく', '昼食': 'ちゅうしょく',
    '頃着': 'ごろちゃく', '大人': 'おとな', '6,800円': '6,800えん', '子ども': 'こども', '一二歳以下': '12さいいか',
    '4,500円': '4,500えん', '昼食代': 'ちゅうしょくだい', '温泉代': 'おんせんだい', '含む': 'ふくむ', '定員': 'ていいん',
    '四〇名': '40めい', '最少催行人数': 'さいしょうさいこうにんずう', '二〇名': '20めい', '申込期限': 'もうしこみきげん',
    '水': 'すい', '三日前': 'みっかまえ', '以降': 'いこう',

    # Extra missing...
    '段ボール': 'だんボール', '紙': 'かみ', '缶': 'かん', '駅': 'えき', '土': 'ど', '火': 'か'
}

# We go over text_long and text_info and replace 'pronunciation' strings using the word_map on the 'passage' strings.
# This ensures 100% correct length and punctuation!

def fix_content(content):
    blocks = re.findall(r"(passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)')", content)
    for full_match, pstr, kstr in blocks:
        # Check if length mismatches
        def pad(s):
            s = re.sub(r'([。、！？!?\n])', r' \1 ', s)
            s = re.sub(r'\s+', ' ', s)
            return s.strip()
        
        # Only rewrite if there's a length mismatch or if kstr has weird English spaces
        pWords = pad(pstr).split(' ')
        kWords = pad(kstr).split(' ')
        
        if len(pWords) != len(kWords):
            new_kstr = pstr
            # Sort map keys by length descending to avoid partial matches
            for k in sorted(word_map.keys(), key=len, reverse=True):
                new_kstr = new_kstr.replace(k, word_map[k])
            
            # replace the kstr inside content
            content = content.replace(f"pronunciation: '{kstr}'", f"pronunciation: '{new_kstr}'")
    return content

text_long = fix_content(text_long)
text_info = fix_content(text_info)

with open('./frontend/src/data/questions_n3_reading_long.js', 'w', encoding='utf-8') as f:
    f.write(text_long)
with open('./frontend/src/data/questions_n3_reading_info.js', 'w', encoding='utf-8') as f:
    f.write(text_info)

print("Fixed using direct mapped copying!")
