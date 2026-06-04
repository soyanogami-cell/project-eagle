const fs = require('fs');

// === GREETINGS (20 more) ===
const greetings = [
  {id:'n5_g_31', dir:'en-to-ja', kanji:['お先に 失礼します'], hiragana:['おさきに しつれいします'], english:['Excuse me for leaving first','I\'m leaving now']},
  {id:'n5_g_32', dir:'ja-to-en', kanji:['お久しぶりです'], hiragana:['おひさしぶりです'], english:['Long time no see','It\'s been a while']},
  {id:'n5_g_33', dir:'en-to-ja', kanji:['よろしく お願いします'], hiragana:['よろしく おねがいします'], english:['Please take care of it','Nice to meet you']},
  {id:'n5_g_34', dir:'ja-to-en', kanji:['かしこまりました'], hiragana:['かしこまりました'], english:['Certainly','Understood (polite)']},
  {id:'n5_g_35', dir:'en-to-ja', kanji:['いい 天気 ですね'], hiragana:['いい てんき ですね'], english:['Nice weather, isn\'t it?','The weather is nice']},
  {id:'n5_g_36', dir:'ja-to-en', kanji:['大丈夫 ですか'], hiragana:['だいじょうぶ ですか'], english:['Are you okay?','Is it alright?']},
  {id:'n5_g_37', dir:'en-to-ja', kanji:['気をつけて'], hiragana:['きをつけて'], english:['Be careful','Take care']},
  {id:'n5_g_38', dir:'ja-to-en', kanji:['どうも ありがとう'], hiragana:['どうも ありがとう'], english:['Thank you very much','Thanks a lot']},
  {id:'n5_g_39', dir:'en-to-ja', kanji:['お邪魔します'], hiragana:['おじゃまします'], english:['Excuse me for intruding','Pardon the intrusion']},
  {id:'n5_g_40', dir:'ja-to-en', kanji:['お待たせしました'], hiragana:['おまたせしました'], english:['Sorry to keep you waiting','Thank you for waiting']},
  {id:'n5_g_41', dir:'en-to-ja', kanji:['失礼します'], hiragana:['しつれいします'], english:['Excuse me','Pardon me']},
  {id:'n5_g_42', dir:'ja-to-en', kanji:['どうぞ お座り ください'], hiragana:['どうぞ おすわり ください'], english:['Please sit down','Please have a seat']},
  {id:'n5_g_43', dir:'en-to-ja', kanji:['少々 お待ち ください'], hiragana:['しょうしょう おまち ください'], english:['Please wait a moment (polite)']},
  {id:'n5_g_44', dir:'ja-to-en', kanji:['もしもし'], hiragana:['もしもし'], english:['Hello (on the phone)']},
  {id:'n5_g_45', dir:'en-to-ja', kanji:['いらっしゃい'], hiragana:['いらっしゃい'], english:['Welcome (casual)','Come in']},
  {id:'n5_g_46', dir:'ja-to-en', kanji:['お会い できて うれしいです'], hiragana:['おあい できて うれしいです'], english:['I\'m glad to meet you','Nice to meet you']},
  {id:'n5_g_47', dir:'en-to-ja', kanji:['また 来週'], hiragana:['また らいしゅう'], english:['See you next week']},
  {id:'n5_g_48', dir:'ja-to-en', kanji:['頑張って ください'], hiragana:['がんばって ください'], english:['Please do your best','Good luck']},
  {id:'n5_g_49', dir:'en-to-ja', kanji:['お誕生日 おめでとう'], hiragana:['おたんじょうび おめでとう'], english:['Happy birthday']},
  {id:'n5_g_50', dir:'ja-to-en', kanji:['あけまして おめでとう ございます'], hiragana:['あけまして おめでとう ございます'], english:['Happy New Year']},
];

const gPath = process.argv[2];
let gContent = fs.readFileSync(gPath, 'utf-8');
const gLines = greetings.map(q => {
  const e = JSON.stringify(q.english);
  const k = JSON.stringify(q.kanji);
  const h = JSON.stringify(q.hiragana);
  return `  { id: '${q.id}', type: 'greeting', direction: '${q.dir}', kanji: ${k}, hiragana: ${h}, english: ${e} }`;
});
gContent = gContent.replace(/\n\];\s*$/, ',\n' + gLines.join(',\n') + '\n];\n');
fs.writeFileSync(gPath, gContent);
console.log(`Added ${greetings.length} greetings`);

