import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 第18サイクル Part 1: GRE語彙25選 (語彙25問 + 空所補充25問 = 計50問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_adulation_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "adulation",
    "options": ["adulation", "aggrandize", "astringent", "avuncular"],
    "correct": "adulation",
    "meaning": "へつらい、盲従、極端な称賛",
    "sentences": [
      {
        "en": "The pop star found the constant adulation of his fans both flattering and exhausting.",
        "ja": "そのポップスターは、ファンの絶え間ないへつらい（極端な称賛）を、嬉しくもあり疲れるものでもあると感じていた。"
      }
    ],
    "hint": {
      "en": "Excessive admiration or praise, often insincere.",
      "ja": "過度の感嘆や称賛。しばしば不誠実なもの。"
    },
    "explanation": "【正解】adulation\n\n【日本語解説】\n「adulation」は「へつらい、お世辞、盲従、過度の称賛」を意味する名詞です。セレブリティや権力者に対する熱狂的で盲目的な賛辞を指す際に使われます。\n\n【英語解説】\n'Adulation' means excessive admiration or flattery, typically directed towards public figures.",
    "advice": {
      "mika": {
        "en": "Hi! 'Adulation' is like extreme fangirling/fanboying! It's much stronger than simple praise—it's almost like worship!",
        "ja": "こんにちは！'adulation' は熱狂的なファンによる極端な称賛やお世辞のこと！単なる褒め言葉よりずっと強くて、崇拝に近いニュアンスよ！"
      },
      "haruka": {
        "en": "Hello. 'Adulation' is tested frequently in the GRE. It highlights a potential lack of objectivity from supporters. Knowing this noun aids in analytical reading.",
        "ja": "皆さんこんにちは。'adulation' はGREで頻出の名詞です。支持者たちの客観性の欠如を浮き彫りにする表現で、論説文の読解に役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_aggrandize_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "aggrandize",
    "options": ["aggrandize", "astringent", "avuncular", "badinage"],
    "correct": "aggrandize",
    "meaning": "拡大する、誇張する、強化する",
    "sentences": [
      {
        "en": "The dictator sought to aggrandize his power by reclaiming historical territories.",
        "ja": "その独裁者は、歴史的な領土を奪還することによって自らの権力を拡大（強化）しようとした。"
      }
    ],
    "hint": {
      "en": "To increase the power, status, or wealth of someone or something.",
      "ja": "誰かや何かの権力、地位、または富を増大させること。"
    },
    "explanation": "【正解】aggrandize\n\n【日本語解説】\n「aggrandize」は「拡大する、誇張する、地位や富を高める」という意味の動詞です。自己の権力や影響力を不当に大きく見せる行為によく使われます。\n\n【英語解説】\n'Aggrandize' means to enhance the reputation, power, or wealth of a person or nation, often beyond reality.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'grand' (great) inside 'aggrandize'. So it literally means to make yourself or your country look grander and more powerful!",
        "ja": "こんにちは！'aggrandize' の中にある 'grand（偉大な）' という語を思い出して。自分や国をより偉大に、力強く見せるという意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. The term 'self-aggrandizement' (noun form) is a key concept in political psychology, describing the behavior of leaders inflating their achievements.",
        "ja": "皆さんこんにちは。名詞形の 'self-aggrandizement（自己肥大）' は政治心理学の重要コンセプトで、指導者が実績を誇張する行動を表します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_astringent_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "astringent",
    "options": ["astringent", "avuncular", "badinage", "bedizen"],
    "correct": "astringent",
    "meaning": "収斂性の、厳格な、辛辣な",
    "sentences": [
      {
        "en": "The critic's astringent reviews of the new exhibition upset many modern artists.",
        "ja": "その批評家の新しい展示に対する辛辣な（厳しい）レビューは、多くの現代芸術家を動揺させた。"
      }
    ],
    "hint": {
      "en": "Sharp, severe, or causing the contraction of skin cells.",
      "ja": "鋭い、厳しい、または皮膚細胞を収縮させること。"
    },
    "explanation": "【正解】astringent\n\n【日本語解説】\n「astringent」は「収斂（しゅうれん）性の、引き締める」という意味のほか、比喩的に「辛辣な、厳しい、容赦のない」という意味を持つ形容詞です。\n\n【英語解説】\n'Astringent' physically means causing contraction of tissues, but metaphorically describes criticism that is sharp, dry, and severe.",
    "advice": {
      "mika": {
        "en": "Hi! You might know 'astringent lotion' for tightening pores! Metaphorically, a sharp comment that shrinks your pride is 'astringent'!",
        "ja": "こんにちは！毛穴を引き締める化粧水（アストリンゼント）で知っている人もいるかも！比喩的には、プライドを縮ませるような鋭い批判を指すの！"
      },
      "haruka": {
        "en": "Hello. 'Astringent commentary' is highly valued in literature and journalism analysis. It denotes an intellectual rigor that refuses to sugarcoat facts.",
        "ja": "皆さんこんにちは。「辛辣な論評（astringent commentary）」は文学やジャーナリズム分析で価値ある表現です。事実を甘く見ない知的な厳格さを示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_avuncular_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "avuncular",
    "options": ["avuncular", "badinage", "bedizen", "bombast"],
    "correct": "avuncular",
    "meaning": "伯父（叔父）のような、親切な、温厚な",
    "sentences": [
      {
        "en": "The professor's avuncular manner made students feel welcome to ask questions during office hours.",
        "ja": "教授の伯父（叔父）のような親切で温厚な態度のせいで、学生たちはオフィスアワーに質問しやすかった。"
      }
    ],
    "hint": {
      "en": "Kind, friendly, or supportive, resembling an uncle.",
      "ja": "おじさんのように、親切、フレンドリー、または協力的であること。"
    },
    "explanation": "【正解】avuncular\n\n【日本語解説】\n「avuncular」は「おじのような、おじとしての、親切な、温厚な」を意味する形容詞です。親身で、威圧感がなく、温かい助言をくれるような年上の人物の態度を形容します。\n\n【英語解説】\n'Avuncular' describes a friendly, kind, and supportive attitude typical of a warm uncle towards younger people.",
    "advice": {
      "mika": {
        "en": "Hi! Picture a nice, friendly uncle who gives you treats and wise advice. That kind of gentle and warm vibe is exactly 'avuncular'!",
        "ja": "こんにちは！お菓子や賢いアドバイスをくれる、優しくてフレンドリーなおじさんを想像してみて。その穏やかで温かい雰囲気が 'avuncular' よ！"
      },
      "haruka": {
        "en": "Hello everyone. 'Avuncular authority' is a character trait in literature, representing a soft power approach to guidance rather than strict authoritarianism.",
        "ja": "皆さんこんにちは。「温厚な指導（avuncular authority）」は文学的なキャラクター特性で、厳格な権威主義ではなく、穏やかな指導アプローチを象徴します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_badinage_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "badinage",
    "options": ["badinage", "bedizen", "bombast", "carping"],
    "correct": "badinage",
    "meaning": "軽口、からかい、冗談の言い合い",
    "sentences": [
      {
        "en": "The witty badinage between the two hosts kept the audience thoroughly entertained throughout the talk show.",
        "ja": "2人の司会者の間の機知に富んだ軽口（からかい合い）のおかげで、トークショーの間中、観客は十分に楽しむことができた。"
      }
    ],
    "hint": {
      "en": "Humorous or witty conversation; playful banter.",
      "ja": "ユーモラスで機知に富んだ会話。いたずらっぽい冗談。"
    },
    "explanation": "【正解】badinage\n\n【日本語解説】\n「badinage」は「軽口、冗談、からかい、軽妙な会話」を意味する名詞です。悪意のない、洗練されたウィットに富んだやり取りを指します。\n\n【英語解説】\n'Badinage' refers to playful, lighthearted banter or joking conversation between friends.",
    "advice": {
      "mika": {
        "en": "Hi! 'Badinage' is like friendly teasing or banter! It's super fun to listen to, especially in romantic comedy movies!",
        "ja": "こんにちは！'badinage' は友好的なからかいや掛け合いのこと！ラブコメ映画とかで聞くと、とっても楽しくて軽妙なやり取りね！"
      },
      "haruka": {
        "en": "Hello. 'Badinage' originates from French. In literary criticism, analyzing the badinage between protagonists helps trace their intellectual and emotional chemistry.",
        "ja": "皆さんこんにちは。'badinage' はフランス語由来の語です。文学批評では、主人公同士の軽妙な掛け合いを分析することで、彼らの知的一致や感情的相性を探ります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bedizen_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bedizen",
    "options": ["bedizen", "bombast", "carping", "circuitous"],
    "correct": "bedizen",
    "meaning": "安っぽく派手に飾り立てる、着飾る",
    "sentences": [
      {
        "en": "The actors were bedizened in cheap, glittering costumes for the low-budget historical play.",
        "ja": "その低予算の歴史劇のために、俳優たちは安っぽく派手な（キラキラした）衣装で飾り立てられていた。"
      }
    ],
    "hint": {
      "en": "Dress up or decorate gaudily or showily.",
      "ja": "安っぽく、あるいはけばけばしくドレスアップしたりデコレーションしたりすること。"
    },
    "explanation": "【正解】bedizen\n\n【日本語解説】\n「bedizen」は「（安っぽく）派手に飾り立てる、けばけばしく着飾る」という意味の動詞です。趣味が悪い、過剰に派手な装飾に対して否定的なニュアンスで使用されます。\n\n【英語解説】\n'Bedizen' means to dress or adorn in a showy, gaudy, or tasteless manner.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine wearing way too much fake jewelry and super bright neon clothes. That tasteless, over-the-top styling is 'bedizened'!",
        "ja": "こんにちは！偽物のジュエリーをたくさんつけて、すごく明るいネオンカラーの服を着るようなイメージ。その悪趣味で過剰な着飾りが 'bedizen' よ！"
      },
      "haruka": {
        "en": "Hello everyone. In Victorian literature and social critiques, 'bedizened' figures were often depicted to mock the superficial vanity of the newly rich classes.",
        "ja": "皆さんこんにちは。ヴィクトリア朝の文学や社会批評において、'bedizened' な登場人物は、成金階級の表面的な虚栄心を嘲笑するために描かれることが多かったです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bombast_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bombast",
    "options": ["bombast", "carping", "circuitous", "coalesce"],
    "correct": "bombast",
    "meaning": "大言壮語、大げさな言葉、誇大表現",
    "sentences": [
      {
        "en": "The candidate's speech was full of empty bombast rather than concrete policy solutions.",
        "ja": "その候補者の演説は、具体的な政策解決策ではなく、中身のない大言壮語（誇大表現）に満ちていた。"
      }
    ],
    "hint": {
      "en": "High-sounding language with little meaning, used to impress people.",
      "ja": "中身がほとんどないのに、人を感心させるために使われる大げさな言葉。"
    },
    "explanation": "【正解】bombast\n\n【日本語解説】\n「bombast」は「大言壮語、大げさな言葉、誇大表現」を意味する名詞です。言葉は非常に立派で仰々しいものの、実際の意味や中身が伴っていない演説や文章を批判する際に多用されます。\n\n【英語解説】\n'Bombast' refers to inflated, high-sounding language with little real meaning or substance.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bombast' is like hot air! It sounds incredibly grand and important, but when you look closely, there's absolutely nothing inside!",
        "ja": "こんにちは！'bombast' はまさに熱気球のようなもの！すごく立派に聞こえるけど、よく見ると中身は空っぽで大げさなだけよ！"
      },
      "haruka": {
        "en": "Hello. 'Bombastic rhetoric' is an essential term in political science, analyzing how populists use grand promises to sway public opinion without detailed plans.",
        "ja": "皆さんこんにちは。形容詞形の 'bombastic' は政治学で重要な用語で、ポピュリストが詳細な計画なしに大げさな約束で世論を動かすレトリックを分析する際に使われます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_carping_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "carping",
    "options": ["carping", "circuitous", "coalesce", "coda"],
    "correct": "carping",
    "meaning": "あら探しする、酷評する、文句ばかり言う",
    "sentences": [
      {
        "en": "I grew tired of my supervisor's constant carping about minor formatting errors in my reports.",
        "ja": "報告書の軽微な書式エラーに対する、上司の絶え間ないあら探し（文句）に私はうんざりした。"
      }
    ],
    "hint": {
      "en": "Difficult to please; critical; complaining about minor details.",
      "ja": "機嫌を取るのが難しい、批判的、些細なディテールについて不満を言うこと。"
    },
    "explanation": "【正解】carping\n\n【日本語解説】\n「carping」は「あら探しする、しつこく不満を言う、酷評する」という意味の形容詞（または名詞としてあら探し）です。本質的でない小さな落ち度ばかりを指摘する態度を指します。\n\n【英語解説】\n'Carping' means persistently and unreasonably finding fault with trivial matters.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine someone looking at a beautiful painting and only complaining about a tiny smudge on the frame. That annoying fault-finding is 'carping'!",
        "ja": "こんにちは！素晴らしい絵画を見ているのに、額縁の小さな汚れにばかり文句を言っている人を想像して。そのイライラするあら探しが 'carping' よ！"
      },
      "haruka": {
        "en": "Hello everyone. 'Carping criticism' is distinguished from constructive feedback. In human resource management, carping is discouraged as it severely damages employee morale.",
        "ja": "皆さんこんにちは。「あら探しの批判（carping criticism）」は建設的なフィードバックとは区別されます。人事管理において、carping は従業員の士気を著しく下げるため、戒められます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_circuitous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "circuitous",
    "options": ["circuitous", "coalesce", "coda", "commensurate"],
    "correct": "circuitous",
    "meaning": "遠回りの、遠回しな、迂回した",
    "sentences": [
      {
        "en": "The taxi driver took a circuitous route to avoid the heavy traffic jam downtown, which actually saved us time.",
        "ja": "タクシードライバーはダウンタウンの激しい交通渋滞を避けるために遠回り（迂回）のルートをとったが、それが実際には時間の節約になった。"
      }
    ],
    "hint": {
      "en": "Longer than the most direct way; roundabout.",
      "ja": "最も直接的な方法よりも長いこと。回りくどいこと。"
    },
    "explanation": "【正解】circuitous\n\n【日本語解説】\n「circuitous」は「遠回りの、迂回した、回りくどい」という意味の形容詞です。道路のルートだけでなく、話し方や論理の展開が「回りくどい（circuitous logic）」ことに対しても使われます。\n\n【英語解説】\n'Circuitous' means roundabout or indirect, whether describing a physical path or a method of reasoning.",
    "advice": {
      "mika": {
        "en": "Hi! It sounds like 'circuit' (circle). So a 'circuitous' explanation is one that goes in circles instead of getting straight to the point!",
        "ja": "こんにちは！'circuit（輪・回路）' と響きが似ているわね。だから 'circuitous' な説明というのは、核心に入らずにぐるぐると回りくどい説明をする様子よ！"
      },
      "haruka": {
        "en": "Hello. In academic writing, a 'circuitous argument' is typically criticized for lacking focus. However, in narrative structures, circuitous journeys build character development.",
        "ja": "皆さんこんにちは。学術論文において、「回りくどい議論（circuitous argument）」は焦点が定まっていないとして批判されがちです。しかし物語の構造においては、遠回りの旅が人物の発達を促します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_coalesce_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "coalesce",
    "options": ["coalesce", "coda", "commensurate", "compendium"],
    "correct": "coalesce",
    "meaning": "合体する、連合する、癒合する",
    "sentences": [
      {
        "en": "The different opposition parties decided to coalesce into a single coalition to defeat the ruling party.",
        "ja": "さまざまな野党は、与党を破るために単一の連立政権（連合体）へと合体（連合）することを決定した。"
      }
    ],
    "hint": {
      "en": "Come together to form one mass or whole.",
      "ja": "集まって一つの集団や全体を形成すること。"
    },
    "explanation": "【正解】coalesce\n\n【日本語解説】\n「coalesce」は「合体する、連合する、一つに融合する」という意味の動詞です。別々だったアイデアや組織、あるいは物理的な滴などが集まって、より大きな一つのまとまりを形成する際に使われます。\n\n【英語解説】\n'Coalesce' means to blend, merge, or grow together into a single body or unified force.",
    "advice": {
      "mika": {
        "en": "Hi! Think of tiny raindrops on a window. When they slide down and touch, they coalesce into one big drop! That visual is perfect for this word!",
        "ja": "こんにちは！窓ガラスの小さな雨粒を想像してみて。滑り落ちて互いに触れ合うと、合体して大きな一滴になるわよね。あのビジュアルがこの単語にぴったり！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate finance and macroeconomics, the term is used when diverse market forces or startups coalesce to form major industrial clusters.",
        "ja": "皆さんこんにちは。コーポレートファイナンスやマクロ経済において、多様な市場勢力やスタートアップが合体して巨大な産業クラスターを形成する際によく使われる動詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_coda_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "coda",
    "options": ["coda", "commensurate", "compendium", "complaisant"],
    "correct": "coda",
    "meaning": "終結部、コーダ、最終章、結び",
    "sentences": [
      {
        "en": "The final chapter of the book serves as a poignant coda to the tragic love story.",
        "ja": "その本の最終章は、悲劇的な愛 of 物語に対する感動的な最終章（コーダ／結び）として機能している。"
      }
    ],
    "hint": {
      "en": "A concluding event, remark, or section, especially in music or literature.",
      "ja": "締めくくりの出来事、発言、またはセクション。特に音楽や文学において。"
    },
    "explanation": "【正解】coda\n\n【日本語解説】\n「coda」は元々音楽用語で「楽曲の終結部（コーダ）」を意味しますが、文学や一般的な歴史の文脈でも比喩的に「出来事の締めくくり、最終章、結び」という意味で使用されます。\n\n【英語解説】\n'Coda' is a passage that brings a piece of music or a narrative to a formal conclusion; a concluding chapter.",
    "advice": {
      "mika": {
        "en": "Hi! You might have seen the musical symbol 'Coda' in sheet music! Outside of music, it just means a beautiful, dramatic ending that wraps up a long story!",
        "ja": "こんにちは！楽譜で「Coda」のマークを見たことがある人もいるかも！音楽以外では、長い物語を美しくドラマチックに締めくくる「結び・最終章」を意味するのよ！"
      },
      "haruka": {
        "en": "Hello. In historical reviews, the post-war treaties are often described as a tragic coda to a decade of geopolitical instability. It is a highly literary noun.",
        "ja": "皆さんこんにちは。歴史の総括において、戦後条約は10年に及ぶ地政学的不安定期の「悲劇的な終結部（coda）」と評されることが多いです。非常に文学的な名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_commensurate_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "commensurate",
    "options": ["commensurate", "compendium", "complaisant", "condign"],
    "correct": "commensurate",
    "meaning": "（数量・程度が）釣り合った、相応する、同大の",
    "sentences": [
      {
        "en": "The company promised to offer a salary commensurate with the candidate's experience and qualifications.",
        "ja": "その会社は、候補者の経験や資格に釣り合った（相応する）給与を提示することを約束した。"
      }
    ],
    "hint": {
      "en": "Corresponding in size or degree; in proportion.",
      "ja": "サイズや程度が一致していること。比例していること。"
    },
    "explanation": "【正解】commensurate\n\n【日本語解説】\n「commensurate」は「（サイズ、期間、程度などが〜と）釣り合った、相応する、同等な」を意味する形容詞です。通常 `commensurate with` の形で、実力と待遇のバランスを論じるビジネスシーンなどで多用されます。\n\n【英語解説】\n'Commensurate' means corresponding in amount, magnitude, or degree; proportionate.",
    "advice": {
      "mika": {
        "en": "Hi! The structure 'commensurate with' is a absolute must-know! It means your reward is in perfect proportion to the effort you put in!",
        "ja": "こんにちは！「commensurate with（〜に相応する）」という表現は絶対覚えてね！努力した分だけ、完璧に比例した報酬が得られるという意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. In professional negotiations and job postings, 'salary commensurate with experience' is a standard formal phrase. It highlights meritocratic fairness.",
        "ja": "皆さんこんにちは。採用情報や業務交渉において、「経験に相応する給与（salary commensurate with experience）」は極めて一般的なフォーマル表現で、能力主義的な公平性を示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_compendium_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "compendium",
    "options": ["compendium", "complaisant", "condign", "contrite"],
    "correct": "compendium",
    "meaning": "概要、大要、一覧、まとめ",
    "sentences": [
      {
        "en": "The professor published a comprehensive compendium of classical Greek literature for university students.",
        "ja": "その教授は、大学生向けに古代ギリシャ文学の包括的な概要（大要／作品集）を出版した。"
      }
    ],
    "hint": {
      "en": "A collection of concise but detailed information about a particular subject.",
      "ja": "特定の主題に関する、簡潔ながら詳細な情報のコレクション。"
    },
    "explanation": "【正解】compendium\n\n【日本語解説】\n「compendium」は「（情報や知識の）概要、大要、一覧、解説書、作品集」を意味する名詞です。複雑な情報を体系的かつコンパクトにまとめた便利で専門的な一冊を指します。\n\n【英語解説】\n'Compendium' refers to a brief summary of a larger field of knowledge, or a collection of writings on a subject.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a 'compendium' as a super helpful, all-in-one guidebook! It condenses massive amounts of information into a single, structured volume!",
        "ja": "こんにちは！'compendium' は、すごく役に立つ「オールインワンの解説書」みたいなもの！膨大な情報をコンパクトに一冊にまとめたものよ！"
      },
      "haruka": {
        "en": "Hello. 'Compendium' is useful in academic writing when discussing reference works. An encyclopedia or database is essentially a compendium of human knowledge.",
        "ja": "皆さんこんにちは。'compendium' は学術的な参考図書を論じる際に便利な語です。百科事典やデータベースは、本質的に人類の知識の「大要（compendium）」と言えます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_complaisant_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "complaisant",
    "options": ["complaisant", "condign", "contrite", "credulous"],
    "correct": "complaisant",
    "meaning": "愛想の良い、恭順な、人の嫌がることをしない",
    "sentences": [
      {
        "en": "To maintain peace in the household, he adopted a complaisant attitude toward his demanding in-laws.",
        "ja": "家庭内の平和を維持するために、彼は注文の多い義理の両親に対して恭順な（従順で愛想の良い）態度をとった。"
      }
    ],
    "hint": {
      "en": "Willing to please others; obliging; agreeable.",
      "ja": "他人を喜ばせようと進んで行動すること。親切、または同調しやすいこと。"
    },
    "explanation": "【正解】complaisant\n\n【日本語解説】\n「complaisant」は「愛想の良い、人の嫌がることをしない、恭順な、従順な」という意味の形容詞です。他人に喜ばれようとして、相手の意のままに動きやすい人を形容します。※「complacent（自己満足の）」と混同しないよう注意が必要です。\n\n【英語解説】\n'Complaisant' describes a cooperative, agreeable temperament, eager to please others or comply with their wishes.",
    "advice": {
      "mika": {
        "en": "Hi! Don't mix up 'complaisant' with 'complacent'! Complaisant means 'very eager to please others and say yes', while complacent means 'too relaxed and self-satisfied'!",
        "ja": "こんにちは！'complaisant' と 'complacent（自己満足の）' を間違えないでね！前者は「人を喜ばせようとイエスと言いやすい」で、後者は「油断して自己満足している」という意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. In diplomatic history, a 'complaisant government' is often criticized for yielding too easily to foreign pressures without securing its own interests.",
        "ja": "皆さんこんにちは。外交史において、「恭順な政府（complaisant government）」は、自国の利益を確保せず外国の圧力に簡単に屈したとして批判されがちです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_condign_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "condign",
    "options": ["condign", "contrite", "credulous", "culpable"],
    "correct": "condign",
    "meaning": "（刑罰などが）妥当な、当然の、ふさわしい",
    "sentences": [
      {
        "en": "The judge declared that the corporate embezzler would receive condign punishment for betraying investors.",
        "ja": "判事は、企業の横領犯は投資家を裏切ったことに対する妥当な（当然受けるべき）処罰を受けることになるだろうと宣告した。"
      }
    ],
    "hint": {
      "en": "Appropriate or fitting, especially referring to a punishment.",
      "ja": "適切であること、またはふさわしいこと。特に刑罰について。"
    },
    "explanation": "【正解】condign\n\n【日本語解説】\n「condign」は「（主に刑罰・報いなどが）妥当な、当然の、応分の」という意味の極めて厳格な形容詞です。犯した罪の重さにぴったりと適合する処罰（condign punishment）を表す司法用語です。\n\n【英語解説】\n'Condign' is a formal adjective meaning appropriate and well-deserved, almost exclusively paired with the word 'punishment'.",
    "advice": {
      "mika": {
        "en": "Hi! You will basically only see this word in the collocation 'condign punishment'! It means the bad guy is getting exactly what he deserves under the law!",
        "ja": "こんにちは！この言葉はほぼ「condign punishment（妥当な処罰）」という組み合わせでしか見ないわ！悪者が法律の下でまさに受けるべき報いを受けることね！"
      },
      "haruka": {
        "en": "Hello. 'Condign' comes from Latin roots for 'worthy'. In essays analyzing criminal justice systems, condign punishment is discussed in contrast to excessive or inhumane sentences.",
        "ja": "皆さんこんにちは。'condign' はラテン語の「値する」に由来します。刑事司法制度を分析する論文では、行き過ぎた刑罰や非人道的な判決と対比して「妥当な処罰」が議論されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_contrite_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "contrite",
    "options": ["contrite", "credulous", "culpable", "decorous"],
    "correct": "contrite",
    "meaning": "深く悔いている、悔恨の、反省した",
    "sentences": [
      {
        "en": "The politician's contrite apology failed to convince the angry public that he was truly sorry.",
        "ja": "その政治家の深く悔いている（悔恨の）謝罪は、自分が本当に反省しているということを怒れる大衆に納得させるには至らなかった。"
      }
    ],
    "hint": {
      "en": "Feeling or expressing remorse or penitence; affected by guilt.",
      "ja": "悔恨や懺悔を感じている、または表現していること。罪悪感を感じていること。"
    },
    "explanation": "【正解】contrite\n\n【日本語解説】\n「contrite」は「深く悔いている、後悔している、悔恨の」という意味の形容詞です。自らの過ちや罪悪感を認め、心から申し訳なく思っている態度を形容します。\n\n【英語解説】\n'Contrite' describes a state of feeling sincere remorse or guilt for a wrongdoing, seeking forgiveness.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a puppy who got caught chewing a shoe and looks super sad and guilty. That regretful, sorry state of mind is 'contrite'!",
        "ja": "こんにちは！靴を噛んでいるところを見つかって、すごく悲しそうに反省している子犬を想像してみて。その申し訳なさそうな後悔の念が 'contrite' よ！"
      },
      "haruka": {
        "en": "Hello everyone. A 'contrite confession' or 'contrite statement' is often required in public relations crises to mitigate reputational damage. It highlights ethical vulnerability.",
        "ja": "皆さんこんにちは。企業の不祥事対応（PR危機）において、評判ダメージを軽減するために「悔恨の謝罪表明（contrite statement）」が求められます。倫理的な誠実さを示すためです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_credulous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "credulous",
    "options": ["credulous", "culpable", "decorous", "denigrate"],
    "correct": "credulous",
    "meaning": "信じやすい、騙されやすい、軽信的な",
    "sentences": [
      {
        "en": "The con artist targeted credulous seniors with fake investments that promised overnight riches.",
        "ja": "その詐欺師は、一夜にして金持ちになれると約束する偽の投資話で、信じやすい（騙されやすい）高齢者をターゲットにした。"
      }
    ],
    "hint": {
      "en": "Having or showing too great a readiness to believe things.",
      "ja": "物事をあまりにもすぐに信じてしまう傾向を持っている、または示していること。"
    },
    "explanation": "【正解】credulous\n\n【日本語解説】\n「credulous」は「信じやすい、騙されやすい、軽信的な」という意味の形容詞です。根拠の薄い情報や他人の話を疑わずに鵜呑みにしてしまう素直すぎる（脆弱な）性質を指します。\n\n【英語解説】\n'Credulous' describes a person who is too willing to believe something without sufficient evidence; gullible.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'credit' (to believe/trust). A 'credulous' person gives away credit/trust too easily, making them a perfect target for scammers!",
        "ja": "こんにちは！信じることを意味する 'credit' を連想してね。'credulous' な人は他人の言葉をすぐに信用しちゃうから、詐欺師の格好の標的になっちゃうの！"
      },
      "haruka": {
        "en": "Hello. 'Credulous' contrasts directly with 'skeptical'. In media literacy debates, educating the public to be less credulous about online rumors is a key priority.",
        "ja": "皆さんこんにちは。'credulous' は 'skeptical（懐疑的な）' と対比されます。メディアリテラシーの議論において、ネット上の噂を簡単に信じ込まないよう教育することは優先課題です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_culpable_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "culpable",
    "options": ["culpable", "decorous", "denigrate", "diffident"],
    "correct": "culpable",
    "meaning": "責められるべき、有罪の、非難に値する",
    "sentences": [
      {
        "en": "The investigation concluded that the building contractor was culpable for the fatal collapse.",
        "ja": "調査の結果、その建設請負業者は致命的な崩壊事故に対して責められるべき（責任がある）との結論が下された。"
      }
    ],
    "hint": {
      "en": "Deserving blame; guilty of a misconception or crime.",
      "ja": "非難に値すること。誤解や犯罪について有罪であること。"
    },
    "explanation": "【正解】culpable\n\n【日本語解説】\n「culpable」は「非難に値する、責められるべき、有罪の」という意味の形容詞です。何らかの過失や不作為によって事故や損害が発生した際、その人物に法的な「非がある」状態を指します。\n\n【英語解説】\n'Culpable' means deserving condemnation or blame, especially in a legal context regarding negligence.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'culprit' (criminal)! If you are 'culpable', you are the culprit who made the mistake and deserves to be blamed!",
        "ja": "こんにちは！「犯人・容疑者」を意味する 'culprit' を思い出して！もしあなたが 'culpable' なら、ミスを犯した「責められるべき張本人」ということよ！"
      },
      "haruka": {
        "en": "Hello everyone. The legal term 'culpable homicide' describes a killing that is blameworthy but falls short of murder, emphasizing the distinction of intent in court cases.",
        "ja": "皆さんこんにちは。法的用語の 'culpable homicide（過失致死罪）' は、非難されるべき殺人ではあるものの意図的な殺人とまでは言えない場合を指し、法廷での意図の区別を示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_decorous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "decorous",
    "options": ["decorous", "denigrate", "diffident", "discomfit"],
    "correct": "decorous",
    "meaning": "礼儀正しい、上品な、端正な",
    "sentences": [
      {
        "en": "The diplomat maintained a decorous silence throughout the heated press conference.",
        "ja": "その外交官は、白熱する記者会見の間中、礼儀正しい（上品な）沈黙を保ち続けた。"
      }
    ],
    "hint": {
      "en": "In keeping with good taste and propriety; polite and restrained.",
      "ja": "良い趣味や礼儀作法に適っていること。丁寧で抑制されていること。"
    },
    "explanation": "【正解】decorous\n\n【日本語解説】\n「decorous」は「礼儀正しい、上品な、端正な、社会的に適切な」という意味の形容詞です。TPO（時と場所）に応じた社会的・道徳的に非の打ち所がない振る舞いを形容します。\n\n【英語解説】\n'Decorous' describes behavior that is polite, proper, and consistent with social etiquette and good manners.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'decoration' (making things look nice). 'Decorous' behavior keeps social gatherings looking nice, polite, and proper!",
        "ja": "こんにちは！物事を綺麗に見せる 'decoration（装飾）' と同じ語源よ。'decorous' な行動は、社交の場を綺麗に、上品に保つのに不可欠なの！"
      },
      "haruka": {
        "en": "Hello. 'Decorous behavior' is highly tested in GRE reading passages, especially when analyzing Victorian social structures where outward propriety was heavily enforced.",
        "ja": "皆さんこんにちは。「礼儀正しい振る舞い（decorous behavior）」はGREの読解でよく出題されます。特に出面の上品さが強く求められたヴィクトリア朝の社会構造を分析する文脈に登場します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_denigrate_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "denigrate",
    "options": ["denigrate", "diffident", "discomfit", "discrepancy"],
    "correct": "denigrate",
    "meaning": "中傷する、見くびる、見下す、名誉を傷つける",
    "sentences": [
      {
        "en": "The competitive startup tried to denigrate its rival's new software program to steal market share.",
        "ja": "その競争心の強いスタートアップは、市場シェアを奪うためにライバルの新しいソフトウェアを中傷（見くびるような発言）しようとした。"
      }
    ],
    "hint": {
      "en": "Criticize unfairly; dismiss the significance of; disparage.",
      "ja": "不当に批判すること。その重要性を無視すること。見下すこと。"
    },
    "explanation": "【正解】denigrate\n\n【日本語解説】\n「denigrate」は「（人の評判や価値を）中傷する、見くびる、貶める」という意味の動詞です。他者の価値や功績を意図的に過小評価させようとする攻撃的な態度を指します。\n\n【英語解説】\n'Denigrate' means to unfairly attack the reputation or character of someone, or to treat their work as worthless.",
    "advice": {
      "mika": {
        "en": "Hi! 'Denigrate' is like trying to make someone look bad in public by criticizing their efforts! It's an underhanded way to pull a rival down!",
        "ja": "こんにちは！'denigrate' は他人の努力を批判して、公の場で悪く見せようとするようなもの！ライバルを引きずり下ろすための意地悪なやり方ね！"
      },
      "haruka": {
        "en": "Hello everyone. In professional ethics, to 'denigrate colleagues' is a violation of conduct. It targets character and accomplishments rather than offering objective feedback.",
        "ja": "皆さんこんにちは。専門的倫理において、「同僚を中傷すること（denigrate colleagues）」は行動基準違反です。客観的なフィードバックではなく、人格や実績を標的にするからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_diffident_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "diffident",
    "options": ["diffident", "discomfit", "discrepancy", "disingenuous"],
    "correct": "diffident",
    "meaning": "自信のない、内気な、控えめな",
    "sentences": [
      {
        "en": "Despite being an expert in her field, she was diffident about speaking in front of large audiences.",
        "ja": "その分野の専門家であるにもかかわらず、彼女は大人数の聴衆の前で話すことに対して自信がなかった（内気だった）。"
      }
    ],
    "hint": {
      "en": "Modest or shy because of a lack of self-confidence.",
      "ja": "自己信頼の欠如のせいで、謙虚または内気であること。"
    },
    "explanation": "【正解】diffident\n\n【日本語解説】\n「diffident」は「自分に自信がない、内気な、遠慮がちな、控えめな」という意味の形容詞です。自分の能力や価値を過小評価し、人前に出るのをためらう性質を形容します。\n\n【英語解説】\n'Diffident' describes a person who is shy, hesitant, and lacks self-confidence to assert themselves in public.",
    "advice": {
      "mika": {
        "en": "Hi! 'Diffident' is the opposite of 'confident'! A diffident person stands in the corner at a party, too shy to start a conversation!",
        "ja": "こんにちは！'diffident' は 'confident（自信に満ちた）' の対義語よ！パーティーの隅っこに立って、シャイすぎて会話を始められないような人を指すの！"
      },
      "haruka": {
        "en": "Hello. 'Diffident behavior' should not be confused with incompetence. Many brilliant academics are diffident, requiring structured opportunities to share their valuable insights.",
        "ja": "皆さんこんにちは。「内気な態度（diffident behavior）」を無能さと混同してはいけません。多くの優秀な学者が控えめであり、その貴重な知見を共有するためには体系的な機会が必要とされます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_discomfit_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "discomfit",
    "options": ["discomfit", "discrepancy", "disingenuous", "disinterested"],
    "correct": "discomfit",
    "meaning": "当惑させる、うろたえさせる、挫折させる",
    "sentences": [
      {
        "en": "The reporter's unexpected question about the secret database managed to discomfit the press secretary.",
        "ja": "秘密のデータベースに関する記者の予期せぬ質問は、報道官を当惑させる（うろたえさせる）ことに成功した。"
      }
    ],
    "hint": {
      "en": "Make someone feel uneasy or embarrassed.",
      "ja": "誰かを不安にさせたり、恥ずかしがらせたりすること。"
    },
    "explanation": "【正解】discomfit\n\n【日本語解説】\n「discomfit」は「当惑させる、うろたえさせる、計画を挫折させる」という意味の動詞です。相手の心理的な動揺を引き起こし、自信を失わせる状態を表します。\n\n【英語解説】\n'Discomfit' means to humiliate, embarrass, or disconcert someone, disrupting their composure.",
    "advice": {
      "mika": {
        "en": "Hi! It sounds a bit like 'discomfort'! And that's exactly what it does—it makes someone feel socially uncomfortable and embarrassed!",
        "ja": "こんにちは！響きが 'discomfort（不快）' に少し似ているわね！まさにその通り、相手を社会的に当惑させて居心地悪くさせることよ！"
      },
      "haruka": {
        "en": "Hello everyone. 'Discomfit' is a sophisticated synonym for 'embarrass' or 'fluster'. It is used in analytical narratives to depict how unexpected evidence breaks a legal defense.",
        "ja": "皆さんこんにちは。'discomfit' は 'embarrass' や 'fluster（うろたえさせる）' の高度な類義語です。予期せぬ証拠が法的な自己防衛を打ち砕く様子を描写する際などに使用されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_discrepancy_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "discrepancy",
    "options": ["discrepancy", "disingenuous", "disinterested", "divest"],
    "correct": "discrepancy",
    "meaning": "（計算や主張の）矛盾、不一致、食い違い",
    "sentences": [
      {
        "en": "The auditors discovered a major discrepancy between the company's ledger and its bank statements.",
        "ja": "監査人たちは、会社の元帳と銀行の取引明細書の間に重大な不一致（食い違い）を発見した。"
      }
    ],
    "hint": {
      "en": "An illogical lack of compatibility or similarity between two or more facts.",
      "ja": "2つ以上の事実の間に、論理的な互換性や類似性がないこと。"
    },
    "explanation": "【正解】discrepancy\n\n【日本語解説】\n「discrepancy」は「不一致、食い違い、矛盾」を意味する名詞です。本来は一致しているはずの2つのデータ、金額、証言などの間に論理的な整合性がない状態を指します。\n\n【英語解説】\n'Discrepancy' refers to a difference or inconsistency between two things that should ideally be identical.",
    "advice": {
      "mika": {
        "en": "Hi! If your wallet says you have $10, but your banking app says you have $1,000, that massive difference is a 'discrepancy'! Better check it out!",
        "ja": "こんにちは！財布の中に10ドルしかないのに、銀行アプリに1,000ドルと表示されていたら、その大きな食い違いが 'discrepancy' よ！確認した方がいいわね！"
      },
      "haruka": {
        "en": "Hello. In accounting and auditing, identifying discrepancies is the primary method to prevent corporate fraud. It serves as a red flag for deeper investigations.",
        "ja": "皆さんこんにちは。会計や監査において、不一致（discrepancy）を特定することは企業不正を防ぐ主要な手段です。詳細な調査を行うための警告サインとなります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_disingenuous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "disingenuous",
    "options": ["disingenuous", "disinterested", "divest", "effusive"],
    "correct": "disingenuous",
    "meaning": "不誠実な、陰険な、本音を隠した",
    "sentences": [
      {
        "en": "It was disingenuous of the executive to claim he knew nothing about the safety hazards when he had signed the inspection reports.",
        "ja": "その役員が自ら検査報告書に署名していたにもかかわらず、安全上の危険について何も知らなかったと主張したのは不誠実であった。"
      }
    ],
    "hint": {
      "en": "Not candid or sincere, typically by pretending that one knows less about something than one really does.",
      "ja": "率率でも誠実でもないこと。通常、自分が実際よりも何かを知らないかのように装うこと。"
    },
    "explanation": "【正解】disingenuous\n\n【日本語解説】\n「disingenuous」は「不誠実な、陰険な、見えすいた嘘をつく、本音を隠した」という意味の形容詞です。本当は知っている、または別の意図があるのに、「何も知らない善人」を装うような狡猾な不誠実さを批判する際に使われます。\n\n【英語解説】\n'Disingenuous' describes a deceptive, insincere behavior where someone pretends to be naive or ignorant about an issue they fully understand.",
    "advice": {
      "mika": {
        "en": "Hi! This is like playing dumb! Pretending you don't know who ate the last cookie when your mouth is covered in crumbs—that is super disingenuous!",
        "ja": "こんにちは！これは「トボける」こと！口の周りにクズがついているのに「誰が最後のクッキーを食べたか知らない」と装うのは、超不誠実（disingenuous）よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate ethics analysis, disingenuous statements from executives under investigation severely damage brand equity because the public detects the lack of candor.",
        "ja": "皆さんこんにちは。企業倫理の分析において、調査中の経営陣による不誠実な声明（disingenuous statements）はブランド価値を厳しく損ないます。大衆は率直さの欠如を見抜くからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_disinterested_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "disinterested",
    "options": ["disinterested", "divest", "effusive", "emollient"],
    "correct": "disinterested",
    "meaning": "客観的な、公平な、私欲のない",
    "sentences": [
      {
        "en": "We need a disinterested third party to resolve the contract dispute fairly.",
        "ja": "契約紛争を公平に解決するために、我々は客観的な（私欲のない／利害関係のない）第三者を必要としている。"
      }
    ],
    "hint": {
      "en": "Not influenced by considerations of personal advantage; unbiased.",
      "ja": "個人的な利益の考慮に影響されないこと。偏見がないこと。"
    },
    "explanation": "【正解】disinterested\n\n【日本語解説】\n「disinterested」は「客観的な、公平な、利害関係のない」という意味の形容詞です。※「uninterested（無関心な）」と非常に混同されやすいですが、アカデミック英語において「利害関係がなく、どちらにも偏らない公平な」立場を表現する極めて重要な語です。\n\n【英語解説】\n'Disinterested' means free from self-interest, unbiased, and objective. It is highly distinct from 'uninterested', which means bored.",
    "advice": {
      "mika": {
        "en": "Hi! Don't get confused! 'Uninterested' means bored, but 'disinterested' means you have no personal profit or stakes in the matter, so you can judge it completely fairly!",
        "ja": "こんにちは！混乱しないでね！'uninterested' は「退屈している」だけど、'disinterested' は「利害関係がない」こと！だから完全に公平な判断ができる立場を意味するのよ！"
      },
      "haruka": {
        "en": "Hello. A 'disinterested judge' or 'disinterested advice' is the gold standard in arbitration. It signifies the absolute separation of duty from personal gain, which is vital for law passages.",
        "ja": "皆さんこんにちは。仲裁における「公平な裁判官（disinterested judge）」は不可欠な概念です。義務と個人利益を完全に分離していることを意味し、法的な文章で最重要の単語です。"
      }
    }
  }
];

const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_adulation_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The newly elected mayor, despite his achievements, grew uncomfortable with the constant _______ of his supporters.",
    "options": ["adulation", "aggrandize", "astringent", "avuncular"],
    "correct": "adulation",
    "meaning": "へつらい、盲従",
    "sentences": [
      {
        "en": "The newly elected mayor, despite his achievements, grew uncomfortable with the constant adulation of his supporters.",
        "ja": "新しく選出された市長は、その実績にもかかわらず、支持者たちの絶え間ないへつらい（極端な称賛）に対して不快感を抱くようになった。"
      }
    ],
    "hint": {
      "en": "The mayor is receiving 'too much praise or worship' from his enthusiastic fans.",
      "ja": "市長が、熱狂的なファンたちから「度を越した称賛やお世辞」を浴びている状態を意味します。"
    },
    "explanation": "【正解】adulation\n\n【日本語解説】\n「市長が支持者からの絶え間ない『極端な称賛・へつらい（adulation）』に戸惑いを覚えた」という、政治心理学およびヒューマンドラマにおける完璧な文脈です。\n\n【英語解説】\n'Adulation' fits the blank as a noun describing excessive flattery or adoration from supporters.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'constant... of his supporters'. When people praise a politician like a superstar, that extreme worship is called 'adulation'!",
        "ja": "こんにちは！ここでの手がかりは「支持者たちの絶え間ない〜（constant... of his supporters）」よ。スターのように政治家を持ち上げる極端な称賛を 'adulation' と呼ぶの！"
      },
      "haruka": {
        "en": "Hello. In high-level reading, 'adulation' is discussed as an obstacle to critical self-reflection for leaders. Recognizing this word assists in dissecting character dynamics.",
        "ja": "皆さんこんにちは。高度な読解文において、'adulation' は指導者の自己省察を妨げる障害として議論されます。この語を理解することは人物心理の解読に貢献します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_aggrandize_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The CEO engaged in aggressive acquisitions mainly to _______ his own prestige and influence in the industry.",
    "options": ["aggrandize", "astringent", "avuncular", "badinage"],
    "correct": "aggrandize",
    "meaning": "拡大する、高める",
    "sentences": [
      {
        "en": "The CEO engaged in aggressive acquisitions mainly to aggrandize his own prestige and influence in the industry.",
        "ja": "CEOは、主に業界内における自身の名声と影響力を拡大する（高める）ために、積極的な買収に従事した。"
      }
    ],
    "hint": {
      "en": "The CEO is aiming to 'inflate or increase the power and status' of his personal reputation.",
      "ja": "CEOが自らの評判や名声の「パワーや地位を不当に拡大する（誇張する）」ことを目指している状況を示します。"
    },
    "explanation": "【正解】aggrandize\n\n【日本語解説】\n「企業買収を繰り返すことで、CEOが自身の業界内での名声と影響力を『拡大する・高める（aggrandize）』」という、コーポレートガバナンスにおける極めて自然な文脈です。\n\n【英語解説】\n'Aggrandize' is the correct infinitive verb meaning to increase the power, status, or wealth of a person.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the verb structure 'mainly to [verb] his own prestige'. 'Aggrandize' fits perfectly, meaning to make his status look massive and grand!",
        "ja": "こんにちは！「mainly to [動詞] his own prestige（名声を高めるために）」という動詞の形に注目！名声をさらに『グランド（巨大）』に見せるという意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'aggrandize' depicts self-serving ambition in corporate case studies, where personal hubris overrides actual shareholder interest. It is a critical GRE verb.",
        "ja": "皆さんこんにちは。動詞 'aggrandize' は企業分析において、個人的な傲慢さが株主利益を凌駕してしまう「自己肥大」の野心を描写する、GRE最頻出語です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_astringent_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Her _______ remarks on the candidate's policy flaws cut straight through the campaign's defensive spin.",
    "options": ["astringent", "avuncular", "badinage", "bedizen"],
    "correct": "astringent",
    "meaning": "辛辣な、容赦のない",
    "sentences": [
      {
        "en": "Her astringent remarks on the candidate's policy flaws cut straight through the campaign's defensive spin.",
        "ja": "候補者の政策的欠陥に対する彼女の辛辣な（容赦のない）発言は、選挙陣営の自己防衛的なスピン報道（情報操作）を真っ向から切り裂いた。"
      }
    ],
    "hint": {
      "en": "Her remarks were 'sharp, biting, and severe', showing no mercy to the candidate's defense.",
      "ja": "彼女の発言が「極めて鋭く、痛烈で、容赦のない」ものであり、選挙陣営の弁明を切り刻んだことを意味します。"
    },
    "explanation": "【正解】astringent\n\n【日本語解説】\n「選挙陣営のごまかし（spin）を切り裂くほど、候補者の政策の欠陥を突いた彼女の発言が『辛辣な・容赦のない（astringent）』ものであった」という、メディア批評における完璧な文脈です。\n\n【英語解説】\n'Astringent' is the most suitable adjective to describe sharp, biting, and intellectually severe commentary.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the effect of the remarks: they 'cut straight through the campaign's defense'. Only extremely sharp and 'astringent' words can do that!",
        "ja": "こんにちは！発言の効果に注目。「陣営の自己防衛を真っ向から切り裂いた（cut straight through）」のだから、極めて鋭く「辛辣（astringent）」な言葉に違いないわ！"
      },
      "haruka": {
        "en": "Hello. 'Astringent' denotes an analytical rigor that strips away deception. In debate evaluations, astringent cross-examinations expose the structural weaknesses of an opponent's argument.",
        "ja": "皆さんこんにちは。'astringent' は欺瞞をはぎ取る分析的厳格さを意味します。ディベートにおいて、辛辣な反論尋問は相手の論理構造の弱点を瞬時に暴きます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_avuncular_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The older mentor provided _______ guidance to the young entrepreneur, offering advice without demanding authority.",
    "options": ["avuncular", "badinage", "bedizen", "bombast"],
    "correct": "avuncular",
    "meaning": "伯父のような、親切な",
    "sentences": [
      {
        "en": "The older mentor provided avuncular guidance to the young entrepreneur, offering advice without demanding authority.",
        "ja": "その年長のメンターは、若い起業家に対して伯父（叔父）のような親切な指導を行い、権威を要求することなくアドバイスを提供した。"
      }
    ],
    "hint": {
      "en": "The mentor is providing guidance that is 'friendly, warm, and supportive like a kind uncle'.",
      "ja": "メンターが、権威を振りかざすことなく「優しく、親身になって、まるでおじさんのように温かく」見守り指導している状態を指します。"
    },
    "explanation": "【正解】avuncular\n\n【日本語解説】\n「メンターが若い起業家に対して、権威的にならずに『伯父（叔父）のように温厚で親切な（avuncular）』指導を施した」という、ビジネス育成・メンターシップにおける完璧に整合する文脈です。\n\n【英語解説】\n'Avuncular' is the correct adjective to describe supportive, non-threatening, and kindly guidance from an older male figure.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'offering advice without demanding authority'. A mentor who behaves like a sweet, non-scary uncle is giving 'avuncular' guidance!",
        "ja": "こんにちは！手がかりは「権威を要求せずにアドバイスをくれる（without demanding authority）」こと。まるで優しいおじさんのような指導を 'avuncular' と言うのよ！"
      },
      "haruka": {
        "en": "Hello everyone. The adjective 'avuncular' is commonly tested in character-driven narratives to contrast with despotic or overbearing leaders, emphasizing a paternal yet gentle style of management.",
        "ja": "皆さんこんにちは。形容詞 'avuncular' は小説の読解などでよく登場し、支配的で高圧的な指導者と対比され、父親的でありながら穏やかな管理スタイルを強調します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_badinage_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "What began as lighthearted _______ between the colleagues quickly turned serious when personal boundaries were crossed.",
    "options": ["badinage", "bedizen", "bombast", "carping"],
    "correct": "badinage",
    "meaning": "軽口、からかい",
    "sentences": [
      {
        "en": "What began as lighthearted badinage between the colleagues quickly turned serious when personal boundaries were crossed.",
        "ja": "同僚間の気軽な軽口（冗談の言い合い）として始まったものは、個人のプライバシーの境界線が越えられたときに、急速に深刻な状態へと変わった。"
      }
    ],
    "hint": {
      "en": "The conversation started as 'playful banter or joking', but unfortunately became a conflict.",
      "ja": "同僚たちの会話が、最初は「悪意のない軽口やからかい合い」として始まったものの、境界線を超えてトラブルになってしまったことを示します。"
    },
    "explanation": "【正解】badinage\n\n【日本語解説】\n「同僚同士の『気さくなからかい・軽口（badinage）』として始まったものが、一線を越えて深刻な対立に発展してしまった」という、職場コミュニケーションにおける完璧な文脈です。\n\n【英語解説】\n'Badinage' is the correct noun describing lighthearted, playful banter or joking between associates.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'lighthearted _______'. This indicates a noun for playful joking. 'Badinage' fits perfectly, capturing the essence of friendly, workplace banter!",
        "ja": "こんにちは！手がかりは「気軽な〜（lighthearted...）」という形容詞の後ろに名詞が入る構造ね。友好的なからかい合いを意味する 'badinage' が完璧にはまるわ！"
      },
      "haruka": {
        "en": "Hello. While 'badinage' is usually positive, when personal limits are ignored, it can lead to workplace friction. Recognizing this noun is useful for understanding behavioral passages.",
        "ja": "皆さんこんにちは。'badinage' は通常ポジティブな文脈で使われますが、一線を越えると摩擦を生みます。この名詞のニュアンスは行動科学的な文章の理解に有効です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bedizen_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "It is common for tourist shops to _______ their windows with cheap, glittering souvenirs to attract impulsive buyers.",
    "options": ["bedizen", "bombast", "carping", "circuitous"],
    "correct": "bedizen",
    "meaning": "安っぽく派手に飾る",
    "sentences": [
      {
        "en": "It is common for tourist shops to bedizen their windows with cheap, glittering souvenirs to attract impulsive buyers.",
        "ja": "衝動買いをする客を引きつけるために、土産物店が安っぽく派手な（キラキラした）記念品でショーウィンドウを飾り立てることはよくある。"
      }
    ],
    "hint": {
      "en": "The shops are 'decorating showily and tastelessly' with glittering but cheap items.",
      "ja": "土産物店が、衝動客を引くために、キラキラした安物でショーウィンドウを「悪趣味に飾り立てている」状態を表現します。"
    },
    "explanation": "【正解】bedizen\n\n【日本語解説】\n「土産物店が、衝動客を引きつけるためにショーウィンドウを安っぽくキラキラしたもので『飾り立てる（bedizen）』」という、観光地ビジネス・消費者心理に関する完璧な文脈です。\n\n【英語解説】\n'Bedizen' is the correct infinitive verb to describe decorating or dressing in a gaudy, showy, and tasteless manner.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the clues: 'cheap, glittering souvenirs' and 'attract impulsive buyers'. That showy, gaudy decoration is the exact definition of 'bedizen'!",
        "ja": "こんにちは！手がかりは「安価でキラキラした土産物（cheap, glittering souvenirs）」。けばけばしく飾り立てることを意味する動詞 'bedizen' が超ぴったりよ！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'bedizen' carries a derogatory connotation regarding aesthetics. In marketing analysis, using gaudy displays is often criticized as low-tier branding.",
        "ja": "皆さんこんにちは。動詞 'bedizen' は美学において否定的なニュアンスを含みます。マーケティングにおいて、安っぽい派手な装飾は低水準なブランディングと批判されがちです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bombast_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The analyst saw through the executive's elaborate presentation, noting it was mostly empty _______ designed to mask falling profits.",
    "options": ["bombast", "carping", "circuitous", "coalesce"],
    "correct": "bombast",
    "meaning": "大言壮語",
    "sentences": [
      {
        "en": "The analyst saw through the executive's elaborate presentation, noting it was mostly empty bombast designed to mask falling profits.",
        "ja": "アナリストは役員の精巧なプレゼンテーションを見抜き、それが主に利益の下落を覆い隠すためにデザインされた中身のない大言壮語（誇大表現）であると指摘した。"
      }
    ],
    "hint": {
      "en": "The presentation is 'full of grand, big words but contains no actual substance' to hide bad performance.",
      "ja": "決算の下落を隠すために、経営幹部の説明が「言葉は立派だが中身が全くない空虚な大言壮語」になっていることをアナリストが見破った状況です。"
    },
    "explanation": "【正解】bombast\n\n【日本語解説】\n「減益（falling profits）をごまかすための、経営幹部のプレゼンにおける中身のない『大言壮語・誇大表現（empty bombast）』をアナリストが見破った（saw through）」という、財務分析・投資IRにおける完璧な文脈です。\n\n【英語解説】\n'Bombast' is the precise noun meaning inflated language with little meaning, perfectly paired with the adjective 'empty'.",
    "advice": {
      "mika": {
        "en": "Hi! The collocation 'empty bombast' is extremely common! It describes big, impressive business words used to cover up a failure. Pure hot air!",
        "ja": "こんにちは！「中身のない大言壮語（empty bombast）」は定番の組み合わせ！失敗を覆い隠すための、大げさなビジネス用語の羅列を批判する言葉よ！"
      },
      "haruka": {
        "en": "Hello. In corporate governance literature, a reliance on bombast during earnings calls is considered a major governance risk, signaling a lack of transparency and operational integrity.",
        "ja": "皆さんこんにちは。コーポレートガバナンスにおいて、決算説明会で大言壮語（bombast）に依存することは、透明性と誠実性の欠如を示す重大なガバナンスリスクとみなされます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_carping_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The project was delayed not by major technical challenges, but by constant _______ over minor budget allocations.",
    "options": ["carping", "circuitous", "coalesce", "coda"],
    "correct": "carping",
    "meaning": "あら探し、つまらない不満",
    "sentences": [
      {
        "en": "The project was delayed not by major technical challenges, but by constant carping over minor budget allocations.",
        "ja": "プロジェクトが遅れたのは、重大な技術的課題のせいではなく、些細な予算配分に対する絶え間ないあら探し（つまらない不満の言い合い）のせいだった。"
      }
    ],
    "hint": {
      "en": "The delay was caused by 'persistent, petty complaining about tiny details' rather than big issues.",
      "ja": "プロジェクトの進行が、本質的でない小さな予算配分のディテールに対する「しつこいあら探しや不満」によって妨げられた状態を指します。"
    },
    "explanation": "【正解】carping\n\n【日本語解説】\n「重大な技術的課題ではなく、些細な予算分配に対する絶え間ない『あら探し・つまらない不満（carping）』によってプロジェクトが遅延した」という、PM（プロジェクトマネジメント）や組織行動における完璧な文脈です。\n\n【英語解説】\n'Carping' serves as a noun (gerund) in this context, meaning unreasonable and persistent fault-finding over petty details.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'over minor budget allocations'. Complaining persistently about tiny details instead of focusing on the big picture is 'carping'!",
        "ja": "こんにちは！手がかりは「些細な予算配分について（over minor budget allocations）」。大局を見ずに小さなことばかりに不満を言うのが 'carping' よ！"
      },
      "haruka": {
        "en": "Hello everyone. In professional collaboration passages, 'carping' indicates a dysfunction in team dynamics. It reflects a loss of trust where members focus on micro-level faults rather than macro-level success.",
        "ja": "皆さんこんにちは。共同開発などの論説文において、'carping（あら探し）' はチーム崩壊の予兆です。マクロ的な成功よりも、マイクロ的な欠陥ばかりに目が向く信頼欠如を反映します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_circuitous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The negotiations reached an agreement only after a _______ process of draft revisions and side discussions.",
    "options": ["circuitous", "coalesce", "coda", "commensurate"],
    "correct": "circuitous",
    "meaning": "遠回りの、回りくどい",
    "sentences": [
      {
        "en": "The negotiations reached an agreement only after a circuitous process of draft revisions and side discussions.",
        "ja": "草案の改定や個別協議（サイドディスカッション）という回りくどい（遠回りの）プロセスを経た後に初めて、交渉は合意に達した。"
      }
    ],
    "hint": {
      "en": "The path to the agreement was 'not direct or straightforward', but involved many detours.",
      "ja": "合意に達するまでの道のりがストレートではなく、多くの修正や個別交渉などによる「多くの遠回り」を含んでいたことを示します。"
    },
    "explanation": "【正解】circuitous\n\n【日本語解説】\n「草案の書き直しや水面下のやり取りを繰り返す、非常に『遠回りで回りくどい（circuitous）』プロセスを経てついに交渉が妥結した」という、国際外交やビジネス契約交渉における完璧な文脈です。\n\n【英語解説】\n'Circuitous' is the ideal adjective to describe a lengthy, indirect, and roundabout process of negotiations.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'after a _______ process... and side discussions'. Since it wasn't a straight path to agreement, 'circuitous' (roundabout) is the perfect descriptor!",
        "ja": "こんにちは！手がかりは「個別協議などを含めた〜プロセス（_______ process of... and side discussions）」。真っ直ぐな道ではなかったのだから、「遠回りの（circuitous）」がベストよ！"
      },
      "haruka": {
        "en": "Hello. In diplomatic histories, achieving peace treaties is almost always a circuitous journey. Recognizing this adjective helps you conceptualize complex structural timelines in history texts.",
        "ja": "皆さんこんにちは。外交の歴史において、平和条約の締結はほぼ例外なく遠回り（circuitous）な道のりです。この形容詞を理解することは、歴史長文のタイムライン理解に不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_coalesce_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Over millions of years, tiny space debris particles began to _______ to form the early planetary cores.",
    "options": ["coalesce", "coda", "commensurate", "compendium"],
    "correct": "coalesce",
    "meaning": "合体する、一つに融合する",
    "sentences": [
      {
        "en": "Over millions of years, tiny space debris particles began to coalesce to form the early planetary cores.",
        "ja": "数百万年にわたって、宇宙の小さな塵の粒子が合体して（一つに融合して）、初期の惑星コアを形成し始めた。"
      }
    ],
    "hint": {
      "en": "The particles are 'merging or coming together' to create a single, massive planet core.",
      "ja": "宇宙空間の細かな粒子が集まり、互いに重力で引き合って「合体して一つの大きな物体を作る」宇宙物理学的なプロセスを説明しています。"
    },
    "explanation": "【正解】coalesce\n\n【日本語解説】\n「宇宙の微粒子（debris particles）が重力によって徐々に『合体・融合して（coalesce）』惑星の核（planetary cores）を作った」という、宇宙科学・地球物理学における完璧な文脈です。\n\n【英語解説】\n'Coalesce' is the correct infinitive verb describing separate particles merging together to form a larger, single body.",
    "advice": {
      "mika": {
        "en": "Hi! This is a classic scientific description! When dust and gas in space gather up and merge to build a giant planet, they 'coalesce'! Very grand visualization!",
        "ja": "こんにちは！これは王道の科学系トピックね！宇宙のチリやガスが集まって結合し、巨大な惑星を形成するプロセスを 'coalesce' で表現するの！"
      },
      "haruka": {
        "en": "Hello everyone. While used in physical sciences to describe planet formation or liquid droplets merging, 'coalesce' is equally common in sociological contexts to describe social movements gathering momentum.",
        "ja": "皆さんこんにちは。物理科学で惑星形成や液滴の合体を説明するだけでなく、社会学において小さな運動が結集して大きな潮流となるのを描写するのにも多用されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_coda_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The silent collapse of the once-mighty empire served as a grim _______ to centuries of cultural dominance.",
    "options": ["coda", "commensurate", "compendium", "complaisant"],
    "correct": "coda",
    "meaning": "終結部、最終章",
    "sentences": [
      {
        "en": "The silent collapse of the once-mighty empire served as a grim coda to centuries of cultural dominance.",
        "ja": "かつて強大だった帝国の静かな崩壊は、何世紀にもわたる文化的支配に対する冷酷な最終章（コーダ／終結部）として機能した。"
      }
    ],
    "hint": {
      "en": "The collapse served as the 'formal concluding chapter or ending section' of the empire's long history.",
      "ja": "帝国の長い歴史や文化的栄華を締めくくる、暗く冷酷な「終結部・最終エピソード」として崩壊劇が機能したことを表します。"
    },
    "explanation": "【正解】coda\n\n【日本語解説】\n「かつての栄華を誇った帝国の静かな崩壊が、何世紀もの文化的支配を締めくくる暗い『最終章・終結部（grim coda）』となった」という、歴史叙述・地政学史における完璧に自然な文脈です。\n\n【英語解説】\n'Coda' serves as a literary noun here, describing a concluding event that wraps up a long period of history.",
    "advice": {
      "mika": {
        "en": "Hi! The key clue is the adjective 'grim' before the blank. A 'grim coda' is a classic literary collocation describing an unhappy, dark ending to a glorious era!",
        "ja": "こんにちは！空所の前にある形容詞 'grim（冷酷な、暗い）' が手がかりね。「暗い最終章（grim coda）」は栄華の終わりを告げる定番の文学的表現よ！"
      },
      "haruka": {
        "en": "Hello. 'Coda' signifies the final phase of a cycle. In historical texts, the sudden decline of empires or dynasties is often portrayed as an organic coda rather than an abrupt accident.",
        "ja": "皆さんこんにちは。'coda' は循環の最終段階を示します。歴史書において、帝国や王朝の衰退は、突然の事故というより有機的な「結末（coda）」として描かれます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_commensurate_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The board assured employees that layoffs would be avoided if they delivered output _______ with the new targets.",
    "options": ["commensurate", "compendium", "complaisant", "condign"],
    "correct": "commensurate",
    "meaning": "釣り合った、相応する",
    "sentences": [
      {
        "en": "The board assured employees that layoffs would be avoided if they delivered output commensurate with the new targets.",
        "ja": "取締役会は、従業員に対し、新しい目標に釣り合った（相応する）成果を上げれば、一時解雇（レイオフ）は回避されると確約した。"
      }
    ],
    "hint": {
      "en": "The work output must be 'in proportion to or matching' the scale of the new targets.",
      "ja": "提供する成果が、新しい目標のレベルや規模に「相応する」「見合った」ものである必要があることを意味します。"
    },
    "explanation": "【正解】commensurate\n\n【日本語解説】\n「新規目標に『見合った・相応する（commensurate with）』成果を上げれば、レイオフは免れると経営陣（board）が約束した」という、労働経済・企業再建における完璧な文脈です。\n\n【英語解説】\n'Commensurate' is the correct adjective, almost always followed by 'with', meaning proportionate or corresponding in degree.",
    "advice": {
      "mika": {
        "en": "Hi! The blank is followed by 'with the new targets'. The phrase 'commensurate with' is a massive grammar clue you must memorize! It means matching the scale perfectly!",
        "ja": "こんにちは！空所の直後にある 'with' が最大のヒント！「〜に相応する（commensurate with）」というイディオムは英検1級の文法でも超重要よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate productivity discourse, 'compensation commensurate with performance' or 'output commensurate with investment' are fundamental principles of modern labor contracts.",
        "ja": "皆さんこんにちは。企業の生産性の議論において、「成果に相応する報酬」や「投資に相応する成果（output commensurate with investment）」は、現代の労働契約の基本原則です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_compendium_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The university library acquired a rare _______ of historical legal documents from the 17th century.",
    "options": ["compendium", "complaisant", "condign", "contrite"],
    "correct": "compendium",
    "meaning": "概要、作品集",
    "sentences": [
      {
        "en": "The university library acquired a rare compendium of historical legal documents from the 17th century.",
        "ja": "大学図書館は、17世紀の歴史的な法律文書の稀少な概要（作品集／一覧）を収集した。"
      }
    ],
    "hint": {
      "en": "The library bought a 'concise collection or summary book' of massive 17th-century legal works.",
      "ja": "図書館が、17世紀の膨大な法律文献をコンパクトにまとめた「作品集・解説書」を手に入れたことを示します。"
    },
    "explanation": "【正解】compendium\n\n【日本語解説】\n「大学図書館が17世紀の稀少な法制度の『大要・作品集（compendium）』を所蔵した」という、人文学研究・図書館史における完璧な文脈です。\n\n【英語解説】\n'Compendium' is the correct noun indicating a collection or systematic summary of extensive writings on a subject.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'of historical legal documents'. A book that gathers many separate documents into one collection is a 'compendium'!",
        "ja": "こんにちは！ヒントは「歴史的な法律文書の〜（of historical legal documents）」。バラバラの古文書を一冊に集約したコレクションを 'compendium' と呼ぶの！"
      },
      "haruka": {
        "en": "Hello. 'Compendium' is a highly scholarly term. In research-oriented reading, a compendium serves as a foundational reference point for subsequent academic inquiry.",
        "ja": "皆さんこんにちは。'compendium' は高度に学術的な名詞です。研究論文において、この「大要・作品集」は後続の研究活動の基礎的な土台として位置づけられます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_complaisant_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The monarch expected a _______ court that would register no objections to his absolute decrees.",
    "options": ["complaisant", "condign", "contrite", "credulous"],
    "correct": "complaisant",
    "meaning": "恭順な、従順な",
    "sentences": [
      {
        "en": "The monarch expected a complaisant court that would register no objections to his absolute decrees.",
        "ja": "君主は、自分の絶対的な法令に対して一切の反対を表明しない、恭順な（従順な）朝廷（廷臣たち）を期待していた。"
      }
    ],
    "hint": {
      "en": "The king wanted advisers who are 'always willing to say yes and please him' without arguing.",
      "ja": "絶対的な権力者である王が、自分の命令に文句を言わず「常にイエスと答えて媚びへつらう」朝廷を望んでいた状況を描写しています。"
    },
    "explanation": "【正解】complaisant\n\n【日本語解説】\n「独裁的な君主（monarch）が、自分の命令に反対を唱えない『恭順で従順な（complaisant）』臣下を求めた」という、専制政治史や歴史論文における完璧な文脈です。\n\n【英語解説】\n'Complaisant' is the perfect adjective describing a court or crowd eager to comply and please an authority figure.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'would register no objections'. A crowd that never objections and always pleases the boss is a 'complaisant' group!",
        "ja": "こんにちは！ヒントは「一切反対をしない（would register no objections）」。上司に反対せずイエスとばかり答える「恭順な」状態を 'complaisant' と言うのよ！"
      },
      "haruka": {
        "en": "Hello everyone. Do not confuse 'complaisant' with 'compliant'. While similar, complaisant explicitly denotes the behavioral motivation of wishing to please or appease an authority.",
        "ja": "皆さんこんにちは。'complaisant（恭順な）' を単なる 'compliant（追従的な）' と混同しないように。'complaisant' は、権力者を「喜ばせよう・なだめよう」とする能動的な動機を含みます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_condign_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Many legal scholars argued that the corrupt dictator did not receive _______ retribution for his human rights abuses.",
    "options": ["condign", "contrite", "credulous", "culpable"],
    "correct": "condign",
    "meaning": "妥当な、当然の",
    "sentences": [
      {
        "en": "Many legal scholars argued that the corrupt dictator did not receive condign retribution for his human rights abuses.",
        "ja": "多くの法学者は、汚職にまみれた独裁者がその人権侵害行為に対して妥当な（当然受けるべき）報いを受けなかったと主張した。"
      }
    ],
    "hint": {
      "en": "The dictator did not face the 'deserved, proportionate, and fitting punishment' for his horrible crimes.",
      "ja": "独裁者が行った凄惨な人権侵害の罪の重さに「見合った、応分の」厳しい処罰を受けなかったことを表します。"
    },
    "explanation": "【正解】condign\n\n【日本語解説】\n「人権侵害を行った独裁者が、その大罪に見合うだけの『妥当な・応分の（condign）』報いを受けなかった」という、国際法学や人権問題論文における完璧な文脈です。\n\n【英語解説】\n'Condign' is the correct adjective to describe retribution or punishment that is entirely deserved and fitting for the crime.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the noun 'retribution' (vengeance/punishment) after the blank. 'Condign retribution' means a perfectly deserved penalty. It fits the legal theme!",
        "ja": "こんにちは！空所の後ろの 'retribution（報い）' に注目。「応分の報い（condign retribution）」は、悪行にぴったり適した厳しい処罰を指す高度な法律表現よ！"
      },
      "haruka": {
        "en": "Hello. In modern international jurisprudence, the pursuit of condign punishment for war crimes is emphasized to restore global ethical faith. It showcases outstanding vocabulary command.",
        "ja": "皆さんこんにちは。現代の国際法学において、戦争犯罪に対する「応分の処罰（condign punishment）」を追求することは、世界の道徳秩序の回復に不可欠とされます。語彙力を示す重要語です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_contrite_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The defendant's _______ expression in court convinced the jury that his remorse was genuine, leading to a lighter sentence.",
    "options": ["contrite", "credulous", "culpable", "decorous"],
    "correct": "contrite",
    "meaning": "深く反省している、悔恨の",
    "sentences": [
      {
        "en": "The defendant's contrite expression in court convinced the jury that his remorse was genuine, leading to a lighter sentence.",
        "ja": "法廷における被告の深く反省している（悔恨の）表情は、彼の後悔が本物であると陪審員たちに納得させ、減刑につながった。"
      }
    ],
    "hint": {
      "en": "The defendant is showing 'deep, sincere regret and guilt' on his face in front of the jury.",
      "ja": "被告が犯した罪に対して「心から申し訳なさそうに反省し、後悔している」様子を顔に浮かべていたため、減刑を勝ち取った状況です。"
    },
    "explanation": "【正解】contrite\n\n【日本語解説】\n「被告が法廷で『深く後悔し反省した（contrite）』表情を見せたことで、陪審員たちが減刑（lighter sentence）を決めた」という、法廷劇や法心理学における完璧な文脈です。\n\n【英語解説】\n'Contrite' is the correct adjective to describe an expression or attitude showing sincere penitence and remorse.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'remorse was genuine, leading to a lighter sentence'. To get a lighter sentence, the criminal must show a truly 'contrite' (sorry) attitude!",
        "ja": "こんにちは！ヒントは「後悔が本物だと納得させ、減刑になった（remorse was genuine, leading to a lighter sentence）」。本当に反省している態度が 'contrite' よ！"
      },
      "haruka": {
        "en": "Hello everyone. A contrite posture is highly analyzed in behavioral forensics. Jurors react strongly to non-verbal cues of remorse, making 'contrite' a key adjective in trial narratives.",
        "ja": "皆さんこんにちは。裁判科学において、被告の反省のポーズ（contrite posture）は深く分析されます。陪審員は非言語的な悔恨のシグナルに強く反応するため、裁判長文で必須の形容詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_credulous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "In an era of deepfakes, _______ internet users are easily manipulated by artificial video evidence.",
    "options": ["credulous", "culpable", "decorous", "denigrate"],
    "correct": "credulous",
    "meaning": "信じやすい、騙されやすい",
    "sentences": [
      {
        "en": "In an era of deepfakes, credulous internet users are easily manipulated by artificial video evidence.",
        "ja": "ディープフェイクの時代において、信じやすい（騙されやすい）ネットユーザーは、人工的なビデオ証拠によって容易に操作されてしまう。"
      }
    ],
    "hint": {
      "en": "Internet users who are 'too willing to believe fake videos without checking' are the targets of manipulation.",
      "ja": "ネット上の動画などの情報をろくに検証せず「すぐに信じ込んで騙されてしまう」リテラシーの低いユーザーへの警告文です。"
    },
    "explanation": "【正解】credulous\n\n【日本語解説】\n「ディープフェイク技術の台頭に伴い、『騙されやすく信じやすい（credulous）』ユーザーがフェイク動画に踊らされる」という、現代の情報社会学やネットリテラシー論説における完璧な文脈です。\n\n【英語解説】\n'Credulous' is the ideal adjective describing users who easily accept claims or media without critical thinking.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'easily manipulated by artificial videos'. In this crazy digital world, being too 'credulous' (believing everything instantly) is super dangerous!",
        "ja": "こんにちは！ヒントは「人工動画に簡単に操作される（easily manipulated）」。今のネット世界で、何でもすぐに信じ込む 'credulous' な性質はすごく危険ね！"
      },
      "haruka": {
        "en": "Hello. 'Credulous' outlines a cognitive vulnerability. In digital sociology essays, cultivating critical skepticism to override our credulous tendencies is presented as a crucial democratic defense.",
        "ja": "皆さんこんにちは。'credulous' は認知的な脆弱性を指します。デジタル社会学のエッセイでは、軽信的な（credulous）傾向を克服するための批評的懐疑心が提唱されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_culpable_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The chemical company was found _______ for the environmental contamination after ignoring safety warnings.",
    "options": ["culpable", "decorous", "denigrate", "diffident"],
    "correct": "culpable",
    "meaning": "責められるべき、有罪の",
    "sentences": [
      {
        "en": "The chemical company was found culpable for the environmental contamination after ignoring safety warnings.",
        "ja": "安全上の警告を無視したため、その化学会社は環境汚染に対して責められるべき（責任がある／有罪である）との判決を下された。"
      }
    ],
    "hint": {
      "en": "The company was 'held legally responsible and blameworthy' for ruining the environment.",
      "ja": "警告を無視して事故を起こした企業が、環境破壊に対して「法的に過失責任があり、非難されるべきである」と認定された状況を表します。"
    },
    "explanation": "【正解】culpable\n\n【日本語解説】\n「警告を無視して汚染を起こした化学会社が、その環境汚染に対して法的に『責任がある・非難に値する（culpable）』と認定された」という、環境法やコーポレートコンプライアンスにおける完璧な文脈です。\n\n【英語解説】\n'Culpable' is the correct adjective meaning deserving blame or legal condemnation due to negligent actions.",
    "advice": {
      "mika": {
        "en": "Hi! The grammar clue 'found _______ for [something bad]' is standard for 'culpable'. It means you are legally and morally blamed for the disaster!",
        "ja": "こんにちは！「found _______ for [悪いこと]」という構文に注目！災害に対して法的に有罪と認定された（found culpable for...）という意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate law, determining culpability requires proving a direct link between executive negligence and the subsequent damage. Recognizing 'culpable' is essential for business readings.",
        "ja": "皆さんこんにちは。企業法において、過失責任（culpability）を判定するには、幹部の怠慢と発生した損害の直接的因果関係を証明する必要があります。読解に不可欠な形容詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_decorous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The guests behaved in a highly _______ manner, strictly adhering to the royal etiquette during the state banquet.",
    "options": ["decorous", "denigrate", "diffident", "discomfit"],
    "correct": "decorous",
    "meaning": "礼儀正しい、端正な",
    "sentences": [
      {
        "en": "The guests behaved in a highly decorous manner, strictly adhering to the royal etiquette during the state banquet.",
        "ja": "公式晩餐会の間、ゲストたちは王室の礼儀作法を厳格に遵守し、極めて礼儀正しい（端正な）態度で振る舞った。"
      }
    ],
    "hint": {
      "en": "The guests showed 'proper, polite, and socially appropriate behavior' fitting a royal banquet.",
      "ja": "宮殿の晩餐会という格式高い場において、ゲストがマナーを守り「非の打ち所がないほど上品に、かつ厳粛に」振る舞った状態を形容します。"
    },
    "explanation": "【正解】decorous\n\n【日本語解説】\n「公式の宮廷晩餐会（state banquet）において、招待客が王室の作法（royal etiquette）を守り、極めて『礼儀正しく上品な（decorous）』マナーで行動した」という、社交マナーや儀礼解説における完璧な文脈です。\n\n【英語解説】\n'Decorous' is the most suitable adjective to describe polite, restrained, and socially correct behavior.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'strictly adhering to the royal etiquette'. At a royal dinner, you can't be noisy or messy—your behavior must be 100% 'decorous'!",
        "ja": "こんにちは！ヒントは「王室のマナーを厳格に守って（strictly adhering to royal etiquette）」。そういうフォーマルな場で絶対に求められる端正で上品なマナーが 'decorous' よ！"
      },
      "haruka": {
        "en": "Hello. In historical novels, 'decorous manners' are often analyzed as tools of social exclusion, separating the refined upper classes from the uninitiated. It is a highly analytical GRE adjective.",
        "ja": "皆さんこんにちは。歴史小説において、「端正な礼儀（decorous manners）」は社会階級を差別化し排除するためのツールとしても描かれます。GRE最頻出の形容詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_denigrate_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The political campaign was criticized for its desperate attempts to _______ the opponent's personal character.",
    "options": ["denigrate", "diffident", "discomfit", "discrepancy"],
    "correct": "denigrate",
    "meaning": "中傷する、貶める",
    "sentences": [
      {
        "en": "The political campaign was criticized for its desperate attempts to denigrate the opponent's personal character.",
        "ja": "その政治キャンペーンは、対立候補の個人的な人格を中傷（非難）しようとする必死の試みについて批判された。"
      }
    ],
    "hint": {
      "en": "The campaign is trying to 'destroy or ruin the clean reputation' of their rival by throwing mud.",
      "ja": "選挙運動において、正々堂々と政策を語る代わりに、対立候補の人格に対して「悪意のある中傷攻撃を行い、貶めようとしている」状況を批判しています。"
    },
    "explanation": "【正解】denigrate\n\n【日本語解説】\n「対立候補の個人的な人格（personal character）を『中傷し、貶めようとする（denigrate）』卑劣な選挙活動が世間から非難を浴びた」という、現代政治ジャーナリズムにおける完璧な文脈です。\n\n【英語解説】\n'Denigrate' is the correct transitive verb meaning to disparage or unfairly attack someone's reputation.",
    "advice": {
      "mika": {
        "en": "Hi! The structure is 'attempts to [verb] the opponent's character'. 'Denigrate' means casting mud to ruin a rival's good name. Classic dirty politics!",
        "ja": "こんにちは！「attempts to [動詞] the opponent's character（相手の人格を〜する試み）」という形に注目。泥を投げて評判をおとしめる 'denigrate' が最適よ！"
      },
      "haruka": {
        "en": "Hello everyone. Public backlash against attempts to denigrate political rivals is growing, as modern voters increasingly demand policy-driven discussions over character assassination tactics.",
        "ja": "皆さんこんにちは。対立候補を中傷する（denigrate）卑劣な戦術に対して有権者の逆風は強まっており、中傷ビラではなく政策論争が求められています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_diffident_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Though highly qualified, she felt too _______ to voice her opinions during board meetings.",
    "options": ["diffident", "discomfit", "discrepancy", "disingenuous"],
    "correct": "diffident",
    "meaning": "自信のない、内気な",
    "sentences": [
      {
        "en": "Though highly qualified, she felt too diffident to voice her opinions during board meetings.",
        "ja": "非常に資格があるにもかかわらず、彼女は自信がなさ（内気すぎ）て、役員会で自分の意見を述べることができなかった。"
      }
    ],
    "hint": {
      "en": "The expert felt 'too shy or lacking in self-assertion' to speak up in front of important executives.",
      "ja": "能力がある専門家であるにもかかわらず、高圧的な役員会の雰囲気にのまれて「気後れし、内気になって発言をためらって」いる状態を描写します。"
    },
    "explanation": "【正解】diffident\n\n【日本語解説】\n「十分な実力・資格があるのにもかかわらず、気後れして『内気で控えめ（diffident）』だったため、役員会（board meetings）での発言をためらった」という、組織行動学やキャリア心理学における完璧な文脈です。\n\n【英語解説】\n'Diffident' is the correct adjective to describe being shy, hesitant, and reluctant to speak due to a lack of self-assertion.",
    "advice": {
      "mika": {
        "en": "Hi! The grammar pattern 'too [adjective] to [verb]' is the clue here. 'Too diffident to voice her opinions' means she was too shy to speak up!",
        "ja": "こんにちは！「too [形容詞] to [動詞]（〜すぎて〜できない）」という文法パターンが鍵よ！「内気すぎて発言できない（too diffident to voice...）」という意味ね！"
      },
      "haruka": {
        "en": "Hello. In gender dynamics inside corporate structures, researchers analyze how even qualified female executives might feel diffident in male-dominated boardrooms, calling for inclusive communication reforms.",
        "ja": "皆さんこんにちは。企業ジェンダー分析において、優秀な女性幹部が男社会の役員会で「気後れ（diffident）」を感じてしまう心理が分析され、包摂的な会議改革が提唱されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_discomfit_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The unexpected financial audit seemed to _______ the CFO, who struggled to explain the cash flow anomalies.",
    "options": ["discomfit", "discrepancy", "disingenuous", "disinterested"],
    "correct": "discomfit",
    "meaning": "当惑させる、うろたえさせる",
    "sentences": [
      {
        "en": "The unexpected financial audit seemed to discomfit the CFO, who struggled to explain the cash flow anomalies.",
        "ja": "予期せぬ財務監査はCFOを当惑させる（うろたえさせる）ようであり、彼はキャッシュフローの異常について説明するのに苦労した。"
      }
    ],
    "hint": {
      "en": "The sudden audit 'embarrassed and flustered' the CFO, breaking his cool composure.",
      "ja": "不意打ちの財務監査によって、CFOが冷静さを失い「うろたえ、当惑した」状態に陥って言い訳に窮していることを表します。"
    },
    "explanation": "【正解】discomfit\n\n【日本語解説】\n「突然の財務監査がCFOを『うろたえさせ・当惑させた（discomfit）』結果、彼は不審な帳簿（anomalies）についての明確な説明に窮した」という、不正会計・企業スキャンダルにおける完璧な文脈です。\n\n【英語解説】\n'Discomfit' is the correct infinitive verb to describe disconcerting, flustering, or humiliating someone in authority.",
    "advice": {
      "mika": {
        "en": "Hi! The CFO is usually a super confident boss. But when a surprise audit exposes his bad math, it totally 'discomfits' (embarrasses) him! Instant loss of coolness!",
        "ja": "こんにちは！普段は自信満々なCFOが、抜き打ち監査で数字のごまかしを暴かれて「うろたえる（discomfit）」という、スリリングなビジネスドラマのワンシーンよ！"
      },
      "haruka": {
        "en": "Hello everyone. Metaphorically, 'discomfit' represents the disruption of a strategic narrative. When defensive public relations boards are discomfited by cold hard facts, corporate credibility collapses.",
        "ja": "皆さんこんにちは。比喩的に 'discomfit' は弁明レトリックの破壊を意味します。事実の力によって広報（PR）が「当惑させられた」瞬間、企業の信頼は完全に崩壊します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_discrepancy_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A minor _______ between the GPS data and the actual landscape led the explorers off course.",
    "options": ["discrepancy", "disingenuous", "disinterested", "divest"],
    "correct": "discrepancy",
    "meaning": "不一致、食い違い",
    "sentences": [
      {
        "en": "A minor discrepancy between the GPS data and the actual landscape led the explorers off course.",
        "ja": "GPSデータと実際の地形との間の軽微な食い違い（不一致）のせいで、探検家たちはルートを外れてしまった。"
      }
    ],
    "hint": {
      "en": "There was a 'logical difference or mismatch' between the electronic map and the real ground.",
      "ja": "GPSの地図データと目の前の実際の地形との間に、わずかな「ズレやデータの不整合」があったことを表します。"
    },
    "explanation": "【正解】discrepancy\n\n【日本語解説】\n「電子GPSデータと実際の物理的景観（actual landscape）の間の、わずかな『食い違い・ズレ（discrepancy）』のせいで、探検チームが道を見失った」という、冒険・地理情報工学における完璧に自然な文脈です。\n\n【英語解説】\n'Discrepancy' is the perfect noun indicating a difference or variance between two datasets or observations.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the structure 'between [A] and [B]'. A mismatch between two things that should align is a classic 'discrepancy'!",
        "ja": "こんにちは！「between [A] and [B]」という構造がヒント。本来一致すべき2つのデータ間のズレを指す名詞 'discrepancy' が大正解よ！"
      },
      "haruka": {
        "en": "Hello. In navigation and geographic information systems, eliminating discrepancies between remote sensing data and physical ground surveys is a constant engineering challenge to ensure safety.",
        "ja": "皆さんこんにちは。ナビゲーション工学において、衛星データと地上計測の「データのズレ（discrepancy）」を排除することは、安全性を確保するための重要な工学的課題です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_disingenuous_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The company's claim of environmental care was dismissed as _______ when it was revealed they were dumping waste.",
    "options": ["disingenuous", "disinterested", "divest", "effusive"],
    "correct": "disingenuous",
    "meaning": "不誠実な、本音を隠した",
    "sentences": [
      {
        "en": "The company's claim of environmental care was dismissed as disingenuous when it was revealed they were dumping waste.",
        "ja": "廃棄物を投棄していることが暴露されたとき、その企業の環境への配慮という主張は不誠実な（本音を隠した）ものとして退けられた。"
      }
    ],
    "hint": {
      "en": "The firm's public eco-friendly statement was 'insincere and deceptive' because their physical actions were dirty.",
      "ja": "裏で公害を出していたのにおもてむきクリーンを謳っていた企業の主張が、あまりにも「二枚舌で不誠実、欺瞞的」と見なされて一蹴された状況を意味します。"
    },
    "explanation": "【正解】disingenuous\n\n【日本語解説】\n「裏で有害廃棄物を垂れ流していた企業の、環境保護アピール（claim of environmental care）という綺麗事は『不誠実で欺瞞的な（disingenuous）』ものとして却下（dismissed）された」という、グリーンウォッシングや企業広報モラルにおける完璧な文脈です。\n\n【英語解説】\n'Disingenuous' fits perfectly here as an adjective describing insincere, hypocritical public claims designed to deceive.",
    "advice": {
      "mika": {
        "en": "Hi! Talk about greenwashing! Pretending to love trees while secretly dumping toxic waste is the absolute height of being 'disingenuous'!",
        "ja": "こんにちは！これぞ典型的な「グリーンウォッシング」ね！環境を守るふりをして有害ゴミを裏で捨てるなんて、まさに究極の「不誠実・二枚舌（disingenuous）」よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate sustainability audits, exposing disingenuous public relations strategies is essential to separate genuine carbon offset efforts from deceptive branding, protecting public trust.",
        "ja": "皆さんこんにちは。サステナビリティ監査において、不誠実な（disingenuous）PR戦略を暴くことは、本物の炭素削減の努力と単なる偽装ブランディングを区別するために極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_disinterested_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Since he had no financial stakes in the merger, the advisor was able to give a _______ evaluation of the deal.",
    "options": ["disinterested", "divest", "effusive", "emollient"],
    "correct": "disinterested",
    "meaning": "利害関係のない、公平な",
    "sentences": [
      {
        "en": "Since he had no financial stakes in the merger, the advisor was able to give a disinterested evaluation of the deal.",
        "ja": "その合併に対して金銭的な利害関係を持っていなかったため、アドバイザーは取引に対して客観的な（公平な／私欲のない）評価を下すことができた。"
      }
    ],
    "hint": {
      "en": "The advisor's opinion was 'completely unbiased and objective' because he gained no personal profit.",
      "ja": "アドバイザー自身がこの買収合併で一銭も得もしないため、彼の出した意見書が「極めて客観的で公平、私欲のない」ものであったことを示します。"
    },
    "explanation": "【正解】disinterested\n\n【日本語解説】\n「合併（merger）に関して金銭的インセンティブ（no financial stakes）がなかったため、外部顧問が『公平で客観的な（disinterested）』評価を提供できた」という、企業M&Aやガバナンスにおける完璧な文脈です。\n\n【英語解説】\n'Disinterested' is the precise adjective describing an unbiased, objective stance due to a complete lack of self-interest.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the first part of the sentence: 'no financial stakes'. This means the advisor had zero personal profit involved, so his analysis was completely 'disinterested' (unbiased)!",
        "ja": "こんにちは！「金銭的利害がない（no financial stakes）」という記述がヒント！自分自身の利害がないから、100%客観的で「公平（disinterested）」になれるのよ！"
      },
      "haruka": {
        "en": "Hello. In financial regulation, 'disinterested opinions' are legally mandated during hostile takeover evaluations. It guarantees that the board's decisions are free from conflict of interest, ensuring shareholder protection.",
        "ja": "皆さんこんにちは。金融規制において、敵対的買収時の「公平・客観的な評価意見書（disinterested opinions）」は法的に義務づけられています。利益相反を排除し、株主を守るためです。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Cycle 18 Part 1) into vocab_units.js ===");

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
console.log("✅ Successfully injected Cycle 18 Part 1 (50 questions with explanations) into vocab_units.js!");
