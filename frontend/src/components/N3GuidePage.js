import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import { openUrl } from '../utils/openUrl';

const PAGES = {
  'jlpt-n3-grammar': {
    title: 'JLPT N3 文法完全マスター — 似ている表現の使い分け',
    titleEn: 'JLPT N3 Grammar Master — Distinguishing Similar Patterns',
    desc: 'N3でつまずきやすい「〜まま / 〜っぱなし」「〜おかげで / 〜せいで」などの類似表現を比較しながら徹底解説。',
    descEn: 'Master JLPT N3 grammar by comparing confusing patterns like "mama vs ppanashi" and "okagede vs seide".',
    emoji: '📝',
    color: '#3498db',
    sectionsEn: [
      { title: '~mama / ~ppanashi', content: 'Both express that a "state continues," but the nuances differ.\n• ~mama: The state simply remains unchanged (e.g., I fell asleep with my glasses on).\n• ~ppanashi: Has a negative nuance of neglecting something you should have done (e.g., Don\'t leave the water running!).' },
      { title: '~okagede / ~seide', content: 'Both express cause or reason, but are used based on the result.\n• ~okagede: When the result is good (Thanks to ~) (e.g., Thanks to the teacher, I passed).\n• ~seide: When the result is bad, placing blame (e.g., I was late because the train was delayed).' },
      { title: '~tabini / ~tsuideni', content: 'Both express the timing of an action.\n• ~tabini: "Every time" you do something (e.g., Every time I hear this song, I remember my family).\n• ~tsuideni: Taking the opportunity of a main action to do a sub-action (e.g., While taking a walk, I also bought some bread).' },
      { title: '~sae / ~koso', content: 'Both express emphasis.\n• ~sae: Gives an extreme example to imply "of course others too" (e.g., He can\'t even write hiragana).\n• ~koso: Strongly asserts "this, and not others" (e.g., I will do my best tomorrow for sure).' },
    ],
    faq: [
      { q: 'N3文法はどれくらい覚える必要がありますか？', a: '約130〜150の文型があります。意味だけでなく「どういう接続か（名詞＋か、動詞の辞書形か）」も一緒に覚えるのがコツです。' },
    ],
    faqEn: [
      { q: 'How many N3 grammar patterns do I need to memorize?', a: 'There are about 130 to 150 patterns. The key is to memorize not just the meaning, but also the "connection" (e.g., noun + ~, or dictionary form + ~).' },
    ],
    demoQuestions: [
      { question: '電気を ＿＿＿＿＿ 寝てしまった。', choices: ['つけたまま', 'つけっぱなしで', 'つけて', 'つけたままに'], answers: ['つけっぱなしで'], explanation: { ja: '「電気を消すのを忘れて放置した」というマイナスの意味なので「っぱなし」が自然です。', en: 'Use "-ppanashi" because leaving the lights on has a negative nuance of neglect.' } },
      { question: '電車が遅れた＿＿＿＿＿、テストに遅刻した。', choices: ['おかげで', 'ために', 'せいで', 'から'], answers: ['せいで'], explanation: { ja: '悪い結果（遅刻した）の原因なので「〜せいで」を使います。', en: 'Use "-seide" for causes that lead to negative results.' } },
      { question: '東京へ行く＿＿＿＿＿、ディズニーランドにも寄ろう。', choices: ['たびに', 'ついでに', 'からには', 'うちに'], answers: ['ついでに'], explanation: { ja: 'メインの行動（東京へ行く）の機会を利用して、サブの行動（寄る）をするので「ついでに」。', en: '"Tsuideni" means taking the opportunity of one action to do another.' } },
      { question: '先生の お宅へ 伺う＿＿＿＿＿、手土産を 買いました。', choices: ['にあたって', 'にとって', 'として', 'ばかりに'], answers: ['にあたって'], explanation: { ja: '「〜にあたって」は「〜をする特別な場面の前に（準備として）」という意思的動作の直前を表します。', en: '"~ni atatte" expresses "on the occasion of..." or "in preparation for a special event".' } },
      { question: 'あんなに 練習した＿＿＿＿＿、試合に 負けてしまって 悔しい。', choices: ['だけに', 'くせに', 'わりには', 'からには'], answers: ['わりには'], explanation: { ja: '「〜わりに（は）」は、予想される結果と実際の状況が一致しない（不釣り合いである）ことを表します。', en: '"~wari ni (wa)" expresses that the result is unexpected or out of proportion compared to the standard.' } },
      { question: '明日は大事な試験があるから、今夜は遅くまでゲームをする＿＿＿＿＿。', choices: ['わけにはいかない', 'わけがない', 'はずがない', 'にすぎない'], answers: ['わけにはいかない'], explanation: { ja: '「〜わけにはいかない」は、社会的・道徳的理由、または自身の心理的な事情から「〜することはできない / すべきではない」という判断を表します。', en: '"~wake ni wa ikanai" means "cannot afford to do" or "must not do" due to social, moral, or situational circumstances.' } },
      { question: '彼のあまりに面白い冗談を聞いて、誰もが笑わ＿＿＿＿＿。', choices: ['ずにはいられなかった', 'わけにはいかなかった', 'ざるをえなかった', 'ないではおかなかった'], answers: ['ずにはいられなかった'], explanation: { ja: '「〜ずにはいられない」は、ある感情や行動を抑えることができず、「どうしても〜してしまう」という抑えきれない心理を表します。（笑わずにはいられなかった＝どうしても笑ってしまった）', en: '"~zu ni wa irarenai" means "cannot help but..." or "cannot resist doing...". It expresses an uncontrollable urge or feeling.' } },
      { question: 'あんなに真面目で優しい山田さんが、嘘をつく＿＿＿＿＿。', choices: ['わけがない', 'わけにはいかない', 'ことにしている', 'ものか'], answers: ['わけがない'], explanation: { ja: '「〜わけがない」（または「〜はずがない」）は、「〜する可能性は絶対にない / あり得ない」という強い否定の確信を表します。', en: '"~wake ga nai" (or "hazu ga nai") expresses a strong logical conviction that something is absolutely impossible ("no way that...").' } },
    ],
    course: 'jlpt_n3', category: 'grammar',
  },
  'jlpt-n3-reading': {
    title: 'JLPT N3 読解対策 — 長文読解のコツと時間配分',
    titleEn: 'JLPT N3 Reading Strategy — Tips & Time Management',
    desc: 'N3の読解（大問4〜7）のスコアを上げるための「パラグラフリーディング」や「指示語の把握」、理想的な時間配分を解説。',
    descEn: 'Boost your N3 reading score with strategies like paragraph reading, identifying references, and ideal time management.',
    emoji: '📚',
    color: '#1abc9c',
    sectionsEn: [
      { title: 'N3 Reading Structure & Time Management', content: 'The N3 "Reading/Grammar" section is 70 minutes total. Ideally, leave 20 mins for grammar and 50 mins for reading.\n• Short passages (4 Qs): 10 mins\n• Medium passages (6 Qs): 20 mins\n• Long passages (4 Qs): 15 mins\n• Information retrieval (2 Qs): 5 mins' },
      { title: 'Reading Rule 1: Read the Question First', content: 'Before reading the passage, always check "what is being asked". Searching for keywords while reading will dramatically increase your speed.' },
      { title: 'Reading Rule 2: Mark Conjunctions', content: 'Circle conjunctions to grasp the flow of the text.\n• Contrast (However, But): The author\'s true message comes after this.\n• Paraphrase (In other words): Summarizes a complex expression before it.\n• Reason (Because): Often provides the basis for the answer.' },
      { title: 'Information Retrieval Tips', content: 'For the final information retrieval task (flyers/notices), you don\'t need to read everything. Scan only for parts that match the "conditions" of the question (date, number of people, student status, etc.).' },
    ],
    faq: [
      { q: '読むのが遅くて時間が足りません', a: '一文一文を日本語から母語に翻訳して読んでいませんか？日本語のまま理解する練習（多読）と、スキャニング（拾い読み）の練習が必要です。' },
    ],
    faqEn: [
      { q: 'I read too slowly and run out of time.', a: 'Are you translating every sentence into your native language? You need to practice understanding in Japanese (extensive reading) and scanning for information.' },
    ],
    demoQuestions: [
      {
        question: '【本文】鈴木さん、昨日のミーティングで決まったように、来週の月曜日までにレポートの修正をお願いします。できれば今週の金曜日の夕方までに一度見せていただけると助かります。修正が必要な箇所があれば、その時に直接お話しします。よろしくお願いします。木村\n\n【問題】木村さんは鈴木さんに何を頼んでいますか。',
        choices: [
          '金曜日の夕方までにレポートを完成させて提出すること。',
          '金曜日の夕方までにレポートの修正について直接話し合うこと。',
          '月曜日までにレポートを修正し、金曜日の夕方に一度見せること。',
          '金曜日の夕方までに修正箇所をメールで木村さんに伝えること。'
        ],
        answers: ['月曜日までにレポートを修正し、金曜日の夕方に一度見せること。'],
        explanation: {
          ja: '「来週の月曜日までにレポートの修正をお願いします」「今週の金曜日の夕方までに一度見せていただけると助かります」とあるため、月曜日までの修正と、金曜日の夕方までに一度見せることが正解です。',
          en: 'The writer requests "来週の月曜日までにレポートの修正をお願いします" (please revise by next Monday) and "今週の金曜日の夕方までに一度見せていただけると助かります" (it would help if you show it to me by Friday evening).'
        }
      },
      {
        question: '【本文】日本では、近年ペットを飼う人が非常に増えています。特に、犬や猫は家族の一員として大切に育てられています。しかし、それによって、近所とのトラブルや、ペットの世話ができなくなって捨てる人が増えるといった社会問題も発生しています。私たちはペットを飼う前に、最後まで責任を持てるかどうかを真剣に考える必要があります。\n\n【問題】本文の「それ」は何を指していますか。',
        choices: [
          'ペットを最後まで責任を持って飼うこと',
          'ペットを飼う人が非常に増えていること',
          '近所の人たちとトラブルになること',
          '犬や猫を家族のように大切に育てること'
        ],
        answers: ['ペットを飼う人が非常に増えていること'],
        explanation: {
          ja: '「ペットを飼う人が非常に増えています。...しかし、それによって、〜社会問題も発生しています」とあるため、「それ」は「ペットを飼う人が非常に増えていること」を指します。',
          en: '"Sore" (that) refers to the fact mentioned in the previous sentence: "ペットを飼う人が非常に増えている" (the number of people keeping pets is increasing significantly).'
        }
      },
      {
        question: '【本文】若い頃は、お金を貯めることよりも、さまざまな経験にお金を使うべきだという意見をよく聞く。旅行に行ったり、新しい趣味を始めたりすることは、確かに人間としての視野を広げてくれる。しかし、だからといって計画なしにお金を使い果たすのは危険だ。若いうちから小さなお金でも管理する習慣を身につけること、これこそが将来本当に自分のやりたいことを実現するための土台になるのである。\n\n【問題】筆者が最も伝えたいことはどれですか。',
        choices: [
          '若いときは貯金をせず、経験だけにお金を使うべきだ。',
          '若いうちから計画的にお金を管理する習慣を身につけるべきだ。',
          '将来の夢を実現するために、できるだけ早くお金を貯め始めるべきだ。',
          '旅行や趣味にお金を使うのをやめて、貯金をするべきだ。'
        ],
        answers: ['若いうちから計画的にお金を管理する習慣を身につけるべきだ。'],
        explanation: {
          ja: '筆者は「しかし」の後に「計画なしにお金を使い果たすのは危険だ」と述べ、「若いうちから小さなお金でも管理する習慣を身につけること、これこそが...土台になる」と結論づけています。',
          en: 'The author states "計画なしにお金を使い果たすのは危険だ" (it is dangerous to spend money without a plan) and concludes "若いうちから...管理する習慣を身につけること、これこそが...土台になる" (learning to manage money from a young age serves as the foundation for the future).'
        }
      },
      {
        question: '【本文】日本語スピーチクラスの案内：\n授業時間：毎週土曜日 午前10時〜12時\n期間：7月1日から9月30日まで（全12回）\n受講料：15,000円\n※ただし、6月15日までに申し込んだ場合は、早期割引として受講料が12,000円になります。\nまた、学生の方は学生証を提示すれば、いつでも10,000円で受講できます（割引の併用はできません）。\n\n【問題】学生のジョンさんが、6月10日にこのクラスに申し込む場合、受講料はいくらになりますか。',
        choices: [
          '15,000円',
          '12,000円',
          '10,000円',
          '9,000円'
        ],
        answers: ['10,000円'],
        explanation: {
          ja: 'ジョンさんは「学生」なので、学生証を提示すれば「いつでも10,000円」で受講できます。早期割引（12,000円）よりも学生割引の方が安く、また「割引の併用はできません」とあるため、料金は10,000円になります。',
          en: 'As a student, John gets the student rate of 10,000 yen ("いつでも10,000円"). Since discounts cannot be combined ("割引の併用はできません"), he pays the lower rate of 10,000 yen rather than the early-bird rate of 12,000 yen.'
        }
      },
      {
        question: '【本文】外国語を勉強するとき、文法や単語を覚えるだけでなく、その国の文化や習慣を知ることも非常に重要です。例えば、日本では人に物を渡すときに両手を使うのが丁寧だとされていますが、他の国ではそうではない場合もあります。このような文化の違いを知らないと、相手を怒らせるつもりはなくても、失礼な態度をとってしまうことになります。言葉を学ぶということは、単に音や文字を覚えることではなく、その背景にある「人々の考え方」を学ぶことなのです。\n\n【問題】筆者が考える「外国語を勉強する」ということの意味として、最も適切なものはどれですか。',
        choices: [
          'その国の文法や単語を完璧に暗記して話せるようになること。',
          '相手を怒らせないように、丁寧な言葉遣いだけを練習すること。',
          '言葉の背景にある文化や人々の考え方も一緒に学ぶこと。',
          '他の国の習慣と日本の習慣を比較して、正しい方を選ぶこと。'
        ],
        answers: ['言葉の背景にある文化や人々の考え方も一緒に学ぶこと。'],
        explanation: {
          ja: '筆者は最後の1文で「言葉を学ぶということは、単に音や文字を覚えることではなく、その背景にある『人々の考え方』を学ぶことなのです」と明確に述べています。',
          en: 'The author states at the end: "言葉を学ぶということは、単に音や文字を覚えることではなく、その背景にある『人々の考え方』を学ぶことなのです" (Learning a language is not just memorizing sounds or characters, but learning the way of thinking of the people behind it).'
        }
      },
      {
        question: '【本文】イーグルパソコンスクールの案内：\n■プラン一覧\n・昼間プラン（平日 10:00〜17:00）：月額 8,000円\n・夜間・週末プラン（平日 17:00〜21:00、土日終日）：月額 10,000円\n・全日プラン（いつでも利用可能）：月額 13,000円\n■割引サービス\n・学生割引：すべてのプランから月額 2,000円引き（学生証の提示が必要）\n・早期申込割引：最初の3ヶ月のみ月額 1,000円引き（5月末までの申込限定）\n※割引は同時に利用できます。\n\n【問題】大学生のキムさんが、5月20日に「夜間・週末プラン」を申し込む場合、最初の3ヶ月間の月額料金はいくらになりますか。',
        choices: [
          '10,000円',
          '8,000円',
          '7,000円',
          '6,000円'
        ],
        answers: ['7,000円'],
        explanation: {
          ja: '夜間・週末プランの基本料金は10,000円です。キムさんは「大学生（学生）」なので学生割引（-2,000円）が適用されます。さらに、5月20日に申し込んでいるため、5月末までの早期申込割引（-1,000円）も適用されます。「割引は同時に利用できます」とあるため、最初の3ヶ月間の月額料金は 10,000 - 2,000 - 1,000 = 7,000円となります。',
          en: 'The base rate for the "Night/Weekend Plan" is 10,000 yen. As a university student, Kim gets the student discount (-2,000 yen). In addition, since she applies on May 20th (before the end of May), she qualifies for the early bird discount (-1,000 yen). Since discounts can be combined, the price for the first 3 months is 10,000 - 2,000 - 1,000 = 7,000 yen.'
        }
      },
      {
        question: '【本文】緑市民スポーツセンターの利用案内：\n・開館時間：午前9時〜午後9時（毎週月曜日は休館）\n・予約方法：利用したい日の「3日前」までに、インターネットで予約してください。\n・利用料金：\n  - 市内にお住まいの方：1回 500円\n  - 市外にお住まいの方：1回 800円\n  - 高校生以下の方は、どちらも半額（250円または400円）になります。\n\n【問題】市外にお住まいの高校生（17歳）のタワポンさんが、日曜日の午後にこのスポーツセンターを初めて利用したいです。予約と料金について正しいものはどれですか。',
        choices: [
          '予約は不要で、当日窓口で500円を支払う。',
          '木曜日の午後までにインターネットで予約し、当日400円を支払う。',
          '金曜日の午後までにインターネットで予約し、当日800円を支払う。',
          '月曜日は休館日なので予約できず、当日250円を支払う。'
        ],
        answers: ['木曜日の午後までにインターネットで予約し、当日400円を支払う。'],
        explanation: {
          ja: '日曜日（利用日）の「3日前」までに予約する必要があるため、木曜日の午後までに予約を完了させる必要があります（金曜日だと2日前になります）。タワポンさんは「市外にお住まいの高校生」なので、市外料金800円の半額である400円が適用されます。',
          en: 'Reservations must be made at least "3 days before" the date of use. For a Sunday visit, the reservation must be completed by Thursday afternoon (Friday would be only 2 days prior). As a high school student living outside the city, Tawapon pays half of the city-out rate (800 yen / 2 = 400 yen).'
        }
      },
      {
        question: '【本文】さくら国際交流クラブのイベント案内：\n「日本の家庭料理を作ろう！」\n・日時：6月15日（土）午後1時〜4時\n・場所：さくら市民館 3階 料理教室\n・参加費：一般 1,500円、クラブ会員 1,000円（材料費を含みます）\n・対象：15歳以上の方（中学生は参加できません）\n・定員：20名（先着順。定員になり次第、締め切ります）\n・申込方法：6月10日までに、ホームページの専用フォームからお申し込みください。\n\n【問題】このイベントについて正しいものはどれですか。',
        choices: [
          '中学生の留学生も、1,500円を支払えば参加できる。',
          '6月12日であっても、定員に空きがあれば申し込むことができる。',
          'クラブ会員であれば、当日1,000円で誰でも（何歳でも）参加できる。',
          '16歳の一般の人が、6月8日に定員以内で申し込む場合、参加費は1,500円である。'
        ],
        answers: ['16歳の一般の人が、6月8日に定員以内で申し込む場合、参加費は1,500円である。'],
        explanation: {
          ja: '16歳（15歳以上）の一般の人が6月8日（締切の6月10日前、かつ定員以内）に申し込む場合、参加費は一般料金の1,500円で正しいです。他の選択肢は、中学生不可、6月10日の締切超過、年齢制限（15歳以上）などの条件に反するため誤りです。',
          en: 'A 16-year-old non-member applying on June 8th (before the June 10th deadline, within capacity) is eligible and pays the standard 1,500 yen fee. Other options violate conditions such as the junior high student restriction, the June 10th application deadline, or the age 15+ requirement.'
        }
      }
    ],
    course: 'jlpt_n3', category: 'reading',
  },
  'jlpt-n3-listening': {
    title: 'JLPT N3 聴解対策 — 「概要理解」と「即時応答」',
    titleEn: 'JLPT N3 Listening Strategy — Summary & Quick Response',
    desc: 'N3リスニングで難易度が上がる「大問3（概要理解）」と「大問5（即時応答）」の攻略法を徹底解説。無料練習問題あり。',
    descEn: 'Conquer the hardest parts of N3 listening: "Summary Understanding" (Task 3) and "Quick Response" (Task 5).',
    emoji: '🎧',
    color: '#e74c3c',
    sectionsEn: [
      { title: 'Conquering Task 3 "Summary Understanding"', content: 'In Summary Understanding, you listen to a whole speech and choose "What is the speaker trying to say?" or "What is the theme?". You must grasp the big picture, not just fine details.\n• Tip: Focus on the first and last sentences. The conclusion is often stated at the end like "~ga ichiban taisetsu da" (is the most important) or "~bekida" (should do).' },
      { title: 'Conquering Task 5 "Quick Response"', content: 'In Quick Response, you hear a short phrase and choose the correct reply from 1 to 3. There are many trick questions.\n• Tip: You must memorize N3-specific Keigo and idioms (e.g., "I don\'t know if it will suit your taste" -> "I will gladly receive it").' },
      { title: 'The Power of Shadowing', content: 'To get used to N3 speed, "Shadowing" (reading aloud slightly behind the audio) is most effective. You will naturally acquire intonation and word connections.' },
    ],
    faq: [
      { q: '即時応答で全く違う選択肢を選んでしまいます', a: '即時応答は「文法・語彙の知識」を耳でテストしている問題です。よく出る受け答えのパターンを丸暗記するのが一番近道です。' },
    ],
    faqEn: [
      { q: 'I always choose completely wrong options in Quick Response.', a: 'Quick Response is testing your "Grammar/Vocab Knowledge" by ear. Memorizing common question-and-response patterns is the fastest shortcut.' },
    ],
    demoQuestions: [
      {
        question: '【音声の会話】\n男の人と女の人が会社で話しています。二人はこれからまず何をしなければなりませんか。\n\n男：「あ、木村さん、来週のセミナーの準備だけど、資料はもう印刷した？」\n女：「はい、人数分の50部は印刷してあります。」\n男：「ありがとう。あ、でも、さっき申し込みが2人増えたんだ。だから、あと2部追加で印刷しておいて。」\n女：「わかりました。あ、それから、プロジェクターの準備はどうしますか。」\n男：「それは会議室Aから借りてくる必要があるね。でも、それは私が午後やっておくから、木村さんは資料の追加印刷を先にお願いできる？」\n女：「はい、わかりました。すぐにやります。」\n\n【問題】女の人はこれからまず何をしなければなりませんか。',
        choices: [
          'セミナー資料の追加印刷をする。',
          '人数分の50部の資料を印刷する',
          '会議室Aからプロジェクターを借りてくる。',
          'セミナーの申し込み人数を数える。'
        ],
        answers: ['セミナー資料の追加印刷をする。'],
        explanation: {
          ja: '男の人が「資料の追加印刷を先にお願いできる？」と言い、女の人が「はい、わかりました。すぐにやります」と答えているため、「資料の追加印刷をする」が「まずすること」になります。プロジェクターは男の人が午後に行います。',
          en: 'The man requests: "資料の追加印刷を先にお願いできる？" (Can you do the additional printing first?) and the woman replies "はい、わかりました。すぐにやります" (Yes, I will do it right away).'
        }
      },
      {
        question: '【音声の説明】\n会社で、男の人が新しいパソコンについて話しています。男の人が新しいパソコンで一番便利だ言っていることは何ですか。\n\n男：「新しく買ったパソコン、すごく使いやすくて気に入っているんだ。前のより薄くて軽くなったから、外に持ち運ぶのが本当に楽になったよ。起動スピードも早くなったし、画面も大きくて綺麗だから目が疲れない。でも、一番いいのは、バッテリーが前の3倍長持ちすることだね。一日中外で仕事をしても、充電器を持ち歩かなくていいから本当に助かっているよ。」\n\n【問題】男の人が新しいパソコンで一番便利だと言っていることは何ですか。',
        choices: [
          'パソコンが薄くて軽くなったこと。',
          '画面が大きくて綺麗になったこと。',
          '起動スピードが早くなったこと。',
          'バッテリーが長持ちすること。'
        ],
        answers: ['バッテリーが長持ちすること。'],
        explanation: {
          ja: '男の人は軽さや画面の綺麗さ、起動スピードも褒めていますが、「一番いいのは、バッテリーが前の3倍長持ちすることだね」と述べており、これが最も便利だと言っている点です。',
          en: 'While praising thickness, screen size, and boot speed, the speaker explicitly states: "一番いいのは、バッテリーが前の3倍長持ちすることだね" (The best part is that the battery lasts three times longer than before).'
        }
      },
      {
        question: '【音声の問い】\n「すみません、この書類、今日中にコピーしておいていただけないでしょうか。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'はい、喜んでコピーさせていただきます。',
          'いいえ、今日中にはできませんでした。',
          'ええ、かしこまりました。すぐにやります。',
          'すみませんが、もうコピーしてありますよ。'
        ],
        answers: ['ええ、かしこまりました。すぐにやります。'],
        explanation: {
          ja: '「〜していただけないでしょうか」という丁寧な依頼に対し、「ええ、かしこまりました。すぐにやります」と承諾するのが最も自然な応答です。',
          en: 'In response to the polite request "~te itadakenai deshou ka" (Could you please do...), accepting it with "ええ、かしこまりました。すぐにやります" (Yes, certainly. I will do it right away) is the most natural reply.'
        }
      },
      {
        question: '【音声の問い】\n「あ、山田さん、会議の準備、手伝ってくれて助かったよ。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'どういたしまして。お役に立ててよかったです。',
          'すみません、今すぐ手伝いますね。',
          'はい、会議の準備は終わりました。',
          'いいえ、全然助かりませんでした。'
        ],
        answers: ['どういたしまして。お役に立ててよかったです。'],
        explanation: {
          ja: '感謝（助かったよ）の言葉に対し、「どういたしまして。お役に立ててよかったです」と謙虚に返すのが正解です。',
          en: 'In response to appreciation ("手伝ってくれて助かったよ" - Thanks for helping, it was a big help), replying "どういたしまして。お役に立ててよかったです" (You are welcome. I am glad I could be of help) is appropriate.'
        }
      },
      {
        question: '【音声の問い】\n「あの、この部屋、ちょっと寒くないですか。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'ええ、昨日からとても暑いですね。',
          'あ、本当ですね。エアコンの温度を上げましょうか。',
          'いいえ、誰も寒そうにしていませんよ。',
          'はい、エアコンの電源を切りましょう。'
        ],
        answers: ['あ、本当ですね。エアコンの温度を上げましょうか。'],
        explanation: {
          ja: '「寒くないですか」という間接的な不満・提案に対し、「本当ですね。エアコンの温度を上げましょうか」と同意して対策を申し出るのが最も自然なコミュニケーションです。',
          en: 'The question "寒くないですか" (Isn\'t it cold?) indirectly requests adjusting the climate. Replying "あ、本当ですね。エアコンの温度を上げましょうか" (Ah, you are right. Shall I turn up the AC temperature?) is the most helpful and natural response.'
        }
      }
    ],
    course: 'jlpt_n3', category: 'listening',
  },
  'jlpt-n3-kanji': {
    title: 'JLPT N3 漢字完全攻略ガイド — 必須の370字一覧・練習問題',
    titleEn: 'JLPT N3 Kanji Complete Guide — List of 370 Essential Kanji & Quiz',
    desc: 'JLPT N3合格に必須の漢字370文字をカテゴリー別に徹底解説。音読み・訓読み、意味、無料の練習クイズ。',
    descEn: 'Master all 370 essential Kanji for the JLPT N3 exam. Learn their On/Kun readings, meanings, with free interactive practice quizzes.',
    emoji: '⛩️',
    color: '#e67e22',
    sections: [
      { title: 'JLPT N3の漢字とは？', content: 'JLPT N3レベルでは、N4までの約300字に加えて、新しく約370文字の漢字を覚える必要があります（合計で約650文字）。これらは、新聞、小説、日常の行政文書、仕事のメールなどでよく使われる一歩進んだ漢字です。漢字の組み合わせによる「音読み」の変化や、意味の近い漢字の使い分けに注意しましょう。' },
      { title: '1. 社会・経済・仕事に関する漢字', content: '社会のニュースやビジネス、行政の手続きで頻出する漢字です。\n• 指（ゆび/し）、定（さだ/てい）、役（やく/えき）、政（まつり/せい）、治（おさ/ち）、信（しん）、制度（せいど）、決定（けってい）、市役所（しやくしょ）\n例：政治（せいじ）、政府（せいふ）、決定（けってい）、市役所（しやくしょ）' },
      { title: '2. 感情・性格・状態に関する漢字', content: '人の心の動きや性格、物の状態をより細かく表現する漢字です。\n• 悲（かな/ひ）、怒（おこ/ど）、怖（こわ/ふ）、恥（は/ち）、美（うつく/び）、若（わか/じゃく）、新（あたら/しん）、特（とく）\n例：悲しい（かなしい）、怒る（おこる）、恥ずかしい（はずかしい）、若者（わかもの）、美人（びじん）' },
      { title: '3. 自然・科学・抽象概念に関する漢字', content: '自然現象、科学技術、抽象的な概念を記述するための漢字です。\n• 温（あたた/おん）、波（なみ/は）、泉（いずみ/せん）、球（たま/きゅう）、調（しら/ちょう）、査（さ）\n例：技術（ぎじゅつ）、温度（おんど）、調査（ちょうさ）、地球（ちきゅう）' },
    ],
    sectionsEn: [
      { title: 'What is JLPT N3 Kanji?', content: 'For the JLPT N3 level, you need to learn around 370 new Kanji in addition to the 300 characters from N4 and N5, bringing the total to about 650 characters. These Kanji appear frequently in newspapers, novels, daily administrative documents, and business emails. Pay attention to phonetic changes in compound words (音読み) and distinguishing similar-looking or related characters.' },
      { title: '1. Kanji for Society, Economy, and Business', content: 'Characters frequently found in news, business, and administrative procedures.\n• 指 (finger/point), 定 (determine), 役 (role/duty), 政 (politics), 治 (govern/cure), 信 (trust/believe).\nExamples: 制度 (seido - system/institution), 決定 (kettei - decision), 市役所 (shiyakusho - city hall).' },
      { title: '2. Kanji for Feelings, Personality, and States', content: 'Characters used to describe human emotions, personality traits, and physical states in detail.\n• 悲 (sad), 怒 (angry), 怖 (scared), 恥 (shame/embarrassed), 美 (beautiful), 若 (young).\nExamples: 悲しい (kanashii - sad), 怒る (okoru - to get angry), 恥ずかしい (hazukashii - embarrassed/shy), 若者 (wakamono - young people), 美人 (bijin - beautiful person).' },
      { title: '3. Kanji for Nature, Science, and Abstract Concepts', content: 'Characters describing natural phenomena, technology, and analytical concepts.\n• 温 (warm), 波 (wave), 泉 (spring), 球 (sphere/ball), 調 (investigate/tone), 査 (inspect).\nExamples: 技術 (gijutsu - technology/skill), 温度 (ondo - temperature), 調査 (chousa - investigation/survey).' },
    ],
    faq: [
      { q: 'N3の漢字数は多いですが、どう覚えればいいですか？', a: '単語（熟語）と紐付けて覚えるのが最も効率的です。「政」という漢字単体ではなく、「政治（せいじ）」「政府（せいふ）」などの単語として覚えることで、音読みと実際の使われ方が同時に身につきます。' },
      { q: '音読みと訓読みのどちらを重視すべきですか？', a: 'N3からは熟語の出題比率が上がるため、音読みをしっかりと覚えることがスコアアップにつながります。一方で、動詞や形容詞（訓読み）の送り仮名も非常によく狙われます（例：表す vs 現れる）。' },
    ],
    faqEn: [
      { q: 'How should I memorize such a large number of N3 Kanji?', a: 'The most efficient way is to learn Kanji through vocabulary (compounds). Instead of memorizing "政" in isolation, learn it as part of words like "政治" (seiji - politics) or "政府" (seifu - government). This helps you learn the On\'yomi and usage context simultaneously.' },
      { q: 'Should I prioritize On\'yomi or Kun\'yomi readings?', a: 'For N3, compound words (熟語) are heavily tested, so mastering On\'yomi is crucial. However, the Kun\'yomi of verbs and adjectives (including their okurigana endings) are also frequently tested (e.g., 表す vs 現れる).' },
    ],
    demoQuestions: [
      {
        question: 'この地域の ＿＿＿＿＿ は一年中暖かい。',
        choices: ['気候', '気功', '気固', '季候'],
        answers: ['気候'],
        explanation: {
          ja: '「気候」は「きこう」と読みます（意味：Climate）。',
          en: '"気候" is read as "kikou" (meaning: climate).'
        }
      },
      {
        question: '来週から、新しい ＿＿＿＿＿ が始まります。',
        choices: ['制度', '制動', '西度', '整度'],
        answers: ['制度'],
        explanation: {
          ja: '「制度」は「せいど」と読みます（意味：System / Institution）。',
          en: '"制度" is read as "seido" (meaning: system/institution).'
        }
      },
      {
        question: '彼の話は ＿＿＿＿＿ ができます。',
        choices: ['信用', '心用', '新用', '進用'],
        answers: ['信用'],
        explanation: {
          ja: '「信用」は「しんよう」と読み、信じて受け入れることを意味します。',
          en: '"信用" is read as "shinyou" (meaning: trust/confidence).'
        }
      },
      {
        question: '今回の 旅行の ＿＿＿＿＿ は とても 楽しかったです。',
        choices: ['日程', '日情', '日付', '日系'],
        answers: ['日程'],
        explanation: {
          ja: '「日程」は「にってい」と読み、スケジュールの計画（意味：Itinerary / Schedule）を表します。',
          en: '"日程" is read as "nittei" (meaning: itinerary/schedule).'
        }
      },
      {
        question: '彼は ＿＿＿＿＿ から 英語が 上手です。',
        choices: ['幼少', '幼生', '幼小', '幼相'],
        answers: ['幼少'],
        explanation: {
          ja: '「幼少」は「ようしょう」と読み、幼い頃（意味：Childhood / Infancy）を意味します。',
          en: '"幼少" is read as "youshou" (meaning: childhood/infancy).'
        }
      }
    ],
    course: 'jlpt_n3', category: 'kanji',
  },
  'jlpt-n3-vocab': {
    title: 'JLPT N3 必須単語・語彙マスターガイド — 複合動詞・重要表現とクイズ',
    titleEn: 'JLPT N3 Vocabulary Guide — Compound Verbs & Essential Phrases & Quiz',
    desc: 'JLPT N3合格に必要な約1,800語の最重要語彙を解説。特につまずきやすい複合動詞（〜出す、〜かける等）やオノマトペ、無料練習問題。',
    descEn: 'Master the 1,800 essential vocabulary words for JLPT N3. Focus on tricky compound verbs (e.g. -dasu, -kakeru), onomatopoeia, with free interactive practice quizzes.',
    emoji: '💬',
    color: '#2ecc71',
    sections: [
      { title: 'JLPT N3語彙の全体像', content: 'JLPT N3の合格に必要な語彙数は約1,800語です。N4の約1,500語からさらに増え、ニュース、オフィス、日常的な議論などの場面で使われる、抽象度の高い表現が多く登場します。特に「複合動詞（二つの動詞が合体したもの）」や、状態を音で表す「オノマトペ」、そしてビジネスや書き言葉で使われる「漢語」が試験の合否を分ける重要ポイントです。' },
      { title: '1. 最重要！表現を豊かにする「複合動詞」', content: '動詞のます形の後ろに別の動詞を繋げて、新しいニュアンスを作る動詞です。\n• 〜出す（だす / 開始・出現）：急に〜し始める、外へ出す（例：雨が降り出す、アイディアを思い出す）\n• 〜かける（途中）：〜する途中の状態（例：読みかけの本、食べかける）\n• 〜切る（きる / 完了・限界）：完全に〜する、限界まで〜する（例：使い切る、走り切る）\n• 〜直す（なおす / 再実行）：もう一度やり直す（例：書き直す、見直す）' },
      { title: '2. ニュアンスを伝える「オノマトペ（擬音語・擬態語）」', content: '日常会話や文章表現を豊かにするために不可欠なオノマトペです。\n• すっきり：余計なものがなくなり、気持ちが良い様子（例：部屋が片付いてすっきりした）\n• がっかり：期待が外れて落胆する様子（例：テストの点数が悪くてがっかりした）\n• ばったり：偶然出会う様子、または倒れる様子（例：駅で友達にばったり会った）\n• ぎっしり：隙間なく詰まっている様子（例：予定がぎっしり詰まっている）' },
      { title: '3. 対義語・類義語の使い分け', content: '似ている言葉や対になる言葉をセットで覚えるのがN3語彙の鉄則です。\n• 増加（ぞうか） vs 減少（げんしょう）\n• 賛成（さんせい） vs 反対（はんたい）\n• 共通（きょうつう） vs 特別（とくべつ）' },
    ],
    sectionsEn: [
      { title: 'Overview of N3 Vocabulary', content: 'Passing JLPT N3 requires knowledge of about 1,800 words. Building on the 1,500 words of N4, N3 introduces more abstract and formal terms used in news, workplaces, and daily discussions. The key elements for passing this section are "compound verbs" (combining two verbs), "onomatopoeia" (words mimicking sounds or states), and formal "Sino-Japanese words" (漢語) used in business and writing.' },
      { title: '1. Crucial "Compound Verbs" (複合動詞)', content: 'Created by attaching a second verb to the polite "masu-stem" of a base verb to add a specific aspect or meaning.\n• 〜出す (-dasu / sudden start, out): To start suddenly, or to bring out. (e.g., 雨が降り出す - it starts raining suddenly, 思い出す - to recall/remember)\n• 〜かける (-kakeru / incomplete action): In the middle of doing. (e.g., 読みかけの本 - a half-read book, 食べかける - to start eating but stop halfway)\n• 〜切る (-kiru / completion, limit): To do completely, or to reach the absolute limit. (e.g., 使い切る - to use up completely, 走り切る - to run all the way to the end)\n• 〜直す (-naosu / re-do): To do over again. (e.g., 書き直す - to rewrite, 見直す - to review/reconsider)' },
      { title: '2. Expressive "Onomatopoeia"', content: 'Words mimicking physical sounds or mental states, extremely common in both spoken and written Japanese.\n• すっきり (sukkiri): Feeling refreshed or tidy. (e.g., 部屋が片付いてすっきりした - The room is tidy and feels refreshed.)\n• がっかり (gakkari): Feeling disappointed. (e.g., テストの点数が悪くてがっかりした - I was disappointed by the bad test score.)\n• ばったり (battari): Running into someone by chance. (e.g., 駅で友達にばったり会った - I bumped into a friend at the station.)\n• ぎっしり (gisshiri): Packed tightly. (e.g., 予定がぎっしり詰まっている - My schedule is packed full.)' },
      { title: '3. Antonyms and Synonyms', content: 'Learning words in pairs or groups is the golden rule for N3 vocabulary.\n• 増加 (zouka - increase) vs 減少 (genshou - decrease)\n• 賛成 (sansei - agreement) vs 反対 (hantai - opposition)\n• 共通 (kyoutsuu - common/shared) vs 特別 (tokubetsu - special)' },
    ],
    faq: [
      { q: 'N3のオノマトペはどう覚えれば良いですか？', a: '単語帳の文字だけを覚えるのではなく、イラストを見たり、実際の例文（場面）と一緒にイメージとして覚えるのが効果的です。例えば「がっかり」なら、肩を落としている人の絵を思い浮かべながら声に出してみましょう。' },
      { q: '複合動詞が多すぎて混乱します', a: '複合動詞は、後ろにくっつく「〜出す」「〜かける」「〜切る」などの動詞自体が持つ「コアとなるイメージ」を理解すると、初めて見る単語でも推測できるようになります。' },
    ],
    faqEn: [
      { q: 'How should I study N3 onomatopoeia?', a: 'Rather than just memorizing word definitions, try to associate them with mental images or illustrations. For example, for "gakkari" (disappointed), visualize someone dropping their shoulders in sadness while saying the word aloud.' },
      { q: 'There are too many compound verbs and they are confusing', a: 'The trick is to understand the "core image" of the trailing verbs like "-dasu" (starting/going out), "-kakeru" (partway), or "-kiru" (to the limit/end). This allows you to guess the meaning of new compound verbs easily!' },
    ],
    demoQuestions: [
      {
        question: '図書館（としょかん）から借りた本を、まだ読み ＿＿＿＿＿ いる。',
        choices: ['かけて', '出して', '切って', '直して'],
        answers: ['かけて'],
        explanation: {
          ja: '「読みかけ」は「読む途中でまだ終わっていない」状態を表します。したがって「かけて」が正解です。',
          en: '"-kakeru" denotes an action started but not yet finished (half-done). Thus, "読みかけている" means "still in the middle of reading".'
        }
      },
      {
        question: '久しぶりに駅で昔の友達に ＿＿＿＿＿ 会った。',
        choices: ['ばったり', 'ぎっしり', 'すっきり', 'がっかり'],
        answers: ['ばったり'],
        explanation: {
          ja: '偶然出会う様子を表すオノマトペは「ばったり」です。',
          en: '"ばったり" (battari) is the onomatopoeia for running into someone by chance.'
        }
      },
      {
        question: 'レポートの書き方が悪かったので、もう一度 ＿＿＿＿＿ ください。',
        choices: ['書き直して', '書き出して', '書き切って', '書きかけて'],
        answers: ['書き直して'],
        explanation: {
          ja: '「〜直す」は「もう一度やり直す」という意味なので、「書き直して」が正解です。',
          en: '"-naosu" means "to do over again", so "書き直して" means "please rewrite it".'
        }
      },
      {
        question: '試験の 結果が 心配で ＿＿＿＿＿。',
        choices: ['たまらない', 'しかたない', 'きれない', 'ちがいない'],
        answers: ['たまらない'],
        explanation: {
          ja: '「〜てたまらない」は、感情や身体的感覚が非常に強く我慢できない（＝とても〜だ）状態を表します。',
          en: '"~te tamaranai" indicates that a feeling or sensation is extremely strong and unbearable (e.g. extremely worried).'
        }
      },
      {
        question: '彼女は いつも ＿＿＿＿＿ 仕事を する。',
        choices: ['てきぱき', 'だらだら', 'のろのろ', 'うろうろ'],
        answers: ['てきぱき'],
        explanation: {
          ja: '「てきぱき」は、動作が敏捷で効率よく物事を処理する様子を表すオノマトペです。',
          en: '"てきぱき" (tekipaki) is the onomatopoeia for doing things briskly, efficiently, and quickly.'
        }
      }
    ],
    course: 'jlpt_n3', category: 'vocabulary',
  },
};

