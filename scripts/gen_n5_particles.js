// Generate 70 additional N5 particle questions (n5_p_31 to n5_p_100)
const questions = [
  // は (topic)
  { id:'n5_p_31', display:'あの人 ___ 先生です。', pronunciation:'あのひと ___ せんせいです。', english:'That person is a teacher.', answers:['は','あの人は','あのひとは'], explanation:{en:'は marks the topic.',ja:'「は」は文のテーマを示します。'}},
  { id:'n5_p_32', display:'天気 ___ いいですね。', pronunciation:'てんき ___ いいですね。', english:'The weather is nice, isn\'t it?', answers:['は','天気は','てんきは','が','天気が'], explanation:{en:'は marks "weather" as the topic.',ja:'「は」は天気をテーマにしています。'}},
  { id:'n5_p_33', display:'日本語 ___ 難しいですか。', pronunciation:'にほんご ___ むずかしいですか。', english:'Is Japanese difficult?', answers:['は','日本語は','にほんごは'], explanation:{en:'は sets Japanese as the topic.',ja:'「は」で日本語をテーマにしています。'}},
  // を (object)
  { id:'n5_p_34', display:'水 ___ 飲みます。', pronunciation:'みず ___ のみます。', english:'I drink water.', answers:['を','水を','みずを'], explanation:{en:'を marks the direct object.',ja:'「を」は目的語を示します。'}},
  { id:'n5_p_35', display:'テレビ ___ 見ます。', pronunciation:'てれび ___ みます。', english:'I watch TV.', answers:['を','テレビを','てれびを'], explanation:{en:'を marks what is being watched.',ja:'「を」は見る対象を示します。'}},
  { id:'n5_p_36', display:'日本語 ___ 勉強しています。', pronunciation:'にほんご ___ べんきょうしています。', english:'I am studying Japanese.', answers:['を','日本語を','にほんごを'], explanation:{en:'を marks what is being studied.',ja:'「を」は勉強の対象を示します。'}},
  { id:'n5_p_37', display:'朝ごはん ___ 食べませんでした。', pronunciation:'あさごはん ___ たべませんでした。', english:'I did not eat breakfast.', answers:['を','朝ごはんを','あさごはんを'], explanation:{en:'を marks the object even in negative.',ja:'「を」は否定文でも目的語を示します。'}},
  // に (time/place/direction)
  { id:'n5_p_38', display:'7時 ___ 起きます。', pronunciation:'しちじ ___ おきます。', english:'I wake up at 7.', answers:['に','7時に','しちじに'], explanation:{en:'に marks specific time.',ja:'「に」は特定の時間を示します。'}},
  { id:'n5_p_39', display:'駅 ___ 友達がいます。', pronunciation:'えき ___ ともだちがいます。', english:'My friend is at the station.', answers:['に','駅に','えきに'], explanation:{en:'に marks location of existence.',ja:'「に」は存在の場所を示します。'}},
  { id:'n5_p_40', display:'日本 ___ 行きたいです。', pronunciation:'にほん ___ いきたいです。', english:'I want to go to Japan.', answers:['に','へ','日本に','にほんに','日本へ','にほんへ'], explanation:{en:'に/へ marks destination.',ja:'「に」「へ」は行き先を示します。'}},
  { id:'n5_p_41', display:'母 ___ 手紙を書きます。', pronunciation:'はは ___ てがみをかきます。', english:'I write a letter to my mother.', answers:['に','母に','ははに'], explanation:{en:'に marks the recipient.',ja:'「に」は手紙の受け手を示します。'}},
  { id:'n5_p_42', display:'月曜日 ___ テストがあります。', pronunciation:'げつようび ___ てすとがあります。', english:'There is a test on Monday.', answers:['に','月曜日に','げつようびに'], explanation:{en:'に marks specific day.',ja:'「に」は曜日を示します。'}},
  // で (place of action / means)
  { id:'n5_p_43', display:'図書館 ___ 本を読みます。', pronunciation:'としょかん ___ ほんをよみます。', english:'I read books at the library.', answers:['で','図書館で','としょかんで'], explanation:{en:'で marks where an action occurs.',ja:'「で」は動作の場所を示します。'}},
  { id:'n5_p_44', display:'はし ___ ご飯を食べます。', pronunciation:'はし ___ ごはんをたべます。', english:'I eat rice with chopsticks.', answers:['で','はしで'], explanation:{en:'で marks the tool/instrument.',ja:'「で」は道具を示します。'}},
  { id:'n5_p_45', display:'日本語 ___ 話してください。', pronunciation:'にほんご ___ はなしてください。', english:'Please speak in Japanese.', answers:['で','日本語で','にほんごで'], explanation:{en:'で marks the language (means).',ja:'「で」は手段を示します。'}},
  { id:'n5_p_46', display:'レストラン ___ 晩ご飯を食べました。', pronunciation:'れすとらん ___ ばんごはんをたべました。', english:'I ate dinner at a restaurant.', answers:['で','レストランで','れすとらんで'], explanation:{en:'で marks action location.',ja:'「で」は動作の場所を示します。'}},
  // が (subject / preference)
  { id:'n5_p_47', display:'猫 ___ 好きです。', pronunciation:'ねこ ___ すきです。', english:'I like cats.', answers:['が','猫が','ねこが'], explanation:{en:'が marks the object of liking.',ja:'「好き」の対象は「が」で示します。'}},
  { id:'n5_p_48', display:'頭 ___ 痛いです。', pronunciation:'あたま ___ いたいです。', english:'My head hurts.', answers:['が','頭が','あたまが'], explanation:{en:'が marks what hurts.',ja:'「が」は痛い部分を示します。'}},
  { id:'n5_p_49', display:'雨 ___ 降っています。', pronunciation:'あめ ___ ふっています。', english:'It is raining.', answers:['が','雨が','あめが'], explanation:{en:'が marks the subject of natural phenomena.',ja:'「が」は自然現象の主語を示します。'}},
  { id:'n5_p_50', display:'英語 ___ わかります。', pronunciation:'えいご ___ わかります。', english:'I understand English.', answers:['が','英語が','えいごが'], explanation:{en:'が marks the object of understanding.',ja:'「わかる」の対象は「が」で示します。'}},
  // と (with / and)
  { id:'n5_p_51', display:'犬 ___ 猫がいます。', pronunciation:'いぬ ___ ねこがいます。', english:'There are dogs and cats.', answers:['と','犬と','いぬと'], explanation:{en:'と lists items exhaustively.',ja:'「と」は全ての項目を列挙します。'}},
  { id:'n5_p_52', display:'先生 ___ 話しました。', pronunciation:'せんせい ___ はなしました。', english:'I talked with the teacher.', answers:['と','先生と','せんせいと'], explanation:{en:'と marks the partner of action.',ja:'「と」は相手を示します。'}},
  // から / まで (from / until)
  { id:'n5_p_53', display:'9時 ___ 5時まで働きます。', pronunciation:'くじ ___ ごじまではたらきます。', english:'I work from 9 to 5.', answers:['から','9時から','くじから'], explanation:{en:'から marks the starting point.',ja:'「から」は開始点を示します。'}},
  { id:'n5_p_54', display:'家 ___ 学校まで歩きます。', pronunciation:'いえ ___ がっこうまであるきます。', english:'I walk from home to school.', answers:['から','家から','いえから'], explanation:{en:'から marks the origin.',ja:'「から」は出発地を示します。'}},
  { id:'n5_p_55', display:'3時 ___ 待ちます。', pronunciation:'さんじ ___ まちます。', english:'I will wait until 3 o\'clock.', answers:['まで','3時まで','さんじまで'], explanation:{en:'まで marks the end point.',ja:'「まで」は終了点を示します。'}},
  // も (also)
  { id:'n5_p_56', display:'私 ___ 日本語を勉強しています。', pronunciation:'わたし ___ にほんごをべんきょうしています。', english:'I am also studying Japanese.', answers:['も','私も','わたしも'], explanation:{en:'も means "also".',ja:'「も」は「～もまた」の意味です。'}},
  { id:'n5_p_57', display:'何 ___ 食べませんでした。', pronunciation:'なに ___ たべませんでした。', english:'I didn\'t eat anything.', answers:['も','何も','なにも'], explanation:{en:'何も + negative = nothing.',ja:'「何も～ない」で何もないことを示します。'}},
  // の (possession)
  { id:'n5_p_58', display:'日本 ___ 車は有名です。', pronunciation:'にほん ___ くるまはゆうめいです。', english:'Japanese cars are famous.', answers:['の','日本の','にほんの'], explanation:{en:'の shows possession/attribute.',ja:'「の」は所有や属性を示します。'}},
  { id:'n5_p_59', display:'これは 誰 ___ 本ですか。', pronunciation:'これは だれ ___ ほんですか。', english:'Whose book is this?', answers:['の','誰の','だれの'], explanation:{en:'の marks ownership.',ja:'「の」は所有者を示します。'}},
  // は vs が contrast
  { id:'n5_p_60', display:'この中で 何 ___ 一番おいしいですか。', pronunciation:'このなかで なに ___ いちばんおいしいですか。', english:'Among these, what is the most delicious?', answers:['が','何が','なにが'], explanation:{en:'が is used with question words.',ja:'疑問詞には「が」を使います。'}},
  { id:'n5_p_61', display:'魚は 好きですが、肉 ___ 好きではありません。', pronunciation:'さかなはすきですが、にく ___ すきではありません。', english:'I like fish, but I don\'t like meat.', answers:['は','肉は','にくは'], explanation:{en:'は shows contrast.',ja:'「は」は対比を示します。'}},
  // に vs で contrast
  { id:'n5_p_62', display:'教室 ___ 学生がいます。', pronunciation:'きょうしつ ___ がくせいがいます。', english:'There are students in the classroom.', answers:['に','教室に','きょうしつに'], explanation:{en:'に marks location with います.',ja:'「います」の場所は「に」です。'}},
  { id:'n5_p_63', display:'教室 ___ 勉強します。', pronunciation:'きょうしつ ___ べんきょうします。', english:'I study in the classroom.', answers:['で','教室で','きょうしつで'], explanation:{en:'で marks where actions happen.',ja:'動作の場所は「で」です。'}},
  // Mixed practice
  { id:'n5_p_64', display:'毎朝 コーヒー ___ 飲みます。', pronunciation:'まいあさ こーひー ___ のみます。', english:'I drink coffee every morning.', answers:['を','コーヒーを','こーひーを'], explanation:{en:'を marks what is drunk.',ja:'「を」は飲む対象を示します。'}},
  { id:'n5_p_65', display:'友達 ___ 映画を見に行きます。', pronunciation:'ともだち ___ えいがをみにいきます。', english:'I go to see a movie with my friend.', answers:['と','友達と','ともだちと'], explanation:{en:'と marks companion.',ja:'「と」は一緒の人を示します。'}},
  { id:'n5_p_66', display:'夏休み ___ 旅行します。', pronunciation:'なつやすみ ___ りょこうします。', english:'I will travel during summer vacation.', answers:['に','夏休みに','なつやすみに'], explanation:{en:'に marks the time period.',ja:'「に」は時期を示します。'}},
  { id:'n5_p_67', display:'駅 ___ バスに乗ります。', pronunciation:'えき ___ ばすにのります。', english:'I take the bus at the station.', answers:['で','駅で','えきで'], explanation:{en:'で marks where you board.',ja:'「で」は乗車場所を示します。'}},
  { id:'n5_p_68', display:'お母さん ___ ケーキを作りました。', pronunciation:'おかあさん ___ けーきをつくりました。', english:'My mother made a cake.', answers:['が','お母さんが','おかあさんが'], explanation:{en:'が marks who did the action.',ja:'「が」は動作主を示します。'}},
  { id:'n5_p_69', display:'スーパー ___ 野菜を買います。', pronunciation:'すーぱー ___ やさいをかいます。', english:'I buy vegetables at the supermarket.', answers:['で','スーパーで','すーぱーで'], explanation:{en:'で marks action location.',ja:'「で」は買い物の場所を示します。'}},
  { id:'n5_p_70', display:'妹 ___ ピアノが上手です。', pronunciation:'いもうと ___ ぴあのがじょうずです。', english:'My younger sister is good at piano.', answers:['は','妹は','いもうとは'], explanation:{en:'は marks topic.',ja:'「は」はテーマを示します。'}},
  { id:'n5_p_71', display:'本 ___ 3冊あります。', pronunciation:'ほん ___ さんさつあります。', english:'There are 3 books.', answers:['が','本が','ほんが'], explanation:{en:'が marks subject with あります.',ja:'「あります」の主語は「が」です。'}},
  { id:'n5_p_72', display:'タクシー ___ 空港に行きます。', pronunciation:'たくしー ___ くうこうにいきます。', english:'I go to the airport by taxi.', answers:['で','タクシーで','たくしーで'], explanation:{en:'で marks transportation means.',ja:'「で」は交通手段を示します。'}},
  { id:'n5_p_73', display:'兄 ___ 大学生です。', pronunciation:'あに ___ だいがくせいです。', english:'My older brother is a university student.', answers:['は','兄は','あには'], explanation:{en:'は marks topic.',ja:'「は」はテーマを示します。'}},
  { id:'n5_p_74', display:'先生 ___ 本をもらいました。', pronunciation:'せんせい ___ ほんをもらいました。', english:'I received a book from the teacher.', answers:['に','から','先生に','せんせいに','先生から','せんせいから'], explanation:{en:'に/から marks the giver.',ja:'「に」「から」はくれた人を示します。'}},
  { id:'n5_p_75', display:'夜 ___ なりました。', pronunciation:'よる ___ なりました。', english:'It became night.', answers:['に','夜に','よるに'], explanation:{en:'に marks result with なる.',ja:'「になる」で変化の結果を示します。'}},
  { id:'n5_p_76', display:'来週 ___ 試験があります。', pronunciation:'らいしゅう ___ しけんがあります。', english:'There is an exam next week.', answers:['は','に','来週は','来週に','らいしゅうは','らいしゅうに'], explanation:{en:'は or に can mark relative time.',ja:'「来週」には「は」も「に」も使えます。'}},
  { id:'n5_p_77', display:'公園 ___ 散歩します。', pronunciation:'こうえん ___ さんぽします。', english:'I take a walk in the park.', answers:['を','で','公園を','こうえんを','公園で','こうえんで'], explanation:{en:'を marks route; で marks location.',ja:'「を」は経路、「で」は場所を示します。'}},
  { id:'n5_p_78', display:'誕生日 ___ 何が欲しいですか。', pronunciation:'たんじょうび ___ なにがほしいですか。', english:'What do you want for your birthday?', answers:['に','誕生日に','たんじょうびに'], explanation:{en:'に marks the occasion.',ja:'「に」は時点を示します。'}},
  { id:'n5_p_79', display:'ここ ___ 写真を撮ってもいいですか。', pronunciation:'ここ ___ しゃしんをとってもいいですか。', english:'May I take photos here?', answers:['で','ここで'], explanation:{en:'で marks where action is done.',ja:'「で」は動作の場所を示します。'}},
  { id:'n5_p_80', display:'音楽 ___ 聴きながら勉強します。', pronunciation:'おんがく ___ ききながらべんきょうします。', english:'I study while listening to music.', answers:['を','音楽を','おんがくを'], explanation:{en:'を marks what is listened to.',ja:'「を」は聴く対象を示します。'}},
  // More は vs が
  { id:'n5_p_81', display:'あそこに 大きい犬 ___ います。', pronunciation:'あそこに おおきいいぬ ___ います。', english:'There is a big dog over there.', answers:['が','犬が','いぬが'], explanation:{en:'が introduces new information.',ja:'「が」は新情報の主語を示します。'}},
  { id:'n5_p_82', display:'りんご ___ 赤いです。', pronunciation:'りんご ___ あかいです。', english:'Apples are red.', answers:['は','りんごは'], explanation:{en:'は for general statements.',ja:'「は」は一般的な事実を述べます。'}},
  // Particle で (reason)
  { id:'n5_p_83', display:'病気 ___ 学校を休みました。', pronunciation:'びょうき ___ がっこうをやすみました。', english:'I was absent from school due to illness.', answers:['で','病気で','びょうきで'], explanation:{en:'で marks the reason.',ja:'「で」は理由を示すこともあります。'}},
  // Particle に (frequency)
  { id:'n5_p_84', display:'1週間 ___ 3回泳ぎます。', pronunciation:'いっしゅうかん ___ さんかいおよぎます。', english:'I swim 3 times a week.', answers:['に','1週間に','いっしゅうかんに'], explanation:{en:'に marks frequency period.',ja:'「に」は頻度の期間を示します。'}},
  // More mixed
  { id:'n5_p_85', display:'電話 ___ 話します。', pronunciation:'でんわ ___ はなします。', english:'I talk on the phone.', answers:['で','電話で','でんわで'], explanation:{en:'で marks means of communication.',ja:'「で」は通信手段を示します。'}},
  { id:'n5_p_86', display:'窓 ___ 閉めてください。', pronunciation:'まど ___ しめてください。', english:'Please close the window.', answers:['を','窓を','まどを'], explanation:{en:'を marks what to close.',ja:'「を」は閉める対象を示します。'}},
  { id:'n5_p_87', display:'部屋 ___ きれいです。', pronunciation:'へや ___ きれいです。', english:'The room is clean.', answers:['は','が','部屋は','へやは','部屋が','へやが'], explanation:{en:'は or が depending on context.',ja:'「は」はテーマ、「が」は主語を示します。'}},
  { id:'n5_p_88', display:'お茶 ___ コーヒー、どちらがいいですか。', pronunciation:'おちゃ ___ こーひー、どちらがいいですか。', english:'Tea or coffee, which do you prefer?', answers:['と','お茶と','おちゃと'], explanation:{en:'と connects two choices.',ja:'「と」は2つの選択肢を繋げます。'}},
  { id:'n5_p_89', display:'2時間 ___ かかります。', pronunciation:'にじかん ___ かかります。', english:'It takes about 2 hours.', answers:['ぐらい','くらい','2時間ぐらい','にじかんぐらい'], explanation:{en:'ぐらい means approximately.',ja:'「ぐらい」は概数を表します。'}},
  { id:'n5_p_90', display:'あの映画 ___ もう見ましたか。', pronunciation:'あのえいが ___ もうみましたか。', english:'Have you already watched that movie?', answers:['は','を','あの映画は','あの映画を'], explanation:{en:'は (topic) or を (object).',ja:'「は」か「を」が使えます。'}},
  { id:'n5_p_91', display:'大阪 ___ 住んでいます。', pronunciation:'おおさか ___ すんでいます。', english:'I live in Osaka.', answers:['に','大阪に','おおさかに'], explanation:{en:'に marks where one lives.',ja:'「住む」の場所は「に」です。'}},
  { id:'n5_p_92', display:'明日 ___ 来てください。', pronunciation:'あした ___ きてください。', english:'Please come tomorrow.', answers:['に','は','明日に','あしたに','明日は','あしたは'], explanation:{en:'Relative time can take に or omit.',ja:'「明日」は「に」が省略可能です。'}},
  { id:'n5_p_93', display:'ノート ___ 名前を書いてください。', pronunciation:'のーと ___ なまえをかいてください。', english:'Please write your name in the notebook.', answers:['に','ノートに','のーとに'], explanation:{en:'に marks surface/destination.',ja:'「に」は書く場所を示します。'}},
  { id:'n5_p_94', display:'あの店 ___ おいしいケーキがあります。', pronunciation:'あのみせ ___ おいしいけーきがあります。', english:'That shop has delicious cakes.', answers:['に','には','あの店に','あの店には'], explanation:{en:'に marks where something exists.',ja:'「に」は存在の場所を示します。'}},
  { id:'n5_p_95', display:'どこ ___ 行きたいですか。', pronunciation:'どこ ___ いきたいですか。', english:'Where do you want to go?', answers:['に','へ','どこに','どこへ'], explanation:{en:'に/へ marks destination.',ja:'「に」「へ」は行き先を示します。'}},
  { id:'n5_p_96', display:'手紙 ___ 日本語で書きました。', pronunciation:'てがみ ___ にほんごでかきました。', english:'I wrote the letter in Japanese.', answers:['を','手紙を','てがみを'], explanation:{en:'を marks what was written.',ja:'「を」は書いた物を示します。'}},
  { id:'n5_p_97', display:'毎日 牛乳 ___ 飲みます。', pronunciation:'まいにち ぎゅうにゅう ___ のみます。', english:'I drink milk every day.', answers:['を','牛乳を','ぎゅうにゅうを'], explanation:{en:'を marks object.',ja:'「を」は目的語を示します。'}},
  { id:'n5_p_98', display:'私は 東京 ___ 生まれました。', pronunciation:'わたしは とうきょう ___ うまれました。', english:'I was born in Tokyo.', answers:['で','東京で','とうきょうで'], explanation:{en:'で marks place of birth.',ja:'「で」は出生地を示します。'}},
  { id:'n5_p_99', display:'弟 ___ 高校生です。', pronunciation:'おとうと ___ こうこうせいです。', english:'My younger brother is a high school student.', answers:['は','弟は','おとうとは'], explanation:{en:'は marks topic.',ja:'「は」はテーマを示します。'}},
  { id:'n5_p_100', display:'プレゼント ___ もう買いましたか。', pronunciation:'ぷれぜんと ___ もうかいましたか。', english:'Have you already bought the present?', answers:['は','を','プレゼントは','プレゼントを'], explanation:{en:'は or を both work.',ja:'「は」「を」のどちらも可能です。'}},
];

// Format as JS source and append to existing file
const lines = questions.map(q => {
  const exp_en = q.explanation.en.replace(/'/g, "\\'");
  const exp_ja = q.explanation.ja.replace(/'/g, "\\'");
  const eng = q.english.replace(/'/g, "\\'");
  const disp = q.display.replace(/'/g, "\\'");
  const pron = q.pronunciation.replace(/'/g, "\\'");
  const ans = JSON.stringify(q.answers);
  return `  { id: '${q.id}', type: 'particle', display: '${disp}', pronunciation: '${pron}', english: '${eng}', answers: ${ans}, explanation: { en: '${exp_en}', ja: '${exp_ja}' } }`;
});

const output = ',\n' + lines.join(',\n') + '\n';
const fs = require('fs');
const filePath = process.argv[2];
let content = fs.readFileSync(filePath, 'utf-8');
// Insert before the closing ];
content = content.replace(/\n\];\s*$/, output + '];\n');
fs.writeFileSync(filePath, content);
console.log(`Added ${questions.length} questions to ${filePath}`);
