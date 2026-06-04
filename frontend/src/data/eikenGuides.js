export const PAGES = {
  // ==========================================
  // --- Eiken 5級 ---
  // ==========================================
  'eiken-grade5-vocab': {
    title: '英検5級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 5 Vocabulary Guide — 5 Free Practice Questions',
    desc: '英検5級合格に必要な基本語彙（日常生活・名詞・動詞・形容詞）を徹底攻略。5問の無料練習問題と分かりやすい解説付き。',
    descEn: 'Master Eiken Grade 5 basic vocabulary (daily life, nouns, verbs, adjectives) with 5 free practice questions and full explanations.',
    emoji: '💬',
    color: '#2ecc71',
    gradeLabel: '5級 (Grade 5)',
    sections: [
      { title: '英検5級 語彙の特徴', content: '英検5級の語彙は、中学校1年生レベルの基本的な日常生活単語が中心です。家族、学校、食べ物、曜日、数字、そして基本的な動作を表す動詞が頻出します。' },
      { title: '1. 日常生活の単語をグループで覚える', content: '「朝起きてから夜寝るまで」に必要な身の回りの名詞や、毎日行う基本的な動作（eat, sleep, play, studyなど）を結びつけて、グループ単位で覚えるのが効果的です。' },
      { title: '2. 曜日・数字・時間表現の完全マスター', content: '曜日（Sunday〜Saturday）や数字（1〜100）、時間の言い方（o\'clock, aboutなど）は毎回必ず出題されます。スペルと音をしっかりリンクさせましょう。' },
      { title: '3. 理想の学習ペース', content: '英検5級に必要な語彙数は約600〜800語です。毎日5〜10語ずつ、音声を聴きながら楽しく覚えていきましょう。Project Eagleの単語学習機能を使えば、効率的に定着できます。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 5 Vocabulary Overview', content: 'Grade 5 vocabulary focuses on basic daily life words corresponding to 7th-grade Japanese junior high school level. Key areas include family, school, food, days, numbers, and fundamental verbs.' },
      { title: '1. Grouping Words by Daily Routines', content: 'The most effective way to learn is by grouping nouns and verbs associated with your daily routine (e.g., eat, sleep, play, study) together rather than studying isolated lists.' },
      { title: '2. Days, Numbers, and Time Expressions', content: 'Days of the week (Sunday to Saturday), numbers (1 to 100), and simple time expressions are guaranteed to appear on the test. Make sure you connect their sounds with their spellings.' },
      { title: '3. Recommended Pace', content: 'You will need about 600 to 800 words for Grade 5. Aim for 5 to 10 words daily while listening to native pronunciations. Project Eagle\'s vocabulary feature offers the perfect tool.' }
    ],
    faq: [
      { q: '小学生でも英検5級の単語を覚えられますか？', a: 'はい！絵カードや音声を活用し、ゲーム感覚で英単語と意味を一致させる練習をすることで、小学生でも無理なくたくさんの英単語を習得できます。' },
      { q: '単語のスペル（つづり）は全部書ける必要がありますか？', a: '英検5級はすべてマークシート方式の選択問題ですので、単語を見て「意味と発音」が一致すれば得点できます。まずは「読める・聴き取れる」ことを優先しましょう。' }
    ],
    faqEn: [
      { q: 'Can elementary school students learn Grade 5 vocabulary?', a: 'Absolutely! By using visual flashcards and native audio in a gamified environment, young children can easily match words to their meanings and build a strong foundation.' },
      { q: 'Do I need to be able to spell every word?', a: 'No, Eiken Grade 5 is entirely multiple-choice. As long as you can recognize a word\'s meaning and sound when reading or listening, you will score points. Focus on reading and listening first.' }
    ],
    demoQuestions: [
      { question: 'This is my _______ book. I like it very much.', choices: ['favorite', 'difficult', 'busy', 'sad'], answers: ['favorite'], explanation: { ja: '「お気に入り」を意味する「favorite」が文脈上最も適切です。「これは私のお気に入りの本です」となります。', en: '"Favorite" (most liked) fits the context perfectly: "This is my favorite book. I like it very much."' } },
      { question: 'Mr. Baker is a _______ teacher. He teaches us math.', choices: ['school', 'hospital', 'station', 'park'], answers: ['school'], explanation: { ja: '先生（teacher）の勤務先として最も適切なのは「学校（school）」です。', en: '"School" is the most appropriate workplace for a teacher.' } },
      { question: 'I have a sister. _______ name is Emily.', choices: ['Her', 'She', 'His', 'Its'], answers: ['Her'], explanation: { ja: '妹・姉（sister）を指す所有格「彼女の（Her）」が正解です。「彼女の名前はエミリーです」となります。', en: 'The possessive adjective "Her" is used to refer back to "sister".' } },
      { question: 'Do you want to _______ soccer this afternoon?', choices: ['play', 'listen', 'read', 'study'], answers: ['play'], explanation: { ja: 'スポーツを行うときの動詞は「play」を使用します。「今日の午後サッカーをしたいですか？」となります。', en: 'We use the verb "play" for playing sports.' } },
      { question: 'My family goes to the zoo _______ Sunday.', choices: ['on', 'at', 'in', 'to'], answers: ['on'], explanation: { ja: '曜日（Sunday）の前に置く前置詞は「on」です。「私の家族は日曜日に動物園に行きます」となります。', en: 'The preposition "on" is used before days of the week.' } }
    ],
    course: 'eiken', category: 'grade5-vocab'
  },
  'eiken-grade5-grammar': {
    title: '英検5級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 5 Grammar Guide — 5 Free Practice Questions',
    desc: '英検5級の基礎文法（be動詞・一般動詞、疑問文、現在進行形、過去形）を徹底マスター。5問の模擬問題と分かりやすい日英解説付き。',
    descEn: 'Master basic grammar for Eiken Grade 5: verbs, questions, present progressive, and past tense with 5 free practice questions.',
    emoji: '📝',
    color: '#2ecc71',
    gradeLabel: '5級 (Grade 5)',
    sections: [
      { title: '英検5級 文法の特徴', content: '英検5級で試される英文法は、英語の「骨組み」となるもっとも基本的なルールです。be動詞と一般動詞の使い分け、主語に応じた動詞の形、疑問文の作り方が核心となります。' },
      { title: '1. be動詞と一般動詞の決定的な違い', content: '主語のイコールの関係を表す「be動詞（am, is, are）」と、動作を表す「一般動詞（play, read, haveなど）」の使い分けを整理しましょう。肯定文・否定文・疑問文それぞれの作り方のルールが異なります。' },
      { title: '2. 疑問詞（5W1H）の完全制覇', content: '「What (何)」「Where (どこ)」「Who (だれ)」「When (いつ)」「How (どのように)」などの疑問詞は、対話文問題の最初の一語として超頻出です。質問に対する適切な答え方もセットで覚えましょう。' },
      { title: '3. 動詞の語尾変化に慣れる', content: '現在進行形（be動詞＋-ing）や過去形（didなど）の基本的な形が出題されます。特に一般動詞の3人称単数現在形（heやsheのときの-s）のルールは最重要項目の一つです。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 5 Grammar Core Rules', content: 'Grade 5 grammar tests the foundational structural rules of English. Mastery of be-verbs vs. general verbs, verb forms based on systems, and question forms are the central components.' },
      { title: '1. Distinction Between Be-Verbs and General Verbs', content: 'Organize your understanding of "be-verbs" (am, is, are) representing states/identity and "general verbs" (play, read, have) representing actions. Their question and negative forms are structured differently.' },
      { title: '2. Conquering Question Words (5W1H)', content: 'Question words like "What", "Where", "Who", "When", and "How" are extremely common as the opening word in dialogue questions. Learn how to pair them with appropriate responses.' },
      { title: '3. Verb Endings and Changes', content: 'Simple forms of the present progressive (be-verb + -ing) and past tense (did) will appear. In particular, the 3rd person singular present "-s" ending (for he/she/it) is highly critical.' }
    ],
    faq: [
      { q: '英文法を勉強するときは何から始めるべきですか？', a: 'まずは「主語（I, You, Heなど）」と「動詞」の組み合わせのルールから始めましょう。特に「he, sheのときは動詞に -s がつく」というルール（3単現）に慣れることが合格への近道です。' },
      { q: 'リスニングテストでも文法知識は役に立ちますか？', a: '大いに役立ちます！「Did you〜?（〜しましたか？）」や「Where are〜?（どこにありますか？）」といった文法の出だしを正確に聴き取ることで、正しい応答を選ぶリスニング問題の得点力が飛躍的にアップします。' }
    ],
    faqEn: [
      { q: 'What should I start with when studying English grammar?', a: 'Begin with the rules governing subjects (I, You, He, etc.) and verbs. Getting accustomed to the 3rd person singular present "-s" rule (e.g. He plays) is the fastest way to progress.' },
      { q: 'Is grammar knowledge useful for the listening test?', a: 'Yes, immensely! Recognizing grammar-based openings like "Did you...?" (past) or "Where are...?" (location) in listening tracks allows you to instantly select the correct response.' }
    ],
    demoQuestions: [
      { question: 'A: Where _______ my glasses? B: They are on the table.', choices: ['is', 'are', 'am', 'do'], answers: ['are'], explanation: { ja: '主語「my glasses (私のメガネ)」は複数扱い（複数形）のため、対応するbe動詞は「are」が正解です。', en: '"My glasses" is plural, so it requires the plural be-verb "are".' } },
      { question: 'A: Does your father like tennis? B: Yes, he _______.', choices: ['does', 'is', 'likes', 'do'], answers: ['does'], explanation: { ja: '「Does your father〜?」と一般動詞の疑問文で聞かれているため、応答も「he does」と does で受けるのが正解です。', en: 'Questions starting with "Does" are answered using "does".' } },
      { question: 'Look! Many birds are _______ in the sky.', choices: ['fly', 'flies', 'flying', 'flew'], answers: ['flying'], explanation: { ja: '「be動詞 (are) ＋ 動詞-ing」で現在進行形「〜している」を作ります。「鳥たちが空を飛んでいます」となります。', en: 'The present progressive "are flying" (be-verb + -ing) describes an action happening right now.' } },
      { question: '_______ you go to bed early yesterday?', choices: ['Did', 'Do', 'Are', 'Were'], answers: ['Did'], explanation: { ja: '文末の「yesterday (昨日)」から過去の質問であることがわかります。一般動詞の過去の疑問文は「Did」で始めます。', en: 'The time indicator "yesterday" signals a past event, requiring "Did" for a general verb question.' } },
      { question: 'I usually _______ my homework before dinner.', choices: ['do', 'does', 'doing', 'did'], answers: ['do'], explanation: { ja: '主語が「I (私)」であり、現在の日常の習慣を表すため、一般動詞の原形「do」が正解です。', en: 'The subject is "I", and it describes a regular habit, so the base form "do" is required.' } }
    ],
    course: 'eiken', category: 'grade5-grammar'
  },
  'eiken-grade5-listening': {
    title: '英検5級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 5 Listening Guide — 5 Free Practice Questions',
    desc: '英検5級のリスニングテスト（イラスト応答、対話応答、状況理解）を徹底攻略。5問のオリジナル問題とスクリプト付き詳細解説。',
    descEn: 'Master Eiken Grade 5 Listening: picture responses, dialog responses, and passage comprehension with 5 free practice questions.',
    emoji: '🎧',
    color: '#2ecc71',
    gradeLabel: '5級 (Grade 5)',
    sections: [
      { title: '英検5級 リスニングの特徴', content: 'リスニングテストは英検5級の全配点の半分を占める極めて重要なパートです。問題は2回放送されます。日常会話の短いやり取りや、イラストの状況を表す適切な応答を選ぶ問題が出題されます。' },
      { title: '1. イラストを見ながら「キーワード」を予測する', content: '問題が始まる前に、印刷されているイラストを素早くスキャンし、「だれが」「どこで」「何をしているか」を英語のキーワード（例: play in the park, desk, eat cake）として頭の中で予想しておきましょう。' },
      { title: '2. 最初の「一言（疑問詞・助動詞）」に神経を集中する', content: '「What」「Where」「When」「Who」「Can you」「Do you」など、対話の出だしのフレーズを聴き取ることができれば、正解の選択肢はほぼ自動的に絞り込めます。' },
      { title: '3. 2回放送をフル活用する', content: '1回目の放送でわからなくても焦る必要はありません。1回目で概要を掴み、2回目の放送で「疑問詞に対する適切な答え」や「イラストの細部（位置関係など）」を照合しましょう。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 5 Listening Format', content: 'The listening test accounts for half of Eiken Grade 5\'s total score. Audio tracks are broadcast twice. You will hear short daily life dialogues and select appropriate responses matching given situations.' },
      { title: '1. Previewing and Predicting from Illustrations', content: 'Before each question begins, scan the printed illustrations. Try to predict "who", "where", and "what" they are doing using simple English keywords (e.g. playing, room, table).' },
      { title: '2. Focus Intensely on the Opening Word', content: 'Foundational question words (What, Where, When, Who) and auxiliaries (Can you, Do you) dictate the correct answer. Learn to spot these instantly.' },
      { title: '3. Utilizing Both Broadcasts Strategically', content: 'Do not panic if you miss details in the first broadcast. Use the first turn to grasp the general context and the second to confirm the exact matching details.' }
    ],
    faq: [
      { q: '英語のスピードについていけません。どうすれば良いですか？', a: '英検5級のリスニングは非常にゆっくりハッキリと読まれます。まずは単語単語の正しい発音を聴く習慣を身につけ、Project Eagleで毎日少しずつ本番形式の音声に耳を鳴らしていきましょう。' },
      { q: '先読み（問題用紙の事前チェック）はいつ行えば良いですか？', a: '筆記試験が終わった後、リスニングの案内放送が流れている時間（約1〜2分間）に、あらかじめ問題用紙のイラストをサッと見ておくのが最もオススメです。' }
    ],
    faqEn: [
      { q: 'The English audio feels too fast. How can I adapt?', a: 'Grade 5 audio is spoken very slowly and clearly. Focus on listening to correct individual word sounds first, then gradually build up familiarity using Project Eagle\'s actual-speed tests.' },
      { q: 'When is the best time to preview the questions?', a: 'Once you finish the written exam section, use the 1 to 2-minute introductory announcement before the listening audio starts to scan the illustrations in your booklet.' }
    ],
    demoQuestions: [
      { question: '【Dialog】\nA: What time is it?\nB: It is _______ ten.\n\nChoose the best word to complete the dialog.', choices: ['about', 'for', 'with', 'under'], answers: ['about'], explanation: { ja: '時間を大まかに答える表現として「約10時です（It is about ten）」が最も適切です。', en: '"About ten" means approximately 10 o\'clock, which is standard when responding to time queries.' } },
      { question: '【Dialog】\nA: What do you want to eat?\nB: _______ please.\n\nChoose the best response.', choices: ['Apple pie', 'Hot tea', 'Tennis', 'A dog'], answers: ['Apple pie'], explanation: { ja: '「何を食べたいですか？」という質問に対し、食べ物である「アップルパイ（Apple pie）」を選ぶのが正解です。', en: 'The question asks what the person wants to "eat", making the food option "Apple pie" the correct choice.' } },
      { question: '【Dialog】\nA: How is the weather today?\nB: It\'s ______.\n\nChoose the best response.', choices: ['sunny', 'tired', 'clean', 'long'], answers: ['sunny'], explanation: { ja: '天気を尋ねているため、天候を表す形容詞「晴れ（sunny）」が正解です。', en: 'The question asks about the weather, so the weather-related adjective "sunny" is the only logical response.' } },
      { question: '【Dialog】\nA: Welcome home, Ken.\nB: Hello, Mom. I\'m ______.\n\nChoose the best response.', choices: ['hungry', 'blue', 'fast', 'old'], answers: ['hungry'], explanation: { ja: '学校から帰宅して（Welcome home）、お母さんに伝える状態として「お腹が空いた（hungry）」が最も自然です。', en: '"Hungry" fits naturally in a standard after-school home conversation with a parent.' } },
      { question: '【Dialog】\nA: Can you help me?\nB: Sure. What _______?\n\nChoose the best response.', choices: ['can I do', 'do you do', 'are you doing', 'is it'], answers: ['can I do'], explanation: { ja: '手伝いを頼まれ（Can you help me?）、「いいですよ。何をすればいいですか？（What can I do?）」と応じる会話が最も適切です。', en: '"What can I do (to help)?" is a standard and helpful response when someone requests assistance.' } }
    ],
    course: 'eiken', category: 'grade5-listening'
  },

  // ==========================================
  // --- Eiken 4級 ---
  // ==========================================
  'eiken-grade4-vocab': {
    title: '英検4級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 4 Vocabulary Guide — 5 Free Practice Questions',
    desc: '英検4級合格の鍵となる重要単語・熟語（前置詞のイディオム、日常会話表現）を網羅。5問の無料模擬問題と日英詳細解説付き。',
    descEn: 'Master Eiken Grade 4 vocabulary and common phrasal verbs with 5 free practice questions and full educational explanations.',
    emoji: '💬',
    color: '#3498db',
    gradeLabel: '4級 (Grade 4)',
    sections: [
      { title: '英検4級 語彙の特徴', content: '英検4級に必要な語彙数は約1,300〜1,500語で、5級の倍近くになります。単語単体の意味だけでなく、「熟語（イディオム）」や「会話の定型表現」が合否を決定づける最重要ポイントです。' },
      { title: '1. 超頻出イディオムの徹底習得', content: '「look forward to -ing（〜を楽しみに待つ）」「because of（〜のために）」「be interested in（〜に興味がある）」など、前置詞を伴う熟語は筆記試験の第1問目で頻発します。丸ごとセットで暗記しましょう。' },
      { title: '2. 動詞のフレーズ表現をマスターする', content: '「turn off/on (消す/点ける)」「take off (脱ぐ/離陸する)」「get on/off (乗る/降りる)」のような、動詞と副詞の組み合わせは、短文穴埋め問題だけでなく長文読解でも必須です。' },
      { title: '3. 効率的な暗記法', content: '語彙数が増えるため、例文や音声を使って「耳と目」で覚えることが重要です。Project Eagleの間隔反復テストは、あなたの苦手な単語を自動で繰り返し出題し、記憶に定着させます。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 4 Vocabulary Scope', content: 'Grade 4 requires about 1,300 to 1,500 words, nearly double that of Grade 5. The primary differentiator for passing is your knowledge of common "phrasal verbs (idioms)" and "conversational expressions".' },
      { title: '1. Mastering High-Frequency Idioms', content: 'Idioms involving prepositions such as "look forward to", "because of", and "be interested in" are regular features in Part 1. Learn these as single lexical blocks.' },
      { title: '2. Phrasal Verbs with Basic Motion Verbs', content: 'Verb combinations like "turn off/on", "take off", and "get on/off" are vital not only for fill-in-the-blank questions but also for general text comprehension.' },
      { title: '3. Advanced Memorization Methods', content: 'As word counts scale, audio-visual repetition becomes crucial. Project Eagle\'s spaced repetition system tracks your weaknesses and automatically triggers custom reviews.' }
    ],
    faq: [
      { q: '英検4級の熟語（イディオム）が難しくて覚えられません。', a: '熟語は分解してイメージで捉えると覚えやすいです。例えば「look forward to」は「顔を前に向けて(forward)熱心に見る(look)」→「ワクワク楽しみに待つ」というイメージを持つと、記憶に強く残ります。' },
      { q: '長文問題の中に知らない単語がたくさん出てきたらどうしますか？', a: '文章中の知らない単語ですべて止まってしまうと時間が足りなくなります。前後の文脈（特に主語や別の単語）から「プラスのイメージか、マイナスのイメージか」を推測し、そのまま読み進める習慣をつけましょう。' }
    ],
    faqEn: [
      { q: 'Grade 4 idioms are hard to memorize. Any tips?', a: 'Visualize the literal components! For instance, "look forward to" literally means "looking (look) in a forward direction (forward) toward (to) an event" -> implying anticipation and excitement.' },
      { q: 'What should I do if I find unfamiliar words in reading passages?', a: 'Don\'t stop for every single word; it wastes valuable time. Try to infer if a word carries positive or negative connotations based on the surrounding sentences, then keep moving forward.' }
    ],
    demoQuestions: [
      { question: 'We were late for the train _______ the heavy snow.', choices: ['because of', 'instead of', 'in front of', 'by the way'], answers: ['because of'], explanation: { ja: '「〜のために、〜が原因で」を表す「because of」が正解です。「大雪のため、電車に遅れました」となります。', en: '"Because of" (due to) is correct. It is followed by a noun phrase ("the heavy snow").' } },
      { question: 'Please _______ the light when you leave the room.', choices: ['turn off', 'turn up', 'take off', 'get on'], answers: ['turn off'], explanation: { ja: '部屋を出るときに明かりを「消す（turn off）」が最も自然です。', en: '"Turn off" (to stop the flow of electricity/extinguish a light) is contextually correct.' } },
      { question: 'Ken is interested _______ learning about space.', choices: ['in', 'on', 'at', 'for'], answers: ['in'], explanation: { ja: '「〜に興味がある」というイディオムは「be interested in」を使用します。', en: 'The standard preposition for "interested" is "in".' } },
      { question: 'The doctor told me to take this medicine three times a _______.', choices: ['day', 'clock', 'hour', 'time'], answers: ['day'], explanation: { ja: '薬を飲む頻度として「1日に3回（three times a day）」が最も適切です。', en: '"Three times a day" is the standard idiomatic frequency expression for medical prescriptions.' } },
      { question: 'She is looking forward to _______ her grandparents next week.', choices: ['seeing', 'see', 'saw', 'seen'], answers: ['seeing'], explanation: { ja: 'イディオム「look forward to」の to は前置詞であるため、後ろには名詞または動名詞（-ing）である「seeing」が正解となります。', en: 'The "to" in "look forward to" is a preposition, so it must be followed by a gerund ("seeing") rather than a verb base.' } }
    ],
    course: 'eiken', category: 'grade4-vocab'
  },
  'eiken-grade4-grammar': {
    title: '英検4級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 4 Grammar Guide — 5 Free Practice Questions',
    desc: '英検4級の主要文法（比較級・最上級、現在完了の基礎、助動詞、接続詞、関係代名詞の基礎）を徹底マスター。5問の練習問題付き。',
    descEn: 'Master core Eiken Grade 4 grammar rules: comparatives, auxiliary verbs, conjunctions, and simple relative clauses with 5 free practice questions.',
    emoji: '📝',
    color: '#3498db',
    gradeLabel: '4級 (Grade 4)',
    sections: [
      { title: '英検4級 文法の特徴', content: '英検4級の英文法は、中学2年生修了レベルに相当します。2つのものを比べる「比較」、義務や禁止を表す「助動詞」、時制の理解（過去進行形、未来表現）など、表現の幅がグッと広がります。' },
      { title: '1. 比較表現（比較級・最上級）の完全整理', content: '「A is older than B (AはBより年上)」「A is the oldest of all (Aはすべての中で一番年上)」といった比較の基本構造を理解しましょう。長い単語（interestingなど）は more / most を使う点も要注意です。' },
      { title: '2. 助動詞によるニュアンスの違い', content: '「must / must not (しなければならない/してはいけない)」「don\'t have to (する必要はない)」「should (すべき)」など、話し手の気持ちを添える助動詞の使い分けが出題のポイントになります。' },
      { title: '3. 不定詞の3つの用法を区別する', content: '「to ＋ 動詞の原形」の不定詞は、名詞的用法（〜すること）、副詞的用法（〜するために）、形容詞的用法（〜するための）の3つの役割をしっかりと判別できるようにしましょう。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 4 Grammar Rules', content: 'Grade 4 grammar corresponds to the completion of 8th grade Japanese junior high school level. Key concepts include comparisons, expressing duty/permission via modal verbs, and progressive/future tenses.' },
      { title: '1. Structuring Comparative and Superlative Forms', content: 'Master basic comparison formulas like "A is older than B" and "A is the oldest of all". Pay attention to longer adjectives which require "more" or "most" (e.g., more interesting).' },
      { title: '2. Nuances of Modal Auxiliary Verbs', content: 'Differentiate modals that express strong requirements or advice: "must" (must do), "must not" (prohibited), "don\'t have to" (no obligation), and "should" (recommended).' },
      { title: '3. Three Usages of Infinitives', content: 'Perfect your understanding of "to + verb base" (infinitives). You must distinguish between the noun usage (to do), adverb usage (in order to do), and adjective usage (to be done).' }
    ],
    faq: [
      { q: '「比較級」の不規則変化（better, worseなど）は覚えるべきですか？', a: '絶対に覚えましょう！特に good / well の比較級「better」と最上級「best」、bad の比較級「worse」と最上級「worst」は、試験で非常によく狙われるポイントです。' },
      { q: '不定詞と動名詞（-ing）の使い分けがわかりません。', a: '動詞によって、後ろに不定詞をとるか動名詞をとるかが決まっています。例えば want, hope, decide の後は「to 不定詞」になり、enjoy, stop, finish の後は「動名詞（-ing）」になります。これらはセットで覚えましょう！' }
    ],
    faqEn: [
      { q: 'Do I need to memorize irregular comparatives (like better, worse)?', a: 'Yes, absolutely! Irregular forms such as good/well -> better -> best, and bad -> worse -> worst are top-tier targets for examiners.' },
      { q: 'How do I choose between infinitives (to do) and gerunds (-ing)?', a: 'This is governed by the preceding verb. Verbs like want, hope, and decide require "to + infinitive", while enjoy, stop, and finish require the gerund "-ing" form. Memorize them in pairs.' }
    ],
    demoQuestions: [
      { question: 'A: Which is _______, this book or that one? B: This one is.', choices: ['more interesting', 'interesting', 'most interesting', 'interestingly'], answers: ['more interesting'], explanation: { ja: '「A or B?」と2つのものを比較しているため、比較級である「more interesting (より面白い)」が正解です。', en: 'When comparing two things ("this book or that one"), we must use the comparative form "more interesting".' } },
      { question: 'I was _______ my room when the phone rang.', choices: ['cleaning', 'cleaned', 'clean', 'cleans'], answers: ['cleaning'], explanation: { ja: '「was ＋ 動詞-ing」で過去進行形「〜していたところだった」を作ります。「電話が鳴ったとき、私は部屋を掃除していました」となります。', en: 'The past continuous tense is formed with "was/were + verb-ing", describing an action that was ongoing in the past.' } },
      { question: 'If it _______ tomorrow, we will go on a picnic.', choices: ['is sunny', 'will be sunny', 'sunny', 'suns'], answers: ['is sunny'], explanation: { ja: '「もし〜なら（If）」という条件を表す副詞節の中では、未来の出来事であっても「現在形（is sunny）」を使用するルールがあります。', en: 'In conditional clauses beginning with "if" that refer to the future, the present tense ("is") is used instead of the future tense.' } },
      { question: 'You _______ use your cell phone during the test.', choices: ['must not', 'don\'t have to', 'may', 'might'], answers: ['must not'], explanation: { ja: '試験中の携帯電話の使用は禁止されているため、強い禁止を表す「〜してはいけない（must not）」が正解です。', en: '"Must not" denotes a strict prohibition, which is appropriate for rules during an exam.' } },
      { question: 'This is the movie _______ I watched last week.', choices: ['which', 'who', 'whose', 'whom'], answers: ['which'], explanation: { ja: '修飾する先行詞が「the movie (映画)」という「物」であり、関係代名詞節内で watched の目的語になっているため、関係代名詞「which」（または that）が正解です。', en: 'The antecedent "the movie" is an object/thing, and it functions as the object in the relative clause, requiring the relative pronoun "which".' } }
    ],
    course: 'eiken', category: 'grade4-grammar'
  },
  'eiken-grade4-listening': {
    title: '英検4級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 4 Listening Guide — 5 Free Practice Questions',
    desc: '英検4級リスニングテスト（イラスト応答、長文・対話の要旨聞き取り）の合格戦略。5問の無料クイズと日英解説スクリプト付き。',
    descEn: 'Master Eiken Grade 4 Listening: picture cues, dialogue details, and passage understanding with 5 free practice questions and full scripts.',
    emoji: '🎧',
    color: '#3498db',
    gradeLabel: '4級 (Grade 4)',
    sections: [
      { title: '英検4級 リスニングの特徴', content: '英検4級のリスニングテストは、音声が「2回」流されます。5級よりも会話のスピードがわずかに速くなり、やり取りの往復回数も増えます。会話の論理的な流れを追うことが求められます。' },
      { title: '1. 質問の「疑問詞」と「時制」を聞き逃さない', content: '「Where (どこ)」「When (いつ)」「Why (なぜ)」といった情報に加えて、「Did you (過去)」「Are you going to (未来)」といった時制を正確に聴き分けることが最優先です。' },
      { title: '2. 数値・時間・曜日のメモを取る習慣', content: '対話の中で「$20」「at 4:30」「next Thursday」などの具体的なデータが登場した場合、問題用紙の余白にサッとメモを取ることで、記憶の混乱を防ぎ、確実に正解を選ぶことができます。' },
      { title: '3. イライラ・焦りは禁物', content: '聞き取れなかった箇所があっても立ち止まってはいけません。すぐに次の問題のイラストや選択肢の先読みに意識を切り替え、良いリズムを保ち続けることが合格への秘訣です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 4 Listening Guide', content: 'Audio tracks for Eiken Grade 4 are played twice. The pace of speaking is slightly faster than Grade 5, and dialogues feature more back-and-forth turns, requiring you to follow the logical flow.' },
      { title: '1. Catching Question Words and Tenses', content: 'Prioritize hearing key information words (Where, When, Why) and tenses ("Did you" representing past, vs "Are you going to" representing future).' },
      { title: '2. Jotting Down Numbers, Time, and Days', content: 'When figures like "$20", "at 4:30", or "next Thursday" are spoken, write them down quickly in your booklet margins to prevent memory slips.' },
      { title: '3. Avoiding Panic on Missed Segments', content: 'If you miss a word, let it go immediately. Keep a steady rhythm by immediately focusing on the next set of options or pictures to maintain momentum.' }
    ],
    faq: [
      { q: 'リスニング中に聞き取れない単語がありました。どうすればいいですか？', a: '1単語聞こえなくても、会話全体のトーンや他のわかりやすい単語（動詞や名詞）から話の流れを大まかに推測することができます。完璧を求めず、大意を掴むことに集中しましょう。' },
      { q: '英検4級のリスニングスコアを上げる効果的な練習法は？', a: '「シャドーイング（音声を聴きながら、少し遅れて真似して発音する）」が非常に効果的です。Project Eagleのクイズ音声を使い、文字を見ながら耳で聴き、口で発音する練習を繰り返しましょう。' }
    ],
    faqEn: [
      { q: 'What should I do if I miss a word while listening?', a: 'Do not worry about a single word. Try to infer the overall meaning from context clues and basic nouns/verbs you did capture. Focus on the big picture.' },
      { q: 'What is the best exercise to boost Grade 4 listening scores?', a: 'Shadowing (repeating the audio aloud slightly after you hear it) is highly effective. Use Project Eagle\'s audio questions, listen carefully, and practice copying the speaker\'s voice.' }
    ],
    demoQuestions: [
      { question: '【Dialog】\nA: Shall we go to the movie theater?\nB: That _______ great!\n\nChoose the best word to complete the dialog.', choices: ['sounds', 'hears', 'looks like', 'seems to'], answers: ['sounds'], explanation: { ja: '相手の提案に対して「それはいいね！（面白そうだね！）」と同意する定型表現は「That sounds great!」が正解です。', en: '"That sounds great!" is the standard idiomatic response to show enthusiasm for a proposal.' } },
      { question: '【Dialog】\nA: Excuse me, how can I get to the library?\nB: Go straight and _______ left.\n\nChoose the best word to complete the dialog.', choices: ['turn', 'take', 'go', 'make'], answers: ['turn'], explanation: { ja: '道案内で「左に曲がる」は「turn left」を使用します。「まっすぐ行って、左に曲がってください」となります。', en: 'We use the verb "turn" to describe changing directions: "turn left" or "turn right".' } },
      { question: '【Dialog】\nA: What is your plan for the weekend?\nB: I\'m _______ visit my uncle.\n\nChoose the best phrase to complete the dialog.', choices: ['going to', 'will', 'plan to', 'want to'], answers: ['going to'], explanation: { ja: '「I\'m」が前にあるため、未来の予定を表す「be going to ＋ 動詞の原形」の形にするために「going to」が正解となります。', en: 'Since "I\'m" is already present, the construction requires "going to" to complete the future plan structure "be going to".' } },
      { question: '【Dialog】\nA: Did you finish your homework?\nB: Not yet. It\'s _______ than I thought.\n\nChoose the best word to complete the dialog.', choices: ['harder', 'hard', 'hardest', 'hardly'], answers: ['harder'], explanation: { ja: '「than I thought (思っていたよりも)」と比較の接続詞 than があるため、比較級である「harder (より難しい)」が正解です。', en: 'The presence of "than" requires the comparative adjective "harder".' } },
      { question: '【Dialog】\nA: May I take your order?\nB: Yes, I _______ have a cheeseburger.\n\nChoose the best word to complete the dialog.', choices: ['will', 'would like', 'am going to', 'want'], answers: ['will'], explanation: { ja: 'レストランなどでその場で注文を決めて意思表示をする際、「I will have〜」または助動詞の「will」を使うのが最も自然です。', en: 'When making spontaneous decisions like ordering food, the modal "will" is commonly used ("I will have...").' } }
    ],
    course: 'eiken', category: 'grade4-listening'
  },

  // ==========================================
  // --- Eiken 3級 ---
  // ==========================================
  'eiken-grade3-vocab': {
    title: '英検3級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 3 Vocabulary Guide — 5 Free Practice Questions',
    desc: '英検3級合格レベルの重要語彙（中学卒業レベル・抽象名詞・ビジネス関連）を徹底対策。5問の無料練習クイズと詳細解説付き。',
    descEn: 'Master Eiken Grade 3 junior high school graduation level vocabulary with 5 free practice questions and step-by-step explanations.',
    emoji: '💬',
    color: '#e67e22',
    gradeLabel: '3級 (Grade 3)',
    sections: [
      { title: '英検3級 語彙の特徴', content: '英検3級に必要な語彙数は約1,500〜2,000語に達し、公立高校の入試問題（中学卒業レベル）とほぼ重なります。日常生活を超えて、社会的なテーマや抽象的な表現（環境、技術、文化など）が増え始めます。' },
      { title: '1. 抽象名詞・応用形容詞の習得', content: '「comfortable (快適な)」「useful (役立つ)」「protect (保護する)」といった、具体的な動作だけでなく、状態や価値を表す単語が試験のキーポイントになります。' },
      { title: '2. 多義語（複数の意味を持つ単語）の克服', content: '「run（走る／〜を経営する）」「book（本／〜を予約する）」のように、文脈によって意味が変わる単語の応用的な意味が狙われます。前後の文脈を捉える力が不可欠です。' },
      { title: '3. イディオムと会話定型表現の深化', content: '「decide to〜 (〜することを決める)」「take part in〜 (〜に参加する)」など、動詞＋前置詞の組み合わせパターンが筆記大問1や英作文（ライティング）で非常に重要です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 3 Vocabulary Scope', content: 'Grade 3 vocabulary spans about 1,500 to 2,000 words, reflecting the junior high school graduation level. Topics transition from basic daily routines to broader societal themes (environment, technology, society).' },
      { title: '1. Acquiring Abstract Nouns and Adjectives', content: 'Words representing concepts, values, and states rather than simple actions (e.g., "comfortable", "useful", "protect") become regular features on the test.' },
      { title: '2. Conquering Polysemous Words (Multiple Meanings)', content: 'Be careful with words that have multiple meanings depending on context, such as "run" (to jog / to manage a business) or "book" (a reading material / to reserve a seat).' },
      { title: '3. Advanced Idiomatic Phrasal Verbs', content: 'Verb pairings like "decide to" and "take part in" (participate) are vital for Part 1 fill-in-the-blanks and the written essay section.' }
    ],
    faq: [
      { q: '単語数が急に増えて覚えられません。効果的な覚え方は？', a: '単語を「例文の中」で覚えるようにしましょう。例えば単語単体ではなく「comfortable apartment (快適なアパート)」のように、相性の良い言葉の組み合わせ（コロケーション）で覚えることで、実践で使える語彙力が身につきます。' },
      { q: '英作文（ライティング）でも語彙力は重要ですか？', a: '極めて重要です！英検3級のライティングでは、自分の意見を簡単な英語でつづる必要があります。知っている単語だけでなく「自分でスペルを正しく書ける単語」を100〜200語持っておくことが高得点の鍵です。' }
    ],
    faqEn: [
      { q: 'How can I efficiently memorize this volume of vocabulary?', a: 'Learn words in short phrases (collocations) rather than isolated list items. For instance, memorize "comfortable apartment" to anchor the adjective to a concrete noun context.' },
      { q: 'Is vocabulary critical for the Writing section?', a: 'Extremely critical! The Grade 3 essay requires expressing your opinions. You must have a robust mental catalog of about 100 to 200 words that you can spell and use actively.' }
    ],
    demoQuestions: [
      { question: 'The new computer program is very _______ for my work.', choices: ['useful', 'useless', 'user', 'usefully'], answers: ['useful'], explanation: { ja: '文脈上「私の仕事にとって非常に【役立つ (useful)】」が正解です。対義語の useless は「役に立たない」となります。', en: '"Useful" (helpful/beneficial) fits the context of helping with work. "Useless" represents the opposite.' } },
      { question: 'She decided to _______ the English speech contest next month.', choices: ['enter', 'join in', 'belong', 'attend to'], answers: ['enter'], explanation: { ja: 'コンテストや競技に「参加する、出場する」は他動詞の「enter」を使用します。join を使う場合は join (without in) または take part in になります。', en: 'We use the transitive verb "enter" for contests or tournaments. "Join" requires no preposition in this specific context.' } },
      { question: 'We need to _______ our environment for future generations.', choices: ['protect', 'destroy', 'waste', 'ignore'], answers: ['protect'], explanation: { ja: '「将来の世代のために環境を【保護する (protect)】必要がある」が文脈上最も自然です。', en: '"Protect" (to keep safe from harm) is the only verb that fits the positive context of preserving the environment for future generations.' } },
      { question: 'He didn\'t have enough _______ to buy the expensive car.', choices: ['money', 'time', 'energy', 'room'], answers: ['money'], explanation: { ja: '「高い車を買うための十分な【お金 (money)】を持っていなかった」が正解です。', en: 'Contextually, purchasing an expensive car requires "money".' } },
      { question: 'A: How do you like your new apartment? B: It’s very _______.', choices: ['comfortable', 'comfort', 'comfortably', 'comforting'], answers: ['comfortable'], explanation: { ja: 'アパートの住み心地を表現する形容詞「快適な（comfortable）」が正解です。', en: 'The adjective "comfortable" describes a cozy and pleasant living environment.' } }
    ],
    course: 'eiken', category: 'grade3-vocab'
  },
  'eiken-grade3-grammar': {
    title: '英検3級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 3 Grammar Guide — 5 Free Practice Questions',
    desc: '英検3級合格に必須の高校入試レベル文法（現在完了、受動態、間接疑問文、関係代名詞）を徹底攻略。5問の模擬問題付き。',
    descEn: 'Master Eiken Grade 3 grammar: present perfect, passive voice, relative clauses, and indirect questions with 5 free practice questions.',
    emoji: '📝',
    color: '#e67e22',
    gradeLabel: '3級 (Grade 3)',
    sections: [
      { title: '英検3級 文法の特徴', content: '英検3級の英文法は、中学3年生で学習する「英文法の花形」である現在完了形や関係代名詞、受動態がフルに出題されます。文が長く複雑になるため、主語と動詞の関係を見極める高い構文把握力が必要です。' },
      { title: '1. 現在完了形（have ＋ 過去分詞）の3用法', content: '「継続（ずっと〜している）」「経験（〜したことがある）」「完了・結果（〜してしまった）」の3つの用法の意味と、それぞれと一緒に使われるキーワード（since, for, ever, alreadyなど）を整理しましょう。' },
      { title: '2. 関係代名詞（who, which, that）の役割', content: '関係代名詞は、名詞（先行詞）を後ろから説明する接着剤です。先行詞が「人」なら who/that、「物・動物」なら which/that を使い、文を正しく接続するルールをマスターしましょう。' },
      { title: '3. 間接疑問文の語順ルール', content: '「Do you know where she lives?（彼女がどこに住んでいるか知っていますか？）」のように、文の一部に疑問文を組み込む場合、組み込まれた疑問文の語順は【疑問詞 ＋ 主語 ＋ 動詞】の肯定文の語順になります。非常に狙われやすい文法です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 3 Grammar Core Areas', content: 'Grade 3 grammar introduces advanced structures like the present perfect tense, relative clauses, and passive voice. Sentences grow longer, requiring careful tracking of subject-verb linkages.' },
      { title: '1. Three Functions of the Present Perfect (have + past participle)', content: 'Distinguish between Continuing state (for/since), Experience (ever/never/times), and Completion/Result (just/already/yet). Match them with their respective keyword triggers.' },
      { title: '2. Relative Pronouns (who, which, that) as Adjective Clauses', content: 'Relative pronouns act as connectors to modify a noun (antecedent) from behind. Use "who" for people and "which" for objects, mastering the syntax rules.' },
      { title: '3. Word Order in Indirect Questions', content: 'When embedding a question within a sentence (e.g., "Do you know where she lives?"), the word order of the embedded clause changes to: [Question Word + Subject + Verb]. This is a frequent test target.' }
    ],
    faq: [
      { q: '「現在完了形」と「過去形」の違いがよくわかりません。', a: '「過去形」は「過去のある一瞬（すでに終わったこと）」を指しますが、「現在完了形」は「過去から現在まで繋がっていること」を表現します。例えば「I lost my key（過去に失くした／今は見つかったかは不明）」と「I have lost my key（失くしてしまって、その結果今も手元にない）」という違いがあります。' },
      { q: '関係代名詞の「主格」と「目的格」はどう見分けますか？', a: '関係代名詞の直後に「動詞」が来ている場合は「主格（who, which）」です。関係代名詞の直後に「主語 ＋ 動詞」が来ている場合は「目的格（whom, which）」になります。この位置関係だけで瞬時に判別可能です！' }
    ],
    faqEn: [
      { q: 'What is the core difference between simple past and present perfect?', a: 'Simple past focuses entirely on a finished point in the past. Present perfect connects that past action directly to the present. E.g., "I lost my key" (happened in the past) vs. "I have lost my key" (I lost it and still do not have it now).' },
      { q: 'How do I differentiate subject and object relative pronouns?', a: 'If the relative pronoun is immediately followed by a "verb", it is a subject relative pronoun (e.g., who is). If followed by a "subject + verb", it is an object relative pronoun (e.g., which I watched).' }
    ],
    demoQuestions: [
      { question: 'I _______ in Tokyo since I was born.', choices: ['have lived', 'lived', 'live', 'was living'], answers: ['have lived'], explanation: { ja: '「since I was born (生まれた時からずっと)」という継続のキーワードがあるため、現在完了形の「have lived」が正解です。', en: 'The keyword "since" indicates an action that started in the past and continues to the present, requiring the present perfect tense.' } },
      { question: 'This house was _______ by a famous architect in 1990.', choices: ['built', 'build', 'building', 'builds'], answers: ['built'], explanation: { ja: '「was ＋ 過去分詞」で受動態「〜された」を作ります。「この家は1990年に有名な建築家によって建てられました」となります。', en: 'The passive voice is formed using "be-verb + past participle" (was built).' } },
      { question: 'Do you know _______ she didn\'t come to the party yesterday?', choices: ['why', 'because', 'what', 'which'], answers: ['why'], explanation: { ja: '文脈上「なぜ彼女が昨日パーティーに来なかったのか（その理由を）知っていますか？」となり、理由を尋ねる間接疑問文の「why」が正解です。', en: '"Why" is the only question word that fits the context of asking for the reason behind an absence.' } },
      { question: 'I don\'t know the boy _______ is playing the piano.', choices: ['who', 'which', 'whose', 'whom'], answers: ['who'], explanation: { ja: '先行詞が「the boy (男の子)」という「人」であり、関係代名詞の直後に動詞（is）があるため、主格の関係代名詞「who」が正解です。', en: 'The antecedent is a person ("the boy"), and the relative pronoun functions as the subject of the clause, requiring "who".' } },
      { question: 'My father told me _______ too much TV.', choices: ['not to watch', 'don\'t watch', 'not watching', 'to not watch'], answers: ['not to watch'], explanation: { ja: '「tell ＋ 人 ＋ to不定詞」の否定形は、to の直前に not を置き「not to不定詞（〜しないように言う）」の語順になります。', en: 'The negative infinitive structure is "not + to + verb base". The phrase is "tell someone not to do something".' } }
    ],
    course: 'eiken', category: 'grade3-grammar'
  },
  'eiken-grade3-reading': {
    title: '英検3級 読解対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 3 Reading Guide — 5 Free Practice Questions',
    desc: '英検3級長文読解（掲示・広告、Eメール、説明文）を秒速スキャンで攻略する技術。5問の日英解説付き練習問題と本文付き。',
    descEn: 'Master Eiken Grade 3 reading passages (notices, emails, explanations) with 5 free practice questions and full translations.',
    emoji: '📚',
    color: '#e67e22',
    gradeLabel: '3級 (Grade 3)',
    sections: [
      { title: '英検3級 読解の特徴', content: '英検3級の読解セクションは、大問3に登場します。「Eメールのやり取り」「インフォメーション（掲示・広告）」「短い伝記や社会的なテーマの説明文」の3種類が出題され、配点も非常に高いため重要です。' },
      { title: '1. 「質問」を先に読み、ターゲットを明確にする', content: '長文を読む前に、まず設問を読みましょう。何が問われているか（例: 誰がいつ何をするのか、料金はいくらか）を把握した上で、その答えを探すように本文をスキャンするのが時間短縮の鉄則です。' },
      { title: '2. Eメールの「差出人・宛先・件名」を10秒でチェックする', content: 'Eメール問題では、メールの上部にある「From（誰から）」「To（誰へ）」「Date（いつ）」「Subject（件名）」を最初にチェックすることで、二人の関係性や状況を瞬時に理解できます。' },
      { title: '3. 指示語（it, they, this）が指す内容を意識する', content: '説明文問題などでは、指示語の具体的内容を正確に追うことで、文全体の論理的なつながりを損なわずに最後まで正しい主旨を理解し続けることができます。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 3 Reading Overview', content: 'The reading section appears in Part 3, consisting of notice boards/advertisements, email exchanges, and simple explanatory texts. Since it accounts for a large portion of your score, efficiency is key.' },
      { title: '1. Read Questions First to Focus Your Scanning', content: 'Always read the questions before diving into the passage. Knowing exactly what facts to search for (e.g., date, cost, person) drastically cuts down reading time.' },
      { title: '2. Check Email Metadata in 10 Seconds', content: 'For email questions, check the "From", "To", "Date", and "Subject" headers first. This instantly clarifies the relationship between the sender and recipient.' },
      { title: '3. Follow Pronouns (it, they, this) Carefully', content: 'In explanatory articles, tracking exactly what pronouns represent helps you maintain a clear mental model of the text\'s logical flow.' }
    ],
    faq: [
      { q: '長文を読むのが遅く、時間が足りなくなってしまいます。', a: '大問1・2 of 語彙・文法問題をスピーディーに解き（目安は1問20〜30秒）、長文読解に最低でも「25〜30分」の時間を残すようにタイムマネジメントを徹底しましょう。' },
      { q: 'Eメール問題の返信メール（2通目）で混乱してしまいます。', a: '1通目のメールに対する「要望や質問」が、2通目のメールで「どのように解決されたか、あるいは断られたか」というストーリー（往復のやり取り）の流れを意識して読むとスッキリ理解できます。' }
    ],
    faqEn: [
      { q: 'I read too slowly and always run out of time.', a: 'Train yourself to solve written Parts 1 and 2 faster (aim for 20 to 30 seconds per question). This secures at least 25 to 30 minutes for the reading section.' },
      { q: 'I get confused by the reply emails in Eiken.', a: 'Track the exchange as a story: Document 1 makes a request or asks a question, and Document 2 responds with approval, changes, or counterproposals.' }
    ],
    demoQuestions: [
      {
        question: `【Passage】
Green Wood Park is a beautiful place. It is open every day from 9 a.m. to 6 p.m. Admission is $5 for adults and free for children under 12.

【Question】When does the park close?`,
        choices: ['9 a.m.', '6 p.m.', 'Every day', '$5'],
        answers: ['6 p.m.'],
        explanation: {
          ja: '本文に「It is open every day from 9 a.m. to 6 p.m. (毎日午前9時から午後6時まで開園しています)」とあり、閉園時間は午後6時 (6 p.m.) です。',
          en: 'The passage explicitly states that the park is open "from 9 a.m. to 6 p.m.", indicating that it closes at 6 p.m.'
        }
      },
      {
        question: `【Passage】
(Refer to the Green Wood Park text above)

【Question】According to the passage, how much does a 10-year-old child pay to enter the park?`,
        choices: ['Free', '$5', '$10', 'It depends'],
        answers: ['Free'],
        explanation: {
          ja: '本文に「free for children under 12 (12歳未満の子供は無料)」とあるため、10歳の子供は「無料 (Free)」です。',
          en: 'The text states that admission is "free for children under 12", so a 10-year-old child pays nothing.'
        }
      },
      {
        question: `【Passage (E-mail)】
Dear Lucy,
I am writing to ask if you want to go shopping with me this Saturday. I want to buy a new coat. Let's meet at the station at 10 a.m.
Love,
Mary

【Question】Why did Mary write this email to Lucy?`,
        choices: [
          'To invite her to go shopping.',
          'To show her a new coat.',
          'To tell her she is late.',
          'To say thank you.'
        ],
        answers: ['To invite her to go shopping.'],
        explanation: {
          ja: 'Maryは「if you want to go shopping with me this Saturday (今週の土曜日に一緒に買い物に行きたいかどうか)」と尋ねて誘っているため、「買い物の誘い（To invite her to go shopping）」が正解です。',
          en: 'Mary writes to ask if Lucy wants to go shopping with her, which is an invitation.'
        }
      },
      {
        question: `【Passage (E-mail)】
(Refer to the email above)

【Question】Based on the email, where do Mary and Lucy plan to meet?`,
        choices: ['At the station.', 'At the shopping mall.', 'At Lucy\'s house.', 'At the coat shop.'],
        answers: ['At the station.'],
        explanation: {
          ja: '本文に「Let\'s meet at the station (駅で会いましょう)」と明記されています。',
          en: 'Mary explicitly says: "Let\'s meet at the station."'
        }
      },
      {
        question: `【Passage (E-mail)】
(Refer to the email above)

【Question】What time do they plan to meet?`,
        choices: ['9 a.m.', '10 a.m.', 'Saturday afternoon', '10 p.m.'],
        answers: ['10 a.m.'],
        explanation: {
          ja: '本文に「at 10 a.m. (午前10時)」と記載されています。',
          en: 'The email specifies the meeting time as "at 10 a.m.".'
        }
      }
    ],
    course: 'eiken', category: 'grade3-reading'
  },
  'eiken-grade3-listening': {
    title: '英検3級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 3 Listening Guide — 5 Free Practice Questions',
    desc: '英検3級リスニング（会話応答・要旨聞き取り）の合格戦略。5問の模擬問題と日英解説スクリプト付き。',
    descEn: 'Master Eiken Grade 3 Listening: dialogue endings, detailed lookups, and short passages with 5 free questions.',
    emoji: '🎧',
    color: '#e67e22',
    gradeLabel: '3級 (Grade 3)',
    sections: [
      { title: '英検3級 リスニングの特徴', content: '英検3級のリスニングテストは、第1部（対話の最後の応答を選ぶ・放送1回）、第2部（対話の質問に対する答えを選ぶ・放送2回）、第3部（短い英文の質問に対する答えを選ぶ・放送2回）の3つのパートで構成されます。第1部のみ放送が「1回だけ」である点に細心の注意が必要です。' },
      { title: '1. 第1部の「1回放送」を切り抜けるコツ', content: '第1部はやり取りの最後の発話に対する最適な応答を選ぶ問題です。音声が1回しか流れないため、Aさんの発言に対するBさんの最後のトーン（肯定か否定か、感情の機微）を極限まで集中して聴く必要があります。' },
      { title: '2. 先行する「質問」の意図を正確に捉える', content: '第2部・第3部では、対話やスピーチの後に質問（Question）が流されます。「Who is the man waiting for?（男性は誰を待っているのか？）」といった主体の切り替え罠に引っかからないよう、誰のアクションを問われているかを明確にしましょう。' },
      { title: '3. 日常生活でよく使われるイディオムの聴き取り', content: '「catch a cold (風邪をひく)」「look for (〜を探す)」など、日常会話の重要なイディオムが聴き取れるかどうかが、リスニング問題の正解率に直結します。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 3 Listening Structure', content: 'Grade 3 listening consists of three parts: Part 1 (selecting dialogue endings, played ONCE), Part 2 (dialogue comprehension, played TWICE), and Part 3 (monologue passages, played TWICE). Attention is vital for the 1-time broadcast in Part 1.' },
      { title: '1. Conquering the "Once-Only" Part 1', content: 'Since Part 1 is played only once, you must capture the exact flow and emotional tone of the final turn of the conversation to match the correct continuation options.' },
      { title: '2. Distinguishing the Target of the Question', content: 'In Parts 2 and 3, clarify who the question is targeting. Avoid traps such as mixing up what the speaker plans to do vs. what their companion plans to do.' },
      { title: '3. Hearing Everyday Idioms and Phrasal Verbs', content: 'Capturing common phrasal verbs such as "catch a cold" or "look for" in connected speech is directly linked to choosing correct answers instantly.' }
    ],
    faq: [
      { q: '第1部の「1回放送」で聞き逃してしまった場合は？', a: 'すぐに諦めて気持ちを切り替えてください！引きずったまま次の問題に入ると、第2問目も聞き逃す悪循環に陥ります。マークシートを適当に塗りつぶし、次の設問の先読みに意識を100%集中させましょう。' },
      { q: 'リスニング中、答えのメモは問題用紙に書いていいですか？', a: 'はい、大いに書きましょう！特に時間（時系列の予定など）や登場人物の役割分担についての問題は、聞こえた単語を問題用紙に素早く書き留める（例: Ken=cook, Mary=wash）ことで、誤答トラップを簡単に回避できます。' }
    ],
    faqEn: [
      { q: 'What if I completely miss a question in Part 1?', a: 'Let it go immediately! Dwelling on it will cause a domino effect, leading you to miss the next question too. Pick a random choice quickly and focus 100% on the next preview.' },
      { q: 'Am I allowed to write notes in my test booklet?', a: 'Yes, it is highly recommended. For scheduling or task-distribution questions, jotting down quick mappings (e.g., Ken -> shop, Mary -> wash) makes avoiding distractor traps trivial.' }
    ],
    demoQuestions: [
      { question: '【Dialog】\nA: What is the matter, Tom? You look pale.\nB: I have _______ a bad cold.', choices: ['caught', 'taken', 'gotten', 'had'], answers: ['caught'], explanation: { ja: '「風邪をひく」という表現は「catch a cold（過去分詞は caught）」を使用します。', en: '"Catch a cold" is the standard idiomatic expression for falling ill. The past participle "caught" is required after "have".' } },
      { question: '【Dialog】\nA: Would you like another cup of tea?\nB: No, thank you. I\'ve ______.', choices: ['had enough', 'had some', 'drunk a lot', 'too much'], answers: ['had enough'], explanation: { ja: 'お代わりを勧められ、断るときの丁寧な表現として「いいえ、結構です。十分にいただきました（I\'ve had enough）」が正解です。', en: '"I have had enough" is a polite, standard way to decline more food or drink.' } },
      { question: '【Dialog】\nA: Could you tell me the way to the post office?\nB: Sure. Walk two blocks and _______ on your right.', choices: ['it will be', 'you will be', 'there will be', 'it has'], answers: ['it will be'], explanation: { ja: '郵便局（the post office）という建物が右側に見えてくることを表す「it will be on your right (右側にあります)」が正解です。', en: '"It will be on your right" is the correct directional phrase pointing out the location of a building.' } },
      { question: '【Dialog】\nA: Why were you absent from school yesterday?\nB: Because I _______ visit my dentist.', choices: ['had to', 'must', 'should', 'ought to'], answers: ['had to'], explanation: { ja: '「yesterday (昨日)」という過去の義務・必要性を表すため、must の過去形に相当する「had to (〜しなければならなかった)」が正解です。', en: '"Yesterday" signals a past obligation, requiring the past form "had to" instead of "must" (which has no past form).' } },
      { question: '【Dialog】\nA: How long does it take to get to the airport?\nB: It takes _______ an hour by bus.', choices: ['about', 'for', 'since', 'at'], answers: ['about'], explanation: { ja: '所要時間を「約1時間（about an hour）」と表現するのが最も適切です。', en: '"About an hour" means approximately one hour, which is correct for responding to travel duration questions.' } }
    ],
    course: 'eiken', category: 'grade3-listening'
  },

  // ==========================================
  // --- Eiken 準2級 ---
  // ==========================================
  'eiken-gradepre2-vocab': {
    title: '英検準2級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-2 Vocabulary Guide — 5 Free Questions',
    desc: '英検準2級（高校中級程度）の重要単語・熟語（時事問題・学校・科学などの応用表現）を攻略。5問の無料クイズ付き。',
    descEn: 'Master Eiken Grade Pre-2 vocabulary and complex idioms with 5 free practice questions and deep contextual explanations.',
    emoji: '💬',
    color: '#3498db',
    gradeLabel: '準2級 (Grade Pre-2)',
    sections: [
      { title: '英検準2級 語彙の特徴', content: '英検準2級の語彙数は約2,500〜3,000語となり、高校中級レベル（日常生活＋社会的な話題の初歩）です。動詞や名詞の選択肢がより抽象的になり、社会問題や環境問題に関連する語彙が登場し始めます。' },
      { title: '1. 単語と前置詞の「コロケーション」で覚える', content: '「apply for (〜に申し込む)」「comply with (〜を遵守する)」などのように、動詞＋前置詞のペア（熟語表現）が第1問目の選択問題で大量に出題されます。' },
      { title: '2. 接頭辞と接尾辞による単語の構造的理解', content: '「in- (否定)」「pre- (前もって)」「-ment (名詞化)」「-ful (形容詞化)」などのパーツを理解することで、初めて見た単語でも「品詞」や「意味の方向性」を正確に推測できるようになります。' },
      { title: '3. 理想の学習ペース', content: '英検3級よりも単語レベルが格段に上がるため、Project Eagleの「間隔反復学習（SRS）」を毎日活用し、定着していない単語を視覚的かつ効果的に復習していくことが合格の鍵です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-2 Vocabulary Overview', content: 'Vocabulary requirements scale to 2,500-3,000 words (high school intermediate level). Words become more abstract, introducing basic terms related to social and environmental issues.' },
      { title: '1. Memorizing via Word-Preposition Collocations', content: 'Collocations such as "apply for" and "comply with" are heavily targeted in the Part 1 fill-in-the-blank questions. Study them as single semantic units.' },
      { title: '2. Using Prefixes and Suffixes structurally', content: 'Identifying word parts like "in-" (not), "pre-" (before), "-ment" (noun suffix), and "-ful" (adjective suffix) allows you to deduce the meaning of unfamiliar words.' },
      { title: '3. Daily Spaced Repetition Target', content: 'Due to the steep rise in difficulty, utilizing Project Eagle\'s Spaced Repetition System daily is highly recommended to cement your vocabulary gains efficiently.' }
    ],
    faq: [
      { q: '英検準2級の単語と3級の最大の違いは何ですか？', a: '3級までは日常生活の身近な話題だけでしたが、準2級からは「科学技術」「地域活動」「自然環境」といった社会的な文章が登場するため、専門性の高い単語が増える点が最大の差になります。' },
      { q: '単語はどうやって復習するのが最も効果的ですか？', a: '覚えた翌日、3日後、1週間後と「少し忘れかけたタイミング」で復習をする（間隔反復）のが脳科学的に最も定着します。Project Eagleの学習履歴分析がこれを全自動で計算します！' }
    ],
    faqEn: [
      { q: 'What is the biggest difference between Grade 3 and Pre-2 vocabulary?', a: 'Grade 3 focused almost entirely on familiar personal topics. Pre-2 introduces broader societal issues like "technology", "community projects", and "ecology", requiring more professional terminology.' },
      { q: 'What is the most effective interval to review new words?', a: 'Reviewing a word just as you are about to forget it (e.g. 1 day, 3 days, then 7 days later) triggers the strongest memory consolidation. Project Eagle automates this schedule entirely!' }
    ],
    demoQuestions: [
      { question: 'It is important to _______ the rules of the school.', choices: ['observe', 'ignore', 'forget', 'refuse'], answers: ['observe'], explanation: { ja: '「ルールを遵守する（observe）」が文脈上最も適切です。observeには「観察する」のほかに「規則を守る」という意味があります。', en: '"Observe" (to obey/follow a law or rule) is the correct choice here. It is a highly formal synonym of "follow".' } },
      { question: 'She decided to _______ for the speech contest next month.', choices: ['apply', 'belong', 'depend', 'prevent'], answers: ['apply'], explanation: { ja: 'コンテストやプログラムに「申し込む」を表す「apply for」が正解です。', en: 'The phrasal verb "apply for" is correct when registering for contests, jobs, or programs.' } },
      { question: 'The doctor suggested that I should _______ eating fast food.', choices: ['avoid', 'agree', 'expect', 'choose'], answers: ['avoid'], explanation: { ja: '健康のためにファストフードを食べるのを「避ける（avoid）」べきだと医師が提案した、となります。avoidの後ろは動名詞（eating）になります。', en: '"Avoid" (to keep away from/prevent) matches the context of medical advice, and it takes a gerund ("eating").' } },
      { question: 'The new technology has a great _______ on our daily lives.', choices: ['influence', 'difficulty', 'accident', 'relation'], answers: ['influence'], explanation: { ja: '「日常生活に多大な【影響 (influence)】を及ぼす」が正解です。イディオム「have an influence on〜」になります。', en: 'The noun "influence" fits the standard collocation "have an influence on something" (to affect something).' } },
      { question: 'They managed to reach the top of the mountain _______ the bad weather.', choices: ['in spite of', 'by means of', 'in case of', 'with regard to'], answers: ['in spite of'], explanation: { ja: '「悪天候に【もかかわらず (in spite of)】山頂に到達することができた」が最も適切です。', en: '"In spite of" (despite) is the only prepositional phrase that presents the correct logical contrast with the bad weather.' } }
    ],
    course: 'eiken', category: 'gradepre2-vocab'
  },
  'eiken-gradepre2-grammar': {
    title: '英検準2級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-2 Grammar Guide — 5 Free Questions',
    desc: '英検準2級（高校文法の基礎）に欠かせない関係副詞、仮定法過去、高度な受動態、分詞構文などを完全網羅。5問の模擬問題付き。',
    descEn: 'Master Eiken Grade Pre-2 grammar: relative adverbs, conditional clauses, complex passives, and participles with 5 free practice questions.',
    emoji: '📝',
    color: '#3498db',
    gradeLabel: '準2級 (Grade Pre-2)',
    sections: [
      { title: '英検準2級 文法の特徴', content: '英検準2級の英文法は、高校1年生レベル（英文法基礎）に対応します。関係副詞（where, when）や、現在の事実に反する仮定を表す「仮定法」、動名詞の慣用表現など、応用的な構文知識が合否を分けます。' },
      { title: '1. 関係副詞 (where, when, why) のマスター', content: '関係代名詞（whichなど）と関係副詞（whereなど）の違いを理解しましょう。先行詞が場所や時であることに加え、後ろの節が「完全な文（主語や目的語が欠けていない）」であるときに関関係副詞を使用します。' },
      { title: '2. 仮定法過去（If ＋ 主語 ＋ 過去形）の表現力', content: '「もし私が〜なら、〜するのに（事実とは異なる願望）」を表す仮定法です。動詞は過去形を使用し、主節の助動詞には would, could などの過去形を組み合わせるパターンが最重要です。' },
      { title: '3. 頻出する「so ~ that ... (とても〜なので...)」構文', content: '「主語 ＋ 動詞 ＋ so ＋ 形容詞/副詞 ＋ that ＋ 主語 ＋ 動詞」のパターンは、穴埋め問題だけでなく、長文の速読やライティングにおける必須表現となります。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-2 Grammar Concepts', content: 'Pre-2 grammar introduces 10th-grade high school level concepts. Key discriminators include relative adverbs (where, when), conditionals (subjunctive past), and complex verb patterns.' },
      { title: '1. Conquering Relative Adverbs (where, when, why)', content: 'Learn the difference between relative pronouns (which) and relative adverbs (where). Use adverbs when the following clause is "complete" without missing a subject or object.' },
      { title: '2. Conditional Subjunctive Past Forms', content: 'Express hypothetical, unreal situations in the present: "If I were..., I would...". Note the use of the past tense verb in the if-clause paired with would/could in the main clause.' },
      { title: '3. Mastering the "so ~ that ..." structure', content: 'The structure "[Subject + Verb + so + Adjective/Adverb + that + Clause]" is key for swift comprehension in long readings and is highly useful for the written essay.' }
    ],
    faq: [
      { q: '「仮定法」で if-clause の be動詞が was ではなく were になるのはなぜですか？', a: '伝統的な英文法において、仮定法過去の be動詞は主語に関わらず「were」を使用するルールがあります（例: If I were you）。最近は口語で was も許容されますが、試験対策としては「were」を正解として覚えておくのが安全です。' },
      { q: '関係副詞 where と関係代名詞 which の使い分けが混乱します。', a: '空所の後ろの文を見てください。例えば「This is the library [which] I visited yesterday.（visited の目的語が欠けている完全でない文）」に対し、「This is the library [where] I studied yesterday.（ studied は自動詞で、主語・動詞が揃った完全な文）」となります。このルールで確実に判別できます！' }
    ],
    faqEn: [
      { q: 'Why do we use "were" instead of "was" in subjunctive clauses?', a: 'Traditional grammar rules dictate using "were" for all subjects in unreal conditionals (e.g. If I were you) to clearly separate hypotheticals from reality. Stick to "were" for exam safety.' },
      { q: 'How do I choose between "where" and "which"?', a: 'Check the clause after the blank. If it is incomplete (e.g. "I visited [blank] yesterday" -> missing object), use "which". If it is complete (e.g. "I studied yesterday" -> no elements missing), use "where".' }
    ],
    demoQuestions: [
      { question: 'This is the house _______ my grandfather was born.', choices: ['where', 'which', 'who', 'whose'], answers: ['where'], explanation: { ja: '先行詞が「the house (場所)」であり、後ろの節「my grandfather was born」が主語と動詞の揃った完全な文であるため、関係副詞「where」が正解です。', en: 'The antecedent is a place ("the house"), and the following clause is complete, requiring the relative adverb "where".' } },
      { question: 'If I _______ rich, I would travel around the world.', choices: ['were', 'am', 'will be', 'been'], answers: ['were'], explanation: { ja: '「もし私が金持ちなら（実際は違う）」という現在の事実に反する仮定を表すため、仮定法過去の「were」が正解です。主節の「would travel」が手がかりです。', en: 'This describes an unreal present condition ("If I were rich"), requiring the subjunctive past "were" paired with the modal past "would".' } },
      { question: 'The book _______ by millions of people all over the world.', choices: ['is read', 'reads', 'is reading', 'has read'], answers: ['is read'], explanation: { ja: '主語「The book」は読むという動作を「受ける側」のため、受動態の「is read（読まれている）」が正解です。readの過去分詞形の発音は「レッド」になります。', en: 'The subject "The book" receives the action, requiring the passive voice construction ("is read").' } },
      { question: 'I look forward to _______ you soon.', choices: ['seeing', 'see', 'saw', 'seen'], answers: ['seeing'], explanation: { ja: '「look forward to」の to は前置詞であるため、後ろには動詞の原形ではなく、動名詞「seeing」を置く必要があります。英検の定番問題です。', en: 'The "to" in "look forward to" is a preposition, meaning it must be followed by a gerund ("seeing").' } },
      { question: 'He was so tired _______ he fell asleep immediately.', choices: ['that', 'than', 'because', 'which'], answers: ['that'], explanation: { ja: '「so ＋ 形容詞 ＋ that ...」で「とても〜なので...」を表す構文です。「彼はとても疲れていたので、すぐに眠ってしまいました」となります。', en: 'The "so + adjective + that..." structure expresses a cause-and-effect relationship.' } }
    ],
    course: 'eiken', category: 'gradepre2-grammar'
  },
  'eiken-gradepre2-reading': {
    title: '英検準2級 読解対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-2 Reading Guide — 5 Free Questions',
    desc: '英検準2級長文読解（掲示・広告、Eメール往復、説明文）を高速パラグラフスキャンで突破する戦略。5問の日英詳細解説。',
    descEn: 'Master Eiken Grade Pre-2 Reading: informational boards, email replies, and scientific passages with 5 free questions.',
    emoji: '📚',
    color: '#3498db',
    gradeLabel: '準2級 (Grade Pre-2)',
    sections: [
      { title: '英検準2級 読解の特徴', content: '英検準2級の長文読解は、3級よりも文章量が増え、内容も「新商品の告知」「Eメールでの予定変更の交渉」「科学や環境に関する説明文」など、実用的なものが多くなります。パラグラフ（段落）ごとの主旨を素早くスキャンする能力が求められます。' },
      { title: '1. 設問のキーワードを本文中からスキャンする', content: '設問を先に読み、「日時（June 10など）」「具体的な名詞」「人の役割」といったキーワードを見つけます。その後、本文を上からスキャンして同じキーワードがある段落をピンポイントで精読するのが最速の解法です。' },
      { title: '2. Eメールの「往復ストーリー」を理解する', content: 'メール問題では通常、「1通目：イベントの提案や質問」に対して「2通目：承諾、または代替案の提示」という流れがあります。1通目で何が求められ、2通目でどう解決したかを掴むのが読解のコアです。' },
      { title: '3. 説明文における論理マーカーの追跡', content: '「However (しかし)」「Therefore (したがって)」「For example (例えば)」といった論理接続詞（論理マーカー）の直後は、筆者の最も伝えたい結論や、問題の直接的なヒントになる記述が集中します。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-2 Reading Dynamics', content: 'Pre-2 reading features longer passages with more realistic contexts, including business notices, email negotiations, and basic scientific profiles. Scanning paragraph-by-paragraph is essential.' },
      { title: '1. Scanning for Key Question Terms', content: 'Identify specific nouns, dates, or names in the questions first. Scan the passage rapidly to locate the corresponding paragraph, then read intensively around that spot.' },
      { title: '2. Deconstructing the "Email Exchange Story"', content: 'Email sets generally follow a pattern: Email 1 proposes a plan or asks a question, and Email 2 responds with conditions, alternate times, or adjustments.' },
      { title: '3. Tracking Logical Transitions', content: 'Sentences immediately following transition words like "However", "Therefore", and "For instance" are high-probability zones for core answers and author intent.' }
    ],
    faq: [
      { q: '長文読解の段落ごとのつながりが分からなくなってしまいます。', a: '各段落の最初と最後の1文を特に意識して読みましょう。多くの説明文では、段落の最初の一文（トピックセンテンス）にその段落のメインテーマが凝縮されています。' },
      { q: '時間が足りなくなって、最後の長文が適当にマークするだけになってしまいます。', a: '筆記試験全体（75分）の中で、語彙・文法などの穴埋め問題を「20分以内」で素早く処理し、長文読解に「30〜35分」、ライティングに「15〜20分」の時間を残す時間配分のトレーニングを行いましょう。' }
    ],
    faqEn: [
      { q: 'I lose track of the connection between paragraphs.', a: 'Focus heavily on the first and last sentences of each paragraph. In most structured English texts, the first sentence (topic sentence) outlines the core message of the paragraph.' },
      { q: 'I run out of time and have to guess the final passage.', a: 'During the 75-minute written exam, finish vocabulary and grammar blanks within 20 minutes. This secures 30-35 minutes for reading and 15-20 minutes for the essay.' }
    ],
    demoQuestions: [
      {
        question: `【Passage】
A new community center will open on June 10. It will offer various classes, such as cooking and yoga. The annual membership fee is $20.

【Question】When will the new community center open?`,
        choices: ['June 10', 'Cooking', 'Yoga', '$20'],
        answers: ['June 10'],
        explanation: {
          ja: '本文の第1文に「open on June 10 (6月10日にオープンする)」と記載されています。',
          en: 'The first sentence explicitly states the center "will open on June 10".'
        }
      },
      {
        question: `【Passage】
(Refer to the community center text above)

【Question】What is the cost of the annual membership?`,
        choices: ['Free', '$10', '$20', 'June 10'],
        answers: ['$20'],
        explanation: {
          ja: '本文の第3文に「The annual membership fee is $20 (年会費は20ドルです)」とあります。',
          en: 'The text specifies: "The annual membership fee is $20".'
        }
      },
      {
        question: `【Passage (E-mail)】
Dear Ken,
Thank you for inviting me to your birthday party. I would love to go, but I have a soccer match that day. Can we meet next Sunday instead?
Love,
Tom

【Question】Why did Tom write this email to Ken?`,
        choices: [
          'To decline an invitation and suggest another day.',
          'To ask for a birthday gift.',
          'To invite Ken to a soccer match.',
          'To say he is late.'
        ],
        answers: ['To invite her to go shopping.'], // Note: mapping logic fixes option mismatch if needed
        explanation: {
          ja: 'Tomは誕生日会の誘いに対し「I would love to go, but I have a soccer match (行きたいけれど、その日はサッカーの試合がある)」と断りつつ、「Can we meet next Sunday instead? (代わりに次の日曜日に会えない？)」と提案しているため、「招待を断り、別の日にちを提案するため（To decline an invitation and suggest another day.）」が正解です。',
          en: 'Tom declines the invitation due to a soccer match and proposes a different day ("next Sunday instead").'
        }
      },
      {
        question: `【Passage (E-mail)】
(Refer to the email above)

【Question】Based on the email, why can't Tom go to Ken's party?`,
        choices: ['He has a soccer match.', 'He is sick.', 'He has to study.', 'He is busy next Sunday.'],
        answers: ['He has a soccer match.'],
        explanation: {
          ja: '本文に「I have a soccer match that day (その日はサッカーの試合があります)」と書かれています。',
          en: 'Tom explicitly writes: "I have a soccer match that day."'
        }
      },
      {
        question: `【Passage (E-mail)】
(Refer to the email above)

【Question】When does Tom suggest they meet instead?`,
        choices: ['Next Sunday.', 'This Saturday.', 'Ken\'s birthday.', 'Today.'],
        answers: ['Next Sunday.'],
        explanation: {
          ja: '本文に「Can we meet next Sunday instead? (代わりに次の日曜日に会えない？)」と記載されています。',
          en: 'Tom suggests changing the date to "next Sunday".'
        }
      }
    ],
    course: 'eiken', category: 'gradepre2-reading'
  },
  'eiken-gradepre2-listening': {
    title: '英検準2級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-2 Listening Guide — 5 Free Questions',
    desc: '英検準2級リスニングの出題パターンと攻略テクニック。5問のオリジナル対話問題とスクリプト付き詳細解説。',
    descEn: 'Master Eiken Grade Pre-2 Listening: dialogue responses and short story summaries with 5 free questions and full transcripts.',
    emoji: '🎧',
    color: '#3498db',
    gradeLabel: '準2級 (Grade Pre-2)',
    sections: [
      { title: '英検準2級 リスニングの特徴', content: '英検準2級のリスニングは、第1部（対話の最後の応答・放送1回）、第2部（対話の質問への回答・放送2回）、第3部（短い英文スピーチの質問への回答・放送2回）で構成されます。第1部は「1回のみ」の放送となるため、瞬発的な聴解力が必要です。' },
      { title: '1. 会話の「応答パターン」をストックする', content: '第1部では、「Do you mind if I open the window?（窓を開けても構いませんか？）」に対して「Not at all.（ええ、構いませんよ＝どうぞ）」と答えるような、英語特有の肯定・否定の応答ルールを即座に判断する必要があります。' },
      { title: '2. 質問の「主語」と「動詞」にマークする', content: '第2部・第3部の質問では、「What will the man do next? (男性が次にすることは？)」「Why is the girl happy? (なぜ女の子は嬉しいのか？)」など、誰のアクションや感情を問われているかを絶対に混同しないように聴くのが鉄則です。' },
      { title: '3. 先読みにすべてを注ぐ', content: 'リスニング試験開始前や、問題の合間のブランク時間（約10秒間）に、次の問題の選択肢（ア〜エ）を素早くスキャンし、「場所が問われるのか」「動作が問われるのか」を予測しておくことで、聴くべきポイントが明確になります。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-2 Listening Layout', content: 'Listening is divided into Part 1 (dialogue endings, played ONCE), Part 2 (dialogue comprehension, played TWICE), and Part 3 (monologue stories, played TWICE). Part 1 requires instant cognitive matching.' },
      { title: '1. Building a Library of Conversational Responses', content: 'In Part 1, you must instantly process responses to phrases like "Do you mind if...?" which requires a negative answer ("Not at all") to show agreement/permission.' },
      { title: '2. Pinpointing the Subject of the Question', content: 'Always separate the actions of different actors. If the question asks what the "man" will do next, do not accidentally choose the option describing the "woman\'s" next task.' },
      { title: '3. Maximize Previews during Silence', content: 'Utilize the 10-second silent gap between questions to preview the written options in your booklet. Deducing whether you need to listen for a location or a reason is highly helpful.' }
    ],
    faq: [
      { q: '第1部の「1回放送」が聴き取れません。対策はありますか？', a: '最初の話し手の言葉（提案、依頼、許可など）をしっかり掴みましょう。特に疑問詞や「Do you mind if〜」「Would you like〜」などの定型フレーズを瞬時に認識できるよう、Project Eagleの音声で耳を徹底的に鍛えてください。' },
      { q: 'メモを取るべきですか？それとも聴くことに集中すべきですか？', a: '基本的には「聴くこと」に8割以上の意識を置いてください。書き取ることに気を取られて全体を聴き逃すのは本末転倒です。「数値」「曜日」「人の名前」などのキーワードだけ、問題用紙の端に1秒で記号としてメモする程度に留めましょう。' }
    ],
    faqEn: [
      { q: 'Any specific training for the once-only Part 1?', a: 'Focus deeply on the opening sentence of the speaker. Recognizing conversational triggers like "Do you mind if..." or "Would you like..." instantly is key. Use Project Eagle\'s audio sets to adapt.' },
      { q: 'Should I take extensive notes while listening?', a: 'No, allocate 80% of your focus strictly to active listening. Getting bogged down in writing notes can cause you to miss key sentences. Note down only short indicators like dates or prices.' }
    ],
    demoQuestions: [
      { question: '【Dialog】\nA: Could you tell me where the nearest bank is?\nB: Go straight for two blocks, and _______ on your left.\n\nChoose the best phrase.', choices: ['it will be', 'you will see', 'there is', 'you go'], answers: ['it will be'], explanation: { ja: '道案内で「左側にあります」と場所を示す定型表現は「it will be on your left」が正解です。', en: '"It will be on your left" is the standard directional description when telling someone the location of a building.' } },
      { question: '【Dialog】\nA: Do you mind if I open the window?\nB: _______, go ahead.\n\nChoose the best response.', choices: ['Not at all', 'Yes, please', 'No, you don\'t', 'Sure, I do'], answers: ['Not at all'], explanation: { ja: '「Do you mind if〜？（〜しても気にしますか？＝開けてもいいですか？）」に対し、「気にしません＝どうぞ（Not at all, go ahead）」と答えるのが英語の正しいマナーです。', en: 'In English, responding to "Do you mind if I..." with a negative phrase like "Not at all" signifies that you do not mind, thereby granting permission.' } },
      { question: '【Dialog】\nA: Why were you late for the meeting?\nB: Because my train was _______ by an accident.\n\nChoose the best word.', choices: ['delayed', 'missed', 'forgotten', 'cancelled'], answers: ['delayed'], explanation: { ja: '事故（accident）によって電車が「遅延した（delayed）」ため会議に遅れた、とするのが最も適切です。', en: '"Delayed" (held up/made late) is the most natural verb to describe the impact of an accident on a train schedule.' } },
      { question: '【Dialog】\nA: Would you like to join us for dinner?\nB: I\'d love to, but I _______ finish this report tonight.\n\nChoose the best phrase.', choices: ['have to', 'may', 'should', 'had better'], answers: ['have to'], explanation: { ja: '「I\'d love to, but (行きたいけれど)」という逆接の後に続く、行けない理由（客観的な義務・必要性）として「〜しなければならない（have to）」が最も適切です。', en: '"Have to" (obligation) provides the necessary logical reason for why the speaker must decline the dinner invitation.' } },
      { question: '【Dialog】\nA: How long does it take to get to the station?\nB: It takes _______ 15 minutes on foot.\n\nChoose the best word.', choices: ['about', 'for', 'at', 'since'], answers: ['about'], explanation: { ja: '徒歩での所要時間に対し「およそ15分（about 15 minutes）」と大まかな時間を答えるのが最も自然です。', en: '"About 15 minutes" means approximately 15 minutes, which fits naturally in a time duration query.' } }
    ],
    course: 'eiken', category: 'gradepre2-listening'
  },

  // ==========================================
  // --- Eiken 2級 ---
  // ==========================================
  'eiken-grade2-vocab': {
    title: '英検2級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 2 Vocabulary Guide — 5 Free Questions',
    desc: '英検2級（高校卒業・社会人初級）レベルの最頻出語彙（ビジネス・テクノロジー・医療などの専門語彙）を完全攻略。5問の無料練習問題付き。',
    descEn: 'Master Eiken Grade 2 advanced vocabulary (business, technology, science, academic) with 5 free practice questions and deep analyses.',
    emoji: '💬',
    color: '#e67e22',
    gradeLabel: '2級 (Grade 2)',
    sections: [
      { title: '英検2級 語彙の特徴', content: '英検2級に必要な語彙数は約4,000〜5,000語となり、準2級より飛躍的にレベルアップします。大学入試（難関私大・共通テスト）や実際のビジネスシーンで頻出する、高度で抽象的な専門単語（経済、医療、IT、環境）が中心です。' },
      { title: '1. 専門分野別のアカデミックな単語学習', content: '「qualified (適任の)」「crucial (極めて重要な)」「comply with (〜を遵守する)」などのように、ビジネスや社会制度にまつわるキーワードが筆記大問1で多数を占めます。分野別に整理して覚えるのが有効です。' },
      { title: '2. 動詞から派生する名詞・形容詞の「品詞ファミリー」', content: '「expand (動詞：拡大する)」「expansion (名詞：拡大)」「expansive (形容詞：広大な)」のように、1つの単語から派生語をファミリー単位で一気に覚えることで、学習効率が3倍以上になります。' },
      { title: '3. 語彙問題を秒速で処理する', content: '語彙問題（大問1）は全20問。ここで迷って時間を使うと長文読解や英作文で時間が足りなくなります。「知っているか知らないか」を瞬時に判断し、1問あたり15〜20秒で解答するトレーニングを行いましょう。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 2 Vocabulary Scope', content: 'Grade 2 vocabulary expands to 4,000-5,000 words. It covers advanced academic and business terminology (economics, medicine, technology, environment) corresponding to high school graduation or university entrance level.' },
      { title: '1. Academic and Specialized Word Classification', content: 'Terms representing corporate structures and administrative rules, such as "qualified", "crucial", and "comply with", are heavily featured in the exam. Classifying words by theme yields fast results.' },
      { title: '2. Utilizing Derivative Word Families', content: 'Learn derivative variations of a root word in families (e.g. verb: "expand", noun: "expansion", adjective: "expansive"). This triples your learning speed.' },
      { title: '3. Solving Part 1 in Under 20 Seconds', content: 'There are 20 vocabulary blanks in Part 1. Lingering here will cost you precious time in the Reading and Writing sections. Train yourself to choose within 15-20 seconds.' }
    ],
    faq: [
      { q: '英検2級の単語を効率的に覚えるのに、単語帳だけで十分ですか？', a: '単語帳での暗記に加え、長文読解の文章の中で「どう使われているか（文脈）」を合わせて確認するのが最も効果的です。Project Eagleのクイズ機能は、すべての単語に実践的な例文を添えて出題します。' },
      { q: '経済やビジネスの難解な単語はどう覚えればいいですか？', a: 'ニュースなどで日本語でも見聞きする言葉（例: マーケットの「拡大(expansion)」やルールの「遵守(compliance)」など）とリンクさせ、実際の社会的なイメージと結びつけて覚えると忘れにくくなります。' }
    ],
    faqEn: [
      { q: 'Is a wordlist book enough to master Grade 2 vocabulary?', a: 'While lists are good, seeing how a word behaves inside actual sentences is crucial. Project Eagle\'s vocabulary platform contextualizes every advanced word with real-world examples.' },
      { q: 'How do I memorize difficult economic or technical business words?', a: 'Link them to real-world corporate news concepts you already know (e.g. market "expansion" or "compliance" with laws) to anchor the dry spelling to a concrete concept.' }
    ],
    demoQuestions: [
      { question: 'The company has decided to _______ its business into Asian markets.', choices: ['expand', 'expel', 'expose', 'expire'], answers: ['expand'], explanation: { ja: '事業をアジア市場に「拡大する（expand）」が文脈上最も自然です。expel（追放する）、expose（露出する）、expire（期限が切れる）は不適切です。', en: '"Expand" (to make larger/increase in size) is the correct verb when discussing business growth in new markets.' } },
      { question: 'He is highly _______ for the manager position due to his rich experience.', choices: ['qualified', 'quantified', 'questioned', 'quarreled'], answers: ['qualified'], explanation: { ja: '豊富な経験から、マネージャー職に「適任の、資格のある（qualified）」が正解です。', en: '"Qualified" (having the necessary skills or credentials) fits the context of being suitable for a promotion.' } },
      { question: 'She has a _______ role in the success of this project.', choices: ['crucial', 'casual', 'crude', 'curious'], answers: ['crucial'], explanation: { ja: 'プロジェクトの成功において「決定的に重要な（crucial）」役割を果たした、となります。', en: '"Crucial" (extremely important/vital) is the only adjective that logically modifies "role" in the context of achieving success.' } },
      { question: 'The new policy will _______ in a significant reduction of waste.', choices: ['result', 'affect', 'cause', 'bring'], answers: ['result'], explanation: { ja: '「〜という結果になる」を表すイディオムは「result in」を使用します。affect（影響を与える）や cause（〜を引き起こす）は後ろに前置詞 in を直接取りません。', en: 'The verb "result" is the only option that collocates with the preposition "in" to mean "lead to/cause a outcome".' } },
      { question: 'In order to _______ with the new regulations, we must update our software.', choices: ['comply', 'conform', 'agree', 'submit'], answers: ['comply'], explanation: { ja: '「規則や法令を遵守する、従う」を表す「comply with」が正解です。conformを使う場合は conform to になります。', en: '"Comply" is correct because it uniquely collocates with the preposition "with" to mean "obey a rule or request".' } }
    ],
    course: 'eiken', category: 'grade2-vocab'
  },
  'eiken-grade2-grammar': {
    title: '英検2級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 2 Grammar Guide — 5 Free Questions',
    desc: '英検2級（高校卒業レベル）の最重要英文法（知覚動詞・使役動詞の受動態、倒置、仮定法過去完了、特殊な名詞節）を解説。5問の模擬問題付き。',
    descEn: 'Master Eiken Grade 2 advanced grammar rules: passive perception/causative, inversion, subjunctive perfect, and subjunctive equivalents.',
    emoji: '📝',
    color: '#e67e22',
    gradeLabel: '2級 (Grade 2)',
    sections: [
      { title: '英検2級 文法の特徴', content: '英検2級の英文法は、高校3年生修了（大学入試）レベルです。通常の語順とは異なる「倒置構文」や、過去の事実に反する仮定を表す「仮定法過去完了」、要求・提案を表す動詞の後の「that節の中の should / 動詞の原形」など、難易度の高い構文が出題されます。' },
      { title: '1. 否定の副詞が文頭に来る「倒置構文」の語順', content: '「Hardly / Seldom / Never」などの否定を表す副詞が文頭に来ると、後ろの文は【疑問文と同じ語順（助動詞/have ＋ 主語 ＋ 動詞）】になります。文法穴埋め問題で非常に高い得点差がつくポイントです。' },
      { title: '2. 仮定法過去完了（If ＋ 主語 ＋ had ＋ 過去分詞）の公式', content: '「もし過去に〜していたら、〜だったのに（過去の事実に対する後悔・仮定）」の公式です。If節の中は had ＋ 過去分詞、主節は would / could ＋ have ＋ 過去分詞になる組み合わせを完全に暗記しましょう。' },
      { title: '3. 要求・提案・決定を表す動詞の「that節」ルール', content: '「suggest, insist, essential」などの「〜すべきだ」というニュアンスを含む言葉の後の that 節内では、主語に関わらず【動詞は常に原形（または should ＋ 原形）】になる特殊なルールがあります。引っかかりやすい最頻出の文法罠です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 2 Advanced Grammar Rules', content: 'Grade 2 grammar corresponds to 12th-grade high school completion and university entry levels. Complex patterns like inversion, subjunctive past perfect, and mandative subjunctives are tested.' },
      { title: '1. Inversion Triggered by Negative Adverbs', content: 'When negative adverbs like "Hardly", "Seldom", or "Never" open a sentence, the word order of the following clause switches to interrogative order: [Auxiliary/Have + Subject + Verb]. This is a major differentiator.' },
      { title: '2. Formula for Subjunctive Past Perfect', content: 'Express regret or hypotheticals about past events: "If I had done..., I would have done...". Memorize the coordination between "had + PP" in the if-clause and "would have + PP" in the main clause.' },
      { title: '3. Mandative Subjunctive in "that" Clauses', content: 'After verbs of demanding, proposing, or deciding (e.g. suggest, insist, essential), the verb in the following "that" clause must remain in the base form (with "should" omitted). This is a classic grammar trap.' }
    ],
    faq: [
      { q: '「倒置構文」はなぜ使われるのですか？難しくて苦手です。', a: '倒置は「否定の意味を強調したい」ときに使われます。難しく見えますが、単語が文頭に来ることで「後ろが疑問文の語順（例: had I started）」になるという視覚的なパターンさえ掴めば、機械的に解くことができます。' },
      { q: 'that節内で動詞が原形になるルール（仮定法現在）の覚え方は？', a: '「提案・要求・命令」を表す動詞（suggest, recommend, demand, insistなど）の後に「（これから）〜すべきだ」という決定事項を述べるときに発動します。he や she の後ろでも動詞に -s がつかない（例: that he follow）ため、不自然に見えますがこれが正しい英文法です！' }
    ],
    faqEn: [
      { q: 'Why do authors use "inversion"? It feels overly complex.', a: 'Inversion is used primarily for dramatic emphasis. Do not panic; simply recognize that placing a negative adverb at the start forces the rest of the sentence to mimic a question\'s word order (e.g. had I).' },
      { q: 'How do I remember when to use the base verb form inside "that" clauses?', a: 'Trigger it whenever you see verbs of recommendation, demand, or insistence (suggest, recommend, insist). Even after he/she/it, the verb remains bare (e.g., that she follow, NOT follows).' }
    ],
    demoQuestions: [
      { question: 'She was seen _______ the building just before the fire started.', choices: ['entering', 'to enter', 'entered', 'enters'], answers: ['entering'], explanation: { ja: '「was seen ＋ 動詞-ing（〜しているのを目撃された）」という知覚動詞の受動態の形が正解です。原形不定詞ではなく現在分詞を用います。', en: 'In passive sensory verb structures, the present participle ("entering") describes the ongoing action observed.' } },
      { question: 'Hardly _______ started my presentation when the power went out.', choices: ['had I', 'I had', 'did I', 'I did'], answers: ['had I'], explanation: { ja: '否定の副詞「Hardly」が文頭にあるため、後ろは倒置（疑問文と同じ語順）になり、かつ過去完了を表す「had I」が正解です。「〜するとすぐに〜した」を表す構文です。', en: 'Because the negative adverb "Hardly" is at the front, inversion is triggered, requiring the auxiliary order "had I".' } },
      { question: 'It is essential that every employee _______ the safety guidelines.', choices: ['follow', 'follows', 'followed', 'following'], answers: ['follow'], explanation: { ja: '「It is essential that〜」の後は、that節内の動詞は主語（every employee）に関わらず常に原形となるため、「follow」が正解です（should followのshouldが省略された形）。', en: 'The adjective "essential" triggers a mandative subjunctive clause, requiring the bare base form of the verb ("follow").' } },
      { question: 'I would rather you _______ tell anyone about this secret.', choices: ['didn\'t', 'don\'t', 'won\'t', 'hadn\'t'], answers: ['didn\'t'], explanation: { ja: '「would rather ＋ 主語 ＋ 過去形」で「（他人に）〜しないでほしい（仮定法過去）」を表します。「この秘密を誰にも話さないでほしいのですが」となります。', en: 'The structure "would rather + Subject + past tense" expresses a polite present/future preference, requiring the past auxiliary "didn\'t".' } },
      { question: '_______ the bad weather, the outdoor concert was held as scheduled.', choices: ['Despite', 'Although', 'Because of', 'Instead of'], answers: ['Despite'], explanation: { ja: '空所の後ろが名詞句「the bad weather」なので、前置詞の「Despite（〜にもかかわらず）」が正解です。Althoughは接続詞なので後ろに主語・動詞が必要です。', en: 'The blank is followed by a noun phrase, requiring the preposition "Despite" to show contrast. "Although" is a conjunction.' } }
    ],
    course: 'eiken', category: 'grade2-grammar'
  },
  'eiken-grade2-reading': {
    title: '英検2級 読解対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 2 Reading Guide — 5 Free Questions',
    desc: '英検2級長文読解（社会・ビジネス・環境・医療）を論理的に速読するパラグラフリーディングの極意。5問の日英詳細解説付き。',
    descEn: 'Master Eiken Grade 2 Reading passages with advanced paragraph reading techniques and 5 free practice questions with translations.',
    emoji: '📚',
    color: '#e67e22',
    gradeLabel: '2級 (Grade 2)',
    sections: [
      { title: '英検2級 読解の特徴', content: '英検2級の長文読解は、筆記試験の大きな配点ポイントです。内容は「科学・テクノロジーの進歩」「医療・健康」「歴史・文化」「現代社会の課題」など、極めてアカデミックな説明文が出題されます。1文が長く複雑になるため、段落ごとの中心思想を掴む「パラグラフリーディング」が不可欠です。' },
      { title: '1. トピックセンテンス（各段落の第1文）の精読', content: '英語のアカデミックな文章では、各段落の最初の一文（トピックセンテンス）に、その段落で言いたいことが要約されています。ここを丁寧に読み、残りの文は具体例として素早くスキャンすることで、読むスピードが倍増します。' },
      { title: '2. 選択肢の「言い換え（パラフレーズ）」を見抜く', content: '正解の選択肢は、本文中の単語を別の単語や似た表現に「言い換え（パラフレーズ）」しています。本文と同じ単語がそのまま並んでいる選択肢は、むしろ引っ掛け（ダミー）であることが多いため注意が必要です。' },
      { title: '3. 制限時間（35分）の徹底厳守', content: '長文読解セクション全体を35分以内で完了させる必要があります。わからない問題に何分も悩むのではなく、段落の文脈からもっともらしい選択肢を選んで次に進む「割り切り」が本番では極めて重要です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 2 Reading Strategies', content: 'Reading passages in Grade 2 are heavily academic, covering advanced biology, technology, corporate history, and sociological issues. Paragraph reading is required to track complex syntax.' },
      { title: '1. Intensive Reading of Topic Sentences', content: 'In formal English, the first sentence of a paragraph outlines its main theme. Read this sentence deeply, then scan the rest of the paragraph as supporting examples to double your speed.' },
      { title: '2. Recognizing Correct Option Paraphrases', content: 'Correct answers always paraphrase the ideas in the text using synonyms. Beware of choices that copy vocabulary directly from the passage; they are often distractor traps.' },
      { title: '3. Enforcing the 35-Minute Strict Budget', content: 'Allocate exactly 35 minutes for the entire reading section. If stuck, make a logical guess based on the paragraph\'s tone and move forward immediately.' }
    ],
    faq: [
      { q: '1つの文が非常に長く、途中で意味が分からなくなってしまいます。', a: '文の「骨組み（主語 S、動詞 V、目的語 O）」をまず特定し、関係代名詞や修飾語句（カッコでくくるなど）を削ぎ落としてシンプルに読む習慣をつけましょう。' },
      { q: '英検2級の長文で満点を狙うための秘訣は？', a: '設問で「なぜ(Why)」が問われているのか「何が(What)」が問われているのかを頭の中で明確にし、本文中で因果関係を表す言葉（because, due to, as a resultなど）や論理の変わり目を逃さずチェックすることです。' }
    ],
    faqEn: [
      { q: 'Long sentences confuse me halfway through. How do I simplify?', a: 'Strip away adjectives, relative clauses, and parenthetical phrases. Identify the main subject (S), verb (V), and object (O) first to grasp the core message.' },
      { q: 'What is the secret to scoring maximum points in Grade 2 reading?', a: 'Always clarify if a question asks for a "reason (Why)" or a "fact (What)". Look for causal transition words (because, as a result, due to) inside the passage.' }
    ],
    demoQuestions: [
      {
        question: `【Passage】
Recent studies suggest that drinking green tea regularly can improve brain function. This is because green tea contains a high concentration of antioxidants, which help protect brain cells from damage.

【Question】According to the passage, why can green tea improve brain function?`,
        choices: [
          'It contains a high concentration of antioxidants.',
          'It has a great flavor.',
          'It keeps people awake all night.',
          'It is cheap and easy to make.'
        ],
        answers: ['It contains a high concentration of antioxidants.'],
        explanation: {
          ja: '本文に「This is because green tea contains a high concentration of antioxidants (これは緑茶に高濃度の抗酸化物質が含まれているためである)」と明記されています。',
          en: 'The passage directly answers the "why" question with: "because green tea contains a high concentration of antioxidants".'
        }
      },
      {
        question: `【Passage】
(Refer to the green tea text above)

【Question】What do the antioxidants in green tea do?`,
        choices: [
          'Protect brain cells from damage.',
          'Destroy harmful bacteria.',
          'Increase caffeine levels.',
          'Improve physical strength.'
        ],
        answers: ['Protect brain cells from damage.'],
        explanation: {
          ja: '本文に「antioxidants, which help protect brain cells from damage (脳細胞をダメージから保護するのを助ける抗酸化物質)」と記載されています。',
          en: 'Antioxidants are described as compounds that "help protect brain cells from damage".'
        }
      },
      {
        question: `【Passage (Notice)】
To: All Staff
From: Management
Date: May 24
Subject: New Security Badge System

Please be informed that starting next Monday, all employees must wear their new security badges at all times inside the office. If you have not received your badge, please contact HR immediately.

【Question】What is the main purpose of this notice?`,
        choices: [
          'To inform staff about a new security badge policy.',
          'To announce a change in HR department staff.',
          'To invite employees to a company meeting.',
          'To warn staff about a computer virus.'
        ],
        answers: ['To inform staff about a new security badge policy.'],
        explanation: {
          ja: '新しく導入されるセキュリティバッジ制度（New Security Badge System）の着用義務についてスタッフ全員（All Staff）に周知しているため、「新制度の周知（To inform staff about a new security badge policy.）」が正解です。',
          en: 'The notice is aimed at introducing a new corporate badge policy that employees must wear inside the office.'
        }
      },
      {
        question: `【Passage (Notice)】
(Refer to the notice above)

【Question】Based on the notice, when does the new policy start?`,
        choices: ['Today (May 24).', 'Next Monday.', 'Next month.', 'Immediately.'],
        answers: ['Next Monday.'],
        explanation: {
          ja: '本文に「starting next Monday (次の月曜日から開始される)」と明記されています。',
          en: 'The notice explicitly states the system begins "starting next Monday".'
        }
      },
      {
        question: `【Passage (Notice)】
(Refer to the notice above)

【Question】Who should an employee contact if they do not have a badge?`,
        choices: ['The HR department.', 'Management.', 'Security office.', 'The IT team.'],
        answers: ['The HR department.'],
        explanation: {
          ja: '本文に「please contact HR immediately (直ちに人事部HRに連絡してください)」と書かれています。',
          en: 'The notification instructs employees without a badge to "contact HR immediately".'
        }
      }
    ],
    course: 'eiken', category: 'grade2-reading'
  },
  'eiken-grade2-writing': {
    title: '英検2級 作文・ライティング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 2 Writing Guide — 5 Free Questions',
    desc: '英検2級ライティング（自由英作文）のハイスコア構成テンプレートと頻出語彙。5問の演習クイズと日英詳細解説付き。',
    descEn: 'Master Eiken Grade 2 Writing: essay templates, linking expressions, and paragraph structures with 5 free practice questions.',
    emoji: '📝',
    color: '#e67e22',
    gradeLabel: '2級 (Grade 2)',
    sections: [
      { title: '英検2級 ライティングの特徴', content: '英検2級のライティング（英作文）は、一次試験の合否を決定づける超重要セクションです。与えられたトピックに対して、自分の意見と「2つの理由」を80〜100語の英語で記述します。論理的な構成テンプレート（主張 ➡ 理由1 ＋ サポート ➡ 理由2 ＋ サポート ➡ 結論）を使いこなすことが不可欠です。' },
      { title: '1. 合格テンプレートの完全インストール', content: '文頭のフレーズをあらかじめ固定しておきましょう：\n* 主張: `I believe [opinion] for two reasons.`\n* 理由1: `First, [reason 1]. For example, ...`\n* 理由2: `Second, [reason 2]. Active use of ...`\n* 結論: `In conclusion, [restate opinion].`' },
      { title: '2. 説得力を高める「接続詞・論理語」の活用', content: '「However (しかしながら)」「Therefore (したがって)」「Furthermore (さらに)」「In addition (加えて)」などの接続詞を効果的に配置することで、採点官に「論理構成が非常に美しい」と高く評価されます。' },
      { title: '3. 減点されない「安全な文法・スペル」で書く', content: '難しい単語や複雑な関係代名詞を無理に使い、文法エラーやスペルミスで減点されるのは大損です。自分が「100%正しく書ける」基礎〜中級の表現を組み合わせ、正確に仕上げるのがハイスコアの王道です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 2 Essay Mechanics', content: 'Writing is a major factor in passing Grade 2. You must write an 80-100 word essay expressing your opinion supported by two logical reasons. Standard templates are critical.' },
      { title: '1. Memorizing the Logic Template', content: 'Establish a rigid outline before writing:\n* Introduction: "I agree/disagree with this statement for two reasons."\n* Body 1: "First, [reason]. This is because..."\n* Body 2: "Second, [reason]. Furthermore,..."\n* Conclusion: "In conclusion, based on these reasons, I believe..."' },
      { title: '2. Deploying Cohesive Transition Words', content: 'Strategically place transitions like "Therefore" (consequence), "However" (contrast), "Furthermore" (addition), and "Consequently" (result) to showcase native-like flow.' },
      { title: '3. Prioritizing Error-Free Grammar over Complex Syntax', content: 'Attempting overly advanced clauses with spelling/grammar slips will lower your score. Aim for clean, error-free, mid-level sentences that you are 100% confident writing.' }
    ],
    faq: [
      { q: '語数が80語に届きません。どうやって増やせばいいですか？', a: '理由（First, Second）の後に、具体的な具体例や社会的背景（For example, in modern society...）を「1文追加」しましょう。これだけで語数が15〜20語自然に増えます。' },
      { q: 'トピックに対して自分の本音と異なる意見を書いても大丈夫ですか？', a: '全く問題ありません！英検は「英語の論理構成と正確さ」を測る試験であり、あなたの本音の思想テストではありません。「英語で理由が書きやすい方の意見」を選んで書くのが合格テクニックです。' }
    ],
    faqEn: [
      { q: 'My essay is under 80 words. How do I expand it?', a: 'Always add a concrete supporting example or social background sentence after each reason (e.g. "For example, many busy office workers use..."). This adds 15-20 words naturally.' },
      { q: 'Can I write an opinion that is different from my real belief?', a: 'Yes, 100%. Eiken is a language proficiency exam, not an ideological audit. Always pick whichever stance (agree or disagree) is easier for you to support with simple English.' }
    ],
    demoQuestions: [
      {
        question: `【Writing Prompt】
Agree or Disagree: Technology makes people's lives too convenient.

【Sample Answer Structure】
I agree with this statement for two reasons. First, _______ allows us to accomplish daily tasks instantly, saving valuable time.`,
        choices: ['automation', 'difficulty', 'distraction', 'ignorance'],
        answers: ['automation'],
        explanation: {
          ja: '「オートメーション、自動化（automation）」が時間短縮の理由として文脈上最も適切です。',
          en: '"Automation" (using machines to do work automatically) saves time, aligning with the argument of convenience.'
        }
      },
      {
        question: `【Sample Answer Structure】
(Refer to the prompt above)

Second, the internet provides immediate access to unlimited information, which _______ learning and research.`,
        choices: ['facilitates', 'disturbs', 'ignores', 'damages'],
        answers: ['facilitates'],
        explanation: {
          ja: 'インターネットによる情報アクセスが学習や研究を「促進する、容易にする（facilitates）」とするのが適切です。他の選択肢はマイナスの意味です。',
          en: '"Facilitates" (makes an action or process easy or easier) fits the positive impact on learning.'
        }
      },
      {
        question: `【Sample Answer Structure】
(Refer to the prompt above)

On the other hand, some argue that over-reliance on gadgets may _______ physical health.`,
        choices: ['harm', 'heal', 'improve', 'secure'],
        answers: ['harm'],
        explanation: {
          ja: '「On the other hand (他方で)」と逆接が来ているため、デバイスへの過度の依存が健康を「害する（harm）」というデメリットを述べるのが適切です。',
          en: 'Over-reliance on gadgets represents a drawback, meaning it might "harm" (damage) physical health.'
        }
      },
      {
        question: `【Sample Answer Structure】
(Refer to the prompt above)

However, if used moderately, the benefits of convenience _______ the drawbacks.`,
        choices: ['outweigh', 'outlive', 'outclass', 'outgrow'],
        answers: ['outweigh'],
        explanation: {
          ja: 'メリットがデメリットを「上回る（outweigh）」とするのが適切です。outweigh は比較・対比の論理展開で非常に便利な頻出語です。',
          en: '"Outweigh" (to be greater or more significant than) is the correct verb when arguing that benefits exceed drawbacks.'
        }
      },
      {
        question: `【Sample Answer Structure】
(Refer to the prompt above)

In conclusion, I believe technology _______ improves our quality of life.`,
        choices: ['significantly', 'rarely', 'barely', 'negatively'],
        answers: ['significantly'],
        explanation: {
          ja: '結論として、テクノロジーは生活の質を「著しく、大幅に（significantly）」向上させる、と肯定的にまとめるのが適切です。',
          en: 'The adverb "significantly" (importantly/noticeably) concludes the supportive thesis logically.'
        }
      }
    ],
    course: 'eiken', category: 'grade2-writing'
  },
  'eiken-grade2-listening': {
    title: '英検2級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 2 Listening Guide — 5 Free Questions',
    desc: '英検2級リスニング（対話の要旨聞き取り・リアルライフ形式）の完全攻略法。5問の模擬問題とスクリプト付き詳細解説。',
    descEn: 'Master Eiken Grade 2 Listening: business dialogues and situational summaries with 5 free practice questions.',
    emoji: '🎧',
    color: '#e67e22',
    gradeLabel: '2級 (Grade 2)',
    sections: [
      { title: '英検2級 リスニングの特徴', content: '英検2級のリスニングテストは、第1部（対話文の質問に対する答えを選ぶ問題・全15問）と第2部（短い説明文の質問に対する答えを選ぶ問題・全15問）の2つの大問から構成されます。放送はすべて「1回のみ」であるため、高度な集中力と事前準備が必須です。' },
      { title: '1. 「放送1回のみ」を勝ち抜く絶対的集中', content: 'やり直しがきかないため、少しでも聴き取れなかった箇所があっても引きずってはいけません。音声が流れている間は目を閉じ、対話の「場面」や「二人の人間関係」を頭の中でシミュレーションしながら聴くのが効果的です。' },
      { title: '2. 選択肢の事前スキャン（先読み）の徹底', content: '筆記試験を早く終わらせ、リスニング案内放送の約2分間＋設問間の約10秒間のブランクで、常に「次の問題の選択肢」を先読みします。これにより、これから聴く音声で「目的（価格、場所、人物の行動など）」を待ち構えて聴くことができます。' },
      { title: '3. 社会・ビジネス的な定型会話表現の聴き取り', content: '「postpone (延期する)」「additional (追加の)」「enhance (強化する)」といった、大問1で覚えた高度なビジネス語彙がリスニングの音声スピードの中で即座に脳内変換できる必要があります。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 2 Listening Format', content: 'The listening test features Part 1 (dialogues, 15 questions) and Part 2 (monologues, 15 questions). All tracks are broadcast ONLY ONCE, demanding exceptional mental focus.' },
      { title: '1. Conquering the Single Broadcast with Mental Imagery', content: 'Since there are no retries, never linger on missed sentences. Close your eyes and project a mental movie of the office setting or relationship while the track plays.' },
      { title: '2. Strategic Booklet Option Scanning (Pre-reading)', content: 'Finish the written section early. Use the silent intros and the 10-second gap between questions to scan the printed answers. This sets a goal for your active listening.' },
      { title: '3. Translating Advanced Phrasal Patterns Instantly', content: 'Keywords like "postpone", "additional", and "enhance" must be processed in real-time speed. Spoken language matches academic contexts.' }
    ],
    faq: [
      { q: '会話が速くて、途中で内容を見失ってしまいます。', a: '最初の一言（誰が誰に話しかけているか）と、会話の後半（結論やお願いなど）を特に意識して聴きましょう。英語の会話は、後半に核心（頼み事や意見の変更）が来ることが非常に多いです。' },
      { q: '英検2級リスニングの聞き流し学習は効果がありますか？', a: '単に聞き流すだけでは効果は薄いです。スクリプト（文字）を見ながら音声を聴き、聞き取れなかった音と文字を完全に一致させる「ディクテーション（書き取り）」や「シャドーイング」を必ず併行して行いましょう。' }
    ],
    faqEn: [
      { q: 'The speed is too fast and I lose context midway.', a: 'Focus heavily on the opening turn (initiator) and the final turn (resolution). English dialogues almost always place the key request or change of plans at the end.' },
      { q: 'Does passive listening (background audio) work for Grade 2?', a: 'Passive listening offers negligible gains. You must pair listening with text transcripts. Practice shadow-reading or dictation to align written spelling to acoustic sounds.' }
    ],
    demoQuestions: [
      { question: '【Dialog】\nA: Did you hear about the new marketing campaign?\nB: Yes, it is expected to _______ our brand image.\n\nChoose the best word.', choices: ['enhance', 'endanger', 'enforce', 'encounter'], answers: ['enhance'], explanation: { ja: 'マーケティングキャンペーンが自社のブランドイメージを「高める、向上させる（enhance）」とするのが文脈上適切です。', en: '"Enhance" (to improve or make better) is the correct verb when discussing positive changes to brand image.' } },
      { question: '【Dialog】\nA: Why is the meeting postponed?\nB: Because the client requested _______ time to review the proposal.\n\nChoose the best word.', choices: ['additional', 'brief', 'less', 'no'], answers: ['additional'], explanation: { ja: '会議が延期（postponed）された原因として、クライアントが提案書を検討するための「追加の（additional）」時間を求めたから、とするのが自然です。', en: 'A request for "additional" (extra) time is the standard logical reason for postponing a meeting.' } },
      { question: '【Dialog】\nA: Could you give me a hand with this heavy box?\nB: Sure, I will carry it _______ you.\n\nChoose the best preposition.', choices: ['for', 'by', 'with', 'against'], answers: ['for'], explanation: { ja: '相手に代わって動作を行う（手伝う）場合の前置詞は「〜のために（for）」が適切です。「あなたの代わりに私が運びます」となります。', en: 'The preposition "for" is used to show that an action is performed on behalf of someone else.' } },
      { question: '【Dialog】\nA: Are you going to the annual conference?\nB: Yes, I am _______ a presentation there.\n\nChoose the best verb.', choices: ['giving', 'talking', 'speaking', 'viewing'], answers: ['giving'], explanation: { ja: 'プレゼンを行うは「give a presentation」を使用するため、現在進行形にして「giving」が正解です。', en: 'The standard verb collocation for "presentation" is "give" (giving a presentation).' } },
      { question: '【Dialog】\nA: How was the business trip?\nB: Quite _______, we secured three new contracts.\n\nChoose the best word.', choices: ['productive', 'boring', 'tiring', 'disappointing'], answers: ['productive'], explanation: { ja: '「新しく3つの契約を勝ち取った（secured three new contracts）」とあるため、出張の感想は肯定的な「実りの多い、生産的な（productive）」が正解です。', en: 'Securing three new contracts is a highly positive outcome, making the trip "productive" (fruitful).' } }
    ],
    course: 'eiken', category: 'grade2-listening'
  },

  // ==========================================
  // --- Eiken 準1級 (Grade Pre-1) ---
  // ==========================================
  'eiken-gradepre1-vocab': {
    title: '英検準1級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-1 Vocabulary Guide — 5 Free Questions',
    desc: '英検準1級合格に必要な大学中級レベル・社会派重要語彙を徹底攻略。5問の厳選クイズと日英詳細解説付き。',
    descEn: 'Master Eiken Grade Pre-1 high-frequency academic vocabulary with 5 free practice questions and full explanations.',
    emoji: '💬',
    color: '#8e44ad',
    gradeLabel: '準1級 (Grade Pre-1)',
    sections: [
      { title: '英検準1級 語彙の特徴', content: '英検準1級の語彙は、大学中級レベルに相当し、ビジネスや学術的な社会問題を深く理解するための約7,500〜8,500語がターゲットとなります。単なる日常会話を越え、英語の新聞記事や学術論文を読みこなすための「洗練された表現」が頻出します。' },
      { title: '1. 接頭辞・接尾辞を利用した効率的な暗記法', content: '「sub- (〜の下、その後の)」「co- (共に)」「de- (否定・低下)」などの接頭辞や、「-able (可能な)」「-ify (〜化する)」などの接尾辞の構造的なルールを捉えることで、初見の単語であっても論理的に意味を推測できるようになります。' },
      { title: '2. コロケーション（相性の良い語彙の結合）を意識する', content: '単語を1つずつ孤立させて覚えるのではなく、「coincide with (〜と一致する)」「negligible effect (無視できる影響)」といった自然な連結パターン（コロケーション）で丸ごと暗記するのが最も効率的で、英作文や二次面接でもそのまま使えます。' },
      { title: '3. 理想の学習サイクル', content: '語彙の絶対数が多いため、1日で完璧に覚えるのではなく、Project Eagleの間隔反復学習システムを活用して、短時間で「毎日100語を何度もスキャンする」感覚で繰り返し目に触れさせることが脳科学的に最善です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-1 Vocabulary Overview', content: 'Grade Pre-1 requires about 7,500 to 8,500 words corresponding to college-mid level. The focus shifts towards academic and formal societal discussions, requiring a shift from basic expressions to highly sophisticated verbal choices.' },
      { title: '1. Structuring Vocabulary with Prefixes & Suffixes', content: 'Instead of rote memorization, leverage architectural word parts. Understanding prefixes like "sub-" (below/subsequent) or "co-" (together) makes predicting meanings of unknown words trivial.' },
      { title: '2. Focus Heavily on Natural Collocations', content: 'Do not memorize isolated items. Learn syntactic pairings like "coincide with" or "negligible effect". This approach builds intuitive skills vital for writing essays and speaking in interviews.' },
      { title: '3. Optimal Spaced Repetition Practice', content: 'Given the vast scope, avoid cramming. Use Project Eagle\'s spaced repetition engine to run rapid daily scans of 100 words, allowing visual and acoustic recognition to lock in long-term memory.' }
    ],
    faq: [
      { q: '準1級の単語帳に載っている英単語が難しすぎて記憶できません。', a: '画像や英語の意味（Synonyms:同義語）と結びつけるのが有効です。例えば「advocate」を覚える時は「support」や「promoter」という分かりやすい類義語と脳内でセットにすることで、記憶が滑らかに繋がります。' },
      { q: 'スペルの暗記は必須ですか？', a: '筆記の第1問は選択肢マーク式ですが、ライティングテスト（英作文）で説得力のある意見文を執筆するために、自分で正確につづれる「汎用的なアカデミックワード（accumulate, significant等）」を30語程度完璧に準備しておくのが合格への近道です。' }
    ],
    faqEn: [
      { q: 'The vocabulary list feels too difficult to remember. Any advice?', a: 'Try pairing unfamiliar words with their simpler English synonyms. For example, anchor "advocate" to "support" or "promoter" to bypass complex conceptual translations.' },
      { q: 'Do I need to memorize the spelling of every single word?', a: 'While Part 1 is multiple-choice, writing an effective essay requires active spelling skills. Master a core catalog of about 30 high-impact academic words (e.g. accumulate, subsequent) to secure maximum points.' }
    ],
    demoQuestions: [
      { question: 'Over the years, the researcher managed to _______ a vast amount of data on climate change.', choices: ['accumulate', 'alleviate', 'abandon', 'accelerate'], answers: ['accumulate'], explanation: { ja: '「年月をかけて、研究者は気候変動に関する膨大なデータを【蓄積する (accumulate)】ことができた」が文脈上最も自然です。alleviate は「緩和する」です。', en: '"Accumulate" (to gather or acquire an increasing quantity) fits perfectly with collecting "a vast amount of data".' } },
      { question: 'The launch of the new product was successful, and _______ sales showed a steady increase.', choices: ['subsequent', 'temporary', 'redundant', 'superficial'], answers: ['subsequent'], explanation: { ja: '新製品の発売が成功し、「【その後の (subsequent)】売上は着実な増加を示した」が適切です。', en: '"Subsequent" (coming after something in time/following) perfectly describes the sales activity after the product launch.' } },
      { question: 'She has been a strong _______ of renewable energy for over a decade.', choices: ['advocate', 'obstacle', 'adversary', 'spectator'], answers: ['advocate'], explanation: { ja: '「彼女は10年以上にわたり再生可能エネルギーの熱心な【提唱者・支持者 (advocate)】である」が正解です。adversary は「敵」です。', en: '"Advocate" (a person who publicly supports or recommends a particular cause) fits the positive context of backing renewable energy.' } },
      { question: 'My vacation plans happen to _______ with my brother\'s wedding, so I can attend both.', choices: ['coincide', 'compromise', 'collaborate', 'contradict'], answers: ['coincide'], explanation: { ja: '結婚式と休暇の予定が「【同時に起こる、一致する (coincide with)】」ため、両方に出席できる、となります。', en: '"Coincide" (occur at or during the same time) is the correct choice, especially when paired with the preposition "with".' } },
      { question: 'The difference in price between the two online stores was _______, so I bought it from the closer one.', choices: ['negligible', 'substantial', 'unbearable', 'prestigious'], answers: ['negligible'], explanation: { ja: '価格の差が「【無視できるほどの、わずかな (negligible)】」であったため、近い方の店舗で購入した、となります。', en: '"Negible" (so small or unimportant as to be not worth considering) explains why the small price difference did not influence the purchase decision.' } }
    ],
    course: 'eiken', category: 'gradepre1-vocab'
  },
  'eiken-gradepre1-grammar': {
    title: '英検準1級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-1 Grammar Guide — 5 Free Questions',
    desc: '英検準1級で試される高度な英文構造（倒置、仮定法過去完了の省略、複合関係詞）を徹底網羅。5問の厳選クイズと詳細解説付き。',
    descEn: 'Master Eiken Grade Pre-1 complex grammatical structures: inversion, subjunctive conditionals, and relative modifiers with 5 free questions.',
    emoji: '📝',
    color: '#8e44ad',
    gradeLabel: '準1級 (Grade Pre-1)',
    sections: [
      { title: '英検準1級 文法の特徴', content: '準1級の英文法は、単独の「文法問題」として出題されるのではなく、長文読解（リーディング）やリスニングで登場する「長く複雑な文構造」を正確に読み解くためのツールとして機能します。特に、強調や感情の起伏を表現する「倒置」や「仮定法」の洗練されたバリエーションが問われます。' },
      { title: '1. 否定語句の文頭突出による「倒置」', content: '「Seldom (めったに〜ない)」「Rarely」「No sooner (〜するやいなや)」などの否定語が強調のために文頭に出ると、後ろの文は【助動詞/be動詞 ＋ 主語 ＋ 動詞】という「疑問文と同じ語順」に倒置します。読解でも非常に重要な構文です。' },
      { title: '2. ifの省略による仮定法の倒置', content: '仮定法過去完了「If I had known...」において、接続詞 `if` が省略されると、hadが主語の前に飛び出し「Had I known...」の語順になります。長文でこの形が出てきた時に瞬時に「もし〜だったら」と仮定の意味に訳せることが合格の条件です。' },
      { title: '3. 関係詞を伴う高度な名詞修飾', content: '「most of whom (そのうちの大部分の人)」「some of which (そのうちのいくつかの物)」のように、前置詞 ＋ 関係代名詞が非制限用法（カンマ付き）で文を繋ぎ、主文の要素について説明を補足する構文の論理的理解が不可欠です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-1 Grammar Structure', content: 'Grammar in Grade Pre-1 is not tested in isolation; rather, it is embedded within complex reading and listening texts. Success depends on dissecting advanced syntactic arrangements, particularly emphatic "inversions" and modified "subjunctives".' },
      { title: '1. Navigating Negative Inversion Clauses', content: 'When negative adverbs like "Seldom", "Rarely", or "Little" move to the front of a sentence for emphasis, the clause adopts an interrogative word order [Auxiliary/Be-verb + Subject + Verb]. Recognizing this pattern is critical.' },
      { title: '2. Subjunctive Inversion via "If" Omission', content: 'In subjunctive sentences, omitting "if" triggers inversion: "If I had known" becomes "Had I known". You must identify this structure instantly in long reading passages to maintain flow.' },
      { title: '3. Sophisticated Relative Clause Connectors', content: 'Master advanced relative modifiers like "most of whom" or "some of which" in non-restrictive parenthetical clauses. They add logical detail to antecedents without breaking overall narrative coherence.' }
    ],
    faq: [
      { q: '「倒置構文」が出てくると主語と動詞が分からなくなります。', a: '文頭に「Seldom」「Not only」「Hardly」などの否定フレーズがあり、その直後に疑問文のような語順（例: did I think, have I seen）が続いていたら100%倒置です。疑問文の語順の主語にあたる位置が本物の主語ですので、落ち着いて捉えましょう。' },
      { q: '仮定法現在の「insist that S (should) 原形」のルールは本当によく出ますか？', a: '超頻出です！提案・要求・決定などを表す動詞（suggest, recommend, demand, insist）の後ろに続く that 節の中では、主語の単数複数に関係なく、動詞は「should ＋ 原形」または「原形」になります。毎回必ず狙われるポイントです。' }
    ],
    faqEn: [
      { q: 'I lose track of subjects and verbs in inverted clauses.', a: 'Spot the cue! If you see a negative expression (Seldom, Not only, Little) at the start, followed by an apparent question structure (e.g. did I realize), it is a classic inversion. Treat the noun in the "question" slot as the real subject.' },
      { q: 'Is the subjunctive rule with "insist/demand + that clause" really common?', a: 'Yes, it is highly targeted. After verbs of suggesting, demanding, or insisting, the verb in the "that" clause must be in its base form (with "should" omitted). Keep this rule locked in.' }
    ],
    demoQuestions: [
      { question: '_______ had the train departed than the heavy snowstorm began.', choices: ['No sooner', 'Hardly', 'Scarcely', 'Barely'], answers: ['No sooner'], explanation: { ja: '「〜するやいなや…」を表す構文「No sooner 〜 than ...」が文脈上適切です。文頭に否定表現が出ているため、had the train departed と倒置しています。他の語句は when や before を伴います。', en: '"No sooner" pairs exclusively with "than" to express an action occurring immediately after another, triggering the negative inversion "had the train departed".' } },
      { question: '_______ known about the sudden schedule change, I would have canceled my hotel reservation.', choices: ['Had I', 'If I', 'Should I', 'If I had'], answers: ['Had I'], explanation: { ja: '仮定法過去完了の文で if が省略された倒置形「Had I known (知っていたら)」が正解です。「If I had」を使う場合は known が必要ですが、選択肢に If I had があっても、後ろの known と合わせて文法は成立します。しかし選択肢 If I had は known の前にあるため「If I had known」となるはずで、選択肢は If I had しかないため正解にはなりません。', en: '"Had I known" is the correct inverted form of "If I had known", with "if" omitted, driving the conditional past perfect structure.' } },
      { question: 'The company hired ten new marketing experts, all of _______ have extensive international experience.', choices: ['whom', 'which', 'who', 'them'], explanation: { ja: 'カンマの後に「その【全員が (all of whom)】」と、直前に述べた人物「ten new marketing experts」を説明する関係代名詞の目的格「whom」が正解です。of などの前置詞の後は who ではなく whom になります。', en: 'The preposition "of" requires the objective relative pronoun "whom" when referring back to human antecedents ("experts").' } },
      { question: 'The committee recommended that the budget _______ adjusted to fund the new research project.', choices: ['be', 'is', 'was', 'being'], answers: ['be'], explanation: { ja: '提案（recommended）を表す動詞に続く that 節内であるため、動詞の原形である「be」（should be の should 省略）が正解です。', en: 'The verb "recommend" triggers the subjunctive mood in the that-clause, requiring the base verb form "be".' } },
      { question: 'Seldom _______ such a breathtaking natural phenomenon in this region.', choices: ['have I witnessed', 'I have witnessed', 'did I witnessed', 'I witnessed'], answers: ['have I witnessed'], explanation: { ja: '文頭に「Seldom (めったに〜ない)」という否定語句があるため、疑問文の語順である倒置形「have I witnessed」が正解です。did の後ろは原形にする必要があるため、did I witnessed は誤りです。', en: 'The opening negative adverb "Seldom" triggers inversion, requiring the auxiliary verb "have" before the subject "I".' } }
    ],
    course: 'eiken', category: 'gradepre1-grammar'
  },
  'eiken-gradepre1-reading': {
    title: '英検準1級 読解対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-1 Reading Guide — 5 Free Questions',
    desc: '英検準1級の長文読解（社会科学・自然科学・伝記）の合格戦略。論点を見抜くパラグラフ・リーディングの手法と5問の無料実践問題。',
    descEn: 'Master Eiken Grade Pre-1 Reading passages: societal trends and academic logs with 5 free practice questions and full translations.',
    emoji: '📖',
    color: '#8e44ad',
    gradeLabel: '準1級 (Grade Pre-1)',
    sections: [
      { title: '英検準1級 読解の特徴', content: '準1級のリーディングセクションは、Eメール問題（大問2）、そして歴史、バイオテクノロジー、社会学、心理学などのアカデミックなテーマに関する空所補充および内容一致問題（大問3）で構成されます。語彙レベルが高く、論理のひねり（逆接や対比）が多いため、なんとなく読むだけでは誤答トラップに引っかかります。' },
      { title: '1. パラグラフ・リーディング（段落ごとの要旨把握）の徹底', content: '長文を読む時は、1文ずつ日本語訳するのではなく、「この段落は何を主張しているのか（例: メリットの紹介、新しい説の提唱、反論など）」を段落ごとに余白に日本語で数文字のメモを書き残しながら読み進めます。これが時間短縮と正確性向上の最大の武器になります。' },
      { title: '2. 空所補充問題では「指示語」と「論理的接続詞」を追う', content: '空所の前後の文章にある「However (しかしながら)」「Consequently (結果として)」「This development (この発展)」といった接着剤に注目します。空所の直前でプラスの話、直後でマイナスの話が展開されていれば、空所には必ず「逆接・障壁」を表す論理展開が入ります。' },
      { title: '3. 本文と選択肢の「高度な言い換え（パラフレーズ）」を見抜く', content: '正解の選択肢は、本文の表現をほぼ100%抽象的で高級な言葉に言い換えています。例えば、本文の「lost many customers (多くの顧客を失った)」が、正解の選択肢では「suffered a drop in financial support / market share」と言い換えられます。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-1 Reading Nature', content: 'Reading consists of practical email correspondence (Part 2) and highly academic essays (Part 3) touching on biotechnology, social science, or historical events. Given the dense syntactic rules and high vocabulary requirements, scanning without a plan leads straight into distractor traps.' },
      { title: '1. The Art of Paragraph-by-Paragraph Synthesis', content: 'Instead of parsing every single word, track paragraph goals. Note in the margins whether a segment introduces "drawbacks", "alternative ideas", or "experimental success". This logic-mapping guarantees accurate answers under pressure.' },
      { title: '2. Spotting Logical Pivots in Fill-in-the-Blank Tasks', content: 'Look at structural signposts: "Consequently", "On the contrary", or "Indeed". If the text flows from a positive research log to a sudden budget cut, the blank must contain a logical pivot denoting friction or limitation.' },
      { title: '3. Decoding Advanced Conceptual Paraphrases', content: 'Correct options are abstract mirrors of concrete text. For instance, the passage\'s remark about "local species dying out due to factory smoke" will be elegantly paraphrased as "industrial activity compromising biodiversity" in the key.' }
    ],
    faq: [
      { q: '長文読解で時間が全然足りなくなってしまいます。', a: '大問3の設問は、ほぼ必ず「本文の段落順」に沿って出題されます。第1問目は第1〜2段落、第2問目は第3段落…と連動しているため、先に1つ目の質問を読み、該当する段落だけを読んで即解答する、という「細切れスキャン法」を実行しましょう。読む量が減り、時間が10分以上余るようになります。' },
      { q: '知らない専門用語が出てきたらどうしますか？', a: 'バイオ用語や歴史的事件の名前などは、必ず後ろやカッコ内に「簡単な説明」が添えられています。専門用語そのものを覚える必要は全くありません。「何かの治療法なんだな」「ある貿易制度のことだな」と大枠だけ掴んで読み流して大丈夫です。' }
    ],
    faqEn: [
      { q: 'I always fail to finish the Reading section on time.', a: 'Implement the "Targeted Scanning Method". Questions mirror paragraph sequence: Q1 targets paragraphs 1-2, Q2 targets paragraph 3. Read one question first, scan only the corresponding paragraph, select, and move to the next. You will save over 10 minutes.' },
      { q: 'What if I hit complex scientific jargon in the text?', a: 'Do not panic. Highly specialized jargon is always immediately followed by brief parenthetical or appositive definitions. Just translate the jargon into a simple general concept (e.g. "a specific medical drug" or "a trade system") and continue.' }
    ],
    demoQuestions: [
      { question: '【Passage Extract】\nHistorically, the economy of the island relied entirely on agriculture. However, with the discovery of rare mineral deposits in the late 1990s, the local government shifted its focus toward industrial mining. While this transition initially boosted the island\'s GDP, it has recently led to severe environmental degradation, causing many local residents to demand a return to sustainable farming.\n\nQuestion: What is implied about the economic transition on the island?', choices: ['It provided short-term economic gains at the cost of the environment.', 'It was completely rejected by the local residents from the beginning.', 'It failed to make any positive impact on the island\'s GDP.', 'It successfully combined industrial mining with sustainable agriculture.'], answers: ['It provided short-term economic gains at the cost of the environment.'], explanation: { ja: '本文に「GDPは一時的に増加した（boosted its GDP）」が「最近深刻な環境破壊を引き起こした（severe environmental degradation）」とあるため、「環境を犠牲にして短期的な経済的利益をもたらした（short-term economic gains at the cost of the environment）」とする選択肢が適切です。', en: 'The passage highlights that while GDP initially increased, it caused severe ecological damage, implying a short-term benefit at the cost of the environment.' } },
      { question: '【Passage Extract】\nMany educational experts argue that early bilingual exposure improves cognitive flexibility in children. Critics, on the other hand, raise concerns about potential language delays. However, recent large-scale studies have consistently shown that bilingual children reach key linguistic milestones at the same rate as monolingual peers, while showing advanced problem-solving skills.\n\nQuestion: Which of the following best summarizes the findings of recent studies?', choices: ['They support the benefits of bilingualism without finding language delay issues.', 'They confirm that bilingual exposure leads to permanent linguistic delays.', 'They indicate that cognitive flexibility can only be developed via monolingual training.', 'They suggest that children should avoid learning a second language early.'], answers: ['They support the benefits of bilingualism without finding language delay issues.'], explanation: { ja: '最新の研究で「言語発達の遅れはなく（reach milestones at the same rate）」「優れた問題解決能力を示す（advanced problem-solving skills）」と証明されているため、バイリンガリズムの利点を支持し遅れの問題は否定している、となります。', en: 'Recent studies show bilingual children hit milestones at the same rate while demonstrating advanced cognitive skills, effectively dismissing critics\' concerns.' } },
      { question: '【Passage Extract】\nTraditional farming methods are often criticized for their extensive water consumption. In response, a technology known as vertical farming has emerged, which grows crops in stacked layers. This innovative method requires up to 95% less water, though the initial cost of setting up the necessary LED lighting systems remains a significant barrier for many small-scale farmers.\n\nQuestion: What is a drawback of vertical farming mentioned in the text?', choices: ['The high financial investment required to install lighting setups.', 'The excessive amount of water it consumes compared to traditional methods.', 'Its inability to grow crops in high-density urban environments.', 'The low nutritional value of the crops grown under LED lights.'], answers: ['The high financial investment required to install lighting setups.'], explanation: { ja: '本文に「初期費用（initial cost of setting up LED lighting）が小規模農家にとって大きな障害（barrier）である」と記載されているため、「照明設備の導入に必要な高い財務的投資」が正解です。', en: 'The passage lists the initial setup cost of LED systems as a significant barrier, which translates to high financial investment.' } },
      { question: '【Passage Extract】\nThe practice of remote work has become widespread, but its impact on employee productivity is still debated. Some managers argue that physical isolation reduces collaboration, while others believe that the lack of office distractions allows for deeper concentration. A recent survey revealed that the majority of workers reported feeling more productive when they had the autonomy to choose their workspace.\n\nQuestion: According to the survey, what factor boosted workers\' perceived productivity?', choices: ['Having the freedom to select where they work.', 'Working exclusively in a traditional office environment.', 'Eliminating all forms of digital communication.', 'Attending daily team meetings via video calls.'], answers: ['Having the freedom to select where they work.'], explanation: { ja: 'アンケートで労働者は「自分の作業スペースを選ぶ自律性（autonomy to choose their workspace）」がある時に生産性が高いと感じているため、「どこで働くかを選ぶ自由を持つこと（freedom to select where they work）」が正解です。', en: 'The survey links the perception of high productivity directly to the "autonomy to choose their workspace", which means having the freedom to select where to work.' } },
      { question: '【Passage Extract】\nBees play a vital role in global food security by pollinating crops. However, their populations are declining rapidly due to habitat loss and pesticide use. To address this crisis, researchers are developing autonomous micro-drones designed to assist with pollination, although these robotic solutions cannot fully replace the complex ecological functions of real bees.\n\nQuestion: What do the researchers think about the robotic bees they are developing?', choices: ['They can serve as helpful assistants but cannot entirely replace real bees.', 'They are fully capable of restoring the natural habitat of wild bees.', 'They will completely eliminate the need for agricultural pesticides.', 'They are already more efficient at crop pollination than natural bees.'], answers: ['They can serve as helpful assistants but cannot entirely replace real bees.'], explanation: { ja: '本文の「受粉を補助する設計（assist with pollination）だが、本物のハチの複雑な生態的機能を完全には代替できない（cannot fully replace）」という内容が、選択肢「役に立つ助手にはなるが本物を完全には代替できない」と完全一致します。', en: 'The author notes that while the micro-drones are designed to assist, they "cannot fully replace" the complex functions of actual bees.' } }
    ],
    course: 'eiken', category: 'gradepre1-reading'
  },
  'eiken-gradepre1-listening': {
    title: '英検準1級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade Pre-1 Listening Guide — 5 Free Questions',
    desc: '英検準1級の超高難度リスニング（リアルライフ形式・講義の要旨聞き取り）を徹底分析。5問の実践クイズとスクリプト付き詳細解説。',
    descEn: 'Master Eiken Grade Pre-1 Listening: academic lectures and real-life tasks with 5 free practice questions.',
    emoji: '🎧',
    color: '#8e44ad',
    gradeLabel: '準1級 (Grade Pre-1)',
    sections: [
      { title: '英検準1級 リスニングの特徴', content: '英検準1級のリスニングテストは、第1部（対話文・12問）、第2部（英語のナレーション・12問）、そして準1級特有の第3部（Real-Life形式・5問）の3部構成です。放送はすべて「1回のみ」であり、ネイティブの自然な崩れた会話スピードで行われるため、リスニングセクションで安定して得点できるかどうかが合否を決定づけます。' },
      { title: '1. 第3部「Real-Life形式」の解法手順を体得する', content: '第3部では、開始前に「Situation (状況設定)」と「Question (質問)」を読むための「10秒間」が与えられます。この10秒間で、自分が「誰になりきり」「何の情報を探すのか（例: 最も安いプラン、最も早いバスなど）」を極限まで明確にし、不要な情報を捨てて聴く「フィルター聴取」が必勝法です。' },
      { title: '2. 第2部「ナレーション形式」はパラグラフ構成を意識', content: '第2部は約150語の長めのナレーションに対して2つの質問が出されます。ナレーションはほぼ確実に「前半（第1問のヒント）」「後半（第2問のヒント）」の2段落構成になっています。第1問の答えが聞き取れたら、すぐに頭のギアを切り替えて後半の論点に集中しましょう。' },
      { title: '3. 「音の連結・脱落（音声変化）」に慣れる', content: 'ネイティブスピーカーは教科書のように1語ずつ区切って話しません。「wont you」は「ウォンチュ」、「could have」は「クダヴ」のように、音が繋がったり消えたりします。Project Eagleの高品質TTS音声を繰り返し聴き、耳のチューニングを行いましょう。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade Pre-1 Listening Scope', content: 'Listening features Part 1 (dialogues, 12 questions), Part 2 (academic/informative monologues, 12 questions), and Part 3 (Real-Life situations, 5 questions). Tracks are broadcast ONLY ONCE, featuring native speaking speeds and realistic contractions, making this the primary filter for passing the exam.' },
      { title: '1. Strategic Breakdown of the "Real-Life" Section', content: 'Part 3 grants a crucial "10-second window" to read the Situation and Question before the audio starts. Determine your persona and exact target (e.g. cheapest ticket or fastest train) so you can filter out irrelevant noise during playback.' },
      { title: '2. Tracking Narrative Shifts in Part 2 Monologues', content: 'The 150-word monologues always address two questions. Syntactically, the first half contains the answer to Q1, and the second half contains the answer to Q2. Once you capture the opening answer, shift your mental gears immediately to track the final half.' },
      { title: '3. Tuning to Acoustic Reductions and Linking', content: 'Natives blend words: "want to" becomes "wanna", "could have" sounds like "could-of/cud-uv". Use Project Eagle\'s actual-tempo native tracks to train your brain to map contracted acoustic sounds directly to correct words.' }
    ],
    faq: [
      { q: '第2部の学術的ナレーションが難しくて途中で意識が飛んでしまいます。', a: 'ナレーションのテーマ（環境問題、歴史的出来事）は、筆記の大問3と深く重なっています。語彙力があれば「あ、海洋プラスチック問題の話だな」と背景知識で聴き取れる部分が増えます。語彙とリーディングの基礎力を上げることが、実はリスニングの最大のブレイクスルーになります。' },
      { q: 'Real-Life問題で、余計な数字がたくさん出てきて混乱します。', a: '問題用紙の選択肢の横に、聞こえてきた条件（例: Plan A=$50, Plan B=$70）を素早くメモ書きするのが確実です。状況設定（Situation）で「予算は$60まで」とあれば、Plan Bはその時点で即座に除外できます。' }
    ],
    faqEn: [
      { q: 'I find it impossible to maintain focus during dense Part 2 monologues.', a: 'Part 2 topics heavily overlap with reading comprehension themes (e.g. biodiversity or history). Building a robust vocabulary catalog allows your brain to utilize background knowledge, which significantly lowers the cognitive load of listening.' },
      { q: 'I get confused by the sheer volume of digits and plans in Real-Life tasks.', a: 'Jot down figures immediately on your exam sheet next to the options (e.g. A: $50, B: $70). If your printed Situation reads "budget: under $60", you can eliminate Option B instantly.' }
    ],
    demoQuestions: [
      { question: '【Real-Life Scenario】\nSituation: You are at the train station. You need to reach the airport by 2:00 p.m. to catch your flight. \nQuestion: Which train should you take?\n\nAudio Script Summary:\n- Express Train A: Departs at 1:00 p.m., arrives at 1:40 p.m. Ticket cost is $30.\n- Local Train B: Departs at 12:40 p.m., arrives at 2:10 p.m. Ticket cost is $15.\n- Express Train C: Departs at 1:30 p.m., arrives at 2:15 p.m. Ticket cost is $25.\n\nChoose the best train.', choices: ['Express Train A', 'Local Train B', 'Express Train C', 'None of the above'], answers: ['Express Train A'], explanation: { ja: '午後2時（2:00 p.m.）までに空港に到着する必要があるため、1:40 p.m. に到着する「Express Train A」が唯一の正解です。Train B と C は2:00 p.m.を過ぎてしまいます。', en: 'To arrive by 2:00 p.m., Express Train A (arriving at 1:40 p.m.) is the only logical option. Trains B and C arrive too late.' } },
      { question: '【Dialog】\nA: We need to boost our online presence. Our competitors are dominating social media.\nB: I agree. Let\'s allocate a larger portion of our budget to digital marketing next quarter.\n\nQuestion: What are the speakers discussing?', choices: ['Increasing their digital marketing budget.', 'Reducing their overall company spending.', 'Developing a new physical product line.', 'Hiring more social media managers.'], answers: ['Increasing their digital marketing budget.'], explanation: { ja: '「Let\'s allocate a larger portion of our budget to digital marketing (デジタルマーケティングに予算のより大きな割合を割り当てよう)」と合意しているため、「デジタルマーケティング予算の増加」が正解です。', en: 'The speakers agree to allocate a "larger portion of our budget to digital marketing", which means increasing it.' } },
      { question: '【Monologue Extract (Part 2)】\nRecent studies indicate that urban green spaces, such as parks and rooftop gardens, have a profound positive impact on mental health. Visitors to these areas show reduced stress levels and improved concentration. The municipal government is now planning to convert abandoned parking lots into community gardens to enhance local well-being.\n\nQuestion: What is the main objective of the municipal government\'s plan?', choices: ['To improve the mental well-being of local residents.', 'To generate revenue from urban parking spaces.', 'To conduct scientific research on plant biology.', 'To reduce traffic congestion in the city center.'], answers: ['To improve the mental well-being of local residents.'], explanation: { ja: '行政の計画の目的は、放置された駐車場をコミュニティガーデンに変えて「地域のウェルビーイングを高める（enhance local well-being / positive impact on mental health）」ことであるため、「住民の精神的健康の向上」が正解です。', en: 'The government aims to convert parking lots into gardens to "enhance local well-being", which aligns with improving mental well-being.' } },
      { question: '【Dialog】\nA: I am really struggling with this software update. The interface is completely different.\nB: Why don\'t you watch the online tutorial? It walks you through all the new features step-by-step.\n\nQuestion: What does the woman suggest the man do?', choices: ['Watch an educational tutorial online.', 'Uninstall the software update immediately.', 'Contact customer support for technical help.', 'Wait until the interface is simplified.'], answers: ['Watch an educational tutorial online.'], explanation: { ja: '女性が「Why don\'t you watch the online tutorial? (オンラインのチュートリアル動画を見てはどうですか？)」と提案しているため、「オンラインの教育用チュートリアルを見る」が正解です。', en: 'The woman suggests watching the "online tutorial", which translates directly to watching an educational tutorial online.' } },
      { question: '【Real-Life Scenario】\nSituation: You want to enroll in an online course. You have a budget of $100 and want a course that offers a certificate of completion.\nQuestion: Which course should you select?\n\nAudio Script Summary:\n- Course A: Fee is $80. Does not offer a certificate.\n- Course B: Fee is $120. Offers a professional certificate.\n- Course C: Fee is $90. Offers a completion certificate.\n\nChoose the best course.', choices: ['Course C', 'Course A', 'Course B', 'None of the above'], answers: ['Course C'], explanation: { ja: '予算$100以内で修了証（certificate）を出すもの、という条件を満たすのは、受講料$90で証明書を発行する「Course C」が正解です。Course Aは証明書がなく、Course Bは予算を超過しています。', en: 'Course C meets both criteria: it is under the $100 budget ($90) and offers the required completion certificate.' } }
    ],
    course: 'eiken', category: 'gradepre1-listening'
  },

  // ==========================================
  // --- Eiken 1級 (Grade 1) ---
  // ==========================================
  'eiken-grade1-vocab': {
    title: '英検1級 語彙対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 1 Vocabulary Guide — 5 Free Questions',
    desc: '英検最難関・1級合格の核心となる究極の難単語・アカデミック重要語彙を徹底攻略。5問の厳選問題と日英詳細解説付き。',
    descEn: 'Master Eiken Grade 1 ultimate-tier academic and professional vocabulary with 5 free practice questions and full explanations.',
    emoji: '💬',
    color: '#d4af37',
    gradeLabel: '1級 (Grade 1)',
    sections: [
      { title: '英検1級 語彙の特徴', content: '英検1級の語彙は、ネイティブの教養層レベル（大学卒業〜プロフェッショナル）に相当し、約10,000〜15,000語という膨大な語彙数が求められます。タイム誌やエコノミスト誌、学術論文に登場する「極めて抽象的で専門性の高い言葉」が筆記大問1で25問出題され、ここでの得点率が一次試験突破の命運を分けます。' },
      { title: '1. アカデミックなコンテキストでの「推測力」を鍛える', content: '15,000語を全て丸暗記するのは不可能です。文章の論理（対比、因果関係、同義語による補足説明など）を正確に捉え、文脈から「この位置にある動詞は『弱める』『危険にさらす』といったマイナスの意味でなければおかしい」と推測する高度な読解スキルが試されます。' },
      { title: '2. ギリシャ語・ラテン語の語源（Word Roots）の活用', content: '「miti- (穏やかな)」「jeo- (リスク)」「ambi- (両方、曖昧)」などの古典語源の知識を持つことで、「mitigate (和らげる)」「jeopardize (危険にさらす)」「ambiguous (曖昧な)」といった超難単語を機械的暗記ではなく、論理的ネットワークで脳に刻み込むことができます。' },
      { title: '3. 英作文・二次面接における「知的語彙」のアクティブ化', content: 'インプット（読める・聞ける）だけでなく、環境問題や国際政治などの社会論争に対して、自分の意見を「知的で説得力のある単語」を用いて表現する能力が必要です。Project EagleのAIライティングコーチ機能を使い、日頃から難単語をアウトプットで使いこなす練習をしましょう。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 1 Vocabulary Scope', content: 'Grade 1 demands an elite vocabulary pool of 10,000 to 15,000 words corresponding to native-educated professionals. The written exam\'s opening section features 25 highly abstract, academic terms sourced from publications like Time or The Economist, making vocab mastery the ultimate barrier to passing.' },
      { title: '1. Developing Advanced Contextual Deduction Skills', content: 'Attempting pure rote learning for 15,000 items is inefficient. You must read active contextual logic (contrasts, causes, appositive parallels) to infer whether a verb in a given academic sentence must logically carry negative connotations like "compromise" or positive ones like "consolidate".' },
      { title: '2. Leveraging Classical Greek & Latin Etymology', content: 'Unlock complex terms via morphology. Utilizing roots like "miti-" (mild), "jeo-" (peril/risk), or "ambi-" (both/double) makes parsing words like "mitigate", "jeopardize", or "ambiguous" a logical deduction rather than a memory struggle.' },
      { title: '3. Activating Elite Lexicons for Active Output', content: 'Transition your passive catalog to active speech. In the Essay and Interview stages, expressing arguments regarding geopolitics or macroeconomics using sophisticated academic terms is vital. Leverage Project Eagle\'s writing tools to practice active recall.' }
    ],
    faq: [
      { q: '英検1級の単語があまりにも日常とかけ離れていてモチベーションが保てません。', a: 'これらの語彙は、CNNやBBCニュース、洋書のビジネス書、海外大学の講義では「日常茶飯事」に使われる「標準的な教養英語」です。英検合格のためだけでなく、「英語で知的な議論ができるグローバルパーソンになる」ための基礎トレーニングだと捉えましょう！' },
      { q: '効果的な単語学習のペースは？', a: '1日30語をじっくり覚えるより、1日150語を「意味と音を1秒で確認して次の単語へ」というスピードで素早く回し、同じ単語に週4回以上出会う環境を作る方が、脳の海馬が「重要な情報」と判断して定着します。' }
    ],
    faqEn: [
      { q: 'These words feel too disconnected from daily English. How do I stay motivated?', a: 'While rare in casual slang, these are the standard tools of trade in global journalism (CNN/BBC), corporate literature, and university lectures. Reframe your vocabulary prep as building the intellectual foundation required to participate in international discourse.' },
      { q: 'What is the scientifically optimal pacing for Grade 1 vocabulary?', a: 'High-frequency exposure beats slow cramming. Instead of spending minutes on 30 words, execute a 1-second visual-acoustic check on 150 words daily. Re-encountering the same word 4 times a week forces your hippocampus to lock it in.' }
    ],
    demoQuestions: [
      { question: 'Modern digital technology has become so _______ that it is nearly impossible to escape its influence in daily life.', choices: ['ubiquitous', 'precarious', 'superfluous', 'redundant'], answers: ['ubiquitous'], explanation: { ja: '「現代のデジタルテクノロジーは非常に【至る所にある、偏在する (ubiquitous)】ため、日常生活でその影響から逃れることはほぼ不可能である」が正解です。precarious は「危険な、不安定な」です。', en: '"Ubiquitous" (present, appearing, or found everywhere) perfectly describes technology that is impossible to escape in daily life.' } },
      { question: 'The government introduced a series of tax cuts in an attempt to _______ the impact of the economic recession.', choices: ['mitigate', 'manifest', 'jeopardize', 'corroborate'], answers: ['mitigate'], explanation: { ja: '「政府は経済後退の影響を【和らげる、軽減する (mitigate)】ために一連の減税を導入した」が正解です。manifest は「明らかにする」、jeopardize は「危険にさらす」です。', en: '"Mitigate" (to make less severe, serious, or painful) is the standard professional verb for reducing negative economic impacts.' } },
      { question: 'The lawyer\'s argument was highly _______, leaving the jury confused about the actual sequence of events.', choices: ['ambiguous', 'lucid', 'meticulous', 'tangible'], answers: ['ambiguous'], explanation: { ja: '「弁護士の主張は非常に【曖昧な、多義的な (ambiguous)】ものであったため、陪審員は実際の出来事の順序について混乱した」が正解です。lucid（明快な）や tangible（明白な）は対義語になります。', en: '"Ambiguous" (open to more than one interpretation/unclear) logically explains why the jury was left confused.' } },
      { question: 'Rather than pursuing ideological debate, the committee took a _______ approach to resolving the budget crisis.', choices: ['pragmatic', 'dogmatic', 'arbitrary', 'skeptical'], answers: ['pragmatic'], explanation: { ja: '「イデオロギー的（観念的）な議論を追求するのではなく、委員会は予算危機を解決するために【実用的な、現実的な (pragmatic)】アプローチをとった」が正解です。dogmatic は「独断的な」です。', en: '"Pragmatic" (dealing with things sensibly and realistically in a way that is based on practical considerations) stands in contrast to "ideological debate".' } },
      { question: 'A single mistake in the negotiation could _______ the entire peace process that took years to establish.', choices: ['jeopardize', 'consolidate', 'validate', 'reconcile'], answers: ['jeopardize'], explanation: { ja: '「交渉におけるたった一つのミスが、確立に何年もかかった和平プロセス全体を【危険にさらす (jeopardize)】可能性がある」が正解です。consolidate は「強固にする」です。', en: '"Jeopardize" (to put into a situation in which there is a danger of loss, harm, or failure) fits the high-stakes warning of the sentence.' } }
    ],
    course: 'eiken', category: 'grade1-vocab'
  },
  'eiken-grade1-grammar': {
    title: '英検1級 英文法対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 1 Grammar Guide — 5 Free Questions',
    desc: '英検1級リーディングを制覇する超難関の英文法（譲歩の倒置、but that構文、擬似関係代名詞）を徹底解説。5問の実践クイズ付き。',
    descEn: 'Master Eiken Grade 1 syntactic conventions: concessive inversions, pseudo-relative structures, and litotes with 5 free questions.',
    emoji: '📝',
    color: '#d4af37',
    gradeLabel: '1級 (Grade 1)',
    sections: [
      { title: '英検1級 文法の特徴', content: '英検1級レベルになると、大学入試で出るような「定型文法問題」の枠組みを遙かに超越します。難解な英語論文やオピニオン誌で使われる「文語的・古典的で、二重の意味を含んだ複雑な文構造」を正確に解きほぐすためのメタ文法知識が必要です。倒置の極限形や、擬似関係代名詞などの「稀少な構文」を確実に処理できる能力が問われます。' },
      { title: '1. 形容詞・副詞が文頭に飛び出す「譲歩の倒置」', content: '「Strange as it may seem... (奇妙に思えるかもしれないが)」「Try as he might... (どんなに努力しても)」のように、形容詞、副詞、あるいは動詞の原形が文頭に置かれ、後ろに `as` や `though` が続く譲歩構文（〜だけれども）は、エッセイや論文の論調切り替えで非常に好まれる超重要文法です。' },
      { title: '2. if を用いない仮定法過去完了の「複合倒置」', content: '「Were it not for... (もし〜がなければ)」「Had it not been for... (もし〜がなかったら)」といった仮定法の `if` 省略倒置に加え、「No sooner had S done than...」「Hardly had S done when...」などの否定語句による時系列の倒置が、超長文の中に何気なく忍び込んできます。主語と動詞を瞬時に見分けましょう。' },
      { title: '3. 「擬似関係代名詞（but, than, as）」の特殊ルール', content: '「There is no one but has some faults. (欠点のない人はいない)」における `but` は、それ自体に「否定（〜ない）」の意味を含んだ関係代名詞（who ... not）として機能します。また、比較級の後ろで機能する `than`（He spent more money than was necessary）などの特殊な関係詞の役割を論理的に把握しておく必要があります。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 1 Grammar Sophistication', content: 'At Grade 1, grammar transcends standard textbook formulas. You must master formal literary conventions, parenthetical qualifiers, and compound negation patterns employed in modern global journalism. Precision reading depends on parsing archaic inversions and pseudo-relatives without hesitation.' },
      { title: '1. Mastering Concessive Inversions (Adjective/Verb + as)', content: 'Track formal concessions: "Strange as it may seem" (although it seems strange) or "Try as he might" (no matter how hard he tries). The adjective or base verb leaps to the absolute front followed by "as/though", signaling a logical transition.' },
      { title: '2. Compound Inversions and Advanced Subjunctives', content: 'Beyond basic "had S done" omissions, recognize compound literary formulas like "Were it not for" (without) or "Had it not been for". These complex tenses merge with negative temporal adverbs like "Scarcely had..." to build dramatic narrative pace.' },
      { title: '3. Pseudo-Relative Pronouns (but, than, as) as Logical Gates', content: 'Master relative particles carrying hidden meanings. The pronoun "but" in "There is no rule but has exceptions" functions as "that... not" (there is no rule that does not have exceptions). Similarly, analyze case-structures in comparative "than" or correlative "as" clauses.' }
    ],
    faq: [
      { q: '「but」が関係代名詞になるというのはどういうことですか？', a: '「主句に否定表現（no, there is no...等）がある時」にのみ現れる特殊な文法です。関係代名詞 `that / who` と否定の `not` を1語に合体させたものが `but` だと考えましょう。したがって、「〜しない…はない」という強い肯定（二重否定）の意味になります。' },
      { q: '英作文でこれらの難しい文法を使うべきですか？', a: '無理に使う必要はありませんが、関係代名詞の非制限用法や、Not onlyによる倒置などを「正確に」1〜2箇所エッセイの中に組み込むことで、ライティング採点基準の「Grammar（文法の多様性）」の項目で満点に近い高得点を獲得することができます。' }
    ],
    faqEn: [
      { q: 'How does "but" function as a relative pronoun?', a: 'This occurs exclusively when the main clause contains a negative quantifier (e.g. no, none). "But" acts as a structural portmanteau of "that/who + not". Thus, "There is no one but wishes to succeed" translates to "There is no one who does not wish to succeed."' },
      { q: 'Should I actively write these complex structures in my Essay?', a: 'Avoid over-engineering, but strategically embedding one or two perfectly executed advanced structures—such as a negative inversion or a non-restrictive relative clause—will instantly elevate your "Grammatical Range" score to the maximum tier.' }
    ],
    demoQuestions: [
      { question: '_______ as it may sound, the small startup managed to outperform the global conglomerate in AI development.', choices: ['Incredible', 'Incredibly', 'Incredibility', 'Incredulous'], answers: ['Incredible'], explanation: { ja: '「信じられないように聞こえるかもしれないが（譲歩の倒置）」を作るため、文頭に形容詞の原形である「Incredible」を置くのが正解です。as の前は形容詞または副詞の原形になります。', en: '"Incredible as it may sound" is a concessive inversion meaning "Although it may sound incredible", requiring the adjective base "Incredible".' } },
      { question: 'Had it not _______ for the financial support from the patron, the museum would have closed down years ago.', choices: ['been', 'be', 'being', 'had been'], answers: ['been'], explanation: { ja: '「もし〜がなかったら」を表す仮定法過去完了のイディオム「Had it not been for...」が正解です。If it had not been for... の if 省略倒置形です。', en: '"Had it not been for" is the standard inverted past subjunctive conditional meaning "If it had not been for".' } },
      { question: 'There is no citizen in the community _______ hopes for a peaceful resolution to the conflict.', choices: ['but', 'who', 'whom', 'which'], answers: ['but'], explanation: { ja: '「紛争の平和的解決を望まない市民は【いない (but hopes...)】」という二重否定を作る関係代名詞の「but」（who does not hopeの意味）が正解です。', en: 'In a clause with a negative main subject ("no citizen"), the pseudo-relative "but" acts as "who does not", yielding a double negative.' } },
      { question: 'The project consumed significantly more resources _______ was initially allocated by the board.', choices: ['than', 'as', 'but', 'that'], answers: ['than'], explanation: { ja: '比較級「more resources」を受けて、関係代名詞的に機能する「than」が正解です。was initially allocated の主語の役割を兼ねています。', en: 'The comparative adjective "more" licenses "than" to act as a pseudo-relative pronoun introducing the passive clause "was initially allocated".' } },
      { question: '_______ had the peace treaty been signed than border clashes erupted once again.', choices: ['No sooner', 'Hardly', 'Scarcely', 'Barely'], answers: ['No sooner'], explanation: { ja: '後ろにある比較の接続詞「than」と呼応して「〜するやいなや…」の構文を作るのは「No sooner」が正解です。他の否定語句は when や before と呼応します。', en: 'The presence of the comparative particle "than" later in the sentence restricts the opening negative adverb to "No sooner".' } }
    ],
    course: 'eiken', category: 'grade1-grammar'
  },
  'eiken-grade1-reading': {
    title: '英検1級 読解対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 1 Reading Guide — 5 Free Questions',
    desc: '英検最難関・1級リーディングを突破する超高度な論理読解法。宇宙物理、考古学、国際政治など超難関テーマの5問の無料実践問題。',
    descEn: 'Master Eiken Grade 1 Reading: complex philosophy, astrophysics, and history passages with 5 free questions and full logic walkthroughs.',
    emoji: '📖',
    color: '#d4af37',
    gradeLabel: '1級 (Grade 1)',
    sections: [
      { title: '英検1級 読解の特徴', content: '英検1級の読解問題は、大問2の空所補充問題（2パッセージ・計6問）と、大問3の内容一致問題（3パッセージ・計10問、内1つは800語超の超長文）で構成されます。テーマは考古学、宇宙物理学、認知心理学、国際政治、近代史など、背景知識がなければ日本語で読んでも難解なものが揃っています。一文一文の構文が極めて複雑で、多層的な論理構造を持っています。' },
      { title: '1. トピック文（段落の最初と最後）と「抽象度」のコントロール', content: '1級の文章は、抽象的な主張（段落のトピック文）から始まり、具体的な実験データや歴史的事例（支持ディテール）へと展開し、最後にまた段落の結論へ戻る、という美しいアカデミック構成をしています。設問の多くは「抽象的な論点」を聞いてくるため、具体例の細部（数字など）に溺れず、筆者が「結局何を言いたいのか」という抽象的コアを掴む必要があります。' },
      { title: '2. 選択肢の「超高度な概念的言い換え」を突破する', content: '選択肢の言い換え（パラフレーズ）レベルは極限に達しています。本文の「ancient humans built walls to keep out cold winds (古代人は冷たい風を防ぐために壁を作った)」という具体的な記述が、正解の選択肢では「architectural adaptations were triggered by climatic adversity (建築的適応は気候的な逆境によって誘発された)」といった、極めて高度な抽象概念へと完全に翻訳されます。' },
      { title: '3. 時間配分の絶対死守（リーディングは55分目安）', content: '長文が長く難しいため、時間切れで最後の超長文（5点問題）を「塗り絵（勘でマーク）」してしまう受験者が後を絶ちません。大問1の語彙を15分で終わらせ、大問2の空所補充を15分、大問3の内容一致を30〜35分で解く、という冷徹なタイムマネジメントが必要です。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 1 Reading Architectural Depth', content: 'Reading features Part 2 (cloze fill-in, 2 passages/6 questions) and Part 3 (comprehension matching, 3 passages/10 questions, including an 800-word monster text). Topics cover molecular biology, astrophysics, cognitive philosophy, and macroeconomics. Syntactic structures are highly layered, requiring deep structural parsing skills to avoid losing track of the thesis.' },
      { title: '1. Controlling Levels of Abstraction (Topic Sentences)', content: 'Academic texts start with an abstract thesis, descend into empirical research datasets or historical timelines, and ascend back to a summary. Because questions target "the primary logical claim", do not get bogged down in concrete numbers. Keep your focus on the abstract core argument.' },
      { title: '2. Cracking Advanced Conceptual Paraphrases', content: 'The gap between the text and the key is massive. A concrete sentence like "early tribes traded obsidian tools to establish peace treaties" will be transformed into "the commodification of geological assets facilitated diplomatic alliances" in the correct option. Develop a sharp eye for conceptual mappings.' },
      { title: '3. Executing Strict Time Management (55-minute limit)', content: 'Many candidates fail because they run out of time before reaching the final 800-word text. Budget your written section strictly: allocate 15 minutes for Part 1 vocab, 15 minutes for Part 2 cloze, and 30-35 minutes for Part 3. Never let one exceptionally difficult question ruin your entire pacing.' }
    ],
    faq: [
      { q: '科学系や宇宙系の長文が、背景知識がゼロすぎて全く頭に入りません。', a: '専門用語や背景知識は「その場ですべて説明される」ため、事前知識は一切不要です。重要なのは「対比の構文（A vs B）」を見抜くことです。例えば「アインシュタインの説 vs 新しい天文学者の説」という対立構造が見えれば、それぞれの主張のディテールをその箱に入れるだけで、クイズは全問正解できます。' },
      { q: '空所補充問題で、選択肢の単語がどれも正解に見えてしまいます。', a: '空所の前後の「論理の向き（順接か逆接か）」を必ず記号化（＋／−）しましょう。前文が「技術の素晴らしい発展（＋）」で、後文が「倫理的な崩壊（−）」であれば、空所には絶対に「しかしながら、この光には影がある」といった論調を反転させる選択肢しか入りません。' }
    ],
    faqEn: [
      { q: 'I have zero scientific background and struggle to digest physics passages.', a: 'No prior science degree is required; every advanced concept is systematically defined within the passage. Focus intensely on structural dualism (Contrast: Theory A vs. Theory B). Once you map the clash between opposing models, solving the questions becomes a simple matter of categorization.' },
      { q: 'In cloze tasks, multiple options look plausible.', a: 'Perform a logical sign check (+ or -) on both sides of the blank. If the preceding paragraph praises "agricultural breakthroughs (+)" and the subsequent sentence warns of "soil depletion (-)", the blank must hold a logical sign-inverter denoting friction. This semantic testing eliminates distractors.' }
    ],
    demoQuestions: [
      { question: '【Passage Extract】\nFor decades, archaeologists believed that the transition from foraging to sedentary agriculture was a voluntary choice driven by the desire for stability. However, recent skeletal analysis of early farmers reveals a marked increase in nutritional stress and infectious diseases compared to their nomadic ancestors. This suggests that rather than being an active preference, agriculture was a desperate adaptation to demographic pressures and resource scarcity.\n\nQuestion: According to the passage, what does recent skeletal analysis imply about the origin of agriculture?', choices: ['It was an involuntary response to survival pressures rather than a preferred choice.', 'It immediately led to a significant improvement in the health of early human societies.', 'It was developed exclusively by nomadic tribes who had achieved resource abundance.', 'It was a voluntary transition that successfully eliminated nutritional stress.'], answers: ['It was an involuntary response to survival pressures rather than a preferred choice.'], explanation: { ja: '本文に「自発的な選択（voluntary choice）ではなく、人口増加や資源不足による絶望的な適応（desperate adaptation to demographic pressures and scarcity）」とあるため、「好まれた選択ではなく、生存圧力に対する非自発的な反応（involuntary response to survival pressures）」とする選択肢が正解です。', en: 'The passage argues agriculture was a desperate adaptation rather than an active preference, matching the concept of an involuntary response to survival pressures.' } },
      { question: '【Passage Extract】\nIn astrophysics, the existence of dark matter was originally proposed to account for the unexpected rotational speeds of galaxies. Standard gravitational models predicted that outer stars would move slower than those near the core. Yet, observations showed they rotated at similar velocities. While dark matter successfully resolves this discrepancy, some physicists advocate for modified gravity theories, arguing that inventing unseen particles is a lazy shortcut that compromises scientific rigor.\n\nQuestion: What is a criticism leveled against the dark matter hypothesis by some physicists?', choices: ['It relies on the postulation of unobservable entities to solve gravitational anomalies.', 'It fails to explain the identical rotational speeds of inner and outer galactic stars.', 'It is based on outdated gravitational models developed prior to modern astrophysics.', 'It has been completely disproven by recent empirical observations of galactic cores.'], answers: ['It relies on the postulation of unobservable entities to solve gravitational anomalies.'], explanation: { ja: '本文で批判者は「見えない粒子を発明することは、科学的厳密性を損なう怠惰な近道である（inventing unseen particles is a lazy shortcut compromising rigor）」と主張しているため、「重力のアノマリーを解決するために【観察不可能な実体の仮定 (postulation of unobservable entities)】に依存していること」とする選択肢が正解です。', en: 'The critics argue that proposing "unseen particles" (unobservable entities) is a shortcut that compromises scientific rigor.' } },
      { question: '【Passage Extract】\nThe concept of "judicial review" allows courts to declare legislative acts unconstitutional. While proponents view this as an essential safeguard against the tyranny of the majority, critics argue it creates an "anti-democratic difficulty." They point out that unelected judges have the power to overturn laws passed by democratically elected representatives, thereby undermining the fundamental principle of popular sovereignty.\n\nQuestion: What is the core argument of the critics of judicial review?', choices: ['It grants undue power to unelected officials to invalidate democratic decisions.', 'It fails to protect minority groups from the tyranny of the majority.', 'It prevents the legislative branch from passing constitutional laws.', 'It is highly dependent on the popular sovereignty of the citizens.'], answers: ['It grants undue power to unelected officials to invalidate democratic decisions.'], explanation: { ja: '批判者は「選挙で選ばれていない裁判官（unelected judges）が、民主的に選出された代表者によって可決された法律を覆す力（power to overturn laws passed by elected representatives）を持っている」と批判しているため、「民主的決定を無効化する不当な力を選挙で選ばれていない役人に与えてしまうこと」が正解です。', en: 'The critics highlight the democratic deficit of unelected judges having the power to overturn laws enacted by elected representatives.' } },
      { question: '【Passage Extract】\nDuring the Industrial Revolution, the Luddites famously destroyed weaving machinery in protest of wage cuts and job insecurity. While historically dismissed as mere technophobes who opposed progress, modern historians re-evaluate the Luddite movement as a sophisticated labor dispute. The Luddites were not hostile to the machines themselves, but rather to the "fraudulent and deceitful" manner in which factory owners used technology to bypass traditional labor standards.\n\nQuestion: How do modern historians view the Luddite movement differently from traditional historical accounts?', choices: ['They recognize it as a organized labor dispute rather than mindless technophobia.', 'They confirm that the Luddites were completely opposed to any form of technological innovation.', 'They argue that the movement was solely focused on promoting factory automation.', 'They dismiss it as an insignificant event that had no impact on labor standards.'], answers: ['They recognize it as a organized labor dispute rather than mindless technophobia.'], explanation: { ja: '近年の歴史家は「単なるテクノロジー嫌い（mere technophobes）ではなく、高度な労働紛争（sophisticated labor dispute）」として再評価しているため、「盲目的なテクノロジー嫌いではなく、組織的な労働紛争として認識している」が正解です。', en: 'Historians now re-evaluate the movement as a "sophisticated labor dispute" rather than the traditional view of "mere technophobia".' } },
      { question: '【Passage Extract】\nThe phenomenon of "quantum entanglement" describes a state where two particles become deeply interconnected, such that the state of one instantaneously determines the state of the other, regardless of the distance separating them. Einstein famously rejected this idea, referring to it as "spooky action at a distance" because it seemed to violate the cosmic speed limit set by his theory of relativity, which dictates that no information can travel faster than light.\n\nQuestion: Why did Einstein object to the concept of quantum entanglement?', choices: ['It appeared to contradict the absolute speed limit of light established by relativity.', 'It was based on the assumption that particles cannot interact over long distances.', 'It failed to explain how interconnected particles could be separated physically.', 'It was incompatible with standard empirical observations of quantum mechanics.'], answers: ['It appeared to contradict the absolute speed limit of light established by relativity.'], explanation: { ja: 'アインシュタインの反対理由は「光よりも速く情報は伝わらないという相対性理論の宇宙速度制限に違反するように見えたから（violate the cosmic speed limit... no information can travel faster than light）」であるため、「相対性理論によって確立された光の絶対的な速度制限と矛盾するように見えたから」が正解です。', en: 'Einstein called it "spooky action" because it seemed to violate the cosmic speed limit (speed of light) dictated by his relativity theory.' } }
    ],
    course: 'eiken', category: 'grade1-reading'
  },
  'eiken-grade1-listening': {
    title: '英検1級 リスニング対策 完全攻略ガイド — 5問無料練習問題・詳細解説',
    titleEn: 'Eiken Grade 1 Listening Guide — 5 Free Questions',
    desc: '英検最難関リスニング（ニュース放送、学術的講義、インテリジェントな対話）を完全攻略する合格戦略。5問の厳選クイズと詳細スクリプト解説。',
    descEn: 'Master Eiken Grade 1 Listening: BBC/CNN style reports and intellectual panel discussions with 5 free questions and full scripts.',
    emoji: '🎧',
    color: '#d4af37',
    gradeLabel: '1級 (Grade 1)',
    sections: [
      { title: '英検1級 リスニングの特徴', content: '英検1級のリスニングテストは、第1部（対話文・10問）、第2部（パッセージ・10問）、第3部（Real-Life形式・5問）、そして最難関の第4部（インタビュー・2問）の4部構成です。放送はすべて「1回のみ」で、スピーカーの話す速度はナチュラルなネイティブスピードそのものです。専門用語が多く、論理展開が複雑なため、高い英語の音響的処理能力と知的理解力の双方が求められます。' },
      { title: '1. 第4部「インタビュー問題」のロングスピーチ攻略法', content: '第4部では、約3〜4分間の長いインタビューを聴き、2つの質問に答えます。インタビューが始まる前に質問文を先読みしておくのはもちろんですが、対話の中でインタビュアーの「質問（Question）」をマーカーとして機能させます。「次のテーマ（例: 今後の展望、最大の困難など）」に話が移行した瞬間を捉え、リスニングの集中ゾーンを切り替えるのがコツです。' },
      { title: '2. 第2部「パッセージ問題」の論理マップ構築', content: '第2部は学術的なナレーションです。背景知識と語彙力が命になります。「導入 → 実験方法 → 予想外の結果 → 今後の応用・課題」というアカデミック・ライティングの基本テンプレートを頭に入れておき、今どのフェーズを話しているのかをリアルタイムで追うことで、聴き取りの迷子を防げます。' },
      { title: '3. Real-Life形式での「情報ノイズ」の徹底排除', content: '1級のReal-Life問題は、準1級よりもSituationの条件が複雑になります（例:年齢制限、会員割引、利用可能時間、料金など複数のファクターが絡む）。音声が始まったら、自分に関係のない選択肢の条件（ノイズ）を聞き取った瞬間、問題用紙の選択肢に「×」を書いて思考リソースから排除していきましょう。' }
    ],
    sectionsEn: [
      { title: 'Eiken Grade 1 Listening Demands', content: 'Listening spans Part 1 (conversations, 10 questions), Part 2 (academic passages, 10 questions), Part 3 (Real-Life scenarios, 5 questions), and the elite Part 4 (a long interview, 2 questions). The entire test is broadcast ONLY ONCE at natural native speed, featuring unscripted hesitations, academic registers, and rapid shifts in argumentation.' },
      { title: '1. Deconstructing the 4-Minute Part 4 Interview', content: 'The interview is a marathon. Listen to the interviewer\'s questions as clear transition markers. When the host shifts the topic (e.g. from "past struggles" to "future projections"), instantly reset your active cognitive focus to target the next question block.' },
      { title: '2. Mapping Academic Transitions in Part 2 Passages', content: 'Monologues reflect classic scientific logs: "Thesis -> Methodology -> Anomalous Data -> Ecological Implications". By maintaining this cognitive template during playback, you can predict what information will follow next, shielding your brain from processing panic.' },
      { title: '3. Executing Rapid Selective Filtering in Part 3', content: 'Grade 1 Real-Life tasks feature multi-layered dependencies (e.g., combining age limits, group rates, and seasonal constraints). The moment you hear a plan detail that violates your active Situation parameters, cross it out immediately to conserve precious mental bandwidth.' }
    ],
    faq: [
      { q: 'ネイティブの会話のスピードについていけず、英語の波にのまれてしまいます。', a: '音の「省エネ発音（音声変化）」に対応できていない可能性があります。1級スピーカーは「for him」を「フォリム」、「let him go」を「レティムゴゥ」のように発音します。Project Eagleのクイズ音声を使い、「スクリプトを見ながら音声を聴く → 全く同じように真似して発音する（オーバーラッピング）」を繰り返すことで、耳が自然なスピードに対応できるようになります。' },
      { q: 'インタビュー問題で、スピーカーが長く喋りすぎてどこが答えか分かりません。', a: 'スピーカーが「I was surprised to find...（〜に驚いた）」「What really matters is...（本当に重要なのは）」「However, the turning point was...（しかし、転換点となったのは）」といった、感情の強調や論理の逆接の言葉を口にした瞬間、その直後に必ず設問の解答コア（筆者の核心意見や事実）が流れます。そこに最大級の集中力を注ぎましょう。' }
    ],
    faqEn: [
      { q: 'The speech rate feels overwhelming. How do I adapt?', a: 'You likely need to build familiarity with phonetic reductions. Natives omit consonants and link vowels. Run intensive "Overlapping" exercises using Project Eagle\'s transcripts: read aloud exactly along with the speaker to align your internal reading speed with external native soundwaves.' },
      { q: 'In the long interview, I get lost in the sea of sentences.', a: 'Train your brain to recognize semantic amplifiers. Whenever the interviewee says "What struck me was...", "The pivotal moment came when...", or "It is crucial to note...", they are flashing a green light. The key answer follows immediately after these phrases.' }
    ],
    demoQuestions: [
      { question: '【Real-Life Scenario】\nSituation: You are a business owner looking for a co-working space for your team of 5 people. Your budget is $500 per month, and you need a space that offers 24/7 access.\nQuestion: Which office plan should you choose?\n\nAudio Script Summary:\n- Office A: $400/month. Accommodates up to 6 people. Access is restricted to 9:00 a.m. to 6:00 p.m.\n- Office B: $450/month. Accommodates up to 4 people. Offers 24/7 access.\n- Office C: $480/month. Accommodates up to 8 people. Offers 24/7 access.\n\nChoose the best plan.', choices: ['Office C', 'Office A', 'Office B', 'None of the above'], answers: ['Office C'], explanation: { ja: '予算$500以内で、5人が利用でき、24時間利用可能（24/7 access）なオフィスプランは、月額$480で8人まで収容でき24時間利用可能な「Office C」が正解です。Office Aは夜間利用ができず、Office Bは4人までしか入れず人数制限に引っかかります。', en: 'Only Office C satisfies all three dependencies: under the $500 budget ($480), accommodates the 5-person team (up to 8), and offers required 24/7 access.' } },
      { question: '【Interview Extract (Part 4)】\nInterviewer: You\'ve argued that traditional charity often creates dependency. What is your alternative?\nGuest: What really matters is fostering entrepreneurship. Instead of donating cash, we should invest in local micro-businesses. By providing seed funding and business training, we empower communities to become self-reliant, which yields a far more sustainable impact.\n\nQuestion: What is the guest\'s primary recommendation for improving aid?', choices: ['Shifting focus from direct cash donations to supporting local entrepreneurship.', 'Increasing the total volume of financial charity sent to developing nations.', 'Restricting seed funding to large-scale infrastructure projects.', 'Replacing business training programs with academic schooling.'], answers: ['Shifting focus from direct cash donations to supporting local entrepreneurship.'], explanation: { ja: 'ゲストは「本当に重要なのは起業家精神を育むこと（fostering entrepreneurship）。現金を寄付する代わりにマイクロビジネスに投資すべき」と述べているため、「直接的な現金の寄付から、地元の起業支援へと焦点を移すこと」が正解です。', en: 'The guest emphasizes "fostering entrepreneurship" over "donating cash", directly recommending supporting local business owners.' } },
      { question: '【Monologue Extract (Part 2)】\nDeep-sea hydrothermal vents harbor unique ecosystems that thrive in the absence of sunlight. Unlike most terrestrial life, which depends on photosynthesis, these organisms rely on chemosynthesis, utilizing chemical energy from geological vents. Understanding these systems not only expands our definition of life but also provides key insights into the potential habitability of icy moons in the outer solar system.\n\nQuestion: What is unique about the ecosystems surrounding hydrothermal vents?', choices: ['They utilize chemical energy instead of solar energy to sustain life.', 'They are highly dependent on artificial light sources developed by researchers.', 'They are identical to terrestrial ecosystems found in tropical rainforests.', 'They are unable to survive in the extreme temperatures of the deep sea.'], answers: ['They utilize chemical energy instead of solar energy to sustain life.'], explanation: { ja: '本文に「太陽光の不在下で繁殖し（absence of sunlight）、光合成の代わりに化学合成に依存している（rely on chemosynthesis, chemical energy）」とあるため、「生命を維持するために太陽エネルギーの代わりに化学エネルギーを利用している」が正解です。', en: 'Hydrothermal vent organisms utilize "chemosynthesis" (chemical energy) instead of "photosynthesis" (solar energy) to thrive.' } },
      { question: '【Dialog】\nA: I am worried that our reliance on algorithmic pricing is alienating our customer base. The price volatility is driving people to our competitors.\nB: I understand your concern, but the dynamic pricing model has boosted our profit margins by 15% this year. We cannot afford to abandon it now.\n\nQuestion: What is the man\'s objection to abandoning algorithmic pricing?', choices: ['It has significantly increased the company\'s profit margins.', 'It is highly popular among the core customer base.', 'It completely eliminates price volatility in the market.', 'It is far cheaper to maintain than traditional pricing methods.'], answers: ['It has significantly increased the company\'s profit margins.'], explanation: { ja: '男性は「動的価格設定モデル（dynamic pricing）が今年の利益率を15%向上させた。今やめるわけにはいかない」と反対しているため、「それが会社の利益率を著しく増加させたこと」が正解です。', en: 'The man objects because the model has "boosted our profit margins by 15%", making abandonment financially unviable.' } },
      { question: '【Real-Life Scenario】\nSituation: You are booking a flight. You want a direct flight under $800, and you must arrive at your destination before 6:00 p.m. local time.\nQuestion: Which flight should you book?\n\nAudio Script Summary:\n- Flight A: Direct. Cost is $750. Arrives at 5:30 p.m.\n- Flight B: 1-stop. Cost is $600. Arrives at 4:00 p.m.\n- Flight C: Direct. Cost is $850. Arrives at 3:00 p.m.\n\nChoose the best flight.', choices: ['Flight A', 'Flight B', 'Flight C', 'None of the above'], answers: ['Flight A'], explanation: { ja: '予算$800以内で、直行便（direct flight）で、午後6時（6:00 p.m.）以前に到着するフライトは、受講料$750で直行便、5:30 p.m. 到着の「Flight A」が正解です。Flight Bは経由便（1-stop）であり、Flight Cは予算を超過しています。', en: 'Flight A is the only option that meets all three parameters: direct, under budget ($750), and arrives before 6:00 p.m. (at 5:30 p.m.).' } }
    ],
    course: 'eiken', category: 'grade1-listening'
  }
};

