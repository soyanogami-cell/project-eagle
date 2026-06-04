import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 第19サイクル Part 2: 難関熟語25選 (語彙25問 + 空所補充25問 = 計50問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_walk_on_eggshells_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "walk on eggshells",
    "options": ["walk on eggshells", "wash one's hands of", "cross that bridge when we come to it", "cry wolf"],
    "correct": "walk on eggshells",
    "meaning": "細心の注意を払う、腫れ物に触るように接する、非常に慎重になる",
    "sentences": [
      {
        "en": "Ever since the massive merger, employees have been walking on eggshells around the temperamental new boss.",
        "ja": "大規模な合併以来、従業員たちは気分の浮き沈みの激しい新しいボスの周りで、腫れ物に触るように接して（細心の注意を払って）いる。"
      }
    ],
    "hint": {
      "en": "Be extremely cautious about one's words or actions to avoid offending someone.",
      "ja": "誰かを怒らせるのを避けるために、言葉遣いや行動について極めて慎重になること。"
    },
    "explanation": "【正解】walk on eggshells\n\n【日本語解説】\n「walk on eggshells」は「細心の注意を払う、腫れ物に触るように接する、非常に慎重に行動する」という一般的なイディオムです。割れやすい卵の殻（eggshells）の上を歩くように、相手の機嫌を損ねないようビクビクと細心の注意を払う様子を描写します。\n\n【英語解説】\n'Walk on eggshells' means to act or speak with extreme delicacy and caution around a sensitive or easily angered person.",
    "advice": {
      "mika": {
        "en": "Hi! If you step too hard, you'll crack the eggs! So walking on eggshells is about being super-duper careful not to make an easily angered person explode!",
        "ja": "こんにちは！強く踏み込むと卵の殻が割れちゃうから、'walk on eggshells' は怒りっぽい人の機嫌を損ねないように「超慎重になる」ことよ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate sociology, walking on eggshells indicates a low-trust environment. Toxic leadership often forces subordinates into constant self-censorship to avoid irrational outbursts.",
        "ja": "皆さんこんにちは。組織心理学において、腫れ物に触るような緊張状態（walking on eggshells）は低信頼社会を示します。高圧的な指導者が部下に自己検閲を強いるからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_wash_ones_hands_of_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "wash one's hands of",
    "options": ["wash one's hands of", "cross that bridge when we come to it", "cry wolf", "dont count your chickens"],
    "correct": "wash one's hands of",
    "meaning": "（〜から）手を引く、関係を絶つ、責任を放棄する",
    "sentences": [
      {
        "en": "After years of funding the failing business, the primary investor decided to wash his hands of the entire venture.",
        "ja": "何年も失敗続きのビジネスに資金提供を行ってきた後、主要な投資家はそのベンチャー全体から手を引く（関係を絶つ）ことに決定した。"
      }
    ],
    "hint": {
      "en": "Disclaim any further responsibility for or connection with someone or something.",
      "ja": "誰かや何かに対するこれ以上の責任や関係性を拒否すること。"
    },
    "explanation": "【正解】wash one's hands of\n\n【日本語解説】\n「wash one's hands of」は「〜から完全に手を引く、関係を断絶する、責任を放棄する」という意味のイディオムです。新約聖書においてポンテオ・ピラトがイエス・キリストの裁判で自己の責任を免れるために群衆の前で手を洗ったエピソードが語源です。\n\n【英語解説】\n'Wash one's hands of' means to refuse to have any further involvement or take responsibility for a problem or relationship.",
    "advice": {
      "mika": {
        "en": "Hi! Washing your hands means you scrub away all the dirt! So washing your hands of a failing project means you wipe away all your responsibility for it!",
        "ja": "こんにちは！手を洗って汚れをスッキリ落とすイメージね！「もう私の手は汚れていません、責任は負いません」と完全に関係を断ち切ることよ！"
      },
      "haruka": {
        "en": "Hello. This biblical idiom represents a definitive disengagement. In legal and financial contexts, washing one's hands of toxic assets prevents ongoing liabilities.",
        "ja": "皆さんこんにちは。この聖書由来の熟語は「決定的な関係遮断」を意味します。金融や法務において、不良資産から手を引く（wash hands of）ことは不可欠な措置です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cross_that_bridge_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cross that bridge when we come to it",
    "options": ["cross that bridge when we come to it", "cry wolf", "dont count your chickens", "every cloud has a silver lining"],
    "correct": "cross that bridge when we come to it",
    "meaning": "その時が来たら考える、取り越し苦労をしない",
    "sentences": [
      {
        "en": "We don't know if the regulations will change next year, so let's cross that bridge when we come to it.",
        "ja": "来年規制が変わるかどうかは分からないので、その時が来たら考える（取り越し苦労をしない）ことにしよう。"
      }
    ],
    "hint": {
      "en": "Deal with a problem when it actually occurs, rather than worrying about it beforehand.",
      "ja": "問題が実際に発生したときに処理すること。事前に思い悩むのではなく。"
    },
    "explanation": "【正解】cross that bridge when we come to it\n\n【日本語解説】\n「cross that bridge when we come to it」は「その問題に直面したときに初めて対処する、今は取り越し苦労をしない」という、不確実な未来への健全な対処法を勧める格言的イディオムです。\n\n【英語解説】\n'Cross that bridge when we come to it' is a pragmatic idiom advising to address a future problem only when it arrives, rather than preemptively worrying.",
    "advice": {
      "mika": {
        "en": "Hi! The bridge is still miles away! Don't panic about walking over it right now—just walk to the edge and deal with it when you stand right in front of it!",
        "ja": "こんにちは！「橋（bridge）」はまだ遥か先にあるわ！今から渡り方を悩んでパニックにならず、目の前に到達した時に渡りましょうという前向きな割り切りよ！"
      },
      "haruka": {
        "en": "Hello everyone. In agile project management, crossing that bridge when we come to it avoids 'analysis paralysis', focusing limited resources on current, sprint-level objectives.",
        "ja": "皆さんこんにちは。アジャイル開発において、この「その時が来たら考える」というアプローチは、分析麻痺を防ぎ、現在のスプリント目標に集中するのに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cry_wolf_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cry wolf",
    "options": ["cry wolf", "dont count your chickens", "every cloud has a silver lining", "haste makes waste"],
    "correct": "cry wolf",
    "meaning": "オオカミ少年になる、嘘の警告で騒ぎを起こす、信用を失う",
    "sentences": [
      {
        "en": "If you keep crying wolf about minor system glitches, nobody will believe you when a real cyber attack happens.",
        "ja": "軽微なシステムエラーについて嘘の警告（オオカミ少年）を繰り返していると、本物のサイバー攻撃が起きた時に誰も信じてくれなくなるだろう。"
      }
    ],
    "hint": {
      "en": "Call for help when it is not needed, with the result that one is not believed when help is actually needed.",
      "ja": "助けが必要ないのに助けを求めること。その結果、本当に助けが必要なときに信じてもらえなくなること。"
    },
    "explanation": "【正解】cry wolf\n\n【日本語解説】\n「cry wolf」はイソップ童話の「オオカミと少年」に由来し、「オオカミが来た！と嘘の警告を繰り返し、いざ本当にオオカミ（本物の危機）が来た際に周囲の信頼を失って助けてもらえなくなる」状態を指します。\n\n【英語解説】\n'Cry wolf' means to issue false alarms repeatedly, resulting in a complete loss of credibility when a genuine crisis occurs.",
    "advice": {
      "mika": {
        "en": "Hi! You know the classic story! Don't lie about dangerous threats just to get attention, or you'll be eaten when the wolf actually shows up! Bad plan!",
        "ja": "こんにちは！おなじみのオオカミ少年の童話ね！注目されたいからって嘘の危険警告を繰り返すと、本物の危機の時に誰も助けてくれなくなっちゃうわよ！"
      },
      "haruka": {
        "en": "Hello. In security design, 'alarm fatigue' is the industrial equivalent of crying wolf. Too many false positives cause operators to ignore alerts, leading to security disasters.",
        "ja": "皆さんこんにちは。セキュリティにおいて「アラーム疲労」はオオカミ少年（crying wolf）の実務的例です。偽の検知が多すぎると、本物の警告をオペレーターが無視してしまいます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_dont_count_chickens_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "dont count your chickens",
    "options": ["dont count your chickens", "every cloud has a silver lining", "haste makes waste", "its always darkest before the dawn"],
    "correct": "dont count your chickens",
    "meaning": "捕らぬ狸の皮算用、時期尚早の計画をしない、あてにしない",
    "sentences": [
      {
        "en": "You haven't officially received the job offer yet, so don't count your chickens before they hatch.",
        "ja": "まだ公式な内定を受け取っていないのだから、捕らぬ狸の皮算用（孵化する前にひよこを数えるようなこと）をするな。"
      }
    ],
    "hint": {
      "en": "Do not depend on something that has not yet happened.",
      "ja": "まだ発生していない出来事をあてにして、先走った計画を立てないこと。"
    },
    "explanation": "【正解】dont count your chickens\n\n【日本語解説】\n「don't count your chickens (before they hatch)」は「孵（かえ）る前にひよこを数えるな ＝ 捕らぬ狸の皮算用、あてにならない成功を前提に先走るな」という意味の格言イディオムです。\n\n【英語解説】\n'Don't count your chickens' is a famous proverb warning against making plans based on assumptions that have not yet been realized or secured.",
    "advice": {
      "mika": {
        "en": "Hi! Eggs are fragile! Some of them might not hatch into chicks at all! So wait until you see the actual fluffy chicks before celebrating your wealth!",
        "ja": "こんにちは！卵は壊れやすいし、中には孵化しないものもあるわ！だから実際に可愛いひよこが生まれてくるまで、気が早いお祝いはダメよ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate finance, recognizing unrealized revenue before the contract is legally signed is a dangerous violation, embodying the error of counting chickens.",
        "ja": "皆さんこんにちは。財務において、契約が法的に締結される前に「未実現の収益」を計上することは監査違反であり、まさに「皮算用」の典型です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_silver_lining_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "every cloud has a silver lining",
    "options": ["every cloud has a silver lining", "haste makes waste", "its always darkest before the dawn", "make a mountain out of a molehill"],
    "correct": "every cloud has a silver lining",
    "meaning": "どんな不運にも光明はある、禍転じて福となす",
    "sentences": [
      {
        "en": "Losing my job was devastating, but it forced me to start my own business—every cloud has a silver lining.",
        "ja": "失職したことは衝撃的だったが、それが自分自身で起業するきっかけになった。どんな不運にも光明はある（怪我の功名）ものだ。"
      }
    ],
    "hint": {
      "en": "Every sad or difficult situation has a positive side or a hopeful aspect.",
      "ja": "どんなに悲しく困難な状況であっても、ポジティブな側面や希望の光があること。"
    },
    "explanation": "【正解】every cloud has a silver lining\n\n【日本語解説】\n「every cloud has a silver lining」は「どんな暗雲も、その裏側は太陽に照らされて銀色に輝いている ＝ どんなに困難で不幸な状況にも、必ず何か良い側面や希望の光がある」という意味の美しい格言です。\n\n【英語解説】\n'Every cloud has a silver lining' is a hopeful proverb suggesting that even in the darkest times, there is always a positive aspect to be found.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine a dark storm cloud in the sky. If you look closely at the edges, the sun is shining behind it, making a bright silver outline! There is always hope!",
        "ja": "こんにちは！空に浮かぶ暗い嵐の雲を想像して。よく見ると、裏側の太陽の光で輪郭が「銀色（silver lining）」に輝いているの！必ず希望はあるわ！"
      },
      "haruka": {
        "en": "Hello. This psychological coping mechanism of finding the silver lining is central to cognitive behavioral therapy, aiding individuals in overcoming severe personal trauma.",
        "ja": "皆さんこんにちは。「不運の中の光明（silver lining）」を探す心理メカニズムは、認知行動療法の中核であり、深刻な精神的トラウマを克服する助けとなります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_haste_makes_waste_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "haste makes waste",
    "options": ["haste makes waste", "its always darkest before the dawn", "make a mountain out of a molehill", "burn bridges"],
    "correct": "haste makes waste",
    "meaning": "急がば回れ、せいては事を仕損じる、あわてると無駄が多い",
    "sentences": [
      {
        "en": "Take your time double-checking the financial reports; remember that haste makes waste.",
        "ja": "財務レポートを再確認する時間は十分にとってください。せいては事を仕損じる（あわてると無駄なミスが生じる）ことを忘れないで。"
      }
    ],
    "hint": {
      "en": "Doing something too quickly often results in mistakes, leading to lost time and resources.",
      "ja": "物事をあまりにも急いで行うと間違いが生じやすく、結果として時間やリソースの無駄につながること。"
    },
    "explanation": "【正解】haste makes waste\n\n【日本語解説】\n「haste makes waste」は「急ぐと無駄が生じる ＝ 急がば回れ、せいては事を仕損じる」という意味の格言イディオムです。スピードばかり重視して慌てて行うとミスが増え、結局やり直す手間がかかるという教訓です。\n\n【英語解説】\n'Haste makes waste' is a cautionary proverb stating that rushing through tasks causes sloppy mistakes, wasting more time.",
    "advice": {
      "mika": {
        "en": "Hi! When you rush to clean your room and drop an expensive vase, breaking it—that is the exact definition of 'haste making waste'! Slow down!",
        "ja": "こんにちは！慌てて部屋を片付けようとして、高価な花瓶を落として割っちゃうようなこと！結局やり直しで時間もお金も無駄（waste）にしちゃうわ！"
      },
      "haruka": {
        "en": "Hello everyone. In manufacturing optimization studies, accelerating line speed beyond safe thresholds introduces defect cascades, illustrating how haste makes waste empirically.",
        "ja": "皆さんこんにちは。工場の生産管理において、安全基準を超えてライン速度を上げることは不良品の大量発生を招き、まさに「せいては事を仕損じる」を実証します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_darkest_before_dawn_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "its always darkest before the dawn",
    "options": ["its always darkest before the dawn", "make a mountain out of a molehill", "burn bridges", "cast pearls before swine"],
    "correct": "its always darkest before the dawn",
    "meaning": "夜明け前が一番暗い、苦境の後にこそ好機がやってくる",
    "sentences": [
      {
        "en": "Do not lose hope during this recession; remember that it's always darkest before the dawn.",
        "ja": "この大不況の中でも希望を失わないでください。夜明け前が一番暗い（苦境の極みの後に必ず好転が訪れる）ということを思い出して。"
      }
    ],
    "hint": {
      "en": "Things often seem at their worst right before they start to improve.",
      "ja": "状況が改善し始める直前が、最も深刻で最悪であるように思えることが多いこと。"
    },
    "explanation": "【正解】its always darkest before the dawn\n\n【日本語解説】\n「it's always darkest before the dawn」は「夜明け前が最も暗い ＝ どん底の苦境を耐え抜けば、必ず好転の兆し（夜明け）が訪れる」という、困難な挑戦や不況に直面している人々を強力に励ます格言です。\n\n【英語解説】\n'It's always darkest before the dawn' is an encouraging proverb suggesting that recovery or success is closest when circumstances appear most hopeless.",
    "advice": {
      "mika": {
        "en": "Hi! When the night is at its pitch-black peak, the sun is actually just about to peek over the horizon! Hold on a little longer—your victory is coming!",
        "ja": "こんにちは！夜が一番真っ暗になったその瞬間、実は太陽はすぐそこまで昇りかけているの！あともう少しだけ耐えて、必ず素晴らしい朝が来るわ！"
      },
      "haruka": {
        "en": "Hello. In historical cycles and capital market turnarounds, public panic reaches its absolute peak right before structural reforms initiate recovery, proving the utility of this metaphor.",
        "ja": "皆さんこんにちは。歴史や資本市場の底打ち（ターンアラウンド）において、社会の絶望が頂点に達した直後に構造改革が実を結ぶというのは、よくある真実です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_mountain_out_of_molehill_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "make a mountain out of a molehill",
    "options": ["make a mountain out of a molehill", "burn bridges", "cast pearls before swine", "dog-eat-dog"],
    "correct": "make a mountain out of a molehill",
    "meaning": "大げさに騒ぐ、針小棒大に言う、些細なことを重大視する",
    "sentences": [
      {
        "en": "It was just a minor administrative error; there's no need to make a mountain out of a molehill.",
        "ja": "それは単なる軽微な事務ミスに過ぎない。針小棒大に（もぐらの塚を山にするように大げさに）騒ぎ立てる必要は全くない。"
      }
    ],
    "hint": {
      "en": "Exaggerate a minor problem or setback out of all proportion.",
      "ja": "軽微な問題や後退を、あらゆる均衡を欠いて過剰に誇張すること。"
    },
    "explanation": "【正解】make a mountain out of a molehill\n\n【日本語解説】\n「make a mountain out of a molehill」は「もぐらの塚（molehill ＝ 極めて小さな土の山）を本物の山（mountain）のように騒ぎ立てる ＝ 些細な問題を大げさに取り上げて大騒ぎする、針小棒大に言う」という意味のイディオムです。\n\n【英語解説】\n'Make a mountain out of a molehill' means to treat a trivial difficulty as if it were a major catastrophe.",
    "advice": {
      "mika": {
        "en": "Hi! A molehill is just a tiny bump of dirt made by a cute mole! Don't treat it like Mount Everest! Relax, it's a minor thing!",
        "ja": "こんにちは！「モグラの土山（molehill）」なんて、お庭のちっちゃなデコボコに過ぎないわ！それをエベレスト山のように深刻に大騒ぎしちゃダメよ！"
      },
      "haruka": {
        "en": "Hello everyone. In workplace communication studies, managers who systematically make mountains out of molehills destroy employee psychological safety, encouraging hiding errors.",
        "ja": "皆さんこんにちは。小さなミスを大げさに叩く（make a mountain...）上司の下では、部下は心理的安全を失い、かえってミスを隠蔽するようになります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_burn_bridges_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "burn bridges",
    "options": ["burn bridges", "cast pearls before swine", "dog-eat-dog", "feather one's nest"],
    "correct": "burn bridges",
    "meaning": "背水の陣を敷く、後戻りできなくする、人間関係を修復不能にする",
    "sentences": [
      {
        "en": "Even if you dislike your current employer, don't burn your bridges when resigning; you may need their recommendation.",
        "ja": "たとえ現在の雇用主が嫌いであっても、退職する際に関係を修復不能に（後戻りできないように）するな。後で彼らの推薦状が必要になるかもしれない。"
      }
    ],
    "hint": {
      "en": "Destroy one's path or relations, leaving no option to return.",
      "ja": "自分の来た道や関係性を破壊し、後戻りする選択肢をなくすこと。"
    },
    "explanation": "【正解】burn bridges\n\n【日本語解説】\n「burn bridges（またはburn one's bridges）」は「橋を燃やす ＝ 後戻りできないようにする、背水の陣を敷く、人間関係を二度と修復できない形できっぱり断絶する」という意味のイディオムです。退職時に元の会社と喧嘩別れする際などによく使われる警告表現です。\n\n【英語解説】\n'Burn bridges' means to act in a way that makes it impossible to return to a previous state or repair past professional relationships.",
    "advice": {
      "mika": {
        "en": "Hi! If you cross a river and burn the bridge behind you, you can never go back! So when leaving a job, always stay polite and don't burn your bridges!",
        "ja": "こんにちは！川を渡った後にその「橋（bridge）」を燃やしたら、もう元の岸には戻れないわ！退職時も、絶対に礼儀を保って「喧嘩別れ（burn bridges）」しないこと！"
      },
      "haruka": {
        "en": "Hello. In career strategic planning, maintaining institutional goodwill is paramount. Burning bridges during corporate exit severely limits future recruitment and referral opportunities.",
        "ja": "皆さんこんにちは。キャリア形成において、前職との良好な関係維持は重要です。退職時に喧嘩別れ（burn bridges）することは、将来の転職や推薦の機会を自ら失うことになります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cast_pearls_swine_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cast pearls before swine",
    "options": ["cast pearls before swine", "dog-eat-dog", "feather one's nest", "gird up one's loins"],
    "correct": "cast pearls before swine",
    "meaning": "豚に真珠、猫に小判、価値のわからない人に無駄なことをする",
    "sentences": [
      {
        "en": "Trying to explain advanced calculus to toddlers is just casting pearls before swine.",
        "ja": "幼児に高等微積分を説明しようとすることは、まさに豚に真珠（猫に小判／価値のわからない者に無駄な労力を注ぐこと）である。"
      }
    ],
    "hint": {
      "en": "Offer valuable things to people who do not appreciate or understand them.",
      "ja": "価値を理解できない、または高く評価できない人に対して、価値あるものを提供すること。"
    },
    "explanation": "【正解】cast pearls before swine\n\n【日本語解説】\n「cast pearls before swine」は「豚の前に真珠を投げる ＝ 豚に真珠、猫に小判」という意味の、新約聖書（マタイによる福音書）に由来する非常に有名な格言です。価値を理解できない者に貴重なものを与える無駄骨を批判する際に使われます。\n\n【英語解説】\n'Cast pearls before swine' is a biblical idiom meaning to present something precious or beautiful to individuals who cannot comprehend its worth.",
    "advice": {
      "mika": {
        "en": "Hi! A pig has absolutely no use for a beautiful, expensive pearl necklace—it just wants mud and food! It's a waste of your beautiful pearls!",
        "ja": "こんにちは！泥遊びやご飯が大好きなブタさんに、高価な真珠（pearl）をあげても全く意味がないわよね！まさにリソースの無駄遣いのことよ！"
      },
      "haruka": {
        "en": "Hello everyone. In educational psychology and marketing, segmenting your audience ensures that resources are not wasted casting pearls before swine, targeting only those with prerequisite appreciation.",
        "ja": "皆さんこんにちは。教育心理学やマーケティングにおいて、ターゲット層の分析（セグメンテーション）は不可欠です。価値のわからない層に無駄なアピールをするのを避けるためです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_dog_eat_dog_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "dog-eat-dog",
    "options": ["dog-eat-dog", "feather one's nest", "gird up one's loins", "have a bone to pick"],
    "correct": "dog-eat-dog",
    "meaning": "食うか食われるかの、無慈悲な競争の、凄まじい共食いの",
    "sentences": [
      {
        "en": "The wall street stock market is a dog-eat-dog world where only the most aggressive traders survive.",
        "ja": "ウォール街の株式市場は、最もアグレッシブなトレーダーだけが生き残る、食うか食われるか（無慈悲な競争）の世界である。"
      }
    ],
    "hint": {
      "en": "A situation of fierce competition in which people are willing to harm each other in order to succeed.",
      "ja": "成功するために、人々が互いに傷つけ合うことを辞さないような、激しい競争状況。"
    },
    "explanation": "【正解】dog-eat-dog\n\n【日本語解説】\n「dog-eat-dog」は「犬が犬を食う ＝ 食うか食われるかの、無慈悲な、食い合いの激しい競争の」という意味の形容詞（または名詞的）表現です。生き残りのために道徳を捨てて争うようなビジネス界の弱肉強食を形容します。\n\n【英語解説】\n'Dog-eat-dog' describes a ruthless, hyper-competitive environment where individuals act solely in self-interest without ethical restraint.",
    "advice": {
      "mika": {
        "en": "Hi! Normal dogs are friends, but in a 'dog-eat-dog' world, they turn on each other for a single bone! It's a very harsh, brutal environment!",
        "ja": "こんにちは！普段のワンちゃんは仲良しだけど、「共食い（dog-eat-dog）」の世界では1つの骨をめぐって容赦なく襲い合う！とても血も涙もない弱肉強食の世界よ！"
      },
      "haruka": {
        "en": "Hello. In socio-political philosophy, a 'dog-eat-dog' state corresponds directly to Hobbes's concept of the state of nature, where life is solitary, poor, nasty, brutish, and short.",
        "ja": "皆さんこんにちは。社会哲学において、この弱肉強食の極限状態（dog-eat-dog）は、トマス・ホッブズが唱えた「万人の万人に対する闘争（自然状態）」の概念に直接対応します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_feather_ones_nest_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "feather one's nest",
    "options": ["feather one's nest", "gird up one's loins", "have a bone to pick", "in the blink of an eye"],
    "correct": "feather one's nest",
    "meaning": "私腹を肥やす、不正蓄財する、ぬくぬくと蓄える",
    "sentences": [
      {
        "en": "The politician was accused of using public reconstruction funds to feather his own nest.",
        "ja": "その政治家は、公的な復興基金を利用して自分自身の私腹を肥やした（不正に蓄財した）として告発された。"
      }
    ],
    "hint": {
      "en": "Make oneself rich, especially in an opportunistic or selfish way.",
      "ja": "自分自身を富ませること。特にお金儲けのチャンスを悪用して、あるいは利己的な方法で。"
    },
    "explanation": "【正解】feather one's nest\n\n【日本語解説】\n「feather one's nest」は「自分の巣に（他の鳥の）羽を敷き詰める ＝ 職権や地位を悪用して私腹を肥やす、不正に蓄財する」という意味のイディオムです。公金や他人の資金を自分の懐に入れて肥え太る悪行を批判する際に多用されます。\n\n【英語解説】\n'Feather one's nest' means to selfishly accumulate wealth or personal advantages by abusing one's official position or resources.",
    "advice": {
      "mika": {
        "en": "Hi! A bird collecting soft, comfortable feathers from other places to make its own home super warm and luxurious! In business, it means stealing public money to buy luxury cars!",
        "ja": "こんにちは！他の場所からふかふかの羽（feathers）をせっせと集めて、自分の巣をぬくぬくと温かくするイメージ！公金などを盗んで私腹を肥やす悪事のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. Public accountability audits are designed specifically to detect indicators of officers feathering their nests. Integrity and transparent tracing are paramount to public trust.",
        "ja": "皆さんこんにちは。公金横領や不正蓄財（feathering nests）を暴くことが会計監査の主目的です。公的信頼を保つためには、透明な資金追跡が不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_gird_up_loins_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "gird up one's loins",
    "options": ["gird up one's loins", "have a bone to pick", "in the blink of an eye", "kill two birds with one stone"],
    "correct": "gird up one's loins",
    "meaning": "覚悟を決める、褌を締め直す、戦闘準備をする",
    "sentences": [
      {
        "en": "With the critical litigation battle starting tomorrow, the defense team must gird up their loins.",
        "ja": "極めて重要な訴訟バトルが明日から始まるため、弁護団は覚悟を決めなければ（褌を締め直さなければ）ならない。"
      }
    ],
    "hint": {
      "en": "Prepare oneself for hard work, conflict, or a difficult journey.",
      "ja": "重労働、衝突、あるいは困難な旅に向けて自ら準備を整えること。"
    },
    "explanation": "【正解】gird up one's loins\n\n【日本語解説】\n「gird up one's loins」は「腰布をきゅっと引き締める ＝ 覚悟を決める、気を引き締める、決戦の準備をする」という意味の、聖書に由来する格調高いイディオムです。古代に長い衣を着ていた人々が、戦闘や労働の前に動きやすくするために腰（loins）をベルトで縛った（gird）動作が語源です。\n\n【英語解説】\n'Gird up one's loins' means to prepare mentally and physically for a coming struggle, challenge, or arduous task.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine a medieval knight tying their belt tight before stepping into a sword fight! It means get ready to fight and win! Tie your belt!",
        "ja": "こんにちは！中世の戦士が、剣の戦いに臨む前にベルトをきゅっと固く締め直すイメージ！「戦いの覚悟を決めて、気を引き締めろ！」という意味よ！"
      },
      "haruka": {
        "en": "Hello. 'Gird up one's loins' originates from biblical passages. In modern legal and high-stakes business reading, it emphasizes a strategic, steel-willed preparation for trial or hostile audits.",
        "ja": "皆さんこんにちは。この表現は聖書に由来します。現代のビジネスや法廷劇の読解において、買収監査や裁判に臨む強固な戦略的「戦闘準備・覚悟」を強調します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bone_to_pick_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "have a bone to pick",
    "options": ["have a bone to pick", "in the blink of an eye", "kill two birds with one stone", "make both ends meet"],
    "correct": "have a bone to pick",
    "meaning": "苦情がある、決着をつけるべき問題がある、言いたいことがある",
    "sentences": [
      {
        "en": "Excuse me, manager, but I have a bone to pick with you regarding the unpaid overtime hours on my check.",
        "ja": "すみませんマネージャー、私の給与小切手の未払い残業時間に関して、あなたに苦情（決着をつけるべき話）があるのですが。"
      }
    ],
    "hint": {
      "en": "Have a grievance that needs to be talked out or resolved with someone.",
      "ja": "誰かと話し合って解決する必要がある、不満や苦情を抱いていること。"
    },
    "explanation": "【正解】have a bone to pick\n\n【日本語解説】\n「have a bone to pick (with someone)」は「（人に）苦情がある、言いたいことがある、解決すべき文句がある」という意味のイディオムです。犬が骨（bone）の肉をきれいにしゃぶり尽くす（pick）ために長い時間格闘する様子から来ており、「きっちり白黒つけるべき未解決の文句」を抱えている状態を指します。\n\n【英語解説】\n'Have a bone to pick' means to have a complaint or dispute that needs to be discussed and settled with a specific person.",
    "advice": {
      "mika": {
        "en": "Hi! Picture two dogs fighting and chewing on a single bone until they resolve who gets it! If you have a bone to pick, you have a bone of complaint to chew with someone!",
        "ja": "こんにちは！2匹のワンちゃんが、1本の骨をめぐって「これ私のなんだけど！」と噛み合っているイメージ。未解決の苦情を抱えている状態よ！"
      },
      "haruka": {
        "en": "Hello everyone. In professional HR mediation, addressing employees who have a bone to pick with management promptly prevents the accumulation of toxic resentment, ensuring harmony.",
        "ja": "皆さんこんにちは。人事管理において、上司に対して苦情を抱いている（have a bone to pick）従業員の声を迅速に処理することは、組織内の不満蓄積を防ぐのに極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_blink_of_eye_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "in the blink of an eye",
    "options": ["in the blink of an eye", "kill two birds with one stone", "make both ends meet", "sour grapes"],
    "correct": "in the blink of an eye",
    "meaning": "瞬く間に、一瞬のうちに、あっという間に",
    "sentences": [
      {
        "en": "The stock prices crashed in the blink of an eye during the black swan event.",
        "ja": "そのブラックスワン現象の発生中、株価は一瞬のうちに（瞬く間に）崩壊した。"
      }
    ],
    "hint": {
      "en": "Extremely quickly; in an instant.",
      "ja": "極めて迅速に。一瞬のうちに。"
    },
    "explanation": "【正解】in the blink of an eye\n\n【日本語解説】\n「in the blink of an eye」は「瞬く間に、まばたきする一瞬の間に ＝ あっという間に、一瞬のうちに」という意味のイディオムです。物理的な時間の極めて短い瞬間を誇張を交えて表現する際に多用されます。\n\n//【英語解説】\n'In the blink of an eye' is an idiomatic phrase meaning in an extremely short period of time; instantly.",
    "advice": {
      "mika": {
        "en": "Hi! Just blink your eyes once! That takes less than a second, right? Anything that happens that fast—like a sudden lightning strike—happens in the blink of an eye!",
        "ja": "こんにちは！パチッと一回まばたき（blink）してみて！1秒もかからないわよね。それくらい超ハイスピードで起きる一瞬の出来事を指すのよ！"
      },
      "haruka": {
        "en": "Hello. In high-frequency algorithm trading, assets are bought and liquidated in the blink of an eye, requiring advanced telecommunication infrastructure to secure market profits.",
        "ja": "皆さんこんにちは。AIを用いた超高速アルゴリズム取引において、資産の売買はまさに「一瞬の間（blink of an eye）」に行われ、超高度なインフラを要します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_kill_two_birds_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "kill two birds with one stone",
    "options": ["kill two birds with one stone", "make both ends meet", "sour grapes", "take forty winks"],
    "correct": "kill two birds with one stone",
    "meaning": "一石二鳥、一度の行為で二つの目的を達成する",
    "sentences": [
      {
        "en": "Cycling to work is great because it saves money and keeps me fit—it kills two birds with one stone.",
        "ja": "自転車で通勤することは、お金の節約になりフィットネスも維持できるため素晴らしい。まさに一石二鳥（一回で二つの利益）である。"
      }
    ],
    "hint": {
      "en": "Achieve two aims at once with a single action.",
      "ja": "単一の行動によって、一度に2つの目的を達成すること。"
    },
    "explanation": "【正解】kill two birds with one stone\n\n【日本語解説】\n「kill two birds with one stone」は「一つの石で二羽の鳥を仕留める ＝ 一石二鳥」を意味する、世界的に最もよく使われるイディオムの一つです。一回の労力で同時に二つのプラスの効果を得るスマートな戦略を形容します。\n\n【英語解説】\n'Kill two birds with one stone' is a famous idiom meaning to accomplish two distinct goals with only a single action or resource.",
    "advice": {
      "mika": {
        "en": "Hi! You only throw one stone, but BAM! You get two birds for dinner! It's the ultimate smart lifestyle hack for saving time and energy!",
        "ja": "こんにちは！石を投げるのは一回だけなのに、晩ご飯の鳥が二羽も手に入るイメージ！時間や体力を省く「効率的でスマートなハック」のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate strategy, designing synergetic products that serve both domestic and global regulatory standards is a prime example of killing two birds with one stone.",
        "ja": "皆さんこんにちは。企業戦略において、国内とグローバルの両方の規制基準に同時適合する製品開発を行うことは、「一石二鳥」の模範的な事例です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_make_both_ends_meet_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "make both ends meet",
    "options": ["make both ends meet", "sour grapes", "take forty winks", "the last straw"],
    "correct": "make both ends meet",
    "meaning": "収支を合わせる、やりくりをする、生計を立てる",
    "sentences": [
      {
        "en": "With inflation rising, many low-income families are struggling to make both ends meet.",
        "ja": "インフレが上昇する中、多くの低所得世帯が収支を合わせる（やりくりをする／生計を立てる）のに苦労している。"
      }
    ],
    "hint": {
      "en": "Earn enough money to live without getting into debt.",
      "ja": "借金をすることなく生活するために、十分なお金を稼ぐこと。"
    },
    "explanation": "【正解】make both ends meet\n\n【日本語解説】\n「make both ends meet」は「収支の帳尻を合わせる、家計のやりくりをする、なんとか生計を維持する」という意味のイディオムです。1年の「始まり（start）」と「終わり（end）」の帳尻を合わせる、あるいは「収入（income）」と「支出（expenditure）」の二つの端（ends）をピッタリ結合させるイメージが語源です。\n\n【英語解説】\n'Make both ends meet' means to earn just enough money to cover your monthly living expenses without falling into debt.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine two ends of a rope (money coming in and money going out). You have to pull them tight to make them touch/meet! That is keeping a healthy budget!",
        "ja": "こんにちは！入ってくるお金と出ていくお金というロープの両端を引き寄せて、何とか結びつける（meet）イメージ！赤字にならずやりくりすることね！"
      },
      "haruka": {
        "en": "Hello. In developmental economics, 'struggling to make both ends meet' is analyzed as a poverty trap, where families are unable to invest in education due to high basic survival costs.",
        "ja": "皆さんこんにちは。開発経済学において、「やりくりに苦しむ（struggle to make both ends meet）」状態は貧困の罠と分析され、教育に自己投資する余力を奪います。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_sour_grapes_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "sour grapes",
    "options": ["sour grapes", "take forty winks", "the last straw", "throw in the towel"],
    "correct": "sour grapes",
    "meaning": "負け惜しみ、酸っぱい葡萄、見栄によるこき下ろし",
    "sentences": [
      {
        "en": "He claimed he didn't want the promotion anyway, but that was just sour grapes because he was rejected.",
        "ja": "彼はどうせ昇進など望んでいなかったと主張したが、それは自分が不採用になったことに対する単なる負け惜しみ（酸っぱい葡萄）だった。"
      }
    ],
    "hint": {
      "en": "An attitude in which someone criticizes or disdains something they want but cannot obtain.",
      "ja": "自分が望んでいるのに手に入れることができないものに対して、それを批判したり軽蔑したりする態度。"
    },
    "explanation": "【正解】sour grapes\n\n【日本語解説】\n「sour grapes」はイソップ童話の「酸っぱい葡萄」に由来し、「木に実っている葡萄が手に入らない狐が、負け惜しみとして『どうせあの葡萄は酸っぱくて不味いに違いない』と言い残して去った」エピソードから、自分が手に入れられなかった魅力的なものを貶める「負け惜しみ、嫉妬」を指します。\n\n【英語解説】\n'Sour grapes' refers to a disparaging attitude adopted towards something that one desires but is completely unable to attain.",
    "advice": {
      "mika": {
        "en": "Hi! You really want that beautiful candy, but when you can't have it, you scream 'That candy is ugly anyway!' That funny, jealous attitude is 'sour grapes'!",
        "ja": "こんにちは！本当は欲しくてたまらないのに、手に入らないからって「あんなのどうせ価値がないよ！」と貶めること。まさにイソップ童話のキツネさんね！"
      },
      "haruka": {
        "en": "Hello everyone. In psychoanalysis, 'sour grapes' represents a classic cognitive defense mechanism (rationalization) to protect self-esteem from the pain of rejection or failure.",
        "ja": "皆さんこんにちは。精神分析において、酸っぱい葡萄（sour grapes）は自己防衛規制（自己正当化）の典型で、落選のショックからプライドを守るために働きます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_forty_winks_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take forty winks",
    "options": ["take forty winks", "the last straw", "throw in the towel", "turn over a new leaf"],
    "correct": "take forty winks",
    "meaning": "仮眠をとる、うたた寝をする、ちょっと一眠りする",
    "sentences": [
      {
        "en": "I'm going to take forty winks on the sofa before the dinner guests arrive.",
        "ja": "ディナーのゲストたちが到着する前に、ソファで仮眠をとる（ちょっと一眠りする）つもりだ。"
      }
    ],
    "hint": {
      "en": "Take a short sleep during the day; a nap.",
      "ja": "日中に短い睡眠をとること。昼寝。"
    },
    "explanation": "【正解】take forty winks\n\n【日本語解説】\n「take forty winks」は「まばたきを40回する ＝ ちょっと一眠りする、仮眠をとる、うたた寝をする」という意味のユーモラスな口語イディオムです。短時間のシエスタやパワーナップを指す際に適した洗練表現です。\n\n【英語解説】\n'Take forty winks' is a colloquial, polite idiom meaning to take a brief nap during the day to restore energy.",
    "advice": {
      "mika": {
        "en": "Hi! Forty winks means closing and opening your eyes forty times! It's just a funny, old-fashioned way to say you're taking a quick, refreshing power nap!",
        "ja": "こんにちは！目を40回ぱちぱち（winks）させる時間！短時間でシャキッと元気になる「パワーナップ（お昼寝）」のチャーミングな表現よ！"
      },
      "haruka": {
        "en": "Hello. Sleep science indicates that taking forty winks (a twenty-minute nap) during post-lunch hours dramatically improves motor skills and logical concentration, preventing fatigue cascades.",
        "ja": "皆さんこんにちは。睡眠科学は、日中の20分程度の仮眠（forty winks）が、午後の運動能力や集中力を劇的に回復させ、知的パフォーマンス低下を防ぐことを裏付けています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_the_last_straw_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "the last straw",
    "options": ["the last straw", "throw in the towel", "turn over a new leaf", "under a cloud"],
    "correct": "the last straw",
    "meaning": "堪忍袋の緒が切れる限界、決定打となる最後の負担、我慢の限界",
    "sentences": [
      {
        "en": "When the car broke down after my terrible day at work, that was the last straw.",
        "ja": "仕事でひどい一日を過ごした後に車が故障したとき、それが我慢の限界（堪忍袋の緒が切れる決定打）だった。"
      }
    ],
    "hint": {
      "en": "The final irritation or rejection that makes a situation unbearable.",
      "ja": "状況を耐え難いものにする、最後のいら立ちや拒絶の要因。"
    },
    "explanation": "【正解】the last straw\n\n【日本語解説】\n「the last straw」は「（積もり積もった負担や不満の）最後の決定打、我慢の限界、堪忍袋の緒が切れる原因」を意味するイディオムです。ラクダの背中に藁（straw）を限界まで積んでいった際、最後の1本の藁（the last straw）が加わったことでラクダの背骨がポキリと折れてしまうという英語の諺（the straw that broke the camel's back）が語源です。\n\n【英語解説】\n'The last straw' refers to the final, seemingly minor problem in a series of setbacks that finally destroys someone's patience.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a poor camel carrying a mountain of heavy straw! You add just one tiny, light piece of straw on top, and BOOM! The camel collapses! That final straw is the limit!",
        "ja": "こんにちは！たくさんの荷物を背負ったラクダさんに、最後の軽いワラ（straw）を1本ポイッと乗せたら倒れちゃうイメージ！もう限界、我慢できない！という決定打よ！"
      },
      "haruka": {
        "en": "Hello everyone. In industrial relations, a minor scheduling shift might be the last straw that triggers a massive union strike, highlighting the volatility of accumulated workplace resentment.",
        "ja": "皆さんこんにちは。労使関係において、些細なシフト変更が、積もり積もった労働者の怒りに火をつける「最後の決定打（the last straw）」となり、ストライキを爆発させることがあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_throw_in_towel_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "throw in the towel",
    "options": ["throw in the towel", "turn over a new leaf", "under a cloud", "live up to"],
    "correct": "throw in the towel",
    "meaning": "降参する、白旗をあげる、諦める",
    "sentences": [
      {
        "en": "Despite facing severe financial difficulties, the entrepreneur refused to throw in the towel.",
        "ja": "深刻な財政難に直面しているにもかかわらず、その起業家は降参する（諦めて白旗をあげる）ことを拒否した。"
      }
    ],
    "hint": {
      "en": "State or show that one admits defeat or failure; give up.",
      "ja": "敗北や失敗を認めることを表明、または示すこと。諦めること。"
    },
    "explanation": "【正解】throw in the towel\n\n【日本語解説】\n「throw in the towel」は「タオルを（リング内に）投げ入れる ＝ 降参する、敗北を認めてギブアップする、諦める」という意味の、ボクシングに由来する超有名イディオムです。セコンドがタオルの投入でTKOを告げるシーンから派生しました。\n\n【英語解説】\n'Throw in the towel' is an idiom from boxing meaning to surrender, admit defeat, or abandon a struggling effort.",
    "advice": {
      "mika": {
        "en": "Hi! You are getting beat up in the boxing ring! Your coach throws a white towel into the center to stop the fight and save you! It means 'I give up!'",
        "ja": "こんにちは！ボクシングの試合でボコボコにされている時、コーチがリングに白いタオル（towel）を投げ入れて止めるイメージ！「降参する、ギブアップ！」という意味よ！"
      },
      "haruka": {
        "en": "Hello. In startup ecosystems, knowing when to throw in the towel is evaluated as a strategic virtue, preventing founders from burning remaining capital on unsalvageable business models.",
        "ja": "皆さんこんにちは。スタートアップにおいて、見込みのない事業から適切に撤退（throw in the towel）することは、無駄な資本燃焼を防ぐ戦略的知性として評価されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_turn_over_new_leaf_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "turn over a new leaf",
    "options": ["turn over a new leaf", "under a cloud", "live up to", "walk on eggshells"],
    "correct": "turn over a new leaf",
    "meaning": "心を入れ替える、改心して新たなスタートを切る、生活態度を改める",
    "sentences": [
      {
        "en": "After years of reckless spending, he promised to turn over a new leaf and start saving money.",
        "ja": "何年も無謀な出費を続けた後、彼は心を入れ替えて（新たなスタートを切って）お金を貯め始めると約束した。"
      }
    ],
    "hint": {
      "en": "Start to behave in a better or more responsible way.",
      "ja": "より良く、またはより責任ある方法で振る舞い始めること。"
    },
    "explanation": "【正解】turn over a new leaf\n\n【日本語解説】\n「turn over a new leaf」は「新しい本のページ（leaf）をめくる ＝ 心を入れ替える、改心する、過去の悪行や怠惰を反省して新しい生き方を始める」という意味のイディオムです。更生や態度改善を論じる際によく使われます。\n\n【英語解説】\n'Turn over a new leaf' means to reform one's behavior or character, initiating a fresh, improved lifestyle.",
    "advice": {
      "mika": {
        "en": "Hi! The 'leaf' here is actually an old English word for a page of a notebook! So turning a new leaf means turning to a clean, blank page to write a better life story!",
        "ja": "こんにちは！ここでの 'leaf' は実は「木の葉」じゃなくて「ノートの1ページ」のこと！汚れた過去のページをめくって、真っ白な新ページでやり直すことよ！"
      },
      "haruka": {
        "en": "Hello everyone. In rehabilitative criminology, providing ex-convicts with employment incentives is the most effective policy to aid them in turning over a new leaf and preventing recidivism.",
        "ja": "皆さんこんにちは。更生保護において、元受刑者に就労のインセンティブを提供することは、彼らが「改心してやり直す（turn over a new leaf）」のを助け、再犯を防ぐ最良の政策です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_under_a_cloud_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "under a cloud",
    "options": ["under a cloud", "live up to", "walk on eggshells", "wash one's hands of"],
    "correct": "under a cloud",
    "meaning": "疑いをかけられて、不評を買って、信用を失って",
    "sentences": [
      {
        "en": "The research scientist left the university under a cloud after accusations of data manipulation surfaced.",
        "ja": "データ改ざんの疑惑が浮上した後、その研究科学者は疑いをかけられた状態で（不評を買って）大学を去った。"
      }
    ],
    "hint": {
      "en": "Under suspicion or in disrepute.",
      "ja": "疑いをかけられている、あるいは不名誉な状態にあること。"
    },
    "explanation": "【正解】under a cloud\n\n【日本語解説】\n「under a cloud」は「（疑惑の）暗雲の下にいる ＝ 疑いをかけられて、不評を買って、グレーな疑惑の渦中で」という意味のイディオムです。不祥事や疑惑が未解決のまま、不名誉なグレーゾーンに置かれている人物を形容します。\n\n【英語解説】\n'Under a cloud' describes a state of being under intense suspicion, distrust, or facing public disapproval due to unresolved accusations.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine a dark rain cloud following you everywhere, making you look super suspicious and shady! You aren't officially guilty yet, but everyone is whispering!",
        "ja": "こんにちは！自分の頭の上にだけ真っ黒な雨雲（cloud）がずっとついて回っているイメージ！まだ公式に有罪ではないけれど、みんなから「怪しいぞ」と疑われているの！"
      },
      "haruka": {
        "en": "Hello. 'Leaving the organization under a cloud' is a severe career setback. In corporate security, individuals under a cloud regarding espionage are immediate subjects of clearance suspension.",
        "ja": "皆さんこんにちは。疑惑をかけられた状態（under a cloud）での退職は、キャリアに致命的な打撃を与えます。スパイ疑惑がある者は、直ちにアクセス権を剥奪されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_live_up_to_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "live up to",
    "options": ["live up to", "walk on eggshells", "wash one's hands of", "cross that bridge when we come to it"],
    "correct": "live up to",
    "meaning": "（期待・基準などに）応える、沿う、恥じない生き方をする",
    "sentences": [
      {
        "en": "The newly launched electric vehicle failed to live up to the high expectations of tech reviewers.",
        "ja": "新しく発売された電気自動車は、テクノロジー批評家たちの高い期待に応えることができなかった。"
      }
    ],
    "hint": {
      "en": "Fulfill or meet an expectation, standard, or promise.",
      "ja": "期待、基準、または約束を満たす、あるいはそれに適うこと。"
    },
    "explanation": "【正解】live up to\n\n【日本語解説】\n「live up to」は「（期待、要求、基準、評判などに）応える、沿う」という意味の極めて重要で頻出する熟語です。他者が課した高いハードルの高さに「自分のパフォーマンスを引き上げて達する」というニュアンスです。\n\n【英語解説】\n'Live up to' is a crucial phrasal verb meaning to meet, fulfill, or match a high standard, expectation, or reputation.",
    "advice": {
      "mika": {
        "en": "Hi! This is such a common and useful phrase! If your parents are famous doctors, you might feel pressure to live up to their legacy! It means rising to meet the standard!",
        "ja": "こんにちは！これは日常でもビジネスでも超頻出フレーズ！「期待に沿う、評判に恥じない実力を出す」という意味で、プレッシャーがかかるシーンによく使われるわ！"
      },
      "haruka": {
        "en": "Hello everyone. In consumer brand equity, a failure to live up to marketing promises triggers immediate cognitive dissonance among buyers, leading to severe brand erosion.",
        "ja": "皆さんこんにちは。ブランドマーケティングにおいて、約束された性能水準に応えられないこと（failure to live up to promises）は、即時の顧客離れを引き起こします。"
      }
    }
  }
];

const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_walk_on_eggshells_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Due to the boss's highly volatile temper, the staff felt they had to _______ at all times.",
    "options": ["walk on eggshells", "wash one's hands of", "cross that bridge when we come to it", "cry wolf"],
    "correct": "walk on eggshells",
    "meaning": "腫れ物に触るように接する、細心の注意を払う",
    "sentences": [
      {
        "en": "Due to the boss's highly volatile temper, the staff felt they had to walk on eggshells at all times.",
        "ja": "ボスの極めて気分の浮き沈みの激しい怒りっぽさのせいで、スタッフは常に腫れ物に触るように接しなければ（細心の注意を払わなければ）ならないと感じていた。"
      }
    ],
    "hint": {
      "en": "The staff are 'acting with absolute caution' to avoid triggering the boss's scary anger.",
      "ja": "上司の怒りの地雷を踏まないように、部下たちが「常にビクビクして細心の注意を払って」仕事をしている様子を描写します。"
    },
    "explanation": "【正解】walk on eggshells\n\n【日本語解説】\n「気分の浮き沈みが激しいボス（volatile boss）の怒りを買わないよう、社員たちが常に『細心の注意を払って・腫れ物に触るように（walk on eggshells）』行動していた」という、職場心理学における完璧な文脈です。\n\n【英語解説】\n'Walk on eggshells' is the correct idiom to describe acting with excessive delicacy and cautious panic to avoid offending an unstable authority.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'boss's highly volatile temper'. Under a boss like that, one loud laugh could get you in trouble, so you are walking on eggshells every day!",
        "ja": "こんにちは！手がかりは「ボスの激しい怒りっぽさ（volatile temper）」。そんな職場では、一歩間違えば爆発する卵の殻の上（walk on eggshells）にいる気分ね！"
      },
      "haruka": {
        "en": "Hello. Organizational behavior experts note that forcing teams to walk on eggshells severely hampers innovative risk-taking, as fear of failure suppresses creative input completely.",
        "ja": "皆さんこんにちは。チームメンバーに「腫れ物に触るような緊張感（walking on eggshells）」を強いることは、失敗への恐怖を生み、クリエイティブな提案を完全に麻痺させます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_wash_ones_hands_of_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Faced with constant compliance violations, the auditing firm decided to _______ the corrupt client.",
    "options": ["wash its hands of", "cross that bridge when we come to it", "cry wolf", "dont count your chickens"],
    "correct": "wash one's hands of",
    "meaning": "手を引く、関係を絶つ",
    "sentences": [
      {
        "en": "Faced with constant compliance violations, the auditing firm decided to wash its hands of the corrupt client.",
        "ja": "絶え間ないコンプライアンス違反に直面し、その監査法人は汚職まみれのクライアントから手を引く（関係を絶つ）ことに決定した。"
      }
    ],
    "hint": {
      "en": "The auditors 'completely severed their relationship and responsibility' with the illegal firm.",
      "ja": "法令違反を繰り返す悪質な企業との間に、監査法人が「責任を一切負わないよう完璧に手を引いた」状況を表します（※ 主語に合わせて `wash its hands of` に変化しています）。"
    },
    "explanation": "【正解】wash one's hands of\n\n【日本語解説】\n「法令違反（compliance violations）を続けるクライアントに対し、監査法人（auditing firm）が自己の評判を守るために完全に『関係を断ち切った・手を引いた（wash its hands of）』」という、監査モラルやビジネスリスク回避における完璧な文脈です。\n\n【英語解説】\n'Wash one's hands of' is the correct idiom to express severing ties and disclaiming any legal or moral responsibility for a problematic entity.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the slight change to match the auditing firm: 'wash its hands of'. It means they did not want their own brand reputation ruined by the client's dirty crimes!",
        "ja": "こんにちは！監査法人（単数名詞）に合わせて「wash its hands of（それの手を洗う）」になっているわね！泥棒企業に関わって自社に泥が跳ねるのを防ぐために、サッと手を引いたのよ！"
      },
      "haruka": {
        "en": "Hello everyone. In professional auditing standards, the decision to wash one's hands of a client is the ultimate self-defense measure when fraud is detected, preventing class-action lawsuits against the auditors.",
        "ja": "皆さんこんにちは。不正が検出された際、クライアントから手を引く（wash hands of）ことは、監査法人が後に集団訴訟に巻き込まれるのを防ぐための究極の自己防衛策です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cross_that_bridge_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We don't know if the competitor will launch a counter-product, so let's _______.",
    "options": ["cross that bridge when we come to it", "cry wolf", "dont count your chickens", "every cloud has a silver lining"],
    "correct": "cross that bridge when we come to it",
    "meaning": "その時が来たら考える",
    "sentences": [
      {
        "en": "We don't know if the competitor will launch a counter-product, so let's cross that bridge when we come to it.",
        "ja": "競合他社が対抗製品を出してくるかどうかは分からないので、その時が来たら考える（今は余計な心配をしない）ことにしよう。"
      }
    ],
    "hint": {
      "en": "The team should 'focus on their own current project' and deal with the rival's counter-attack only when it physically happens.",
      "ja": "まだ起きるかどうかも分からない競合の反撃について今から取り乱さず、「実際に問題が発生した段階で対処しよう」とチームを落ち着かせている文脈です。"
    },
    "explanation": "【正解】cross that bridge when we come to it\n\n【日本語解説】\n「競合が対抗手段をとるか（competitor's counter-product）は不確定なので、今から思い悩まず『その時が来たら対処する（cross that bridge when we come to it）』ことに決めた」という、ビジネス戦略策定における完璧な文脈です。\n\n【英語解説】\n'Cross that bridge when we come to it' is the perfect pragmatic idiom advising against wasting strategic resources on unverified future risks.",
    "advice": {
      "mika": {
        "en": "Hi! Rushing to change your plans based on a rumor of what a rival might do is silly! Just execute your current path, and deal with obstacles only when they show up!",
        "ja": "こんにちは！競合の「かもしれない」という噂だけで慌てて右往左往するのは非効率！自分たちの製品開発をやり遂げて、敵が動いた段階（cross that bridge）で戦えばいいのよ！"
      },
      "haruka": {
        "en": "Hello. In business game theory, crossing that bridge when we come to it is categorized as a reactive trigger strategy, conserving liquidity and cognitive resources until the opponent makes a verifiable move.",
        "ja": "皆さんこんにちは。ゲーム理論において、この「その時が来たら対処する」アプローチはトリガー戦略に分類され、敵が実際に動くまではリソースを温存する合理的な態度です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cry_wolf_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The IT department was warned not to _______ about minor server hiccups, as it made staff ignore critical alerts.",
    "options": ["cry wolf", "dont count your chickens", "every cloud has a silver lining", "haste makes waste"],
    "correct": "cry wolf",
    "meaning": "嘘の警告を出す、オオカミ少年になる",
    "sentences": [
      {
        "en": "The IT department was warned not to cry wolf about minor server hiccups, as it made staff ignore critical alerts.",
        "ja": "IT部門は、些細なサーバーの不調について大騒ぎ（オオカミ少年の嘘の警告）をしないよう警告された。なぜなら、それによってスタッフが重大な警告を無視するようになってしまったからだ。"
      }
    ],
    "hint": {
      "en": "The tech team is 'issuing too many fake warnings', making everyone desensitized to real emergencies.",
      "ja": "IT管理者が、取るに足りない些細なバグに対していちいち大げさな緊急アラートを発信するため、ユーザーが慣れてしまい「本物の重大トラブル発生」を無視するようになった危険を指摘しています。"
    },
    "explanation": "【正解】cry wolf\n\n【日本語解説】\n「些細なシステム障害（minor server hiccups）に対してIT部門が『オオカミ少年の警告（cry wolf）』を連発した結果、社員が本物の緊急警告をスルーするようになった」という、IT管理・アラート設計における完璧な文脈です。\n\n【英語解説】\n'Cry wolf' fits perfectly as an infinitive verb describing the act of generating false alarms that undermine future alert credibility.",
    "advice": {
      "mika": {
        "en": "Hi! If your phone alarm goes off fifty times a day for no reason, you will eventually throw it in the drawer! That is the danger of crying wolf with technology!",
        "ja": "こんにちは！どうでもいいバグで毎日50回も緊急ブザーが鳴ったら、絶対に無視するようになっちゃうわよね！あのシステム設計上のオオカミ少年（cry wolf）のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. In human factors engineering, 'alarm desensitization' due to crying wolf is a documented cause of flight disasters and power grid failures. Alerts must be highly prioritized.",
        "ja": "皆さんこんにちは。人間工学において、オオカミ少年（crying wolf）がもたらす「警告不感症」は、航空機事故や発電所メルトダウンの重大原因として警戒されています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_dont_count_chickens_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Until the venture capital money is in our bank account, please _______.",
    "options": ["dont count your chickens", "every cloud has a silver lining", "haste makes waste", "its always darkest before the dawn"],
    "correct": "dont count your chickens",
    "meaning": "捕らぬ狸の皮算用をするな",
    "sentences": [
      {
        "en": "Until the venture capital money is in our bank account, please don't count your chickens.",
        "ja": "ベンチャーキャピタルの資金が私たちの銀行口座に入るまでは、どうか捕らぬ狸の皮算用（孵化する前にひよこを数えるようなこと）をしないでください。"
      }
    ],
    "hint": {
      "en": "The startups must 'not spend money assuming they have won' until the funding is physically cleared.",
      "ja": "VC（ベンチャーキャピタル）からの投資合意書にサインがあっても、実際に送金されるまでは「お金が入った前提で予算を浪費する皮算用」をしてはならないという警告です。"
    },
    "explanation": "【正解】dont count your chickens\n\n【日本語解説】\n「ベンチャー投資の送金が完了する（money is in the account）までは、絶対に『捕らぬ狸の皮算用（dont count your chickens）』をしてはならない」という、スタートアップファイナンスにおける完璧な教訓の文脈です。\n\n【英語解説】\n'Don't count your chickens' is the correct warning against allocating budgets based on unfinalized promises or investments.",
    "advice": {
      "mika": {
        "en": "Hi! Startups are famous for spending VC money before the wire transfer actually clears, and then failing because the deal collapsed! Don't count your chickens!",
        "ja": "こんにちは！「投資契約が決まった」と浮かれて送金前に豪遊し、土壇場で破談になって倒産するベンチャーは山ほどあるわ！まさに『孵化前の皮算用』ね！"
      },
      "haruka": {
        "en": "Hello. Capital commitment is highly volatile until liquidity is finalized. Adhering to the wisdom of not counting chickens protects startups from sudden cash insolvency during contract friction.",
        "ja": "皆さんこんにちは。着金前の資金あて（counting chickens）は極めて危険です。契約が破談になった際、一瞬で黒字倒産するのを防ぐために、この格言を守るべきです。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Cycle 19 Part 2) into vocab_units.js ===");

// 1. eiken_1_vocab_questions の末尾に newVocabQuestions を挿入する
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

// 2. eiken_1_fill_in_blank_questions の末尾に newFillInQuestions を挿入する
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
console.log("✅ Successfully injected Cycle 19 Part 2 (50 questions with explanations) into vocab_units.js!");