// === LISTENING (22 more) ===
const listening = [];
const scenarios = [
  {id:'n5_listening_004', q:'男の人と女の人が話しています。男の人は何を飲みますか。', qp:'おとこのひとと おんなのひとが はなしています。おとこのひとは なにを のみますか。', script:[{speaker:'女',text:'何を飲みますか。コーヒーと紅茶(こうちゃ)がありますよ。'},{speaker:'男',text:'じゃ、コーヒーをください。'},{speaker:'女',text:'ミルクはいりますか。'},{speaker:'男',text:'いいえ、ブラックでお願(ねが)いします。'}], options:['コーヒー','紅茶','ジュース','水'], correct:'コーヒー', exp:'The man chose coffee (black, no milk).'},
  {id:'n5_listening_005', q:'女の人はどこに行きますか。', qp:'おんなのひとは どこに いきますか。', script:[{speaker:'男',text:'今日(きょう)はどこに行きますか。'},{speaker:'女',text:'図書館(としょかん)に本(ほん)を返(かえ)しに行(い)きます。'},{speaker:'男',text:'そうですか。'}], options:['図書館','本屋','学校','家'], correct:'図書館', exp:'The woman says she is going to the library to return a book.'},
  {id:'n5_listening_006', q:'二人は何曜日に会いますか。', qp:'ふたりは なんようびに あいますか。', script:[{speaker:'男',text:'土曜日(どようび)に会(あ)いませんか。'},{speaker:'女',text:'土曜日は用事(ようじ)があります。日曜日(にちようび)はどうですか。'},{speaker:'男',text:'日曜日はいいですよ。'}], options:['土曜日','日曜日','月曜日','金曜日'], correct:'日曜日', exp:'Saturday was busy, so they agreed on Sunday.'},
  {id:'n5_listening_007', q:'男の人は朝ごはんに何を食べましたか。', qp:'おとこのひとは あさごはんに なにを たべましたか。', script:[{speaker:'女',text:'朝(あさ)ごはんは何(なに)を食(た)べましたか。'},{speaker:'男',text:'パンと卵(たまご)を食べました。'},{speaker:'女',text:'飲(の)み物(もの)は？'},{speaker:'男',text:'牛乳(ぎゅうにゅう)を飲みました。'}], options:['パンと卵','ご飯と味噌汁','おにぎり','何も食べなかった'], correct:'パンと卵', exp:'The man ate bread and eggs for breakfast.'},
  {id:'n5_listening_008', q:'女の人の趣味は何ですか。', qp:'おんなのひとの しゅみは なんですか。', script:[{speaker:'男',text:'趣味(しゅみ)は何(なん)ですか。'},{speaker:'女',text:'写真(しゃしん)を撮(と)ることです。'},{speaker:'男',text:'いいですね。'}], options:['写真を撮ること','料理','読書','音楽'], correct:'写真を撮ること', exp:'The woman\'s hobby is taking photos.'},
  {id:'n5_listening_009', q:'男の人は何時に起きますか。', qp:'おとこのひとは なんじに おきますか。', script:[{speaker:'女',text:'毎朝(まいあさ)何時(なんじ)に起(お)きますか。'},{speaker:'男',text:'6時(ろくじ)に起きます。'},{speaker:'女',text:'早(はや)いですね。'}], options:['5時','6時','7時','8時'], correct:'6時', exp:'The man wakes up at 6 o\'clock.'},
  {id:'n5_listening_010', q:'女の人は何を買いますか。', qp:'おんなのひとは なにを かいますか。', script:[{speaker:'女',text:'すみません。この赤(あか)い傘(かさ)をください。'},{speaker:'男',text:'はい。500円(えん)です。'},{speaker:'女',text:'じゃ、これをお願(ねが)いします。'}], options:['赤い傘','青い傘','赤いかばん','帽子'], correct:'赤い傘', exp:'The woman buys a red umbrella.'},
  {id:'n5_listening_011', q:'男の人の家族は何人ですか。', qp:'おとこのひとの かぞくは なんにんですか。', script:[{speaker:'女',text:'家族(かぞく)は何人(なんにん)ですか。'},{speaker:'男',text:'4人(よにん)です。父(ちち)と母(はは)と姉(あね)と私(わたし)です。'}], options:['3人','4人','5人','6人'], correct:'4人', exp:'The man\'s family has 4 members: father, mother, older sister, and himself.'},
  {id:'n5_listening_012', q:'二人はどこで食べますか。', qp:'ふたりは どこで たべますか。', script:[{speaker:'男',text:'昼(ひる)ごはん、どこで食(た)べましょうか。'},{speaker:'女',text:'あの新(あたら)しいラーメン屋(や)はどうですか。'},{speaker:'男',text:'いいですね。行(い)きましょう。'}], options:['ラーメン屋','家','コンビニ','カフェ'], correct:'ラーメン屋', exp:'They decided to eat at the new ramen shop.'},
  {id:'n5_listening_013', q:'明日の天気はどうですか。', qp:'あしたの てんきは どうですか。', script:[{speaker:'男',text:'明日(あした)の天気(てんき)はどうですか。'},{speaker:'女',text:'明日は雨(あめ)です。傘(かさ)を持(も)っていってください。'}], options:['晴れ','雨','雪','曇り'], correct:'雨', exp:'Tomorrow\'s weather will be rainy.'},
  {id:'n5_listening_014', q:'男の人は何語を勉強していますか。', qp:'おとこのひとは なにごを べんきょうしていますか。', script:[{speaker:'女',text:'何語(なにご)を勉強(べんきょう)していますか。'},{speaker:'男',text:'中国語(ちゅうごくご)を勉強しています。'},{speaker:'女',text:'すごいですね。'}], options:['日本語','中国語','英語','韓国語'], correct:'中国語', exp:'The man is studying Chinese.'},
  {id:'n5_listening_015', q:'女の人はいつ日本に来ましたか。', qp:'おんなのひとは いつ にほんに きましたか。', script:[{speaker:'男',text:'いつ日本(にほん)に来(き)ましたか。'},{speaker:'女',text:'去年(きょねん)の4月(しがつ)に来ました。'},{speaker:'男',text:'もう1年(いちねん)ですね。'}], options:['去年の4月','今年の4月','去年の1月','3年前'], correct:'去年の4月', exp:'The woman came to Japan last April.'},
  {id:'n5_listening_016', q:'男の人はどうやって学校に行きますか。', qp:'おとこのひとは どうやって がっこうに いきますか。', script:[{speaker:'女',text:'学校(がっこう)まで何(なに)で行(い)きますか。'},{speaker:'男',text:'自転車(じてんしゃ)で行きます。15分(ふん)ぐらいです。'}], options:['バス','電車','自転車','歩いて'], correct:'自転車', exp:'The man goes to school by bicycle, about 15 minutes.'},
  {id:'n5_listening_017', q:'女の人は何がほしいですか。', qp:'おんなのひとは なにが ほしいですか。', script:[{speaker:'男',text:'誕生日(たんじょうび)に何(なに)がほしいですか。'},{speaker:'女',text:'新(あたら)しいかばんがほしいです。'},{speaker:'男',text:'どんな色(いろ)がいいですか。'},{speaker:'女',text:'黒(くろ)がいいです。'}], options:['かばん','靴','時計','服'], correct:'かばん', exp:'The woman wants a new bag (black) for her birthday.'},
  {id:'n5_listening_018', q:'テストは何時からですか。', qp:'てすとは なんじからですか。', script:[{speaker:'女',text:'テストは何時(なんじ)からですか。'},{speaker:'男',text:'10時(じゅうじ)からです。'},{speaker:'女',text:'何時に終(お)わりますか。'},{speaker:'男',text:'12時(じゅうにじ)に終わります。'}], options:['9時','10時','11時','12時'], correct:'10時', exp:'The test starts at 10 o\'clock.'},
  {id:'n5_listening_019', q:'男の人は昨日何をしましたか。', qp:'おとこのひとは きのう なにを しましたか。', script:[{speaker:'女',text:'昨日(きのう)は何(なに)をしましたか。'},{speaker:'男',text:'友達(ともだち)と映画(えいが)を見(み)ました。とてもおもしろかったです。'}], options:['映画を見ました','買い物をしました','勉強しました','料理をしました'], correct:'映画を見ました', exp:'The man watched a movie with a friend yesterday.'},
  {id:'n5_listening_020', q:'女の人はどこに住んでいますか。', qp:'おんなのひとは どこに すんでいますか。', script:[{speaker:'男',text:'どこに住(す)んでいますか。'},{speaker:'女',text:'東京(とうきょう)の新宿(しんじゅく)に住んでいます。'},{speaker:'男',text:'便利(べんり)ですね。'}], options:['渋谷','新宿','池袋','上野'], correct:'新宿', exp:'The woman lives in Shinjuku, Tokyo.'},
  {id:'n5_listening_021', q:'男の人は何人兄弟ですか。', qp:'おとこのひとは なんにんきょうだいですか。', script:[{speaker:'女',text:'兄弟(きょうだい)はいますか。'},{speaker:'男',text:'はい、弟(おとうと)が一人(ひとり)います。'},{speaker:'女',text:'じゃ、二人兄弟(ふたりきょうだい)ですね。'}], options:['一人っ子','二人兄弟','三人兄弟','四人兄弟'], correct:'二人兄弟', exp:'The man has one younger brother, so they are two siblings.'},
  {id:'n5_listening_022', q:'女の人はコーヒーに何を入れますか。', qp:'おんなのひとは こーひーに なにを いれますか。', script:[{speaker:'男',text:'コーヒーに砂糖(さとう)を入(い)れますか。'},{speaker:'女',text:'砂糖はいりません。ミルクだけお願(ねが)いします。'}], options:['砂糖だけ','ミルクだけ','砂糖とミルク','何も入れない'], correct:'ミルクだけ', exp:'The woman only wants milk in her coffee, no sugar.'},
  {id:'n5_listening_023', q:'二人は何時に待ち合わせますか。', qp:'ふたりは なんじに まちあわせますか。', script:[{speaker:'男',text:'明日(あした)、2時(にじ)に会(あ)いましょう。'},{speaker:'女',text:'2時は少(すこ)し早(はや)いです。3時(さんじ)はどうですか。'},{speaker:'男',text:'わかりました。3時にしましょう。'}], options:['1時','2時','3時','4時'], correct:'3時', exp:'They agreed to meet at 3 o\'clock instead of 2.'},
  {id:'n5_listening_024', q:'男の人の好きな食べ物は何ですか。', qp:'おとこのひとの すきな たべものは なんですか。', script:[{speaker:'女',text:'好(す)きな食(た)べ物(もの)は何(なん)ですか。'},{speaker:'男',text:'寿司(すし)が一番(いちばん)好きです。毎週(まいしゅう)食べます。'}], options:['ラーメン','寿司','カレー','うどん'], correct:'寿司', exp:'The man\'s favorite food is sushi.'},
  {id:'n5_listening_025', q:'女の人は何を忘れましたか。', qp:'おんなのひとは なにを わすれましたか。', script:[{speaker:'女',text:'あっ、教科書(きょうかしょ)を忘(わす)れました。'},{speaker:'男',text:'大丈夫(だいじょうぶ)ですよ。一緒(いっしょ)に見(み)ましょう。'}], options:['ノート','教科書','ペン','お弁当'], correct:'教科書', exp:'The woman forgot her textbook.'},
];

const lPath = process.argv[3];
const lData = scenarios.map(s => ({
  id: s.id, category:'mock_exam', subCategory:'listening',
  audioUrl:`/assets/audio/${s.id}.mp3`,
  question: s.q, q_pronunciation: s.qp,
  script: s.script, options: s.options,
  correctAnswer: s.correct, explanation: s.exp
}));

let lContent = fs.readFileSync(lPath, 'utf-8');
const existing = JSON.parse(lContent);
existing.push(...lData);
fs.writeFileSync(lPath, JSON.stringify(existing, null, 2) + '\n');
console.log(`Added ${lData.length} listening questions (total: ${existing.length})`);
