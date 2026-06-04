// Generate 70 additional N5 conjugation questions (n5_conj_31 to n5_conj_100)
const questions = [
  // て form
  {id:'n5_conj_31', kanji:['飲んで ください'], hiragana:['のんで ください'], english:['Please drink','Drink, please']},
  {id:'n5_conj_32', kanji:['聞いて ください'], hiragana:['きいて ください'], english:['Please listen','Please ask']},
  {id:'n5_conj_33', kanji:['座って ください'], hiragana:['すわって ください'], english:['Please sit down','Please take a seat']},
  {id:'n5_conj_34', kanji:['立って ください'], hiragana:['たって ください'], english:['Please stand up']},
  {id:'n5_conj_35', kanji:['走って います'], hiragana:['はしって います'], english:['I am running','Running now']},
  {id:'n5_conj_36', kanji:['話して います'], hiragana:['はなして います'], english:['I am speaking','Speaking now']},
  {id:'n5_conj_37', kanji:['歩いて います'], hiragana:['あるいて います'], english:['I am walking','Walking now']},
  {id:'n5_conj_38', kanji:['遊んで います'], hiragana:['あそんで います'], english:['I am playing','Playing now']},
  {id:'n5_conj_39', kanji:['持って きて ください'], hiragana:['もって きて ください'], english:['Please bring it']},
  {id:'n5_conj_40', kanji:['ここに 来て ください'], hiragana:['ここに きて ください'], english:['Please come here']},
  // ない form
  {id:'n5_conj_41', kanji:['走らないで ください'], hiragana:['はしらないで ください'], english:['Please do not run','Please don\'t run']},
  {id:'n5_conj_42', kanji:['触らないで ください'], hiragana:['さわらないで ください'], english:['Please do not touch','Please don\'t touch']},
  {id:'n5_conj_43', kanji:['食べないで ください'], hiragana:['たべないで ください'], english:['Please do not eat','Please don\'t eat']},
  {id:'n5_conj_44', kanji:['入らないで ください'], hiragana:['はいらないで ください'], english:['Please do not enter','Please don\'t enter']},
  {id:'n5_conj_45', kanji:['使わないで ください'], hiragana:['つかわないで ください'], english:['Please do not use','Please don\'t use']},
  // た form experience
  {id:'n5_conj_46', kanji:['聞いた ことが あります'], hiragana:['きいた ことが あります'], english:['I have heard it','Have heard']},
  {id:'n5_conj_47', kanji:['泳いだ ことが あります'], hiragana:['およいだ ことが あります'], english:['I have swum','Have swum before']},
  {id:'n5_conj_48', kanji:['飲んだ ことが あります'], hiragana:['のんだ ことが あります'], english:['I have drunk it','Have drunk']},
  {id:'n5_conj_49', kanji:['作った ことが あります'], hiragana:['つくった ことが あります'], english:['I have made it','Have made']},
  {id:'n5_conj_50', kanji:['走った ことが あります'], hiragana:['はしった ことが あります'], english:['I have run','Have run before']},
  // Dictionary form ability
  {id:'n5_conj_51', kanji:['料理を 作る ことが できます'], hiragana:['りょうりを つくる ことが できます'], english:['I can cook','Can cook']},
  {id:'n5_conj_52', kanji:['車を 運転する ことが できます'], hiragana:['くるまを うんてんする ことが できます'], english:['I can drive a car','Can drive']},
  {id:'n5_conj_53', kanji:['漢字を 読む ことが できます'], hiragana:['かんじを よむ ことが できます'], english:['I can read kanji','Can read kanji']},
  {id:'n5_conj_54', kanji:['ピアノを 弾く ことが できます'], hiragana:['ぴあのを ひく ことが できます'], english:['I can play piano','Can play piano']},
  // 前に (before)
  {id:'n5_conj_55', kanji:['食べる 前に'], hiragana:['たべる まえに'], english:['Before eating','Before I eat']},
  {id:'n5_conj_56', kanji:['出かける 前に'], hiragana:['でかける まえに'], english:['Before going out']},
  {id:'n5_conj_57', kanji:['会議の 前に'], hiragana:['かいぎの まえに'], english:['Before the meeting']},
  // たり form
  {id:'n5_conj_58', kanji:['歌ったり 踊ったり します'], hiragana:['うたったり おどったり します'], english:['I do things like singing and dancing','Sing and dance']},
  {id:'n5_conj_59', kanji:['走ったり 泳いだり します'], hiragana:['はしったり およいだり します'], english:['I do things like running and swimming']},
  {id:'n5_conj_60', kanji:['映画を 見たり 音楽を 聴いたり します'], hiragana:['えいがを みたり おんがくを きいたり します'], english:['I do things like watching movies and listening to music']},
  // たい form
  {id:'n5_conj_61', kanji:['水が 飲みたいです'], hiragana:['みずが のみたいです'], english:['I want to drink water','Want to drink water']},
  {id:'n5_conj_62', kanji:['新しい 服が 買いたいです'], hiragana:['あたらしい ふくが かいたいです'], english:['I want to buy new clothes']},
  {id:'n5_conj_63', kanji:['映画が 見たいです'], hiragana:['えいがが みたいです'], english:['I want to watch a movie']},
  {id:'n5_conj_64', kanji:['早く 帰りたいです'], hiragana:['はやく かえりたいです'], english:['I want to go home early']},
  {id:'n5_conj_65', kanji:['休みたく ないです'], hiragana:['やすみたく ないです'], english:['I do not want to rest','I don\'t want to take a break']},
  // ましょう / ませんか
  {id:'n5_conj_66', kanji:['お茶を 飲みましょう'], hiragana:['おちゃを のみましょう'], english:['Let\'s drink tea']},
  {id:'n5_conj_67', kanji:['一緒に 勉強しませんか'], hiragana:['いっしょに べんきょうしませんか'], english:['Won\'t you study with me?','Would you like to study together?']},
  {id:'n5_conj_68', kanji:['散歩に 行きましょう'], hiragana:['さんぽに いきましょう'], english:['Let\'s go for a walk']},
  {id:'n5_conj_69', kanji:['ここで 食べませんか'], hiragana:['ここで たべませんか'], english:['Won\'t you eat here?','Would you like to eat here?']},
  // てもいい / てはいけません
  {id:'n5_conj_70', kanji:['ここで 座っても いいですか'], hiragana:['ここで すわっても いいですか'], english:['May I sit here?','Is it okay to sit here?']},
  {id:'n5_conj_71', kanji:['この本を 借りても いいですか'], hiragana:['このほんを かりても いいですか'], english:['May I borrow this book?']},
  {id:'n5_conj_72', kanji:['ここで 走っては いけません'], hiragana:['ここで はしっては いけません'], english:['You must not run here']},
  {id:'n5_conj_73', kanji:['携帯電話を 使っては いけません'], hiragana:['けいたいでんわを つかっては いけません'], english:['You must not use mobile phones']},
  // なる (become)
  {id:'n5_conj_74', kanji:['寒く なりました'], hiragana:['さむく なりました'], english:['It became cold','It got cold']},
  {id:'n5_conj_75', kanji:['上手に なりました'], hiragana:['じょうずに なりました'], english:['I became good at it','I got better']},
  {id:'n5_conj_76', kanji:['静かに なりました'], hiragana:['しずかに なりました'], english:['It became quiet']},
  {id:'n5_conj_77', kanji:['暗く なりました'], hiragana:['くらく なりました'], english:['It became dark','It got dark']},
  // ている (state/habit)
  {id:'n5_conj_78', kanji:['結婚 して います'], hiragana:['けっこん して います'], english:['I am married']},
  {id:'n5_conj_79', kanji:['知って います'], hiragana:['しって います'], english:['I know','I am aware']},
  {id:'n5_conj_80', kanji:['毎日 走って います'], hiragana:['まいにち はしって います'], english:['I run every day']},
  // てから (after doing)
  {id:'n5_conj_81', kanji:['ご飯を 食べてから 出かけます'], hiragana:['ごはんを たべてから でかけます'], english:['I go out after eating']},
  {id:'n5_conj_82', kanji:['手を 洗ってから 食べます'], hiragana:['てを あらってから たべます'], english:['I eat after washing my hands']},
  {id:'n5_conj_83', kanji:['宿題を してから 遊びます'], hiragana:['しゅくだいを してから あそびます'], english:['I play after doing homework']},
  // Mixed review
  {id:'n5_conj_84', kanji:['起きて ください'], hiragana:['おきて ください'], english:['Please wake up','Please get up']},
  {id:'n5_conj_85', kanji:['電気を 消して ください'], hiragana:['でんきを けして ください'], english:['Please turn off the light']},
  {id:'n5_conj_86', kanji:['ドアを 閉めて ください'], hiragana:['どあを しめて ください'], english:['Please close the door']},
  {id:'n5_conj_87', kanji:['薬を 飲んで ください'], hiragana:['くすりを のんで ください'], english:['Please take the medicine']},
  {id:'n5_conj_88', kanji:['笑わないで ください'], hiragana:['わらわないで ください'], english:['Please do not laugh','Please don\'t laugh']},
  {id:'n5_conj_89', kanji:['遅く ならないで ください'], hiragana:['おそく ならないで ください'], english:['Please don\'t be late']},
  {id:'n5_conj_90', kanji:['泣かないで ください'], hiragana:['なかないで ください'], english:['Please do not cry','Please don\'t cry']},
  {id:'n5_conj_91', kanji:['買った ことが ありません'], hiragana:['かった ことが ありません'], english:['I have never bought','Have never bought']},
  {id:'n5_conj_92', kanji:['乗った ことが ありません'], hiragana:['のった ことが ありません'], english:['I have never ridden','Have never ridden']},
  {id:'n5_conj_93', kanji:['ギターを 弾く ことが できます'], hiragana:['ぎたーを ひく ことが できます'], english:['I can play guitar','Can play guitar']},
  {id:'n5_conj_94', kanji:['自転車に 乗る ことが できます'], hiragana:['じてんしゃに のる ことが できます'], english:['I can ride a bicycle','Can ride a bike']},
  {id:'n5_conj_95', kanji:['友達に 会いたいです'], hiragana:['ともだちに あいたいです'], english:['I want to meet my friend']},
  {id:'n5_conj_96', kanji:['医者に なりたいです'], hiragana:['いしゃに なりたいです'], english:['I want to become a doctor']},
  {id:'n5_conj_97', kanji:['テニスを しましょう'], hiragana:['てにすを しましょう'], english:['Let\'s play tennis']},
  {id:'n5_conj_98', kanji:['窓を 開けても いいですか'], hiragana:['まどを あけても いいですか'], english:['May I open the window?']},
  {id:'n5_conj_99', kanji:['この水は 飲んでは いけません'], hiragana:['このみずは のんでは いけません'], english:['You must not drink this water']},
  {id:'n5_conj_100', kanji:['日本語が 上手に なりたいです'], hiragana:['にほんごが じょうずに なりたいです'], english:['I want to become good at Japanese']},
];

const fs = require('fs');
const filePath = process.argv[2];
let content = fs.readFileSync(filePath, 'utf-8');

const lines = questions.map(q => {
  const eng = JSON.stringify(q.english);
  const k = JSON.stringify(q.kanji);
  const h = JSON.stringify(q.hiragana);
  return `  { id: '${q.id}', type: 'sentence', kanji: ${k}, hiragana: ${h}, english: ${eng} }`;
});

const output = ',\n' + lines.join(',\n') + '\n';
content = content.replace(/\n\];\s*$/, output + '];\n');
fs.writeFileSync(filePath, content);
console.log(`Added ${questions.length} questions`);
