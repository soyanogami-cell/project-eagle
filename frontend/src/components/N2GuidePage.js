import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import { openUrl } from '../utils/openUrl';

const PAGES = {
  'jlpt-n2-grammar': {
    title: 'JLPT N2 文法完全マスター — 類似表現の使い分けと無料クイズ',
    titleEn: 'JLPT N2 Grammar Master — Distinguishing Similar Patterns & Quiz',
    desc: 'N2文法でつまずきやすい「〜つつ / 〜ながら」「〜からには / 〜以上は」などの類似表現を比較しながら徹底解説。無料練習問題あり。',
    descEn: 'Master JLPT N2 grammar by comparing confusing patterns like "tsutsu vs nagara" and "karaniwa vs izhouha" with free practice quizzes.',
    emoji: '📝',
    color: '#3498db',
    sections: [
      { title: '〜つつ vs 〜ながら', content: 'どちらも「同時に二つの動作を行う」ことを表しますが、ニュアンスやフォーマルさが異なります。\n• 〜つつ：書き言葉で、少し硬い表現。「体に悪いと知りつつ、たばこがやめられない」のように、矛盾や葛藤を表す際によく使われます。\n• 〜ながら：話し言葉で、日常会話に多用されます。「音楽を聴きながら勉強する」のように、単なる同時進行を表すのが基本です。' },
      { title: '〜からには vs 〜以上は', content: 'どちらも「〜という事実があるのだから、当然〜するべきだ／するつもりだ」という意味ですが、使われる文脈に違いがあります。\n• 〜からには：強い決意や覚悟、義務感、周囲からの強い期待が含まれることが多いです（例：試験を受けるからには、合格したい）。\n• 〜以上は：客観的な事実や前提に基づいた「当然の権利・義務」を淡々と述べるニュアンスがあります（例：契約書にサインした以上は、規則を守るべきだ）。' },
      { title: '〜なしには vs 〜ぬきにしては', content: 'どちらも「〜がなければ、〜できない」という強い条件を表します。\n• 〜なしには：その存在が絶対に不可欠であることを強調します（例：彼の協力なしには、成功はあり得なかった）。\n• 〜ぬきにしては：特定の要素を「脇に置いておく／除外する」という意味合いが強く、通常は否定の文脈に接続します（例：冗談はぬきにして、真面目に話し合おう）。' },
    ],
    sectionsEn: [
      { title: '~tsutsu vs ~nagara', content: 'Both express "doing two actions at the same time," but their tone and formality differ.\n• ~tsutsu: Formal, written language. Often used to express a strong contrast or awareness (e.g., "While knowing it\'s bad for my health, I keep smoking").\n• ~nagara: Conversational, daily speech. Simple simultaneous actions (e.g., "Listening to music while walking").' },
      { title: '~karaniwa vs ~ijouha', content: 'Both express "since/because this is the case, it is natural that...", but their contexts vary.\n• ~karaniwa: Expresses a strong determination, duty, or expectation (e.g., "Since I decided to take the exam, I must pass").\n• ~ijouha: More objective, expressing a matter of course based on a fact (e.g., "Since the contract is signed, you must follow the rules").' },
      { title: '~nashiniha vs ~nukinishiteha', content: 'Both mean "without...", but they have subtle grammatical implications.\n• ~nashiniha: Emphasizes that something is absolutely indispensable (e.g., "We cannot succeed without his cooperation").\n• ~nukinishiteha: Leaving aside/excluding that element (e.g., "Leaving jokes aside, let\'s discuss seriously").' },
    ],
    faq: [
      { q: 'N2文法はいくつ覚える必要がありますか？', a: '約150〜170の文型があります。日常会話よりも新聞やニュースなどの書き言葉で使われるものが多いため、例文をたくさん読むことが大切です。' },
    ],
    faqEn: [
      { q: 'How many N2 grammar patterns do I need to memorize?', a: 'There are around 150 to 170 patterns. Since they are more formal and literary, learning them through reading real articles and example sentences is essential.' },
    ],
    demoQuestions: [
      { question: '体に悪いと知り ＿＿＿＿＿ 、またたばこを吸ってしまった。', choices: ['つつ', 'ながら', 'ついでに', 'ついで'], answers: ['つつ'], explanation: { ja: '「体に悪いと知りながらも行動する」という葛藤・矛盾を表すため、書き言葉の「つつ」が最も適しています。', en: '"知りつつ" (shiritsutsu) expresses doing something while being aware of the negative aspect (knowing, yet doing).' } },
      { question: '約束した ＿＿＿＿＿ 、最後まで守らなければならない。', choices: ['からには', 'わけには', 'ものなら', 'からして'], answers: ['からには'], explanation: { ja: '強い義務や決意を表すため、「〜からには」を使います。', en: 'Use "~karaniwa" because it expresses strong determination or duty.' } },
      { question: '彼の協力 ＿＿＿＿＿ 、この計画は成功しなかっただろう。', choices: ['なしには', 'ぬきにして', 'ばかりに', 'からして'], answers: ['なしには'], explanation: { ja: '「キーとなる絶対条件」を意味するため、「なしには」が正解です。', en: '"〜なしには" indicates that the condition is absolutely indispensable for the result.' } },
      { question: '一度 決心した ＿＿＿＿＿ 、どんな 困難があっても やり抜く。', choices: ['以上は', 'かわりに', '反面', 'どころか'], answers: ['以上は'], explanation: { ja: '「〜以上は」は「〜という事実があるからには、当然〜するべきだ」という強い決意を表します。', en: '"~ijou wa" indicates that since a certain fact exists (since you decided), you have an obligation or determination to carry it out.' } },
      { question: '昨日から 風邪気味で、頭が 痛くて ＿＿＿＿＿。', choices: ['しょうがない', 'わけがない', 'はずがない', 'っこない'], answers: ['しょうがない'], explanation: { ja: '「〜てしょうがない（仕様がない）」は、感情や身体的感覚をコントロールできず、非常に困っている状態を表します。', en: '"~te shouganai" is used to express that an emotion or physical sensation is uncontrollable (extremely headache/pain).' } },
      { question: '地球の温暖化は年々進み、世界の氷河が消え ＿＿＿＿＿。', choices: ['つつある', 'つつも', 'ようがない', 'どころではない'], answers: ['つつある'], explanation: { ja: '「〜つつある」は「（現在まさに）徐々にその方向へ変化が進行している」という継続的な変化のプロセスを表します。', en: '"~tsutsu aru" indicates that a gradual process of change is currently underway ("in the process of doing / gradually becoming").' } },
      { question: '頭では危険だと理解し ＿＿＿＿＿ 、ついその道を進んでしまった。', choices: ['つつも', 'つつある', 'がてら', 'にしろ'], answers: ['つつも'], explanation: { ja: '「〜つつも」は「〜しているけれども（実際はその反対の行動をする）」という矛盾や後悔、葛藤を含む譲歩表現です。（頭では危険だと知りながらも...）', en: '"~tsutsu mo" means "although / even though" and is used to express a state of contradiction, conflict, or regret between one\'s thoughts/awareness and actions.' } },
      { question: '来週は期末試験とレポートの締め切りが重なっており、旅行に行く ＿＿＿＿＿。', choices: ['どころではない', 'わけにはいかない', 'にすぎない', 'ほかはない'], answers: ['どころではない'], explanation: { ja: '「〜どころではない」は、現在の厳しい状況や多忙さから「〜する時間的・精神的な余裕は全くない」という強い否定を表します。', en: '"~dokoro dewa nai" means "far from it" or "not in a position to do...". It strongly asserts that one has absolutely no mental or physical leeway to engage in such activity.' } },
    ],
    course: 'jlpt_n2', category: 'grammar',
  },
  'jlpt-n2-reading': {
    title: 'JLPT N2 読解対策 — 論理の展開を見抜く速読のコツ',
    titleEn: 'JLPT N2 Reading Strategy — Fast Reading & Logic Analysis',
    desc: 'N2長文読解（大問10〜14）の得点力を上げるための「論理の展開の把握」や「時間配分」「筆者の主張の読み取り」を徹底解説。',
    descEn: 'Boost your JLPT N2 reading score with structural text analysis, author claim retrieval, and expert time management tips.',
    emoji: '📚',
    color: '#1abc9c',
    sections: [
      { title: 'N2読解の全体像と時間配分', content: '「言語知識（文字・語彙・文法）・読解」は105分です。文法・語彙に約30分、読解には約75分を配分するのが理想です。\n• 短文・中文（9問）：35分\n• 長文・総合理解（5問）：25分\n• 情報検索（2問）：15分' },
      { title: '筆者の主張（結論）のありか', content: '論説文では、筆者の主張は文章の「最初」または「最後」に書かれます。特に、最後の段落にある「〜ではないだろうか（〜だと思う）」「〜と考えるべきだ」といった表現に注目してください。そこが正解の根拠になります。' },
      { title: '接続詞にマークを引く習慣', content: '「しかし」「だが」といった逆接の接続詞の後ろに、筆者の本音が来ます。また、「つまり」は要約、「たとえば」は具体例なので、読み飛ばすか軽く読むことで読解スピードを上げられます。' },
    ],
    sectionsEn: [
      { title: 'N2 Reading Structure & Time Management', content: 'The reading and language knowledge section is 105 minutes. Ideally, allocate 30 minutes for vocab/grammar and 75 minutes for reading.\n• Short & Medium Passages (9 Qs): 35 mins\n• Long & Integrated Passages (5 Qs): 25 mins\n• Information Retrieval (2 Qs): 15 mins' },
      { title: 'Finding the Author\'s Claims', content: 'In analytical essays, the core argument is usually at the beginning or the end. Pay strict attention to concluding expressions like "~dewa nai darou ka" (isn\'t it?) or "~to kangaeru beki da" (should think that...).' },
      { title: 'Marking Conjunctions', content: 'The author\'s true message comes right after contrasting conjunctions like "shikashi" (however) or "daga" (but). "Tsumari" summarizes points, while "tatoeba" introduces details you can skim.' },
    ],
    faq: [
      { q: '長文が難しくて時間が足りません', a: '一文一文をすべて翻訳しようとせず、段落（パラグラフ）ごとのテーマをメモしながら読む「パラグラフリーディング」を練習してください。大まかな流れを追うことが先決です。' },
    ],
    faqEn: [
      { q: 'The long essays are too difficult and I run out of time.', a: 'Don\'t try to translate every single sentence. Instead, practice "paragraph reading" by noting the main theme of each paragraph to follow the logical flow.' },
    ],
    demoQuestions: [
      {
        question: '【本文】最近、在宅勤務（テレワーク）を導入する企業が増えている。通勤時間がなくなり、自分のペースで仕事ができるため、業務効率が上がったという意見が多い。しかし、一方で、仕事と私生活の境界が曖昧になり、かえって労働時間が長くなってしまうという問題も指摘されている。したがって、テレワークを進めるにあたっては、従業員自身が自己管理を徹底するとともに、企業側も時間管理のルールを整備することが不可欠である。\n\n【問題】筆者はテレワークの導入についてどのように考えていますか。',
        choices: [
          '通勤時間がなくなるので、すべての企業がすぐに導入するべきだ。',
          '労働時間が長くなる問題があるため、導入を中止するべきだ。',
          '自己管理と時間管理ルールの整備を同時に行うことが重要である。',
          '業務効率が上がった企業だけが導入を継続すべきである。'
        ],
        answers: ['自己管理と時間管理ルールの整備を同時に行うことが重要である。'],
        explanation: {
          ja: '筆者は「テレワークを進めるにあたっては、従業員自身が自己管理を徹底するとともに、企業側も時間管理のルールを整備することが不可欠である」と述べており、自己管理とルール整備の両立が重要だと主張しています。',
          en: 'The author states "従業員自身が自己管理を徹底するとともに、企業側も時間管理のルールを整備することが不可欠である" (It is indispensable for employees to practice thorough self-management and for companies to establish time management rules).'
        }
      },
      {
        question: '【本文】科学技術の急速な進歩によって、私たちの生活はかつてないほど便利になった。しかし、それは同時に、人間が本来持っていた「五感を使って状況を判断する能力」を衰えさせる原因にもなっている。例えば、カーナビゲーションに頼りすぎることで、道順を覚える脳の機能が退化することが研究で明らかになっている。このような傾向が続けば、私たちは機械なしでは生活できない脆弱な存在になってしまう恐れがある。\n\n【問題】本文の「それ」は何を指していますか。',
        choices: [
          '科学技術が急速に進歩すること',
          '私たちの生活がかつてないほど便利になったこと',
          '五感を使って状況を判断する能力が衰えること',
          '機械なしでは生活できない脆弱な存在になること'
        ],
        answers: ['私たちの生活がかつてないほど便利になったこと'],
        explanation: {
          ja: '「私たちの生活はかつてないほど便利になった。しかし、それは同時に、〜衰えさせる原因にもなっている」とあります。「それ」は直前の文全体、すなわち「生活が便利になったこと」を指します。',
          en: 'The pronoun "それ" (it/that) refers back to the state mentioned in the previous sentence: "私たちの生活はかつてないほど便利になった" (Our lives have become more convenient than ever before).'
        }
      },
      {
        question: '【本文】一般的に、読書は知識を増やし、思考力を高めるために有益だとされている。確かに、本から得られる情報は膨大であり、自己成長に欠かせない。だが、ただ受動的に文字を追いかけるだけの読書では、本当の思考力は身につかない。重要なのは、書かれている内容に対して「なぜだろう」と疑問を持ち、自分なりの答えを導き出すことである。それこそが、能動的な読書であり、思考力を鍛える唯一の道なのだ。\n\n【問題】筆者が考える「思考力を身につけるための読書」として、最も適切なものはどれですか。',
        choices: [
          '知識を増やすために、できるだけ多くの本を早く読むこと。',
          '本に書かれている情報をすべて正しいと信じて受け入れること。',
          '受動的に文字を追いかけ、本の内容を完全に暗記すること。',
          '疑問を持ちながら読み、自分なりの考えを導き出すこと。'
        ],
        answers: ['疑問を持ちながら読み、自分なりの考えを導き出すこと。'],
        explanation: {
          ja: '「だが」という逆接の後ろで、受動的な読書を否定しています。接着詞「だが」を契機に、「重要なのは、書かれている内容に対して『なぜだろう』と疑問を持ち、自分なりの答えを導き出すことである」と筆者の主張が明確に示されています。',
          en: 'Right after the contrasting conjunction "だが" (but), the author points out that passive reading is insufficient, and stresses "重要であるのは...疑問を持ち、自分なりの答えを導き出すこと" (What is important is to have questions and derive one\'s own answers).'
        }
      },
      {
        question: '【本文】市民スポーツセンター 利用案内：利用時間は午前9時から午後9時までです。毎週月曜日は休館日ですが、月曜日が祝日の場合は開館し、翌火曜日が休みになります。利用料金は一般500円、高校生以下300円です。※ただし、市内在住 of 65歳以上の方は、公的証明書（運転免許証など）の提示により、平日のみ利用料が無料になります（土・日・祝日は有料）。\n\n【問題】市内に住む70歳の山田さんが、祝日の月曜日にこのスポーツセンターを利用する場合、料金はどうなりますか。',
        choices: [
          '市内在住の65歳以上なので、無料になる。',
          '高校生以下と同じ300円になる。',
          '一般料金と同じ500円になる。',
          '祝日は休館日なので、利用できない。'
        ],
        answers: ['一般料金と同じ500円になる。'],
        explanation: {
          ja: '注記に「平日のみ利用料が無料になります（土・日・祝日は有料）」とあります。山田さんは市内に住む65歳以上ですが、利用する日は「祝日（月曜日）」なので無料にはならず、一般料金の500円を支払う必要があります。なお、祝日の月曜日は開館しています。',
          en: 'The footnote states "平日のみ利用料が無料になります（土・日・祝日は有料）" (Free only on weekdays; paid on Saturdays, Sundays, and public holidays). Since the day is a public holiday ("祝日の月曜日"), the 65+ resident discount does not apply, and he must pay the general fee of 500 yen.'
        }
      },
      {
        question: '【本文】\nA氏の意見：環境保護のためにプラスチック製品の削減を急ぐべきだ。特に使い捨てのストローや袋は即座に全面禁止し、代替素材（紙や木など）へ移行しなければならない。個人の不便は、地球の未来を守るために受け入れるべき小さな犠牲である。\nB氏の意見：プラスチック削減の方向性には同意するが、急激な全面禁止には慎重であるべきだ。代替素材の製造過程でも二酸化炭素が発生し、環境負荷がかかる。代替製品 of 技術的な改良や、リサイクルシステムの高度化を段階的に進める方が現実的で効果的だ。\n\n【問題】A氏とB氏の意見について、共通している点と異なっている点の組み合わせとして正しいものはどれですか。',
        choices: [
          '共通点：プラスチック削減の必要性 / 相違点：削減を進めるスピードや方法',
          '共通点：プラスチック削減の中止 / 相違点：代替素材を使うかどうか',
          '共通点：代替素材の危険性 / 相違点：地球の未来を守る意志の有無',
          '共通点：リサイクルの全面禁止 / 相違点：個人の利便性を重視するかどうか'
        ],
        answers: ['共通点：プラスチック削減の必要性 / 相違点：削減を進めるスピードや方法'],
        explanation: {
          ja: '両者ともに「プラスチックの削減（方向性）」には賛同しています（共通点）。しかし、A氏は「即座に全面禁止」を求めているのに対し、B氏は「急激な全面禁止には慎重であるべき」「段階的に進める」と述めており、スピードや方法に違いがあります（相違点）。',
          en: 'Both agree on the necessity of reducing plastics (common point). However, speaker A advocates for an "immediate complete ban" while speaker B urges caution and a gradual phase-in, meaning they differ in method and speed (difference).'
        }
      },
      {
        question: '【本文】（第1段落）現在、多くの教育現場でAIの導入が進んでいる。AIは個々の生徒の学習速度に合わせて最適な教材を提供するなど、極めて高い効率性を持っている。しかし、AIに頼る教育が主流になることには、大きな落とし穴がある。\n（第2段落・中心）教育の本質は、単に知識を効率的に記憶させることではない。他者と対話し、異なる意見を尊重し合う中で、共感性や社会性を育むことこそが教育の真の目的である。この人間同士の有機的な関わりは、どれほどAIが進化しても代替不可能な領域である。したがって、私たちはAIの利便性を享受しつつも、教育における人間的な対話の重要性を決して忘れてはならない。\n\n【問題】筆者が考える、教育現場におけるAIの導入と教育の本質について、最も伝えたい主張はどれですか。',
        choices: [
          'AIの導入は極めて高い効率性を持つため、教師の役割は完全にAIへ移行すべきである。',
          '教育の本質は人間的な関わりと共感の育成にあり、AIを活用しつつも人間的な対話を最も重視すべきである。',
          'AIによる教育は落とし穴が多いため、教育現場へのAIの導入は即座に中止すべきである。',
          '知識の効率的な記憶こそが教育の真の目的であるため、AIの教材を最優先で導入すべきである。'
        ],
        answers: ['教育の本質は人間的な関わりと共感の育成にあり、AIを活用しつつも人間的な対話を最も重視すべきである。'],
        explanation: {
          ja: '筆者は第2段落で「教育の本質は、単に知識を効率的に記憶させることではない。共感性や社会性を育むことこそが教育の真の目的である」と述べ、AIの代替不可能領域を主張した上で「人間的な対話の重要性を決して忘れてはならない」と結論づけています。',
          en: 'In paragraph 2, the author emphasizes that the true essence of education lies in fostering empathy, social skills, and dialogue ("共感性や社会性を育むことこそが教育の真の目的である"). Although recognizing the efficiency of AI, the author argues that we must prioritize human interaction and never forget the importance of human-to-human dialogue.'
        }
      },
      {
        question: '【本文】（第1段落）インターネットの普及により、私たちは世界中のあらゆる情報に瞬時にアクセスできるようになった。知りたいキーワードを検索すれば、膨大なデータが秒速で画面に表示される。これは極めて便利な時代だが、弊害もある。\n（第2段落・中心）ネット上の情報は、多くの場合、断片的かつ簡略化されたものである。深い思考力を養うためには、断片的な情報の収集だけでなく、体系化された長い文章を粘り強く読むこと、すなわち読書が不可欠である。本は、一人の著者が長い時間をかけて論理を構築した結果であり、それを最初から最後まで追うことで、私たちの脳の論理的思考回路が刺激され、鍛えられるのである。\n\n【問題】筆者が考える「深い思考力を養うために必要なこと」として、最も適切なものはどれですか。',
        choices: [
          'インターネットでできるだけ多くのキーワードを検索し、膨大なデータを集めること。',
          'ネット上の断片的で簡略化された情報を効率的に暗記すること。',
          '体系化された長い文章である本を、論理を追いながら最初から最後まで粘り強く読むこと。',
          '本を最初から最後まで読むのをやめ、ネット上の最新情報を常に追いかけること。'
        ],
        answers: ['体系化された長い文章である本を、論理を追いながら最初から最後まで粘り強く読むこと。'],
        explanation: {
          ja: '筆者は第2段落で、ネット情報が「断片的・簡略化」されていると指摘し、「深い思考力を養うためには...体系化された長い文章を粘り強く読むこと、すなわち読書が不可欠である」と主張しています。',
          en: 'In paragraph 2, the author notes that internet information is fragmented and simplified. To cultivate deep critical thinking, the author argues that "読書が不可欠である" (reading books is indispensable) because it requires patiently reading long, structured texts while following the author\'s logical construct from beginning to end.'
        }
      },
      {
        question: '【本文】（第1段落）多くの人は「働くこと」こそが人生の価値であり、生産性を上げることが最大の幸福であると信じている。しかし、過度な労働による疲弊は、かえって人の創造性や幸福度を大きく下げる要因になることが知られている。\n（第2段落・中心）真のワークライフバランスとは、単に労働時間を減らすことではない。仕事を離れた個人の時間において、趣味に没頭したり、家族や友人と過ごしたり、あるいは何もしない「休息」を積極的に楽しむことが不可欠である。余白としての余暇が存在して初めて、私たちは自分の人生を能動的に生きていると感じることができ、結果として仕事に対する新たな意欲や創造的なアイデアも生まれるのである。\n\n【問題】筆者がワークライフバランスにおいて「真に重要である」と考えている点はどれですか。',
        choices: [
          '人生の最大の価値である「働くこと」を優先し、労働時間をできるだけ増やすこと。',
          '単に労働時間を削減するだけでなく、個人の時間における積極的な余暇や休息を楽しむこと。',
          '仕事に対する意欲をなくし、何もしない休息だけで人生を埋め尽くすこと。',
          '生産性を極限まで高めて、余暇の時間を完全にゼロにすること。'
        ],
        answers: ['単に労働時間を削減するだけでなく、個人の時間における積極的な余暇や休息を楽しむこと。'],
        explanation: {
          ja: '筆者は「真のワークライフバランスとは、単に労働時間を減らすことではない。仕事を離れた個人の時間において、趣味に没頭したり...『休息』を積極的に楽しむことが不可欠である」と述べており、これが仕事への意欲や創造性の源泉になると説いています。',
          en: 'The author asserts that "真のワークライフバランスとは、単に労働時間を減らすことではない" (true work-life balance is not merely reducing working hours). Rather, it requires actively enjoying leisure activities, hobbies, and pure rest during personal time ("休息を積極的に楽しむことが不可欠である"), which in turn fosters overall well-being, motivation, and creativity.'
        }
      }
    ],
    course: 'jlpt_n2', category: 'reading',
  },
  'jlpt-n2-listening': {
    title: 'JLPT N2 聴解対策 — 「即時応答」と「統合理解」の攻略法',
    titleEn: 'JLPT N2 Listening Strategy — Quick Response & Integrated Info',
    desc: 'N2聴解の最難関である「大問4（即時応答）」と「大問5（統合理解）」の引っかけパターンと攻略テクニックを解説。',
    descEn: 'Master the most challenging N2 listening tasks: Quick Response and Integrated Information Retrieval, with expert trap-avoidance tips.',
    emoji: '🎧',
    color: '#e74c3c',
    sections: [
      { title: '統合理解（大問5）のメモ取り技術', content: '統合理解では、長めの会話を聞いて2つの質問に答えます。情報量が非常に多いため、登場人物や選択肢（商品A、Bなど）の長所・短所をマトリクス形式でメモを取ることが必須です。誰が何に賛成しているかを整理しましょう。' },
      { title: '即時応答（大問4）の敬語攻略', content: '即時応答は短いフレーズに対する適切な応答を選ぶもので、敬語（尊敬語・謙譲語）の知識が直感的に試されます。例えば、「〜ていただけないでしょうか」と言われたら、承諾（喜んで）か丁寧な拒絶（あいにく〜）を即座に判断する必要があります。' },
      { title: 'シャドーイングの有効性', content: 'N2の聴解スピード（1分間に約180文字）に耳を慣らすには、スクリプトを見ながら音声のすぐ後ろを追いかけて発音する「シャドーイング」が最も効果的です。音の繋がりを脳に刻み込みましょう。' },
    ],
    sectionsEn: [
      { title: 'Integrated Information (Task 5) Matrix Note-Taking', content: 'For Integrated Information, you listen to a long conversation and answer two questions. Because of the heavy information flow, it is vital to draw a quick grid/matrix taking notes on the pros and cons of options (A, B, C...) and the speakers\' preferences.' },
      { title: 'Quick Response (Task 4) Honorifics Strategy', content: 'This task tests your immediate reaction to natural speech, heavily relying on advanced Keigo. You must instantly distinguish between respectful (尊敬語) and humble (謙譲語) expressions to pick the correct response.' },
      { title: 'Adapting to N2 Speed through Shadowing', content: 'To adapt to the N2 audio speed of 180 words per minute, shadow-reading (repeating the audio slightly behind the speaker) is extremely effective. This trains your brain to catch subtle phonetic changes.' },
    ],
    faq: [
      { q: 'リスニング中、一度迷うと次の問題も聞き逃してしまいます', a: '一度聞き逃した、または迷った問題はすぐに諦めてマークし、次の問題の音声が始まる前に深呼吸して集中をリセットする練習をしましょう。切り替えが最も重要です。' },
    ],
    faqEn: [
      { q: 'Once I get confused, I miss all subsequent questions.', a: 'If you miss or get confused by a question, let it go immediately. Take a deep breath and reset your focus before the next audio prompt begins. Mental switching is key!' },
    ],
    demoQuestions: [
      {
        question: '【音声の会話】\n会社のオフィスで、課長と部下の男の人が話しています。男の人はこの後、まず何をしなければなりませんか。\n\n課長：「佐藤君、さっき提出してもらったA社の資料だけど、いくつか数字が間違っているよ。」\n佐藤：「えっ、本当ですか。申し訳ありません。すぐに修正します。」\n課長：「うん、大至急お願い。それから、修正が終わったら、A社の担当の田中さんに電話して、今日のミーティングの時間を1時間遅らせてもらえるか聞いてみて。」\n佐藤：「わかりました。数字の修正の前に、まず先に田中さんに確認の電話を入れましょうか。」\n課長：「いいえ、確実な資料を先に作ってからじゃないと、説明の時に困るから、資料の修正を最優先にして。あ、修正用の正しいデータは、私の共有フォルダに入れておいたから。」\n佐藤：「承知いたしました。では、そちらを拝見して取りかかります。」\n\n【問題】男の人はこの後、まず何をしなければなりませんか。',
        choices: [
          'A社の田中さんに電話してミーティング時間を調整する。',
          '共有フォルダからデータを読み込んで資料を修正する。',
          '課長に正しいデータを送ってもらうよう依頼する。',
          'A社へ直接行って間違いを謝罪する。'
        ],
        answers: ['共有フォルダからデータを読み込んで資料を修正する。'],
        explanation: {
          ja: '課長は「資料の修正を最優先にして」「正しいデータは、共有フォルダに入れておいた」と述べており、佐藤さんも「そちら（共有フォルダ）を拝見して取りかかります」と答えているため、「データを読み込んで資料を修正する」が最初に行うことです。',
          en: 'The manager says: "資料の修正を最優先にして" (Make the document correction the highest priority) and states that correct data is in the shared folder, which the employee agrees to look at first.'
        }
      },
      {
        question: '【音声の問い】\n「あ、鈴木さん。頼んでおいた企画書、もうでき上がった？」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'はい、ただいま確認していただいているところです。',
          'はい、今ちょうど作成し終わったところですので、ご覧ください。',
          'いいえ、まだ企画書を作成するように指示されていません。',
          'はい、昨日課長にお渡しいたしました。'
        ],
        answers: ['はい、今ちょうど作成し終わったところですので、ご覧ください。'],
        explanation: {
          ja: '上司からの「もうでき上がった？」という質問に対し、謙虚に「はい、今ちょうど作成し終わったところですので、ご覧ください」と見せるのが最も適切です。',
          en: 'Responding to a manager asking "もうでき上がった？" (Is it done already?) with "はい、今ちょうど作成し終わったところですので、ご覧ください" (Yes, I have just finished making it, so please take a look) is the most polite and natural response.'
        }
      },
      {
        question: '【音声の問い】\n「今日のごちそう、木村さんが一人で作ったの？」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'はい、私が一人でお作りになりました。',
          'いえいえ、友達に手伝ってもらったんですよ。',
          'はい、とても美味しそうに作られましたね。',
          'いえ、誰にも手伝わせませんでした。'
        ],
        answers: ['いえいえ、友達に手伝ってもらったんですよ。'],
        explanation: {
          ja: '相手からの褒め言葉や驚きに対して、謙虚に「いえいえ、友達に手伝ってもらったんですよ」と返すのが自然です。選択肢1の「お作りになりました」は尊敬語を自分に使っているため文法的に誤りです。',
          en: 'In response to compliments about cooking ("木村さんが一人で作ったの？" - Did you make all this feast by yourself?), humbly replying "いえいえ、友達に手伝ってもらったんですよ" (No, no, I had a friend help me out) is perfect. Choice 1 uses honorific "okuri ni narimashita" for oneself, which is ungrammatical.'
        }
      },
      {
        question: '【音声の問い】\n「あいにく今日の会議は中止になってしまったんですよ。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'そうですか。それは残念でしたね。',
          'そうですか。では、会議室へ急ぎましょう。',
          'あいにくですが、私は参加しません。',
          'おかげさまで、無事に終わりましたね。'
        ],
        answers: ['そうですか。それは残念でしたね。'],
        explanation: {
          ja: '「あいにく（都合が悪いことに）中止になった」という残念な報告に対し、「そうですか。それは残念でしたね（または、承知いたしました）」と共感を示すのが正解です。',
          en: 'To the bad news "あいにく今日の会議は中止になってしまったんですよ" (Unfortunately, today\'s meeting got cancelled), the appropriate reply is "そうですか。それは残念でしたね" (Is that so? That\'s a pity / That\'s too bad).'
        }
      },
      {
        question: '【音声の会話】\n大学のゼミで、女の学生と男の学生がアンケート調査について話しています。二人が今回のアンケートの回収率が低かった一番の理由だと考えていることは何ですか。\n\n男：「うーん、質問数は前回と同じ20問だったから、そこまで負担じゃなかったと思う。それより、ウェブの回答フォームの操作が分かりにくかったんじゃない？」\n女：「あ、それは私も思った。スマートフォンの画面だと、スクロールがうまくできなくて途中で諦めちゃう人が多かったみたい。」\n男：「やっぱりね。紙で配る方が良かったかも。」\n女：「でも、メールアドレスの入力欄が必須になっていたのも、個人情報を気にする人にとっては心理的な壁になったよね。」\n男：「確かにそれもあるけど、そもそもフォームの不具合で最後まで入力できないという意見が何件も寄せられたんだよ。これじゃ諦めるのも無理はないよ。」\n女：「なるほどね。まずは技術的なシステムのエラーが一番の致命傷だったということだね。次回はしっかり修正しよう。」\n\n【問題】二人が今回のアンケートの回収率が低かった一番の理由だと考えていることは何ですか。',
        choices: [
          'アンケートの質問の数が20問と多すぎたこと。',
          'メールアドレス等の個人情報の入力を求めたこと。',
          '回答用ウェブフォームのシステムエラー（不具合）があったこと。',
          '紙ではなく、ウェブだけでアンケートを実施したこと。'
        ],
        answers: ['回答用ウェブフォームのシステムエラー（不具合）があったこと。'],
        explanation: {
          ja: '二人は様々な理由を挙げていますが、最終的に「そもそもフォームの不具合で最後まで入力できないという意見が何件もあった」「まずは技術的なシステムのエラーが一番の致命傷だった」と同意しており、これが一番の理由です。',
          en: 'Although discussing multiple factors, the male student points out "フォームの不具合で最後まで入力できない" (could not input to the end due to a form bug), and the female student concludes "技術的なシステムのエラーが一番の致命傷だった" (the technical system error was the fatal blow).'
        }
      }
    ],
    course: 'jlpt_n2', category: 'listening',
  },
  'jlpt-n2-kanji': {
    title: 'JLPT N2 漢字完全攻略ガイド — 必須の370字一覧・練習問題',
    titleEn: 'JLPT N2 Kanji Complete Guide — List of 370 Essential Kanji & Quiz',
    desc: 'JLPT N2合格に必須の漢字370文字（累積1000字）をカテゴリー別に徹底解説。音読み・訓読み、意味、無料の練習クイズ。',
    descEn: 'Master all 370 essential Kanji for the JLPT N2 exam. Learn their On/Kun readings, meanings, with free interactive practice quizzes.',
    emoji: '⛩️',
    color: '#e67e22',
    sections: [
      { title: 'JLPT N2の漢字とは？', content: 'JLPT N2レベルでは、N3までの約650字に加えて、新しく約370文字の漢字を覚える必要があります（合計で約1,000文字）。これらは、ニュースの社説、ビジネス文書、各種契約書、学術論文などで頻出する高度な漢字です。部首構成や意味の深い熟語への理解がスコアに直結します。' },
      { title: '1. 社会・ビジネス・政治に関する漢字', content: '新聞の経済面や仕事の場面で多用される漢字です。\n• 財（ざい/さい）、企（き）、義（ぎ）、導（どう）、創（そう）、障（しょう）\n例：財務（ぜいむ / ざいむ）、企業（きぎょう）、義務（ぎむ）、導入（どうにゅう）、障害（しょうがい）' },
      { title: '2. 感情・性格・抽象概念に関する漢字', content: '人の心の機微や、高度な論理展開を表すための漢字です。\n• 悩（なや/のう）、惑（まど/わく）、憎（にく/ぞう）、恐（おそ/きょう）、疑（うたが/ぎ）、誇（ほこ/こ）\n例：悩む（なやむ）、疑惑（ぎわく）、憎む（にくむ）、恐ろしい（おそろしい）、誇り（ほこり）' },
      { title: '3. 科学・環境・災害に関する漢字', content: '自然科学や時事問題に関する文章でよく使われる漢字です。\n• 震（ふる/しん）、災（わざわ/さい）、損（そこ/そん）、測（はか/そく）、鉱（こう）\n例：地震（じしん）、災害（さいがい）、損失（そんしつ）、測定（そくてい）、鉱物（こうぶつ）' },
    ],
    sectionsEn: [
      { title: 'What is JLPT N2 Kanji?', content: 'For the JLPT N2 level, you need to learn around 370 new Kanji in addition to the 650 characters from N3, N4, and N5, totaling about 1,000 characters. These are highly formal, descriptive characters used in news articles, business notices, and academic materials. Understanding radical structures and advanced compound words (熟語) is crucial for scoring well.' },
      { title: '1. Kanji for Society, Business, and Politics', content: 'Characters heavily used in news business segments and administrative contexts.\n• 財 (wealth/assets), 企 (plan/undertake), 義 (justice/duty), 導 (lead/guide), 創 (create), 障 (obstacle/hinder).\nExamples: 財務 (zaimu - finance), 企業 (kigyou - enterprise), 義務 (gimu - obligation), 導入 (dounyu - introduction/implementation).' },
      { title: '2. Kanji for Emotions, Personality, and Abstract Concepts', content: 'Characters representing subtle psychological states and analytical arguments.\n• 悩 (trouble/worry), 惑 (bewilder/perplex), 憎 (hate), 恐 (fear), 疑 (doubt), 誇 (pride/boast).\nExamples: 悩む (nayamu - to worry), 疑惑 (giwaku - doubt/suspicion), 恐ろしい (osoroshii - terrible/scary), 誇り (hokori - pride).' },
      { title: '3. Kanji for Science, Environment, and Disasters', content: 'Characters describing scientific analysis, natural phenomena, and current social topics.\n• 震 (quake/shake), 災 (disaster), 損 (loss/damage), 測 (measure), 鉱 (ore/mineral).\nExamples: 地震 (jishin - earthquake), 災害 (saigai - disaster), 損失 (sonshitsu - loss/damage), 測定 (sokutei - measurement).' },
    ],
    faq: [
      { q: 'N2の漢字は多すぎて覚えられません', a: '漢字を単体で覚えるのではなく、「熟語（例：企業、義務、災害）」として時事問題のニュースなどを読みながら文脈の中で出会う回数を増やすのが最も効率的な学習法です。' },
      { q: '似た漢字（例：震 vs 振）の区別はどうすれば？', a: '部首（へん・つくり）の意味に注目しましょう。「震」は雨（あめかんむり）があり、天候や自然の揺れを表し、「振」は手（てへん）があり、手で振る動作を表します。部首は漢字の「意味のヒント」です。' },
    ],
    faqEn: [
      { q: 'There are too many Kanji in N2 to memorize.', a: 'Don\'t study characters in isolation. Memorize them inside real vocabulary compounds (e.g., 企業, 義務, 災害) by reading short news articles to encounter them in real-world contexts.' },
      { q: 'How can I distinguish similar Kanji like 震 vs 振?', a: 'Focus on the radicals! "震" has rain (雨) on top, representing natural shaking (earthquake). "振" has hand (扌) on the left, representing the physical action of shaking hands/waving.' },
    ],
    demoQuestions: [
      {
        question: 'この製品の ＿＿＿＿＿ は非常に高い評価を得ている。',
        choices: ['品質', '品実', '品湿', '金質'],
        answers: ['品質'],
        explanation: {
          ja: '「品質（ひんしつ）」は製品の質を意味するN2必須の漢字熟語です。',
          en: '"品質" (hinshitsu) means product quality, a core JLPT N2 vocabulary compound.'
        }
      },
      {
        question: '地震による ＿＿＿＿＿ を防ぐために、避難訓練が行われた。',
        choices: ['災害', '災難', '歳害', '災界'],
        answers: ['災害'],
        explanation: {
          ja: '「災害（さいがい）」は地震や大雨などの自然災害を意味します。',
          en: '"災害" (saigai) means natural disasters such as earthquakes or typhoons.'
        }
      },
      {
        question: '彼は自分の仕事を ＿＿＿＿＿ に思っている。',
        choices: ['誇り', '怒り', '恐れ', '疑い'],
        answers: ['誇り'],
        explanation: {
          ja: '「誇り（ほこり）」は誇らしい気持ち（Pride）を表します。',
          en: '"誇り" (hokori) means pride. "誇りに思う" means to be proud of.'
        }
      },
      {
        question: 'この本には 現代社会の ＿＿＿＿＿ が詳しく書かれています。',
        choices: ['諸問題', '処問題', '署問題', '省問題'],
        answers: ['諸問題'],
        explanation: {
          ja: '「諸（しょ）」は「多くの〜」「さまざまな〜」という意味を表す接頭辞です。',
          en: 'The prefix "諸" (sho) means "many" or "various". "諸問題" means various issues/problems.'
        }
      },
      {
        question: '彼女の 努力には 本当に ＿＿＿＿＿ する。',
        choices: ['感心', '関心', '歓心', '完心'],
        answers: ['感心'],
        explanation: {
          ja: '「感心（かんしん）」は深く感動して心に留めること（意味：Admiration）を表します。「関心」は興味（Interest）です。',
          en: '"感心" (kanshin) means admiration/impression. "関心" (kanshin) means interest.'
        }
      }
    ],
    course: 'jlpt_n2', category: 'kanji',
  },
  'jlpt-n2-vocab': {
    title: 'JLPT N2 必須単語・語彙マスターガイド — 複合動詞・重要表現とクイズ',
    titleEn: 'JLPT N2 Vocabulary Guide — Compound Verbs & Essential Phrases & Quiz',
    desc: 'JLPT N2合格に必要な最重要語彙を解説。高度な複合動詞や上級オノマトペ、新聞やニュースで頻出するビジネス単語。無料練習問題。',
    descEn: 'Master core N2 vocabulary, advanced compound verbs, and sophisticated onomatopoeia with free interactive practice quizzes.',
    emoji: '💬',
    color: '#2ecc71',
    sections: [
      { title: 'JLPT N2語彙の全体像', content: 'JLPT N2の合格に必要な語彙数は約6,000語です。N3の約3,750語から大幅に増加し、日常の会話を超えて、ビジネス、ニュース、社会的な議論、小説などの多様なジャンルから高度な単語が出題されます。「複合動詞の後部要素の把握」や「抽象オノマトペ」、「漢語の対義語・類義語」のマスターが不可欠です。' },
      { title: '1. 高度な表現を可能にする「複合動詞」', content: '動詞のます形に後部要素を繋げ、さらに高度な動作の様態を表します。\n• 〜通す（とおす / 継続・やり遂げる）：最後までやり抜く（例：計画をやり通す、信念を貫き通す）\n• 〜こなす（熟練）：道具や技術を上手に使う（例：パソコンを使いこなす、英語を着こなす）\n• 〜合わせる（一致・調整）：複数のものを合わせる（例：問い合わせる、話し合わせる）' },
      { title: '2. 抽象的なニュアンスを表す「オノマトペ」', content: '心情や状況をより細かく表現する上級のオノマトペです。\n• すらすら：よどみなく、滑らかに進む様子（例：難しい質問にすらすら答えた）\n• いらいら：思うようにならず焦る様子（例：バスが遅れていらいらする）\n• ますます：状態がさらに進行する様子（例：雨がますます強くなってきた）\n• だんだん：段階的に変化する様子（例：寒さがだんだん厳しくなる）' },
      { title: '3. ニュースやビジネスで必須の「漢語」', content: '書き言葉やフォーマルなビジネスシーンで多用される二字熟語です。\n• 影響（えいきょう）：物事に変化を与えること（例：環境に影響を与える）\n• 改善（かいぜん）：悪いところを良くすること（例：業務の改善を図る）\n• 貴重（きちょう）：非常に価値があること（例：貴重な体験をする）\n• 衝突（しょうとつ）：ぶつかり合うこと（例：意見が衝突する）' },
    ],
    sectionsEn: [
      { title: 'Overview of N2 Vocabulary', content: 'Passing N2 requires about 6,000 words. It shifts away from basic school/home conversations to formal writing, business communication, and logical discussions. Key categories include "advanced compound verbs", "abstract onomatopoeia", and "formal Sino-Japanese words" (漢語) used in business and journals.' },
      { title: '1. Advanced Compound Verbs (複合動詞)', content: 'Attaching suffixes to verb stems to represent sophisticated actions:\n• 〜通す (-toosu / complete): To do until the very end. (e.g., やり通す - to carry through/finish, 信じ通す - to keep believing)\n• 〜こなす (-konasu / master): To manage or use a tool skillfully. (e.g., 使いこなす - to master/use with skill, 乗りこなす - to ride skillfully)\n• 〜合わせる (-awaseru / combine): To match/adjust. (e.g., 問い合わせる - to inquire, 話し合わせる - to coordinate)' },
      { title: '2. Expressive & Abstract "Onomatopoeia"', content: 'Refined sound/state mimicking words for abstract feelings and detailed scenarios:\n• すらすら (sukkiri/surasura): Fluidly, smoothly. (e.g., 難しい質問にすらすら答えた - Answered the hard questions fluidly.)\n• いらいら (iraira): Annoyed, frustrated. (e.g., バスが遅れていらいらする - Frustrated because the bus is late.)\n• ますます (masumasu): More and more. (e.g., 雨がますます強くなる - It is raining more and more.)' },
      { title: '3. Essential "Sino-Japanese Words" (漢語)', content: 'Formally structured compound words common in newspapers and offices:\n• 影響 (eikyou - influence/effect), 改善 (kaizen - improvement), 貴重 (kichou - precious/valuable), 衝突 (shoutotsu - conflict/collision).' },
    ],
    faq: [
      { q: 'N2の語彙を効率よく増やすには？', a: '類義語や対義語（例：増加 vs 減少、改善 vs 悪化）をセットで覚え、また漢字の「構成（一文字ずつの意味）」を意識すると、初見の漢語でも意味が推測できるようになります。' },
      { q: '複合動詞「〜通す」と「〜切る」の違いは？', a: '「〜通す」は「障害があっても途中でやめずに継続する（やり通す）」という「プロセスの維持」に焦点があります。「〜切る」は「完全に終える、限界に達する（使い切る、疲れ切る）」という「完了・限界」を意味します。' },
    ],
    faqEn: [
      { q: 'How can I efficiently expand my N2 vocabulary?', a: 'Learn synonyms and antonyms in pairs (e.g., 改善 - improvement vs 悪化 - deterioration). Also, analyzing individual Kanji characters within compound words allows you to guess the meaning of new words instantly.' },
      { q: 'What is the difference between "-toosu" and "-kiru"?', a: '"-toosu" emphasizes maintaining a process despite difficulties until the end (e.g., to carry through). "-kiru" emphasizes complete completion or reaching an absolute limit (e.g., to use up completely, to be exhausted).' },
    ],
    demoQuestions: [
      {
        question: 'パソコンの高度な機能を使い ＿＿＿＿＿ には練習が必要だ。',
        choices: ['こなす', '通す', '切る', '直して'],
        answers: ['こなす'],
        explanation: {
          ja: '道具や技術を巧みに使うことを「使いこなす」と言います。',
          en: '"使いこなす" (tsukaikonasu) means to master or use a tool skillfully.'
        }
      },
      {
        question: '彼女は難しい英語の文章を ＿＿＿＿＿ 読んだ。',
        choices: ['すらすら', 'がっかり', 'ばったり', 'ぎっしり'],
        answers: ['すらすら'],
        explanation: {
          ja: '「すらすら」はよどみなく、滑らかに行う様子を表します（意味：Fluently / Smoothly）。',
          en: '"すらすら" (surasura) is the onomatopoeia for doing an action smoothly or fluidly.'
        }
      },
      {
        question: '睡眠不足は仕事の能率に大きな ＿＿＿＿＿ を与える。',
        choices: ['影響', '改善', '衝突', '貴重'],
        answers: ['影響'],
        explanation: {
          ja: '「影響を与える（えいきょうをあたえる）」は物事に変化や作用をもたらすという意味の定型表現です。',
          en: '"影響を与える" (eikyou o ataeru) is a set phrase meaning to influence/affect.'
        }
      },
      {
        question: 'あきらめずに 努力を ＿＿＿＿＿ 、ついに 合格できた。',
        choices: ['重ねて', '集めて', '省いて', '装って'],
        answers: ['重ねて'],
        explanation: {
          ja: '「努力を重ねる（かさねる）」は、何度も同じことを繰り返して積み上げることを意味するコロケーションです。',
          en: '"努力を重ねる" (doryoku o kasaneru) is a set phrase meaning to make continuous, repeated efforts.'
        }
      },
      {
        question: '会議の 資料が ＿＿＿＿＿ と 配られた。',
        choices: ['どっさり', 'ぎっしり', 'がっかり', 'すっきり'],
        answers: ['どっさり'],
        explanation: {
          ja: '「どっさり」は数量が非常に多い様子（山盛り、大量）を表すオノマトペです。',
          en: '"どっさり" (dossari) is the onomatopoeia for a large, heavy quantity of something.'
        }
      }
    ],
    course: 'jlpt_n2', category: 'vocabulary',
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

export default function N2GuidePage() {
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
              ? 'Complement your online practice with the official JLPT N2 exam book. Real test format questions to prepare you for exam day! ★★★★★'
              : 'オンライン学習と公式問題集を併用して合格率UP！本番と同じ形式で力試しできます。★★★★★'}
          </p>
          <a 
            href="https://www.amazon.com/Japanese-Lauguage-Proficiency-Examination-Questions/dp/4893588206?&linkCode=ll2&tag=soya0d-20&linkId=db51c4a1eb1d8cfed1cfb442b109e25b&language=en_US&ref_=as_li_ss_tl"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#FF9900', color: '#111', padding: '12px 28px', borderRadius: '12px', fontWeight: '800', fontSize: '0.95rem', textDecoration: 'none', transition: 'transform 0.2s' }}
            onMouseOver={e => e.target.style.transform = 'scale(1.03)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          >
            {isEn ? "View 'JLPT N2 Official Book' on Amazon 📖" : "Amazonで『JLPT N2公式問題集』を見る 📖"}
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
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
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
