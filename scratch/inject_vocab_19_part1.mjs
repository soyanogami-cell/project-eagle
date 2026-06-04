import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 第19サイクル Part 1: GRE語彙25選 (語彙25問 + 空所補充25問 = 計50問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_divest_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "divest",
    "options": ["divest", "effusive", "emollient", "endemic"],
    "correct": "divest",
    "meaning": "（権力・財産などを）剥奪する、処分する、奪う",
    "sentences": [
      {
        "en": "The board forced the disgraced executive to divest all his shares in the company.",
        "ja": "取締役会は、失脚した役員に対し、会社の持ち株をすべて処分する（手放す）よう強制した。"
      }
    ],
    "hint": {
      "en": "Deprive someone of power, rights, or possessions; rid oneself of something.",
      "ja": "誰かから権力、権利、または所有物を奪うこと。何かを自分から取り除くこと。"
    },
    "explanation": "【正解】divest\n\n【日本語解説】\n「divest」は「（権利や財産を）剥奪する、処分する、手放す」という意味の動詞です。通常 `divest [someone] of [property]` の形で使われ、「投資を引き揚げる（divestment）」という文脈でも重要です。\n\n【英語解説】\n'Divest' means to strip or deprive someone of power, rights, or property, or to sell off investment holdings.",
    "advice": {
      "mika": {
        "en": "Hi! 'Divest' is the opposite of 'invest'! Instead of putting money in, you are throwing it out or selling it off! Keep this contrast in mind!",
        "ja": "こんにちは！'divest' は 'invest（投資する）' の対義語！お金を注ぎ込む代わりに、引き揚げたり処分したりすることよ！この対比で覚えてね！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate finance and geopolitical ethics, 'divestment campaigns' are utilized to pressure regimes by withdrawing financial assets from non-compliant firms.",
        "ja": "皆さんこんにちは。企業財務や地政学倫理において、非人道的な企業から金融資産を引き揚げる「投資撤退（divestment）」キャンペーンがよく実施されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_effusive_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "effusive",
    "options": ["effusive", "emollient", "endemic", "engender"],
    "correct": "effusive",
    "meaning": "感情があふれるばかりの、大げさな、あふれんばかりの",
    "sentences": [
      {
        "en": "Her effusive praise of the young painter made him blush with embarrassment.",
        "ja": "彼女のあふれんばかりの（大げさな）称賛のせいで、その若い画家は恥ずかしさで顔を赤らめた。"
      }
    ],
    "hint": {
      "en": "Expressing feelings of gratitude, pleasure, or approval in an unrestrained or heartfelt manner.",
      "ja": "感謝、喜び、または賛同の感情を、抑制せず、あるいは心から表現すること。"
    },
    "explanation": "【正解】effusive\n\n【日本語解説】\n「effusive」は「感情があふれんばかりの、熱狂的な、大げさな」という意味の形容詞です。過剰なほどの感謝や称賛を注ぎ込む態度を形容します。\n\n【英語解説】\n'Effusive' describes an unrestrained expression of gratitude or approval, overflowing with emotion.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a volcanic eruption of feelings! It's not just a polite 'Thank you'—it's jumping up and down and screaming with joy!",
        "ja": "こんにちは！感情の火山噴火をイメージして！単なるお礼じゃなく、飛び跳ねて喜びを叫ぶような「あふれんばかりの（effusive）」状態よ！"
      },
      "haruka": {
        "en": "Hello. In literary studies, analyzing an 'effusive style' of writing reveals romanticist influences, where rational restraint is cast aside in favor of emotional depth.",
        "ja": "皆さんこんにちは。文学において「感情豊かな文体（effusive style）」を分析することはロマン主義の影響を暴きます。理性の抑制を捨て、感情の深さを優先するからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_emollient_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "emollient",
    "options": ["emollient", "endemic", "engender", "equable"],
    "correct": "emollient",
    "meaning": "皮膚を柔らかくする、和らげる、なだめる",
    "sentences": [
      {
        "en": "The diplomat's emollient speech managed to defuse the anger of the protesting delegates.",
        "ja": "その外交官のなだめるような（怒りを和らげる）スピーチは、抗議する代表団の怒りを何とか静めることができた。"
      }
    ],
    "hint": {
      "en": "Attempting to avoid conflict or soothe anger; calming.",
      "ja": "衝突を避けたり怒りを静めたりしようと試みること。落ち着かせること。"
    },
    "explanation": "【正解】emollient\n\n【日本語解説】\n「emollient」は医学的・化学的には「皮膚を柔らかくする、軟化剤」を意味しますが、比喩的に「（怒りや対立を）和らげる、なだめる、穏やかにする」という意味の形容詞としても使われます。\n\n【英語解説】\n'Emollient' refers physically to softening the skin, but metaphorically means soothing or mollifying tense social or political relationships.",
    "advice": {
      "mika": {
        "en": "Hi! You might use skin creams with emollient properties to soften dry skin! In speech, it means using 'creamy', soft words to heal a rough argument!",
        "ja": "こんにちは！乾燥肌を柔らかくするクリーム（エモリエント）と同じ言葉よ！会話では、トゲトゲした議論をなだめる「優しい」言葉遣いを指すの！"
      },
      "haruka": {
        "en": "Hello everyone. An 'emollient policy' or approach in arbitration focuses on de-escalation. It values compromise and emotional soothing over aggressive litigation.",
        "ja": "皆さんこんにちは。仲裁における「融和的な方針（emollient policy）」は対立緩和に焦点を当て、攻撃的な訴訟よりも妥協と感情的宥和を重視します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_endemic_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "endemic",
    "options": ["endemic", "engender", "equable", "erratic"],
    "correct": "endemic",
    "meaning": "（病気や習慣が）地方特有の、風土病の、固有の",
    "sentences": [
      {
        "en": "Malaria is endemic to many tropical regions where mosquitoes breed rapidly.",
        "ja": "マラリアは、蚊が急速に繁殖する多くの熱帯地域に特有の（風土病の）病気である。"
      }
    ],
    "hint": {
      "en": "Regularly found among particular people or in a certain area.",
      "ja": "特定の民族の間、あるいは特定の地域で恒常的に見られること。"
    },
    "explanation": "【正解】endemic\n\n【日本語解説】\n「endemic」は「地方特有の、固有の、風土病の」という意味の形容詞です。特定のエリアや社会に常に「定着している」ネガティブな要素（病気、貧困、汚職など）を論じる際に多用されます。※「epidemic（流行性の）」と対比されます。\n\n【英語解説】\n'Endemic' describes a condition or disease regularly found in a particular location or among a specific group of people.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'en-' (inside) and '-demic' (people/demo). So it literally means deeply rooted inside a specific population or region!",
        "ja": "こんにちは！'en-（内部）' と '-demic（人々／人口）' から成る語。特定の人々や地域の内側に「深く根ざしている」という意味よ！"
      },
      "haruka": {
        "en": "Hello. 'Endemic corruption' or 'endemic poverty' are standard formulations in socio-economic reports, indicating systemic failure rather than temporary accidents.",
        "ja": "皆さんこんにちは。「慢性的な汚職（endemic corruption）」や「慢性的貧困」は社会経済報告の定番で、一時的な事故ではなく構造的欠陥を示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_engender_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "engender",
    "options": ["engender", "equable", "erratic", "eulogy"],
    "correct": "engender",
    "meaning": "（感情や状態を）生じさせる、発生させる、引き起こす",
    "sentences": [
      {
        "en": "The transparent policy reforms helped to engender public trust in the new government.",
        "ja": "透明性のある政策改革は、新しい政府に対する大衆の信頼を生じさせる（高める）のに役立った。"
      }
    ],
    "hint": {
      "en": "Cause or give rise to a feeling, situation, or condition.",
      "ja": "感情、状況、または条件を生じさせる、あるいは発生させること。"
    },
    "explanation": "【正解】engender\n\n【日本語解説】\n「engender」は「（感情・疑惑・状態などを）生じさせる、発生させる、引き起こす」という意味のフォーマルな動詞です。'cause' や 'produce' の格調高い類義語として好まれます。\n\n【英語解説】\n'Engender' means to trigger, generate, or bring about a particular emotion or set of circumstances.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the 'gender' (to produce/create) inside the word! It literally means to birth a new feeling or atmosphere!",
        "ja": "こんにちは！言葉の中にある 'gender（生成する／生み出す）' というルーツに注目！新しい感情や雰囲気を「誕生させる」という意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. In leadership discourse, transparent communication is emphasized because it engenders long-term loyalty and limits speculative fear among subordinates.",
        "ja": "皆さんこんにちは。リーダーシップ論において透明な対話が重視されるのは、それが長期的な忠誠を「生む（engender）」からです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_equable_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "equable",
    "options": ["equable", "erratic", "eulogy", "euphemism"],
    "correct": "equable",
    "meaning": "（気候・気質が）穏やかな、変化のない、一様な",
    "sentences": [
      {
        "en": "The island's equable climate attracts tourists all year round.",
        "ja": "その島の穏やかな（年間の温度変化が少ない）気候は、一年中観光客を引きつけている。"
      }
    ],
    "hint": {
      "en": "Not easily disturbed or angered; calm and even-tempered, or not varying or fluctuating.",
      "ja": "簡単に動揺したり怒ったりしないこと。穏やかで温厚であること、あるいは変化や変動がないこと。"
    },
    "explanation": "【正解】equable\n\n【日本語解説】\n「equable」は「（気候が）温暖で年間差がない、穏やかな」あるいは「（気質が）平穏な、温厚な」という意味の形容詞です。急激な変動や気分のムラがない安定した状態を指します。\n\n【英語解説】\n'Equable' describes weather that is steady and mild, or a person's temperament that is balanced, calm, and serene.",
    "advice": {
      "mika": {
        "en": "Hi! It sounds like 'equal'! So an 'equable' person has emotions that are always equal and level—no crazy screaming or crying!",
        "ja": "こんにちは！'equal（均等な）' と響きが似ているわね！感情が常に平ら（equal）でムラがない「温厚な」人を表す言葉よ！"
      },
      "haruka": {
        "en": "Hello. 'Equable climate' is an environmental science term describing coastal regions insulated by maritime currents, preventing extreme seasonal shifts.",
        "ja": "皆さんこんにちは。「温暖な気候（equable climate）」は環境科学の用語で、海流の影響によって季節の極端な変動が抑えられた沿岸地域を指します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_erratic_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "erratic",
    "options": ["erratic", "eulogy", "euphemism", "expatiate"],
    "correct": "erratic",
    "meaning": "不規則な、とっぴな、風変わりな、ムラのある",
    "sentences": [
      {
        "en": "The patient's erratic breathing pattern concerned the medical staff on duty.",
        "ja": "患者の不規則な（ムラのある）呼吸パターンは、当直の医療スタッフを心配させた。"
      }
    ],
    "hint": {
      "en": "Not even or regular in pattern or movement; unpredictable.",
      "ja": "パターンや動きが均一でなく、不規則であること。予測不可能であること。"
    },
    "explanation": "【正解】erratic\n\n【日本語解説】\n「erratic」は「不規則な、とっぴな、予測不能な、ムラのある」という意味の形容詞です。一貫性がなく、ランダムに変動する様子（株価の急変動、不規則な行動など）を表現します。\n\n【英語解説】\n'Erratic' describes behavior, movement, or patterns that are inconsistent, highly unstable, and unpredictable.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'error'! If someone's behavior is 'erratic', it's full of unpredictable zig-zags and jumps—like a buggy machine making errors!",
        "ja": "こんにちは！'error（エラー）' を連想して！行動が予測不能でジグザグしているような、バグだらけの不規則な状態（erratic）を指すの！"
      },
      "haruka": {
        "en": "Hello everyone. 'Erratic stock movements' signal market panic. For portfolio managers, mitigating the risks of erratic assets is critical to securing stable yields.",
        "ja": "皆さんこんにちは。「不規則な株価変動（erratic movements）」は市場のパニックを示します。資産運用において、不安定な資産リスクを抑えることは安定運用の基本です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_eulogy_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "eulogy",
    "options": ["eulogy", "euphemism", "expatiate", "expiate"],
    "correct": "eulogy",
    "meaning": "賛辞、哀悼の言葉、追悼演説",
    "sentences": [
      {
        "en": "His close friend delivered a moving eulogy at the funeral service, highlighting his lifelong generosity.",
        "ja": "彼の親友は葬儀で感動的な追悼演説（哀悼の言葉）を行い、彼の生涯にわたる寛大さを強調した。"
      }
    ],
    "hint": {
      "en": "A speech or piece of writing that praises someone or something highly, typically someone who has just died.",
      "ja": "誰かや何かを非常に称賛するスピーチや文章。通常、亡くなったばかりの人に向けて行われるもの。"
    },
    "explanation": "【正解】eulogy\n\n【日本語解説】\n「eulogy」は「（特に葬儀における）追悼演説、哀悼の言葉、称賛の言葉」を意味する名詞です。故人の生涯や功績を称えて贈られる感動的な惜別の言葉を指します。\n\n【英語解説】\n'Eulogy' refers to a formal speech praising a deceased person, usually delivered during a funeral service by close connections.",
    "advice": {
      "mika": {
        "en": "Hi! 'Eu-' means 'good' in Greek! So 'eulogy' literally means speaking 'good words' about someone who has passed away. A very sweet but sad speech.",
        "ja": "こんにちは！ギリシャ語で 'eu-' は「良い」を意味するの！だから 'eulogy' は文字通り、亡くなった人に向けて「良い言葉」を贈る追悼演説のことよ。"
      },
      "haruka": {
        "en": "Hello. 'Eulogy' frequently appears in cultural and biographical reading passages. It outlines how society institutionalizes grief and remembers its prominent members.",
        "ja": "皆さんこんにちは。'eulogy' は文化や伝記の長文で頻出します。社会がどのように悲しみを儀礼化し、傑出した人物を記憶に留めるかを示す重要な名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_euphemism_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "euphemism",
    "options": ["euphemism", "expatiate", "expiate", "explicate"],
    "correct": "euphemism",
    "meaning": "婉曲表現、言い換え表現",
    "sentences": [
      {
        "en": "'Passed away' is a common euphemism for 'died' used to avoid causing distress.",
        "ja": "「他界した」は、苦痛を与えるのを避けるために使われる、「死んだ」に対する一般的な婉曲表現（言い換え）である。"
      }
    ],
    "hint": {
      "en": "A mild or indirect word or expression substituted for one considered to be too harsh or blunt.",
      "ja": "過酷すぎる、または露骨すぎると見なされる言葉の代わりに用いられる、穏やかな、または間接的な表現。"
    },
    "explanation": "【正解】euphemism\n\n【日本語解説】\n「euphemism」は「婉曲（えんきょく）表現」を意味する名詞です。死、解雇、トイレなど、ダイレクトに言うと下品、または残酷に響く言葉をマイルドで社会的に受け入れられやすい表現に言い換えることを指します。\n\n【英語解説】\n'Euphemism' is an indirect, polite word or phrase used in place of an offensive, blunt, or painful term.",
    "advice": {
      "mika": {
        "en": "Hi! Instead of saying 'You're fired', corporate bosses might say 'We are downsizing'. That soft, corporate spin is a classic 'euphemism'!",
        "ja": "こんにちは！「クビだ」と言う代わりに、会社のボスは「人員削減（downsizing）」と言うわよね。そのマイルドな言い換えが 'euphemism' よ！"
      },
      "haruka": {
        "en": "Hello everyone. The study of euphemisms is crucial in sociolinguistics. It illustrates how taboos and social classes dictate the acceptable boundaries of public vocabulary.",
        "ja": "皆さんこんにちは。婉曲表現の研究は社会言語学で極めて重要です。何がタブーとされ、階級間でどのように上品な言葉が使い分けられるかを示す指標だからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_expatiate_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "expatiate",
    "options": ["expatiate", "expiate", "explicate", "expository"],
    "correct": "expatiate",
    "meaning": "詳細に説く、長々と書く（話す）、論じる",
    "sentences": [
      {
        "en": "The professor loved to expatiate on classical literature, often losing track of class time.",
        "ja": "その教授は古典文学について詳細に説く（長々と話す）のが大好きで、しばしば授業時間を忘れてしまっていた。"
      }
    ],
    "hint": {
      "en": "Speak or write at length or in detail.",
      "ja": "長く、または詳細に話したり書いたりすること。"
    },
    "explanation": "【正解】expatiate\n\n【日本語解説】\n「expatiate」は「詳細に説く、長々と論じる、詳しく書き綴る」という意味の動詞です。あるトピックについて、熱を込めて非常に饒舌かつ詳細に解説する様子を表します。\n\n【英語解説】\n'Expatiate' means to write or speak in great detail, expanding on a theme extensively.",
    "advice": {
      "mika": {
        "en": "Hi! When your friend starts talking about their favorite anime and won't stop for three hours, they are expatiating on it! Super passionate talk!",
        "ja": "こんにちは！友達が自分の大好きなアニメについて、3時間も止まらずに熱弁しているイメージ！その「長々と詳しく語る」動作が 'expatiate' よ！"
      },
      "haruka": {
        "en": "Hello. 'Expatiate' carries a literary and formal nuance. In academic essays, writers are encouraged to expatiate on complex paradigms to ensure comprehensive explanation.",
        "ja": "皆さんこんにちは。'expatiate' は非常に格調高い動詞です。学術論文では、複雑な概念に対して詳細な議論（expatiate）を重ねることが推奨されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_expiate_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "expiate",
    "options": ["expiate", "explicate", "expository", "extirpate"],
    "correct": "expiate",
    "meaning": "償う、贖罪する、罪滅ぼしをする",
    "sentences": [
      {
        "en": "The philanthropist spent his final years building schools, trying to expiate the guilt of his youth.",
        "ja": "その慈善活動家は、若い頃の罪悪感を償う（贖罪する）ために、晩年を学校の建設に費やした。"
      }
    ],
    "hint": {
      "en": "Atone for guilt or sin.",
      "ja": "罪悪感や罪を償う（あがなう）こと。"
    },
    "explanation": "【正解】expiate\n\n【日本語解説】\n「expiate」は「（罪や過ちを）償う、贖罪（しょくざい）する、罪滅ぼしをする」という意味の厳粛な動詞です。過去の悪行に対する罪滅ぼしとして、良い行いをする文脈で使われます。\n\n【英語解説】\n'Expiate' is a formal verb meaning to atone or pay the penalty for a crime, sin, or past error.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine doing a hundred good deeds to make up for one really mean thing you did. You are trying to expiate your mistake and clean your conscience!",
        "ja": "こんにちは！過去にしてしまった1つの悪いことを帳消しにするために、100個の善行を積むイメージ。自分の罪を「あがなう（expiate）」ということよ！"
      },
      "haruka": {
        "en": "Hello everyone. In religious studies and comparative literature, the theme of 'expiating guilt' drives many tragic protagonists' behaviors, serving as a powerful narrative catalyst.",
        "ja": "皆さんこんにちは。宗教学や文学批評において、「罪の贖罪（expiating guilt）」というテーマは多くの悲劇の主人公の行動原理であり、物語の強力な推進力となります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_explicate_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "explicate",
    "options": ["explicate", "expository", "extirpate", "extrapolate"],
    "correct": "explicate",
    "meaning": "詳しく説明する、解釈する、分析的に明かす",
    "sentences": [
      {
        "en": "The critical essay attempted to explicate the complex metaphors in the late poet's final work.",
        "ja": "その批評エッセイは、亡き詩人の遺作における複雑な暗喩を詳しく説明する（解釈する）ことを試みた。"
      }
    ],
    "hint": {
      "en": "Analyze and develop an idea or principle in detail.",
      "ja": "考えや原則を詳細に分析し、展開すること。"
    },
    "explanation": "【正解】explicate\n\n【日本語解説】\n「explicate」は「（特に難解な文学・思想・理論などを）詳しく説明する、詳細に解読・解釈する」という意味の動詞です。ただ説明する（explain）だけでなく、分析的な解剖を伴います。\n\n【英語解説】\n'Explicate' means to analyze and explain a complex literary text or philosophical concept in a structured, detailed way.",
    "advice": {
      "mika": {
        "en": "Hi! Think of unfolding a tightly folded letter to read all the hidden text inside! You are unfolding the deep meaning of a complex poem!",
        "ja": "こんにちは！きゅっと折りたたまれた手紙を広げて（explicate）、中にある隠された文字を丁寧に読み解くイメージ！難解な詩の意味を「開示・説明する」ことよ！"
      },
      "haruka": {
        "en": "Hello. In literary theory, 'explication' (noun form) is a rigorous academic method of close reading, detailing line-by-line syntax to analyze subtextual themes.",
        "ja": "皆さんこんにちは。名詞形の 'explication' は文学理論における精密読解の学術的手法で、行ごとの文法や隠されたテーマを「詳細に解釈する」行為を指します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_expository_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "expository",
    "options": ["expository", "extirpate", "extrapolate", "facilitate"],
    "correct": "expository",
    "meaning": "説明的な、解説の、論説の",
    "sentences": [
      {
        "en": "High school students are required to master expository writing before entering college.",
        "ja": "高校生は、大学に入る前に説明的な（論説の／解説の）ライティングをマスターすることを要求される。"
      }
    ],
    "hint": {
      "en": "Intended to explain or describe something.",
      "ja": "何かを説明したり描写したりすることを目的としていること。"
    },
    "explanation": "【正解】expository\n\n【日本語解説】\n「expository」は「説明的な、解説の、論説の」という意味の形容詞です。フィクションや感情的表現ではなく、事実や客観的データを淡々とロジカルに解説する散文スタイル（expository prose）を指します。\n\n【英語解説】\n'Expository' describes writing or speech that serves to explain, inform, or describe a specific topic objectively.",
    "advice": {
      "mika": {
        "en": "Hi! An 'expository essay' is the classic school essay where you explain how something works using facts, rather than telling a fun personal story!",
        "ja": "こんにちは！「説明的エッセイ（expository essay）」は、個人的な作り話ではなく、事実を使って仕組みなどを淡々とロジカルに説明するレポートのことよ！"
      },
      "haruka": {
        "en": "Hello everyone. The IELTS and TOEFL writing sections primarily evaluate 'expository capability'. It tests whether a candidate can structure objective arguments clearly without relying on emotional rhetoric.",
        "ja": "皆さんこんにちは。IELTSやTOEFLの作文テストは主に「論説力（expository capability）」を測ります。感情的なレトリックに頼らず、客観的な議論を論理構築できるかを見るためです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_extirpate_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "extirpate",
    "options": ["extirpate", "extrapolate", "facilitate", "fallacious"],
    "correct": "extirpate",
    "meaning": "根絶する、撲滅する、根こそぎにする",
    "sentences": [
      {
        "en": "The conservationists launched a program to extirpate the invasive plant species from the island.",
        "ja": "自然保護活動家たちは、島から外来植物種を根絶する（根こそぎにする）プログラムを開始した。"
      }
    ],
    "hint": {
      "en": "Eradicate or destroy completely, especially by pulling up by the roots.",
      "ja": "完全に根絶、または破壊すること。特に根から引き抜くことによって。"
    },
    "explanation": "【正解】extirpate\n\n【日本語解説】\n「extirpate」は「（病気、悪習、外来種などを）根絶する、撲滅する、根こそぎ消し去る」という意味の強力な動詞です。元々は「根から抜き取る（root out）」という物理的な動作に由来します。\n\n【英語解説】\n'Extirpate' means to wipe out, eradicate, or totally destroy a harmful element by pulling it out from the very roots.",
    "advice": {
      "mika": {
        "en": "Hi! Picture weeding a garden! You can't just cut the top of the weeds—you must pull them out by the roots to extirpate them completely!",
        "ja": "こんにちは！庭の草むしりをイメージして！上部だけ切ってもダメで、根っこからグイッと引き抜いて「根絶（extirpate）」しなければ意味がないわよね！"
      },
      "haruka": {
        "en": "Hello. In medicine and sociology, 'extirpation' (noun form) of disease or systemic crimes represents the ultimate success of systemic intervention. It contrasts with temporary treatment.",
        "ja": "皆さんこんにちは。医学や社会学において、病気や犯罪の「根絶（extirpation）」は介入プロセスの究極の成功を意味し、単なる一時的な対症療法とは対比されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_extrapolate_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "extrapolate",
    "options": ["extrapolate", "facilitate", "fallacious", "fallow"],
    "correct": "extrapolate",
    "meaning": "推測する、外挿する、既知のデータから予測する",
    "sentences": [
      {
        "en": "Based on the sales of the first month, we can extrapolate the yearly revenue of the new product.",
        "ja": "最初の1ヶ月の売上に基づいて、私たちは新製品の年間収益を推測（予測／外挿）することができる。"
      }
    ],
    "hint": {
      "en": "Extend the application of a method or conclusion to an unknown situation by assuming that existing trends will continue.",
      "ja": "既存のトレンドが継続すると仮定することによって、未知の状況に方法や結論の適用を拡張すること。"
    },
    "explanation": "【正解】extrapolate\n\n【日本語解説】\n「extrapolate」は「（既知の統計データや傾向から）未知の数値を推測する、予測する、外挿（がいそう）する」という意味の動詞です。確かなデータやトレンドのラインを未来に引き伸ばして予測する科学的な動作です。\n\n【英語解説】\n'Extrapolate' means to estimate or project future values or trends based on existing, known data points.",
    "advice": {
      "mika": {
        "en": "Hi! If you sold 10 cookies on Monday, 20 on Tuesday, and 30 on Wednesday, you can extrapolate that you will sell 40 on Thursday! Simple math prediction!",
        "ja": "こんにちは！月曜に10枚、火曜に20枚、水曜に30枚クッキーが売れたら、木曜は40枚売れると「推測（extrapolate）」できるわよね！データを未来に引き伸ばすの！"
      },
      "haruka": {
        "en": "Hello everyone. In data science, 'extrapolation' carries a mathematical warning: predicting too far beyond the known data range can lead to significant errors if structural variables shift.",
        "ja": "皆さんこんにちは。データ解析において、「外挿・予測（extrapolation）」には警告が伴います。既知の範囲から遠く離れすぎた予測は、前提変数が変わると大きなエラーを生みます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_facilitate_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "facilitate",
    "options": ["facilitate", "fallacious", "fallow", "fatuous"],
    "correct": "facilitate",
    "meaning": "容易にする、促進する、円滑にする",
    "sentences": [
      {
        "en": "The new modern software was designed to facilitate seamless communication between remote teams.",
        "ja": "その新しいモダンなソフトウェアは、リモートチーム間のシームレスなコミュニケーションを円滑にする（容易にする）ように設計されていた。"
      }
    ],
    "hint": {
      "en": "Make an action or process easy or easier.",
      "ja": "行動やプロセスを簡単、またはより簡単にすること。"
    },
    "explanation": "【正解】facilitate\n\n【日本語解説】\n「facilitate」は「容易にする、促進する、円滑にする」という意味の動詞です。障害を取り除くことで、業務やプロセスがスムーズに進むのを助ける重要語です。\n\n【英語解説】\n'Facilitate' means to make a process or action run smoothly and more easily, removing friction.",
    "advice": {
      "mika": {
        "en": "Hi! You know the word 'facility' (like a building or helper tool)! So 'facilitate' means to act as a helper tool to make a hard job super easy!",
        "ja": "こんにちは！便利設備や施設を意味する 'facility' と同じ語源！だから 'facilitate' は、難しいプロセスをスイスイと「容易・円滑にする」という意味よ！"
      },
      "haruka": {
        "en": "Hello. 'Facilitating international trade' or operations is a major theme in economics. Reducing tariffs and red tape serves to facilitate corporate market entry globally.",
        "ja": "皆さんこんにちは。「国際貿易の円滑化（facilitate）」は経済学の主要テーマです。関税や官僚的障壁の削減は、企業のグローバル進出を促進します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fallacious_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fallacious",
    "options": ["fallacious", "fallow", "fatuous", "felicitous"],
    "correct": "fallacious",
    "meaning": "誤った、欺瞞的な、詭弁の、当てにならない",
    "sentences": [
      {
        "en": "The defense lawyer exposed the fallacious logic in the prosecutor's closing argument.",
        "ja": "弁護人は、検察官の最終論告における誤った（詭弁の）論理を暴いた。"
      }
    ],
    "hint": {
      "en": "Based on a mistaken belief; misleading; logically unsound.",
      "ja": "誤った信念に基づいていること。誤解を招くこと。論理的に不健全であること。"
    },
    "explanation": "【正解】fallacious\n\n【日本語解説】\n「fallacious」は「誤った、欺瞞（ぎまん）的な、詭弁の、間違った前提に基づく」という意味の形容詞です。一見正しそうに見えて、実は論理的欠陥（fallacy）がある主張を批判する際に多用されます。\n\n【英語解説】\n'Fallacious' describes an argument or statement that is based on invalid reasoning, a logical fallacy, or falsehood.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'false' or 'fail'! A 'fallacious' argument fails the test of logic and is false, even if it sounds clever at first glance!",
        "ja": "こんにちは！'false（偽の）' や 'fail（失敗）' を連想して！一見賢く聞こえるけれど、論理テストに「失敗した誤った主張」のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. Debating candidates often rely on fallacious logic (e.g., strawman arguments) to sway emotions. Developing critical analysis skills helps citizens identify these rhetorical traps.",
        "ja": "皆さんこんにちは。討論会では、候補者が感情を操るために詭弁（fallacious logic）を使うことが多々あります。これを見抜く批評眼が市民には必要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fallow_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fallow",
    "options": ["fallow", "fatuous", "felicitous", "fervid"],
    "correct": "fallow",
    "meaning": "休耕中の、耕作していない、活動休止中の",
    "sentences": [
      {
        "en": "The farmer decided to leave the northern field fallow this season to restore the soil's natural nutrients.",
        "ja": "農家は、土壌の自然な栄養分を回復させるために、今シーズンは北の畑を休耕中（耕作しない状態）にしておくことに決定した。"
      }
    ],
    "hint": {
      "en": "Plowed and harrowed but left unsown for a period in order to restore its fertility.",
      "ja": "地力を回復させるために、耕起や砕土はしたものの、一定期間作物を植えない状態にしておくこと。"
    },
    "explanation": "【正解】fallow\n\n【日本語解説】\n「fallow」は農業用語で「休耕中の、耕作していない」という意味の形容詞です。比喩的に、クリエイターや企業が「次の爆発的創造のために、あえて活動を一時休止している状態（fallow period）」を表すのにも使われます。\n\n【英語解説】\n'Fallow' describes land left uncultivated to restore its quality, or metaphorically a period of inactive rest to prepare for future output.",
    "advice": {
      "mika": {
        "en": "Hi! Think of charging a battery! A 'fallow' field is just resting and taking a nap so it can grow huge, beautiful vegetables next year!",
        "ja": "こんにちは！バッテリーを充電している状態を想像して！'fallow' な土地は、来年素晴らしい野菜をたくさん育てるために「お昼寝して体力を蓄えている」状態よ！"
      },
      "haruka": {
        "en": "Hello. In business biographies, a founder's 'fallow decade' before a massive successful launch is often highlighted as the critical period where strategic ideas quietly matured.",
        "ja": "皆さんこんにちは。起業家の伝記において、大成功前の「雌伏の10年（fallow decade）」は、戦略的アイデアが静かに成熟した極めて重要な期間として描かれます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fatuous_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fatuous",
    "options": ["fatuous", "felicitous", "fervid", "filibuster"],
    "correct": "fatuous",
    "meaning": "愚かな、ばかげた、うつろな、中身のない",
    "sentences": [
      {
        "en": "The talk show host grew annoyed with the guest's fatuous comments about complex economic issues.",
        "ja": "トークショーの司会者は、複雑な経済問題に対するゲストの愚かな（中身のないばかげた）発言にいら立ちを募らせた。"
      }
    ],
    "hint": {
      "en": "Silly and pointless; foolish.",
      "ja": "愚かで無意味であること。ばかげていること。"
    },
    "explanation": "【正解】fatuous\n\n【日本語解説】\n「fatuous」は「愚かな、ばかげた、中身のない、自己満足的な」という意味の形容詞です。単に頭が悪いというより、状況を理解せず得意げに的外れな発言をするような愚かさを批判する際に使われます。\n\n【英語解説】\n'Fatuous' describes comments, ideas, or behavior that are silly, foolish, and completely devoid of substance or critical thought.",
    "advice": {
      "mika": {
        "en": "Hi! Think of someone smiling and saying something extremely silly with total confidence. That painful lack of self-awareness is exactly 'fatuous'!",
        "ja": "こんにちは！すごくばかげたことを、ドヤ顔で自信満々に語っている人をイメージして。その痛々しい的外れな愚かさが 'fatuous' よ！"
      },
      "haruka": {
        "en": "Hello everyone. 'Fatuous statements' from executives during a public relations crisis indicate a lack of strategic sensitivity. It alienates consumers and worsens reputational damage.",
        "ja": "皆さんこんにちは。スキャンダル対応において、経営陣による中身のない愚かな発言（fatuous statements）は最悪です。消費者を呆れさせ、ブランド失墜を悪化させます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_felicitous_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "felicitous",
    "options": ["felicitous", "fervid", "filibuster", "fledgling"],
    "correct": "felicitous",
    "meaning": "適切な、表現のうまい、おめでたい、好都合な",
    "sentences": [
      {
        "en": "The speaker's felicitous choice of words set a warm, welcoming tone for the annual gala dinner.",
        "ja": "スピーカーの適切で表現のうまい言葉遣いのおかげで、年次ガラディナーは温かく歓迎的な雰囲気になった。"
      }
    ],
    "hint": {
      "en": "Well-chosen or suited to the circumstances; pleasing and fortunate.",
      "ja": "状況によく合っていること、または適していること。愉快で幸運であること。"
    },
    "explanation": "【正解】felicitous\n\n【日本語解説】\n「felicitous」は「（言葉遣いや選択が）適切な、絶妙な、表現のうまい」あるいは「おめでたい、幸運な」を意味する形容詞です。その場の雰囲気や条件に完璧にフィットする上品な選択を褒め称える語です。\n\n【英語解説】\n'Felicitous' describes words, thoughts, or actions that are highly appropriate, well-suited, and bring fortunate results.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a perfect, elegant compliment that makes everyone smile! That brilliantly timed and suitable choice of words is 'felicitous'!",
        "ja": "こんにちは！その場の全員を笑顔にするような、完璧でエレガントな褒め言葉をイメージして！絶妙なタイミングの「適切な」表現のことよ！"
      },
      "haruka": {
        "en": "Hello. 'Felicitous phrasing' is valued in academic writing and diplomatic negotiations. Using terms that soothe stakeholders without compromising integrity requires great skill.",
        "ja": "皆さんこんにちは。学術執筆や外交において「絶妙な言葉遣い（felicitous phrasing）」は極めて重要です。妥協せずに関係者をなだめる表現には高度な技術を要します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fervid_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fervid",
    "options": ["fervid", "filibuster", "fledgling", "flout"],
    "correct": "fervid",
    "meaning": "熱烈な、熱い、情熱に満ちた、熱狂的な",
    "sentences": [
      {
        "en": "The activist delivered a fervid speech advocating for urgent climate policy reform.",
        "ja": "その活動家は、緊急の気候政策改革を提唱する熱烈な（情熱に満ちた）演説を行った。"
      }
    ],
    "hint": {
      "en": "Intensely enthusiastic or passionate, especially to an excessive degree.",
      "ja": "熱狂的に熱心、または情熱的であること。特に過剰な程度に。"
    },
    "explanation": "【正解】fervid\n\n【日本語解説】\n「fervid」は「熱烈な、熱狂的な、非常に情熱的な」という意味の形容詞です。信念や感情がマグマのように熱くたぎっている状態を形容します。'passionate' の重厚な同義語です。\n\n【英語解説】\n'Fervid' describes an intensely passionate, burning enthusiasm or belief in a cause, often emotional.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'fever' (high temperature)! A 'fervid' supporter is practically burning up with high-energy passion and love for their goal!",
        "ja": "こんにちは！「熱（fever）」と同じ語源よ！'fervid' なサポーターというのは、高熱を出すくらい熱狂的なエネルギーと情熱で燃え上がっている状態ね！"
      },
      "haruka": {
        "en": "Hello everyone. In politics, 'fervid nationalism' can unify a nation in crises, but if unchecked, it risk escalating into irrational xenophobia, compromising geopolitical stability.",
        "ja": "皆さんこんにちは。政治において「熱烈なナショナリズム（fervid nationalism）」は国を統合する力となりますが、暴走すると排外主義になり危険です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_filibuster_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "filibuster",
    "options": ["filibuster", "fledgling", "flout", "fractious"],
    "correct": "filibuster",
    "meaning": "議事妨害、長時間の演説による引き延ばし",
    "sentences": [
      {
        "en": "The senator launched an eighteen-hour filibuster to delay the vote on the controversial tax bill.",
        "ja": "上院議員は、物議を醸している税制法案の採決を遅らせるために、18時間に及ぶ議事妨害（引き延ばし演説）を開始した。"
      }
    ],
    "hint": {
      "en": "An action such as a prolonged speech that obstructs progress in a legislative assembly.",
      "ja": "立法府において進行を妨害する、引き延ばし演説などの行為。"
    },
    "explanation": "【正解】filibuster\n\n【日本語解説】\n「filibuster」は「（議会における）議事妨害、牛歩戦術、引き延ばし演説」を意味する名詞（または動詞）です。多数派の法案可決を阻止するために、少数派の議員が壇上を占拠して演説し続ける議会戦術を指します。\n\n【英語解説】\n'Filibuster' refers to a political tactic where a senator delivers an incredibly long speech to delay or completely block a vote on a bill.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine standing and reading a telephone book for twenty hours straight just to stop a law from passing! That crazy stalling tactic is a filibuster!",
        "ja": "こんにちは！法律を通さないために、議会の壇上で電話帳を20時間ぶっ続けで朗読するイメージ！あの執念の議事引き延ばし作戦が 'filibuster' よ！"
      },
      "haruka": {
        "en": "Hello. In constitutional studies, the filibuster is a highly controversial Senate rule. Critics argue it paralyzes democratic majorities, while defenders view it as a check against radical reforms.",
        "ja": "皆さんこんにちは。憲法学において、フィリバスター（議事妨害）は賛否両論のルールです。民主的な多数決を麻痺させると批判される一方、過激な改革を防ぐ防壁とも見なされます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fledgling_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fledgling",
    "options": ["fledgling", "flout", "fractious", "divest"],
    "correct": "fledgling",
    "meaning": "駆け出しの、新参の、羽化したばかりの",
    "sentences": [
      {
        "en": "The government introduced tax incentives to support fledgling startups in the high-tech sector.",
        "ja": "政府は、ハイテク分野における駆け出しの（新規参入の）スタートアップを支援するために、税制上の優遇措置を導入した。"
      }
    ],
    "hint": {
      "en": "A person or organization that is immature, inexperienced, or newly developed.",
      "ja": "未熟、経験不足、または新しく設立された人や組織のこと。"
    },
    "explanation": "【正解】fledgling\n\n【日本語解説】\n「fledgling」は元々「巣立ち直前の雛（ひな）」を意味しますが、ビジネスや一般的な文脈で「駆け出しの、新参の、設立されたばかりの」という意味の形容詞（または名詞）として多用されます。\n\n【英語解説】\n'Fledgling' describes an inexperienced person, or a newly formed company or industry that is just beginning to develop.",
    "advice": {
      "mika": {
        "en": "Hi! Picture a cute baby bird trying its wings for the very first time! A fledgling business is exactly like that—new, excited, but still very fragile!",
        "ja": "こんにちは！初めて羽をばたつかせて飛び立とうとしている可愛い小鳥の赤ちゃんを想像して！できたばかりの「駆け出し（fledgling）」の会社も同じ状態ね！"
      },
      "haruka": {
        "en": "Hello everyone. Protecting fledgling domestic industries from giant multinational competitors via temporary subsidies is a key principle of classical economic developmentalism.",
        "ja": "皆さんこんにちは。多国籍企業から「できたばかりの国内産業（fledgling industries）」を守るために補助金を出すことは、古典的経済発展論の基本戦略です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_flout_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "flout",
    "options": ["flout", "fractious", "divest", "effusive"],
    "correct": "flout",
    "meaning": "（法律や規則を）軽蔑する、あからさまに無視する、破る",
    "sentences": [
      {
        "en": "The rogue corporation continued to flout environmental safety regulations despite facing heavy fines.",
        "ja": "その悪質な企業は、高額な罰金に直面しているにもかかわらず、環境安全規制をあからさまに無視し（破り）続けた。"
      }
    ],
    "hint": {
      "en": "Openly disregard a rule, law, or convention.",
      "ja": "規則、法律、または慣習を公然と無視すること。"
    },
    "explanation": "【正解】flout\n\n【日本語解説】\n「flout」は「（法律、規則、伝統などを）あからさまに無視する、軽蔑する、破る」という意味の動詞です。こっそり違反するのではなく、「そんなルールは知ったことか」と公然とルールを愚弄する悪質な態度を指します。\n\n【英語解説】\n'Flout' means to intentionally disobey or treat a law, social norm, or authority with open contempt.",
    "advice": {
      "mika": {
        "en": "Hi! This isn't just accidentally breaking a rule. To 'flout' a law means you are basically laughing in the face of the police and doing whatever you want!",
        "ja": "こんにちは！これは単なるうっかりミスじゃないわ。「法律をナメて無視する（flout）」というのは、警察の前で堂々とルールを破るような悪質なことよ！"
      },
      "haruka": {
        "en": "Hello. 'Flout regulations' is a frequent academic collocation. In corporate governance audits, firms that systematically flout compliance measures face devastating legal liabilities.",
        "ja": "皆さんこんにちは。「規制の公然たる無視（flout regulations）」は論文の定番表現です。組織的に順守義務を無視する企業は、壊滅的な法的責任を負います。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fractious_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fractious",
    "options": ["fractious", "divest", "effusive", "emollient"],
    "correct": "fractious",
    "meaning": "怒りっぽい、手に負えない、気難しい、分裂しやすい",
    "sentences": [
      {
        "en": "The tired toddler became increasingly fractious as the long flight delayed further.",
        "ja": "長時間のフライトがさらに遅れるにつれて、疲弊した幼児はますます手に負えなく（不機嫌に）なった。"
      }
    ],
    "hint": {
      "en": "Irritable and quarrelsome, or difficult to control; unruly.",
      "ja": "怒りっぽく喧嘩腰であること、またはコントロールするのが困難であること。手に負えない。"
    },
    "explanation": "【正解】fractious\n\n【日本語解説】\n「fractious」は「怒りっぽい、気難しい、手に負えない、内紛の絶えない」という意味の形容詞です。不機嫌で、すぐに泣き叫んだり喧嘩を始めたりする幼児や、まとまりがなく揉めてばかりいる組織を形容します。\n\n【英語解説】\n'Fractious' describes a person (often a child) who is bad-tempered, irritable, and difficult to manage, or a group plagued by internal disputes.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a 'fraction' (split)! A 'fractious' group is split into tiny pieces because they are always fighting and throwing tantrums!",
        "ja": "こんにちは！バラバラの破片（fraction）をイメージして！常に喧嘩ばかりして、まとまりがなく「分裂しやすい、手に負えない」状態を表す形容詞よ！"
      },
      "haruka": {
        "en": "Hello everyone. A 'fractious coalition' in parliament is characterized by ideological instability, where fragile alliances quickly break down under policy pressures, paralyzing legislation.",
        "ja": "皆さんこんにちは。議会における「内紛の絶えない連立政権（fractious coalition）」は、政策的プレッシャーで脆くも瓦解し、政治を麻痺させます。"
      }
    }
  }
];

const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_divest_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Under the new antitrust regulations, the tech giant was ordered to _______ itself of its lucrative search engine subsidiary.",
    "options": ["divest", "effusive", "emollient", "endemic"],
    "correct": "divest",
    "meaning": "処分する、手放す",
    "sentences": [
      {
        "en": "Under the new antitrust regulations, the tech giant was ordered to divest itself of its lucrative search engine subsidiary.",
        "ja": "新しい独占禁止規制の下、そのテック巨大企業は、実入りの良い検索エンジン子会社を手放す（処分する）よう命じられた。"
      }
    ],
    "hint": {
      "en": "The monopoly is legally forced to 'sell off or release ownership' of its subsidiary.",
      "ja": "独占禁止法に基づき、巨大企業がその子会社の「所有権を放棄して売却・処分する（divest itself of）」ことを命じられた文脈です。"
    },
    "explanation": "//【正解】divest\n\n【日本語解説】\n「独占禁止規制（antitrust regulations）に基づき、テック巨人が優良子会社を『売却処分する・手放す（divest itself of）』よう命じられた」という、独占禁止法や企業法務における完璧な文脈です。\n\n【英語解説】\n'Divest' is correct as an infinitive verb, paired with 'itself of', meaning to rid oneself of a property or holding.",
    "advice": {
      "mika": {
        "en": "Hi! The massive grammatical clue here is 'divest itself of [something]'. This is the standard legal phrasing for forced sales of subsidiaries!",
        "ja": "こんにちは！「divest itself of（〜を処分する）」という再帰代名詞を伴う表現は法律英語の超重要パターン！完璧に暗記しておいてね！"
      },
      "haruka": {
        "en": "Hello. In anti-monopoly jurisprudence, directing oligopolies to divest key assets is the ultimate remedy to restore organic market competition and protect consumers.",
        "ja": "皆さんこんにちは。独禁法において、寡占企業に主要資産の処分（divest）を命じることは、市場競争を回復し消費者保護を達成するための究極の是正手段です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_effusive_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The author received _______ reviews from critics, with many praising the novel as a masterpiece of the decade.",
    "options": ["effusive", "emollient", "endemic", "engender"],
    "correct": "effusive",
    "meaning": "あふれんばかりの、熱狂的な",
    "sentences": [
      {
        "en": "The author received effusive reviews from critics, with many praising the novel as a masterpiece of the decade.",
        "ja": "その著者は批評家たちからあふれんばかりの（熱狂的な）レビューを受け、多くがその小説をこの10年の傑作であると称賛した。"
      }
    ],
    "hint": {
      "en": "The book was welcomed with 'overwhelming, highly emotional, and extremely enthusiastic' reviews.",
      "ja": "小説が文壇で絶賛され、批評家から「熱狂的で、あふれんばかりの称賛レビュー」を浴びている輝かしい状況を形容します。"
    },
    "explanation": "【正解】effusive\n\n【日本語解説】\n「新刊小説が『10年に1度の傑作』と激賞され、著者に対して批評家たちから『あふれんばかりの・熱狂的な（effusive）』書評が寄せられた」という、書評・文学批評における完璧な文脈です。\n\n【英語解説】\n'Effusive' is the correct adjective to describe high-energy, overflowing praise or approval.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'praising the novel as a masterpiece of the decade'. A review that is absolutely bursting with high-volume love and praise is 'effusive'!",
        "ja": "こんにちは！手がかりは「10年に1度の傑作と激賞していること（masterpiece of the decade）」。愛と称賛に満ちあふれた最高級のレビューが 'effusive' よ！"
      },
      "haruka": {
        "en": "Hello everyone. While 'effusive reception' is flattering, seasoned authors analyze it with caution, knowing that the literary market is fickle, where high praise can quickly swing to severe scrutiny.",
        "ja": "皆さんこんにちは。「熱狂的な歓迎（effusive reception）」は嬉しいものですが、市場の移り変わりは速いため、冷静な作家は有頂天にならずに分析します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_emollient_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The management adopted an _______ tone during the labor talks, eager to defuse a threatened strike.",
    "options": ["emollient", "endemic", "engender", "equable"],
    "correct": "emollient",
    "meaning": "和らげるような、なだめるような",
    "sentences": [
      {
        "en": "The management adopted an emollient tone during the labor talks, eager to defuse a threatened strike.",
        "ja": "経営陣は労働交渉の間、なだめるような（トゲを和らげる）口調を採用し、予告されたストライキを回避しようと切望した。"
      }
    ],
    "hint": {
      "en": "The bosses used 'calming, softening, and non-confrontational' language to defuse the angry union workers.",
      "ja": "ストライキ直前の緊迫した労使交渉において、経営幹部が組合の怒りを静めるために「トゲのない、宥和的（ゆうわてき）でなだめるような」態度をとった状態を示します。"
    },
    "explanation": "【正解】emollient\n\n【日本語解説】\n「ストライキ危機（threatened strike）を回避するため、交渉のテーブルで経営陣が『宥和的でなだめるような（emollient）』態度・口調を採用した」という、労使関係・交渉術における完璧な文脈です。\n\n【英語解説】\n'Emollient' is the ideal adjective here, indicating a calculated, calming approach to defuse high tension or anger.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a strike as a dry, painful skin inflammation. The management's gentle, compromise-ready tone acts as a soothing 'emollient' cream to heal it!",
        "ja": "こんにちは！激しいストライキ宣言を「ヒリヒリする肌荒れ」と捉えて。経営陣のトゲのない穏やかな交渉口調は、それを治す「軟化クリーム（emollient）」ね！"
      },
      "haruka": {
        "en": "Hello. In trade union studies, the transition from aggressive posturing to emollient dialogue marks the beginning of constructive arbitration, preventing costly operational shutdowns.",
        "ja": "皆さんこんにちは。労働交渉において、高圧的な姿勢から宥和的（emollient）な対話へのシフトは、実際の仲裁が成功してストライキが回避されるターニングポイントです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_endemic_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Socio-economic studies show that high crime rates are often _______ to impoverished neighborhoods with low employment.",
    "options": ["endemic", "engender", "equable", "erratic"],
    "correct": "endemic",
    "meaning": "特有の、慢性的に存在する",
    "sentences": [
      {
        "en": "Socio-economic studies show that high crime rates are often endemic to impoverished neighborhoods with low employment.",
        "ja": "社会経済研究は、高い犯罪率が、雇用の少ない貧困地域にしばしば特有の（慢性的に根ざした）ものであることを示している。"
      }
    ],
    "hint": {
      "en": "The social problem of crime is 'deeply rooted and constantly present' in those poor areas.",
      "ja": "高い犯罪率という深刻な問題が、貧困層が多く住むエリアに「慢性的に定着している」「根深く存在している」状態を指します。"
    },
    "explanation": "【正解】endemic\n\n【日本語解説】\n「高い犯罪率（high crime rates）が、低雇用地域のスラムや貧困地域に『慢性的に定着している・固有である（endemic to）』」という、都市社会学や政策論文における完璧な文脈です。\n\n【英語解説】\n'Endemic' is the correct adjective here, meaning persistently rooted or established in a specific group or location.",
    "advice": {
      "mika": {
        "en": "Hi! The key clue is the preposition 'to' after the blank: 'endemic to [poor neighborhoods]'. This is the standard grammatical structure for deeply rooted problems!",
        "ja": "こんにちは！空所の直後にある前置詞 'to' が最大のヒント。「〜に特有で慢性的な（endemic to）」は社会問題長文の最重要コロケーションよ！"
      },
      "haruka": {
        "en": "Hello everyone. When describing systemic urban issues, 'endemic' highlights that the pathology is structural rather than accidental, requiring deep fiscal reform over simple police crackdowns.",
        "ja": "皆さんこんにちは。都市の構造的欠陥を論じる際、'endemic' は問題が一時的でなく「根深く定着している」ことを示し、単なる警察の強化を超えた抜本的予算改革の必要性を訴えます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_engender_19",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The violent imagery in the propaganda was designed to _______ hatred against the neighboring nation.",
    "options": ["engender", "equable", "erratic", "eulogy"],
    "correct": "engender",
    "meaning": "生じさせる、煽る",
    "sentences": [
      {
        "en": "The violent imagery in the propaganda was designed to engender hatred against the neighboring nation.",
        "ja": "プロパガンダにおける暴力的なイメージは、隣国に対する憎悪を生じさせる（煽る）ようにデザインされていた。"
      }
    ],
    "hint": {
      "en": "The state's fake news was designed to 'actively trigger and create' hate among citizens.",
      "ja": "国家による扇動的なプロパガンダが、国民の心の中に隣国に対する「憎悪の念をゼロから発生させる・引き起こす」ことを意図していたことを説明しています。"
    },
    "explanation": "【正解】engender\n\n【日本語解説】\n「プロパガンダの中の残虐なイメージ（violent imagery）が、隣国に対する憎悪（hatred）を『生じさせる・煽る（engender）』意図を持っていた」という、歴史政治学やメディア分析における完璧な文脈です。\n\n【英語解説】\n'Engender' is correct as an infinitive verb meaning to cause or give rise to a specific feeling (hatred).",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'designed to _______ hatred'. When a political message is crafted to build and grow a powerful emotion like hate, they want to 'engender' it! Very toxic tactic!",
        "ja": "こんにちは！ヒントは「憎悪を〜するように意図されていた（designed to... hatred）」。憎悪や疑念といった強力な感情をゼロから引き起こす動詞 'engender' が最適よ！"
      },
      "haruka": {
        "en": "Hello. In media studies, analyzing how authoritarian regimes engender public panic during external conflicts highlights the mechanism of social manipulation through emotional control.",
        "ja": "皆さんこんにちは。メディア研究において、独裁国家が外政不安を利用して国内のパニックや憎悪を「生じさせる（engender）」メカニズムの解明は、情報操作に対抗する重要分野です。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Cycle 19 Part 1) into vocab_units.js ===");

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
console.log("✅ Successfully injected Cycle 19 Part 1 (50 questions with explanations) into vocab_units.js!");
