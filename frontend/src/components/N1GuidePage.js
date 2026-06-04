import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import { openUrl } from '../utils/openUrl';

const PAGES = {
  'jlpt-n1-grammar': {
    title: 'JLPT N1 文法完全マスター — 最上級表現の使い分けと無料クイズ',
    titleEn: 'JLPT N1 Grammar Master — Distinguishing Advanced Patterns & Quiz',
    desc: 'N1文法でつまずきやすい「〜極まりない / 〜の極み」「〜ずにはおかない / 〜ずにはすまない」などの類似最上級表現を比較しながら徹底解説。無料練習問題あり。',
    descEn: 'Master JLPT N1 grammar by comparing confusing patterns like "kiwamarinai vs no kiwami" and "zunihavokanai vs zunihasumanai" with free practice quizzes.',
    emoji: '📝',
    color: '#3498db',
    sections: [
      { title: '〜極まりない vs 〜の極み', content: 'どちらも「非常に〜だ」「これ以上ない限界に達している」という意味ですが、接続やニュアンスが異なります。\n• 〜極まりない：な形容詞（の語幹）や一部の名詞に直接つなぎます。「失礼極まりない（極めて失礼だ）」「危険極まりない」のように、非難やマイナスの感情を伴う場面で使われるのが一般的です。\n• 〜の極み：名詞の後に続きます。「贅沢（ぜいたく）の極み」「感激の極み」のように、プラス・マイナスどちらの感情にも使用でき、その状態の頂点を格調高く表します。' },
      { title: '〜ずにはおかない vs 〜ずにはすまない', content: 'どちらも「絶対に〜しなければ収まらない／自然と〜することになる」という強い意思や必然を表します。\n• 〜ずにはおかない：動作の主体（主語）の強い意図、または物事そのものが持つ強い影響力を表します（例：この映画は観客を感動させずにはおかない ＝ 絶対に感動させる）。\n• 〜ずにはすまない：社会的・道義的な立場から、「そうしなければ許されない／自分の良心が許さない」という義務感を表します（例：損害を与えた以上、謝らずにはすまない）。' },
      { title: '〜と言わんばかりに vs 〜のごとく', content: '文章をより生き生きと描写するための上級表現です。\n• 〜と言わんばかりに：実際には口に出していないが、「まるで〜と言っているような態度・様子で」という意味を表します（例：彼は『出て行け』と言わんばかりにドアを指差した）。\n• 〜のごとく：まるで〜のように（＝〜のように）の比喩を古典的に表す書き言葉です（例：流れる水のごとく、時が過ぎ去る）。' },
    ],
    sectionsEn: [
      { title: '~kiwamarinai vs ~no kiwami', content: 'Both express "extremely..." or "to the absolute limit," but their connection and emotional nuance differ.\n• ~kiwamarinai: Connected directly to Na-adjectives (stems) or some nouns. Usually carries a negative emotional nuance (e.g., "Extremely rude" - 失礼極まりない, "Extremely dangerous" - 危険極まりない).\n• ~no kiwami: Connected to nouns. Carries both positive and negative nuances representing the peak of a state (e.g., "The height of luxury" - 贅沢の極み, "The pinnacle of emotion" - 感激の極み).' },
      { title: '~zunihavokanai vs ~zunihasumanai', content: 'Both express that "an action must absolutely occur," but their subject and grammatical focus vary.\n• ~zunihavokanai: The speaker strongly intends to force something, or an event will inevitably cause a reaction (e.g., "The movie will surely move the audience to tears" - 感動させずにはおかない).\n• ~zunihasumanai: Socially or morally, one cannot avoid doing something; it cannot end without this action (e.g., "Since I caused a loss, I cannot get away without apologizing" - 謝らずにはすまない).' },
      { title: '~to wan bakari ni vs ~no gotoku', content: 'Advanced descriptive expressions to enrich your writing:\n• ~to wan bakari ni: "As if to say..." representing a strong attitude/non-verbal communication (e.g., "He pointed at the door as if to say get out").\n• ~no gotoku: A literary, classical way to say "just like..." or "as if" (e.g., "Time passes like flowing water").' },
    ],
    faq: [
      { q: 'N1文法はどれくらい覚える必要がありますか？', a: '約150〜180の文型があります。日常会話では滅多に使われず、小説や論説文、時事ニュースなどの極めてフォーマルな書き言葉が中心です。例文の多読と言葉のニュアンス（感情的な響き）を意識することが合格への鍵です。' },
    ],
    faqEn: [
      { q: 'How many N1 grammar patterns do I need to memorize?', a: 'There are around 150 to 180 patterns. Since they are extremely formal, classic, or literary, learning them through reading real essays, novels, and news editorials is essential.' },
    ],
    demoQuestions: [
      { question: '彼の態度は、失礼 ＿＿＿＿＿ 。', choices: ['極まりない', 'の極み', 'どころではない', 'ばかりに'], answers: ['極まりない'], explanation: { ja: '「失礼」はな形容詞であり、マイナスの状態を非難する表現なので「極まりない」が最も適しています。', en: '"極まりない" connects directly to Na-adjectives representing an extreme state, often negative.' } },
      { question: 'この映画は、観客を感動させ ＿＿＿＿＿ だろう。', choices: ['ずにはおかない', 'ずにはすまない', 'ずにはいられない', 'ざるを得ない'], answers: ['ずにはおかない'], explanation: { ja: '映画そのものが持つ強い影響力によって「絶対に感動させる」ことを表すため、「〜ずにはおかない」が正解です。', en: '"〜ずにはおかない" means "cannot fail to... / will surely cause..." with an active emphasis.' } },
      { question: '彼は「出て行け」と言わん ＿＿＿＿＿ に、ドアを指差した。', choices: ['ばかりに', 'ごとき', 'そうに', 'がてら'], answers: ['ばかりに'], explanation: { ja: '「まるで〜と言っているような態度・様子で」を表すため、「〜と言わんばかりに」が適しています。', en: '"〜と言わんばかりに" is a set phrase meaning "as if to say..." or "just as if saying...".' } },
      { question: '今回の事件は、政府の対応の遅さを露呈した＿＿＿＿＿。', choices: ['極みだ', '極まりない', 'にほかならない', 'と相まって'], answers: ['にほかならない'], explanation: { ja: '「〜にほかならない」は「絶対に〜だ/〜以外のものではない」と断定する表現です。', en: '"~ni hokanaranai" is a formal grammar pattern meaning "nothing other than" or "definitely".' } },
      { question: '社長の突然の辞任は、社員一同驚き＿＿＿＿＿。', choices: ['を禁じ得ない', 'てやまない', 'にたえない', 'でたまらない'], answers: ['を禁じ得ない'], explanation: { ja: '「感情を禁じ得ない」は、あふれ出る感情（驚き、怒り、同情など）を抑えられないという意味の書き言葉です。', en: '"~o kinji-enai" is a formal N1 expression meaning "cannot suppress / cannot help but feel" (e.g. shock, anger).' } },
      { question: 'ビジネス敬語の誤用について：木村社長は、明日の新規プロジェクト会議について何と ＿＿＿＿＿ か。', choices: ['おっしゃいました', 'おっしゃられました', '申されました', '拝聴されました'], answers: ['おっしゃいました'], explanation: { ja: '「おっしゃる」（尊敬語）にさらに「れる/られる」（尊敬）を接続した「おっしゃられました」は、過剰で不適切な「二重敬語」になります。また「申す」は謙譲語なので、目上の相手（社長）の動作には使用できません。したがって、正しい尊敬語である「おっしゃいました」が正解です。', en: '"おっしゃる" (ossharu) is already a respectful verb. Adding "-rareru" to make "おっしゃられました" creates an incorrect "double honorific" (二重敬語), which is considered incorrect in business Japanese. "申す" is a humble form (謙譲語) and cannot be used for a superior\'s action. Thus, "おっしゃいました" is correct.' } },
      { question: '取引先との会話において：先ほど、第一開発部の佐藤課長がロビーに ＿＿＿＿＿。', choices: ['お見えになりました', '参られました', '伺われました', '拝見されました'], answers: ['お見えになりました'], explanation: { ja: '取引先の人物や目上の顧客が到着したことを表す最も適切で自然な尊敬表現は「お見えになる」（または「お越しになる」）です。「参る」「伺う」「拝見する」はすべて自分側の動作を下げる謙譲語であり、そこに尊敬の助動詞「れる/られる」を接続した表現（参られました等）は、二重敬語または誤用となり失礼にあたります。', en: 'When expressing that a client or superior has arrived, the correct respectful form is "お見えになる" (omie ni naru) or "お越しになる". Verbs like "参る" (to come/go), "伺う" (to visit), and "拝見する" (to look at) are humble verbs (謙譲語) and cannot be used for the clients actions, even if attached to passive/respectful suffixes like "-rareru".' } },
      { question: '社内でのやり取りにおいて：山田部長、お荷物が重そうですね。私が ＿＿＿＿＿。', choices: ['お持ちします', 'お持ちになられます', '持たせていただきます', 'お持ちになります'], answers: ['お持ちします'], explanation: { ja: '自分が相手のために荷物を持つ（自分を下げる）動作なので、謙譲表現「お持ちする」（または「持たせていただく」）が適切です。「お持ちになられます」や「お持ちになります」は尊敬表現であり、自分の動作に対して使うのは重大な誤用（自分を高めてしまう）になります。ここでは「私が」に続く最も自然な謙譲表現「お持ちします」が正解です。', en: 'When offering to carry a superior\'s baggage, you must lower your own action using a humble form (謙譲語). The pattern "お / ご + verb stem + する" is the standard humble formula, yielding "お持ちします" (o-mochi shimasu). Using respectful forms like "お持ちになられます" (double honorific) or "お持ちになります" for your own actions is a severe grammatical error.' } },
    ],
    course: 'jlpt_n1', category: 'grammar',
  },
  'jlpt-n1-reading': {
    title: 'JLPT N1 読解対策 — 評論・エッセイの論理展開を掴む高度な速読術',
    titleEn: 'JLPT N1 Reading Strategy — Advanced Essay & Logic Analysis',
    desc: 'N1最高難度の論説文（大問10〜14）を読み解くための「抽象概念の把握」や「多角的視点の整理」「統合理解の攻略法」を解説。',
    descEn: 'Boost your JLPT N1 reading score by mastering abstract conceptual mapping, multi-perspective debates, and quick skimming rules.',
    emoji: '📚',
    color: '#1abc9c',
    sections: [
      { title: 'N1読解の圧倒的難度と時間配分', content: '「言語知識（文字・語彙・文法）・読解」は110分です。読解パートは問題数が多く文章も長いため、少なくとも80分は確保することが推奨されます。\n• 中文・長文（大問10〜12）：45分\n• 総合理解・主張理解（大問13）：25分\n• 情報検索（大問14）：10分' },
      { title: '抽象的概念・メタファーの解読方法', content: 'N1の評論では、哲学、社会学、認知科学などの専門的・抽象度の高いテーマが好まれます。一見難解な表現も、後続の「つまり」「要するに」などの換言表現や、具体例（「たとえば」）に着目することで、筆者の主張をシンプルに削り出すことができます。' },
      { title: '総合理解（複数文章比較）の得点源化', content: 'AとBの二つの文章を比較する「総合理解」では、「テーマは何か」「AとBのそれぞれの立場（賛成・反対・条件付きか）」を把握する必要があります。余白に「A: 賛成（技術重視）」「B: 慎重（倫理重視）」などとメモをまとめながら読むと、設問の選択肢に惑わされなくなります。' },
    ],
    sectionsEn: [
      { title: 'N1 Reading Complexity & Time Management', content: 'The reading and language knowledge section is 110 minutes total. Leave at least 80 minutes for reading (out of 110 minutes).\n• Medium & Long Passages (Tasks 10-12): 45 mins\n• Integrated & Author Claim Passages (Task 13): 25 mins\n• Information Retrieval (Task 14): 10 mins' },
      { title: 'Deciphering Abstract Concepts & Metaphors', content: 'N1 essays cover specialized topics like sociology, cognitive science, and philosophy. Whenever you hit a dense block, seek out paraphrases ("tsumari", "yosuruni") or practical analogies ("tatoeba") to distill the author\'s main thesis.' },
      { title: 'Conquering the Integrated Debate (Task 13)', content: 'Integrated Reading tasks present two texts on a single topic. Note down a quick table of differences: e.g., "Text A: Pro-technology" vs. "Text B: Cautious (ethical concerns)." This mapping insulates you from confusing choices.' },
    ],
    faq: [
      { q: '何回読んでも抽象文の意味が頭に入ってきません', a: '一度で完璧に理解しようとせず、「主語（誰が）」「述語（どうする）」の骨組みだけを追って1文ずつ読み進めましょう。修飾語（長すぎる装飾表現）を一旦無視することで、文章の骨子が見えやすくなります。' },
    ],
    faqEn: [
      { q: 'No matter how many times I read, abstract sentences do not register.', a: 'Don\'t try to capture everything at once. Focus strictly on the "subject + verb" core of each sentence. Temporarily ignore lengthy modifying clauses to reveal the structural skeleton of the argument.' },
    ],
    demoQuestions: [
      {
        question: '【本文】現代は「情報社会」と呼ばれるが、私たちは「情報」の増大を「知性」の向上と混同してはいないだろうか。情報は受動的に消費されるデータに過ぎず、断片的な事実の集積である。これに対し、知性とは、そうした断片的な情報同士を関係付け、その背後にある普遍的な法則や本質を洞察する能動的な営みである。インターネットの普及により、瞬時に情報を獲得できるようになった今こそ、情報をただ消費する誘惑を退け、立ち止まって深く思考する「遅い知性」の復権が求められている。\n\n【問題】筆者の最も主張したいことは何ですか。',
        choices: [
          'インターネットの普及により、人々の知性はかつてないほど向上した。',
          '溢れる情報を素早く処理し、効率的に消費する能力を高めるべきだ。',
          '情報の多さに惑わされず、情報の本質を洞察し思考する知性を回復すべきだ。',
          '情報と知性は同じものであるため、情報の収集に努めるべきである。'
        ],
        answers: ['情報の多さに惑わされず、情報の本質を洞察し思考する知性を回復すべきだ。'],
        explanation: {
          ja: '筆者は「情報」と「知性」を対比させ、情報が増えても知性が向上するわけではないと指摘しています。そして最後の部分で「情報をただ消費する誘惑を退け、立ち止まって深く思考する『遅い知性』の復権が求められている」と述べており、これが筆者の最大の主張です。',
          en: 'The author contrasts "information" (passive consumption of facts) with "intelligence" (active insight and mapping). The main argument is captured in the final call to action: "情報をただ消費する誘惑を退け、立ち止まって深く思考する『遅い知性』の復権が求められている" (We must resist the temptation of mere consumption and restore a slow, deep-thinking intelligence).'
        }
      },
      {
        question: '【本文】「言葉は、思考を盛る器である」とよく言われる。しかし、言葉という器は、単に中身（思考）を静かに保持するだけのものではない。器の形状や材質そのものが、中に注がれる液体の形を規定し、その味わいさえも変えてしまうように、私たちがどのような言葉を選択するかによって、思考の枠組みそのものが変容を被るのである。したがって、「まず思考があり、それを言葉で表現する」という一方向的な理解は不十分であり、むしろ言葉によって思考が紡ぎ出される双方向的なダイナミズムに着目すべきである。\n\n【問題】本文の論旨に最も近い記述はどれですか。',
        choices: [
          '思考は言葉に先行するため、言葉の選択自体には大した意味はない。',
          '言葉は思考をそのまま正確に映し出すための透明な器にすぎない。',
          '選択する言葉の枠組み自体が、私たちの思考のあり方を規定している。',
          '言葉と思考は全く別の独立した概念であり、相互作用は存在しない。'
        ],
        answers: ['選択する言葉の枠組み自体が、私たちの思考のあり方を規定している。'],
        explanation: {
          ja: '筆者は「器の形状や材質そのものが...味わいさえも変えてしまうように、私たちがどのような言葉を選択するかによって、思考の枠組みそのものが変容を被る」と述べています。これは言葉が思考のあり方を規定していることを意味します。',
          en: 'The author uses the metaphor of a vessel shaping the liquid inside to argue that the words we choose physically shape the framework of our thoughts: "どのような言葉を選択するかによって、思考の枠組みそのものが変容を被る" (Depending on which words we select, the very framework of our thoughts undergoes transformation).'
        }
      },
      {
        question: '【本文】\nテキストA（AIによる創作活動）：生成AIの発展により、音楽や絵画の分野で人間と見分けがつかない作品が瞬時に生み出されている。この現象は、従来人間固有の聖域と信じられてきた「創造性」の正体が、実は既存データの高度な確率的組み合わせに過ぎなかったことを露呈した。AIの台頭は、人間を模倣から解放し、真の創造的ブレイクスルーの起点となるだろう。\nテキストB（人間の身体性と創作）：どれほどAIが精緻な作品を出力しようとも、それは過去の記号の計算処理の結果に過ぎない。人間の創造性は、身体を通じた偶発的な体験や、思い通りにいかない現実との葛藤、傷つきやすさから生まれる。身体を持たないAIに「創作」は不可能であり、AIの作品に触れることは、人間の対話を代替するものではない。\n\n【問題】AIと人間の創造性に関するテキストAとテキストBの立場の対比として、最も適切なものはどれですか。',
        choices: [
          'テキストAはAIが人間の真の創造性を引き出すと歓迎し、テキストBは創造性には身体的・葛藤的プロセスが必要であると主張している。',
          'テキストAはAIによる完全な創造性の終焉を懸念し、テキストBはAIが人間の感情を学習することを期待している。',
          'テキストAは既存データの模倣を無価値とみなし、テキストBはAIの計算処理能力が人間の限界を超えたと認めている。',
          'テキストAは人間の身体性を創作の障害と考え、テキストBは傷つきやすさがAIの開発に不可欠であると指摘している。'
        ],
        answers: ['テキストAはAIが人間の真の創造性を引き出すと歓迎し、テキストBは創造性には身体的・葛藤的プロセスが必要であると主張している。'],
        explanation: {
          ja: 'テキストAはAIが人間を単純な模倣から解放し、新たな創造の起点になると肯定的に捉えています。一方、テキストBは人間の創造性が「身体的な体験や葛藤、傷つきやすさ」に根ざしているとし、AIには真の創作は不可能であると主張しています。',
          en: 'Text A enthusiastically argues that AI frees humans from imitation to unlock true creativity, while Text B asserts that genuine human creativity relies on physical body limits, real-world struggles, and vulnerability, which AI lacks.'
        }
      },
      {
        question: '【本文】「グローバルリーダー育成支援金」申請規定：\n本支援金は、海外の大学・研究機関に3ヶ月以上留学する大学院生を対象とする。申請には、所属研究科長からの推薦状、および語学証明書（TOEFL iBT 100以上、またはIELTS 7.0以上）の提出が必須である。\nただし、以下のいずれかに該当する場合は申請対象外（支給不可）とする。\n① 過去に本支援金または同種の政府系奨学金を受給したことがある者。\n② 留学開始日時点で休学中の者（※留学に伴う休学を除く）。\n③ 年間所得が世帯合計で1,200万円を超える者。ただし、家族内に扶養親族が3名以上いる場合は、1,500万円以下であれば例外的に申請可能とする。\n\n【問題】次の申請希望者のうち、規定に基づいて申請資格があると認められるのは誰ですか。',
        choices: [
          '世帯所得1,300万円で、扶養親族が2名おり、IELTS 7.5の証明書を持つ大学院生。',
          '過去に民間企業の奨学金を受けたことがあり、現在世帯所得が1,000万円で、TOEFL iBT 105を持ち、留学に伴い休学中の大学院生。',
          '所属研究科長の推薦状があり、TOEFL iBT 95の語学証明書を持ち、世帯所得が800万円の大学院生。',
          '過去に本支援金を受給したことがあり、世帯所得が1,100万円で、IELTS 7.0を持つ大学院生。'
        ],
        answers: ['過去に民間企業の奨学金を受けたことがあり、現在世帯所得が1,000万円で、TOEFL iBT 105を持ち、留学に伴い休学中の大学院生。'],
        explanation: {
          ja: '条件を詳細に分析します。1は、扶養親族が2名なので上限は1,200万円となり、1,300万円では対象外です。2は、民間企業の奨学金（政府系奨学金ではない）なので①に抵触せず、世帯所得1,000万円で③以下であり、TOEFL 105で語学条件を満たし、「留学に伴う休学」なので②の例外にあたり、申請可能です。3は、TOEFL 95で100未満なので語学要件を満たしません。4は、過去に本支援金を受給したことがあるため①により対象外です。',
          en: 'Let\'s analyze the options: 1: Income is 13M, but has only 2 dependents (requires 3+ to increase threshold to 15M), so ineligible. 2: Holds TOEFL 105 (meets 100+), received a private (not government) scholarship (meets condition ①), income is 10M (under 12M), and leave of absence is due to study abroad (meets exception ②), so eligible. 3: TOEFL is 95 (under 100 limit), ineligible. 4: Already received this grant before, ineligible.'
        }
      },
      {
        question: '【本文】失われた時間を巻き戻すことはできない。しかし、人間の記憶という不思議な織物は、過ぎ去った出来事を単なる過去の地層に埋もれさせず、現在の意識の中に常に新たな彩りを与えながら編み直し続けている。年老いた者が幼少期の小川のせせらぎを思い出すとき、それは単なる事実の再現ではなく、その後の長い人生の哀歓というスパイスをブレンドされた、全く新しい現在の体験なのである。時間とは物理的な直線ではなく、心という主観的なキャンバスに描かれ続ける多重の点描画にほかならない。\n\n【問題】筆者の「時間」や「記憶」に対する考え方に最も近いものはどれですか。',
        choices: [
          '記憶は時間の経過とともに劣化するため、できるだけ詳細に記録すべきだ。',
          '過去の出来事は完全に固定されており、記憶はそれを再現する function にすぎない。',
          '記憶は人生の経験を経て再解釈され、現在における新たな意味として現れる。',
          '時間は誰にとっても等しく進む物理的な直線であり、主観によって変わることはない。'
        ],
        answers: ['記憶は人生の経験を経て再解釈され、現在における新たな意味として現れる。'],
        explanation: {
          ja: '筆者は「記憶という不思議な織物は、過ぎ去った出来事を...現在の意識の中に常に新たな彩りを与えながら編み直し続けている」「（幼少期の思い出は）単なる事実の再現ではなく、その後の長い人生の哀歓というスパイスをブレンドされた、全く新しい現在の体験」と述べており、記憶が人生経験を経て再解釈され、現在の体験として再生されると考えています。',
          en: 'The author views memory not as a static record, but as a living tapestry rewoven over time: "現在の意識の中に常に新たな彩りを与えながら編み直し続けている" (rewoven continually while giving new coloration inside our present consciousness) based on cumulative life experiences.'
        }
      },
      {
        question: '【本文】\nテキストA（哲学者）：スマートフォンの画面を指でなぞるだけで、世界中の観光地の高精細な映像を手に入れられる時代になった。しかし、現地に身を置き、吹き抜ける乾いた風を肌で感じ、土の匂いを嗅ぎ、自らの足で歩くという「身体的体験」は、いかなるデジタルテクノロジーによっても完全に再現し得ない。人間の精神は、脳内の電気信号だけで完結するものではなく、思い通りにならない物質的世界との「摩擦」を通じて初めて深く耕されるのである。身体を通じた体験を軽視することは、私たちの現実感覚そのものの衰退を招きかねない。\n\nテキストB（情報科学者）：バーチャルリアリティ（VR）技術の極限的な進化は、かつてない体験の民主化をもたらしている。足の不自由な高齢者や、経済的・環境的な理由で移動が困難な人々であっても、VRヘッドセットを通じて宇宙空間や深海、あるいは危険極まりない極地を安全に旅することが可能になった。「本物の体験に劣る」という批判は、現在の過渡的な技術的限界に対する偏見に過ぎない。むしろ、身体的制約から人間の意識を解放し、体験の可能性を無限に拡張することこそが、今後の情報社会が果たすべき真の役割である。\n\n【問題】身体的体験とテクノロジーの関わりに関するテキストAとテキストBの立場について、最も適切な記述はどれですか。',
        choices: [
          'テキストAはデジタルによる現実感覚の衰退を危惧し、テキストBはテクノロジーが身体的制約からの意識の解放と体験の民主化をもたらすと肯定している。',
          'テキストAは身体的体験が不要になると予測し、テキストBはVRの物理的な危険性について警告している。',
          'テキストAはスマートフォンの便利さを全面的に推奨し、テキストBは高齢者の旅行には物理的な移動が不可欠であると主張している。',
          'テキストAは現実世界との「摩擦」を排除すべき障害と考え、テキストBは過渡的な技術のままで開発を停止すべきだと提唱している。'
        ],
        answers: ['テキストAはデジタルによる現実感覚の衰退を危惧し、テキストBはテクノロジーが身体的制約からの意識の解放と体験の民主化をもたらすと肯定している。'],
        explanation: {
          ja: 'テキストAは、現地に身を置く身体的体験がテクノロジーで再現できないとし、それを軽視することは現実感覚の衰退を招くと警戒しています。対してテキストBは、VR技術が身体的制約から人間を解放し、「体験の民主化（誰でも体験可能にすること）」をもたらすと強く肯定しています。',
          en: 'Text A warns against relying on digital screens as it may lead to the decay of our sense of reality ("現実感覚の衰退を招きかねない") by skipping physical "friction" with the material world. Conversely, Text B strongly advocates that virtual reality democratizes experiences ("体験の民主化") and liberates human consciousness from physical/bodily limitations ("身体的制約から人間の意識を解放し").'
        }
      }
    ],
    course: 'jlpt_n1', category: 'reading',
  },
  'jlpt-n1-listening': {
    title: 'JLPT N1 聴解対策 — 「即時応答」と「総合理解」の極意',
    titleEn: 'JLPT N1 Listening Strategy — Advanced Quick Response & Traps',
    desc: 'N1聴解で最も難解な「即時応答」の高度な比喩表現や皮肉、「総合理解」の複数人ディスカッションの攻略テクニックを解説。',
    descEn: 'Master the most complex N1 listening tasks: catch hidden metaphors, subtle ironies in Quick Response, and follow multi-party debates.',
    emoji: '🎧',
    color: '#e74c3c',
    sections: [
      { title: '複数人ディスカッション（総合理解）の変遷追跡', content: '3〜4人の登場人物が会話する「総合理解」はN1聴解の山場です。会話の途中で意見が二転三転するため、タイムライン式にメモを取ることが大切です。最終的に誰がどの意見に落ち着いたのか（A案かB案か、あるいは保留か）の「最終決定の瞬間」を聞き逃さないようにしましょう。' },
      { title: '即時応答（大問4）の「皮肉・遠回しな表現」', content: 'N1の即時応答では、単なる敬語の知識を超えて、「言葉の裏にある話し手の本音（皮肉、やんわりとした拒絶、強い謙遜）」を読み取る能力が試されます。例えば、「よくもまあそんなことが言えたものだ」といった表現に対して、反論するのか謝罪するのかの的確なリアクションを見極めます。' },
      { title: 'NHKラジオニュースや時事問題による速聴特訓', content: 'N1聴解は本番のスピードが早く、語彙の抽象度も極めて高いため、日頃から「NHKニュース」やビジネス系のディスカッションポッドキャストを聴き、メモを取りながら要約する練習を行うことが最強のトレーニングになります。' },
    ],
    sectionsEn: [
      { title: 'Tracking Opinions in Multi-Party Debates (Task 5)', content: 'Integrated Understanding conversations in N1 involve 3 or 4 speakers whose opinions shift dynamically. You must take timeline notes. Focus intensely on the "final decision point" where a speaker aligns with Option A, B, or rejects both.' },
      { title: 'Quick Response (Task 4) Metaphors & Irony', content: 'In N1, this task goes beyond simple grammar rules. It tests your ability to detect double negatives, indirect rejections, and social irony (e.g. "I wonder how you could say such a thing" requires assessing if the proper response is an apology or defense).' },
      { title: 'Advanced Audio Conditioning using NHK News', content: 'N1 listening speeds are high and vocabularies are formal. Regularly listening to NHK Radio News podcasts and trying to write down quick 3-sentence summaries is the absolute best way to build native-level comprehension.' },
    ],
    faq: [
      { q: 'リスニング中、キーワードに引っかかって間違えてしまいます', a: 'N1聴解では「音声中で直接言及された単語」がそのまま正解になることはほぼありません。正解は必ず「別の簡単な言葉に言い換え（パラフレーズ）」されています。聞こえた単語をそのまま選ばず、全体の意図を汲み取ることを意識してください。' },
    ],
    faqEn: [
      { q: 'I always get caught by keyword traps during listening.', a: 'In N1 listening, the correct answer is almost never the exact word spoken in the audio. It is almost always paraphrased into different, simpler terms. Do not reflexively choose the word you heard; instead, focus on the overall intent.' },
    ],
    demoQuestions: [
      {
        question: '【音声の会話】\n会社で、男の社員二人と女の社員一人が、新しい店舗をどこに出店するかについて議論しています。\n\n男A：「新しい店舗の場所だけど、候補地は駅前の商業ビル内（A案）か、駅から徒歩10分のロードサイド（B案）の二つに絞られたね。私は、集客力を考えて、賃料が高くても駅前（A案）にすべきだと思う。」\n女：「確かに駅前は魅力的ですが、私たちのターゲット層はファミリー層です。車での来店が中心になるので、広い駐車場が確保できるロードサイド（B案）の方が、長期的にはリピーターを獲得しやすいのではないでしょうか。」\n男B：「僕も彼女の意見に賛成だな。駅前ビルはスペースが狭く、ファミリー向けの大型商品を並べるのには不向きだ。賃料を抑えて、その分を内装や駐車場の充実に充てた方が賢明だと思う。」\n男A：「なるほど。確かにファミリー向け商品の展示スペースと駐車場は不可欠だね。駅前ビルだと駐車場代もお客様に負担させることになるし...。よし、今回はロードサイド案で進めることにしよう。」\n\n【問題】三人は最終的に出店場所をどのように決定しましたか。',
        choices: [
          '集客力を最優先し、駅前の商業ビル（A案）に決定した。',
          'ターゲット層であるファミリー層の利便性を考慮し、ロードサイド（B案）に決定した。',
          '予算不足のため、今回の新規出店計画自体を中止することにした。',
          '駅前とロードサイドの両方に、規模を縮小して同時出店することにした。'
        ],
        answers: ['ターゲット層であるファミリー層の利便性を考慮し、ロードサイド（B案）に決定した。'],
        explanation: {
          ja: '最初は男Aが「駅前（A案）」を主張していましたが、女と男Bの「ファミリー層が車で来やすいロードサイド（B案）の方が良い」「広い駐車場と展示スペースが必要」という意見に納得し、最終的に「ロードサイド案で進める」と合意しました。',
          en: 'Initially, speaker A supported the train station option (A), but speakers B and C successfully argued for the roadside option (B) based on family-car convenience and larger displays, which speaker A ultimately agreed to.'
        }
      },
      {
        question: '【音声の問い】\n「あそこまで言われては、私も引き下がるわけにはいかないな。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'ええ、ここは一度妥協して、相手の出方を見ましょう。',
          'ええ、あなたのプライドにかけても、徹底的に戦うべきです。',
          'いえ、相手もあきらめて引き下がると思いますよ。',
          'そうですね、すぐに謝罪のメールを送りましょう。'
        ],
        answers: ['ええ、あなたのプライドにかけても、徹底的に戦うべきです。'],
        explanation: {
          ja: '「引き下がるわけにはいかない（絶対に引かない、戦う）」という強い決意の発話に対し、「ええ、あなたのプライドにかけても、徹底的に戦うべきです」と同調・鼓舞するのが最も自然な応答です。',
          en: 'The speaker asserts: "引き下がるわけにはいかない" (I cannot back down/retreat after they said that much). Replying with encouragement like "ええ、あなたのプライドにかけても、徹底的に戦うべきです" (Yes, even if it is for your pride, you should fight it out) matches perfectly.'
        }
      },
      {
        question: '【音声の問い】\n「このプロジェクト、彼の協力なしには頓挫（とんざ）していたところだよ。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          '本当ですね。彼が手伝ってくれなくて本当に困りましたね。',
          '本当ですね。彼のおかげで、なんとか成功させることができました。',
          'いいえ、彼が協力したからこそ、計画が失敗したんですよ。',
          'そうですね、彼の協力があっても頓挫するでしょう。'
        ],
        answers: ['本当ですね。彼のおかげで、なんとか成功させることができました。'],
        explanation: {
          ja: '「彼の協力なしには頓挫していたところだ（＝彼の協力があったからこそ、頓挫せずに済んだ）」という感謝・安堵の表現に対し、「本当ですね。彼のおかげで、なんとか成功させることができました」と同意するのが正解です。',
          en: 'The idiom "〜なしには頓挫していたところだ" means "without his help, the project would have collapsed" (implying his help saved it). The matching response is "本当ですね。彼のおかげで、なんとか成功させることができました" (Indeed. Thanks to him, we managed to make it a success).'
        }
      },
      {
        question: '【音声の問い】\n「鈴木君、今日の発表、実実に事だったよ。一目を置かざるを得ないね。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'いえ、まだまだ未熟ですので、今後ともご指導お願いいたします。',
          'はい、皆さんのおかげで、私が一目を置いてあげました。',
          '本当に申し訳ありません。次はこのような失敗はいたしません。',
          'ええ、私にとっても、鈴木君は実に見事な発表でした。'
        ],
        answers: ['いえ、まだまだ未熟ですので、今後ともご指導お願いいたします。'],
        explanation: {
          ja: '目上の者からの絶賛（見事だった、一目を置く＝実力を認める）に対し、鈴木君自身の立場として謙虚に「いえ、まだまだ未熟ですので、今後ともご指導お願いいたします」と返すのが完璧な日本的コミュニケーションです。選択肢2の「置いてあげました」は尊大な表現で不適切です。',
          en: 'Receiving high praise ("一目を置かざるを得ない" - I must take my hat off to you / recognize your superior performance), the speaker must respond humbly with "いえ、まだまだ未熟ですので、今後ともご指導お願いいたします" (No, I am still inexperienced, so please continue to guide me).'
        }
      },
      {
        question: '【音声の問い】\n「あの、課長、この案件ですが、私に一任（いちにん）していただけないでしょうか。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'そうか、では私がすべての責任を持って決定するよ。',
          'よし、鈴木君の判断力に期待して、すべて任せることにしよう。',
          'いや、誰も君に責任を押し付けたりはしないよ。',
          'そうね、二人で相談して決めましょう。'
        ],
        answers: ['よし、鈴木君の判断力に期待して、すべて任せることにしよう。'],
        explanation: {
          ja: '「私に一任（すべてを任せる）していただけないでしょうか」という部下の申し出に対し、上司として「よし、鈴木君の判断力に期待して、すべて任せることにしよう」と承諾するのが正しいやり取りです。',
          en: 'The subordinate asks "私に一任していただけないでしょうか" (Could you leave this matter entirely to me?). The manager accepts with "よし、鈴木君の判断力に期待して、すべて任せることにしよう" (Alright, counting on your judgment, I will leave everything to you).'
        }
      }
    ],
    course: 'jlpt_n1', category: 'listening',
  },
  'jlpt-n1-kanji': {
    title: 'JLPT N1 漢字完全攻略ガイド — 必須の800字一覧・練習問題',
    titleEn: 'JLPT N1 Kanji Complete Guide — List of 800 Essential Kanji & Quiz',
    desc: 'JLPT N1合格に必須の難関漢字800文字（累積2,000字）を徹底解説。音読み・訓読み、難読熟語、無料練習クイズ。',
    descEn: 'Master all 800 essential advanced Kanji for the JLPT N1 exam. Learn their readings, meanings, with free interactive practice quizzes.',
    emoji: '⛩️',
    color: '#e67e22',
    sections: [
      { title: 'JLPT N1の漢字とは？', content: 'JLPT N1レベルでは、N2までの約1,200字に加えて、新しく約800文字の難関漢字を覚える必要があります（合計で約2,000文字以上）。これらは、新聞の論説、各種白書、高度なビジネス文書、専門的な文学作品で多用される最上級の漢字です。部首構成や、書き言葉特有の熟語（漢語）への深い理解がスコアを左右します。' },
      { title: '1. 学術・専門分野・行政に関する漢字', content: '社会的な公文書や学術論文、報道でよく見かける漢字です。\n• 擁（よう）、凝（ぎょう）、顕（けん）、覇（は）、融（ゆう）、慶（けい）\n例：擁護（ようご）、凝縮（ぎょうしゅく）、顕著（けんちょ）、制覇（せいは）、融合（ゆうごう）' },
      { title: '2. 高度な人間活動や状態に関する漢字', content: '人間の心理、複雑な動作、または特定の状況を描写する漢字です。\n• 欺（あざむ/ぎ）、拒（こば/きょ）、誓（ちか/せい）、虐（ぎゃく）、侮（あなど/ぶ）\n例：欺く（あざむく）、拒む（こばむ）、誓う（ちかう）、虐待（ぎゃくたい）、侮る（あなどる）' },
      { title: '3. 自然・宇宙・物理・哲学に関する漢字', content: '抽象的概念や、科学的な法則を記述する漢字です。\n• 漠（ばく）、概（がい）、偏（へん）、瞬（しゅん）\n例：漠然（ばくぜん）、概念（がいねん）、偏見（へんきえん ➔ へんけん）、一瞬（いっしゅん）' },
    ],
    sectionsEn: [
      { title: 'What is JLPT N1 Kanji?', content: 'For the JLPT N1 level, you need to learn 800 new advanced Kanji in addition to the 1,200 characters from lower levels, making a total of 2,000+ characters. These are highly academic, professional, and literary characters seen in newspaper editorials, legal files, literature, and specialized fields.' },
      { title: '1. Kanji for Academic, Administrative, and Professional Fields', content: 'Characters frequently found in official documents, research papers, and news reports.\n• 擁 (defend/advocate), 凝 (congeal/freeze), 顕 (clear/reveal), 覇 (hegemony/lord), 融 (melt/finance), 慶 (celebrate).\nExamples: 擁護 (yougo - advocacy/protection), 凝縮 (gyoushuku - condensation), 顕著 (kencho - remarkable/notable), 融合 (yuugou - fusion).' },
      { title: '2. Kanji for Advanced Human Actions and Mental States', content: 'Characters representing complex physical actions, psychological states, and social concepts.\n• 欺 (deceive), 拒 (refuse/deny), 誓 (vow/swear), 虐 (oppress/cruel), 侮 (despise/scorn).\nExamples: 欺く (azamuku - to deceive), 拒む (kobamu - to refuse/reject), 誓う (chikau - to swear/vow), 侮る (anadoru - to despise).' },
      { title: '3. Kanji for Environment, Physics, and Philosophy', content: 'Characters describing natural laws, environmental states, and philosophical concepts.\n• 漠 (desert/vague), 概 (outline), 偏 (biased/slanted), 瞬 (blink/instant).\nExamples: 漠然 (bakuzen - vague/obscure), 概念 (gainen - concept), 偏見 (henken - prejudice), 一瞬 (isshun - an instant).' },
    ],
    faq: [
      { q: 'N1の漢字は数が多すぎてどう覚えればよいですか？', a: '漢字を1文字ずつ覚えるのは非効率的です。N1で頻出する二字熟語（例：擁護、凝縮、顕著）をセットで覚え、その単語がどのような文脈（例：人権を擁護する、才能が顕著に現れる）で使われているかを覚えるのが最短ルートです。' },
      { q: '漢字の読み替え問題で点数が取れません', a: 'N1では「熟語の音読みの例外（重箱読み・湯桶読み）」や「特別な訓読み（例：侮る、拒む、強いる）」がよく出題されます。Project Eagleの漢字Morphクイズ等で、変則的な読みを視覚的に整理しながらトレーニングしましょう。' },
    ],
    faqEn: [
      { q: 'How can I memorize such a large number of N1 Kanji?', a: 'Memorizing characters in isolation is highly inefficient. Learn them in essential compound words (e.g. 擁護, 凝縮, 顕著) and memorize their surrounding context (e.g., "to advocate for human rights = 人権を擁護する").' },
      { q: 'I always fail reading comprehension/phonetic mapping questions.', a: 'N1 tests irregular readings and specific verb訓読み (e.g., 侮る, 拒む, 強いる). Use Project Eagle\'s Kanji Morph quizzes to visually organize and train irregular pronunciations.' },
    ],
    demoQuestions: [
      {
        question: '人権を ＿＿＿＿＿ するための活動が行われている。',
        choices: ['擁護（ようご）', '擁護（ようごう）', '獲得（かくとく）', '擁護（ようこ）'],
        answers: ['擁護（ようご）'],
        explanation: {
          ja: '「擁護（ようご）」は、侵害されないように守り助けることを意味します。',
          en: '"擁護" (yougo) means to protect, defend, or advocate for human rights.'
        }
      },
      {
        question: '彼の才能は、この分野で ＿＿＿＿＿ に現れている。',
        choices: ['顕著（けんちょ）', '顕著（げんちょ）', '顕著（けんちょく）', '顕著（けんじょ）'],
        answers: ['顕著（けんちょ）'],
        explanation: {
          ja: '「顕著（けんちょ）」は、際立って目立つ様子を表します（意味：Remarkable / Notable）。',
          en: '"顕著" (kencho) means remarkable, highly visible, or notable.'
        }
      },
      {
        question: 'どんな困難があろうとも、真実を ＿＿＿＿＿ 抜く。',
        choices: ['貫き（つらぬき）', '欺き（あざむき）', '拒み（こばみ）', '侮り（あなどり）'],
        answers: ['貫き（つらぬき）'],
        explanation: {
          ja: '「貫く（つらぬく）」は、最後まで意志や方針を通す（貫き抜く）という意味です。',
          en: "\"貫く\" (tsuranuku) means to pierce through or carry out one\'s belief/truth until the end."
        }
      },
      {
        question: '事件の全容を ＿＿＿＿＿ するための捜査が進められている。',
        choices: ['解明（かいめい）', '解盟（かいめい）', '介明（かいめい）', '改明（かいめい）'],
        answers: ['解明（かいめい）'],
        explanation: {
          ja: '「解明（かいめい）」は、はっきりしない物事の真相や事実を明らかにすることを意味します。',
          en: '"解明" (kaimei) means clarification, deciphering, or solving a mystery/case.'
        }
      },
      {
        question: '彼女の ＿＿＿＿＿ な態度に、周囲は困惑した。',
        choices: ['傲慢（ごうまん）', '傲漫（ごうまん）', '豪慢（ごうまん）', '合慢（ごうまん）'],
        answers: ['傲慢（ごうまん）'],
        explanation: {
          ja: '「傲慢（ごうまん）」は、おごり高ぶって人を見下す態度や様子（意味：Arrogance / Haughtiness）を表します。',
          en: '"傲慢" (gouman) means arrogant, haughty, or insolent.'
        }
      }
    ],
    course: 'jlpt_n1', category: 'kanji',
  },
  'jlpt-n1-vocab': {
    title: 'JLPT N1 必須単語・語彙マスターガイド — 難関四字熟語・慣用表現とクイズ',
    titleEn: 'JLPT N1 Vocabulary Guide — Advanced Idioms & Metaphors & Quiz',
    desc: 'JLPT N1合格に必要な最重要語彙を解説。時事ニュースで頻出する抽象概念語、難関四字熟語や慣用句、無料練習問題。',
    descEn: 'Master core N1 vocabulary, advanced four-character idioms (四字熟語), and complex metaphors with free interactive practice quizzes.',
    emoji: '💬',
    color: '#2ecc71',
    sections: [
      { title: 'JLPT N1語彙の全体像', content: 'JLPT N1の合格に必要な語彙数は約10,000語以上です。N2の約6,000語から爆発的に増加し、新聞の論説、各種白書、ビジネスの契約書、学術論文、古典的表現を含む小説など、ありとあらゆる文脈から出題されます。「高度な抽象漢語」「時事ニュース用語」「四字熟語」「慣用句」の四位一体の学習が必要です。' },
      { title: '1. 最難関！スコアアップに直結する「四字熟語」', content: 'N1の文字・語彙セクションで非常に好まれる四字熟語です。意味と文脈での正確な使い方を抑えましょう。\n• 臨機応変（りんきおうへん）：状況に応じて、適切な対応をとること（例：臨機応変に対応する）\n• 本末転倒（ほんまつてんとう）：物事の根本的なことと、枝葉末節のことを取り違えること（例：安さを求めて遠出するのは本末転倒だ）\n• 一長一短（いっちょういったん）：長所もあるが短所もあること（例：どの方法にも一長一短がある）\n• 以心伝心（いしんでんしん）：言葉を使わずに、互いの心と心で通じ合うこと（例：私たちは以心伝心の仲だ）' },
      { title: '2. 表現力を豊かにする「慣用句・比喩表現」', content: '日本語特有の比喩や身体の一部を使った重要表現です。\n• 腑に落ちない（ふにおちない）：いくら考えても納得がいかない様子（例：彼の一言がどうにも腑に落ちない）\n• 一目を置く（いちもくをおく）：相手の実力を認め、敬意を払うこと（例：社長も彼女の実力には一目を置いている）\n• 匙を投げる（さじをなげる）：見込みがないと諦めて、手を引くこと（例：医師も治療に匙を投げた）\n• 耳を疑う（みみをうたがう）：信じられないような話を聞いて驚くこと（例：そのニュースを聞いて耳を疑った）' },
      { title: '3. 論説文で必須の「高度な抽象漢語」', content: '思考力や社会的・哲学的な概念を記述するための書き言葉です。\n• 懸念（けねん）：先行きに対する心配（例：景気の悪化が懸念される）\n• 把握（はあく）：内容や状況を正しく理解すること（例：現状を正確に把握する）\n• 妥協（だきょう）：互いに譲り合って解決すること（例：安易に妥協しない）\n• 葛藤（かっとう）：相反する感情で悩むこと（例：心の中で激しい葛藤がある）' },
    ],
    sectionsEn: [
      { title: 'Overview of N1 Vocabulary', content: 'Passing JLPT N1 requires over 10,000 words—nearly doubling the N2 load. Content spans newspapers, administrative white papers, business treaties, and classical literature. Success hinges on mastering advanced abstract vocabulary, formal news terms, four-character idioms (四字熟語), and figurative idioms.' },
      { title: '1. The Crucial "Four-Character Idioms" (四字熟語)', content: 'Highly favored in the N1 exam. Memorize not just meaning, but appropriate usage contexts:\n• 臨機応変 (rinkiouhen - adaptability): Adapting flexibly to changing circumstances.\n• 本末転倒 (honmatsutentou - mistaking cause and effect): Putting the cart before the horse.\n• 一長一短 (itchouittan - double-edged sword): Having both merits and demerits.' },
      { title: '2. Expressive "Idiomatic Metaphors" (慣用表現)', content: 'Traditional Japanese idioms, often referencing body parts:\n• 腑に落ちない (funi ochinai): Hard to swallow / Doesn\'t make sense.\n• 一目を置く (ichimoku o oku): To take one\'s hat off to someone / Recognize their superior skill.\n• 匙を投げる (saji o nageru): To give up / Throw in the towel.' },
      { title: '3. Highly Abstract "Sino-Japanese Words" (漢語)', content: 'Philosophical, logical, and formal terms necessary for N1 reading:\n• 懸念 (kenen - anxiety/concern), 把握 (haoku - grasp/understanding), 妥協 (dakyou - compromise), 葛藤 (kattou - inner conflict/struggle).' },
    ],
    faq: [
      { q: 'N1の語彙10,000語はどう覚えれば良いですか？', a: '単純な単語リストの暗記は限界があります。新聞のコラム（天声人語など）を読んだり、Project Eagleの実践的な長文問題の文脈の中で「あ、この単語はここで使われるんだ」という『文脈との結びつき』を作るのが最良の暗記法です。' },
      { q: '四字熟語や慣用句は試験にどれくらい出ますか？', a: '大問1（読み）や大問2（文脈規定）、大問3（類義語）でほぼ毎回狙撃されます。特に、日常的に日本人が「格調高い表現」として使う表現ばかりなので、合格後のビジネスシーンや日本社会への適応においても極めて役立ちます。' },
    ],
    faqEn: [
      { q: 'How can I memorize 10,000+ N1 vocabulary words?', a: 'Simple rote memorization of lists will fail. The best way is reading high-level articles (e.g., newspaper columns) and encountering words in their natural environment. Associate them directly with contexts.' },
      { q: 'Are four-character idioms (四字熟語) heavily tested?', a: 'Yes! They appear regularly in Reading, Vocabulary, and Usage tasks. Moreover, since native speakers use these to express refined thoughts, mastering them dramatically elevates your professional Japanese communication.' },
    ],
    demoQuestions: [
      {
        question: '彼の説明はどうしても ＿＿＿＿＿ 。',
        choices: ['腑に落ちない', '匙を投げる', '一目を置く', '耳を疑う'],
        answers: ['腑に落ちない'],
        explanation: {
          ja: '「腑に落ちない（ふにおちない）」は、いくら考えても納得がいかないという意味です。',
          en: "\"腑に落ちない\" means \"hard to swallow\" or \"does not make sense/satisfy one\'s reason\""
        }
      },
      {
        question: '状況に合わせて ＿＿＿＿＿ に対応することが求められる。',
        choices: ['臨機応変', '本末転倒', '一長一短', '以心伝心'],
        answers: ['臨機応変'],
        explanation: {
          ja: '「臨機応変（りんきおうへん）」は、その場の状況に柔軟に対応することを意味します。',
          en: '"臨機応変" (rinkiouhen) represents acting adaptively or flexibly depending on the situation.'
        }
      },
      {
        question: '将来に対する ＿＿＿＿＿ が高まっている。',
        choices: ['懸念', '妥協', '葛藤', '把握'],
        answers: ['懸念'],
        explanation: {
          ja: '「懸念（けねん）」は、先行きを心配し、不安に思うことを意味する高度な漢語です。',
          en: '"懸念" (kenen) is an advanced Sino-Japanese word representing concern, anxiety, or worry.'
        }
      },
      {
        question: '彼は ＿＿＿＿＿ の速さで頭角を現した。',
        choices: ['破竹の勢い', '絵に描いた餅', '水に流す', '身を粉にする'],
        answers: ['破竹の勢い'],
        explanation: {
          ja: '「破竹の勢い（はちくのいきおい）」は、勢いが猛烈でとどめがたい様子を意味する慣用句です。',
          en: '"破竹の勢い" (hachiku no ikioi) is an idiom meaning "with irresistible force" or "unstoppable momentum".'
        }
      },
      {
        question: '交渉（こうしょう）はついに ＿＿＿＿＿ に乗り上げた。',
        choices: ['暗礁（あんしょう）', '大破（たいは）', '妥協（だきょう）', '把握（はあく）'],
        answers: ['暗礁（あんしょう）'],
        explanation: {
          ja: '「暗礁に乗り上げる（あんしょうにのりあげる）」は、予期せぬ困難が生じて物事の進行が妨げられる状態を意味する慣用句です。',
          en: '"暗礁に乗り上げる" (anshou ni noriageru) means "to run aground on a reef" (to hit a deadlock/unexpected obstacle).'
        }
      }
    ],
    course: 'jlpt_n1', category: 'vocabulary',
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

export default function N1GuidePage() {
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
              ? 'Complement your online practice with the official JLPT N1 exam book. Real test format questions to prepare you for exam day! ★★★★★'
              : 'オンライン学習と公式問題集を併用して合格率UP！本番と同じ形式で力試しできます。★★★★★'}
          </p>
          <a 
            href="https://www.amazon.com/Japanese-Lauguage-Proficiency-Examination-Questions/dp/4893588214?&linkCode=ll2&tag=soya0d-20&linkId=db51c4a1eb1d8cfed1cfb442b109e25b&language=en_US&ref_=as_li_ss_tl"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#FF9900', color: '#111', padding: '12px 28px', borderRadius: '12px', fontWeight: '800', fontSize: '0.95rem', textDecoration: 'none', transition: 'transform 0.2s' }}
            onMouseOver={e => e.target.style.transform = 'scale(1.03)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          >
            {isEn ? "View 'JLPT N1 Official Book' on Amazon 📖" : "Amazonで『JLPT N1公式問題集』を見る 📖"}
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
