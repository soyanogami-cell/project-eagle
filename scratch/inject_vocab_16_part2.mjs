import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 25の超高難度熟語の語彙クイズデータ（25問）
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_fend_for_oneself_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fend for oneself",
    "options": ["fend for oneself", "gain the upper hand", "bide one's time", "pull strings"],
    "correct": "fend for oneself",
    "meaning": "自力で生きていく、自活する、自分の力でやっていく",
    "sentences": [
      {
        "en": "When their parents went on a business trip for a month, the teenagers had to learn to fend for themselves in terms of cooking and cleaning.",
        "ja": "両親が1ヶ月間の出張に行った際、ティーンエイジャーの子供たちは料理や掃除に関して自力でやっていく（自活する）ことを学ばなければならなかった。"
      }
    ],
    "hint": {
      "en": "To look after oneself without help from others; to be self-reliant.",
      "ja": "他人の助けなしに自分の面倒を見ること。自立すること。"
    },
    "explanation": "【正解】fend for oneself\n\n【日本語解説】\n「fend for oneself」は「自力で生きていく、自活する、自分の力でやっていく」という意味の熟語です。他人の支援や保護がない厳しい環境で、自分で料理や生計を立てるニュアンスで使われます。\n\n【英語解説】\n'Fend for oneself' means to look after oneself without help from others; to be self-reliant.",
    "advice": {
      "mika": {
        "en": "Hi! 'Fend for oneself' is a very practical idiom. When you grow up and leave home, you are finally fending for yourself! In sentences, the reflexive pronoun changes depending on the subject (e.g., 'myself', 'themselves').",
        "ja": "こんにちは！'fend for oneself' はとても実用的な熟語です。成長して実家を出るとき、あなたはついに自力でやっていく（自活する）ことになります！文の中では、主語に応じて再帰代名詞の部分（myselfやthemselvesなど）が変化しますよ。"
      },
      "haruka": {
        "en": "Hello. In socio-economic analyses, this phrase is used to describe vulnerable populations left to survive without government aid (e.g., 'left to fend for themselves'). It highlights themes of independence and struggle.",
        "ja": "皆さんこんにちは。社会経済の分析において、このフレーズは政府の援助なしに生存を余営業される脆弱な人々の境遇を表現する際によく使われます（例：「自力で生きていくことを余儀なくされる」）。自立や葛藤といったテーマを浮き彫りにします。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_gain_the_upper_hand_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "gain the upper hand",
    "options": ["gain the upper hand", "fend for oneself", "skirt around the issue", "play second fiddle to"],
    "correct": "gain the upper hand",
    "meaning": "優位に立つ、支配力を得る、主導権を握る",
    "sentences": [
      {
        "en": "After hours of intense negotiation, the union leaders finally managed to gain the upper hand over the management.",
        "ja": "何時間にも及ぶ激しい交渉の末、労働組合の指導者たちはついに経営陣に対して優位に立つ（主導権を握る）ことに成功した。"
      }
    ],
    "hint": {
      "en": "To win an advantage or get a position of control or influence over someone.",
      "ja": "誰かに対して有利な立場に立つこと、または支配力や影響力のある地位を獲得すること。"
    },
    "explanation": "【正解】gain the upper hand\n\n【日本語解説】\n「gain the upper hand」は「優位に立つ、支配力を得る、主導権を握る」という意味の熟語です。交渉や戦闘、競争などのパワーバランスが有利に傾く状態を表します。\n\n【英語解説】\n'Gain the upper hand' means to win an advantage or get a position of control or influence over someone.",
    "advice": {
      "mika": {
        "en": "Hi! 'Gain the upper hand' is a great idiom for battles, sports, or business negotiations. It literally paints a picture of placing your hand on top of someone else's in a game of control!",
        "ja": "こんにちは！'gain the upper hand' は、戦い、スポーツ、あるいはビジネス交渉において素晴らしい熟語です。支配権を争うゲームにおいて、相手の手の上に自分の手を重ねるような様子を文字通り描いています！"
      },
      "haruka": {
        "en": "Hello everyone. A very common professional collocation is 'gain the upper hand in the market' or 'gain the upper hand in negotiations'. It denotes a decisive shift in power dynamics.",
        "ja": "皆さんこんにちは。ビジネスでよく使われるコロケーションは、「市場で優位に立つ」や「交渉で主導権を握る」です。パワーダイナミクスの決定的なシフトを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bring_to_a_halt_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bring to a halt",
    "options": ["bring to a halt", "nip in the bud", "weather the storm", "leave no stone unturned"],
    "correct": "bring to a halt",
    "meaning": "停止させる、終わらせる、休止させる",
    "sentences": [
      {
        "en": "The massive power outage managed to bring the city's entire subway network to a halt during the busy morning rush hour.",
        "ja": "大規模な停電は、忙しい朝のラッシュアワー時に、市全体の地下鉄ネットワークを停止させる（麻痺させる）に至った。"
      }
    ],
    "hint": {
      "en": "To cause something to stop completely and suddenly.",
      "ja": "何かの進行を、突然かつ完全にストップさせること。"
    },
    "explanation": "【正解】bring to a halt\n\n【日本語解説】\n「bring to a halt」は「停止させる、ストップさせる」という意味の熟語です。電車、工場、あるいは国家プロジェクトなどの活動を完全にストップさせる文脈で好まれます。\n\n【英語解説】\n'Bring to a halt' means to cause something to stop completely and suddenly.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bring to a halt' is a dramatic and formal way of saying 'stop'. You'll often see it written as 'bring the project to a halt' or 'bring production to a halt'. It sounds much more professional than just 'stop'!",
        "ja": "こんにちは！'bring to a halt' は、単に 'stop' と言うのをドラマチックかつフォーマルにした表現です。「プロジェクトを停止させる」や「生産をストップさせる」のように書かれているのをよく見にします。単に 'stop' と言うよりも遥かにプロフェッショナルに聞こえますよ！"
      },
      "haruka": {
        "en": "Hello. In formal writing and journalism, 'bring to a grinding halt' is a common and expressive variation. It highlights a painful or abrupt cessation of activity. This is highly useful for Eiken essay compositions.",
        "ja": "皆さんこんにちは。公式な文章やジャーナリズムでは、「ガタガタと完全に停止する（bring to a grinding halt）」という表現力豊かなバリエーションがよく使われます。活動の痛みを伴う、あるいは突然の停止を浮き彫りにします。英検の英作文において極めて有用です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_draw_the_line_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "draw the line",
    "options": ["draw the line", "make a clean breast of", "curry favor with", "throw cold water on"],
    "correct": "draw the line",
    "meaning": "一線を画す、限界を設ける、許容範囲を決める",
    "sentences": [
      {
        "en": "While the manager supports flexible working hours, she had to draw the line when employees began arriving after noon without notice.",
        "ja": "マネージャーは柔軟な勤務体系を支持しているものの、従業員たちが無断で正午過ぎに到着し始めたときには、限界を設け（一線を画さ）なければならなかった。"
      }
    ],
    "hint": {
      "en": "To set a limit on what you will allow or do; to establish a boundary.",
      "ja": "自分が許可することや行うことに対して限界を設けること。境界線を確立すること。"
    },
    "explanation": "【正解】draw the line\n\n【日本語解説】\n「draw the line」は「一線を画す、限界を設ける、許容範囲を決める」という意味の熟語です。「ここまでは許すがこれ以上はダメだ」という境界を明確にする文脈で使われます。\n\n【英語解説】\n'Draw the line' means to set a limit on what you will allow or do; to establish a boundary.",
    "advice": {
      "mika": {
        "en": "Hi! 'Draw the line' means deciding where 'acceptable' ends and 'unacceptable' begins. For example, 'I don't mind lending friends money, but I draw the line at lending them my car!'",
        "ja": "こんにちは！'draw the line' は、「許容できること」と「許容できないこと」の境界線を決めることを意味します。例えば、「友達にお金を貸すのは構わないけれど、車を貸すとなると話は別（一線を画す）だ！」のように使います。"
      },
      "haruka": {
        "en": "Hello everyone. In ethical and legal contexts, 'draw the line' refers to defining boundaries between lawful actions and misconduct. It represents a strict policy of non-compromise beyond a certain point.",
        "ja": "皆さんこんにちは。倫理的あるいは法律的な文脈において、'draw the line' は合法的な行為と不正行為の間の境界を定義することを指します。ある特定のポイントを超えたら絶対に妥協しないという厳格な方針を表しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_make_a_clean_breast_of_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "make a clean breast of",
    "options": ["make a clean breast of", "gain the upper hand", "draw the line", "read between the lines"],
    "correct": "make a clean breast of",
    "meaning": "白状する、すべてを打ち明ける、胸の内をすっかり明かす",
    "sentences": [
      {
        "en": "Unable to bear the overwhelming guilt any longer, the suspect finally decided to make a clean breast of the entire plot to the police.",
        "ja": "圧倒的な罪悪感にこれ以上耐えられなくなり、容疑者はついに計画のすべてを警察に白状する（打ち明ける）ことを決意した。"
      }
    ],
    "hint": {
      "en": "To confess completely and clear one's conscience about a wrongdoing or secret.",
      "ja": "不正行為や秘密について完全に告白し、自らの良心をすっきりさせること。"
    },
    "explanation": "【正解】make a clean breast of\n\n【日本語解説】\n「make a clean breast of」は「白状する、すべてを打ち明ける、すっかり明かす」という意味の熟語です。罪悪感に耐えかねて、隠していた悪事の全貌を告白する文脈で使われます。\n\n【英語解説】\n'Make a clean breast of' means to confess completely and clear one's conscience about a wrongdoing or secret.",
    "advice": {
      "mika": {
        "en": "Hi! 'Make a clean breast of' is an old-fashioned but highly intellectual idiom. 'Breast' historically represented the heart or conscience. So making it clean means clearing your chest of all heavy secrets!",
        "ja": "こんにちは！'make a clean breast of' は古風ですが非常に知的な熟語です。「胸（breast）」は歴史的に心や良心を象徴していました。したがって、そこをクリーンにするということは、胸の中の重い秘密をすべて吐き出す（白状する）ことを意味します！"
      },
      "haruka": {
        "en": "Hello. In legal thrillers, autobiographies, or moral plays, 'make a clean breast of it' is a pivotal moment of redemption. It marks the transition from concealment to complete truthfulness.",
        "ja": "皆さんこんにちは。法律のサスペンスや自叙伝、道徳的な劇において、'make a clean breast of it' は罪滅ぼしの極めて重要な瞬間です。隠蔽から完全な誠実さへの移行を意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_skirt_around_the_issue_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "skirt around the issue",
    "options": ["skirt around the issue", "fend for oneself", "read between the lines", "bite the bullet"],
    "correct": "skirt around the issue",
    "meaning": "問題を回避する、核心を避ける、はぐらかす",
    "sentences": [
      {
        "en": "During the press conference, the spokesperson continuously skirted around the issue of potential layoffs, focusing instead on profit numbers.",
        "ja": "記者会見中、広報担当者は潜在的な一時解雇（レイオフ）の問題を執拗に回避し、代わりに利益の数字に焦点を当て続けた。"
      }
    ],
    "hint": {
      "en": "To avoid talking about the main topic directly; to dodge the core question.",
      "ja": "主要なトピックについて直接話すことを避けること。核心的な質問をはぐらかすこと。"
    },
    "explanation": "【正解】skirt around the issue\n\n【日本語解説】\n「skirt around the issue」は「問題を回避する、核心を避ける、はぐらかす」という意味の熟語です。不快な質問や議論を呼ぶトピックに対し、言葉巧みにその外周を回り続けてごまかす行為を批判的に述べます。\n\n【英語解説】\n'Skirt around the issue' means to avoid talking about the main topic directly; to dodge the core question.",
    "advice": {
      "mika": {
        "en": "Hi! 'Skirt around the issue' comes from the noun 'skirt' (the outer edge of a dress). So, it literally means walking around the edges of a problem without ever stepping into the middle to solve it!",
        "ja": "こんにちは！'skirt around the issue' は名詞の「スカート（服の裾、外縁）」に由来します。ですから、問題の真ん中に足を踏み入れて解決しようとせず、その外縁をぐるぐると回る（回避する）ことを文字通り意味します！"
      },
      "haruka": {
        "en": "Hello. Politicians and corporate representatives frequently 'skirt around controversial issues' in public interviews. It is a highly analytical phrase used to critique evasive communication strategies.",
        "ja": "皆さんこんにちは。政治家や企業の代表者は、公開インタビューでしばしば「物議を醸す問題を回避（skirt around ...）」します。回避的なコミュニケーション戦略を批判するために使われる、極めて分析的なフレーズです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bide_one_s_time_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bide one's time",
    "options": ["bide one's time", "bring to a halt", "nip in the bud", "weather the storm"],
    "correct": "bide one's time",
    "meaning": "時期を待つ、好機を待つ、時機が到来するのを待つ",
    "sentences": [
      {
        "en": "Instead of launching a premature counterattack, the military strategist advised the general to bide his time until the enemy's supply lines weakened.",
        "ja": "早すぎる反撃を開始するのではなく、軍事戦略家は将軍に対し、敵の補給線が弱まるまで時期を待つ（好機を待つ）よう助言した。"
      }
    ],
    "hint": {
      "en": "To wait patiently for a good opportunity before taking action.",
      "ja": "行動を起こす前に、辛抱強く好機を待つこと。"
    },
    "explanation": "【正解】bide one's time\n\n【日本語解説】\n「bide one's time」は「時期を待つ、好機を待つ」という意味の熟語です。衝動的に行動するのではなく、忍耐強く有利なタイミングを待つ戦略的態度を表します。\n\n【英語解説】\n'Bide one's time' means to wait patiently for a good opportunity before taking action.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bide' is an old English word meaning 'to wait' or 'dwell'. Today, 'bide one's time' is almost the only way we use this verb. It has a smart, calculated, and patient nuance.",
        "ja": "こんにちは！'bide' は「待つ」や「留まる」を意味する古い英語です。今日では、'bide one's time' がこの動詞を使うほぼ唯一の表現になっています。スマートで計算された、辛抱強いニュアンスを持っています。"
      },
      "haruka": {
        "en": "Hello everyone. In competitive strategy, chess, and politics, 'biding one's time' is a key concept. It distinguishes impulsive players from patient masterminds. Keep this elegant verb phrase in your active repertoire.",
        "ja": "皆さんこんにちは。競争戦略、チェス、あるいは政治において、「時期を待つ（biding one's time）」ことは極めて重要な概念です。衝動的なプレイヤーと、辛抱強い指導者を区別する要素です。このエレガントな動詞句をぜひ身につけておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_curry_favor_with_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "curry favor with",
    "options": ["curry favor with", "make a clean breast of", "play second fiddle to", "burn the midnight oil"],
    "correct": "curry favor with",
    "meaning": "機嫌を取る、おもねる、おべっかを使って気に入られようとする",
    "sentences": [
      {
        "en": "The ambitious junior executive tried to curry favor with the CEO by laughing at all of his outdated jokes during the meeting.",
        "ja": "野心的な若手役員は、会議中にCEOの時代遅れのジョークすべてに笑うことで、彼に気に入られようと（機嫌を取ろうと）した。"
      }
    ],
    "hint": {
      "en": "To flatter or praise someone in power in order to get an advantage for oneself.",
      "ja": "自らにとって有利な状況を作るために、権力のある人物にお世辞を言ったり褒めたりすること。"
    },
    "explanation": "【正解】curry favor with\n\n【日本語解説】\n「curry favor with」は「機嫌を取る、おもねる、へつらう」という意味の熟語です。権力者に気に入られて自らの出世などの利益を得るために、お世辞を言ったり迎合したりする行動を批判的に表します。\n\n【英語解説】\n'Curry favor with' means to flatter or praise someone in power in order to get an advantage for oneself.",
    "advice": {
      "mika": {
        "en": "Hi! Don't worry, this 'curry' has nothing to do with delicious Indian food! It actually comes from an old French story about a horse named 'Fauvel'. Grooming (currying) the horse was a metaphor for flattery!",
        "ja": "こんにちは！心配しないでください、この 'curry' は美味しいインドカレーとは全く関係がありません！実際には、「フォーヴェル（Fauvel）」という名前の馬が登場する古いフランスの物語に由来します。馬の毛並みを整える（curry）ことが、お世辞やおもねることの比喩になったんですよ！"
      },
      "haruka": {
        "en": "Hello. 'Curry favor with' has a strongly critical and sarcastic connotation. It is an excellent idiomatic phrase to describe political brown-nosing or sycophantic corporate behavior. Highly useful for advanced passage reading.",
        "ja": "皆さんこんにちは。'curry favor with' は強い批判的・皮肉的なニュアンスを含んでいます。政治的なごますりや、企業のへつらうような行動（sycophantic behavior）を表現するのに最適なイディオムです。高度な読解において非常に役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_throw_cold_water_on_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "throw cold water on",
    "options": ["throw cold water on", "gain the upper hand", "bring to a halt", "spill the beans"],
    "correct": "throw cold water on",
    "meaning": "水を差す、ケチをつける、熱意を挫く、意気消沈させる",
    "sentences": [
      {
        "en": "The senior engineer managed to throw cold water on the team's creative proposal by highlighting several severe regulatory obstacles.",
        "ja": "主任エンジニアは、いくつかの深刻な規制上の障害を指摘することで、チームの創造的な提案に水を差す（ケチをつける）結果となった。"
      }
    ],
    "hint": {
      "en": "To discourage or dampen enthusiasm for a plan, idea, or project.",
      "ja": "計画、アイデア、またはプロジェクトに対する情熱を挫いたり、意気消沈させたりすること。"
    },
    "explanation": "【正解】throw cold water on\n\n【日本語解説】\n「throw cold water on」は「水を差す、熱意をそぐ、意気消沈させる」という意味の熟語です。他人の素晴らしいアイデアや情熱に対し、現実的な問題やケチをつけて意気消沈させる行為を表します。\n\n【英語解説】\n'Throw cold water on' means to discourage or dampen enthusiasm for a plan or idea.",
    "advice": {
      "mika": {
        "en": "Hi! 'Throw cold water on' is very visual! Imagine you are super excited and warm about a new idea, and someone literally splashes ice water on your face—brrr! It means instantly killing the good mood and excitement.",
        "ja": "こんにちは！'throw cold water on' はとても視覚的です！Imagine you are super excited and warm about a new idea, and someone literally splashes ice water on your face—brrr! It means instantly killing the good mood and excitement."
      },
      "haruka": {
        "en": "Hello everyone. In business narrative contexts, this idiom is used when conservative boards reject innovative employee proposals. It illustrates the clash between creative enthusiasm and realistic constraints.",
        "ja": "皆さんこんにちは。ビジネスの読み物において、このイディオムは保守的な取締役会が従業員の革新的な提案を却下する際によく使われます。創造的な熱意と現実的な制約との衝突を描写しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_nip_in_the_bud_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "nip in the bud",
    "options": ["nip in the bud", "fend for oneself", "weather the storm", "bite the bullet"],
    "correct": "nip in the bud",
    "meaning": "芽のうちに摘み取る、未然に防ぐ、初期段階で抑え込む",
    "sentences": [
      {
        "en": "It is crucial to address team conflicts immediately and nip them in the bud before they destroy workplace morale.",
        "ja": "職場の士気を損なう前に、チームの対立には直ちに対処し、芽のうちに摘み取る（初期段階で解決する）ことが極めて重要である。"
      }
    ],
    "hint": {
      "en": "To stop something bad at an early stage before it can develop into a larger problem.",
      "ja": "悪いことが大きな問題に発展する前の、初期の段階でそれを止めること。"
    },
    "explanation": "【正解】nip in the bud\n\n【日本語解説】\n「nip in the bud」は「芽のうちに摘み取る、未然に防ぐ、初期段階で抑え込む」という意味の熟語です。小さな火種や対立が巨大化する前に、芽（bud）の段階で摘み取って（nip）解決することを表します。\n\n【英語解説】\n'Nip in the bud' means to stop something bad at an early stage before it can develop into a larger problem.",
    "advice": {
      "mika": {
        "en": "Hi! 'Nip in the bud' comes from gardening! If you cut (nip) a bad flower bud before it can bloom, you prevent it from growing. Metaphorically, it means solving problems while they are still tiny.",
        "ja": "こんにちは！'nip in the bud' はガーデニング（園芸）に由来します！悪い花の蕾（bud）が咲く前にカット（nip）してしまえば、成長を防ぐことができます。比喩的には、問題がまだ小さいうちに解決することを意味します。"
      },
      "haruka": {
        "en": "Hello. In public health and risk management, 'nipping a crisis in the bud' is a key objective. It highlights the value of proactive prevention over reactive damage control. Make sure to master this highly strategic idiom.",
        "ja": "皆さんこんにちは。公衆衛生やリスク管理において、「危機を芽のうちに摘み取る」ことは最も重要な目標です。事後的な被害管理よりも、事前の予防の価値を強調しています。この極めて戦略的なイディオムを必ずマスターしましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_go_down_the_drain_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "go down the drain",
    "options": ["go down the drain", "bring to a halt", "read between the lines", "cost an arm and a leg"],
    "correct": "go down the drain",
    "meaning": "無駄になる、水の泡になる、台無しになる",
    "sentences": [
      {
        "en": "When the government suddenly canceled the project, years of scientific research and millions of dollars went down the drain.",
        "ja": "政府が突然プロジェクトを中止したとき、長年の科学的研究と数百万ドルの資金がすべて無駄になった（水の泡になった）。"
      }
    ],
    "hint": {
      "en": "To be completely wasted, ruined, or lost forever.",
      "ja": "完全に無駄になること、台無しになること、あるいは永遠に失われること。"
    },
    "explanation": "【正解】go down the drain\n\n【日本語解説】\n「go down the drain」は「無駄になる、台無しになる、水の泡になる」という意味の熟語です。せっかく蓄積した努力、お金、時間などが一瞬にして排水口（drain）に流れて消えるように失われる様子を描写します。\n\n【英語解説】\n'Go down the drain' means to be completely wasted, ruined, or lost forever.",
    "advice": {
      "mika": {
        "en": "Hi! 'Go down the drain' is very visual. Imagine pouring your hard-earned money directly down the kitchen sink drain—whoosh, gone! It means effort, money, or time is completely wasted and can't be recovered.",
        "ja": "こんにちは！'go down the drain' は非常に視覚的です。一生懸命稼いだお金を台所の排水口（drain）に直接流し込んでしまう様子を想像してみてください。ヒューン、消えちゃいました！努力やお金、時間が完全に無駄になり、回収できないことを表します。"
      },
      "haruka": {
        "en": "Hello everyone. In discussions about failed public policies or bankrupt investments, you will often read about resources going down the drain. It highlights structural waste. It is highly frequently used in informal and semi-formal contexts.",
        "ja": "皆さんこんにちは。失敗した公共政策や破綻した投資についての議論において、資源が無駄になる（going down the drain）という表現を非常によく目にします。構造的な無駄を強調しています。非公式、あるいは準公式の文脈で極めて頻繁に使われます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_pull_strings_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "pull strings",
    "options": ["pull strings", "gain the upper hand", "draw the line", "take under one's wing"],
    "correct": "pull strings",
    "meaning": "裏で糸を引く、コネを使う、影響力を行使する",
    "sentences": [
      {
        "en": "Although he lacked the necessary qualifications, his wealthy father managed to pull strings to get him the prestigious internship.",
        "ja": "彼には必要な資格が欠けていたものの、彼の裕福な父親が裏で手を回し（コネを使い）、名声のあるインターンシップを彼に獲得させることができた。"
      }
    ],
    "hint": {
      "en": "To use secret influence or connections behind the scenes to achieve a desired result.",
      "ja": "望む結果を達成するために、舞台裏で秘密の影響力やコネを使用すること。"
    },
    "explanation": "【正解】pull strings\n\n【日本語解説】\n「pull strings」は「裏で糸を引く、コネを使う、影響力を行使する」という意味の熟語です。オフィシャルな能力ではなく、舞台裏で自分の持つコネや秘密の特権を行使して結果を出す行為を表します。\n\n【英語解説】\n'Pull strings' means to use secret influence or connections behind the scenes to achieve a desired result.",
    "advice": {
      "mika": {
        "en": "Hi! 'Pull strings' comes from puppetry! Imagine a puppeteer pulling the strings from above to make the doll move. When someone pulls strings for you, they are secretly controlling the situation behind the scenes.",
        "ja": "こんにちは！'pull strings' は人形劇（マリオネット）に由来します！人形使いが上から糸を引っ張って人形を動かす様子を想像してみてください。誰かがあなたのために pull strings するとき、彼らは舞台裏で秘密裏に状況をコントロールしているのです。"
      },
      "haruka": {
        "en": "Hello. In political journalism and dramas, 'pulling strings' refers to backroom deals or nepotism. It carries a strongly critical tone, emphasizing unfair influence over merit-based systems.",
        "ja": "皆さんこんにちは。政治ジャーナリズムやドラマにおいて、「裏で糸を引く（pulling strings）」とは、裏取引や身内びいき（コネ）を指します。実力主義のシステムに対する不公平な影響力を強調する、強い批判的なトーンを帯びています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_read_between_the_lines_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "read between the lines",
    "options": ["read between the lines", "make a clean breast of", "skirt around the issue", "spill the beans"],
    "correct": "read between the lines",
    "meaning": "行間を読む、言外の意味を読み取る、真意を察する",
    "sentences": [
      {
        "en": "Although the official memo was politely worded, employees who could read between the lines immediately realized that job cuts were coming.",
        "ja": "公式メモは丁寧な言葉遣いで書かれていたものの、行間を読む（言外の意味を読み取る）ことのできる従業員たちは、人員削減が近づいていることを即座に察した。"
      }
    ],
    "hint": {
      "en": "To discover a hidden meaning or the true intention behind what is written or spoken.",
      "ja": "書かれていることや話されていることの背後にある、隠された意味や真意を発見すること。"
    },
    "explanation": "【正解】read between the lines\n\n【日本語解説】\n「read between the lines」は「行間を読む、真意を察する、言外の意味を読み取る」という意味の熟語です。書面上の文字通りの言葉（lines）の背後（between）に隠された真実を見極める知的な洞察力を表します。\n\n【英語解説】\n'Read between the lines' means to discover a hidden meaning or the true intention behind what is written or spoken.",
    "advice": {
      "mika": {
        "en": "Hi! 'Read between the lines' is a classic! It means looking beyond the literal words to find the hidden truth. It's an essential skill in poetry, romance, and corporate diplomacy!",
        "ja": "こんにちは！'read between the lines' は定番中の定番です！文字通りの言葉を超えて、隠された真実を見つけ出すことを意味します。詩、恋愛、そして企業の外交において不可欠なスキルです！"
      },
      "haruka": {
        "en": "Hello everyone. In diplomatic relations, statements are carefully crafted to hide tension. Analysts must 'read between the lines' to understand the true state of international affairs. Keep this phrase in mind for comprehension questions.",
        "ja": "皆さんこんにちは。外交関係において、声明は緊張関係を隠すために注意深く作られます。分析家は国際情勢の真の状態を理解するために「行間を読ま（read between the lines）」なければなりません。読解問題のためにこのフレーズを覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_ring_a_bell_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "ring a bell",
    "options": ["ring a bell", "bide one's time", "weather the storm", "fly off the handle"],
    "correct": "ring a bell",
    "meaning": "ピンとくる、見覚えがある、聞き覚えがある、思い出させる",
    "sentences": [
      {
        "en": "I cannot recall where I met her, but her face certainly rings a bell; maybe we attended the same university.",
        "ja": "彼女とどこで会ったのか思い出せないが、確かに彼女の顔には見覚えがある（ピンとくる）。おそらく同じ大学に通っていたのだろう。"
      }
    ],
    "hint": {
      "en": "To sound familiar or cause someone to remember something vaguely.",
      "ja": "聞き覚え・見覚えがあること、または誰かに何かを漠然と思い出させること。"
    },
    "explanation": "【正解】ring a bell\n\n【日本語解説】\n「ring a bell」は「ピンとくる、見覚え・聞き覚えがある」という意味の熟語です。名前、音楽、顔といった情報が、おぼろげながらも過去の記憶の呼び鈴（bell）を鳴らすような心理状態を表します。\n\n【英語解説】\n'Ring a bell' means to sound familiar or cause someone to remember something vaguely.",
    "advice": {
      "mika": {
        "en": "Hi! 'Ring a bell' is a very popular conversational idiom. When someone mentions a name or place and you feel like you've heard it before, you say, 'Hmm, that rings a bell!' It means triggering a vague memory.",
        "ja": "こんにちは！'ring a bell' は日常会話で非常によく使われるイディオムです。誰かが名前や場所を言ったときに、以前に聞いたことがあるような気がしたら、「うーん、それ、聞き覚えがあるな（rings a bell）！」と言います。漠然とした記憶が呼び起こされることを意味します。"
      },
      "haruka": {
        "en": "Hello. While conversational, this phrase appears in Eiken listening sections and dialog questions. Understanding its direct meaning of 'sounding familiar' will prevent you from taking it too literally as an actual physical bell.",
        "ja": "皆さんこんにちは。口語的ではありますが、このフレーズは英検のリスニングセクションや対話問題に登場します。「聞き覚えがある」という直接の意味を理解しておくことで、物理的な本物のベルのことだと文字通りに誤解するのを防ぐことができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_under_one_s_wing_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take under one's wing",
    "options": ["take under one's wing", "draw the line", "pull strings", "play second fiddle to"],
    "correct": "take under one's wing",
    "meaning": "庇護下に置く、面倒を見る、目をかける、指導する",
    "sentences": [
      {
        "en": "Seeing the young intern's immense potential, the senior partner decided to take her under his wing and mentor her closely.",
        "ja": "その若いインターンの計り知れない可能性を見て、シニアパートナー（上級役員）は彼女を自分の庇護下に置き（目をかけ）、親密に指導することを決意した。"
      }
    ],
    "hint": {
      "en": "To protect, guide, or take care of someone who is less experienced.",
      "ja": "経験の浅い人物を保護し、指導し、または面倒を見ること。"
    },
    "explanation": "【正解】take under one's wing\n\n【日本語解説】\n「take under one's wing」は「庇護下に置く、面倒を見る、目をかける、親身に指導する」という意味の熟語です。先輩や上司が、経験の浅い後輩（rookie）を親鳥のように温かく包み込んで育成する姿を指します。\n\n【英語解説】\n'Take under one's wing' means to protect, guide, or take care of someone who is less experienced.",
    "advice": {
      "mika": {
        "en": "Hi! 'Take under one's wing' is a very warm and maternal idiom. Think of a mother bird covering her tiny chicks with her wings to keep them safe and warm. It represents a senior mentoring a junior with care.",
        "ja": "こんにちは！'take under one's wing' はとても温かく、母性的なイディオムです。親鳥が小さな雛を羽（wing）で覆って、安全かつ温かく保護する様子を想像してみてください。先輩が後輩を思いやりを持って指導することを表しています。"
      },
      "haruka": {
        "en": "Hello everyone. In corporate culture and career development texts, 'taking a newcomer under one's wing' is a key practice for successful onboarding. It highlights direct, personal mentorship. It is a highly respected social idiom.",
        "ja": "皆さんこんにちは。企業文化やキャリア開発の文章において、新人を「自分の庇護下に置く（面倒を見る）」ことは、オンボーディングを成功させるための重要な習慣です。直接的で個人的な指導（メンターシップ）を強調しています。非常に高く評価される社会的イディオムです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_weather_the_storm_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "weather the storm",
    "options": ["weather the storm", "nip in the bud", "go down the drain", "cost an arm and a leg"],
    "correct": "weather the storm",
    "meaning": "嵐を乗り切る、困難を切り抜ける、難局を乗り越える",
    "sentences": [
      {
        "en": "The startup managed to weather the storm of the global financial crisis by drastically cutting costs and pivoting to online services.",
        "ja": "そのスタートアップ企業は、大幅なコスト削減とオンラインサービスへのピボット（転換）により、世界的な金融危機の嵐を乗り切る（困難を切り抜ける）ことに成功した。"
      }
    ],
    "hint": {
      "en": "To survive a difficult situation or crisis without suffering serious damage.",
      "ja": "深刻なダメージを受けることなく、困難な状況や危機を生き延びること。"
    },
    "explanation": "【正解】weather the storm\n\n【日本語解説】\n「weather the storm」は「嵐を乗り切る、困難・危機を切り抜ける」という意味の熟語です。激しい嵐（金融危機や社会崩壊）の中でも、沈没することなく持ちこたえて生き残る回復力（resilience）を称えます。\n\n【英語解説】\n'Weather the storm' means to survive a difficult situation or crisis without suffering serious damage.",
    "advice": {
      "mika": {
        "en": "Hi! 'Weather' here is used as a verb meaning 'to endure or survive'. Imagine a sturdy ship holding strong and surviving a massive ocean storm—that's exactly what companies or people do during a crisis!",
        "ja": "こんにちは！ここでの 'weather' は「耐える、生き延びる」という意味の動詞として使われています。頑丈な船が激しい海の嵐（storm）に耐えて生き延びる様子を想像してみてください。企業や個人が危機の中で行うことそのものです！"
      },
      "haruka": {
        "en": "Hello. In corporate finance and macroeconomic texts, 'weather the economic storm' is a very popular metaphorical formulation. It highlights resilience and adaptive strategic measures in times of severe instability.",
        "ja": "皆さんこんにちは。企業財務やマクロ経済の論説において、「経済の嵐を乗り切る（weather the economic storm）」は非常に好まれる比喩的表現です。深刻な不安定期における回復力（レジリエンス）と適応戦略を強調しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_play_second_fiddle_to_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "play second fiddle to",
    "options": ["play second fiddle to", "fend for oneself", "curry favor with", "take under one's wing"],
    "correct": "play second fiddle to",
    "meaning": "脇役に甘んじる、二番手に甘んじる、従属的な立場に置かれる",
    "sentences": [
      {
        "en": "After the merger, the smaller brand had to play second fiddle to the parent company's flagship product line.",
        "ja": "合併後、規模の小さい方のブランドは、親会社の主力製品ラインの脇役（二番手）に甘んじなければならなかった。"
      }
    ],
    "hint": {
      "en": "To be treated as less important or subordinate to someone or something else.",
      "ja": "他の誰かや何かに対して、より重要でない、あるいは従属的な立場として扱われること。"
    },
    "explanation": "【正解】play second fiddle to\n\n【日本語解説】\n「play second fiddle to」は「脇役に甘んじる、従属的な立場に置かれる」という意味の熟語です。オーケストラにおける伴奏の第二バイオリン（second fiddle）から、主役の後ろで目立たないサポート役に甘んじる不満を帯びた表現です。\n\n【英語解説】\n'Play second fiddle to' means to be treated as less important or subordinate to someone or something else.",
    "advice": {
      "mika": {
        "en": "Hi! 'Play second fiddle to' comes from orchestras! The 'first fiddle' is the lead violinist who gets all the solos, while the 'second fiddle' plays the background harmony. So, it means being the secondary helper!",
        "ja": "こんにちは！'play second fiddle to' はオーケストラに由来します！「第一バイオリン（first fiddle）」はすべてのソロを演奏する主役のバイオリニストであり、「第二バイオリン（second fiddle）」は背景のハーモニーを奏でます。したがって、従属的な補助者（脇役）になることを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In organizational psychology and business history, 'playing second fiddle' describes the power dynamics between partners. It highlights issues of ego, ranking, and strategic subordination.",
        "ja": "皆さんこんにちは。組織心理学やビジネス史において、「二番手に甘んじる（playing second fiddle）」ことはパートナー間のパワーダイナミクスを描写します。プライド、序列、そして戦略的な従属といった問題を浮き彫りにします。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fly_off_the_handle_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fly off the handle",
    "options": ["fly off the handle", "skirt around the issue", "throw cold water on", "burn the midnight oil"],
    "correct": "fly off the handle",
    "meaning": "激怒する、自制心を失う、突然怒り出す",
    "sentences": [
      {
        "en": "The manager is usually very patient, but she managed to fly off the handle when she discovered the critical report had been lost again.",
        "ja": "マネージャーは普段はとても辛抱強いのだが、重要なレポートがまた紛失したことを知ったときには、激怒する（自制心を失う）に至った。"
      }
    ],
    "hint": {
      "en": "To lose one's temper suddenly and violently; to become extremely angry.",
      "ja": "突然かつ激しく怒り出すこと。極度に怒ること。"
    },
    "explanation": "【正解】fly off the handle\n\n【日本語解説】\n「fly off the handle」は「激怒する、突然怒り出す、自制心を失う」という意味の熟語です。普段は穏やかな人が、許容限界を超えて一瞬にして爆発的に激怒する予測不能な感情の爆発を表現します。\n\n【英語解説】\n'Fly off the handle' means to lose one's temper suddenly and violently; to become extremely angry.",
    "advice": {
      "mika": {
        "en": "Hi! 'Fly off the handle' has a funny origin! Imagine an axe: if the iron head suddenly flies off the wooden handle while you are chopping wood, it is extremely dangerous and unpredictable! It perfectly describes an explosive temper.",
        "ja": "こんにちは！'fly off the handle' は面白い由来を持っています！斧（axe）を想像してみてください。薪を割っている最中に、鉄の刃が木製の柄（handle）から突然すっぽ抜けて飛んでいったら、極めて危険で予測不能ですよね！爆発的な怒りの爆発を完璧に描写しています。"
      },
      "haruka": {
        "en": "Hello. While informal, 'fly off the handle' is tested in dialog and situational vocabulary. It denotes a sudden loss of emotional control. Understanding this will help you capture the emotional state of speakers in listening sections.",
        "ja": "皆さんこんにちは。口語的ではありますが、'fly off the handle' は対話やシチュエーション別の語彙問題で出題されます。感情のコントロールの突然の喪失を意味します。これを理解しておくことで、リスニングセクションにおいて話者の感情状態を的確に捉えるのに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_burn_the_midnight_oil_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "burn the midnight oil",
    "options": ["burn the midnight oil", "make a clean breast of", "read between the lines", "weather the storm"],
    "correct": "burn the midnight oil",
    "meaning": "夜遅くまで勉強・仕事をする、徹夜する、夜なべする",
    "sentences": [
      {
        "en": "To prepare for the extremely competitive bar exam, the law students had to burn the midnight oil for months.",
        "ja": "非常に競争の激しい司法試験に備えるため、法学生たちは何ヶ月もの間、夜遅くまで勉強する（徹夜で勉強に励む）必要があった。"
      }
    ],
    "hint": {
      "en": "To read, study, or work late into the night.",
      "ja": "夜遅くまで読書、勉強、または仕事をすること。"
    },
    "explanation": "【正解】burn the midnight oil\n\n【日本語解説】\n「burn the midnight oil」は「夜遅くまで勉強・仕事をする、徹夜する」という意味の熟語です。ランプのオイルを燃やし尽くすほど、夜間に集中して勤勉に取り組む姿を称賛するトーンで使われます。\n\n【英語解説】\n'Burn the midnight oil' means to read, study, or work late into the night.",
    "advice": {
      "mika": {
        "en": "Hi! 'Burn the midnight oil' comes from times before electricity! To work late at night, you had to burn oil in your lamp. Today, it still means working incredibly hard late into the night.",
        "ja": "こんにちは！'burn the midnight oil' は電気のない時代に由来します！夜遅くに働くためには、ランプのオイルを燃やす必要がありました。今日でも、夜遅くまで信じられないほど一生懸命働くことを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In biographical descriptions of successful scholars, writers, or business leaders, 'burning the midnight oil' is a highly praised virtue of diligence. It highlights intense dedication and work ethic.",
        "ja": "皆さんこんにちは。成功した学者、作家、あるいはビジネスリーダーの伝記的な記述において、「夜遅くまで働くこと（burning the midnight oil）」は勤勉さの非常に高く評価される美徳です。強い献身と労働倫理を強調しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cost_an_arm_and_a_leg_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cost an arm and a leg",
    "options": ["cost an arm and a leg", "fend for oneself", "go down the drain", "jump on the bandwagon"],
    "correct": "cost an arm and a leg",
    "meaning": "法外な費用がかかる、非常に高くつく、目玉が飛び出るほど高い",
    "sentences": [
      {
        "en": "We wanted to stay at the luxury resort in Kyoto, but the peak-season rates would cost an arm and a leg.",
        "ja": "京都の高級リゾートに滞在したかったのだが、ピークシーズンの料金は法外な費用がかかる（非常に高くつく）ものだった。"
      }
    ],
    "hint": {
      "en": "To be extremely expensive; to require a huge amount of money.",
      "ja": "極めて高価であること。非常に高額なお金を必要とすること。"
    },
    "explanation": "【正解】cost an arm and a leg\n\n【日本語解説】\n「cost an arm and a leg」は「法外な費用がかかる、非常に高くつく」という意味の口語熟語です。自分の腕や脚を犠牲にして支払うほど、途方もなく高額であることをユーモラスかつ印象的に述べます。\n\n【英語解説】\n'Cost an arm and a leg' means to be extremely expensive.",
    "advice": {
      "mika": {
        "en": "Hi! 'Cost an arm and a leg' is a classic! Imagine paying for a hotel room by literally giving away your arm and leg—ouch! It just means something is incredibly, ridiculously expensive.",
        "ja": "こんにちは！'cost an arm and a leg' は超定番のイディオムです！自分の腕（arm）と脚（leg）を文字通り差し出してホテルの宿泊代を支払うことを想像してみてください。イタタタ！これは、何かが信じられないほど、途方もなく高価であることを単に意味しています。"
      },
      "haruka": {
        "en": "Hello. While very conversational, this idiom is heavily featured in listening comprehension scenarios and dialogue fill-in tests. Knowing this will prevent you from interpreting the physical anatomy literally in exams.",
        "ja": "皆さんこんにちは。非常に会話的な表現ですが、このイディオムはリスニングの読解シナリオや対話の空所補充テストで非常によく登場します。これを知っておくことで、試験中に物理的な体の部位のことだと文字通りに誤解するのを防ぐことができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_jump_on_the_bandwagon_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "jump on the bandwagon",
    "options": ["jump on the bandwagon", "gain the upper hand", "nip in the bud", "spill the beans"],
    "correct": "jump on the bandwagon",
    "meaning": "勝ち馬に乗る、流行に乗る、時流に乗る、便乗する",
    "sentences": [
      {
        "en": "Once the new cryptocurrency began to spike in value, thousands of retail investors rushed to jump on the bandwagon.",
        "ja": "新しい暗号資産の価値が急騰し始めると、何千人もの個人投資家がこぞって勝ち馬に乗ろうと（時流に乗ろうと）殺到した。"
      }
    ],
    "hint": {
      "en": "To join a popular trend or support an activity that is already very successful in order to share the benefits.",
      "ja": "恩恵を享受するために、人気のトレンドに参加したり、すでに大成功している活動を支持（便乗）したりすること。"
    },
    "explanation": "【正解】jump on the bandwagon\n\n【日本語解説】\n「jump on the bandwagon」は「勝ち馬に乗る、流行に乗る、便乗する」という意味の熟語です。すでに社会的な成功や大ブームが確立されたものに対し、自分も利益を得ようと後から素早く便乗する大衆の群衆行動を表します。\n\n【英語解説】\n'Jump on the bandwagon' means to join a popular trend or support an activity that is already very successful in order to share the benefits.",
    "advice": {
      "mika": {
        "en": "Hi! A 'bandwagon' is a wagon that carries a musical band during a parade. When a politician or product becomes popular, everyone wants to jump on the wagon to join the parade! It means following the crowd for easy success.",
        "ja": "こんにちは！「bandwagon（楽隊車）」とは、パレード中にバンドを乗せて走るワゴンのことです。政治家や製品が人気になると、誰もがパレードに参加するためにそのワゴンに飛び乗り（jump on the bandwagon）たがります！簡単な成功のために群衆に従うことを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In sociology and consumer behavior studies, the 'bandwagon effect' is a heavily researched topic. It describes cognitive biases where people do things primarily because others are doing them. It is highly useful for analytical reading.",
        "ja": "皆さんこんにちは。社会学や消費者行動の研究において、「バンドワゴン効果（bandwagon effect）」は深く研究されているテーマです。人々が「他人がやっているから」という理由で主に物事を行う認知バイアスを表現しています。分析的な読解に非常に役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_spill_the_beans_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "spill the beans",
    "options": ["spill the beans", "make a clean breast of", "ring a bell", "bite the bullet"],
    "correct": "spill the beans",
    "meaning": "秘密を漏らす、ばらす、ネタバレする",
    "sentences": [
      {
        "en": "We wanted the retirement party to be a complete surprise, but his assistant accidentally spilled the beans by sending him the calendar invite.",
        "ja": "退職祝いのパーティーを完全なサプライズにしたかったのだが、彼の助手が誤ってカレンダーの招待状を送ってしまい、秘密を漏らして（ばらして）しまった。"
      }
    ],
    "hint": {
      "en": "To reveal secret information, often unintentionally or prematurely.",
      "ja": "秘密の情報を、しばしば意図せず、あるいは時期尚早に明らかにしてしまうこと。"
    },
    "explanation": "【正解】spill the beans\n\n【日本語解説】\n「spill the beans」は「秘密を漏らす、ばらす」という意味の熟語です。サプライズの計画や機密事項を、うっかりと（あるいは予定より早く）ばらしてしまう口語的なニュアンスです。\n\n【英語解説】\n'Spill the beans' means to reveal secret information, often unintentionally or prematurely.",
    "advice": {
      "mika": {
        "en": "Hi! 'Spill the beans' is an incredibly popular idiom. It has a fun origin: in ancient Greece, people voted secretly using colored beans. If the jar tipped over and spilled the beans, the secret results were revealed too early!",
        "ja": "こんにちは！'spill the beans' は信じられないほど人気のあるイディオムです。面白い由来があります。古代ギリシャでは、人々は色付きの豆を使って秘密裏に投票していました。もし壺がひっくり返って豆がこぼれてしまったら（spilled the beans）、秘密の投票結果が早く明らかになってしまいますよね！"
      },
      "haruka": {
        "en": "Hello. While very common in speech, 'spill the beans' is a key item in communicative English tests. It carries a lighthearted, yet critical nuance regarding failed secrets. Make sure to remember its correct usage.",
        "ja": "皆さんこんにちは。会話で非常によく使われますが、'spill the beans' はコニュニケーション英語のテストで重要なフレーズです。漏れてしまった秘密に関する、軽妙でありながらも批判的なニュアンスを含んでいます。正しい用法を必ず覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_add_insult_to_injury_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "add insult to injury",
    "options": ["add insult to injury", "curry favor with", "throw cold water on", "pull strings"],
    "correct": "add insult to injury",
    "meaning": "追い打ちをかける、さらに悪いことに、さらに事態を悪化させる",
    "sentences": [
      {
        "en": "His flight was delayed for six hours, and then, to add insult to injury, the airline lost his main luggage.",
        "ja": "彼のフライトは6時間遅れ、さらに追い打ちをかけることに（悪いことには）、航空会社は彼の主要な手荷物を紛失した。"
      }
    ],
    "hint": {
      "en": "To make a bad situation even worse by doing something else that is harmful or offensive.",
      "ja": "有害な、あるいは不快な別のことを行うことで、ただでさえ悪い状況をさらに悪化させること。"
    },
    "explanation": "【正解】add insult to injury\n\n【日本語解説】\n「add insult to injury」は「追い打ちをかける、さらに悪いことに」という意味の熟語です。すでに物理的・精神的にダメージを受けている最中に、さらに追い打ちの追い討ちとなる二次的な不運が重なる不条理を表します。\n\n【英語解説】\n'Add insult to injury' means to make a bad situation even worse by doing something else that is harmful.",
    "advice": {
      "mika": {
        "en": "Hi! 'Add insult to injury' is a fantastic way to describe a double disaster! Imagine falling down and breaking your arm (injury), and then someone laughs at you (insult). It's the ultimate 'worse-case scenario' phrase!",
        "ja": "こんにちは！'add insult to injury' は、二重の災害（ダブルパンチ）を表現するのに素晴らしいフレーズです！転んで腕を骨折し（injury）、さらに誰かがあなたを笑いものにする（insult）様子を想像してみてください。究極の「最悪のシナリオ」フレーズです！"
      },
      "haruka": {
        "en": "Hello everyone. In customer service and consumer psychology texts, 'adding insult to injury' describes how poor service after a product failure completely destroys customer loyalty. It represents secondary negative reinforcement.",
        "ja": "皆さんこんにちは。顧客サービスや消費者心理の文章において、「追い打ちをかけること（adding insult to injury）」は、製品の故障の後に不十分な対応をされることで、顧客のロイヤルティが完全に破壊されるプロセスを描写します。二次的な負の強化を表現しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bite_the_bullet_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bite the bullet",
    "options": ["bite the bullet", "fend for oneself", "nip in the bud", "weather the storm"],
    "correct": "bite the bullet",
    "meaning": "歯を食いしばって耐える、痛みをこらえる、意を決して困難に立ち向かう",
    "sentences": [
      {
        "en": "With the interest rates rising rapidly, the couple decided to bite the bullet and buy the house before prices went up even further.",
        "ja": "金利が急速に上昇しているため、夫婦は意を決して（歯を食いしばって）価格がさらに上がる前に家を購入することを決断した。"
      }
    ],
    "hint": {
      "en": "To face a difficult, painful, or unpleasant situation with courage and endurance.",
      "ja": "困難で痛みを伴う、あるいは不快な状況に対し、勇気と忍耐を持って立ち向かうこと。"
    },
    "explanation": "【正解】bite the bullet\n\n【日本語解説】\n「bite the bullet」は「歯を食いしばって耐える、意を決して実行する」という意味の熟語です。痛みを伴うが回避できない深刻な決定を、勇気と覚悟をもって受け入れ、実行に踏み切る様子を指します。\n\n【英語解説】\n'Bite the bullet' means to face a difficult, painful, or unpleasant situation with courage and endurance.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bite the bullet' has a dramatic military history! Before modern medicine, wounded soldiers had to bite on a lead bullet during surgeries to endure the extreme pain without screaming. It means facing tough stuff bravely!",
        "ja": "こんにちは！'bite the bullet' は劇的な軍事の歴史を持っています！Before modern medicine, wounded soldiers had to bite on a lead bullet during surgeries to endure the extreme pain without screaming. It means facing tough stuff bravely!"
      },
      "haruka": {
        "en": "Hello. In economic policy or corporate restructuring articles, 'biting the bullet' refers to making painful but necessary decisions, such as closing unprofitable departments. It emphasizes long-term survival over short-term comfort.",
        "ja": "皆さんこんにちは。経済政策や企業再構築の記事において、「歯を食いしばって耐える（biting the bullet）」とは、不採算部門の閉鎖など、痛みを伴うが不可避な決定を行うことを指します。短期的な快適さよりも、長期的な生存を強調しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_leave_no_stone_unturned_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "leave no stone unturned",
    "options": ["leave no stone unturned", "bring to a halt", "draw the line", "take under one's wing"],
    "correct": "leave no stone unturned",
    "meaning": "あらゆる手段を尽くす、徹底的に調査する、八方手を尽くす",
    "sentences": [
      {
        "en": "The detective promised the victim's family that he would leave no stone unturned in his search for the missing teenager.",
        "ja": "刑事は被害者の家族に対し、行方不明のティーンエイジャーの捜索において、あらゆる手段を尽くす（徹底的に調査する）ことを約束した。"
      }
    ],
    "hint": {
      "en": "To make every possible effort to find something or achieve a desired result.",
      "ja": "何かを見つけるため、あるいは望む結果を達成するために、あらゆる可能な努力をすること。"
    },
    "explanation": "【正解】leave no stone unturned\n\n【日本語解説】\n「leave no stone unturned」は「あらゆる手段を尽くす、徹底的に調査する」という意味の熟語です。石（stone）の下すべてを一つ残らずひっくり返して（unturned）探すように、極限まで徹底した調査や捜索を実行することを表します。\n\n【英語解説】\n'Leave no stone unturned' means to make every possible effort to find something or achieve a desired result.",
    "advice": {
      "mika": {
        "en": "Hi! 'Leave no stone unturned' is incredibly thorough! Imagine searching for a tiny lost coin in a rocky field by physically turning over every single rock—wow! It means working extremely hard with 100% effort.",
        "ja": "こんにちは！'leave no stone unturned' は信じられないほど徹底的です！岩の多い野原で失われた小さなコインを探すために、文字通りすべての石（stone）をひっくり返して探す様子を想像してみてください。わあ！100%の努力で極限まで徹底的に取り組むことを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In clinical research, investigative journalism, and criminal investigations, 'leaving no stone unturned' is the ultimate operational standard. It signifies absolute thoroughness and rigorous dedication to the truth.",
        "ja": "皆さんこんにちは。臨床研究、調査ジャーナリズム、あるいは犯罪捜査において、「あらゆる手段を尽くす（leaving no stone unturned）」ことは究極の運用基準です。絶対的な徹底さと、真実に対する厳格な献身を意味します。"
      }
    }
  }
];

// 25の超高難度熟語の空所補充クイズデータ（25問）
const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_fend_for_oneself_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Left without any government subsidies, the small organic farmers had to _______ in a highly competitive global market.",
    "options": ["fend for themselves", "gain the upper hand", "bide their time", "pull strings"],
    "correct": "fend for themselves",
    "meaning": "自力で生きていく、自立する",
    "sentences": [
      {
        "en": "Left without any government subsidies, the small organic farmers had to fend for themselves in a highly competitive global market.",
        "ja": "政府の補助金が一切ない状態に置かれ、小規模な有機農家たちは、競争の非常に激しい世界市場で自力でやっていかなければならなかった。"
      }
    ],
    "hint": {
      "en": "The farmers have 'no government subsidies' (financial help), meaning they must survive entirely on their own.",
      "ja": "農家には「政府の補助金（金銭的支援）」がないため、完全に自力で生き残らなければならないことを示しています。"
    },
    "explanation": "【正解】fend for themselves\n\n【日本語解説】\n「政府の補助金（subsidies）が完全にゼロになった有機農家（organic farmers）」が「自力でなんとか生計を立てて生きていか（fend for themselves）」なければならなかったという、自活を意味する完璧な文脈です。\n\n【英語解説】\n'Fend for oneself' means to look after oneself without help from others.",
    "advice": {
      "mika": {
        "en": "Hi! Notice how 'oneself' changes to 'themselves' because the subject is 'farmers' (plural). This grammatical agreement is very important in fill-in questions!",
        "ja": "こんにちは！主語が 'farmers'（複数形）であるため、'oneself' が 'themselves' に変化していることに注目してください。この文法的な一致は、空所補充問題において非常に重要ですよ！"
      },
      "haruka": {
        "en": "Hello. 'Left to fend for themselves' is the classic formulation in social analysis texts. It highlights a lack of support systems and the harsh demands of self-reliance.",
        "ja": "皆さんこんにちは。「自力で生きていくことを余儀なくされる」は、社会分析の文章における定番の表現です。支援システムの欠如と、自立という過酷な要求を浮き彫りにしています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_gain_the_upper_hand_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "By investing heavily in artificial intelligence, the tech startup hoped to _______ over its established competitors.",
    "options": ["gain the upper hand", "fend for itself", "skirt around the issue", "play second fiddle"],
    "correct": "gain the upper hand",
    "meaning": "優位に立つ、主導権を握る",
    "sentences": [
      {
        "en": "By investing heavily in artificial intelligence, the tech startup hoped to gain the upper hand over the established competitors.",
        "ja": "人工知能に多額の投資を行うことで、その技術スタートアップは既存の競合他社に対して優位に立つ（主導権を握る）ことを望んだ。"
      }
    ],
    "hint": {
      "en": "The startup is investing heavily in new technology to win an advantage 'over its established competitors'.",
      "ja": "スタートアップは、「既存の競合他社に対して」有利な立場を獲得するために、新しいテクノロジーに多額の投資を行っています。"
    },
    "explanation": "【正解】gain the upper hand\n\n【日本語解説】\n「AIへの集中投資（investing heavily in AI）」を通じて、新興企業が「既存の競合他社（established competitors）」に対して「優位に立つ、主導権を握る（gain the upper hand）」ことを狙ったという完璧なビジネス・文脈です。\n\n【英語解説】\n'Gain the upper hand' means to win an advantage or control over others.",
    "advice": {
      "mika": {
        "en": "Hi! The preposition 'over' right after the blank is a huge clue. You 'gain the upper hand over' a competitor or rival to win the race!",
        "ja": "こんにちは！空所の直後にある前置詞 'over' が大きな手がかりです。競合やライバルに対して「優位に立つ（gain the upper hand over ...）」ことで、競争に勝つことができます！"
      },
      "haruka": {
        "en": "Hello everyone. In business strategies, obtaining a competitive advantage is crucial. The idiom 'gain the upper hand' perfectly represents this pursuit of market dominance.",
        "ja": "皆さんこんにちは。ビジネス戦略において、競争上の優位性を獲得することは不可欠です。イディオム 'gain the upper hand' は、この市場支配力の追求を完璧に表現しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bring_to_a_halt_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The sudden announcement of the new tax laws managed to _______ all corporate mergers and acquisitions temporarily.",
    "options": ["bring to a halt", "nip in the bud", "weather the storm", "leave no stone unturned"],
    "correct": "bring to a halt",
    "meaning": "停止させる、麻痺させる",
    "sentences": [
      {
        "en": "The sudden announcement of the new tax laws managed to bring to a halt all corporate mergers and acquisitions temporarily.",
        "ja": "新しい税法の突然の発表は、すべての企業の合併や買収（M&A）を一時的に停止させる（ストップさせる）に至った。"
      }
    ],
    "hint": {
      "en": "The new laws caused all mergers to stop 'temporarily', indicating a sudden pause in business activities.",
      "ja": "新しい法律により、すべての合併が「一時的に」ストップしたことから、ビジネス活動の突然の一時停止を示しています。"
    },
    "explanation": "【正解】bring to a halt\n\n【日本語解説】\n「新税法の突然の発表」が原因で、一時的に進行中だった「企業のM&A」がすべて「停止、ストップ（bring to a halt）した」という状況です。\n\n【英語解説】\n'Bring to a halt' means to cause something to stop completely.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split construction here: 'bring [something] to a halt'. It means the tax law was the force that caused all corporate M&As to stop completely.",
        "ja": "こんにちは！ここでの分割された構造「bring [何か] to a halt」に注目してください。税法が、すべての企業のM&Aを完全に停止させる力となったことを意味しています。"
      },
      "haruka": {
        "en": "Hello. In macroeconomics and corporate finance, policy shifts often disrupt commercial activities. 'Bring to a halt' is a highly formal and descriptive way to capture this policy-driven freeze.",
        "ja": "皆さんこんにちは。マクロ経済や企業財務において、政策の転換はしばしば商業活動を混乱させます。'Bring to a halt' は、政策主導によるこの活動の凍結を捉えるための、極めてフォーマルで描写力豊かな方法です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_draw_the_line_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The government is willing to negotiate trade tariffs, but officials have stated they will _______ at losing control of national industries.",
    "options": ["draw the line", "make a clean breast", "curry favor", "throw cold water"],
    "correct": "draw the line",
    "meaning": "一線を画す、限界を設ける",
    "sentences": [
      {
        "en": "The government is willing to negotiate trade tariffs, but officials have stated they will draw the line at losing control of national industries.",
        "ja": "政府は貿易関税の交渉を行う意思はあるものの、国家産業の支配権を失うことについては、一線を画す（断固として拒絶する）と当局者は述べている。"
      }
    ],
    "hint": {
      "en": "The officials are willing to negotiate some things, but they set a strict limit at 'losing control of industries'.",
      "ja": "当局者はいくつかの点については交渉する意思がありますが、「国家産業の支配権を失うこと」に対しては厳格な限界を設けています。"
    },
    "explanation": "【正解】draw the line\n\n【日本語解説】\n「一部の貿易関税（trade tariffs）の交渉には応じるが、自国の主要産業の主導権を失うこと（losing control of national industries）に関しては、『断固として一線を画す、そこを限界とする（draw the line）』」という強い外交・政策的境界です。\n\n【英語解説】\n'Draw the line' means to set a limit on what you will allow or do.",
    "advice": {
      "mika": {
        "en": "Hi! The preposition 'at' after the blank is the deciding factor! 'Draw the line at [something]' is the standard grammatical structure to show your absolute limit.",
        "ja": "こんにちは！空所の後ろにある前置詞 'at' が決定的な要因です！「〜に一線を画す（draw the line at ...）」は、自分の絶対的な限界を示すための標準的な文法構造です。"
      },
      "haruka": {
        "en": "Hello everyone. In international diplomacy and trade talks, establishing red lines is critical. 'Draw the line at' is the perfect idiomatic phrase to describe these non-negotiable boundaries.",
        "ja": "皆さんこんにちは。国際外交や貿易交渉において、レッドライン（譲れない限界線）を確立することは極めて重要です。'Draw the line at' は、これらの交渉不可能な境界を表現するのに最適な慣用的フレーズです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_make_a_clean_breast_of_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The whistleblower decided to _______ his corporate espionage activities before the regulatory agency launched its investigation.",
    "options": ["make a clean breast of", "gain the upper hand", "draw the line", "read between the lines"],
    "correct": "make a clean breast of",
    "meaning": "白状する、打ち明ける",
    "sentences": [
      {
        "en": "The whistleblower decided to make a clean breast of his corporate espionage activities before the regulatory agency launched its investigation.",
        "ja": "内部告発者は、規制当局が調査を開始する前に、自らの企業スパイ活動についてすべてを白状する（打ち明ける）ことを決意した。"
      }
    ],
    "hint": {
      "en": "The whistleblower wants to confess his illegal 'corporate espionage activities' before getting caught by the agency.",
      "ja": "内部告発者は、当局に捕まる前に、自らの違法な「企業スパイ活動」について告白したいと考えています。"
    },
    "explanation": "【正解】make a clean breast of\n\n【日本語解説】\n「規制当局による正式な捜査開始前に、自らが行った企業スパイ行為（corporate espionage）をすべて『白状する、打ち明ける（make a clean breast of）』」という告白の文脈です。\n\n【英語解説】\n'Make a clean breast of' means to confess completely to clear one's conscience.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the preposition 'of' right after the blank. 'Make a clean breast of [wrongdoing]' is the complete phrase to denote a full confession of guilt.",
        "ja": "こんにちは！空所の直後にある前置詞 'of' に注目してください。「[悪事]をすべて打ち明ける（make a clean breast of ...）」は、罪の完全な告白を意味する完全な熟語です。"
      },
      "haruka": {
        "en": "Hello. Corporate espionage (spying) carries severe legal penalties. Confessing early is a strategic decision to mitigate consequences. This idiom perfectly describes this dramatic act of self-disclosure.",
        "ja": "皆さんこんにちは。企業スパイ（espionage）は深刻な法的処罰を伴います。早期に告白することは、結果を緩和するための戦略的な決断です。このイディオムは、この劇的な自己開示の行為を完璧に表現しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_skirt_around_the_issue_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Rather than answering the journalist's direct question about the deficit, the minister chose to _______.",
    "options": ["skirt around the issue", "fend for himself", "read between the lines", "bite the bullet"],
    "correct": "skirt around the issue",
    "meaning": "問題を回避する、はぐらかす",
    "sentences": [
      {
        "en": "Rather than answering the journalist's direct question about the deficit, the minister chose to skirt around the issue.",
        "ja": "赤字に関するジャーナリストの直接的な質問に答えるのではなく、大臣はその問題を回避すること（はぐらかすこと）を選んだ。"
      }
    ],
    "hint": {
      "en": "The minister is avoiding 'answering the direct question' and instead talks around the topic.",
      "ja": "大臣は「直接的な質問に答えること」を避け、代わりにトピックの周辺をごまかして話しています。"
    },
    "explanation": "【正解】skirt around the issue\n\n【日本語解説】\n「財政赤字（deficit）に対する記者のストレートな質問に直接答えるのを嫌った大臣」がとった態度は、「問題をはぐらかし、核心を徹底的に回避する（skirt around the issue）」ことでした。\n\n【英語解説】\n'Skirt around the issue' means to avoid talking about the main topic directly.",
    "advice": {
      "mika": {
        "en": "Hi! 'Rather than answering direct' is the clue. The minister dodged the bullet by choosing to skirt around the issue, talking about everything except the actual deficit!",
        "ja": "こんにちは！「直接答える代わりに（Rather than answering direct）」が手がかりです。大臣は問題を回避する（skirt around the issue）ことを選択し、実際の赤字以外のすべてのことについて語ることで、追及をはぐらかしたのです！"
      },
      "haruka": {
        "en": "Hello everyone. In political reporting and critique, 'skirting around the issue' highlights evasive rhetoric. It is a highly useful phrase to analyze public relations defensive tactics.",
        "ja": "皆さんこんにちは。政治の報道や批判において、「問題を回避すること（skirting around the issue）」は回避的なレトリックを浮き彫りにします。広報の防衛的タクティクスを分析する上で極めて有用なフレーズです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bide_one_s_time_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The cunning corporate rival decided to _______, waiting for the CEO's retirement before proposing the radical restructuring plan.",
    "options": ["bide his time", "bring to a halt", "nip in the bud", "weather the storm"],
    "correct": "bide his time",
    "meaning": "時期を待つ、好機を待つ",
    "sentences": [
      {
        "en": "The cunning corporate rival decided to bide his time, waiting for the CEO's retirement before proposing the radical restructuring plan.",
        "ja": "狡猾な企業ライバルは、急進的な再構築案を提案する前に、CEOの退職を待って時期を待つ（好機を待つ）ことにした。"
      }
    ],
    "hint": {
      "en": "The rival is 'waiting for the retirement' before taking action, showing a calculated, patient delay.",
      "ja": "ライバルは行動を起こす前に「退職を待って」おり、計算された、忍耐強い延期（好機待ち）を示しています。"
    },
    "explanation": "【正解】bide his time\n\n【日本語解説】\n「急進的なリストラ案を提案する最適なタイミングを伺うため、CEOが正式に退職するまで『時期を待つ（bide his time）』」という戦略的な行動です。\n\n【英語解説】\n'Bide one's time' means to wait patiently for a good opportunity before taking action.",
    "advice": {
      "mika": {
        "en": "Hi! The reflexive pronoun changes to 'his' because the subject is 'rival' (masculine/singular here). 'Bide his time' shows he is acting like a patient chess player!",
        "ja": "こんにちは！主語が 'rival'（ここでは男性・単数）であるため、再帰代名詞の部分が 'his' に変化しています。「彼が時期を待つ（bide his time）」は、彼が忍耐強いチェスプレイヤーのように行動していることを示しています！"
      },
      "haruka": {
        "en": "Hello. 'Cunning' means devious or sly. In competitive markets, launching a plan prematurely can lead to failure. 'Bide one's time' highlights this strategic patience perfectly.",
        "ja": "皆さんこんにちは。'cunning' とは狡猾な、または悪賢いという意味です。競争の激しい市場では、計画を早急に立ち上げると失敗につながることがあります。'Bide one's time' は、この戦略的な忍耐強さを完璧に強調しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_curry_favor_with_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The court courtier constantly praised the king's mediocre paintings in an attempt to _______ the monarch.",
    "options": ["curry favor with", "make a clean breast of", "play second fiddle to", "burn the midnight oil"],
    "correct": "curry favor with",
    "meaning": "機嫌を取る、おもねる",
    "sentences": [
      {
        "en": "The court courtier constantly praised the king's mediocre paintings in an attempt to curry favor with the monarch.",
        "ja": "宮廷の廷臣は、君主に気に入られようと（機嫌を取ろうと）、王の凡庸な絵画を絶えず称賛した。"
      }
    ],
    "hint": {
      "en": "The courtier is praising 'mediocre paintings' of a king to get into his good graces or gain influence.",
      "ja": "廷臣は、王の恩恵を受けたり影響力を得たりするために、王の「凡庸な絵（mediocre paintings）」を意図的に褒めておべっかを使っています。"
    },
    "explanation": "【正解】curry favor with\n\n【日本語解説】\n「王の凡庸な絵（mediocre paintings）を必要以上に絶賛することで、何とか王（monarch）に気に入られようと『おもねる、機嫌を取る（curry favor with）』」という卑屈な文脈です。\n\n【英語解説】\n'Curry favor with' means to flatter someone in power to gain personal advantages.",
    "advice": {
      "mika": {
        "en": "Hi! To praise mediocre art just to please a king is the ultimate definition of trying to 'curry favor with' someone in power. It carries a critical and sarcastic tone.",
        "ja": "こんにちは！王を喜ばせるためだけに凡庸な芸術を称賛することは、権力のある人物の「機嫌を取ろうとする（curry favor with）」ことの究極の定義です。批判的で皮肉なトーンを帯びています。"
      },
      "haruka": {
        "en": "Hello everyone. A 'courtier' is a person who attends a royal court. The political dynamics of monarchies are heavily driven by such flattery. This idiom captures this sycophantic behavior perfectly.",
        "ja": "皆さんこんにちは。'courtier' とは宮廷に仕える廷臣のことです。君主制の政治的ダイナミクスは、このようなお世辞によって強く動かされていました。このイディオムは、このへつらうような行動を完璧に捉えています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_throw_cold_water_on_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We were very excited about the marketing strategy, but the financial director managed to _______ our plans.",
    "options": ["throw cold water on", "gain the upper hand", "bring to a halt", "spill the beans"],
    "correct": "throw cold water on",
    "meaning": "水を差す、ケチをつける",
    "sentences": [
      {
        "en": "We were very excited about the marketing strategy, but the financial director managed to throw cold water on our plans.",
        "ja": "私たちはマーケティング戦略に非常に興奮していたが、財務責任者は私たちの計画に水を差す（ケチをつける）結果となった。"
      }
    ],
    "hint": {
      "en": "The team was 'very excited', but the director discouraged them and killed their enthusiasm.",
      "ja": "チームは「非常に興奮して」いましたが、責任者が彼らを落胆させ、その熱意をそいでしまったことを表します。"
    },
    "explanation": "【正解】throw cold water on\n\n【日本語解説】\n「マーケティング戦略（marketing strategy）に対して非常に盛り上がっていた（very excited）チーム」の熱意を、財務ディレクターが予算などの冷たい現実を突きつけて「意気消沈させた、水を差した（throw cold water on）」という構図です。\n\n【英語解説】\n'Throw cold water on' means to discourage or dampen enthusiasm for plans or ideas.",
    "advice": {
      "mika": {
        "en": "Hi! This is a classic clash between creative excitement and cold financial reality. The financial director 'threw cold water on' the ideas by raising budget problems.",
        "ja": "こんにちは！これは、創造的な興奮と冷酷な財務的現実との古典的な衝突です。財務責任者は、予算の問題を提起することで、アイデアに「水を差した（threw cold water on）」のです。"
      },
      "haruka": {
        "en": "Hello. Dampening enthusiasm for a proposed plan is commonly described using this idiom in corporate narratives. It illustrates a sudden, discouraging veto of innovation.",
        "ja": "皆さんこんにちは。提案された計画に対する熱意を挫くことは、企業の物語において一般的にこのイディオムを使って描写されます。革新に対する突然の、落胆させるような拒否権（ボイコット）を描写しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_nip_in_the_bud_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "By setting up immediate support groups, the principal hoped to _______ bullying behaviors in the school.",
    "options": ["nip in the bud", "fend for himself", "weather the storm", "bite the bullet"],
    "correct": "nip in the bud",
    "meaning": "芽のうちに摘み取る、未然に防ぐ",
    "sentences": [
      {
        "en": "By setting up immediate support groups, the principal hoped to nip in the bud bullying behaviors in the school.",
        "ja": "即座のサポートグループを立ち上げることで、校長は学校内のいじめ行為を芽のうちに摘み取る（初期段階で未然に防ぐ）ことを望んだ。"
      }
    ],
    "hint": {
      "en": "The principal wants to stop 'bullying behaviors' at a very early stage before they can grow into a severe systemic problem.",
      "ja": "校長は、いじめ行為が深刻なシステム上の問題に発展する前の、ごく初期の段階でそれを止めたいと考えています。"
    },
    "explanation": "【正解】nip in the bud\n\n【日本語解説】\n「学校内のいじめ行為（bullying behaviors）が巨大化して修復不可能になる前に、即座にサポートグループを作って『初期段階で抑え込む、芽のうちに摘み取る（nip in the bud）』」という教育現場の重要な予防措置です。\n\n【英語解説】\n'Nip in the bud' means to stop something bad at an early stage before it can develop into a larger problem.",
    "advice": {
      "mika": {
        "en": "Hi! 'Nip in the bud' is perfect here because it indicates proactive action to stop a negative behavior (bullying) before it spreads throughout the school.",
        "ja": "こんにちは！'nip in the bud' はここでは完璧です。なぜなら、ネガティブな行為（いじめ）が学校全体に広がる前に、それを阻止するための先見的な行動を示しているからです。"
      },
      "haruka": {
        "en": "Hello everyone. Proactive intervention is the core of successful school management. The idiom 'nip in the bud' highlights this philosophy of early mitigation. It is highly valued in educational and psychological texts.",
        "ja": "皆さんこんにちは。先見的な介入は、学校管理の成功の核心です。イディオム 'nip in the bud' は、この早期緩和の哲学を強調しています。教育や心理学の文章で非常に高く評価される表現です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_go_down_the_drain_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Due to a technical software glitch, all of our hard work on the database design went _______.",
    "options": ["down the drain", "to a halt", "between the lines", "an arm and a leg"],
    "correct": "down the drain",
    "meaning": "無駄になる、水の泡になる",
    "sentences": [
      {
        "en": "Due to a technical software glitch, all of our hard work on the database design went down the drain.",
        "ja": "技術的なソフトウェアの不具合により、データベース設計における私たちの懸命な努力がすべて無駄になった（水の泡になった）。"
      }
    ],
    "hint": {
      "en": "A 'software glitch' caused 'all of our hard work' to be completely lost or wasted.",
      "ja": "「ソフトウェアの不具合（software glitch）」により、「私たちの懸命な努力（all of our hard work）」が完全に失われ、無駄になってしまったことを示しています。"
    },
    "explanation": "【正解】down the drain\n\n【日本語解説】\n「ソフトウェアのバグ（technical glitch）により、データベース設計の懸命な努力（hard work）がすべて『無駄になった、水の泡になった（went down the drain）』」という、喪失の文脈です。\n\n【英語解説】\n'Go down the drain' means to be completely wasted, ruined, or lost forever.",
    "advice": {
      "mika": {
        "en": "Hi! The phrase is 'go down the drain'. Notice how 'went' is the past tense of 'go', and the blank holds 'down the drain' to complete the idiom!",
        "ja": "こんにちは！フレーズは 'go down the drain' です。'went' が 'go' の過去形であり、空所にはイディオムを完成させるための 'down the drain' が入ることに注目してください！"
      },
      "haruka": {
        "en": "Hello. Glitches and data loss are painful modern experiences. The idiom 'went down the drain' perfectly captures the frustration of seeing extensive efforts completely wasted in an instant.",
        "ja": "皆さんこんにちは。グリッチやデータの喪失は、現代における痛烈な体験です。イディオム 'went down the drain' は、多大な努力が一瞬にして完全に無駄になってしまう不満と焦燥感を完璧に捉えています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_pull_strings_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The candidate was accused of using his political connections to _______ and secure the lucrative building permit.",
    "options": ["pull strings", "gain the upper hand", "draw the line", "take under his wing"],
    "correct": "pull strings",
    "meaning": "裏で糸を引く、コネを使う",
    "sentences": [
      {
        "en": "The candidate was accused of using his political connections to pull strings and secure the lucrative building permit.",
        "ja": "その候補者は、有利な（儲かる）建設許可を確保するために、自らの政治的コネを利用して裏で手を回した（コネを使った）として非難された。"
      }
    ],
    "hint": {
      "en": "The candidate is using 'political connections' (influence) secretly behind the scenes to get a permit.",
      "ja": "候補者が許可を得るために、舞台裏で秘密裏に「政治的コネ（政治的影響力）」を利用していることを示しています。"
    },
    "explanation": "【正解】pull strings\n\n【日本語解説】\n「公式の選考ではなく、政治的なコネ（political connections）を行使して裏から手を回す、糸を引く（pull strings）」ことで、儲かる建設許可（building permit）を無理やり確保したとして非難されたという汚職文脈です。\n\n【英語解説】\n'Pull strings' means to use secret influence or connections behind the scenes.",
    "advice": {
      "mika": {
        "en": "Hi! 'Using connections to pull strings' is a very natural and common academic formulation. It represents using power behind the scenes to bypass official rules.",
        "ja": "こんにちは！「コネを利用して裏で手を回す（using connections to pull strings）」は、非常に自然で一般的な学術的表現です。公式のルールを回避するために舞台裏で権力を行使することを表しています。"
      },
      "haruka": {
        "en": "Hello everyone. In governance and regulatory compliance texts, 'pulling strings' represents a severe breach of fair play. It illustrates systemic nepotism and corruption. It is a highly analytical idiom.",
        "ja": "皆さんこんにちは。ガバナンスや規制遵守の文章において、「裏で糸を引くこと（pulling strings）」はフェアプレーに対する深刻な違反を象徴しています。組織的な身内びいき（コネ）や汚職を描写しています。極めて分析的なイディオムです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_read_between_the_lines_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you _______ of his speech, you will realize that he is actually announcing his resignation.",
    "options": ["read between the lines", "make a clean breast", "skirt around the issue", "spill the beans"],
    "correct": "read between the lines",
    "meaning": "行間を読む、真意を察する",
    "sentences": [
      {
        "en": "If you read between the lines of his speech, you will realize that he is actually announcing his resignation.",
        "ja": "彼のスピーチの行間を読む（真意を察する）ならば、彼が実は辞任を発表しているのだということに気づくでしょう。"
      }
    ],
    "hint": {
      "en": "To understand the hidden message behind the literal words of the speech.",
      "ja": "スピーチの文字通りの言葉の背後にある、隠されたメッセージを理解することを意味します。"
    },
    "explanation": "【正解】read between the lines\n\n【日本語解説】\n「スピーチの文字通りの言葉（lines）の背後に潜む『言外の意味、真意を察する（read between the lines）』」ことで、彼の公式な辞任表明（resignation）を理解できるという文脈です。\n\n【英語解説】\n'Read between the lines' means to find the hidden meaning in something written or spoken.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'you will realize that he is actually...'. He didn't say it directly, so you must read between the lines to find the hidden announcement of resignation!",
        "ja": "こんにちは！手がかりは「実は彼が...であることに気づくだろう（you will realize that he is actually...）」です。彼はそれを直接言わなかったため、隠された辞任の発表を見つけるためには行間を読まなければならないのです！"
      },
      "haruka": {
        "en": "Hello. High-level communication is often characterized by implicit messages. 'Read between the lines' is an essential analytical skill tested in reading comprehension. Make sure to master this phrase.",
        "ja": "皆さんこんにちは。高度なコミュニケーションは、しばしば暗示的なメッセージによって特徴づけられます。「行間を読む（read between the lines）」は、読解においてテストされる不可欠な分析的スキルです。このフレーズを必ずマスターしてください。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_ring_a_bell_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The name of the chemical compound didn't _______, so I had to search for its molecular structure online.",
    "options": ["ring a bell", "bide its time", "weather the storm", "fly off the handle"],
    "correct": "ring a bell",
    "meaning": "ピンとくる、聞き覚えがある",
    "sentences": [
      {
        "en": "The name of the chemical compound didn't ring a bell, so I had to search for its molecular structure online.",
        "ja": "その化学化合物の名前にはまったく聞き覚えがなかった（ピンとこなかった）ため、ネットでその分子構造を検索しなければならなかった。"
      }
    ],
    "hint": {
      "en": "The name was 'not familiar' or did not trigger any memory, forcing the speaker to search for it.",
      "ja": "その名前が「馴染みがなかった」か、あるいは何の記憶も呼び起こさなかったため、話者がそれを検索せざるを得なかったことを示しています。"
    },
    "explanation": "【正解】ring a bell\n\n【日本語解説】\n「その複雑な化学化合物（chemical compound）の名前が、自分の記憶にまったく『ピンとこない、聞き覚えがない（didn't ring a bell）』ため、インターネットで分子構造を調べるしかなかった」という状況です。\n\n【英語解説】\n'Ring a bell' means to sound familiar or evoke a vague memory.",
    "advice": {
      "mika": {
        "en": "Hi! The negative form 'didn't ring a bell' is extremely popular. It means 'I have never heard of that before' or 'It doesn't sound familiar at all'.",
        "ja": "こんにちは！否定形である 'didn't ring a bell' は日常会話で非常によく使われます。「それについて一度も聞いたことがない」あるいは「まったく聞き覚えがない」という意味です。"
      },
      "haruka": {
        "en": "Hello everyone. In listening dialogues, characters often say 'That name doesn't ring a bell' when asked about someone. Capturing this phrase immediately helps you identify their state of familiarity.",
        "ja": "皆さんこんにちは。リスニングの対話では、誰かについて尋ねられたときに登場人物が「その名前には聞き覚えがない（That name doesn't ring a bell）」とよく言います。このフレーズをキャッチすることで、彼らの馴染み具合（知っているかどうか）を即座に特定するのに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_under_one_s_wing_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The veteran journalist decided to _______ the rookie reporter, teaching him the secrets of investigative reporting.",
    "options": ["take under his wing", "draw the line", "pull strings", "play second fiddle to"],
    "correct": "take under his wing",
    "meaning": "庇護下に置く、面倒を見る、目をかける",
    "sentences": [
      {
        "en": "The veteran journalist decided to take under his wing the rookie reporter, teaching him the secrets of investigative reporting.",
        "ja": "ベテランジャーナリストはその新人記者を自分の庇護下に置き（面倒を見）、調査報道の秘密を彼に教えることにした。"
      }
    ],
    "hint": {
      "en": "The veteran decided to protect, guide, and mentor the 'rookie reporter' closely.",
      "ja": "ベテランが「新人記者（rookie reporter）」を密接に保護し、指導し、面倒を見ることを決意したことを表します。"
    },
    "explanation": "【正解】take under his wing\n\n【日本語解説】\n「ベテランジャーナリストが、新人記者（rookie reporter）に調査報道の極意を伝授するため、彼を『自分の庇護下に置いて面倒を見る（take under his wing）』」という、親身なメンターシップの文脈です。\n\n【英語解説】\n'Take under one's wing' means to guide, protect, or take care of an inexperienced person.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split construction here: 'take under his wing [the rookie reporter]'. It means the veteran is mentoring and protecting the newcomer.",
        "ja": "こんにちは！ここでの分割された構造「take under his wing [新人記者]」に注目してください。ベテランが新人を指導し、保護していることを意味します。"
      },
      "haruka": {
        "en": "Hello. In professional settings, mentoring is a highly valued practice. 'Take under one's wing' perfectly conveys a nurturing and protective mentorship, emphasizing personal development.",
        "ja": "皆さんこんにちは。プロフェッショナルな環境において、メンター制度（指導）は非常に高く評価される習慣です。'Take under one's wing' は、個人の成長を強調する、思いやりのある保護的な指導関係を完璧に伝えています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_weather_the_storm_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Analysts doubt whether the small bank has enough capital reserves to _______ of the upcoming recession.",
    "options": ["weather the storm", "nip in the bud", "go down the drain", "cost an arm and a leg"],
    "correct": "weather the storm",
    "meaning": "嵐を乗り切る、困難を切り抜ける",
    "sentences": [
      {
        "en": "Analysts doubt whether the small bank has enough capital reserves to weather the storm of the upcoming recession.",
        "ja": "アナリストたちは、その小規模銀行が来たるべき不況の嵐を乗り切る（困難を切り抜ける）のに十分な自己資本準備金を有しているかどうか疑問視している。"
      }
    ],
    "hint": {
      "en": "The bank needs enough 'capital reserves' to survive the crisis ('recession') without collapsing.",
      "ja": "銀行が崩壊することなく危機（「不況」）を生き延びるために、十分な「資本準備金」が必要であることを示唆しています。"
    },
    "explanation": "【正解】weather the storm\n\n【日本語解説】\n「来たるべき深刻な大不況（upcoming recession）という厳しい嵐」に対し、自己資金が十分でない小規模銀行が「何とか持ちこたえて生き残り、嵐を乗り切る（weather the storm）」ことができるかアナリストが懸念しているという典型的な金融論説の文脈です。\n\n【英語解説】\n'Weather the storm' means to survive a crisis or severe difficulty without serious damage.",
    "advice": {
      "mika": {
        "en": "Hi! 'Weather the storm of [crisis]' is a classic high-level combination. The upcoming recession is represented as a dangerous storm, and the bank must survive it!",
        "ja": "こんにちは！「〜の嵐を乗り切る（weather the storm of ...）」は定番の高度な組み合わせです。来たるべき不況が危険な嵐に例えられており、銀行はそれを生き延びなければなりません！"
      },
      "haruka": {
        "en": "Hello everyone. In banking and financial journalism, capital adequacy during crises is heavily monitored. The idiom 'weather the storm' perfectly illustrates a firm's capacity for systemic survival.",
        "ja": "皆さんこんにちは。銀行業務や金融ジャーナリズムにおいて、危機における自己資本の妥当性は非常に厳しく監視されます。イディオム 'weather the storm' は、企業の組織的な生存能力を完璧に描いています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_play_second_fiddle_to_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "For years, the talented researcher had to _______ his famous but less competent supervisor.",
    "options": ["play second fiddle to", "fend for himself", "curry favor with", "take under his wing"],
    "correct": "play second fiddle to",
    "meaning": "脇役に甘んじる、二番手に甘んじる",
    "sentences": [
      {
        "en": "For years, the talented researcher had to play second fiddle to his famous but less competent supervisor.",
        "ja": "何年もの間、その有能な研究者は、有名ではあるが能力の劣る上司の脇役（二番手）に甘んじなければならなかった。"
      }
    ],
    "hint": {
      "en": "The talented researcher is subordinate or treated as less important than his famous supervisor.",
      "ja": "有能な研究者が、有名な上司よりも従属的、あるいは重要でない立場として扱われていることを示しています。"
    },
    "explanation": "【正解】play second fiddle to\n\n【日本語解説】\n「極めて優秀な研究者（talented researcher）が、有名だが能力の劣る上司（less competent supervisor）の下で、長年にわたり『主役になれず二番手・脇役に甘んじる（play second fiddle to）』ことを余儀なくされた」という、キャリア闘争の文脈です。\n\n【英語解説】\n'Play second fiddle to' means to be subordinate or treated as less important than someone else.",
    "advice": {
      "mika": {
        "en": "Hi! The preposition 'to' after the blank is the key. You 'play second fiddle to' someone who gets all the credit, even if you are more competent!",
        "ja": "こんにちは！空所の後ろにある前置詞 'to' が鍵です。たとえ自分の方が有能であっても、すべての功績を独り占めする誰かの「脇役に甘んじる（play second fiddle to ...）」ということです！"
      },
      "haruka": {
        "en": "Hello. Academic hierarchies are often rigid. The idiom 'play second fiddle to' perfectly captures the frustration of highly talented individuals trapped under senior but less capable authority figures.",
        "ja": "皆さんこんにちは。学術界の階層構造（ヒエラルキー）はしばしば硬直しています。イディオム 'play second fiddle to' は、先輩でありながら能力の劣る権力者の下で立ち往生している、非常に有能な人々の不満を完璧に捉えています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_fly_off_the_handle_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We must discuss this budget issue calmly, so please promise me you won't _______.",
    "options": ["fly off the handle", "skirt around the issue", "throw cold water", "burn the midnight oil"],
    "correct": "fly off the handle",
    "meaning": "激怒する、自制心を失う",
    "sentences": [
      {
        "en": "We must discuss this budget issue calmly, so please promise me you won't fly off the handle.",
        "ja": "この予算の問題は冷静に話し合わなければならないので、どうか激怒しない（自制心を失わない）と約束してください。"
      }
    ],
    "hint": {
      "en": "The speaker wants to discuss 'calmly' and asks the listener not to get suddenly extremely angry.",
      "ja": "話者は「冷静に（calmly）」話し合いたいと考えており、聞き手に対して突然激怒しないよう求めています。"
    },
    "explanation": "【正解】fly off the handle\n\n【日本語解説】\n「この予算問題を『冷静に話し合いたい（discuss calmly）』」ため、聞き手に対して「突然怒り狂う、激怒して自制心を失う（fly off the handle）」ようなことはしないでほしいと懇願する文脈です。\n\n【英語解説】\n'Fly off the handle' means to lose one's temper suddenly and violently.",
    "advice": {
      "mika": {
        "en": "Hi! 'Discuss calmly' directly contrasts with 'fly off the handle'. It's a plea to keep emotions under control and not blow up in anger!",
        "ja": "こんにちは！「冷静に話し合う（Discuss calmly）」が 'fly off the handle' と直接対比されています。感情をコントロールし、怒りで爆発しないようにという願いです！"
      },
      "haruka": {
        "en": "Hello everyone. Professional communication requires emotional stability. The idiom 'fly off the handle' denotes an unprofessional, sudden outburst of anger. Understanding this in dialogs is highly useful.",
        "ja": "皆さんこんにちは。プロフェッショナルなコミュニケーションには感情の安定が求められます。イディオム 'fly off the handle' は、プロフェッショナルらしからぬ、突然の怒りの爆発を意味します。これを対話問題で理解しておくことは極めて有用です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_burn_the_midnight_oil_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "With the product launch scheduled for Monday, the entire development team had to _______ all weekend.",
    "options": ["burn the midnight oil", "make a clean breast", "read between the lines", "weather the storm"],
    "correct": "burn the midnight oil",
    "meaning": "夜遅くまで働く、徹夜する",
    "sentences": [
      {
        "en": "With the product launch scheduled for Monday, the entire development team had to burn the midnight oil all weekend.",
        "ja": "月曜日に製品の発売が予定されていたため、開発チーム全体が週末中ずっと夜遅くまで働かなければ（徹夜しなければ）ならなかった。"
      }
    ],
    "hint": {
      "en": "The team has a deadline 'scheduled for Monday' and must work heavily during the night/weekend to finish.",
      "ja": "チームには「月曜日に予定されている」締め切りがあり、完成させるために夜間や週末にわたって猛烈に働かなければならないことを意味します。"
    },
    "explanation": "【正解】burn the midnight oil\n\n【日本語解説】\n「月曜日に製品ローンチ（product launch）を控えた開発チーム全体」が、週末を返上して「夜遅くまで懸命に働く、徹夜する（burn the midnight oil）」必要があったという、ビジネスの過酷な締め切り前夜の光景です。\n\n【英語解説】\n'Burn the midnight oil' means to work or study late into the night.",
    "advice": {
      "mika": {
        "en": "Hi! Having a critical Monday deadline means the team had to work late into the night over the weekend—'burning the midnight oil' is the ultimate idiom for this hard-working dedication!",
        "ja": "こんにちは！月曜日の重要な締め切りがあるということは、チームが週末の夜遅くまで働かなければならなかったということです。「夜遅くまで働く（burning the midnight oil）」は、この懸命な献身を表す究極のイディオムです！"
      },
      "haruka": {
        "en": "Hello. Product launches are highly stressful periods in tech industries. The idiom 'burn the midnight oil' perfectly illustrates the intense, overtime efforts required to meet strict release timelines.",
        "ja": "皆さんこんにちは。製品の発売（ローンチ）は、テック業界において非常にストレスフルな時期です。イディオム 'burn the midnight oil' は、厳しいリリース日程に間に合わせるために求められる、集中的な時間外労働の努力を完璧に描いています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cost_an_arm_and_a_leg_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Renting a prime office space in central Tokyo will _______, so we should consider suburban alternatives.",
    "options": ["cost an arm and a leg", "fend for ourselves", "go down the drain", "jump on the bandwagon"],
    "correct": "cost an arm and a leg",
    "meaning": "法外な費用がかかる、非常に高くつく",
    "sentences": [
      {
        "en": "Renting a prime office space in central Tokyo will cost an arm and a leg, so we should consider suburban alternatives.",
        "ja": "東京の中心部で一等地のオフィススペースを借りることは法外な費用がかかる（非常に高くつく）ため、郊外の選択肢を検討すべきである。"
      }
    ],
    "hint": {
      "en": "Renting in 'central Tokyo' is so expensive that they must look for 'suburban alternatives' (cheaper options).",
      "ja": "「東京の中心部」で借りることは非常に高価であるため、「郊外の代替案（より安いオプション）」を探さなければならないことを示しています。"
    },
    "explanation": "【正解】cost an arm and a leg\n\n【日本語解説】\n「東京一等地のオフィス賃貸料（renting prime office in central Tokyo）」があまりにも「法外な価格である、非常に高くつく（cost an arm and a leg）」ため、郊外（suburban）の代替案を検討せざるを得ないという、極めて現実的でよく使われる文脈です。\n\n【英語解説】\n'Cost an arm and a leg' means to be extremely expensive.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'consider suburban alternatives'. Renting prime Tokyo space is notoriously expensive, so it will certainly 'cost an arm and a leg'!",
        "ja": "こんにちは！ここでの手がかりは「郊外の代替案を検討する（consider suburban alternatives）」です。東京の一等地の賃貸は信じられないほど高価であることで有名なので、確かに「法外な費用がかかる（cost an arm and a leg）」ことになります！"
      },
      "haruka": {
        "en": "Hello everyone. Budgetary constraints in startups are severe. The idiom 'cost an arm and a leg' illustrates an excessive financial burden that prompts strategic geographic relocation. It is highly useful in cost-analysis texts.",
        "ja": "皆さんこんにちは。スタートアップにおける予算の制約は深刻です。イディオム 'cost an arm and a leg' は、地理的な移転を促すような過度な財政的負担を描写しています。コスト分析の文章において非常に有用です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_jump_on_the_bandwagon_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Seeing the massive success of the eco-friendly brand, many fashion labels rushed to _______.",
    "options": ["jump on the bandwagon", "gain the upper hand", "nip in the bud", "spill the beans"],
    "correct": "jump on the bandwagon",
    "meaning": "勝ち馬に乗る、流行に乗る、便乗する",
    "sentences": [
      {
        "en": "Seeing the massive success of the eco-friendly brand, many fashion labels rushed to jump on the bandwagon.",
        "ja": "エコブランドの驚異的な成功を見て、多くのファッションレーベルがこぞって勝ち馬に乗ろうと（流行に便乗しようと）殺到した。"
      }
    ],
    "hint": {
      "en": "The fashion labels want to copy the popular 'eco-friendly' trend that is already highly successful.",
      "ja": "ファッションレーベルが、すでに大成功を収めている人気の「エコ」トレンドを模倣（便乗）したいと考えていることを表します。"
    },
    "explanation": "【正解】jump on the bandwagon\n\n【日本語解説】\n「環境対応ブランドの空前の大成功（massive success of eco-friendly brand）」を目にして、市場シェアを獲得するために他のファッションブランドがこぞって「勝ち馬・流行に便乗する（jump on the bandwagon）」という市場動向です。\n\n【英語解説】\n'Jump on the bandwagon' means to join a popular trend to share the benefits.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'massive success' of a trend. Fashion labels rushed to jump on the bandwagon to copy that success and make easy money from green consumers!",
        "ja": "こんにちは！手がかりはトレンドの「驚異的な成功（massive success）」です。ファッションブランドは、その成功を模倣して環境意識の高い消費者から簡単に稼ぐために、こぞって勝ち馬に乗ろう（jump on the bandwagon）としたのです！"
      },
      "haruka": {
        "en": "Hello. In marketing and consumer sociology, 'jumping on the bandwagon' represents a herd behavior designed to capture quick market share. It carries a slightly critical tone regarding lack of original innovation.",
        "ja": "皆さんこんにちは。マーケティングや消費者社会学において、「勝ち馬に乗る（jumping on the bandwagon）」ことは、素早く市場シェアを獲得するための群衆行動を表しています。独自のイノベーションの欠如に関する、やや批判的なトーンを帯びています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_spill_the_beans_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The corporate spy was paid heavily to _______ regarding the upcoming smartphone design.",
    "options": ["spill the beans", "make a clean breast", "ring a bell", "bite the bullet"],
    "correct": "spill the beans",
    "meaning": "秘密を漏らす、ばらす",
    "sentences": [
      {
        "en": "The corporate spy was paid heavily to spill the beans regarding the upcoming smartphone design.",
        "ja": "企業スパイは、近々発売されるスマートフォンのデザインに関する秘密を漏らす（ばらす）ために、多額の報酬を支払われた。"
      }
    ],
    "hint": {
      "en": "The spy is paid money to reveal confidential 'smartphone design' secrets to a rival company.",
      "ja": "スパイが競合他社に対して、極秘の「スマートフォンのデザイン」の秘密を明らかにするようお金を支払われていることを意味します。"
    },
    "explanation": "【正解】spill the beans\n\n【日本語解説】\n「ライバル社から多額の対価を支払われた企業スパイ（corporate spy）」が、次期スマホの極秘デザインの機密データを「漏らす、ばらす（spill the beans）」という完璧なスパイ文脈です。\n\n【英語解説】\n'Spill the beans' means to reveal secret information prematurely or unintentionally.",
    "advice": {
      "mika": {
        "en": "Hi! A spy's job is literally to steal secrets and 'spill the beans' to competitors. It means leaking confidential or highly secret information.",
        "ja": "こんにちは！スパイの仕事は文字通り、秘密を盗んで競合他社に「秘密を漏らす（spill the beans）」ことです。極秘情報や高度な機密情報をリークすることを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. Corporate espionage is heavily driven by leaks. The idiom 'spill the beans' represents the act of revealing these proprietary designs prematurely. It is highly useful in trade secret litigation contexts.",
        "ja": "皆さんこんにちは。企業スパイ活動は、情報漏洩によって強く推進されます。イディオム 'spill the beans' は、これらの特許デザインを時期尚早に明らかにする行為を表しています。営業秘密の訴訟関連の文脈において非常に有用です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_add_insult_to_injury_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The store refused to refund her money, and then, to _______, the manager accused her of shoplifting.",
    "options": ["add insult to injury", "curry favor", "throw cold water", "pull strings"],
    "correct": "add insult to injury",
    "meaning": "追い打ちをかける、さらに悪いことに",
    "sentences": [
      {
        "en": "The store refused to refund her money, and then, to add insult to injury, the manager accused her of shoplifting.",
        "ja": "店は彼女へのお金の返金を拒否し、その上さらに追い打ちをかけることに（悪いことには）、マネージャーは彼女を万引きで非難した。"
      }
    ],
    "hint": {
      "en": "The situation is already bad (no refund), and the manager makes it far worse by accusing her of a crime.",
      "ja": "すでに状況は悪い（返金なし）のですが、マネージャーは彼女を犯罪で告発することによって、事態をはるかに悪化させています。"
    },
    "explanation": "【正解】add insult to injury\n\n【日本語解説】\n「返金を拒否された（refused to refund）」という最悪の状況に、店舗のマネージャーから「万引きの疑いをかけられる（accused of shoplifting）」という「追い打ち・踏んだり蹴ったり（add insult to injury）」な二次被害が重なった状況です。\n\n【英語解説】\n'Add insult to injury' means to make a bad situation even worse by another harmful act.",
    "advice": {
      "mika": {
        "en": "Hi! Denying a refund is bad enough, but calling her a shoplifter is the ultimate insult! This perfect sequence of double bad events beautifully triggers 'add insult to injury'.",
        "ja": "こんにちは！返金を拒否されるだけでも十分に最悪ですが、万引き犯呼ばわりされるのは究極の侮辱です！この完璧な二重の悪い出来事のシーケンスが、'add insult to injury' を見事にトリガーしています。"
      },
      "haruka": {
        "en": "Hello. Treating customers with secondary hostility is a catastrophic error in customer service. This idiom captures this compounding of negative experiences perfectly.",
        "ja": "皆さんこんにちは。顧客サービスにおいて、顧客に対して二次的な敵意を持って対応することは致命的なエラーです。このイディオムは、このネガティブな体験の複合化を完璧に捉えています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bite_the_bullet_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Since the old server kept crashing, the company had to _______ and invest in a completely new IT infrastructure.",
    "options": ["bite the bullet", "fend for itself", "nip in the bud", "weather the storm"],
    "correct": "bite the bullet",
    "meaning": "歯を食いしばって耐える、意を決して実行する",
    "sentences": [
      {
        "en": "Since the old server kept crashing, the company had to bite the bullet and invest in a completely new IT infrastructure.",
        "ja": "古いサーバーがクラッシュし続けたため、会社は意を決して（歯を食いしばって）完全に新しいITインフラへの投資に踏み切らなければならかった。"
      }
    ],
    "hint": {
      "en": "The company had to finally accept a very expensive, painful, but necessary decision to replace their IT system.",
      "ja": "会社は最終的に、ITシステムを置き換えるという、非常に高価で痛みを伴うが、避けられない（必要な）決定を受け入れなければならなかったことを意味します。"
    },
    "explanation": "【正解】bite the bullet\n\n【日本語解説】\n「クラッシュし続ける古いサーバー」という危機的状況下で、会社が多額の資金を投じて「全新ITインフラへの投資という、痛みを伴うが避けられない決断を実行する（bite the bullet）」という文脈です。\n\n【英語解説】\n'Bite the bullet' means to face a difficult, painful, or unpleasant situation with courage and endurance.",
    "advice": {
      "mika": {
        "en": "Hi! Rebuilding IT infrastructure is incredibly expensive. The company had to bite the bullet and pay the heavy cost to avoid future server crashes.",
        "ja": "こんにちは！ITインフラの再構築は信じられないほど高価です。会社は将来のサーバークラッシュを避けるために、歯を食いしばって（意を決して）思い重い費用を支払わなければなりませんでした。"
      },
      "haruka": {
        "en": "Hello everyone. In digital transformation and change management contexts, upgrading legacy systems is a classic example of 'biting the bullet'. It involves high short-term friction for vital long-term viability.",
        "ja": "皆さんこんにちは。デジタルトランスフォーメーション（DX）やチェンジマネジメントの文脈において、レガシーシステムのアップグレードは「歯を食いしばって実行する（biting the bullet）」古典的な例です。長期的な生存能力のために、短期的な大きな摩擦を甘んじて受け入れることを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_leave_no_stone_unturned_16",
    "type": "idiom",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The medical researchers promised to _______ in their quest to find a cure for the rare genetic disease.",
    "options": ["leave no stone unturned", "bring to a halt", "draw the line", "take under their wing"],
    "correct": "leave no stone unturned",
    "meaning": "あらゆる手段を尽くす、徹底的に調査する",
    "sentences": [
      {
        "en": "The medical researchers promised to leave no stone unturned in their quest to find a cure for the rare genetic disease.",
        "ja": "医療研究者たちは、その希少な遺伝性疾患の治療法を見出すための探求において、あらゆる手段を尽くす（徹底的に調査する）ことを約束した。"
      }
    ],
    "hint": {
      "en": "The researchers will make every possible effort and investigate every angle to find a medical cure.",
      "ja": "研究者たちが医学的な治療法を見つけるために、あらゆる可能な努力を払い、すべての角度から徹底的に調査することを意味します。"
    },
    "explanation": "【正解】leave no stone unturned\n\n【日本語解説】\n「希少な難病（rare genetic disease）の治療法を見出す」という究極の目標のために、医療研究者たちが「あらゆる手を尽くす、隅々まで徹底的に調査する（leave no stone unturned）」という強い決意を表しています。\n\n【英語解説】\n'Leave no stone unturned' means to make every possible effort to find something or achieve a desired result.",
    "advice": {
      "mika": {
        "en": "Hi! Searching for a medical cure is a massive challenge. Promising to 'leave no stone unturned' shows their absolute commitment to exploring every single scientific possibility!",
        "ja": "こんにちは！医療研究者たちは、その希少な遺伝性疾患の治療法を見出すための探求において、あらゆる手段を尽くす（徹底的に調査する）ことを約束した。"
      },
      "haruka": {
        "en": "Hello. In clinical trials and drug discovery literature, this idiom emphasizes rigorous thoroughness. It reflects a scientific work ethic where no hypothesis is ignored. Keep this high-level phrase in your active repertoire.",
        "ja": "皆さんこんにちは。臨床試験や創薬の文献において、このイディオムは厳格な徹底さを強調します。いかなる仮説も無視しない科学的な労働倫理を反映しています。この高度なフレーズをぜひ覚えておきましょう。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Part 2) into vocab_units.js ===");

// 1. eiken_1_vocab_questions 配列の末尾に newVocabQuestions を挿入する
const vocabAnchor = 'export const eiken_1_fill_in_blank_questions = [';
const vocabIndex = content.indexOf(vocabAnchor);

if (vocabIndex === -1) {
  console.error("Error: Could not find eiken_1_fill_in_blank_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndex = content.lastIndexOf('];', vocabIndex);
if (lastBracketIndex === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_vocab_questions.");
  process.exit(1);
}

const vocabString = ",\n" + newVocabQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndex) + vocabString + "\n" + content.slice(lastBracketIndex);

// 2. eiken_1_fill_in_blank_questions 配列の末尾に newFillInQuestions を挿入する
const fillInAnchor = 'export const eiken_1_all_questions = [';
const fillInIndex = content.indexOf(fillInAnchor);

if (fillInIndex === -1) {
  console.error("Error: Could not find eiken_1_all_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndexFillIn = content.lastIndexOf('];', fillInIndex);
if (lastBracketIndexFillIn === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_fill_in_blank_questions.");
  process.exit(1);
}

const fillInString = ",\n" + newFillInQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndexFillIn) + fillInString + "\n" + content.slice(lastBracketIndexFillIn);

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Part 2 (50 questions with explanations) into vocab_units.js!");