// JSON-LD structured data for SEO
function StructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.title,
    "description": page.desc,
    "author": { "@type": "Organization", "name": "Project Eagle" },
    "publisher": { "@type": "Organization", "name": "Project Eagle", "logo": { "@type": "ImageObject", "url": "https://soya-eagle-online.com/logo512.png" }},
    "url": `https://soya-eagle-online.com/guide/${path}`,
    "datePublished": new Date().toISOString().split('T')[0],
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://soya-eagle-online.com/guide/${path}` }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function CourseStructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": page.title,
    "description": page.desc,
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function FAQStructuredData({ faq }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function N3GuidePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const slug = location.pathname.replace('/guide/', '');
  const isEn = slug.endsWith('-en');
  const pageKey = isEn ? slug.replace('-en', '') : slug;
  const page = PAGES[pageKey];

  useEffect(() => {
    if (page) {
      document.title = isEn ? page.titleEn : page.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', isEn ? page.descEn : page.desc);
    }
  }, [page, isEn]);

  if (!page) return <div style={{ padding: '60px', textAlign: 'center' }}>Page not found</div>;

  const sectionStyle = { marginBottom: '45px' };
  const h2Style = { fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px', color: page.color, borderBottom: `3px solid ${page.color}`, paddingBottom: '8px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      <StructuredData page={page} path={slug} />
      <CourseStructuredData page={page} path={slug} />
      <FAQStructuredData faq={isEn && page.faqEn ? page.faqEn : page.faq} />

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer', boxShadow: `0 4px 14px ${page.color}50` }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        {/* Breadcrumb & Lang Switcher Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          fontSize: '0.9rem',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate('/')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>
              {isEn ? 'JLPT Guide' : 'JLPT総合ガイド'}
            </span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
              {isEn ? (page.titleEn.split('—')[0] || page.titleEn).trim() : (page.title.split('—')[0] || page.title).trim()}
            </span>
          </div>

          {/* Lang Switcher Button */}
          <button
            onClick={() => {
              const newPath = isEn ? location.pathname.slice(0, -3) : `${location.pathname}-en`;
              navigate(newPath);
            }}
            style={{
              background: 'var(--card-bg)',
              border: `1px solid var(--card-border)`,
              color: 'var(--text-primary)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'all 0.2s'
            }}
            className="btn-scale"
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{page.emoji}</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.3, background: `linear-gradient(135deg, var(--text-primary), ${page.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? page.titleEn : page.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            {isEn ? page.descEn : page.desc}
          </p>
        </motion.div>

        {/* AdSense Slot 1 — Hero Below */}
        <div style={{ minHeight: '90px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '10px 0 30px', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="horizontal"
               data-full-width-responsive="true"></ins>
        </div>

        {/* Sections */}
        {(isEn && page.sectionsEn ? page.sectionsEn : page.sections).map((sec, i) => (
          <motion.section key={i} style={sectionStyle} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <h2 style={h2Style}>{sec.title}</h2>
            <div style={textStyle}>{sec.content}</div>
          </motion.section>
        ))}

        {/* Interactive Demo Quiz */}
        {page.demoQuestions && (
          <InteractiveDemoQuiz questions={page.demoQuestions} uiLang={isEn ? 'en' : 'ja'} color={page.color} />
        )}

        {/* CTA mid-page */}
        <div style={{ background: `linear-gradient(135deg, ${page.color}15, ${page.color}08)`, border: `1px solid ${page.color}30`, borderRadius: '20px', padding: '30px', textAlign: 'center', margin: '40px 0' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px' }}>
            {isEn ? '🦅 Ready for more practice?' : '🦅 本格的な練習を始めよう！'}
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem' }}>
            {isEn ? 'Project Eagle offers 10,000+ free, gamified questions with AI feedback.' : 'Project Eagleなら、1万問以上の問題をゲーム感覚で楽しく学べます。AI解説付き。'}
          </p>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '15px 40px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: `0 8px 24px ${page.color}40` }}>
            {isEn ? 'Start Free Practice →' : '無料で練習を始める →'}
          </button>
        </div>

        {/* Amazon Affiliate — Recommended Study Material */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '24px', margin: '30px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ fontSize: '1.3rem' }}>📚</span>
            <span style={{ fontWeight: '800', fontSize: '1.05rem' }}>{isEn ? 'Recommended Study Material' : 'おすすめ教材'}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: 'var(--bg-color)', padding: '2px 8px', borderRadius: '8px', marginLeft: 'auto' }}>PR</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '14px' }}>
            {isEn 
              ? 'Complement your online practice with the official JLPT N3 exam book. Real test format questions to prepare you for exam day! ★★★★★'
              : 'オンライン学習と公式問題集を併用して合格率UP！本番と同じ形式で力試しできます。★★★★★'}
          </p>
          <a 
            href="https://www.amazon.com/Japanese-Lauguage-Proficiency-Examination-Questions/dp/4893588192?&linkCode=ll2&tag=soya0d-20&linkId=db51c4a1eb1d8cfed1cfb442b109e25b&language=en_US&ref_=as_li_ss_tl"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#FF9900', color: '#111', padding: '12px 28px', borderRadius: '12px', fontWeight: '800', fontSize: '0.95rem', textDecoration: 'none', transition: 'transform 0.2s' }}
            onMouseOver={e => e.target.style.transform = 'scale(1.03)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          >
            {isEn ? "View 'JLPT N3 Official Book' on Amazon 📖" : "Amazonで『JLPT N3公式問題集』を見る 📖"}
          </a>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '10px', lineHeight: 1.4 }}>
            Project Eagle is a participant in the Amazon Associates Program.
          </p>
        </div>

        {/* Google AdSense */}
        <div style={{ minHeight: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>

        {/* FAQ */}
        <section style={{ marginTop: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '24px' }}>{isEn ? '❓ FAQ' : '❓ よくある質問'}</h2>
          {(isEn && page.faqEn ? page.faqEn : page.faq).map((item, i) => (
            <div key={i} style={{ marginBottom: '20px', background: 'var(--card-bg)', padding: '18px 22px', borderRadius: '14px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '6px' }}>Q: {item.q}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem' }}>A: {item.a}</p>
            </div>
          ))}
        </section>

        {/* Audible Affiliate — Secondary monetization */}
        <section style={{ padding: '40px 0', marginTop: '20px' }}>
          <div
            onClick={() => openUrl('https://amzn.to/4tqtQhV')}
            style={{
              display: 'flex', alignItems: 'center', gap: '20px', padding: '28px 30px',
              borderRadius: '24px', cursor: 'pointer', flexWrap: 'wrap', justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(255,153,0,0.1) 0%, rgba(255,200,50,0.05) 100%)',
              border: '1px solid rgba(255,153,0,0.25)', transition: 'all 0.3s',
            }}
          >
            <span style={{ fontSize: '3rem', flexShrink: 0 }}>🎧</span>
            <div style={{ flex: 1, minWidth: '200px', textAlign: 'left' }}>
              <p style={{ margin: 0, fontWeight: '900', fontSize: '1.15rem', color: 'var(--text-primary)' }}>
                {isEn ? 'Level Up Your Listening Skills' : '通勤中もリスニング力UP'}
              </p>
              <p style={{ margin: '6px 0 0', fontSize: '0.95rem', color: '#FF9900', fontWeight: '700' }}>
                {isEn ? 'Try Audible free for 30 days!' : 'Audible 30日間無料体験 — 語学学習に最適！'}
              </p>
            </div>
            <span style={{ background: '#FF9900', color: '#fff', fontWeight: '900', padding: '14px 28px', borderRadius: '16px', fontSize: '1rem', flexShrink: 0 }}>
              {isEn ? 'Free Trial →' : '無料体験 →'}
            </span>
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '10px', textAlign: 'center' }}>PR</p>
        </section>

      </div>
    </div>
  );
}
