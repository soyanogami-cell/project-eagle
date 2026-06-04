// src/data/questions_english_conversation.js

export const eng_lv1_u1 = [
  // --- Phonics ---
  { id: 'eng_l1_u1_p1', display: "アルファベットの「A」の名前は？", disableAudio: true, type: 'phonics', options: ["エイ", "ア", "オ", "イー"], answers: ["エイ"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p2', display: "Apple の「A」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["アとエの中間音", "エイ", "アー", "オー"], answers: ["アとエの中間音"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p3', display: "アルファベットの「C」の名前は？", disableAudio: true, type: 'phonics', options: ["シー", "クッ", "スィー", "カー"], answers: ["シー"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p4', display: "Cat の「C」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["クッ（息を吐く）", "シー", "カー", "ス"], answers: ["クッ（息を吐く）"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p5', display: "アルファベットの「E」の名前は？", disableAudio: true, type: 'phonics', options: ["イー", "イン", "エ", "アイ"], answers: ["イー"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p6', display: "Egg の「E」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["エ（短く）", "イー", "ア", "イ"], answers: ["エ（短く）"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p7', display: "アルファベットの「B」の名前は？", disableAudio: true, type: 'phonics', options: ["ビー", "ブ", "ヴィー", "バー"], answers: ["ビー"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p8', display: "Book の「B」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["唇を閉じて破裂させる「ブッ」", "下唇をかむ「ヴ」", "ビー", "ブー"], answers: ["唇を閉じて破裂させる「ブッ」"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p9', display: "Fish の「F」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["下唇を軽くかんで息を出す「フッ」", "エフ", "唇を丸める「フ」", "フー"], answers: ["下唇を軽くかんで息を出す「フッ」"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p10', display: "Very の「V」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["下唇を軽くかんで震わせる「ヴ」", "唇を合わせて弾く「ブ」", "ブイ", "ヴィー"], answers: ["下唇を軽くかんで震わせる「ヴ」"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_p11', display: "Dog の「O」の発音（フォニックス）は？", disableAudio: true, type: 'phonics', options: ["口を大きく開けた「ア」と「オ」の中間", "オー", "ウー", "オ"], answers: ["口を大きく開けた「ア」と「オ」の中間"], mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Minimal Pairs (Listening) ---
  { id: 'eng_l1_u1_mp1', display: "🔊 流れる音声に一致する単語は？", english: "Right", type: 'minimal_pairs', options: ["Light", "Right", "Night", "Sight"], answers: ["Right"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp2', display: "🔊 流れる音声に一致する単語は？", english: "Light", type: 'minimal_pairs', options: ["Light", "Right", "Night", "Sight"], answers: ["Light"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp3', display: "🔊 流れる音声に一致する単語は？", english: "Berry", type: 'minimal_pairs', options: ["Very", "Berry", "Belly", "Valley"], answers: ["Berry"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp4', display: "🔊 流れる音声に一致する単語は？", english: "Very", type: 'minimal_pairs', options: ["Very", "Berry", "Belly", "Valley"], answers: ["Very"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp5', display: "🔊 流れる音声に一致する単語は？", english: "Think", type: 'minimal_pairs', options: ["Sink", "Think", "Thick", "Sick"], answers: ["Think"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp6', display: "🔊 流れる音声に一致する単語は？", english: "Sink", type: 'minimal_pairs', options: ["Sink", "Think", "Thick", "Sick"], answers: ["Sink"], mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Vocabulary with IPA ---
  { id: 'eng_l1_u1_v1', english: ["[Apple](/æpl/)"], kanji: ["りんご", "林檎"], hiragana: ["りんご"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v2', english: ["[Book](/bʊk/)"], kanji: ["本", "ほん"], hiragana: ["ほん"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v3', english: ["[Cat](/kæt/)"], kanji: ["猫", "ねこ"], hiragana: ["ねこ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v4', english: ["[Dog](/dɔg/)"], kanji: ["犬", "いぬ"], hiragana: ["いぬ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v5', english: ["[Egg](/ɛg/)"], kanji: ["卵", "たまご"], hiragana: ["たまご"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v6', english: ["[Fish](/fɪʃ/)"], kanji: ["魚", "さかな"], hiragana: ["さかな"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v7', english: ["[Girl](/gɜrl/)"], kanji: ["女の子", "少女"], hiragana: ["おんなのこ", "しょうじょ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v8', english: ["[Hat](/hæt/)"], kanji: ["帽子", "ぼうし"], hiragana: ["ぼうし"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Loanwords & 発音矯正 ---
  { id: 'eng_l1_u1_v9', english: ["[Water](/wɔ́tər/)"], kanji: ["水(みず)（ウォーター）"], hiragana: ["みず（ウォーター）"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v10', english: ["[Tomato](/təméɪtoʊ/)"], kanji: ["トマト"], hiragana: ["とまと"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v11', english: ["[Chocolate](/tʃɔ́klət/)"], kanji: ["チョコレート"], hiragana: ["ちょこれーと"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v12', english: ["[Camera](/kǽmərə/)"], kanji: ["カメラ"], hiragana: ["かめら"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v13', english: ["[Vanilla](/vənílə/)"], kanji: ["バニラ"], hiragana: ["ばにら"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Sight Words ---
  { id: 'eng_l1_u1_sw1', english: ["[The](/ðə/)"], kanji: ["その", "あの（特定のものを指す）"], hiragana: ["その"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_sw2', english: ["[You](/ju/)"], kanji: ["あなた", "あなたたち"], hiragana: ["あなた"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_sw3', english: ["[Are](/ɑr/)"], kanji: ["〜です（Youなどと一緒に使う）"], hiragana: ["〜です"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_sw4', english: ["[Was](/wəz/)"], kanji: ["〜だった（過去形）"], hiragana: ["〜だった"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_sw5', english: ["[Who](/hu/)"], kanji: ["誰"], hiragana: ["だれ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Magic E (フォニックス) ---
  { id: 'eng_l1_u1_me1', display: "「Hat（ハット）」の最後に「e」をつけて「Hate」にすると、発音はどう変わる？", disableAudio: true, type: 'phonics', options: ["ヘイト", "ハテ", "ハット", "ハティ"], answers: ["ヘイト"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_me2', display: "「Cap（キャップ）」の最後に「e」をつけて「Cape」にすると、発音はどう変わる？", disableAudio: true, type: 'phonics', options: ["ケープ", "カッペ", "カピ", "カップ"], answers: ["ケープ"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_me3', display: "「Tim（ティム）」の最後に「e」をつけて「Time」にすると、発音はどう変わる？", disableAudio: true, type: 'phonics', options: ["タイム", "ティメ", "ティーム", "ティム"], answers: ["タイム"], mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Silent Letters (黙字) ---
  { id: 'eng_l1_u1_sl1', display: "「Know（知る）」の中で、発音「しない（読まない）」アルファベットはどれ？", disableAudio: true, type: 'phonics', options: ["K", "N", "O", "W"], answers: ["K"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_sl2', display: "「Write（書く）」の最初の子音で、発音「しない（読まない）」アルファベットはどれ？", disableAudio: true, type: 'phonics', options: ["W", "R", "I", "T"], answers: ["W"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_sl3', display: "「Listen（聞く）」の中で、発音「しない（読まない）」アルファベットはどれ？", disableAudio: true, type: 'phonics', options: ["T", "L", "S", "N"], answers: ["T"], mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Katakana English Accents (アクセント位置) ---
  { id: 'eng_l1_u1_v14', display: "「Banana（バナナ）」で一番強く発音する（アクセントを置く）場所はどこ？", disableAudio: true, type: 'phonics', options: ["BA-na-na（最初のバ）", "ba-NA-na（真ん中のナ）", "ba-na-NA（最後のナ）"], answers: ["ba-NA-na（真ん中のナ）"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v15', display: "「Hotel（ホテル）」で一番強く発音する（アクセントを置く）場所はどこ？", disableAudio: true, type: 'phonics', options: ["HO-tel（最初のホ）", "ho-TEL（最後のテ）", "全体を平坦に読む"], answers: ["ho-TEL（最後のテ）"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_v16', display: "「Pizza（ピザ）」で一番強く発音する（アクセントを置く）場所はどこ？", disableAudio: true, type: 'phonics', options: ["PI-zza（最初のピ）", "pi-ZZA（最後のザ）", "全体を平坦に読む"], answers: ["PI-zza（最初のピ）"], mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Minimal Pairs (Listening) ---
  { id: 'eng_l1_u1_mp7', display: "🔊 流れる音声に一致する単語は？", english: "Play", type: 'minimal_pairs', options: ["Play", "Pray", "Flay", "Fray"], answers: ["Play"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp8', display: "🔊 流れる音声に一致する単語は？", english: "Pray", type: 'minimal_pairs', options: ["Play", "Pray", "Flay", "Fray"], answers: ["Pray"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_mp9', display: "🔊 流れる音声に一致する単語は？", english: "Vote", type: 'minimal_pairs', options: ["Boat", "Vote", "Boot", "Bote"], answers: ["Vote"], mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- Vowel Digraphs (母音ペアのフォニックス) ---
  { id: 'eng_l1_u1_vd1', display: "「Moon（月）」の「oo」の発音はどれに近い？", disableAudio: true, type: 'phonics', options: ["長く「ウー」と伸ばす", "短く「ウッ」と切る", "「オー」と読む", "「ア」と読む"], answers: ["長く「ウー」と伸ばす"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_vd2', display: "「Sea（海）」の「ea」の発音はどれに近い？", disableAudio: true, type: 'phonics', options: ["長く「イー」と伸ばす", "長く「エー」と伸ばす", "短く「エ」と切る", "「ア」と読む"], answers: ["長く「イー」と伸ばす"], mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u1_vd3', display: "「Tree（木）」の「ee」の発音はどれに近い？", disableAudio: true, type: 'phonics', options: ["長く「イー」と伸ばす", "長く「エー」と伸ばす", "「エエ」と読む", "発音しない"], answers: ["長く「イー」と伸ばす"], mode: 'JP_TO_EN', direction: 'ja-to-en' }
];

export const eng_lv1_u2 = [
  { id: 'eng_l1_u2_1', english: ["Red"], kanji: ["赤", "あか"], hiragana: ["あか"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_2', english: ["Blue"], kanji: ["青", "あお"], hiragana: ["あお"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_3', english: ["One"], kanji: ["一", "いち"], hiragana: ["いち"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_4', english: ["Two"], kanji: ["二", "に"], hiragana: ["に"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_5', english: ["Three"], kanji: ["三", "さん"], hiragana: ["さん"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_6', english: ["Hello"], kanji: ["こんにちは"], hiragana: ["こんにちは"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- 基本の色 (Colors) ---
  { id: 'eng_l1_u2_7', english: ["Yellow"], kanji: ["黄", "きいろ"], hiragana: ["きいろ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_8', english: ["Green"], kanji: ["緑", "みどり"], hiragana: ["みどり"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_9', english: ["Black"], kanji: ["黒", "くろ"], hiragana: ["くろ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_10', english: ["White"], kanji: ["白", "しろ"], hiragana: ["しろ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_11', english: ["Pink"], kanji: ["ピンク"], hiragana: ["ぴんく"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_12', english: ["Orange"], kanji: ["オレンジ"], hiragana: ["おれんじ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_13', english: ["Purple"], kanji: ["紫", "むらさき"], hiragana: ["むらさき"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_14', english: ["Brown"], kanji: ["茶色", "ちゃいろ"], hiragana: ["ちゃいろ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- 数字の拡張 (Numbers 4-100) ---
  { id: 'eng_l1_u2_15', english: ["Four"], kanji: ["四", "よん", "し"], hiragana: ["よん"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_16', english: ["Five"], kanji: ["五", "ご"], hiragana: ["ご"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_17', english: ["Six"], kanji: ["六", "ろく"], hiragana: ["ろく"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_18', english: ["Seven"], kanji: ["七", "なな", "しち"], hiragana: ["なな"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_19', english: ["Eight"], kanji: ["八", "はち"], hiragana: ["はち"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_20', english: ["Nine"], kanji: ["九", "きゅう", "く"], hiragana: ["きゅう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_21', english: ["Ten"], kanji: ["十", "じゅう"], hiragana: ["じゅう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_22', english: ["Eleven"], kanji: ["十一", "じゅういち"], hiragana: ["じゅういち"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_23', english: ["Twelve"], kanji: ["十二", "じゅうに"], hiragana: ["じゅうに"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_24', english: ["Twenty"], kanji: ["二十", "にじゅう"], hiragana: ["にじゅう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_25', english: ["Thirty"], kanji: ["三十", "さんじゅう"], hiragana: ["さんじゅう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_26', english: ["Fifty"], kanji: ["五十", "ごじゅう"], hiragana: ["ごじゅう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_27', english: ["Hundred"], kanji: ["百", "ひゃく"], hiragana: ["ひゃく"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- 身の回りの名詞 (Basic Objects) ---
  { id: 'eng_l1_u2_28', english: ["Pen"], kanji: ["ペン"], hiragana: ["ぺん"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_29', english: ["Pencil"], kanji: ["鉛筆", "えんぴつ"], hiragana: ["えんぴつ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_30', english: ["Desk"], kanji: ["机", "つくえ"], hiragana: ["つくえ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_31', english: ["Chair"], kanji: ["椅子", "いす"], hiragana: ["いす"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_32', english: ["Bag"], kanji: ["鞄", "かばん"], hiragana: ["かばん"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_33', english: ["Notebook"], kanji: ["ノート"], hiragana: ["のーと"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_34', english: ["Window"], kanji: ["窓", "まど"], hiragana: ["まど"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_35', english: ["Door"], kanji: ["ドア", "扉"], hiragana: ["どあ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_36', english: ["Car"], kanji: ["車", "くるま"], hiragana: ["くるま"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_37', english: ["Train"], kanji: ["電車", "でんしゃ"], hiragana: ["でんしゃ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- 基本の挨拶と返事 (Basic Greetings & Responses) ---
  { id: 'eng_l1_u2_38', english: ["Good morning", "Morning"], kanji: ["おはよう", "おはようございます"], hiragana: ["おはよう", "おはようございます"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_39', english: ["Good night"], kanji: ["おやすみ", "おやすみなさい"], hiragana: ["おやすみ", "おやすみなさい"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_40', english: ["Thank you"], kanji: ["ありがとう", "ありがとうございます"], hiragana: ["ありがとう", "ありがとうございます"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_41', english: ["You're welcome", "You are welcome"], kanji: ["どういたしまして"], hiragana: ["どういたしまして"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_42', english: ["Yes"], kanji: ["はい"], hiragana: ["はい"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_43', english: ["No"], kanji: ["いいえ"], hiragana: ["いいえ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_44', english: ["Please"], kanji: ["お願いします", "〜をください"], hiragana: ["おねがいします"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_45', english: ["Sorry", "I'm sorry", "I am sorry", "Im sorry"], kanji: ["ごめんなさい", "すみません"], hiragana: ["ごめんなさい"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },

  // --- 日日・季節の基礎 (Basic Time & Seasons) ---
  { id: 'eng_l1_u2_46', english: ["Today"], kanji: ["今日", "きょう"], hiragana: ["きょう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_47', english: ["Tomorrow"], kanji: ["明日", "あした"], hiragana: ["あした"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_48', english: ["Yesterday"], kanji: ["昨日", "きのう"], hiragana: ["きのう"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_49', english: ["Morning"], kanji: ["朝", "あさ"], hiragana: ["あさ"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l1_u2_50', english: ["Night"], kanji: ["夜", "よる"], hiragana: ["よる"], type: 'word', mode: 'JP_TO_EN', direction: 'ja-to-en' }
];

export const eng_lv2_u1 = [
  { id: 'eng_l2_u1_1', english: ["Hello, [I](S) [am](V) [Ken](C).", "Hi, [I](S) [am](V) [Ken](C).", "[I](S) [am](V) [Ken](C)."], kanji: ["こんにちは、私はケンです。", "私はケンです。"], hiragana: ["こんにちは、わたしはけんです。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u1_2', english: ["[Nice](C) [to meet](V) [you](O).", "[It](S) [is](V) [nice](C) [to meet](V) [you](O)."], kanji: ["はじめまして。", "お会いできて嬉しいです。"], hiragana: ["はじめまして。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u1_3', english: ["[How](C) [are](V) [you](S)?", "[How](C) [are](V) [you](S) [doing](V)?"], kanji: ["お元気ですか？", "調子はどうですか？"], hiragana: ["おげんきですか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u1_4', english: ["[What](C) [is](V) [your name](S)?"], kanji: ["あなたのお名前は何ですか？", "お名前は何ですか？"], hiragana: ["あなたのおなまえはなんですか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u1_5', english: ["[I](S) [am](V) [from](P) [Japan](O).", "[I](S) [come](V) [from](P) [Japan](O)."], kanji: ["私は日本出身です。", "日本から来ました。"], hiragana: ["わたしはにほんしゅっしんです。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
];

export const eng_lv2_u2 = [
  { id: 'eng_l2_u2_1', english: ["[Coffee](O), please.", "[I](S) [would like](V) [a coffee](O).", "[Can](V) [I](S) [have](V) [a coffee](O)?"], kanji: ["コーヒーをお願いします。", "コーヒーをください。"], hiragana: ["こーひーをおねがいします。", "こーひーをください。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u2_2', english: ["[Water](O), please.", "[Can](V) [I](S) [have](V) [some water](O)?"], kanji: ["お水をお願いします。", "お水をください。"], hiragana: ["おみずをおねがいします。", "おみずをください。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u2_3', english: ["[Check](O), please.", "[Bill](O), please."], kanji: ["お会計をお願いします。"], hiragana: ["おかいけいをおねがいします。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u2_4', english: ["[Menu](O), please.", "[Can](V) [I](S) [see](V) [the menu](O)?"], kanji: ["メニューをお願いします。", "メニューを見せてください。"], hiragana: ["めにゅーをおねがいします。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u2_5', english: ["[Is](V) [this](S) [spicy](C)?"], kanji: ["これは辛いですか？"], hiragana: ["これはからいですか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
];

export const eng_lv2_u3 = [
  { id: 'eng_l2_u3_1', english: ["[Where](C) [is](V) [the station](S)?", "[Could](V) [you](S) [tell](V) [me](O) [where](C) [the station](S) [is](V)?"], kanji: ["駅はどこですか？"], hiragana: ["えきはどこですか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u3_2', english: ["[How much](C) [is](V) [this](S)?", "[How much](C) [does](V) [this](S) [cost](V)?"], kanji: ["これはいくらですか？"], hiragana: ["これはいくらですか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u3_3', english: ["[I](S) [will take](V) [this](O).", "[I](S) ['ll take](V) [this](O).", "[I](S) ['ll buy](V) [this](O)."], kanji: ["これを買います。", "これにします。", "これをいただきます。"], hiragana: ["これをかいます。", "これにします。"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u3_4', english: ["[Do](V) [you](S) [accept](V) [credit cards](O)?", "[Can](V) [I](S) [pay](V) [by](P) [credit card](O)?"], kanji: ["クレジットカードは使えますか？"], hiragana: ["くれじっとかーどはつかえますか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
  { id: 'eng_l2_u3_5', english: ["[Where](C) [is](V) [the restroom](S)?", "[Where](C) [is](V) [the bathroom](S)?"], kanji: ["トイレはどこですか？", "お手洗いはどこですか？"], hiragana: ["といれはどこですか？"], type: 'sentence', mode: 'JP_TO_EN', direction: 'ja-to-en' },
];

export const english_all = [
  ...eng_lv1_u1,
  ...eng_lv1_u2,
  ...eng_lv2_u1,
  ...eng_lv2_u2,
  ...eng_lv2_u3
];
