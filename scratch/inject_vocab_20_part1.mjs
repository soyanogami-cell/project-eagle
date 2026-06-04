import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 第20サイクル Part 1: GRE語彙25選 (語彙25問 + 空所補充25問 = 計50問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_gongoozler_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "gongoozler",
    "options": ["gongoozler", "grovelling", "guile", "halcyon"],
    "correct": "gongoozler",
    "meaning": "運河や工事などをぼんやり眺めている人、熱心な見物人",
    "sentences": [
      {
        "en": "The old canal locks attracted many a gongoozler on lazy Sunday afternoons.",
        "ja": "のどかな日曜日の午後、古い運河の水門には多くの見物人（ぼんやりと眺める人）が集まった。"
      }
    ],
    "hint": {
      "en": "An idle spectator who stares prolonged at activity on canals, construction sites, etc.",
      "ja": "運河の船の動きや工事現場などの活動を、長い間ぼんやりと見つめている物好きな見物人のこと。"
    },
    "explanation": "【正解】gongoozler\n\n【日本語解説】\n「gongoozler（ゴングーズラー）」は、イギリス英語に由来する非常にユニークな名詞で、「運河の船やロック（水門）の開閉、あるいは工事現場などを、特にすることもなく長時間ぼんやりと眺めている見物人・物好きな人」を意味します。GREや英検1級の超難関語彙・雑学・エッセイ文脈で稀に登場する、語彙の殿堂にふさわしい最高峰 of 最高峰の単語です。\n\n【英語解説】\n'Gongoozler' is an informal British term for a person who enjoys staring prolonged and idly at activity on canals, locks, or construction sites.",
    "advice": {
      "mika": {
        "en": "Hi! What a funny-sounding word, right? A 'gongoozler' is someone who just stands there, eyes wide open, staring at boats or diggers without doing anything! Are you a gongoozler when you see big excavators at a construction site?",
        "ja": "こんにちは！響きがとっても面白い言葉よね！'gongoozler' は、工事現場や運河の船を何するでもなくぼーっと突っ立って見つめている「物好きな見物人」のこと！道路工事でショベルカーが動いてるのをつい立ち止まって見ちゃうこと、ない？まさにそれよ！"
      },
      "haruka": {
        "en": "Hello. Historically, 'gongoozler' originated in the late 19th century canal culture of England. It refers to the idle onlookers who watched the working boatmen. It is used today to describe any casual, passive spectator fascinated by mundane engineering processes.",
        "ja": "皆さんこんにちは。'gongoozler' は19世紀後半のイギリスの運河文化に由来し、働く船頭たちをぼんやり眺めていた見物人を指していました。現代では、ありふれた土木工事や作業工程をじっと観察する受動的で物好きな観察者をユーモラスに描写する際に使われます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_grovelling_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "grovelling",
    "options": ["grovelling", "guile", "halcyon", "hedonism"],
    "correct": "grovelling",
    "meaning": "慢身低頭の、這いつくばるような、卑屈な、へつらう",
    "sentences": [
      {
        "en": "The manager grew tired of the assistant's grovelling behavior and demanded honest feedback instead.",
        "ja": "マネージャーはアシスタントの卑屈な（へつらうような）態度にうんざりし、代わりに正直な意見を求めた。"
      }
    ],
    "hint": {
      "en": "Acting in an obsequious or servile way in order to obtain forgiveness or favor.",
      "ja": "許しや好意を得るために、非常に卑屈でへつらうような態度をとること。"
    },
    "explanation": "【正解】grovelling\n\n【日本語解説】\n「grovelling」は「這いつくばるような、卑屈な、平身低頭の、へつらう」という意味の形容詞です（動詞 grovel の現在分詞形容詞）。他者に対して自己を極端に低くし、許しや恩恵を乞うような、尊厳を欠いたおもねる態度を非難を込めて表現します。\n\n【英語解説】\n'Grovelling' describes a submissive, overly servile, or obsequious attitude, typically adopted to appease an angry superior or win back favor.",
    "advice": {
      "mika": {
        "en": "Hi! 'Grovelling' comes from lying flat on the ground! Imagine someone literally begging on their knees, rubbing their hands together to get a favor. It's a very uncool, overly humble attitude!",
        "ja": "こんにちは！'grovelling' はもともと地面に「這いつくばる」様子から来ているの！機嫌をとるために膝をついて手をすり合わせるような、ちょっとみっともない「卑屈な」態度を指すんだよ！"
      },
      "haruka": {
        "en": "Hello everyone. In social hierarchy analysis, 'grovelling sycophancy' is often contrasted with constructive professional disagreement. A healthy organizational culture discourages servile grovelling in favor of transparent debate.",
        "ja": "皆さんこんにちは。組織階層の分析において、「卑屈なへつらい（grovelling sycophancy）」は建設的なプロとしての反論と対比されます。健全な組織では、卑屈におもねるのではなく、透明性の高い議論が推奨されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_guile_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "guile",
    "options": ["guile", "halcyon", "hedonism", "heretical"],
    "correct": "guile",
    "meaning": "狡猾、企み、悪賢さ、詐欺",
    "sentences": [
      {
        "en": "She was so full of guile that no one in the office knew her true intentions.",
        "ja": "彼女は非常に狡猾（悪賢い企みに満ちて）だったので、オフィス内の誰も彼女の本心を知らなかった。"
      }
    ],
    "hint": {
      "en": "Sly or cunning intelligence, often involving deceit.",
      "ja": "人をだますような悪賢さ、狡猾さ、または欺瞞的な知性のこと。"
    },
    "explanation": "【正解】guile\n\n【日本語解説】\n「guile（ガイル）」は「狡猾（こうかつ）、悪賢さ、企み、詐欺」を意味する名詞です。自分の利益を得るために、他人を欺いたり騙したりするずる賢い知性を指します。対義語の「guileless（実直な、だますことを知らない）」もあわせて覚えましょう。\n\n【英語解説】\n'Guile' refers to insidious cunning, deceitfulness, or sly duplicity used to trick others and achieve personal goals.",
    "advice": {
      "mika": {
        "en": "Hi! 'Guile' is like the clever, tricky plans of a fox in a fairy tale! It's not just regular intelligence—it's smarts used for tricking and deceiving people!",
        "ja": "こんにちは！'guile' は、童話に出てくるキツネの悪賢い「企み」や「狡猾さ」のこと！ただ頭が良いんじゃなくて、人をだましたり出し抜いたりするためのずる賢い知性を指すんだよ！"
      },
      "haruka": {
        "en": "Hello. In classical literature, characters characterized by 'guile'—such as Odysseus in Greek epics—are often praised for their strategic cunning, though modern translations sometimes treat the trait as moral deceit.",
        "ja": "皆さんこんにちは。古典文学において、ギリシャ叙事詩のオデュッセウスのように「狡猾さ・計略（guile）」を備えた人物は、知略に富むとして称賛される傾向にありましたが、近代以降はモラルの欠如として描かれることが増えました。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_halcyon_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "halcyon",
    "options": ["halcyon", "hedonism", "heretical", "hermit"],
    "correct": "halcyon",
    "meaning": "（過去の時代が）穏やかな、平穏な、幸福な、黄金の",
    "sentences": [
      {
        "en": "The elderly couple looked back fondly on the halcyon days of their early marriage.",
        "ja": "その老夫婦は、新婚当時の平穏で幸福な（よき）日々を懐かしそうに振り返った。"
      }
    ],
    "hint": {
      "en": "Denoting a period of time in the past that was idyllically happy and peaceful.",
      "ja": "過去の特定の時期について、非常に穏やかで、幸福で、平和であったことを示す形容詞。"
    },
    "explanation": "【正解】halcyon\n\n【日本語解説】\n「halcyon（ハルシオン）」は「（過去の時代や日々が）穏やかな、平穏な、幸福な、黄金の」という意味の形容詞です。神話の鳥カワセミ（Halcyon）が波を静めて巣作りをしたという伝説に由来し、特に「あの楽しかった平和な時代」を回想する `halcyon days / halcyon years` のコロケーションで頻出します。\n\n【英語解説】\n'Halcyon' describes a past period of time that was exceptionally peaceful, prosperous, and happy, often used in the phrase 'halcyon days'.",
    "advice": {
      "mika": {
        "en": "Hi! 'Halcyon' is such a beautiful, peaceful word! It's almost always used with 'days' to talk about a golden past when life was simple, happy, and free from worries. Think of your childhood summers!",
        "ja": "こんにちは！'halcyon' は本当に美しくて平和な響きの言葉よね！大抵 `halcyon days` という形で使われて、「何の心配もなかったあの輝かしく幸せだった日々」をロマンチックに懐かしむときにぴったりの形容詞よ！"
      },
      "haruka": {
        "en": "Hello everyone. The etymology of 'halcyon' lies in Greek mythology, referring to a bird that could calm the winter seas to lay its eggs. In literature, it is invoked to contrast present turmoil with a serene, idealized past.",
        "ja": "皆さんこんにちは。'halcyon' の語源はギリシャ神話で、冬 of 荒海を静めて卵を産む力を持った伝説の鳥（カワセミ）に由来します。文学的には、現在の混乱と対比して「静かで理想化された過去」を描く際に用いられます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_hedonism_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "hedonism",
    "options": ["hedonism", "heretical", "hermit", "ignominious"],
    "correct": "hedonism",
    "meaning": "快楽主義",
    "sentences": [
      {
        "en": "Critics argued that the festival had devolved into pure hedonism, with attendees ignoring local laws.",
        "ja": "批評家たちは、そのフェスティバルが純粋な快楽主義へと退化し、参加者たちが現地の法律を無視していると主張した。"
      }
    ],
    "hint": {
      "en": "The pursuit of pleasure; sensual self-indulgence.",
      "ja": "肉体的・精神的な快楽こそが人生の最大の善であり目的であるとする倫理的な信念・ライフスタイルのこと。"
    },
    "explanation": "【正解】hedonism\n\n【日本語解説】\n「hedonism（ヒードニズム）」は「快楽主義」を意味する名詞です。人生における苦痛を避け、快楽・喜び（pleasure）の追求を最も価値あるものとする思想や生き方を指します。エピクロスや功利主義の文脈など、哲学や社会思想の長文問題でよく見られます。\n\n【英語解説】\n'Hedonism' is the philosophical theory or lifestyle dedicated to the pursuit of pleasure and sensual self-indulgence as the ultimate goal of life.",
    "advice": {
      "mika": {
        "en": "Hi! 'Hedonism' is all about: 'Eat, drink, and be merry!' No thinking about tomorrow, no hard studying—just eating chocolate and playing video games all day! Sounds fun, but too much of it will ruin your life!",
        "ja": "こんにちは！'hedonism' は「食べて飲んで楽しもう！」という快楽最優先の考え方！明日のことや難しい勉強は忘れて、一日中好きなことだけするような「快楽主義」を指すの。魅力的だけど、やりすぎには注意ね！"
      },
      "haruka": {
        "en": "Hello. Philosophically, 'hedonism' should not be confused with mere mindless debauchery. Classical hedonists, like the Epicureans, argued that the highest pleasure is actually tranquility and the absence of mental anxiety.",
        "ja": "皆さんこんにちは。哲学において、「快楽主義（hedonism）」は単なる無秩序な放蕩と同一視されるべきではありません。エピクロス派などの古典的快楽主義者は、精神的不安がなく、魂が平穏であることこそが最高水準の快楽であると説きました。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_heretical_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "heretical",
    "options": ["heretical", "hermit", "ignominious", "impecunious"],
    "correct": "heretical",
    "meaning": "異端の、正統から外れた、邪説の",
    "sentences": [
      {
        "en": "Galileo’s support for heliocentrism was considered heretical by the Inquisition.",
        "ja": "ガリレオが地動説を支持したことは、宗教裁判所によって異端（キリスト教の正統教義に反する邪説）と見なされた。"
      }
    ],
    "hint": {
      "en": "Believing in or practicing religious heresy, or holding an opinion at odds with what is generally accepted.",
      "ja": "宗教上の「異端（正当な教義に反する教え）」を信じること、あるいは社会一般で正統とされている正当な学説・通説に反する過激な主張をすること。"
    },
    "explanation": "【正解】heretical\n\n【日本語解説】\n「heretical（ヘレティカル）」は「異端の、邪説の、正統から外れた」という意味の形容詞です。元々は宗教的な教義に対する「反逆・異端」を意味していましたが、現代では広く「学界の通説や社会の常識、業界のルールに根本から反発するような革新的・挑戦的（時には危険な）アイデア」を形容します。\n\n【英語解説】\n'Heretical' means holding beliefs or opinions that strongly contradict established doctrines of a religion, or departing from accepted dogma in any scientific or social field.",
    "advice": {
      "mika": {
        "en": "Hi! If everyone says the sky is blue, but you write a scientific paper insisting it's actually purple, people might call your idea 'heretical'! It's like going against the absolute core rules of a group!",
        "ja": "こんにちは！みんなが「こうだ」と信じているルールや常識に対して、「いや、絶対に違う！」と根本から反対の意見を叫ぶような状態を 'heretical（異端の）' と言うの。ガリレオの地動説が歴史上最大の例ね！"
      },
      "haruka": {
        "en": "Hello everyone. Over time, many concepts deemed heretical eventually became the foundational paradigms of modern science. The willingness to express heretical theories is highly critical to intellectual revolution.",
        "ja": "皆さんこんにちは。歴史を通じて、かつて「異端（heretical）」と切り捨てられた概念の多くが、現在の科学の基盤となっています。常識に抗い異端とされる理論を提唱する勇気は、知の革命に必要不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_hermit_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "hermit",
    "options": ["hermit", "ignominious", "impecunious", "implicit"],
    "correct": "hermit",
    "meaning": "世捨て人、隠者、遁世者",
    "sentences": [
      {
        "en": "He lived like a hermit in a remote cabin, disconnected from social media and television.",
        "ja": "彼はSNSやテレビから完全に遮断された辺ぴな小屋で、世捨て人（遁世者）のように暮らした。"
      }
    ],
    "hint": {
      "en": "A person living in solitude as a religious discipline or simply avoiding human company.",
      "ja": "宗教的な修行のため、あるいは単純に人間関係や社会の喧騒を避けるために、孤独に一人で暮らしている人のこと。"
    },
    "explanation": "【正解】hermit\n\n【日本語解説】\n「hermit（ハーミット）」は「世捨て人、隠者（いんじゃ）、遁世者」を意味する名詞です。元々はキリスト教や東洋の宗教において、俗世間との関わりを絶って森や洞窟で孤独に修行する人を指していましたが、現在では一般に「社会交流や人間関係を徹底的に避け、一人で引きこもって暮らす人」を比喩的に表現します。\n\n【英語解説】\n'Hermit' is a noun referring to a person who lives in near-complete solitude, away from society, either for spiritual contemplation or personal preference.",
    "advice": {
      "mika": {
        "en": "Hi! Have you ever wanted to throw away your phone, move to a quiet forest, and live with only squirrels for friends? If you do that, you'll become a 'hermit'! It's someone who loves absolute peace and solitude!",
        "ja": "こんにちは！スマホを投げ捨てて静かな森の奥深くに引っ越し、野生のリスたちとだけ暮らしたい…なんて思ったことはない？もしそれを実行したら、あなたは 'hermit（世捨て人）' よ！究極のソロライフね！"
      },
      "haruka": {
        "en": "Hello. Hermit lifestyles have historically fostered deep philosophical texts and unique botanical observations, as seen in the works of Henry David Thoreau at Walden Pond, though he was not a strict hermit.",
        "ja": "皆さんこんにちは。隠者（hermit）のような暮らしは、歴史的に深遠な哲学書や独自の植物観察を生み出してきました。ウォールデン池で暮らしたヘンリー・デイヴィッド・ソローが有名ですが、彼は完全な隠者ではありませんでした。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_ignominious_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "ignominious",
    "options": ["ignominious", "impecunious", "implicit", "importune"],
    "correct": "ignominious",
    "meaning": "不名誉な、恥ずべき、屈辱的な",
    "sentences": [
      {
        "en": "The undefeated champion suffered an ignominious defeat in the opening minute of the match.",
        "ja": "無敗のチャンピオンは、試合の開始1分で不名誉な（屈辱的な）敗北を喫した。"
      }
    ],
    "hint": {
      "en": "Deserving or causing public disgrace or shame.",
      "ja": "世間から非難や恥辱を受けるに値する、あるいは非常に恥ずべき、不名誉な有様を形容する言葉。"
    },
    "explanation": "【正解】ignominious\n\n【日本語解説】\n「ignominious（イグノミニアス）」は「不名誉な、恥ずべき、屈辱的な」という意味の形容詞です。社会的地位がある人物や強大な集団が、スキャンダルやあまりにも無様な負け方によって名声を失い、辱めを受ける様子を表します。`ignominious defeat（屈辱的敗北）` や `ignominious retreat（無様な退却）` のように使われます。\n\n【英語解説】\n'Ignominious' describes actions, events, or outcomes that are deeply humiliating, shameful, and marked by public disgrace.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine a super strong superhero getting tripped by a tiny banana peel in front of millions of fans. That public, embarrassing, and shameful moment is totally 'ignominious'! No honor left!",
        "ja": "こんにちは！大人気のスーパーヒーローが、何百万人ものファンの前でバナナの皮に滑ってすっ転ぶところを想像してみて。あの世間体もプライドもズタズタになるような、恥ずかしくて「不名誉な（ignominious）」大失敗のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. The prefix 'ig-' functions as a negation of the Latin 'nomen' (name/repute). Thus, 'ignominious' literally translates to losing one's good name, a devastating sentence in honor-bound ancient cultures.",
        "ja": "皆さんこんにちは。接頭辞 'ig-' はラテン語の 'nomen（名誉・評判）' を否定する機能を持っています。したがって 'ignominious' は文字通り「名誉ある名前を失う」ことを意味し、名誉を重んじる古代文化では致命的な形容でした。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_impecunious_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "impecunious",
    "options": ["impecunious", "implicit", "importune", "imprecate"],
    "correct": "impecunious",
    "meaning": "無一文の、極貧の、金のない",
    "sentences": [
      {
        "en": "Many great writers spent their youth as impecunious students living in cold, cramped attics.",
        "ja": "多くの偉大な作家たちは、冷たくて狭い屋根裏部屋で暮らす無一文の（金のない）学生として青年期を過ごした。"
      }
    ],
    "hint": {
      "en": "Having little or no money; penniless; poor.",
      "ja": "お金をほとんど、あるいは全く持っていない状態。貧困に苦しんでいる様子を指す格調高い言葉。"
    },
    "explanation": "【正解】impecunious\n\n【日本語解説】\n「impecunious（インペキューニアス）」は「無一文の、極貧の、お金のない」という意味の形容詞です。'poor' や 'penniless' の非常にフォーマルで知的な類義語で、一時的・構造的にお金が全くない状態をエレガントに表現します。語根の `pecunia（ラテン語でお金）` に否定の `im-` が付いたものです。\n\n【英語解説】\n'Impecunious' is a highly formal synonym for poor or penniless, indicating a chronic lack of money or financial resources.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the 'pecun' part inside! It comes from the ancient word for money (like 'pecuniary'). So 'im-pecun-ious' means literally 'no-money-having'! It's a very fancy way of saying you are broke!",
        "ja": "こんにちは！単語の中にある 'pecun' に注目！これはラテン語でお金を意味するの（「金銭上の」を意味する pecuniary も同類）。だから 'im-pecun-ious' で文字通り「お金を持っていない」という状態を表す超リッチな（語彙レベルが高い）響きの単語よ！"
      },
      "haruka": {
        "en": "Hello. In Victorian literature, characters described as 'impecunious gentlemen' were common. It highlighted a paradox where individuals retained high social class and refined manners despite possessing zero capital.",
        "ja": "皆さんこんにちは。ヴィクトリア朝の文学において、「無一文の紳士（impecunious gentlemen）」というキャラクターは定番でした。資本を全く持たないにもかかわらず、高い社会的階級と洗練されたマナーを保ち続けるという逆説を描くのに重宝されました。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_implicit_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "implicit",
    "options": ["implicit", "importune", "imprecate", "impregnable"],
    "correct": "implicit",
    "meaning": "暗黙の、言わずもがなの、絶対的な、信じて疑わない",
    "sentences": [
      {
        "en": "There was an implicit agreement between them that they would divide the prize money equally.",
        "ja": "彼らの間には、賞金を均等に分けるという暗黙の（言わずもがなの）了解があった。"
      }
    ],
    "hint": {
      "en": "Implied though not plainly expressed; or with no qualification or question; absolute.",
      "ja": "言葉や文字で直接表現されてはいないが、間接的に示唆されている（暗黙の）状態。または疑う余地のない絶対的な確信。"
    },
    "explanation": "【正解】implicit\n\n【日本語解説】\n「implicit（インプリシット）」は「暗黙の、言わずもがなの」という意味の形容詞です。`explicit（明確に述べられた、露骨な）` の対義語として学術論文やビジネス英語で超頻出します。また、`implicit trust / implicit faith` のように使われる場合は「疑いを一切挟まない、絶対的な、盲信的な」という意味になります。\n\n【英語解説】\n'Implicit' means implied or understood without being directly expressed in words. It can also describe a belief or trust that is absolute and unquestioning.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'implied' (hinted) versus 'explicit' (spelled out)! An 'implicit' rule is something everyone knows and follows even if it's never written down. Like not taking the last piece of cake without asking!",
        "ja": "こんにちは！'implicit' は 'explicit（はっきり言葉にする）' の真逆！「言葉にはしないけれど、みんなが分かっていること」＝「暗黙の」という意味よ。最後のケーキ1個を黙って食べちゃいけないっていう、暗黙のルールみたいなものね！"
      },
      "haruka": {
        "en": "Hello everyone. In cognitive psychology and linguistics, 'implicit knowledge' refers to information that a person possesses and utilizes without conscious awareness, such as the grammatical rules of one's mother tongue.",
        "ja": "皆さんこんにちは。認知心理学や言語学において、「暗黙知（implicit knowledge）」とは、母語の文法規則のように、本人が意識的に説明できないものの、実践において活用している知識のシステムを指します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_importune_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "importune",
    "options": ["importune", "imprecate", "impregnable", "impromptu"],
    "correct": "importune",
    "meaning": "しつこくせがむ、強請する、執拗に求める",
    "sentences": [
      {
        "en": "Creditors continued to importune the debtor at all hours of the day and night.",
        "ja": "債権者たちは、昼夜を問わず四六時中、債務者に（支払いを）しつこくせがんだ（執拗に求めた）。"
      }
    ],
    "hint": {
      "en": "Harass someone persistently for or to do something.",
      "ja": "誰かに対して、要求やお願いを断られても断られてもしつこく繰り返して困らせること。"
    },
    "explanation": "【正解】importune\n\n【日本語解説】\n「importune（インポーチュン）」は「しつこくせがむ、強請（きょうせい）する、執拗に要求する」という意味の動詞です。相手が嫌がっている、あるいは断っているにもかかわらず、執拗にお願いや要求を繰り返して悩ませる様子を表します。\n\n【英語解説】\n'Importune' means to beg or request someone urgently and persistently, to the point of annoyance or harassment.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine a toddler pulling on their mom's sleeve crying, 'Buy me this toy! Buy me this toy!' over and over for an hour. That constant, annoying begging is exactly to 'importune'!",
        "ja": "こんにちは！おもちゃ屋さんの前で子供がママの服を引っ張って「これ買って！買って！」と何時間もしつこく泣いてせがんでいるのを想像して！あの逃げられない「執拗にせがむ」行動が 'importune' よ！"
      },
      "haruka": {
        "en": "Hello. 'Importune' carries a classical, literary tone. It is frequently employed in legal and historical settings to describe illegal solicitation or predatory creditors aggressively pursuing vulnerable individuals for collection.",
        "ja": "皆さんこんにちは。'importune' は格調高い古典的な言葉です。法的な記述や歴史的文書において、違法な勧誘や、取り立て業者が債務者を執拗に追及して支払いを迫る迷惑行為を描写する際によく使われます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_imprecate_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "imprecate",
    "options": ["imprecate", "impregnable", "impromptu", "impudent"],
    "correct": "imprecate",
    "meaning": "（災いなどを）祈る、呪う、悪口を言う",
    "sentences": [
      {
        "en": "In the play, the betrayed witch stands on the mountain peak to imprecate disaster upon her enemies.",
        "ja": "劇中で、裏切られた魔女は山頂に立ち、敵に災いが降りかかるよう祈った（呪いをかけた）。"
      }
    ],
    "hint": {
      "en": "Utter or invoke a curse against someone or something.",
      "ja": "誰かや何かに対して、災難や不幸が訪れるように呪いの言葉を吐く、あるいは呪いを呼びかけること。"
    },
    "explanation": "【正解】imprecate\n\n【日本語解説】\n「imprecate（インプリケート）」は「（災いや呪いを）祈る、呪う、呪詛（じゅそ）を吐く」という意味の非常に厳粛で古風な動詞です。神仏や悪魔などの超越的な力に対して、敵対者に破滅や病気がもたらされるように願うオカルト・古典文学的な表現です。名詞形の `imprecation（呪いの言葉）` も英検1級の長文で登場することがあります。\n\n【英語解説】\n'Imprecate' is a formal or archaic verb meaning to invoke evil or utter a curse against a specific target.",
    "advice": {
      "mika": {
        "en": "Hi! This is like a wizard casting a dark spell! Instead of praying for someone's happiness, to 'imprecate' means you are actively asking the universe to send bad luck or lightning to strike your rival!",
        "ja": "こんにちは！これは魔法使いが黒魔術の呪文を唱えているイメージよ！誰かの幸せを祈るのとは正反対で、ライバルに「バチが当たれ！不幸になれ！」と天に呪いを呼びかける（imprecate）恐ろしい動作なの！"
      },
      "haruka": {
        "en": "Hello everyone. Ethnolinguistically, 'imprecation' represents a performative utterance in which the speaker believes that the spoken word itself has the mystical power to alter reality and harm the recipient.",
        "ja": "皆さんこんにちは。言語人類学において「呪詛（imprecate）」は、言葉を発する行為そのものが現実を改変し、対象に危害を加える神秘的パワーを持つと信じられた「遂行発話」の代表例です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_impregnable_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "impregnable",
    "options": ["impregnable", "impromptu", "impudent", "inadvertent"],
    "correct": "impregnable",
    "meaning": "難攻不落の、揺るぎない、極めて堅固な",
    "sentences": [
      {
        "en": "Protected by thick stone walls and deep canyons, the fortress was considered impregnable.",
        "ja": "厚い石壁と深い峡谷に守られたその要塞は、難攻不落（侵入不可能）と見なされていた。"
      }
    ],
    "hint": {
      "en": "Unable to be captured or broken into; strong enough to resist or withstand attack.",
      "ja": "敵による攻撃や侵入に対して非常に強く、決して突破されたり降伏させられたりしない強固な様子。"
    },
    "explanation": "【正解】impregnable\n\n【日本語解説】\n「impregnable（インプレグナブル）」は「難攻不落の、極めて堅固な、揺るぎない」という意味の形容詞です。物理的な要塞や城が敵の攻撃に屈しない状態を指すだけでなく、比喩的に「論破できない論理」「崩せない防御網（サッカーやチェスなど）」「誰にも変えられない信念」を形容する際にも多用されます。\n\n【英語解説】\n'Impregnable' describes a fortress or military position that is impossible to capture or break into, or metaphorically a defense or argument that cannot be defeated.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a massive castle sitting on top of a sharp, high cliff! No matter how many knights try to attack, they can't even get close. That's 'impregnable'! Your English grammar defense can be impregnable too!",
        "ja": "こんにちは！鋭くそびえ立つ断崖絶壁のてっぺんにある超巨大なお城をイメージして！どんな敵が攻めてきてもビクともしない、完璧な「難攻不落（impregnable）」の状態よ。あなたの英語力もそうありたいわね！"
      },
      "haruka": {
        "en": "Hello. In geopolitical strategy, establishing an 'impregnable defense' is essential to deterrence. The term conveys that the cost of initiating an offensive is so prohibitive that adversaries will abandon their plans.",
        "ja": "皆さんこんにちは。地政学戦略において、「難攻不落の防衛（impregnable defense）」を確立することは抑止力の本質です。攻撃にかかるコストが大きすぎるため、敵に侵略を断念させる効果があります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_impromptu_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "impromptu",
    "options": ["impromptu", "impudent", "inadvertent", "inane"],
    "correct": "impromptu",
    "meaning": "即興の、準備なしの、その場限りの",
    "sentences": [
      {
        "en": "When the projector broke down, the professor had to give an impromptu lecture on the whiteboard.",
        "ja": "プロジェクターが故障したため、教授はホワイトボードを使って即興の（準備なしの）講義を行わなければならなかった。"
      }
    ],
    "hint": {
      "en": "Done without being planned, organized, or rehearsed.",
      "ja": "事前の計画や準備、事前の練習などを一切せず、その場の状況に応じて即座に行われること。"
    },
    "explanation": "【正解】impromptu\n\n【日本語解説】\n「impromptu（インプロンプトゥ）」は「即興の、事前の準備なしに行われた」という意味の形容詞・副詞・名詞です。あらかじめ台本を用意して練習していたわけではなく、その場の突発的な状況に合わせて、自分の実力だけでアドリブで対応する行動を指します。音楽分野では「即興曲」という意味の名詞でもあります。\n\n【英語解説】\n'Impromptu' refers to actions taken spontaneously without any preparation, planning, or rehearsal beforehand.",
    "advice": {
      "mika": {
        "en": "Hi! Have you ever had a teacher suddenly point at you and say, 'Please present your homework now!' and you had to make up a speech on the spot? That's an 'impromptu' speech! It tests your real, raw skills!",
        "ja": "こんにちは！学校で突然「じゃあ今からスピーチして！」って当てられて、その場で頭をフル回転させてアドリブで喋ったことない？あの「即興の（impromptu）」スピーチは、本当の地頭の良さが試されるわよね！"
      },
      "haruka": {
        "en": "Hello everyone. 'Impromptu speaking' is a celebrated competitive category in university debate. It requires participants to synthesize historical examples and structure coherent arguments within mere minutes of receiving a topic.",
        "ja": "皆さんこんにちは。大学ディベート選手権において「即興スピーチ（impromptu speaking）」は格式高い種目です。お題を与えられてからわずか数分間で、歴史的知識を整理し論理的な構成を作る能力が求められます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_impudent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "impudent",
    "options": ["impudent", "inadvertent", "inane", "incipient"],
    "correct": "impudent",
    "meaning": "図々しい、厚かましい",
    "sentences": [
      {
        "en": "The manager was shocked by the impudent demand for a massive pay raise from the new intern.",
        "ja": "マネージャーは、入ったばかりのインターンからの大幅な昇給要求という厚かましい（図々しい）態度にショックを受けた。"
      }
    ],
    "hint": {
      "en": "Not showing due respect for another person; impertinent; cheeky.",
      "ja": "目上の人や相手に対して、礼儀や敬意を全く払わず、恥知らずで生意気な態度をとること。"
    },
    "explanation": "【正解】impudent\n\n【日本語解説】\n「impudent（インピュデント）」は「図々しい、厚かましい、不作法な、生意気な」という意味の形容詞です。社会的ルールや敬意を無視し、恥じる様子もなく大胆に失礼な発言や行動をする人物を非難する言葉です。名詞形は `impudence（厚かましさ）`。'rude' や 'insolent' の知的な類義語です。\n\n【英語解説】\n'Impudent' describes someone who is bold, cheeky, insolent, and lacks respect for social boundaries or authority figures.",
    "advice": {
      "mika": {
        "en": "Hi! An 'impudent' person has serious attitude! They talk back to the boss, ignore rules, and make demands like they own the place. Think of a very cheeky, rebellious teenager!",
        "ja": "こんにちは！'impudent' な人は、とにかく「図々しくて生意気」！大先輩にタメ口をきいたり、まだ大した成果もないのにデカい態度をとるような、恥知らずで失礼な態度をズバッと批判する単語よ！"
      },
      "haruka": {
        "en": "Hello. 'Impudent' is derived from the Latin 'pudere' (to feel shame) with the negative prefix 'im-'. Thus, it denotes a person who is fundamentally shameless, behaving in a manner that disregards established social decorum.",
        "ja": "皆さんこんにちは。'impudent' はラテン語の 'pudere（恥じる）' に否定の 'im-' が付いた語です。したがって、根本的に「恥を知らない」人物を意味し、社会的なマナーや秩序を大胆に無視する態度を表します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_inadvertent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "inadvertent",
    "options": ["inadvertent", "inane", "incipient", "inconsequential"],
    "correct": "inadvertent",
    "meaning": "意図しない、不注意な、うっかりした、偶然の",
    "sentences": [
      {
        "en": "The bank claimed the double charge was an inadvertent error caused by a temporary system glitch.",
        "ja": "銀行は、二重課金はシステムの一時的な不具合によって引き起こされた、意図しない（うっかりした）エラーであると主張した。"
      }
    ],
    "hint": {
      "en": "Not resulting from or achieved through deliberate planning; unintentional.",
      "ja": "故意や計画によるものではなく、不注意やアクシデントによって「うっかり発生してしまった」状態。"
    },
    "explanation": "【正解】inadvertent\n\n【日本語解説】\n「inadvertent（インアドヴァータント）」は「意図しない、うっかりした、不注意な、過失による」という意味の重要形容詞です。わざとやった（deliberate/intentional）のではなく、注意力が足りなかったために偶発的に生じてしまったミスや事故を説明するのに使われます。副詞形の `inadvertently（うっかり、意図せず）` も非常によく使われます。\n\n【英語解説】\n'Inadvertent' describes actions or outcomes that are unintentional, accidental, or caused by a temporary lapse in attention.",
    "advice": {
      "mika": {
        "en": "Hi! If you drop your phone in the toilet, you didn't do it on purpose, right? That's an 'inadvertent' accident! The adverb 'inadvertently' is super useful too: 'I inadvertently deleted my homework file!'",
        "ja": "こんにちは！スマホをうっかり水の中に落としちゃったとき、わざとじゃないよね？それが 'inadvertent（意図しない／うっかりの）' な事故よ。副詞の 'inadvertently' も「うっかり〜しちゃった」と言いたいときに超便利！"
      },
      "haruka": {
        "en": "Hello everyone. In legal terms, distinguishing between 'intentional misconduct' and 'inadvertent negligence' is highly critical. The latter generally carries lesser criminal liability, though it still requires restitution.",
        "ja": "皆さんこんにちは。法的な文脈において、「意図的な不正（intentional misconduct）」と「過失による不注意（inadvertent negligence）」の区別は極めて重要です。後者は刑罰が軽くなる傾向がありますが、賠償責任は免れません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_inane_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "inane",
    "options": ["inane", "incipient", "inconsequential", "incontinent"],
    "correct": "inane",
    "meaning": "中身のない、空っぽの、ばかげた、無意味な",
    "sentences": [
      {
        "en": "She quickly grew tired of the inane chatter at the cocktail party and slipped out early.",
        "ja": "彼女はカクテルパーティーの中身のない（無意味な）雑談にすぐに退屈し、早めに抜け出した。"
      }
    ],
    "hint": {
      "en": "Silly; stupid; lacking sense or substance.",
      "ja": "内容や深い意味、知性が全く感じられない、退屈で中身のない、あるいはくだらない有様を形容する言葉。"
    },
    "explanation": "【正解】inane\n\n【日本語解説】\n「inane（イネイン）」は「中身のない、空っぽの、ばかげた、無意味な」という意味の形容詞です。知的レベルが極めて低く、何の生産性も価値もないような会話、発言、ジョーク、テレビ番組などを軽蔑を込めて批判する言葉です。'silly' や 'pointless' の上級類義語です。\n\n【英語解説】\n'Inane' describes remarks, behavior, or ideas that are silly, foolish, and completely empty of meaning, value, or substance.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a conversation that's just hot air! 'What's your favorite color of dirt?' That is an 'inane' question! It has zero intellectual value and is just silly!",
        "ja": "こんにちは！「泥の中で何色が一番好き？」みたいな、真剣に考える価値が1ミリもないようなくだらない質問があるでしょ？ああいう「中身のない、バカバカしい」中身ゼロのやり取りを 'inane' って言うの！"
      },
      "haruka": {
        "en": "Hello. 'Inane' originates from the Latin 'inanis', meaning empty or void. In classical literature, it is used to describe the vacuum of space, but in contemporary rhetoric, it primarily evaluates the superficiality of mass media.",
        "ja": "皆さんこんにちは。'inane' はラテン語の 'inanis（空っぽ・空虚）' に由来します。古典文学では宇宙の真空状態を指すのに使われましたが、現代では主に大衆メディアの「浅薄さ・中身のなさ」を批判する修辞として用いられます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_incipient_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "incipient",
    "options": ["incipient", "inconsequential", "incontinent", "incredulous"],
    "correct": "incipient",
    "meaning": "初期の、始まりかけた、初期の兆候を示す",
    "sentences": [
      {
        "en": "The early warning system was designed to detect incipient fires before they spread.",
        "ja": "その早期警戒システムは、初期の（始まりかけた）火災を延焼する前に感知するように設計されていた。"
      }
    ],
    "hint": {
      "en": "Beginning to happen or develop; in an initial stage.",
      "ja": "特定の現象、病気、反乱などが、まさに「始まりかけている」「初期段階にある」状態を指す知的な形容詞。"
    },
    "explanation": "【正解】incipient\n\n【日本語解説】\n「incipient（インシピエント）」は「初期の、始まりかけた、兆候を示す」という意味の形容詞です。何かが完全に表面化・拡大する前の、最初の兆しが見え始めたごく初期の段階を説明します。`incipient cold（風邪のひき始め）` や `incipient rebellion（初期の反乱）` などの文脈で使われます。\n\n【英語解説】\n'Incipient' describes something that is in an initial stage, just starting to exist, happen, or become apparent.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a tiny green sprout just pushing its head through the soil! That is an 'incipient' plant. It's not fully grown yet—it's just at the very, very beginning of its life!",
        "ja": "こんにちは！土の中から小さな緑の芽がひょっこり顔を出した瞬間をイメージして！それが 'incipient（始まりの）' 状態よ。病気の初期症状や、新しいビジネスのスタート段階などに使われる知的な言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. The prefix 'in-' (into) combines with the Latin 'capere' (to take). In clinical diagnostics, identifying 'incipient symptoms' is paramount to initiating preventative treatment, minimizing the risk of systemic deterioration.",
        "ja": "皆さんこんにちは。接頭辞 'in-（中へ）' とラテン語の 'capere（つかむ・始める）' が結合した語です。臨床診断において、「初期症状（incipient symptoms）」の早期発見は、病状悪化を防ぐ予防的介入のために極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_inconsequential_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "inconsequential",
    "options": ["inconsequential", "incontinent", "incredulous", "inculcate"],
    "correct": "inconsequential",
    "meaning": "重要でない、取るに足らない、取るに足らぬ",
    "sentences": [
      {
        "en": "The tiny differences in weight were inconsequential to the overall safety of the bridge.",
        "ja": "重量のわずかな違いは、橋全体の安全性にとっては重要ではなかった（取るに足らないことだった）。"
      }
    ],
    "hint": {
      "en": "Not important or significant; trivial.",
      "ja": "規模や影響が非常に小さいため、結論や大勢に何の影響も与えない、価値のない些細な様子。"
    },
    "explanation": "【正解】inconsequential\n\n【日本語解説】\n「inconsequential（インコンセクエンシャル）」は「重要でない、取るに足らない、些細な」という意味の形容詞です。`consequence（重要性、結果）` に否定の接頭辞 `in-` が付いたもので、全体の判断や結果にまったく影響を及ぼさないような、微小で無視できる要素を形容します。'trivial' や 'insignificant' の上級語です。\n\n【英語解説】\n'Inconsequential' describes details, issues, or differences that are so minor or trivial that they have no practical effect or importance.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the word: 'in-' (not) + 'consequential' (important/resulting). So it literally means 'having no consequence'! If your computer crashes, whether there's dust on the screen is inconsequential!",
        "ja": "こんにちは！単語を分解すると 'in-（ない）' ＋ 'consequential（重大な結果をもたらす）'。つまり「大きな影響を全く与えない」＝「取るに足らない」という意味！パソコンが壊れたとき、画面にホコリがついてるかどうかは重要じゃない（inconsequential）でしょ？"
      },
      "haruka": {
        "en": "Hello. In mathematical modeling and physics, variables that fall below the threshold of statistical significance are dismissed as 'inconsequential perturbations'. This simplifies equations without sacrificing empirical accuracy.",
        "ja": "皆さんこんにちは。数学的モデリングや物理学において、統計的有意性のしきい値を下回る変数は「無視できる微小な動揺（inconsequential perturbations）」として除外されます。これにより精度を保ちつつ計算を簡略化します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_incontinent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "incontinent",
    "options": ["incontinent", "incredulous", "inculcate", "indefatigable"],
    "correct": "incontinent",
    "meaning": "自制心のない、感情を抑えられない、失禁する",
    "sentences": [
      {
        "en": "His incontinent anger during the negotiations alienated the other party.",
        "ja": "交渉中の彼の自制心のない（抑えきれない）怒りのせいで、相手側は離れていってしまった。"
      }
    ],
    "hint": {
      "en": "Lacking self-restraint; uncontrolled; or unable to voluntary control excretory functions.",
      "ja": "感情や欲望を抑制する自制心が著しく欠如している状態。または医学的に排泄をコントロールできない状態。"
    },
    "explanation": "【正解】incontinent\n\n【日本語解説】\n「incontinent（インコンティネント）」は、二つの重要な意味を持つ難関形容詞です。一般文脈や哲学・古典文学では「（欲望や怒りに対する）自制心がない、感情を抑えられない」という意味で使され、医学的な文脈では「尿・便失禁の、排泄を自制できない」という意味になります。語根の `continent（自制している、節欲的な）` の否定形です。\n\n【英語解説】\n'Incontinent' refers to a total lack of self-restraint, particularly regarding emotional outbursts or bodily desires. In medical settings, it describes the inability to control bladder or bowel functions.",
    "advice": {
      "mika": {
        "en": "Hi! You probably know 'continent' as a huge piece of land like Asia, but in old Latin, 'continent' also meant 'holding things in'! So 'in-continent' means you cannot hold anything in—whether it's your pee or your crazy anger!",
        "ja": "こんにちは！'continent' って「大陸」のことだと思うよね？精度実はラテン語で「中に押しとどめる」という意味もあるの！だから否定の 'in-' がつくと、「怒りも尿も、中に押しとどめておくことができない」＝「自制心がない／失禁する」という意味になるのよ！"
      },
      "haruka": {
        "en": "Hello. In Dante's 'Inferno', the sins of 'incontinence'—namely lust, gluttony, and greed—are punished in the upper circles of Hell. It represents a failure of rational intellect to control basic primal passions, distinct from deliberate malice.",
        "ja": "皆さんこんにちは。ダンテの『神曲』地獄篇において、「自制心の欠如（incontinence）」による罪（色欲・大食・貪欲など）は地獄の上層部で裁かれます。これは悪意による罪とは区別され、本能的な欲望を理性でコントロールできなかった「弱さ」を象徴しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_incredulous_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "incredulous",
    "options": ["incredulous", "inculcate", "indefatigable", "indolent"],
    "correct": "incredulous",
    "meaning": "信じようとしない、疑い深い、信じられないというような",
    "sentences": [
      {
        "en": "The board members were incredulous when the rookie intern claimed to have solved the financial crisis.",
        "ja": "新人インターンが金融危機を解決したと主張したとき、取締役会のメンバーは信じようとしなかった（疑わしそうな表情をした）。"
      }
    ],
    "hint": {
      "en": "Unwilling or unable to believe something; skeptical.",
      "ja": "あまりにも突飛な事実や嘘のような話を聞いて、にわかには「信じられない」「疑い深い」と拒絶している人物の態度を形容する言葉。"
    },
    "explanation": "【正解】incredulous\n\n【日本語解説】\n「incredulous（インクレデュラス）」は「信じようとしない、疑い深い、信じられないというような」という意味の形容詞です。話し手が「相手の言うことを心から疑っている・驚きと不信感で拒絶している」状態を指します。※物事が「信じられないほど素晴らしい（incredible）」と混同しないよう注意が必要です。主語には人が来ます。\n\n【英語解説】\n'Incredulous' describes a person who is highly skeptical, unwilling or unable to believe a statement because it seems too far-fetched or unlikely.",
    "advice": {
      "mika": {
        "en": "Hi! Don't confuse 'incredible' (a thing is hard to believe because it's so great!) with 'incredulous' (a PERSON is standing there crossing their arms, saying 'I don't believe you at all!'). It's all about the person's skeptical attitude!",
        "ja": "こんにちは！'incredible（信じられないほど素晴らしい！）' と混同しがちだけど、'incredulous' は「人が『えっ、絶対ウソでしょ！』と腕を組んで疑っている」という『人物の不信の態度』を表す形容詞よ！主語は「人」になるのがポイント！"
      },
      "haruka": {
        "en": "Hello everyone. The Latin root 'credere' means 'to believe'. To be 'incredulous' is to actively deny assent to a proposition. In scientific inquiry, maintaining a healthy, incredulous stance toward untested hypotheses is vital to avoiding cognitive bias.",
        "ja": "皆さんこんにちは。ラテン語の語源 'credere' は「信じる」を意味します。'incredulous' であることは、提示された命題を容易に受け入れない態度を示します。科学の探究において、未検証の仮説に対して健全な「懐疑的（incredulous）」姿勢を保つことは極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_inculcate_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "inculcate",
    "options": ["inculcate", "indefatigable", "indolent", "indubitable"],
    "correct": "inculcate",
    "meaning": "（思想や習慣を）教え込む、諭す、植え付ける",
    "sentences": [
      {
        "en": "It is crucial to inculcate a sense of social responsibility in children from a young age.",
        "ja": "幼い頃から子供たちに社会的責任感を教え込む（しっかりと植え付ける）ことが極めて重要である。"
      }
    ],
    "hint": {
      "en": "Instill an attitude, idea, or habit by persistent instruction.",
      "ja": "教育や指導において、反復や熱心な説得によって、特定の価値観や習慣、知識を心の中に「しっかりと教え込む・根付かせる」こと。"
    },
    "explanation": "【正解】inculcate\n\n【日本語解説】\n「inculcate（インカルケート）」は「（思想、習慣、道徳心などを）教え込む、植え付ける、諭す」という意味の知的な他動詞です。一度言っただけで終わらせるのではなく、何度も繰り返し繰り返し指導し、相手の精神や無意識にその考えをしっかりと定着させるプロセスを指します。`inculcate [ideas] in/into [someone]` の形でよく使われます。\n\n【英語解説】\n'Inculcate' means to instill or implant a value, habit, or idea in someone's mind through persistent repetition and instruction.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine hammering a nail into wood! To 'inculcate' means hammering an important lesson or rule into someone's brain over and over until it is stuck there forever and becomes a natural habit! Parents do this with manners!",
        "ja": "こんにちは！釘をハンマーでトントンと木に打ち込むイメージ！大切なルールやマナーを、何度も繰り返し伝えることで、頭の中に「しっかりと叩き込む・植え付ける（inculcate）」という教育的な言葉なのよ！"
      },
      "haruka": {
        "en": "Hello. Etymologically, 'inculcate' stems from the Latin 'calcare', meaning to tread or stamp in with the heel. This physical metaphor of stamping something into the earth beautifully illustrates the rigor required to socialize individuals into complex ethical frameworks.",
        "ja": "皆さんこんにちは。語源的には、ラテン語の 'calcare（かかとで踏み固める）' に由来します。土を踏み固めるという物理的なメタファーは、個人を高度な倫理観や社会規範へと「教え込む（inculcate）」ために必要な徹底したプロセスを象徴しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_indefatigable_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "indefatigable",
    "options": ["indefatigable", "indolent", "indubitable", "gongoozler"],
    "correct": "indefatigable",
    "meaning": "疲れを知らない、不撓不屈の、根気強い",
    "sentences": [
      {
        "en": "The indefatigable efforts of the medical staff saved countless lives during the outbreak.",
        "ja": "医療スタッフの疲れを知らない（不撓不屈の）努力により、感染症のアウトブレイク中に無数の命が救われた。"
      }
    ],
    "hint": {
      "en": "Persisting tirelessly in a task or effort; untiring.",
      "ja": "どれだけ困難で過酷な状況であっても、決して疲れを見せず、諦めずに努力を続ける様子を絶賛する最高峰の形容詞。"
    },
    "explanation": "【正解】indefatigable\n\n【日本語解説】\n「indefatigable（インディファティガブル）」は「疲れを知らない、不撓不屈（ふとうふくつ）の、根気強い」という意味の形容詞です。`fatigue（疲労）` の動詞形 `fatigate` に、否定の `in-` と可能・適性の `-able` が結合した語で、文字通り「疲れさせることが不可能な」＝「どんなに過酷でもタフに働き続ける」様子を称賛します。\n\n【英語解説】\n'Indefatigable' describes a person or their efforts characterized by tireless, inexhaustible energy and determination, refusing to yield to fatigue.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the 'fatig' in the middle! It's like 'fatigue' (tiredness). Put 'in-' (not) on the front and '-able' on the back, and you get 'not-capable-of-being-tired'! It's the ultimate word for someone with infinite energy!",
        "ja": "こんにちは！真ん中にある 'fatig' は 'fatigue（疲労）' と同じ語源！頭に 'in-（ない）'、お尻に '-able（できる）' をくっつけて、「疲れることが不可能な」＝「疲れを知らない・不撓不屈の」という意味になる最強にタフな単語よ！"
      },
      "haruka": {
        "en": "Hello everyone. Historical biographers often attribute the success of figures like Winston Churchill or Marie Curie to an 'indefatigable intellect'. It emphasizes that high cognitive capacity must be paired with relentless physical endurance to yield historic breakthroughs.",
        "ja": "皆さんこんにちは。歴史的伝記では、偉人たちの功績を「不撓不屈の知性（indefatigable intellect）」によるものと評します。優れた知能も、絶え間ない忍耐と組み合わさることで初めて歴史的躍進をもたらすからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_indolent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "indolent",
    "options": ["indolent", "indubitable", "gongoozler", "grovelling"],
    "correct": "indolent",
    "meaning": "怠惰な、ものぐさな、活動を避ける",
    "sentences": [
      {
        "en": "During the hot summer months, the tourists became indolent, spending all day lounging on the beach.",
        "ja": "暑い夏の数ヶ月間、観光客たちは怠惰に（ものぐさに）なり、一日中ビーチで寝そべって過ごした。"
      }
    ],
    "hint": {
      "en": "Wanting to avoid exertion; lazy.",
      "ja": "体を動かすことや努力することを極度に嫌い、ただダラダラと怠けて過ごすことを好む様子。"
    },
    "explanation": "【正解】indolent\n\n【日本語解説】\n「indolent（インドラント）」は「怠惰な、ものぐさな」という意味の形容詞です。'lazy' の格調高く知的な類義語で、ただ怠けている態度を批判的に表現するほか、医学的な文脈では「（腫瘍や進行が）無痛性の、進行の非常に遅い」という意味でも使われます。\n\n【英語解説】\n'Indolent' is a formal term meaning lazy or avoiding physical effort. In medical terminology, it can also describe diseases or tumors that are slow-growing and cause little pain.",
    "advice": {
      "mika": {
        "en": "Hi! If you love staying in bed under the blankets, ignoring all your house chores, and refusing to move even one finger, your mom might call you 'indolent'! It's a very fancy way to say super lazy!",
        "ja": "こんにちは！お布団から一歩も出ず、家事を全部無視して指一本動かしたくない…そんな休日のダラダラ状態を、インテリっぽく「怠惰（indolent）」と言い換えたものよ！'lazy' を卒業してこれを使ってみてね！"
      },
      "haruka": {
        "en": "Hello. In pathology, an 'indolent lymphoma' progresses at a significantly slower rate compared to aggressive forms, requiring careful surveillance rather than immediate high-toxicity chemotherapy. In sociology, it describes the decay of work ethic.",
        "ja": "皆さんこんにちは。病理学において「低悪性度（進行の遅い）リンパ腫（indolent lymphoma）」は、進行が非常に緩やかなため、即座に強力な化学療法を行うのではなく、慎重な経過観察が適用されることが多いです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_indubitable_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "indubitable",
    "options": ["indubitable", "gongoozler", "grovelling", "guile"],
    "correct": "indubitable",
    "meaning": "疑う余地のない、明白な、確実な",
    "sentences": [
      {
        "en": "Her expertise in the field of quantum physics is indubitable.",
        "ja": "量子物理学の分野における彼女の専門知識は、疑う余地のないものである。"
      }
    ],
    "hint": {
      "en": "Impossible to doubt; unquestionable; absolutely certain.",
      "ja": "客観的な証拠や論理が完璧であるため、誰一人として疑問を挟むことができない、100%確実で明白な状態。"
    },
    "explanation": "【正解】indubitable\n\n【日本語解説】\n「indubitable（インデュービタブル）」は「疑う余地のない、明白な、確実な」という意味の形容詞です。`doubt`（疑う）の語根に否定の `in-` と可能の `-able` が付いたもので、「疑うことが不可能な」という意味になります。学術的な議論や最高裁判所の判決など、議論の余地がない絶対的な真実を主張する文脈で使われます。\n\n【英語解説】\n'Indubitable' describes facts, truths, or evidence that are so clear and certain that they cannot be questioned or doubted by any rational mind.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the 'dubitable' part—it sounds like 'doubt'! Put 'in-' (not) on the front, and it means 'not-doubtable'! It's like saying a fact is 100% correct, verified by scientists, and absolutely solid!",
        "ja": "こんにちは！'dubitable' って 'doubt（疑う）' にそっくりでしょ？頭に 'in-（ない）' をつけて「疑えない」＝「疑う余地のない」という意味になるの！科学的に実証された、100%間違いない絶対の事実に使う言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. René Descartes, in his search for foundational philosophical truths, sought to identify 'indubitable propositions'—ideas that could withstand the most radical skepticism, leading to his famous dictum, 'Cogito, ergo sum'.",
        "ja": "皆さんこんにちは。哲学者ルネ・デカルトは、哲学の揺るぎない基盤を探求する中で、最も過激な懐疑主義にも耐えうる「疑う余地のない命題（indubitable propositions）」を追い求め、あの有名な『我思う、故に我あり』という結論に達しました。"
      }
    }
  },

  // -------------------------------------------------------------
  // ここから短文空所補充 (25問)
  // -------------------------------------------------------------
  {
    "id": "eiken_1_fill_in_gongoozler_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "While most tourists hurried along the canal, one _______ stood for hours watching the barges pass through the locks.",
    "options": ["gongoozler", "grovelling", "guile", "halcyon"],
    "correct": "gongoozler",
    "meaning": "運河や工事などをぼんやり眺めている人、物好きな見物人",
    "sentences": [
      {
        "en": "While most tourists hurried along the canal, one gongoozler stood for hours watching the barges pass through the locks.",
        "ja": "ほとんどの観光客は運河沿いを急ぎ足で通り過ぎたが、ある物好きな見物人（gongoozler）は、荷船が水門を通過するのを何時間も立ち止まって眺めていた。"
      }
    ],
    "hint": {
      "en": "The subject is standing next to a 'canal' and watching 'barges pass through the locks' for no reason other than curiosity.",
      "ja": "「運河（canal）」のそばで「荷船が水門を通過する（barges pass through the locks）」のを、目的もなく何時間もじっと立ち止まって見ている人物を説明しています。"
    },
    "explanation": "【正解】gongoozler\n\n【日本語解説】\n「他の観光客が通り過ぎる中、ある見物人（gongoozler）だけが運河のロック（水門）を通る荷船の動きを何時間も眺めていた」という文脈です。運河や土木作業をぼんやり見る人を指す 'gongoozler' が完璧に当てはまります。\n\n【英語解説】\n'Gongoozler' is the correct noun here, referring to an idle onlooker captivated by activities on canals.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the context clues: 'canal', 'watching the barges', 'stood for hours'! Only a true 'gongoozler' would spend their precious holiday standing by a canal lock standing by absolute nothing else!",
        "ja": "こんにちは！文中の 'canal（運河）' や 'watching the barges（荷船を見る）'、'stood for hours（何時間も立っていた）' が最大のヒント！何もせずにじっと見ている物好きな見物人を表す 'gongoozler' が大正解よ！"
      },
      "haruka": {
        "en": "Hello. This sentence presents a classic sociological contrast between active, busy tourists and a passive gongoozler who finds profound amusement in watching basic mechanical and labor operations.",
        "ja": "皆さんこんにちは。この文は、忙しく急ぐ一般的な観光客と、機械的あるいは肉体的な作業工程を眺めることに深い喜びを見出す受動的な観察者（gongoozler）との興味深いコントラストを描いています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_grovelling_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The fallen politician's _______ apology did little to restore his public reputation.",
    "options": ["grovelling", "guile", "halcyon", "hedonism"],
    "correct": "grovelling",
    "meaning": "卑屈な、平身低頭の、へつらう",
    "sentences": [
      {
        "en": "The fallen politician's grovelling apology did little to restore his public reputation.",
        "ja": "失脚した政治家の卑屈な（平身低頭の）謝罪は、彼の世間的評判を回復するのにほとんど役立たなかった。"
      }
    ],
    "hint": {
      "en": "The adjective describes a desperate, overly submissive 'apology' made by a politician who has lost power.",
      "ja": "失脚した政治家（fallen politician）が、世間の怒りを静めるために行う、尊厳を捨てて膝をつくような「ひたすら卑屈な謝罪（apology）」を修飾する言葉です。"
    },
    "explanation": "【正解】grovelling\n\n【日本語解説】\n「失脚した政治家が、地に這いつくばるような非常に卑屈な謝罪（grovelling apology）をしたが、評判は戻らなかった」という、政治ニュースや世論批判の完璧な文脈です。\n\n【英語解説】\n'Grovelling' is the correct adjective, describing a servile and submissive apology designed to beg for forgiveness.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'apology' combined with 'fallen politician'. When someone is in big trouble and begs for mercy in a super submissive way, they make a 'grovelling apology'!",
        "ja": "こんにちは！ヒントは「謝罪（apology）」と「失脚した政治家（fallen politician）」。窮地に立たされた人物が、プライドを全て捨てて平身低頭に行う卑屈な謝罪を 'grovelling apology' と表現するのよ！"
      },
      "haruka": {
        "en": "Hello everyone. A 'grovelling apology' often yields negative results in public relations because it signals desperation rather than sincere reflection. The public tends to favor dignity paired with constructive remediation.",
        "ja": "皆さんこんにちは。PR論において「卑屈な謝罪（grovelling apology）」は、真摯な反省ではなく必死の保身と受け取られるため、逆効果になることが多々あります。大衆は尊厳を保ちつつ具体的な是正策を示す姿勢を好む傾向があります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_guile_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The cunning negotiator used all his _______ to secure a favorable deal for his client.",
    "options": ["gongoozler", "grovelling", "guile", "halcyon"],
    "correct": "guile",
    "meaning": "狡猾さ、悪賢い計略",
    "sentences": [
      {
        "en": "The cunning negotiator used all his guile to secure a favorable deal for his client.",
        "ja": "その抜け目のない（狡猾な）交渉人は、クライアントのために有利な契約を勝ち取るため、自身の悪賢い計略（狡猾さ）をすべて駆使した。"
      }
    ],
    "hint": {
      "en": "The 'cunning negotiator' is using a psychological weapon—deceitful intelligence—to win a deal.",
      "ja": "「抜け目のない、悪賢い（cunning）」交渉人が、有利な条件を引き出すためにフル活用した「狡猾さ・策略・だまし討ちのような賢さ」に該当する名詞を探します。"
    },
    "explanation": "【正解】guile\n\n【日本語解説】\n「抜け目のない交渉人（cunning negotiator）が、有利な取引（favorable deal）を得るために、自身のあらゆる『狡猾さ・計略（guile）』を用いた」という、ビジネス交渉や心理戦における定番の文脈です。\n\n【英語解説】\n'Guile' is correct as it represents cunning intelligence and deceitful tactics used in competitive negotiations.",
    "advice": {
      "mika": {
        "en": "Hi! 'Cunning' and 'guile' are best friends! When you see a 'cunning' person trying to win a tricky game or negotiation, they are definitely using their 'guile' to trick the other side!",
        "ja": "こんにちは！'cunning（悪賢い）' と 'guile（狡猾さ）' は大の仲良しキーワード！相手を心理戦で出し抜いて有利な契約をもぎ取ろうとするような、ずる賢い知恵や戦略を 'guile' と呼ぶのよ！"
      },
      "haruka": {
        "en": "Hello. In game theory and diplomatic history, 'guile' is analyzed as an asymmetrical strategic asset. When a party lacks brute economic power, they rely on information manipulation and tactical guile to balance the scale.",
        "ja": "皆さんこんにちは。ゲーム理論や外交史において、「狡猾さ（guile）」は非対称的な戦略資産として分析されます。軍事・経済力が劣る側は、情報のコントロールや戦術的計略（guile）によって勢力均衡を図るからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_halcyon_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "During the warm summer evenings, she often reminisced about the _______ days of her youth.",
    "options": ["halcyon", "hedonism", "heretical", "hermit"],
    "correct": "halcyon",
    "meaning": "穏やかで幸福な、よき（日々）",
    "sentences": [
      {
        "en": "During the warm summer evenings, she often reminisced about the halcyon days of her youth.",
        "ja": "温かい夏の夕暮れ時, 彼女は若い頃の穏やかで幸福な（よき）日々をよく懐かしそうに語った。"
      }
    ],
    "hint": {
      "en": "The missing word describes the peaceful, happy 'days' of her youth that she is looking back on.",
      "ja": "「若かりし頃の（of her youth）」、懐かしく回想する（reminisced）のにふさわしい「穏やかで幸せに満ちていた黄金の日々（days）」を形容する超定番の単語が入ります。"
    },
    "explanation": "【正解】halcyon\n\n【日本語解説】\n「若かりし頃の、穏やかで幸福な黄金の日々（halcyon days of her youth）を懐かしんだ（reminisced）」という、英文学や伝記で極めて頻出するコロケーションです。`halcyon days` は絶対の表現です。\n\n【英語解説】\n'Halcyon' is the correct adjective, commonly paired with 'days' to describe a peaceful, idyllic period in the past.",
    "advice": {
      "mika": {
        "en": "Hi! Look at 'reminisced' (remembered fondly) and 'days of her youth'! Whenever you see this nostalgia pattern, 'halcyon' is the perfect match! Remember the phrase 'halcyon days' as a single chunk!",
        "ja": "こんにちは！懐かしく回想する 'reminisced' と、青春時代の 'days of her youth' が並んでいるわね！このノスタルジックな文脈では、'halcyon days（穏やかで幸せな日々）' というお決まりの表現が100%正解になるわよ！"
      },
      "haruka": {
        "en": "Hello everyone. Pairs like 'halcyon days' exemplify literary formulaism. It serves to evoke a pastoral, worry-free era in the subject's life, emphasizing the emotional distance between the chaotic present and the peaceful past.",
        "ja": "皆さんこんにちは。'halcyon days' のような組み合わせは、文学的な定型表現の典型です。対象の人生における牧歌的で不安のない黄金期を想起させ、現在の混沌とした状況と、平和だった過去との精神的距離感を際立たせます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_hedonism_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The Roman emperor's philosophy of _______ eventually led to the neglect of state affairs.",
    "options": ["hedonism", "heretical", "hermit", "ignominious"],
    "correct": "hedonism",
    "meaning": "快楽主義",
    "sentences": [
      {
        "en": "The Roman emperor's philosophy of hedonism eventually led to the neglect of state affairs.",
        "ja": "そのローマ皇帝の快楽主義の哲学は、最終的に国政の放置へとつながった。"
      }
    ],
    "hint": {
      "en": "The noun represents a philosophy of self-indulgence and pleasure-seeking that caused the leader to neglect his work.",
      "ja": "「ローマ皇帝（Roman emperor）」が溺れ、結果として「国政を放置（neglect of state affairs）」することになった、快楽追求を第一とするライフスタイルや思想を表す言葉です。"
    },
    "explanation": "【正解】hedonism\n\n【日本語解説】\n「ローマ皇帝の快楽主義（philosophy of hedonism）が、最終的に国事の怠慢（neglect of state affairs）を引き起こした」という、歴史学や帝国の衰退を論じる王道の文脈です。\n\n【英語解説】\n'Hedonism' is correct as the noun representing the pursuit of pleasure and luxury at the expense of political and moral duty.",
    "advice": {
      "mika": {
        "en": "Hi! When a king or emperor cares more about grand parties, massive feasts, and personal fun than actual ruling, they are following 'hedonism'! It's all about immediate pleasure!",
        "ja": "こんにちは！政治や戦争といった皇帝の仕事よりも、毎日豪華なパーティーを開いたり、美味しいものを食べたりして遊ぶことを最優先しちゃう思想、それが「快楽主義（hedonism）」よ！歴史の教科書でもよく見るパターンね！"
      },
      "haruka": {
        "en": "Hello. In historical historiography, the moral decay of Rome is frequently attributed to excessive hedonism within the ruling elite. However, modern historians argue that economic instability and military overextension were far more decisive factors.",
        "ja": "皆さんこんにちは。歴史叙述において、ローマの道徳的崩壊はしばしば支配層のエリートたちの過度な「快楽主義（hedonism）」に帰せられてきました。しかし現代の歴史家たちは、経済的不安定や軍事的な拡大すぎこそがより決定的な要因であったと指摘しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_heretical_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "In the Middle Ages, suggesting that the Earth revolved around the Sun was deemed _______.",
    "options": ["heretical", "hermit", "ignominious", "impecunious"],
    "correct": "heretical",
    "meaning": "異端の、邪説の",
    "sentences": [
      {
        "en": "In the Middle Ages, suggesting that the Earth revolved around the Sun was deemed heretical.",
        "ja": "中世において、地球が太陽の周りを回っていると示唆することは異端（正統な教会教義に反する邪説）と見なされた。"
      }
    ],
    "hint": {
      "en": "In the 'Middle Ages', challenging church science was judged as a religious crime of going against official doctrine.",
      "ja": "「中世（Middle Ages）」において、教会の絶対的な教理に真っ向から反する「地動説（the Earth revolved around the Sun）」を唱えることがどのように見なされた（deemed）かを説明する言葉です。"
    },
    "explanation": "【正解】heretical\n\n【日本語解説】\n「中世（Middle Ages）において、地球が太陽の周りを回っているという地動説を唱えることは『異端（heretical）』と見なされた」という、科学史や思想統制に関する定番の歴史文脈です。\n\n【英語解説】\n'Heretical' is the correct adjective, meaning contrary to established religious or orthodox doctrines.",
    "advice": {
      "mika": {
        "en": "Hi! In the Middle Ages, the Church had absolute power! If your scientific discovery didn't match the Bible, they didn't call it 'innovative'—they called it 'heretical' and put you in jail! Such a scary time!",
        "ja": "こんにちは！教会が絶対の権力を持っていた中世では、新しい科学的発見は「素晴らしい」と褒められるどころか、聖書の教えに反する「異端（heretical）」として弾圧されちゃったの。ガリレオがまさにその犠牲者ね！"
      },
      "haruka": {
        "en": "Hello everyone. The social construction of 'heresy' is an exercise of institutional power. What is deemed heretical in one epoch often becomes the orthodox foundation of empirical science in the next, demonstrating the shifting nature of human authority.",
        "ja": "皆さんこんにちは。「異端（heresy）」という概念の社会的構築は、制度的権力の行使そのものです。ある時代に「異端の説（heretical theory）」とされたものが、次の時代には実証科学の正統な基盤になることは、人間が持つ権威の流動性を示しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_hermit_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "After a long and stressful career, he chose to live as a _______ in a remote mountain cabin.",
    "options": ["hermit", "ignominious", "impecunious", "implicit"],
    "correct": "hermit",
    "meaning": "世捨て人、隠者",
    "sentences": [
      {
        "en": "After a long and stressful career, he chose to live as a hermit in a remote mountain cabin.",
        "ja": "長くストレスの多いキャリアを終えた後、彼は辺ぴな山の小屋で世捨て人（隠者）として暮らすことを選んだ。"
      }
    ],
    "hint": {
      "en": "The noun refers to a person who decides to isolate himself from human society in 'a remote mountain cabin'.",
      "ja": "「都会でのストレスに満ちたキャリア（stressful career）」の後、「人里離れた山の小屋（remote mountain cabin）」で一人で暮らす人物を指す名詞が入ります。"
    },
    "explanation": "【正解】hermit\n\n【日本語解説】\n「ストレスに満ちた生活から離れ、人里離れた山小屋で『隠者・世捨て人（hermit）』として生きることを選んだ」という、現代社会からの離脱や孤独なライフスタイルを表現する完璧な文脈です。\n\n【英語解説】\n'Hermit' is the correct noun here, representing a person who withdraws from society to live in complete solitude.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the clues: 'stressful career', 'remote mountain cabin'! He is running away from busy city life to enjoy absolute quiet. To live like that means living 'as a hermit'!",
        "ja": "こんにちは！ヒントは「ストレスだらけの仕事」から離れて「山奥の小屋」に住むこと！人混みや連絡を全てシャットアウトして、たった一人で静かに暮らす「遁世者（hermit）」になることを選んだのね！"
      },
      "haruka": {
        "en": "Hello. In literature, the figure of the 'hermit' acts as a device for philosophical clarity. By stepping outside the structural demands of society, the hermit gains an objective vantage point to critique civilization's vanity.",
        "ja": "皆さんこんにちは。文学において「隠者（hermit）」というキャラクターは、哲学的な明晰さを得るための装置として機能します。社会の構造的要請から一歩外に出ることで、文明の虚栄を客観的に批判する視点が得られるからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_ignominious_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The champion suffered an _______ defeat in the first round of the tournament.",
    "options": ["ignominious", "impecunious", "implicit", "importune"],
    "correct": "ignominious",
    "meaning": "不名誉な、屈辱的な",
    "sentences": [
      {
        "en": "The champion suffered an ignominious defeat in the first round of the tournament.",
        "ja": "チャンピオンは、トーナメントの1回戦で不名誉な（屈辱的な）敗北を喫した。"
      }
    ],
    "hint": {
      "en": "The adjective describes a highly embarrassing, shameful 'defeat' of a champion in the very 'first round'.",
      "ja": "圧倒的に強いはずの「チャンピオン（champion）」が、トーナメントの「1回戦（first round）」であっさり負けてしまったという、非常に恥ずかしく屈辱的な「敗北（defeat）」を修飾する言葉です。"
    },
    "explanation": "【正解】ignominious\n\n【日本語解説】\n「チャンピオンがトーナメントの第1ラウンドで、不名誉な／屈辱的な敗北（ignominious defeat）を喫した」という、スポーツや政治闘争における非常に定番のコロケーションです。`ignominious defeat` は頻出の重要フレーズです。\n\n【英語解説】\n'Ignominious' is the correct adjective, commonly modifying 'defeat' or 'failure' to show deep public humiliation and disgrace.",
    "advice": {
      "mika": {
        "en": "Hi! A champion losing in the very first round is a massive shock and super embarrassing! That kind of shameful, honor-destroying loss is always called an 'ignominious defeat'!",
        "ja": "こんにちは！ディフェンディングチャンピオンが、まさかの1回戦で即敗退なんて大ニュースだし、本人にとってはめちゃくちゃ恥ずかしいわよね！そういう屈辱的な負け方を 'ignominious defeat' と言うのよ！"
      },
      "haruka": {
        "en": "Hello everyone. The phrase 'ignominious defeat' is highly favored by political analysts and sports journalists alike. It underscores that the loss was not merely a close, respectable struggle, but a total, humiliating collapse of expectations.",
        "ja": "皆さんこんにちは。「屈辱的な敗北（ignominious defeat）」というフレーズは、政治アナリストやスポーツ記者に好まれます。これは、単に僅差で健闘した敗北ではなく、前評判を完全に裏切る無様な崩壊であったことを強調します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_impecunious_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The _______ artist could barely afford to buy paint and canvas for his new collection.",
    "options": ["impecunious", "implicit", "importune", "imprecate"],
    "correct": "impecunious",
    "meaning": "無一文の、極貧の",
    "sentences": [
      {
        "en": "The impecunious artist could barely afford to buy paint and canvas for his new collection.",
        "ja": "そのお金のない（極貧の）芸術家は、新しいコレクションのための絵の具やキャンバスを買うお金さえほとんどなかった。"
      }
    ],
    "hint": {
      "en": "The adjective describes an 'artist' who is so poor that he 'could barely afford' basic materials like 'paint and canvas'.",
      "ja": "新しい作品を作るための「絵の具やキャンバスをほとんど購入できない（could barely afford to buy paint and canvas）」ほどお金に困っている「芸術家（artist）」を修飾する、格調高い形容詞を選びます。"
    },
    "explanation": "【正解】impecunious\n\n【日本語解説】\n「絵の具やキャンバス代すら払えないほど、お金のない／極貧の芸術家（impecunious artist）」という、売れない若手芸術家の下積み時代を描写する典型的な文脈です。\n\n【英語解説】\n'Impecunious' is correct because it describes a person (in this case, an artist) who is penniless or severely lacking money.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the clue: 'could barely afford to buy paint'. He is broke! But instead of the simple word 'poor',英検1級 levels love the super elegant 'impecunious'! It makes the poor artist sound so classic and dramatic!",
        "ja": "こんにちは！ヒントは「画材を買う余裕すらほとんどない（barely afford）」という極貧状態。単に 'poor' と言う代わりに、英検1級やGREが大好きな格調高い 'impecunious' を使うことで、どこかドラマチックな売れない画家っぽさが出るわね！"
      },
      "haruka": {
        "en": "Hello. In socio-cultural history, the 'impecunious bohemian lifestyle' of 19th-century Paris was romanticized as a fertile ground for avant-garde art. However, the reality was often one of brutal disease and absolute systemic neglect.",
        "ja": "皆さんこんにちは。社会文化史において、19世紀パリの「金を持たないボヘミアンのライフスタイル（impecunious bohemian lifestyle）」は、前衛芸術のゆりかごとしてロマンチックに描かれました。しかし現実は、病気と極貧にまみれた過酷なものでした。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_implicit_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Although it was never spoken aloud, there was an _______ agreement between the business partners.",
    "options": ["implicit", "importune", "imprecate", "impregnable"],
    "correct": "implicit",
    "meaning": "暗黙の、言わずもがなの",
    "sentences": [
      {
        "en": "Although it was never spoken aloud, there was an implicit agreement between the business partners.",
        "ja": "言葉に出して言われることはなかったが、そのビジネスパートナーたちの間には暗黙の（言わずもがなの）合意が存在していた。"
      }
    ],
    "hint": {
      "en": "The contract or agreement exists 'although it was never spoken aloud'. It is understood silently.",
      "ja": "「言葉として声に出して言われたことは一度もないが（never spoken aloud）」、お互いの間でしっかりと成立していた「暗黙の合意（agreement）」を表す形容詞が入ります。"
    },
    "explanation": "【正解】implicit\n\n【日本語解説】\n「声に出して約束したわけではないが、パートナー同士の間に存在する『暗黙の合意（implicit agreement）』」という、ビジネスや人間関係における極めて論理的で頻出する文脈です。\n\n【英語解説】\n'Implicit' is correct here as it refers to something that is understood or implied silently without needing explicit, spoken words.",
    "advice": {
      "mika": {
        "en": "Hi! The giant clue is: 'never spoken aloud'! If you agree on something without saying a single word, that agreement is 'implicit'! It's a key word for reading passages about business contracts!",
        "ja": "こんにちは！最大のヒントは 'never spoken aloud（決して声に出されなかった）'！言葉にはしないけれど、お互いの間で以心伝心で伝わっている「暗黙の」了解を 'implicit agreement' と呼ぶのよ！対義語の 'explicit' も超重要！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate law, 'implicit contracts' are legally recognized in certain jurisdictions if a consistent pattern of behavior establishes mutual intent. This prevents parties from exploiting loopholes by claiming no formal contract was signed.",
        "ja": "皆さんこんにちは。企業法において、「暗黙の契約（implicit contracts）」は、一貫した行動パターンから相互の意図が確認できる場合、法的に認められることがあります。これにより、正式な契約書がないことを悪用した抜け道を塞ぐことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_importune_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The persistent salesmen continued to _______ the homeowners even after being rejected.",
    "options": ["importune", "imprecate", "impregnable", "impromptu"],
    "correct": "importune",
    "meaning": "ししつこくせがむ、執拗に勧誘する",
    "sentences": [
      {
        "en": "The persistent salesmen continued to importune the homeowners even after being rejected.",
        "ja": "そのしつこいセールスマンたちは、断られた後でさえも、住宅の所有者たちにしつこく（購入を）せがみ（勧誘し）続けた。"
      }
    ],
    "hint": {
      "en": "The subject is a 'persistent salesman' who keeps bothering the buyers 'even after being rejected'.",
      "ja": "「粘り強くしつこいセールスマン（persistent salesmen）」が、「一度断られた後もなお（even after being rejected）」、家主たちに対してしつこく買い求めたり契約するよう迫る動作を指します。"
    },
    "explanation": "【正解】importune\n\n【日本語解説】\n「断られてもなお、しつこいセールスマンが家主に『しつこくせがむ・執拗に迫る（importune）』」という、迷惑勧誘や消費者トラブルに関する完璧な文脈です。\n\n【英語解説】\n'Importune' is the correct verb here, meaning to harass someone persistently with requests or demands.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'persistent salesmen' + 'after being rejected'. A salesman who refuses to take 'no' for an answer and keeps knocking on your door is importuning you! So annoying!",
        "ja": "こんにちは！ヒントは「しつこいセールスマン（persistent salesmen）」と「断られた後（after being rejected）」。『結構です！』と断られてもしつこくドアを叩いて勧誘し続けるような行動を 'importune' と言うのよ！"
      },
      "haruka": {
        "en": "Hello. In consumer protection legislation, regulations heavily penalize firms that importune prospective clients after an explicit refusal. This establishes a legal 'right to be left alone', safeguarding residential privacy.",
        "ja": "皆さんこんにちは。消費者保護法において、顧客が明確に拒絶した後に企業が「執拗に勧誘（importune）」し続ける行為は、厳しく罰せられます。これにより「平穏に生活する権利」が確立され、プライバシーが保護されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_imprecate_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "In the ancient tragedy, the betrayed queen knelt to _______ curses upon the invading army.",
    "options": ["imprecate", "impregnable", "impromptu", "impudent"],
    "correct": "imprecate",
    "meaning": "災いを祈る、呪いをかける",
    "sentences": [
      {
        "en": "In the ancient tragedy, the betrayed queen knelt to imprecate curses upon the invading army.",
        "ja": "その古代の悲劇において、裏切られた女王は膝をつき、侵略してくる軍隊に呪い（災い）をかけて祈った。"
      }
    ],
    "hint": {
      "en": "The queen is kneeling to call down 'curses' upon the enemies in an 'ancient tragedy'.",
      "ja": "「古代の悲劇（ancient tragedy）」の中で、裏切られた女王が「呪い（curses）」を敵の軍隊に対して「呼びかける、降りかかるよう呪う」という格調高い文脈です。"
    },
    "explanation": "【正解】imprecate\n\n【日本語解説】\n「古代の悲劇において、女王が侵略軍に対して『呪い・災いを祈った（imprecate curses）』」という、文学・神話学で定番の重厚な文脈です。`imprecate curses` は「呪いを唱える」の古典的慣用句です。\n\n【英語解説】\n'Imprecate' is correct as it means to invoke a curse or pray for evil/disaster to fall upon a specific enemy.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the object: 'curses'! When a queen or a witch is calling down curses in an ancient play, the verb is always 'imprecate'! It's a very dramatic, dark, and literary word!",
        "ja": "こんにちは！後ろの目的語にある 'curses（呪い）' が最大のシグナル！悲劇の女王や怒った魔女が、災いあれと呪いの言葉を投げかける動作には、この格調高い 'imprecate' がピッタリよ！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'imprecate' is built from the Latin prefix 'in-' (upon) and 'precari' (to pray). While 'pray' usually invokes benevolence, imprecation is the deliberate inversion of prayer, directing spiritual harm toward an adversary.",
        "ja": "皆さんこんにちは。'imprecate' はラテン語の接頭辞 'in-（〜の上に）' と 'precari（祈る）' から構成されています。通常の「祈り（pray）」が慈愛を求めるのに対し、呪詛（imprecate）は祈りの意図的な反転であり、敵に霊的危害を向けようとする行為です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_impregnable_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The castle was built on a steep cliff, making it practically _______ to enemy forces.",
    "options": ["impregnable", "impromptu", "impudent", "inadvertent"],
    "correct": "impregnable",
    "meaning": "難攻不落の、侵入不可能な",
    "sentences": [
      {
        "en": "The castle was built on a steep cliff, making it practically impregnable to enemy forces.",
        "ja": "その城は険しい崖の上に建てられており、敵の軍勢にとっては事実上難攻不落（攻略不可能）であった。"
      }
    ],
    "hint": {
      "en": "A castle built on a 'steep cliff' is impossible for 'enemy forces' to attack or capture.",
      "ja": "「険しい崖の上に建てられた城（built on a steep cliff）」は、攻めてくる「敵軍（enemy forces）」にとって物理的にどのような存在になるかを考えます。"
    },
    "explanation": "【正解】impregnable\n\n【日本語解説】\n「崖の上に建つ要塞城は、敵軍にとって事実上『難攻不落（impregnable）』であった」という、戦史や軍事地理学における最も標準的な文脈です。\n\n【英語解説】\n'Impregnable' is the correct adjective here, describing a fortification that cannot be captured or breached by force.",
    "advice": {
      "mika": {
        "en": "Hi! The clues are 'steep cliff' and 'enemy forces'! An enemy army looking up at a castle on a huge cliff will just sigh and go home because the castle is completely 'impregnable'!",
        "ja": "こんにちは！ヒントは「険しい崖（steep cliff）」と「敵軍（enemy forces）」！崖の上を見上げて『あんなの絶対攻め落とせないよ…』と敵があきらめちゃうような、完璧な守備力の城を 'impregnable' と形容するのよ！"
      },
      "haruka": {
        "en": "Hello. In military architecture, the term 'impregnable' is relative. Throughout history, fortresses deemed impregnable were often compromised not by direct assault, but by internal betrayal or long-term blockades that induced starvation.",
        "ja": "皆さんこんにちは。軍事建築において「難攻不落（impregnable）」という言葉は相対的なものです。歴史上、難攻不落と謳われた要塞の多くは、正面突破ではなく、内部の裏切りや飢餓を狙った長期の兵糧攻めによって陥落してきました。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_impromptu_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "When the keynote speaker failed to arrive, the director delivered a brilliant _______ speech.",
    "options": ["impromptu", "impudent", "inadvertent", "inane"],
    "correct": "impromptu",
    "meaning": "即興の、準備なしの",
    "sentences": [
      {
        "en": "When the keynote speaker failed to arrive, the director delivered a brilliant impromptu speech.",
        "ja": "基調講演のスピーカーが到着しなかったとき、ディレクターは見事な即興の（準備なしの）スピーチを行った。"
      }
    ],
    "hint": {
      "en": "The speaker did not arrive, so the director had to speak immediately without any preparation or slides.",
      "ja": "「主役のスピーカーが来なかった（failed to arrive）」という緊急事態において、ディレクターがその場をしのぐために、準備なしでとっさに行った「アドリブ・即興のスピーチ（speech）」を表現します。"
    },
    "explanation": "【正解】impromptu\n\n【日本語解説】\n「スピーカーが遅刻したため、急遽その場で『即興のスピーチ（impromptu speech）』を行って窮地を救った」という、ビジネスやイベント運営における代表的なアクシデントの文脈です。\n\n【英語解説】\n'Impromptu' is correct because it describes a speech made spontaneously without prior notice or rehearsal.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine the panic when the main speaker doesn't show up! The director had to jump on stage and talk with zero prep time! A brilliant performance under pressure is a classic 'impromptu speech'!",
        "ja": "こんにちは！講演者がドタキャンして大ピンチ！ディレクターが台本もスライドもない状態でステージに上がり、その場の頭の回転だけで喋りきった見事な「即興スピーチ（impromptu speech）」のシチュエーションね！"
      },
      "haruka": {
        "en": "Hello everyone. Delivering a successful impromptu speech requires a deep reservoir of tacit knowledge. A skilled orator relies on pre-memorized rhetorical structures (such as the 'Rule of Three') to organize thoughts under acute stress.",
        "ja": "皆さんこんにちは。即興スピーチ（impromptu speech）を成功させるには、豊富な知識の蓄積が必要です。熟練した演説家は、強いストレス下でも「3原則の法則」などの修辞的フレームワークを用いて瞬時に論理を組み立てます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_impudent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The teacher punished the _______ student for making sarcastic remarks during the lecture.",
    "options": ["impudent", "inadvertent", "inane", "incipient"],
    "correct": "impudent",
    "meaning": "図々しい、生意気な、不作法な",
    "sentences": [
      {
        "en": "The teacher punished the impudent student for making sarcastic remarks during the lecture.",
        "ja": "教師は、講義中に皮肉な発言をしたその生意気な（失礼な）生徒を処罰した。"
      }
    ],
    "hint": {
      "en": "The adjective describes a student who was punished because he was extremely rude and made 'sarcastic remarks' to the teacher.",
      "ja": "授業中に「皮肉な（sarcastic）発言」を投げかけて教師を怒らせ、罰せられた（punished）生徒の、生意気で「無礼な・不作法な」態度を修飾する言葉です。"
    },
    "explanation": "【正解】impudent\n\n【日本語解説】\n「授業中に皮肉を言って授業を妨害するような、生意気で無礼な生徒（impudent student）を教師が罰した」という、教育現場やマナー違反に関する完璧な文脈です。\n\n【英語解説】\n'Impudent' is the correct adjective, describing a person who is insolent, bold, and shows a profound lack of respect for authority.",
    "advice": {
      "mika": {
        "en": "Hi! Sarcastic remarks to a teacher will definitely get you in trouble! That cheeky, disrespectful attitude is the definition of 'impudent'! Don't be an impudent student!",
        "ja": "こんにちは！先生の授業中に皮肉を言って煽るなんて、とんでもないトラブルメーカーね！あの目上の人を敬わない、生意気で無作法な生徒を 'impudent student' と言うのよ！絶対にマネしちゃダメよ！"
      },
      "haruka": {
        "en": "Hello. In pedagogical psychology, impudent behavior from students is often analyzed as a defense mechanism to mask underlying academic anxiety. A skilled educator addresses the core insecurity rather than merely punishing the surface insolence.",
        "ja": "皆さんこんにちは。教育心理学において、生徒の「生意気な態度（impudent behavior）」は、学業への不安を隠すための自己防衛反応であると分析されることがあります。熟練した指導者は、単なる罰則だけでなく、その裏にある自信のなさにアプローチします。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_inadvertent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The accountant apologized for the _______ error in the monthly financial statement.",
    "options": ["inadvertent", "inane", "incipient", "inconsequential"],
    "correct": "inadvertent",
    "meaning": "意意図しない、うっかりした、不注意による",
    "sentences": [
      {
        "en": "The accountant apologized for the inadvertent error in the monthly financial statement.",
        "ja": "会計士は、月次の財務諸表における意図しない（うっかりした）エラーについて謝罪した。"
      }
    ],
    "hint": {
      "en": "The accountant is apologizing for a mistake that was 'not intentional' but caused by a temporary lack of care.",
      "ja": "会計士（accountant）が謝罪（apologized）していることから、不正などの悪意によるものではなく、「うっかりやってしまった・悪気はなかった過失によるミス（error）」であることを説明しています。"
    },
    "explanation": "【正解】inadvertent\n\n【日本語解説】\n「意図的に数字を改ざんしたのではなく、うっかり発生してしまった不注意によるミス（inadvertent error）について会計士が謝罪した」という、ビジネス監査やコーポレートガバナンスにおける超頻出の文脈です。\n\n【英語解説】\n'Inadvertent' is correct because it describes a mistake that was unintentional and caused by an accidental oversight.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine writing '10,000' instead of '1,000' because your finger slipped. That's a classic 'inadvertent error'! It means you didn't mean to lie; it was just a bad typo!",
        "ja": "こんにちは！キーボードを打ち間違えて、ゼロを1個多く入れちゃったような「うっかりミス（inadvertent error）」ね！わざと騙そうとしたんじゃない過失だから、平謝りするシチュエーションでよく使われるよ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate compliance audits, distinguishing 'inadvertent clerical errors' from 'systemic fraud' is a foundational task. The former requires process improvement, whereas the latter prompts forensic legal action.",
        "ja": "皆さんこんにちは。企業のコンプライアンス監査において、「意図しない事務的過失（inadvertent error）」と「組織的な詐欺」を確峻別することは基本です。前者は業務プロセスの改善で対応しますが、後者は法的措置に発展します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_inane_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Tired of the _______ chatter on social media, she decided to delete her accounts.",
    "options": ["inadvertent", "inane", "incipient", "inconsequential"],
    "correct": "inane",
    "meaning": "中身のない、くだらない、ばかげた",
    "sentences": [
      {
        "en": "Tired of the inane chatter on social media, she decided to delete her accounts.",
        "ja": "SNS上の中身のない（くだらない）雑談にうんざりして、彼女は自分のアカウントを削除することに決めた。"
      }
    ],
    "hint": {
      "en": "She deleted her accounts because the social media posts were extremely shallow, silly, and had no real meaning.",
      "ja": "「SNS上のやり取り（chatter on social media）」にうんざりしてアカウントを消した（delete her accounts）理由として、投稿が知的でなく「極めて浅薄で、くだらなく、無意味である」様子を表す形容詞が入ります。"
    },
    "explanation": "【正解】inane\n\n【日本語解説】\n「SNS上の、あまりにも中身の薄いくだらないおしゃべり（inane chatter）に嫌気がさしてアカウントを削除した」という、現代のデジタルデトックスやネット社会批判における完璧な文脈です。\n\n【英語解説】\n'Inane' is correct because it describes chatter or content that is silly, superficial, and completely lacking intellectual depth.",
    "advice": {
      "mika": {
        "en": "Hi! Do you ever scroll through your feed and see people arguing about things that don't matter at all? That is 'inane chatter'! It's so empty and waste of time, which is why she deleted her apps!",
        "ja": "こんにちは！SNSを開いたとき、誰が何を食べただの、どうでもいい小競り合いだの、中身のない投稿ばかりで疲れることってあるよね？あの「くだらなくて空っぽな雑談」を 'inane chatter' って言うのよ！"
      },
      "haruka": {
        "en": "Hello. The term 'inane' beautifully captures the critique of modern digital spaces, where algorithmic incentives favor rapid, superficial micro-interactions over deep, sustained philosophical discourse, leading to cognitive fatigue.",
        "ja": "皆さんこんにちは。'inane' は現代のデジタル空間に対する批評を見事に表しています。アルゴリズムが、深い哲学的対話よりも、手軽で「中身のない超短期のやり取り（inane chatter）」を優遇するため、利用者の脳疲労を招いています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_incipient_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The doctors detected an _______ infection and immediately prescribed preventive antibiotics.",
    "options": ["incipient", "inconsequential", "incontinent", "incredulous"],
    "correct": "incipient",
    "meaning": "初期の、始まりかけた",
    "sentences": [
      {
        "en": "The doctors detected an incipient infection and immediately prescribed preventive antibiotics.",
        "ja": "医師たちは初期の（始まりかけた）感染症を検知し、ただちに予防的な抗生物質を処方した。"
      }
    ],
    "hint": {
      "en": "The infection was discovered at its 'very beginning' stage, allowing the doctors to stop it before it became serious.",
      "ja": "「ただちに予防的抗生物質を処方した（immediately prescribed preventive antibiotics）」理由として、感染症（infection）がまだ悪化する前の「始まりかけた・ごく初期の」状態で見つかったことを説明しています。"
    },
    "explanation": "【正解】incipient\n\n【日本語解説】\n「医師たちが『初期段階の感染症（incipient infection）』を発見し、重症化を防ぐために予防的抗生物質を投与した」という、臨床医療や予防医学における極めて標準的な文脈です。\n\n【英語解説】\n'Incipient' is the correct adjective, describing a biological condition or process that is just beginning to develop.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'preventive antibiotics'! They want to stop the sickness at the absolute starting point before you get a high fever. Thatひき始め phase is called 'incipient'!",
        "ja": "こんにちは！ヒントは「予防的抗生物質（preventive antibiotics）」！高熱を出して寝込むような大惨事になる前の、まさに『病気のひき始め（初期段階）』を指すのが 'incipient' なのよ！早期発見が一番ね！"
      },
      "haruka": {
        "en": "Hello everyone. In preventive medicine, identifying 'incipient pathogenesis' through biomarkers is a key objective of modern diagnostics. Intervening at the incipient stage dramatically increases patient prognosis and reduces healthcare costs.",
        "ja": "皆さんこんにちは。予防医学において、バイオマーカーを用いて「発症の初期段階（incipient pathogenesis）」を特定することは最大の目標です。初期段階での介入は、患者の予後を劇的に改善し、医療コストを削減します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_inconsequential_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The minor delays in the schedule were deemed _______ and did not affect the project deadline.",
    "options": ["inconsequential", "incontinent", "incredulous", "inculcate"],
    "correct": "inconsequential",
    "meaning": "重要でない、取るに足らない",
    "sentences": [
      {
        "en": "The minor delays in the schedule were deemed inconsequential and did not affect the project deadline.",
        "ja": "スケジュールのわずかな遅れは取るに足らない（重要ではない）と見なされ、プロジェクトの締め切りに影響を与えることはなかった。"
      }
    ],
    "hint": {
      "en": "The 'minor delays' were not important because they 'did not affect' the final deadline of the project.",
      "ja": "「スケジュール上のわずかな遅れ（minor delays）」が、最終的な「プロジェクトの締め切りに何の影響も及ぼさなかった（did not affect the deadline）」ことから、その遅れが全体にとって「取るに足らない・無視できる」程度のものであったと判断された（deemed）ことを表します。"
    },
    "explanation": "【正解】inconsequential\n\n【日本語解説】\n「微小な遅れ（minor delays）は、全体の締め切りに影響しないため『取るに足らない・重要ではない（inconsequential）』と見なされた」という、プロジェクト管理やビジネス報告書の定番文脈です。\n\n【英語解説】\n'Inconsequential' is correct as it describes a small factor that is too minor or insignificant to have any meaningful consequence.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the result: 'did not affect the project deadline'! If a delay is so small that it doesn't change the final goal, it's totally 'inconsequential'! It means: Don't worry about it!",
        "ja": "こんにちは！結果として「締め切りに影響しなかった（did not affect...）」とあるのがヒント！最後のゴールが変わらないなら、その途中の小さな遅れは「気にする必要のない取るに足らないこと（inconsequential）」と判断されたのね！"
      },
      "haruka": {
        "en": "Hello. In logistics and operations management, built-in buffer times are designed specifically to absorb minor disruptions. This renders localized anomalies inconsequential to the macro chain.",
        "ja": "皆さんこんにちは。物流や運営管理において、あらかじめ組み込まれたバッファ時間は、小さな混乱を吸収するために設計されています。これにより、局所的な遅延が発生しても、全体のサプライチェーンにとっては「重要ではない（inconsequential）」ものとなります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_incontinent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "His _______ outbursts of rage during corporate meetings ultimately cost him his executive position.",
    "options": ["incontinent", "incredulous", "inculcate", "indefatigable"],
    "correct": "incontinent",
    "meaning": "自制心のない、抑えきれない",
    "sentences": [
      {
        "en": "His incontinent outbursts of rage during corporate meetings ultimately cost him his executive position.",
        "ja": "役員会議中の彼の自制心のない（抑えきれない）怒りの爆発のせいで、彼は最終的にその役員の地位を失うことになった。"
      }
    ],
    "hint": {
      "en": "The outbursts of rage were 'uncontrolled' and lacked self-restraint, causing him to lose his job.",
      "ja": "「役員の地位を失う原因となった（cost him his executive position）」、会議中の「怒りの爆発（outbursts of rage）」にかかる、理性を欠いた「自制心のない・歯止めの効かない」様子を説明する言葉です。"
    },
    "explanation": "【正解】incontinent\n\n【日本語解説】\n「会議中に、理性のコントロールを失った『抑えきれない・自制心のない激昂（incontinent outbursts of rage）』を繰り返したため、役員ポストを解任された」という、企業統治やプロフェッショナリズムの欠如に関する文脈です。\n\n【英語解説】\n'Incontinent' is the correct adjective, meaning lacking self-restraint or being uncontrolled in one's emotions or desires.",
    "advice": {
      "mika": {
        "en": "Hi! Screaming in a business meeting is a huge no-no! He couldn't hold his anger inside, so his anger was completely 'incontinent'! Remember this sophisticated, psychological way to describe someone who goes wild!",
        "ja": "こんにちは！会議で大声を上げてブチギレるなんて最悪のプロ意識ね！怒りを心の中に留めておけない、まさに「感情コントロール不能（incontinent）」な状態！感情を抑えられない激昂をこう表現するのよ！"
      },
      "haruka": {
        "en": "Hello everyone. While the medical definition of 'incontinent' is widely known, the moral and psychological usage describing 'unrestrained passions' remains highly prevalent in academic texts. It highlights a structural failure of executive cognitive control.",
        "ja": "皆さんこんにちは。「インコンティネント」の排泄に関する医学的定義は有名ですが、学術論文では「抑制の効かない感情や情動」を描写する心理学的・倫理的表現としても極めて重要です。理性的コントロールの完全な破綻を示します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_incredulous_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The audience gave an _______ gasp when the magician made the elephant disappear.",
    "options": ["incredulous", "inculcate", "indefatigable", "indolent"],
    "correct": "incredulous",
    "meaning": "信じようとしない、疑い深そうな",
    "sentences": [
      {
        "en": "The audience gave an incredulous gasp when the magician made the elephant disappear.",
        "ja": "マジシャンがゾウを消してみせたとき、観客は信じられないというような（疑い深そうな）息をのむ音を漏らした。"
      }
    ],
    "hint": {
      "en": "The audience's gasp was full of disbelief and skepticism because they couldn't believe their eyes.",
      "ja": "マジシャンが「ゾウを消滅させる（made the elephant disappear）」という奇跡を目の当たりにして、観客が思わず漏らした「目に見えていることが信じられない・疑わしそうな」息をのむ様子（gasp）を表現します。"
    },
    "explanation": "【正解】incredulous\n\n【日本語解説】\n「マジックで巨大なゾウが消えた瞬間、観客から『嘘だろ・信じられない』という疑心暗鬼の驚き（incredulous gasp）が漏れた」という、エンターテインメントや心理描写の完璧な文脈です。`incredulous gasp` は「信じられないというように息をのむこと」の定番フレーズです。\n\n【英語解説】\n'Incredulous' is correct as it describes a state of disbelief, astonishment, and skepticism displayed by the audience.",
    "advice": {
      "mika": {
        "en": "Hi! When a magician does something crazy like vanishing an elephant, you don't just clap; you go 'Whaaaat?! How?!' That shock of absolute disbelief is an 'incredulous gasp'!",
        "ja": "こんにちは！目の前で大きなゾウが一瞬で消えたら、拍手するよりも先に「ええっ！？マジで！？」って目を丸くして疑っちゃうよね！あの信じられない気持ちで息をのむのを 'incredulous gasp' と言うのよ！"
      },
      "haruka": {
        "en": "Hello. An 'incredulous reaction' is the standard cognitive response to perceived breaches of physical law. Magic exploits this neurological gap, inducing momentary cognitive dissonance in the spectator's mind.",
        "ja": "皆さんこんにちは。物理法則が破られたと知覚したとき、脳は標準的な防衛反応として「不信・懐疑（incredulous reaction）」を示します。手品はこの認知の隙を突き、観客の心に一時的な認知的不協和を引き起こします。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_inculcate_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The primary school curriculum aims to _______ strong moral values in young children.",
    "options": ["inculcate", "indefatigable", "indolent", "indubitable"],
    "correct": "inculcate",
    "meaning": "（価値観などを）教え込む、植え付ける",
    "sentences": [
      {
        "en": "The primary school curriculum aims to inculcate strong moral values in young children.",
        "ja": "小学校のカリキュラムは、幼い子供たちに強い道徳観を教え込む（植え付ける）ことを目的としている。"
      }
    ],
    "hint": {
      "en": "The school curriculum wants to 'implant and instill' important values in the kids through daily lessons.",
      "ja": "「小学校の教育課程（primary school curriculum）」が、子供たちの心の中に「確固たる道徳的価値観（strong moral values）」を、毎日の指導を通じて「教え込む・しっかりと定着させる」動作に該当する動詞を探します。"
    },
    "explanation": "【正解】inculcate\n\n【日本語解説】\n「子供たちに道徳的価値観を教え込む（inculcate moral values in children）」という、教育方針や学校カリキュラムの議論において最も頻出する知的コロケーションです。\n\n【英語解説】\n'Inculcate' is the correct verb here, meaning to implant habits or values in students through persistent education and repetition.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the preposition 'in' after the blank: 'inculcate [values] in [children]'. This grammar pattern is a massive signpost telling you that 'inculcate' is the correct answer!",
        "ja": "こんにちは！空所の後ろにある前置詞 'in'（または into）が決定的な手がかり！`inculcate [価値観] in [人]` という文法パターンの形は、試験での超強力な選択肢絞り込みの味方よ！"
      },
      "haruka": {
        "en": "Hello everyone. Sociologists analyze how primary education serves as a major apparatus to inculcate national identity and civic duties. This institutionalization ensures social cohesion across generations.",
        "ja": "皆さんこんにちは。社会学者たちは、初等教育が国家アイデンティティや市民の義務を「教え込む（inculcate）」ための主要な装置としてどのように機能しているかを分析します。これにより、世代を超えた社会統合が保障されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_indefatigable_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Thanks to the _______ efforts of the rescue workers, all survivors were safely evacuated.",
    "options": ["indefatigable", "indolent", "indubitable", "gongoozler"],
    "correct": "indefatigable",
    "meaning": "疲れを知らない、不撓不屈の",
    "sentences": [
      {
        "en": "Thanks to the indefatigable efforts of the rescue workers, all survivors were safely evacuated.",
        "ja": "救助隊員たちの疲れを知らない（不撓不屈の）努力のおかげで、生存者全員が安全に避難させられた。"
      }
    ],
    "hint": {
      "en": "The adjective describes the tireless, heroic efforts of the rescue workers who refused to sleep or stop.",
      "ja": "災害現場などで、一睡もせずに救助活動を続け「生存者全員を避難させた（all survivors were safely evacuated）」という、レスキュー隊員たちの「驚異的な、疲れを知らないタフな努力（efforts）」を称賛する言葉です。"
    },
    "explanation": "【正解】indefatigable\n\n【日本語解説】\n「救出作業にあたった隊員たちの『疲れを知らない懸命な努力（indefatigable efforts）』のおかげで、生存者全員を無事に救出できた」という、ニュース報道や人道支援に関する完璧な定番文脈です。`indefatigable efforts` は絶対の組み合わせです。\n\n【英語解説】\n'Indefatigable' is correct because it describes a relentless, tireless energy devoted to a noble and difficult task.",
    "advice": {
      "mika": {
        "en": "Hi! Rescue workers are real-life heroes who work day and night without stopping! Their super-human, untiring spirit is always modified by the amazing adjective 'indefatigable'!",
        "ja": "こんにちは！不眠不休で命がけの救出作業を続けるレスキュー隊員たちの努力こそ、まさに「疲れを知らない（indefatigable）」の最高の具体例ね！人命救助ニュースの定番英語よ！"
      },
      "haruka": {
        "en": "Hello. 'Indefatigable efforts' represent the pinnacle of altruistic devotion. In crisis management reports, recognizing and systematically supporting these frontline workers is emphasized to prevent chronic secondary trauma.",
        "ja": "皆さんこんにちは。「不撓不屈の努力（indefatigable efforts）」は、利彼の献身の極みです。危機管理報告書においては、こうした最前線の労働者を評価し、組織的に支援することが、二次トラウマを防ぐために重視されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_indolent_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The _______ cat spent the entire afternoon sleeping in the warm patches of sunlight.",
    "options": ["indolent", "indubitable", "gongoozler", "grovelling"],
    "correct": "indolent",
    "meaning": "怠惰な、ものぐさな",
    "sentences": [
      {
        "en": "The indolent cat spent the entire afternoon sleeping in the warm patches of sunlight.",
        "ja": "その怠惰な（ものぐさな）猫は、午後の時間ずっと、暖かい陽だまりの中で眠って過ごした。"
      }
    ],
    "hint": {
      "en": "The cat is extremely lazy, spending 'the entire afternoon sleeping' and refusing to do anything else.",
      "ja": "「午後ずっと陽だまりの中で寝ていた（spent the entire afternoon sleeping）」という猫の、いかにも「だらだらとして、ものぐさで動かない」様子をチャーミングに（あるいは皮肉を込めて）表現する形容詞を選びます。"
    },
    "explanation": "【正解】indolent\n\n【日本語解説】\n「怠惰で動かない猫（indolent cat）が、暖かい陽だまりの中で一日中寝て過ごした」という、文学的・エッセイ風の描写において非常によく使われる文脈です。\n\n【英語解説】\n'Indolent' is the correct adjective, describing a state of lazy inactivity and aversion to physical exertion.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the lazy cat! Sleeping in the sun all day is the dream, right? That slow, sleepy, and extremely lazy vibe is exactly 'indolent'! Animals are so good at being indolent!",
        "ja": "こんにちは！一日中ポカポカの陽だまりでお昼寝している猫ちゃんの姿を想像してみて。あの最高にダラダラして動く気のない「ものぐさ」な状態を 'indolent' と表現するの！ちょっと可愛いシチュエーションね！"
      },
      "haruka": {
        "en": "Hello everyone. The usage of 'indolent' to describe household pets is a literary anthropomorphism. In contrast, in modern corporate critique, 'indolence' is scrutinized as a symptom of low employee engagement rather than a personal character flaw.",
        "ja": "皆さんこんにちは。家庭用ペットに対して 'indolent（怠惰な）' を使うことは、一種の文学的な擬人化表現です。一方、現代の企業組織論においては、「怠惰」は個人の性格的欠陥ではなく、エンゲージメントの低さの兆候として精査されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_indubitable_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The discovery of identical fossils on both continents is _______ proof of their ancient connection.",
    "options": ["indubitable", "gongoozler", "grovelling", "guile"],
    "correct": "indubitable",
    "meaning": "疑う余地のない、明白な",
    "sentences": [
      {
        "en": "The discovery of identical fossils on both continents is indubitable proof of their ancient connection.",
        "ja": "両方の地殻で同一の化石が発見されたことは、それらが古代に陸続きであったという疑う余地のない証拠である。"
      }
    ],
    "hint": {
      "en": "Finding the exact same fossils is '100% solid, unquestionable proof' of continental drift.",
      "ja": "離れた二つの大陸から「全く同じ化石が発見された（discovery of identical fossils）」ことは、かつて陸続きだったという主張に対する、誰一人反論できない「100%確実で強力な証拠（proof）」であることを表します。"
    },
    "explanation": "【正解】indubitable\n\n【日本語解説】\n「二つの大陸で全く同じ化石が発見されたことは、それらが昔繋がっていたことの『疑う余地のない証拠（indubitable proof）』である」という、地質学や大陸移動説における学術的に極めて美しい文脈です。`indubitable proof` は「鉄板の証拠」を意味する重要フレーズです。\n\n【英語解説】\n'Indubitable' is correct because the scientific discovery provides unquestionable, absolute proof that cannot be rationally denied.",
    "advice": {
      "mika": {
        "en": "Hi! The key clue is 'proof' combined with a massive scientific discovery! When you have a solid fossil in your hand, you have 'indubitable proof'! No one can argue with that cold, hard science!",
        "ja": "こんにちは！ヒントは『全く同じ化石の発見』という科学的ファクトと後ろの 'proof（証拠）'！誰も「そんなの間違いだ！」と反論できない、決定的な『疑う余地のない証拠』を 'indubitable proof' と言うのよ！"
      },
      "haruka": {
        "en": "Hello. In paleogeography and historical geology, Alfred Wegener's theory of continental drift initially faced severe skepticism. It was only after identical fossil strata and geological markers were documented that the scientific community accepted it as indubitable.",
        "ja": "皆さんこんにちは。古地理学において、アルフレート・ヴェーゲナーの大陸移動説は当初、強い懐疑論に晒されました。しかし、同一の化石層や地質学的指標が文書化されたことで、科学界はそれを「疑う余地のない事実（indubitable fact）」として受け入れました。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Cycle 20 Part 1) into vocab_units.js ===");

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

// 空所補充問題はnewVocabQuestionsの後半25問（インデックス25以降）です
const newFillInQuestions = newVocabQuestions.slice(25);
const fillInString = ",\n" + newFillInQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndexFillIn) + fillInString + "\n" + content.slice(lastBracketIndexFillIn);

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Cycle 20 Part 1 (50 questions with explanations) into vocab_units.js!");
