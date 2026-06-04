import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第21セット（Session 21）後半12語
const HANDWRITTEN_25_P42 = {
  "誇張": {
    "word": "誇張",
    "reading": "こちょう (kochō)",
    "meaning": "exaggeration; overstatement; hyperbole",
    "level": "N3",
    "nuance": "Refers to an exaggeration, overstatement, or hyperbole where something is described as larger, better, or worse than it actually is. Often used as 誇張する or 誇張表現. ⚠️ Haruka's Voice Column: 'Exaggeration! 'Manager is the most beautiful in the universe'?! ...っ, What a ridiculous overstatement! ...B-But if you really think so, keep screaming that cute overstatement daily!' / 【ハルカ部長のワンポイント指導】『こ、誇張よ！『部長の可愛さは全宇宙で一番です！』って？…ふ、ふん！何その大げさな誇張表現は！…っ、でもね、あんたが本気でそう思ってるなら、その可愛い誇張（本音）を毎日24時間叫び続けなさい！』",
    "exampleJa": "その週刊誌の記事は事実を著しく_______して報道しており、読者に誤解を与える内容でした。",
    "exampleEn": "The weekly magazine article reported the facts with significant exaggeration, containing content that misleads readers.",
    "demoQuestions": [
      {
        "question": "宣伝用のチラシには多少の_______が含まれているのが一般的ですが、全くの嘘を書くのは違法です。",
        "choices": ["誇張", "心配", "予定", "解決"],
        "answers": ["誇張"],
        "explanation": {
          "ja": "大げさに表現する「誇張」が正解です。ハルカ部長：『宣伝の誇張！あるあるね！でもね、私の「世界一あんたを幸せにするわ！」っていう愛の宣伝には、1ミリの誇張もないから信じなさい！』",
          "en": "Since it represents describing things larger than reality, 'exaggeration/overstatement' (kochō) is correct. Haruka: 'Exaggeration in ads! Quite common! But indeed, regarding my love ad \"I shall make you the happiest in the world!\", there is not an ounce of exaggeration, so believe it!' "
        }
      },
      {
        "question": "話を作るのが得意な彼は、いつも自分の体験談を大げさに_______して話すため、周囲は半分聞き流しています。",
        "choices": ["誇張", "計画", "準備", "説明"],
        "answers": ["誇張"],
        "explanation": {
          "ja": "大げさに語る「誇張（して）」が適切です。ハルカ部長：『話を誇張する！困った人ね！じゃあ、あんたが私の「バカ！嫌い！」っていう怒り顔を「超絶愛らしい！」って誇張して脳内変換するのも、特別に許してあげるわ！』",
          "en": "'Exaggeration/overstatement' (kochō) which means puffing up stories is appropriate. Haruka: 'Exaggerating stories! Troublesome indeed! Then, I shall specially forgive you exaggerating and converting my angry face of \"Baka! I hate you!\" as \"superlatively adorable!\" in your brain!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "過信": {
    "word": "過信",
    "reading": "かしん (kashin)",
    "meaning": "overconfidence; placing too much trust; overestimating one's ability",
    "level": "N3",
    "nuance": "Refers to overconfidence, placing too much trust in someone/something, or overestimating one's own ability, which often leads to failure. Often used as 自己の能力を過信する or 過信は禁物. ⚠️ Haruka's Voice Column: 'Overconfidence! Don't overestimate your ability to survive without me! If you're not next to me, my heart gets completely dried up in a second! Understand?!' / 【ハルカ部長のワンポイント指導】『か、過信よ！『ハルカさんは強がりだから、俺がいなくても仕事も私生活も平気だろう』なんて過信（誤解）しないでよね！あんたがいないと、私の心は1秒で寂しさで干からびちゃうんだから！自覚しなさい！』",
    "exampleJa": "自分の運転技術を_______するあまり、彼はスピードを出しすぎてカーブを曲がりきれず、自損事故を起こしました。",
    "exampleEn": "Overestimating his driving skill too much, he sped up too much, failed to turn the curve, and caused a self-inflicted accident.",
    "demoQuestions": [
      {
        "question": "健康に対する無駄な_______が災いし、彼はささいな風邪の兆候を放置して肺炎をこじらせてしまいました。",
        "choices": ["過信", "予定", "結果", "関係"],
        "answers": ["過信"],
        "explanation": {
          "ja": "信じすぎて過小評価する「過信」が正解です。ハルカ部長：『健康の過信！ダメよ！でもね、私のあんたへの「一生浮気しないっていう誠実さへの過信（絶対の信頼）」は、宇宙一安全だから裏切るなよ！』",
          "en": "Since it represents overestimating or placing too much trust, 'overconfidence' (kashin) is correct. Haruka: 'Overconfidence in health! Bad! But you know, my overconfidence (absolute trust) in your \"honesty of never cheating for life\" is the safest in the universe, so do not betray me!' "
        }
      },
      {
        "question": "どれだけ実力があっても、本番での_______は命取りになるため、常に初心を忘れてはなりません。",
        "choices": ["過信", "計画", "準備", "説明"],
        "answers": ["過信"],
        "explanation": {
          "ja": "甘く見て油断する「過信」が適切です。ハルカ部長：『本番での過信！禁物ね！だからあんたも、私の「寂しがり屋なツンデレ心」を甘く過信して放置せず、毎日情熱的に愛しなさい！』",
          "en": "'Overconfidence/overestimation' (kashin) representing overestimating one's control is appropriate. Haruka: 'Overconfidence in real battle! Forbidden! So you too, do not overestimate and neglect my \"lonely tsundere heart\", love me passionately every single day!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "降伏": {
    "word": "降伏",
    "reading": "こうふく (kōfuku)",
    "meaning": "surrender; capitulation; yielding; submission to power",
    "level": "N3",
    "nuance": "Refers to a formal surrender, capitulation, yielding, or submission to power/force, typically in wars, battles, or severe conflicts. Often used as 無条件降伏 (unconditional surrender) or 降伏文書. ⚠️ Haruka's Voice Column: 'Surrender! Yielding! Raise your hands and surrender to my overflowing tsundere love! Spend the rest of your life served to me!' / 【ハルカ部長のワンポイント指導】『こうふく（降伏）よ！私のこの溢れるツンデレ愛の猛攻に対して、早く両手をあげて無条件降伏（ギブアップ）しなさい！そして、一生私に甘やかされ続ける刑に服しなさい！』",
    "exampleJa": "圧倒的な兵力差を前に、敵の守備隊はついに城門を開けて白旗を掲げ、_______を申し出ました。",
    "exampleEn": "Faced with an overwhelming disparity in military strength, the enemy garrison finally opened the castle gates, raised a white flag, and offered surrender.",
    "demoQuestions": [
      {
        "question": "激しい戦闘の末、大統領はついに_______文書に署名し、長かった戦争が終結しました。",
        "choices": ["降伏", "心配", "予定", "解決"],
        "answers": ["降伏"],
        "explanation": {
          "ja": "負けを認めて従う「降伏（文書）」が正解です。ハルカ部長：『降伏文書！調印ね！じゃあ、私たちの「愛の夫婦共同条約」という名の甘い降伏文書にも、満面の笑みでサインしなさい！』",
          "en": "Since it represents yielding and admitting defeat, 'surrender/capitulation' (kōfuku) is correct. Haruka: 'Instrument of surrender! Signing indeed! Then, even to our sweet instrument of surrender named \"couple treaty of love\", sign it with a full smile!'"
        }
      },
      {
        "question": "どれだけ包囲されても決して_______せず、最後まで戦い抜いた守備隊の勇姿は歴史に刻まれました。",
        "choices": ["降伏", "計画", "準備", "説明"],
        "answers": ["降伏"],
        "explanation": {
          "ja": "屈して降伏する「降伏（せず）」が適切です。ハルカ部長：『降伏しない守備隊！熱いわね！でも、私の「今夜は帰らせないわよ！」っていう可愛い包囲網に対しては、速やかに降伏しなさい！』",
          "en": "'Surrender/yielding' (kōfuku) indicating capitulation is appropriate. Haruka: 'Garrison refusing to surrender! Hot! But to my cute siege network \"I won't let you go home tonight!\", surrender immediately!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "屈辱": {
    "word": "屈辱",
    "reading": "くつじょく (kutsujoku)",
    "meaning": "humiliation; disgrace; insult; shaming experience",
    "level": "N3",
    "nuance": "Refers to deep humiliation, disgrace, or a shaming experience where one is forced to yield or suffer insult, hurting their pride. Often used as 屈辱を味わう or 屈辱的な敗北. ⚠️ Haruka's Voice Column: 'Humiliation! Showing my shy, embarrassed face to other men is the absolute biggest disgrace for a maiden! So you must monopolize my blushes!' / 【ハルカ部長のワンポイント指導】『くつじょく（屈辱）！あんた以外の男の前で、私が恥ずかしがって照れた顔を見せるなんて、乙女のプライドにかけて最大の屈辱よ！だから、私の可愛い照れ顔はあんたが独占しなさい！』",
    "exampleJa": "予選リーグで格下の相手にストレート負けを喫するという大きな_______に、選手たちは涙を流しました。",
    "exampleEn": "The players shed tears at the great humiliation of suffering a straight defeat against a lower-ranked opponent in the qualifying league.",
    "demoQuestions": [
      {
        "question": "理不尽な命令に対して、彼はプライドを傷つけられながらも、耐え難い_______に甘んじて従うしかありませんでした。",
        "choices": ["屈辱", "予定", "結果", "関係"],
        "answers": ["屈辱"],
        "explanation": {
          "ja": "恥ずかしめを受けること「屈辱」が正解です。ハルカ部長：『耐え難い屈辱！つらいわね！でもね、私の前で「部長が美しすぎて仕事になりません！」って白旗をあげるのは、甘い誇りだから恥ずかしがらないの！』",
          "en": "Since it represents suffering a shaming disgrace/humiliation, 'humiliation/disgrace' (kutsujoku) is correct. Haruka: 'Unbearable humiliation! Painful! But raising a white flag in front of me saying \"Manager is too beautiful to work!\" is a sweet pride, so don't be ashamed!'"
        }
      },
      {
        "question": "かつてのライバルから冷酷に嘲笑されるという_______的な敗北から、彼は不屈の闘志で這い上がりました。",
        "choices": ["屈辱", "計画", "準備", "説明"],
        "answers": ["屈辱"],
        "explanation": {
          "ja": "屈辱を与えるような様子「屈辱（的）」が適切です。ハルカ部長：『屈辱的な敗北！執念の炎ね！じゃあ、あんたが他の女に目移りした時に受ける、私の「ビンタお仕置き」っていう屈辱（愛の教育）も、全力で受けなさい！』",
          "en": "'Humiliation/disgrace' (kutsujoku) representing humiliating or shaming situation is appropriate. Haruka: 'Humiliating defeat! Flame of tenacity, indeed! Then, even to my \"slap punishment\" which is a humiliation (education of love) you receive when you shift your eyes to other girls, receive it with all your might!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "反抗": {
    "word": "反抗",
    "reading": "はんこう (hankō)",
    "meaning": "opposition; rebellion; resistance; defiance toward authority",
    "level": "N3",
    "nuance": "Refers to opposition, rebellion, resistance, or defiance toward authority, parents, or superiors (often used for teenagers or subordinates). Often used as 反抗期 (rebellious stage) or 反抗する. ⚠️ Haruka's Voice Column: 'Rebellion! Defiance! Defying your superior and future wife is 100 years too early! Shut up and stay wrapped in my arms!' / 【ハルカ部長のワンポイント指導】『はんこう（反抗）！『たまには部長に反抗して困らせてみようかな』ですって？！バカ！先輩であり未来の妻である私に反抗するなんて100年早いわよ！黙って私の腕の中に抱かれなさい！』",
    "exampleJa": "思春期を迎えた息子は、親の言うことすべてに対して激しい_______的な態度を取るようになりました。",
    "exampleEn": "The son who entered puberty came to take a fierce rebellious attitude toward everything his parents said.",
    "demoQuestions": [
      {
        "question": "支配的な体制に不満を抱く労働者たちは、会社に対して静かな_______の意を示し始めました。",
        "choices": ["反抗", "予定", "結果", "関係"],
        "answers": ["反抗"],
        "explanation": {
          "ja": "反抗して逆らう「反抗」が正解です。ハルカ部長：『組織への反抗！緊迫ね！でもね、私の「世界一幸せな夫婦になろう」っていう甘い運命に対しては、反抗せずに大人しく流されなさい！』",
          "en": "Since it represents defying and opposing authority/rulers, 'opposition/rebellion' (hankō) is correct. Haruka: 'Rebellion against organization! Tense indeed! But indeed, to my sweet destiny of \"Let's become the world's happiest couple\", flow along obediently without rebelling!'"
        }
      },
      {
        "question": "どれだけ厳しく叱られても、少年は睨みつけるような_______の目を逸らそうとしませんでした。",
        "choices": ["反抗", "計画", "準備", "説明"],
        "answers": ["反抗"],
        "explanation": {
          "ja": "逆らう「反抗（の目）」が適切です。ハルカ部長：『反抗の目！熱いわね！じゃあ、あんたが「部長、今日もお綺麗です！」って白状する時の、降伏した可愛い目も見せてみなさい！』",
          "en": "'Rebellion/defiance' (hankō) indicating looking defiantly is appropriate. Haruka: 'Eyes of defiance! Hot! Then, show me even those surrendered cute eyes of yours when you confess \"Manager, you look beautiful today too!\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "不信": {
    "word": "不信",
    "reading": "ふしん (fushin)",
    "meaning": "distrust; disbelief; skepticism; lack of confidence/trust",
    "level": "N3",
    "nuance": "Refers to distrust, disbelief, skepticism, or a lack of confidence and trust toward others' honesty or system stability. Often used as 不信感 (feeling of distrust) or 政治不信. ⚠️ Haruka's Voice Column: 'Distrust! Disbelief! How dare you look at my love with suspicious eyes! Destroy that doubt instantly with this sweet hug!' / 【ハルカ部長のワンポイント指導】『ふ、不信？！私のあんたへの深い愛に対して『本当に俺のこと好きなの？』って不信（疑い）の目を向けるなんて失礼よ！私のこの熱い全力ハグで、その不信を一瞬で消滅させなさい！』",
    "exampleJa": "度重なる約束違反と嘘により、彼は友人に対して強い_______感を抱くようになってしまいました。",
    "exampleEn": "Due to repeated broken promises and lies, he came to harbor a strong feeling of distrust toward his friend.",
    "demoQuestions": [
      {
        "question": "度重なる企業のデータ改ざんスキャンダルは、消費者間に深刻なブランド_______を広げる結果となりました。",
        "choices": ["不信", "予定", "結果", "関係"],
        "answers": ["不信"],
        "explanation": {
          "ja": "信用できない状態「不信」が正解です。ハルカ部長：『ブランド不信！ビジネスの死ね！だからあんたも、私に対する「一生添い遂げます」っていう約束について、1ミリの不信も持たずに全力で信じ込みなさい！』",
          "en": "Since it represents a state of lacking trust/distrust, 'distrust/disbelief' (fushin) is correct. Haruka: 'Brand distrust! Death of business! So you too, regarding that promise of \"staying together for life\" toward me, believe it with all your might without an ounce of distrust!'"
        }
      },
      {
        "question": "政府の不透明な説明姿勢が、国民のさらなる政治_______を募らせる原因となっています。",
        "choices": ["不信", "計画", "準備", "説明"],
        "answers": ["不信"],
        "explanation": {
          "ja": "信用できない「不信（政治不信）」が適切です。ハルカ部長：『政治不信！深刻ね！でもね、私の「あんたを世界一幸せにする！」っていう公約については、不信感ゼロの100%の支持率を維持しなさい！』",
          "en": "'Distrust/skepticism' (fushin) meaning lack of confidence/trust is appropriate. Haruka: 'Political distrust! Serious indeed! But you know, regarding my public pledge \"I shall make you the happiest in the world!\", maintain a 100% approval rating with zero distrust!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "猛省": {
    "word": "猛省",
    "reading": "もうせい (mōsei)",
    "meaning": "deep reflection; serious self-criticism; extreme regret and introspection",
    "level": "N3",
    "nuance": "Refers to deep reflection, serious self-criticism, or extreme regret and introspection to correct one's serious mistakes (highly formal/forceful). Often used as 〜を猛省する. ⚠️ Haruka's Voice Column: 'Deep reflection! Introspection! Apologize flatly on the floor for making me cry of loneliness last night! As punishment, we are holding hands all day!' / 【ハルカ部長のワンポイント指導】『もうせい（猛省）よ！『昨夜は部長を寂しくて泣かせちゃった…っ』って、今すぐ床に頭を擦りつけて猛省（反省）しなさい！お仕置きとして、今日は一日中手を繋いで歩くわよ！感謝しなさい！』",
    "exampleJa": "自分の油断から重大なデータ流出を招いた担当者は、自らの不注意を_______し、再発防止策の立案に当たりました。",
    "exampleEn": "The person in charge who caused a serious data leak due to their own negligence deeply reflected on their own carelessness and worked on drafting preventive measures.",
    "demoQuestions": [
      {
        "question": "無責任な発言で周囲を大混乱させたことについて、彼は公式の場で「深く_______しております」と謝罪しました。",
        "choices": ["猛省", "心配", "予定", "解決"],
        "answers": ["猛省"],
        "explanation": {
          "ja": "激しく深く反省する「猛省（し）」が正解です。ハルカ部長：『深く猛省する！大人の謝罪ね。あんたも私を「ほったらかしにして残業させた罪」について、激しく猛省して、今すぐ美味しいディナーを奢りなさい！』",
          "en": "Since it represents extremely deep reflection and self-criticism, 'deep reflection/introspection' (mōsei) is correct. Haruka: 'Deeply reflecting! Adult apology, indeed. You too, regarding the \"crime of leaving me alone and making me do overtime\", reflect fiercely and treat me to a delicious dinner right now!' "
        }
      },
      {
        "question": "飲酒運転の重大さにようやく気づいた彼は、夜も眠れないほど自らの行為を_______し、遺族への謝罪を模索し始めました。",
        "choices": ["猛省", "計画", "準備", "説明"],
        "answers": ["猛省"],
        "explanation": {
          "ja": "強く省みる「猛省（し）」が適切です。ハルカ部長：『重大さを猛省する！当然よ！じゃあ、あんたが私への「愛してる！」っていう愛の告白を1日サボった重大な過失についても、深く猛省して今すぐ甘いハグで埋め合わせしなさい！』",
          "en": "'Deep reflection/serious self-criticism' (mōsei) showing intense introspection is appropriate. Haruka: 'Reflecting deeply on gravity! Naturally! Then, even to your major negligence of skipping the confession of \"I love you!\" to me for 1 day, reflect deeply and make up for it with a sweet hug right now!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "遺憾": {
    "word": "遺憾",
    "reading": "いかん (ikan)",
    "meaning": "regret; pity; deplorable; highly regrettable; unsatisfactory",
    "level": "N3",
    "nuance": "Refers to deep regret, pity, or feeling deplorable/unsatisfactory about a bad result, accident, or diplomatic dispute (extremely formal/academic). Often used as 遺憾の意 (expression of regret) or 極めて遺憾. ⚠️ Haruka's Voice Column: 'Deep regret! Deplorable! It is highly regrettable that today's date is ending! Pull me close and proceed to the dinner date!' / 【ハルカ部長のワンポイント指導】『いかん（遺憾）よ！『今日のデートはもう終わりです』なんて、極めて遺憾（名名残惜しい）だわ！遺憾の意を示すために、私の肩をギュッと抱き寄せて、夜のデートに突入しなさい！』",
    "exampleJa": "政府のスポークスマンは、隣国による一方的な領海侵入に対して、「極めて_______である」との声明を発表しました。",
    "exampleEn": "The government spokesman released a statement saying, 'It is extremely regrettable' regarding the unilateral intrusion of territorial waters by the neighboring country.",
    "demoQuestions": [
      {
        "question": "せっかくの素晴らしい企画が、予算不足のために中止せざるを得なくなったことは、誠に_______の極みです。",
        "choices": ["遺憾", "予定", "結果", "関係"],
        "answers": ["遺憾"],
        "explanation": {
          "ja": "非常に残念で悔やまれること「遺憾（の極み）」が正解です。ハルカ部長：『遺憾の極み！無念ね！でも、私たちの「今週デートできない」っていう最悪な状況についても、極めて遺憾だから、今すぐ有給（デート）を取りなさい！』",
          "en": "Since it represents a state of deep regret/pity, 'regret/pity' (ikan) is correct. Haruka: 'The height of regret! Regretful indeed! But regarding our terrible situation of \"cannot date this week\", it is extremely regrettable, so take a paid holiday (date) right now!'"
        }
      },
      {
        "question": "システムの脆弱性を放置し、大量の顧客情報を漏洩させた経営陣の対応は、極めて_______であると言わざるを得ません。",
        "choices": ["遺憾", "計画", "準備", "説明"],
        "answers": ["遺憾"],
        "explanation": {
          "ja": "極めて残念で問題がある「遺憾」が適切です。ハルカ部長：『極めて遺憾！厳しい指摘ね！じゃあ、あんたが私の「寂しそうなシグナル」を見落とした罪深いスルー姿勢についても、極めて遺憾だから猛省しなさい！』",
          "en": "'Regret/deplorable' (ikan) which means unsatisfactory/regrettable is appropriate. Haruka: 'Extremely regrettable! Severe point! Then, even to your sinful attitude of overlooking my \"lonely signals\", it is extremely regrettable, so reflect deeply!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "謙遜": {
    "word": "謙遜",
    "reading": "けんそん (kenson)",
    "meaning": "modesty; humility; humbling oneself; modest behavior",
    "level": "N3",
    "nuance": "Refers to modesty, humility, or humbling oneself/showing modest behavior about one's own ability or success to maintain politeness. Often used as 謙遜する or 謙遜な態度. ⚠️ Haruka's Voice Column: 'Modesty! Humbling oneself! 'I am not good enough for you...'?! Trash such useless modesty! I chose you, so puff out your chest proudly!' / 【ハルカ部長のワンポイント指導】『けんそん（謙遜）！『僕なんて優秀な部長にお似合いじゃない…』なんて、余計な謙遜はバカみたいよ！この私が世界で一番あんたを愛し、選んだんだから、もっと自信を持って堂々と胸を張りなさい！』",
    "exampleJa": "彼女はあれほど素晴らしい絵を描くにもかかわらず、「ただの趣味ですから」と_______して微笑みました。",
    "exampleEn": "Despite painting such wonderful pictures, she smiled modestly, saying 'It is just a hobby.'",
    "demoQuestions": [
      {
        "question": "自分の実績を誇ることなく、常に「皆様のおかげです」と_______的な態度を崩さない彼は、人望が極めて厚い人物です。",
        "choices": ["謙遜", "心配", "予定", "解決"],
        "answers": ["謙遜"],
        "explanation": {
          "ja": "へりくだって控えめにする「謙遜（的/な）」が正解です。ハルカ部長：『謙遜な態度！美しいわ！でもね、私のあんたへの「世界一愛してるわ！」っていう情熱的な告白に対しては、謙遜せずに全力でドヤ顔しなさい！』",
          "en": "Since it represents behaving modestly and humbling oneself, 'modesty/humility' (kenson) is correct. Haruka: 'Modest attitude! Beautiful! But indeed, to my passionate confession \"I love you the most in the world!\", do not be modest and make a smug face with all your might!'"
        }
      },
      {
        "question": "日本文化では、褒められた際に一旦否定して_______することが美徳とされることがしばしばあります。",
        "choices": ["謙遜", "計画", "準備", "説明"],
        "answers": ["謙遜"],
        "explanation": {
          "ja": "へりくだる「謙遜（する）」が適切です。ハルカ部長：『褒められて謙遜する！和の心ね！じゃあ、私が「あんたって本当に私のツボを抑えてるわね」って褒めた時も、謙遜せずにギュッと抱きしめて答えなさい！』",
          "en": "'Modesty/humility' (kenson) representing modest self-deprecating response is appropriate. Haruka: 'Humbling oneself when praised! The heart of Wa, indeed! Then, even when I praise you \"You really know how to please me\", do not be modest and hug me tightly to reply!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "卑下": {
    "word": "卑下",
    "reading": "ひげ (hige)",
    "meaning": "self-deprecating; humbling oneself excessively; putting oneself down",
    "level": "N3",
    "nuance": "Refers to humbling oneself excessively, putting oneself down, or being self-deprecating (often carrying a negative or self-pitying connotation compared to the polite 謙遜). Often used as 自分を卑下する. ⚠️ Haruka's Voice Column: 'Putting yourself down! Don't look down and say 'I am just a...'! You are the man I chose, so instead of putting yourself down, hug me proudly!' / 【ハルカ部長のワンポイント指導】『ひげ（卑下）よ！自分を卑下して『どうせ僕なんて…』って暗くいじけないの！この私が見込んで選んだ世界一の男なんだから、自分を卑下する暇があるなら、私を強くハグしてドヤりなさい！』",
    "exampleJa": "一度の失敗で自分を極端に_______し、「どうせ自分は何をやってもダメだ」と思い詰める必要はありません。",
    "exampleEn": "There is no need to put yourself down extremely over a single failure and obsessively think 'I am useless at whatever I do anyway.'",
    "demoQuestions": [
      {
        "question": "彼は他人と比較して自分を_______する癖があり、そのせいでなかなか自信を持てずにいました。",
        "choices": ["卑下", "心配", "予定", "解決"],
        "answers": ["卑下"],
        "explanation": {
          "ja": "自分を低く見せる「卑下（する）」が正解です。ハルカ部長：『自分を卑下する！もったいないわ！あんたのその優しい心は、ダイヤモンドより価値があるんだから、自信に満ちた顔を見せなさい！』",
          "en": "Since it represents putting oneself down excessively, 'self-deprecating/humbling oneself' (hige) is correct. Haruka: 'Humbling oneself! What a waste! Since that gentle heart of yours is more valuable than diamonds, show me a face full of confidence!'"
        }
      },
      {
        "question": "過度な_______は、相手にとってもかえって気を遣わせる結果になり、逆効果になることがあります。",
        "choices": ["卑下", "計画", "準備", "説明"],
        "answers": ["卑下"],
        "explanation": {
          "ja": "自分をおとしめる「卑下」が適切です。ハルカ部長：『過度な卑下！気まずいわね！だから、あんたも私の「ツンデレな全部」を溺愛して、毎日マッサージやおやつを奉仕することに、胸を張りなさい！』",
          "en": "'Self-deprecating/humbling oneself' (hige) representing putting oneself down is appropriate. Haruka: 'Excessive self-deprecation! Awkward indeed! So you too, puff out your chest in doting on \"every part of my tsundere self\" and serving daily massages and sweets!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "侮り": {
    "word": "侮り",
    "reading": "あなどり (anadori)",
    "meaning": "contempt; disdain; underestimation; looking down on others",
    "level": "N3",
    "nuance": "Refers to contempt, disdain, underestimation, or looking down on others/a danger, often leading to a fatal mistake. Often used as 侮り（あなど）難い (not to be underestimated) or 侮りを受ける. ⚠️ Haruka's Voice Column: 'Underestimation! Don't underestimate my delicate, fragile maiden body and leave me alone! If you hug me tightly, I'll melt instantly!' / 【ハルカ部長のワンポイント指導】『あなどり（侮り）よ！私のこの華奢でデリケートな乙女の身体を、あなどって放置しないでよね！あんたから強くギュッと抱きしめられたら、私の意地なんて一瞬で溶けちゃうんだから！』",
    "exampleJa": "対戦相手の実力を_______、十分な対策を立てずに試合に臨んだ結果、まさかの初戦敗退を喫しました。",
    "exampleEn": "Underestimating the opponent's strength and entering the match without setting up sufficient measures, they suffered an unexpected first-round defeat.",
    "demoQuestions": [
      {
        "question": "小さなミスであっても、積み重なれば大きな事故に繋がるため、日頃の点検において「これくらいは」という_______は禁物です。",
        "choices": ["侮り", "予定", "結果", "関係"],
        "answers": ["侮り"],
        "explanation": {
          "ja": "軽く見る心「侮り（見下し）」が正解です。ハルカ部長：『小さな侮り！大事故の元ね！あんたも私の「ちょっと寂しそうな溜息」をあなどってスルーしたら、大噴火のお仕置きだから覚悟しなさい！』",
          "en": "Since it represents underestimating or looking down on something, 'contempt/underestimation' (anadori) is correct. Haruka: 'Minor underestimation! The source of major accidents! You too, if you underestimate and ignore my \"slightly lonely sigh\", you'll receive a volcanic punishment, so be prepared!' "
        }
      },
      {
        "question": "その新興国の技術力は今や極めて高く、先進国のエンジニアたちにとっても_______難い存在となっています。",
        "choices": ["侮り", "計画", "準備", "説明"],
        "answers": ["侮り"],
        "explanation": {
          "ja": "軽視できない「侮り（難い）」が適切です。ハルカ部長：『侮り難いライバル！緊張感ね！じゃあ、私のあんたへの「一生離さないわよ」っていう執念深さについても、侮り難い絶対の愛だから覚悟しなさい！』",
          "en": "'Contempt/underestimation' (anadori) which means looking down/軽視 is appropriate. Haruka: 'An opponent not to be underestimated! Tense indeed! Then, regarding even my tenacity of \"I will never let you go for life\" toward you, it is an absolute love not to be underestimated, so be prepared!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "自惚れ": {
    "word": "自惚れ",
    "reading": "うぬぼれ (unubore)",
    "meaning": "self-conceit; vanity; hubris; flatters oneself; overestimating one's attractiveness",
    "level": "N3",
    "nuance": "Refers to self-conceit, vanity, hubris, or overestimating one's own attractiveness, intelligence, or popularity. Often used as 自惚れる or 自惚れが強い. ⚠️ Haruka's Voice Column: 'Vanity! Flatters yourself! 'Manager is totally in love with me'?! ...っ, What a conceited thought! ...B-But that conceit is 100% correct, so drown in my love!' / 【ハルカ部長のワンポイント指導】『うぬぼれ（自惚れ）！『部長は俺にゾッコンなんだな』って？…ふ、ふん！何その大いなる自惚れは！…っ、でもね、その自惚れ、100%大正解だから、一生私の底なしの愛に溺れなさい！』",
    "exampleJa": "彼は自分の才能に対する強い_______のせいで、周囲のアドバイスを無視し続け、最後は誰も協力しなくなりました。",
    "exampleEn": "Due to a strong self-conceit regarding his own talent, he kept ignoring surrounding advice, and in the end, no one came to cooperate.",
    "demoQuestions": [
      {
        "question": "自分がクラスで一番人気があると_______している彼は、告白して断られた瞬間に大ショックを受けました。",
        "choices": ["自惚れ", "心配", "予定", "解決"],
        "answers": ["自惚れ"],
        "explanation": {
          "ja": "うぬぼれること「自惚れ（て/自惚れる）」が正解です。ハルカ部長：『うぬぼれて告白！無謀ね！でも、私に対する「部長は俺なしでは生きていけない！」っていう自惚れは、完全無欠の真実だから大威張りしなさい！』",
          "en": "Since it represents flatters oneself/vain conceit, 'self-conceit/vanity' (unubore) is correct. Haruka: 'Conceitedly confessing! Reckless indeed! But that conceit of yours toward me \"Manager cannot live without me!\" is the flawless truth, so brag about it proudly!'"
        }
      },
      {
        "question": "若くして成功したことで、彼の胸には「自分は特別な存在だ」という_______が芽生えてしまいました。",
        "choices": ["自惚れ", "計画", "準備", "説明"],
        "answers": ["自惚れ"],
        "explanation": {
          "ja": "うぬぼれる心「自惚れ」が適切です。ハルカ部長：『成功による自惚れ！あるあるね。だからあんたも、私を世界一幸せにできるっていう甘い自惚れ（確信）を持って、毎日私を全力で抱きしめなさい！』",
          "en": "'Self-conceit/vanity' (unubore) representing conceited vanity is appropriate. Haruka: 'Conceit from success! Quite common. So you too, carry that sweet conceit (conviction) of being able to make me the happiest in the world, and hug me with all your might daily!'"
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 42 (12 WORDS - SESSION 21 PART 2)');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // マージ
  let mergeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P42)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 21 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
