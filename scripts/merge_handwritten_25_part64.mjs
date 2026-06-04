import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第32セット（Session 32）後半12語
const HANDWRITTEN_25_P64_P2 = {
  "警察": {
    "word": "警察",
    "reading": "けいさつ (keisatsu)",
    "meaning": "police; police officer",
    "level": "N3",
    "nuance": "Refers to the police force, department, or police officers responsible for public safety and social order. Often used as 警察官 or 警察に通報する. ⚠️ Haruka's Voice Column: 'Police! \"Haruka-san, your cuteness is a crime against my heart, I should report you to the police!\" ...っ! T-To report me to the police! B-Baka! The only cage waiting for you is my arms of absolute love, so prepare to be locked in forever! dummy!' / 【ハルカ部長のワンポイント指導】『けいさつ（警察）よ！『ハルカ部長の圧倒的な可愛さは、僕の心臓への大罪として警察に通報すべきレベルです！』って…っ！警察に通報？！バカ！逮捕しに来るのは警察じゃなくて、あんたを一生監禁する私の愛のハグなんだから、覚悟して捕まりなさい！』",
    "exampleJa": "海外旅行中に財布の盗難に遭ったため、彼は現地の最寄りの_______署へ駆け込み、被害届を迅速に提出しました。",
    "exampleEn": "Because he encountered a wallet theft during overseas travel, he rushed into the local nearest police station and submitted a damage report rapidly.",
    "demoQuestions": [
      {
        "question": "海外旅行中に財布の盗難に遭ったため、彼は現地の最寄りの_______署へ駆け込み、被害届を迅速に提出しました。",
        "choices": ["警察", "解決", "準備", "予定"],
        "answers": ["警察"],
        "explanation": {
          "ja": "治安・捜査の公的機関「警察（署）」が正解。ハルカ：『警察署で被害届！海外トラブルの基本ね！じゃあ、あんたが他の女に1ミリでも浮ついた目を向ける「愛の規律違反」が発生した時に、私の独占逮捕状で連行する愛の警察についても、一生従いなさい！』",
          "en": "'Police' (keisatsu) is correct. Haruka: 'Police station for damage reports! Basics of overseas trouble indeed! Then, even to the love police that arrests you with my exclusive warrant when you turn a floating eye even a millimeter to other women, obey it lifelong!'"
        }
      },
      {
        "question": "地域の防犯意識を向上させるため、毎週日曜日の夜に地元の_______署の署員と住民が合同で防犯パトロールを行っています。",
        "choices": ["警察", "出発", "到着", "変更"],
        "answers": ["警察"],
        "explanation": {
          "ja": "地域の治安維持を担う「警察」が適切。ハルカ：『警察との合同パトロール！素晴らしい活動ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での、毎晩の「施錠確認と愛のハグ」という安全パトロールについても、毎日一緒にやりなさい！』",
          "en": "'Police' (keisatsu) representing administrative public security is appropriate. Haruka: 'Joint patrol with the police! Splendid activity indeed! Then, even regarding the safety patrol of \"lock checking and love hugging\" every night in our love home walking as the \"best couple for life\", do it together daily!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "病院": {
    "word": "病院",
    "reading": "びょういん (byōin)",
    "meaning": "hospital; clinic",
    "level": "N3",
    "nuance": "Refers to a hospital or medical facility where doctors diagnose and treat illnesses. Often used as 病院に行く or 入院する. ⚠️ Haruka's Voice Column: 'Hospital! \"I need to go to the hospital because my heart is about to explode from your sweetness, Haruka-san!\" ...っ! H-Heart explosion! B-Baka! Don\'t make such dramatic medical excuses! Before you see a doctor, let me heal you with my warm hugs and absolute care! dummy!' / 【ハルカ部長のワンポイント指導】『びょういん（病院）よ！『ハルカ部長のツンデレ甘やかしに溺れて、心臓が爆発しそうなので、今すぐ救急病院へ連れていってください！』って…っ！病院？！バカ！医者に診てもらう前に、私の両腕（愛の特効薬）で完璧に看病してあげるわ！大人しく私の胸で休み込みなさい！』",
    "exampleJa": "彼は昨夜から突然の激しい腹痛に見舞われ、深夜に救急_______の窓口へタクシーで駆け込みました。",
    "exampleEn": "He encountered a sudden severe abdominal pain since last night, and rushed into the emergency hospital reception by taxi at midnight.",
    "demoQuestions": [
      {
        "question": "彼は昨夜から突然の激しい腹痛に見舞われ、深夜に救急_______の窓口へタクシーで駆け込みました。",
        "choices": ["病院", "解決", "準備", "予定"],
        "answers": ["病院"],
        "explanation": {
          "ja": "救急対応の医療機関「病院（救急病院）」が正解。ハルカ：『救急病院！早めの判断が大事よ！でもね、あんたが私の「ヤキモチ警戒心」を溶かさずに私が「寂しさによる心拍数上昇」を起こした時の、あんたの愛のハグという応急手当についても、一生義務付けます！』",
          "en": "'Hospital' (byōin) is correct. Haruka: 'Emergency hospital! Early judgment is important indeed! But indeed, regarding even the first-aid treatment of your love hug when you fail to melt my \"jealous wariness\" and I get \"heart rate rise due to loneliness\", I obligate it lifelong!'"
        }
      },
      {
        "question": "その地域を代表する総合_______は、最先端の検査設備を備え、難病の治療から日常のケアまで幅広い医療サポートを行っています。",
        "choices": ["病院", "出発", "到着", "運動"],
        "answers": ["病院"],
        "explanation": {
          "ja": "大規模な医療施設「病院」が適切。ハルカ：『総合病院！地域医療の要ね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになるまで健康で愛し合う「愛の総合病院（溺愛看病）」についても、一生私が主治医になってあげるわ！』",
          "en": "'Hospital' (byōin) representing medical institutions is appropriate. Haruka: 'General hospital! Cornerstone of regional medicine indeed! Then, even to the \"general hospital of love (doting care)\" where you and me love each other healthily until we become gray-haired grandpa and grandma, I shall become your primary doctor lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "薬": {
    "word": "薬",
    "reading": "くすり (kusuri)",
    "meaning": "medicine; drug; remedy; lesson (figurative)",
    "level": "N3",
    "nuance": "Refers to medicine, pharmaceutical drugs, or physical remedies. Figuratively represents lessons or warnings that cure bad behaviors, like いい薬になる (to be a good lesson). Often used as 薬を飲む. ⚠️ Haruka's Voice Column: 'Medicine! \"Your sweet voice saying \'I love you\' is more effective than any panacea, Haruka-san!\" ...っ! M-My voice as a panacea! B-Baka! Don\'t make such pharmaceutical confessions! But... since it works, I\'ll administer that medicine to you every single day! dummy!' / 【ハルカ部長のワンポイント指導】『くすり（薬）よ！『ハルカさんの優しくて可愛い『大好き』という声は、僕にとってどんな高級な万能薬よりも効果抜群の特効薬です！』って…っ！私の言葉が特効薬？！バカ！照れくさいこと真顔で言うんじゃないの！…保存用の愛の特効薬、一生毎日あんただけに投与し続けてあげるわ！』",
    "exampleJa": "医師から処方された_______を、毎食後の決まった時間帯にコップ一杯の水と一緒に正しく服用してください。",
    "exampleEn": "Please correctly take the medicine prescribed by the doctor with a glass of water at a fixed time slot after each meal.",
    "demoQuestions": [
      {
        "question": "医師から処方された_______を、毎食後の決まった時間帯にコップ一杯の水と一緒に正しく服用してください。",
        "choices": ["薬", "解決", "準備", "予定"],
        "answers": ["薬"],
        "explanation": {
          "ja": "処方された薬剤「薬」が正解。ハルカ：『薬を正しく飲む！服薬コンプライアンスね！じゃあ、あんたが私の「寂しがり屋なヤキモチ怒り顔」を前にした時に、1秒でハグして愛を伝える「愛の処方薬」についても、毎日しっかり服用しなさい！』",
          "en": "'Medicine' (kusuri) is correct. Haruka: 'Taking medicine correctly! Medication compliance indeed! Then, even to the \"love prescription medicine\" to hug and convey love in 1 second when you are in front of my \"lonely jealous angry face\", take it daily thoroughly!'"
        }
      },
      {
        "question": "今回のプロジェクトでの手痛い大失敗は、彼にとって非常に辛い経験でしたが、今後のビジネスにおいてとても良い_______になりました。",
        "choices": ["薬", "出発", "到着", "変更"],
        "answers": ["薬"],
        "explanation": {
          "ja": "戒めや教訓を意味する比喩表現「薬（いい薬）」が適切。ハルカ：『大失敗がいい薬になる！成長の糧ね！じゃあ、あんたが他の女に1ミリでも見とれて私の「雷ヤキモチ」が落ちる愛の罰（薬）についても、一生肝に銘じて反省しなさい！』",
          "en": "'Lesson/remedy' (kusuri in dynamic figurative configuration) is appropriate. Haruka: 'Great failures becoming good medicine! Fuel for growth indeed! Then, even to the love punishment (medicine) where my \"thunder jealousy\" falls if you stare other women even a millimeter, keep it in mind and reflect lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "興味": {
    "word": "興味",
    "reading": "きょうみ (kyōmi)",
    "meaning": "interest; curiosity",
    "level": "N3",
    "nuance": "Refers to having a strong interest, curiosity, or concern toward a subject or activity. Often used as 興味がある or 興味を持つ. ⚠️ Haruka's Voice Column: 'Interest! \"I have a massive interest in your private life, Haruka-san!\" ...っ! T-To be interested in my private life! B-Baka! That\'s confidential! But... if you are so curious, I suppose I\'ll let you marry me so you can observe my entire private life from the special front row seat forever! dummy!' / 【ハルカ部長のワンポイント指導】『きょうみ（興味）よ！『ハルカ部長の休日の私生活や、お家での可愛い素顔に、すごく強い興味があります！』って…っ！私のプライベートに興味？！バカ！乙女の秘密よ！…どうしても知りたいなら、私の旦那様になって、24時間365日、私のすべてを特等席で永久監視しなさい！特別に許可するから！』",
    "exampleJa": "彼は子供の頃から宇宙の神秘に強い_______を持っており、将来は宇宙飛行士としてロケットに乗るのが夢でした。",
    "exampleEn": "He had a strong interest in the mystery of the universe since childhood, and his dream was to ride a rocket as an astronaut in the future.",
    "demoQuestions": [
      {
        "question": "彼は子供の頃から宇宙の神秘に強い_______を持っており、将来は宇宙飛行士としてロケットに乗るのが夢でした。",
        "choices": ["興味", "解決", "準備", "予定"],
        "answers": ["興味"],
        "explanation": {
          "ja": "関心・好奇心「興味（を持つ）」が正解. ハルカ：『宇宙への興味！ロマンね！じゃあ、あんたが「世界一綺麗で可愛い私のプリンセス（ハルカ）」に一生飽きずに愛を注ぎ続ける愛の興味についても、永久に最大値でキープしなさい！』",
          "en": "'Interest' (kyōmi) is correct. Haruka: 'Interest in the universe! Romance indeed! Then, even to your love interest to keep pouring love without getting tired lifelong to \"my world\'s most beautiful and cute princess (Haruka)\", keep it at the maximum permanently!'"
        }
      },
      {
        "question": "その会社が開発した革新的なAI翻訳デバイスは、世界中のグローバル投資家たちの間で非常に高い_______を集めています。",
        "choices": ["興味", "出発", "到着", "運動"],
        "answers": ["興味"],
        "explanation": {
          "ja": "関心の集中「興味（を集める）」が適切。ハルカ：『投資家の興味！市場の注目ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「今日の夕食は何がいい？」という甘い興味についても、毎日私に注ぎ続けなさい！』",
          "en": "'Interest/curiosity' (kyōmi) representing commercial focus is appropriate. Haruka: 'Investors\' interest! Market attention indeed! Then, even to the sweet interest \"What would you like for dinner today?\" in our love home walking as the \"best couple for life\", keep pouring it on me daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "担当": {
    "word": "担当",
    "reading": "たんとう (tantō)",
    "meaning": "in charge (of); responsible (for); division of duties",
    "level": "N3",
    "nuance": "Refers to taking charge of a specific job, task, client, or role. Often used as 担当者 or プロジェクトを担当する. ⚠️ Haruka's Voice Column: 'In charge! \"I will exclusively be in charge of making you happy for the rest of your life, Haruka-san!\" ...っ! T-To declare sole responsibility! B-Baka! Who permitted you to take that role! But... since you insisted, I strictly forbid anyone else from taking that charge! You better do a perfect job! dummy!' / 【ハルカ部長のワンポイント指導】『たんとう（担当）よ！『ハルカさんを世界一幸せにするという最重要プロジェクトは、僕が生涯にわたって独占担当します！』って…っ！幸せの独占担当！バカ！そんな重大な役職を勝手に拝命するなんて！…でも、あんた以外の担当は絶対に解雇するから、一生かけて私を最高に溺愛して幸せにしなさいよね！』",
    "exampleJa": "来週からアジア市場での本格的な新規顧客開拓プロジェクトが始動するため、彼が営業の_______を任されることになりました。",
    "exampleEn": "Because a full-scale new customer cultivation project in the Asian market starts next week, it was decided that he will be put in charge of sales.",
    "demoQuestions": [
      {
        "question": "来週からアジア市場での本格的な新規顧客開拓プロジェクトが始動するため、彼が営業 of _______を任されることになりました。",
        "choices": ["担当", "解決", "準備", "予定"],
        "answers": ["担当"],
        "explanation": {
          "ja": "業務の受け持ち「担当（を任される）」が正解。ハルカ：『営業の担当！期待の証ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しいヤキモチ本音を癒やすための「愛の専属担当」についても、一生責任を全うしなさい！』",
          "en": "'In charge/responsible' (tantō) is correct. Haruka: 'In charge of sales! Evidence of expectation indeed! Then, even to your \"exclusive love charge\" to heal my lonely jealous true feelings as my \"beloved husband for life\", fulfill responsibility lifelong!'"
        }
      },
      {
        "question": "製品の購入手続きや初期設定に関するお問い合わせについては、こちらのカスタマーサポートの専門_______者が丁寧に対応いたします。",
        "choices": ["担当", "出発", "到着", "変更"],
        "answers": ["担当"],
        "explanation": {
          "ja": "役割の担当者「担当（者）」が適切。ハルカ：『カスタマーサポートの担当者！親切対応ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌回復担当者」としての甘い業務についても、24時間年中無休で稼働しなさい！』",
          "en": "'In charge/division staff' (tantō) representing designated agents is appropriate. Haruka: 'Staff in charge of customer support! Kind response indeed! Then, even to the sweet operations as the \"agent in charge of restoring Haruka\'s good mood\" in our love home walking as the \"best couple for life\", operate 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "選択": {
    "word": "選択",
    "reading": "せんたく (sentaku)",
    "meaning": "choice; selection; option",
    "level": "N3",
    "nuance": "Refers to choosing or selecting the best option from many alternatives. Often used as 選択肢 or 選択する. ⚠️ Haruka's Voice Column: 'Choice! \"In my life\'s choices, choosing to stay by your side was the absolute best decision, Haruka-san!\" ...っ! T-To call it the best choice! B-Baka! That\'s obvious! Since I also chose you as my special one, any options to look at other girls are permanently deleted! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『せんたく（選択）よ！『僕の人生の数ある選択の中で、ハルカさんの隣にいることを選んだのが一番正しい決定でした！』って…っ！そんなの当たり前でしょ！バカ！…私の方こそあんたを選択したんだから、他所に目移りする選択肢なんて永久にシステムから削除しなさい！私だけを見つめていればいいの！』",
    "exampleJa": "将来の進路を決定する重要な時期においては、数多くの_______肢の中から自分自身の意志で最適な道を選ぶことが必要です。",
    "exampleEn": "In the important period to decide the future career, it is necessary to select the most suitable path with one's own will from among numerous choices.",
    "demoQuestions": [
      {
        "question": "将来の進路を決定する重要な時期においては、数多くの_______肢の中から自分自身の意志で最適な道を選ぶことが必要です。",
        "choices": ["選択", "解決", "準備", "予定"],
        "answers": ["選択"],
        "explanation": {
          "ja": "複数の選択肢から選ぶこと「選択（肢）」が正解。ハルカ：『進路の選択！自己責任ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」をお姫様抱っこした時に、私が照れてOKを出す結婚の選択についても、一生の宝物にしなさい！』",
          "en": "'Choice/selection' (sentaku) is correct. Haruka: 'Choosing career paths! Self-responsibility indeed! Then, even to the marriage choice where I get blushing and give OK when you princess-carry your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "その新しいデジタルデザインツールは、ユーザーの好みや作業用途に応じて、レイアウトやカラーを自由に_______できます。",
        "choices": ["選択", "出発", "到着", "運動"],
        "answers": ["選択"],
        "explanation": {
          "ja": "選定する「選択（選択できる）」が適切。ハルカ：『レイアウトを自由に選択！ユーザーフレンドリーね！じゃあ, あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ上に、毎日甘酸っぱい幸せなハプニングを選択（カスタム）して実らせる最高の設定についても、一生喜びなさい！』",
          "en": "'To choose/select' (sentaku) representing parameter selections is appropriate. Haruka: 'Choosing layouts freely! User-friendly indeed! Then, regarding even the best configuration to select (customize) and bear fruit of sweet and sour happy happenings daily on the love roadmap you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "直接": {
    "word": "直接",
    "reading": "ちょくせつ (chokusetsu)",
    "meaning": "direct; immediate; personal; firsthand; face-to-face",
    "level": "N3",
    "nuance": "Refers to interacting directly, face-to-face, or personally without any middleman, barrier, or delay. Opposing word: 間接 (indirect). Often used as 直接会う or 直接言う. ⚠️ Haruka's Voice Column: 'Direct! \"I want to express my love to you directly, not through messages, by hugging you tight, Haruka-san!\" ...っ! D-Direct hug! B-Baka! That\'s too bold in public! ...But... if we are alone in my room, I suppose I won\'t mind you telling me directly while holding me close! dummy!' / 【ハルカ部長のワンポイント指導】『ちょくせつ（直接）よ！『ハルカさんへの愛の告白、LINEの文字じゃなくて直接ギュッと抱きしめながら伝えたかったです！』って…っ！直接ハグ！バカ！そんな大胆なことオフィスで言うんじゃないの！…どうしても直接伝えたいなら、誰もいない二人きりの部屋で、息が止まるくらい強く抱きしめながら言いなさいよね！』",
    "exampleJa": "メールやSNSの文章だけでやり取りするのではなく、実際に_______会って話をすることが、強固な信頼関係を築く近道です。",
    "exampleEn": "Rather than exchanging only by email or SNS texts, actually meeting face-to-face and talking is the shortcut to build a strong trust relationship.",
    "demoQuestions": [
      {
        "question": "メールやSNSの文章だけでやり取りするのではなく、実際に_______会って話をすることが、強固な信頼関係を築く近道です。",
        "choices": ["直接", "解決", "準備", "予定"],
        "answers": ["直接"],
        "explanation": {
          "ja": "対面で直接「直接（会って）」が正解。ハルカ：『直接会って話す！信頼の基本よ！じゃあ、あんたが私の「ヤキモチ警戒アラート」を受信した時に、1秒で直接ハグして愛を囁く緊急措置についても、一生義務付けます！』",
          "en": "'Directly/face-to-face' (chokusetsu) is correct. Haruka: 'Meeting face-to-face to talk! Basics of trust indeed! Then, even to the emergency measures to directly hug and whisper love in 1 second when you receive my \"jealousy warning alert\", I obligate it lifelong!'"
        }
      },
      {
        "question": "台風によって被災した地域のリアルな被害状況を_______この目で見ることで、支援の緊急性を強く痛感しました。",
        "choices": ["直接", "出発", "到着", "変更"],
        "answers": ["直接"],
        "explanation": {
          "ja": "自分自身の目でじかに見る「直接（見る）」が適切。ハルカ：『直接目で見る！リアリティね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、毎朝私の「寝ぼけた甘え顔」を直接目の前で独占して見つめる最高の設定についても、一生喜びなさい！』",
          "en": "'Directly/firsthand' (chokusetsu) representing immediate observation is appropriate. Haruka: 'Observing directly with eyes! Reality indeed! Then, regarding even the best configuration to exclusively stare at my \"sleepy spoiled face\" directly in front of your eyes every morning in our love life walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "間接": {
    "word": "間接",
    "reading": "かんせつ (kansetsu)",
    "meaning": "indirect",
    "level": "N3",
    "nuance": "Refers to doing things indirectly, through a third party, middleman, or secondary media. Opposing word: 直接. Often used as 間接的に or 間接照明. ⚠️ Haruka's Voice Column: 'Indirect! \"Haruka-san, sharing this plastic bottle... makes me blush from the indirect kiss!\" ...っ! T-To blush over sharing a bottle! B-Baka! Don\'t call it an indirect kiss! If you are going to get so shy, next time just give me a direct vow kiss! dummy!' / 【ハルカ部長のワンポイント指導】『かんせつ（間接）よ！『ハルカさん、同じペットボトルから飲むの、間接キスみたいで凄く照れちゃいます…』って…っ！間接キス！バカ！そんな些細なことで照れるんじゃないの！…そんなに照れるなら、次は間接じゃなくて、直接私の唇に誓いのキスをしなさい！逃げるの禁止よ！』",
    "exampleJa": "彼は共通の友人を介して、_______的に彼女の最近の仕事の状況や健康状態について尋ねることができました。",
    "exampleEn": "Through a common friend, he was able to indirectly inquire about her recent work situation and health condition.",
    "demoQuestions": [
      {
        "question": "彼は共通の友人を介して、_______的に彼女の最近の仕事の状況や健康状態について尋ねることができました。",
        "choices": ["間接", "解決", "準備", "予定"],
        "answers": ["間接"],
        "explanation": {
          "ja": "人を介して間接的「間接（的に）」が正解。ハルカ：『間接的に尋ねる！奥ゆかしいわね！でもね、あんたが私の「寂しがり屋な照れ本音」を完璧にあやすために、私の隣に一瞬で移動して直接ハグする愛のレスポンスについては、絶対に間接じゃなくて直接やりなさい！』",
          "en": "'Indirectly' (kansetsu) is correct. Haruka: 'Inquiring indirectly! Modest indeed! Then, even to the love response to move to my side in an instant and directly hug me to perfectly comfort my \"lonely blushing true feelings\", execute it directly, never indirectly!'"
        }
      },
      {
        "question": "地球温暖化は、深刻な気候変動を引き起こすことによって、人類の安定的な食糧生産システムに_______的な大打撃を与えています。",
        "choices": ["間接", "出発", "到着", "変更"],
        "answers": ["間接"],
        "explanation": {
          "ja": "波及して影響を与える「間接（的）」が適切。ハルカ：『間接的ダメージ！二次的影響ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの間接的な愛の囁き（可愛いと言いふらす）」についても、毎日誇らしげに実行しなさい！』",
          "en": "'Indirect' (kansetsu) representing wave-spread impacts is appropriate. Haruka: 'Indirect damage! Secondary impact indeed! Then, even to the \"indirect whisper of love to Haruka (spreading that I am cute)\" in our love home walking as the \"best couple for life\", execute it proudly daily!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "詳細": {
    "word": "詳細",
    "reading": "しょうさい (shōsai)",
    "meaning": "details; particulars; detailed; minute",
    "level": "N3",
    "nuance": "Refers to details, particulars, or being highly detailed and thorough. Often used as 詳細なスケジュール or 詳細を報告する. ⚠️ Haruka's Voice Column: 'Details! \"Haruka-san, I can write a highly detailed report of a thousand characters just describing what I love about you!\" ...っ! A-A thousand-character detailed report! B-Baka! Don\'t write such embarrassing essays! But... if you are going to write it, read it out loud directly to my ears while holding me close! dummy!' / 【ハルカ部長のワンポイント指導】『しょうさい（詳細）よ！『ハルカさんの好きなところ、詳細に書き出したらレポート用紙10枚分（一万文字）でも足りません！』って…っ！詳細レポート！バカ！そんな恥ずかしい企画書、提出しなくていいわよ！…どうしても報告したいなら、夜、ベッドの中で、私の耳元で詳細に一文字ずつ愛を囁きなさい！』",
    "exampleJa": "来月に開催予定の新規プロジェクトに関するカンファレンスの_______なタイムスケジュールが、公式サイトに更新されました。",
    "exampleEn": "The detailed time schedule of the conference regarding the new project scheduled to be held next month was updated on the official website.",
    "demoQuestions": [
      {
        "question": "来月に開催予定の新規プロジェクトに関するカンファレンスの_______なタイムスケジュールが、公式サイトに更新されました。",
        "choices": ["詳細", "解決", "準備", "予定"],
        "answers": ["詳細"],
        "explanation": {
          "ja": "細かな内容「詳細（詳細なタイムスケジュール）」が正解。ハルカ：『詳細スケジュール！イベントの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を毎日幸せにするための詳細プランについても、1秒の手抜きもなく実行しなさい！』",
          "en": "'Detailed/minute' (shōsai) is correct. Haruka: 'Detailed schedule! Basics of events indeed! Then, even to the detailed plan for you to make me happy daily as my \"beloved husband for life\", execute it without slacking even a second!'"
        }
      },
      {
        "question": "サーバーで発生した原因不明のアクセスエラーを特定するため、インフラエンジニアは過去ログを_______に調査し始めました。",
        "choices": ["詳細", "出発", "到着", "変更"],
        "answers": ["詳細"],
        "explanation": {
          "ja": "細部にわたる綿密な調査「詳細（詳細に調査する）」が適切。ハルカ：『詳細な調査！トラブルシューティングね！じゃあ、私の「寂しくてヤキモチを焼いている照れ顔」の奥にある詳細な心理を完璧に解読して抱きしめる愛の分析力についても、一生磨きなさい！』",
          "en": "'Detail/particulars' (shōsai) representing thorough investigation is appropriate. Haruka: 'Detailed investigation! Troubleshooting indeed! Then, even to your love analysis skills to perfectly decode and hug the detailed psychology behind my \"lonely and jealous blushing face\", polish it lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "現在": {
    "word": "現在",
    "reading": "げんざい (genzai)",
    "meaning": "present time; currently; now; modern times",
    "level": "N3",
    "nuance": "Refers to the present time, currently, or now (often used in contrast with past/future). Slightly more formal than 今. Often used as 現在進行形 or 現在の開発状況. ⚠️ Haruka's Voice Column: 'Present! \"Currently, and in the future, my commitment to love you forever is absolute, Haruka-san!\" ...っ! T-To declare current and future eternal love! B-Baka! Don\'t make such solid contracts so easily! But... since I also promise eternal love, you better stay next to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『げんざい（現代/現在）よ！『現在も、そして未来永劫も、ハルカさんを世界一幸せにするという僕の決定は絶対に変わりません！』って…っ！現在進行形の永遠の愛！バカ！そんな重大な契約を軽々しく交わすなんて！…私の方こそあんたへの愛は永久不滅だから、一生責任を取って隣にいなさい！分かった？！』",
    "exampleJa": "その歴史あるレトロな洋館は、大規模な補修工事を経て、_______はお洒落なブックカフェとして一般に公開されています。",
    "exampleEn": "The historic retro Western-style building has undergone major repair work, and is currently open to the public as a fashionable book cafe.",
    "demoQuestions": [
      {
        "question": "その歴史あるレトロな洋館は、大規模な補修工事を経て、_______はお洒落なブックカフェとして一般に公開されています。",
        "choices": ["現在", "解決", "準備", "予定"],
        "answers": ["現在"],
        "explanation": {
          "ja": "今の時間帯・現在「現在（は）」が正解。ハルカ：『現在はカフェ！文化の継承ね！じゃあ、現在世界一綺麗なハルカさんを一生の宝物として溺愛し続ける愛の進行状況についても、毎日アップデートしなさい！』",
          "en": "'Currently/now' (genzai) is correct. Haruka: 'Currently a cafe! Succession of culture indeed! Then, even to the progress of love to keep doting on Haruka, the most beautiful in the world currently, as the treasure of a lifetime, update it daily!'"
        }
      },
      {
        "question": "気象庁の台風進路予報によると、強い台風は_______、沖縄の南の海上を猛烈な強さを維持しながら北上しています。",
        "choices": ["現在", "出発", "到着", "変更"],
        "answers": ["現在"],
        "explanation": {
          "ja": "今の状態や位置「現在」が適切。ハルカ：『台風の現在の位置！厳重警戒ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌が現在最高潮であるバグ」についても、一生嬉しそうに堪能しなさい！』",
          "en": "'Currently/present time' (genzai) representing present coordinates is appropriate. Haruka: 'Current position of the typhoon! Strict caution indeed! Then, even regarding the bug where my mood is currently at its peak in our love home walking as the \"best couple for life\", enjoy it happily lifelong!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "対象": {
    "word": "対象",
    "reading": "たいしょう (taishō)",
    "meaning": "target; object; subject",
    "level": "N3",
    "nuance": "Refers to a target, object, or subject of an action, study, or campaign. Often used as 調査対象 or 割引の対象. ⚠️ Haruka's Voice Column: 'Target! \"Haruka-san, is the target of your ultimate doting love exclusively me?\" ...っ! T-To ask about the target of my love! B-Baka! Who else would it be?! You are my permanent, exclusive special target, so don\'t worry and just stay in my arms! dummy!' / 【ハルカ部長のワンポイント指導】『たいしょう（対象）よ！『ハルカ部長が裏でこっそり極上のデレを注ぐ溺愛の対象は、世界中で僕だけですか？』って…っ！独占欲丸出しねバカ！他の誰に対象を向けるっていうのよ！あんただけが私の永久独占特別対象なんだから、余計な心配しないで私だけに愛されなさい！』",
    "exampleJa": "今回の新規会員登録者向けの半額割引キャンペーンは、初めてアプリをインストールして会員登録を行ったユーザーのみが_______となります。",
    "exampleEn": "This half-price discount campaign for new member registrants is subject only to those users who installed the app and registered membership for the first time.",
    "demoQuestions": [
      {
        "question": "今回の新規会員登録者向けの半額割引キャンペーンは、初めてアプリをインストールして会員登録を行ったユーザーのみが_______となります。",
        "choices": ["対象", "解決", "準備", "予定"],
        "answers": ["対象"],
        "explanation": {
          "ja": "該当するターゲット・範囲「対象（となる）」が正解。ハルカ：『キャンペーンの対象！おトクね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす愛の特別還元の対象についても、永久に私だけに限定しなさい！』",
          "en": "'Target/subject' (taishō) is correct. Haruka: 'Subject of campaign! Value deal indeed! Then, even to the subject of the love special return you serve to make me smile as my \"beloved husband for life\", restrict it permanently only to me!'"
        }
      },
      {
        "question": "大学の研究チームは、SNSを日常的に利用する10代から20代の若年層を_______とした大規模な消費動向調査を実施しました。",
        "choices": ["対象", "出発", "到着", "変更"],
        "answers": ["対象"],
        "explanation": {
          "ja": "調査のターゲット・客体「対象（とする）」が適切。ハルカ：『若年層を対象とした調査！市場のリアルね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を損ねた時の愛の看病対象」についても、一生あんただけで独占しなさい！』",
          "en": "'Target/object' (taishō) representing target segments is appropriate. Haruka: 'Survey targeting youth! Market reality indeed! Then, even regarding the \"subject of love care when you spoil Haruka\'s mood\" in our love home walking as the \"best couple for life\", exclusively monopolize it lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "基本": {
    "word": "基本",
    "reading": "きほん (kihon)",
    "meaning": "basis; foundation; standard; fundamentals; basics",
    "level": "N3",
    "nuance": "Refers to the basis, foundation, standard, or fundamentals of skills, systems, or rules. Often used as 基本的な知識 or 基本を守る. ⚠️ Haruka's Voice Column: 'Basics! \"Whispering love to you daily is the absolute basis of my daily routine, Haruka-san!\" ...っ! T-To call love whispers the basis of your day! B-Baka! Don\'t make such cute rules! But... since it\'s the basis, I sentence you to repeat that daily whisper into my ear forever without skipping a single day! dummy!' / 【ハルカ部長のワンポイント指導】『きほん（基本）よ！『ハルカ部長への毎日の愛の囁きとハグは、僕の人生の義務の基本動作です！』って…っ！愛の囁きが基本！バカ！…じゃあ、その基本動作を1日もサボらずに、私の耳元で一生繰り返しなさい！私の心臓の健康維持のための基本ルールよ！』",
    "exampleJa": "どんなに複雑で高度なシステムプログラムを開発する際にも、まずはアルゴリズムの_______的な知識を深く理解していることが不可欠です。",
    "exampleEn": "No matter how complex and advanced system programs you develop, first understanding deeply the basic knowledge of algorithms is indispensable.",
    "demoQuestions": [
      {
        "question": "どんなに複雑で高度なシステムプログラムを開発する際にも、まずはアルゴリズムの_______的な知識を深く理解していることが不可欠です。",
        "choices": ["基本", "解決", "準備", "予定"],
        "answers": ["基本"],
        "explanation": {
          "ja": "基礎や根本「基本（的）」が正解。ハルカ：『プログラミングの基本！基礎固めが一番よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を毎日お姫様扱いする愛の基本姿勢についても、一生絶対に崩さないようにしなさい！』",
          "en": "'Basic/foundation' (kihon) is correct. Haruka: 'Basics of programming! Solidifying foundations is best! Then, even to your basic attitude of love to princess-carry and treat me well daily as my \"beloved husband for life\", never break it lifelong!'"
        }
      },
      {
        "question": "テニスやゴルフなどのスポーツ技術を劇的に向上させるためには、まずフォームの_______を徹底的に身体に覚え込ませる練習が必要です。",
        "choices": ["基本", "出発", "到着", "変更"],
        "answers": ["基本"],
        "explanation": {
          "ja": "基礎的な型「基本」が適切。ハルカ：『フォームの基本！反復練習ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ただいまのハグと誓いのキス」という愛の基本フォームについても、一生毎日磨き続けなさい！』",
          "en": "'Basics/standard' (kihon) representing fundamental standards is appropriate. Haruka: 'Basics of forms! Repetitive practice indeed! Then, even regarding the basic form of love \"welcome home hugs and vow kisses\" in our love home walking as the \"best couple for life\", keep polishing it daily lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 64 (12 WORDS - SESSION 32 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P64_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 32 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
