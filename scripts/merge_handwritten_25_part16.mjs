import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ200語（累計）の第8セット（Session 8）後半12語
const HANDWRITTEN_25_P16 = {
  "部下": {
    "word": "部下",
    "reading": "ぶか (buka)",
    "meaning": "subordinate; underling",
    "level": "N3",
    "nuance": "Refers to a subordinate or junior staff member in a company or organization. Contrast with 上司 (superior/boss). ⚠️ Haruka's Voice Column: 'A subordinate's job? Yes, supporting me is your duty! ...B-But actually, having you as my subordinate makes me feel so incredibly safe. Thank you for always working hard... Hey! Forget I said that!' / 【ハルカ部長のワンポイント指導】『部下としての役目ね！私を全力で支えるのがあんたの義務よ！...っ、でもね、あんたが私の部下になってくれて、実はものすごく安心してるんだから。いつもありがとう…って、何真に受けてるのよバカ！忘れて！』",
    "exampleJa": "彼は、部下たちの意見をよく聞いてくれる素晴らしいリーダーです。",
    "exampleEn": "He is a wonderful leader who listens well to his subordinates' opinions.",
    "demoQuestions": [
      {
        "question": "管理職の最も重要な役割の一つは、_______を育成することです。",
        "choices": ["部下", "予定", "結果", "関係"],
        "answers": ["部下"],
        "explanation": {
          "ja": "管理職が指導育成する対象である「部下」が正解です。ハルカ部長：『部下の育成！私がこれだけあんたを熱心にツンデレ指導（育成）してるんだから、早く一人前の「私の男」になりなさい！』",
          "en": "Since it represents the targets that managerial staff guide and cultivate, 'subordinate' (buka) is correct. Haruka: 'Cultivating subordinates! Since I am training (cultivating) you so passionately with my tsundere style, quickly become a full-fledged \"my man\"!'"
        }
      },
      {
        "question": "彼は_______のミスを自分の責任として引き受け、上層部に報告しました。",
        "choices": ["部下", "計画", "準備", "説明"],
        "answers": ["部下"],
        "explanation": {
          "ja": "マネージャーが責任を負う対象「部下（のミス）」が適切です。ハルカ部長：『部下のミスを庇う上司！格好いいわね！私もあんたがどんな大失敗をしても、一生かけて庇ってあげるからね！』",
          "en": "'Subordinate' (buka) who a manager takes responsibility for is appropriate. Haruka: 'A boss shielding their subordinate's mistake! Cool! No matter what huge failure you make, I will shield and protect you for the rest of my life!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "出世": {
    "word": "出世",
    "reading": "しゅっせ (shusse)",
    "meaning": "promotion; career success; climbing the corporate ladder",
    "level": "N3",
    "nuance": "Refers to promotion, rising in social status, or achieving great success in one's career. Can be used with する as a verb (出世する). ⚠️ Haruka's Voice Column: 'Want a promotion? ...If you want to climb the ladder and become a successful leader, you must first prove that you can protect me forever! That is the ultimate promotion requirement!' / 【ハルカ部長のワンポイント指導】『出世したいの？...もし出世して出世頭になりたいなら、まずは私を一生守り抜ける強さと覚悟があることを証明しなさい！それが私の部下の出世条件よ！』",
    "exampleJa": "彼は同期の中で最も早く出世し、若くして部長になりました。",
    "exampleEn": "He climbed the corporate ladder fastest among his peers and became a manager at a young age.",
    "demoQuestions": [
      {
        "question": "努力と才能があれば、学歴に関係なく_______できる会社です。",
        "choices": ["出世", "予定", "結果", "原因"],
        "answers": ["出世"],
        "explanation": {
          "ja": "仕事で成果を上げ地位を高める「出世（できる）」が正解です。ハルカ部長：『実力主義の出世ね！でも、私の心の中でのあんたの地位は、とっくに最上級に「出世（昇進）」してるのよ！』",
          "en": "Since it refers to achieving results at work and raising one's position, 'promotion/success' (shusse) is correct. Haruka: 'Merit-based promotion! But you know, your position inside my heart has long since promoted (risen) to the absolute highest tier!'"
        }
      },
      {
        "question": "彼は_______欲が強く、そのためには同僚を裏切ることも辞辞しませんでした。",
        "choices": ["出世", "計画", "準備", "説明"],
        "answers": ["出世"],
        "explanation": {
          "ja": "出世したいという強い欲望を示す複合語「出世欲」が正解です。ハルカ部長：『出世欲に目が眩むのはダメ！それより私に対する「独占欲」を強く持ちなさい！他の女に渡さないんだからね！』",
          "en": "The compound word representing a strong desire to succeed, 'ambition for promotion' (shusseyoku), is correct. Haruka: 'Blinded by career ambition is bad! Rather, hold a strong \"desire for monopoly\" over me! I won't hand you over to any other girl!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "贅沢": {
    "word": "贅沢",
    "reading": "ぜいたく (zeitaku)",
    "meaning": "luxury; extravagance",
    "level": "N3",
    "nuance": "Refers to luxury, extravagance, or spending more money/time than necessary. Can be used as a Na-adjective or a noun. ⚠️ Haruka's Voice Column: 'Such luxury! ...Spending time alone with me on a weekend is the ultimate luxury in this entire universe, you know! Don't you dare take it for granted!' / 【ハルカ部長のワンポイント指導】『なんて贅沢な時間！...週末に私とこうして二人きりでお茶をして過ごせるなんて、あんたにとっては一生に一度の究極の贅沢なんだからね！ありがたく思いなさい！』",
    "exampleJa": "たまには高級レストランで_______なディナーを楽しむのも悪くありません。",
    "exampleEn": "Once in a while, it's not bad to enjoy a luxurious dinner at a high-class restaurant.",
    "demoQuestions": [
      {
        "question": "学生の身分で毎晩外食をするのは、あまりにも_______すぎる。",
        "choices": ["贅沢", "心配", "予定", "解決"],
        "answers": ["贅沢"],
        "explanation": {
          "ja": "身分不相応に華美でお金を浪費する様子「贅沢（すぎる）」が正解です。ハルカ部長：『贅沢すぎる外食！そんなお金があるなら、私へのプレゼント資金としてコツコツ貯金しておきなさいよね！』",
          "en": "Since it represents being overly luxurious and wasteful relative to one's standing, 'luxurious/extravagant' (zeitaku) is correct. Haruka: 'Too extravagant dining out! If you have that much money, save it up diligently as a fund for buying me gifts!'"
        }
      },
      {
        "question": "旅行中は予算を気にせず、思う存分_______に過ごしました。",
        "choices": ["贅沢", "計画", "準備", "説明"],
        "answers": ["贅沢"],
        "explanation": {
          "ja": "予算の枠を超えて贅沢に振る舞う「贅沢（に過ごす）」が適切です。ハルカ部長：『贅沢に過ごす！完璧ね！じゃあ次の旅行は、私のわがままを全部贅沢に聞いてくれる「ハルカ女王様プラン」で決定ね！』",
          "en": "'Luxuriously' (zeitaku ni) which means spending lavishly beyond budget limits is appropriate. Haruka: 'Spending luxuriously! Perfect! Then for our next trip, let's go with the \"Queen Haruka Plan\" where you luxuriously grant all my selfish wishes!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "節約": {
    "word": "節約",
    "reading": "せつやく (setsuyaku)",
    "meaning": "saving; frugality; economizing",
    "level": "N3",
    "nuance": "Refers to saving, economizing, or cutting down on expenses, resources, or time. Can be used with する as a verb (節約する). ⚠️ Haruka's Voice Column: 'Saving money? ...It's good to be frugal, but... you must never budget or cut corners on the warmth and attention you give to me! Understood?! No cutting costs on love!' / 【ハルカ部長のワンポイント指導】『節約は社会人の基本よ！でもね、私に対する気遣いや、私と一緒に過ごす時間の熱量だけは、絶対に節約（手抜き）しちゃダメなんだからね！約束よ！』",
    "exampleJa": "電気代を_______するために、こまめに電気を消すようにしています。",
    "exampleEn": "In order to save electricity bills, I make sure to turn off lights frequently.",
    "demoQuestions": [
      {
        "question": "資源の無駄遣いを防ぐため、水やエネルギーの_______が呼びかけられています。",
        "choices": ["節約", "予定", "結果", "関係"],
        "answers": ["節約"],
        "explanation": {
          "ja": "エネルギーや資源を大切に抑えて使う「節約」が正解です。ハルカ部長：『資源の節約！でも、私とあんたの距離を縮めるための「物理的なスペース（隙間）」は、今すぐ節約して密着しなさい！』",
          "en": "Since it means managing energy or resources carefully to cut waste, 'saving/economizing' (setsuyaku) is correct. Haruka: 'Saving resources! But immediately save (eliminate) the \"physical space (gap)\" to shorten the distance between you and me, and stick close!'"
        }
      },
      {
        "question": "来月からの新生活に向けて、今は食費を_______しています。",
        "choices": ["節約", "計画", "準備", "説明"],
        "answers": ["節約"],
        "explanation": {
          "ja": "支出を切り詰めて貯金に回す「（食費を）節約（している）」が適切です。ハルカ部長：『食費の節約？よし、じゃあ私が毎日あんたのために愛妻弁当を作ってあげる！これで完璧に節約できるわね！』",
          "en": "'Saving' (setsuyaku) which means cutting down on expenses to save money is appropriate. Haruka: 'Saving food expenses? Okay, then I'll make you a loving lunch box (bento) every day! That way you can save money perfectly!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "浪費": {
    "word": "浪費",
    "reading": "ろうひ (rōhi)",
    "meaning": "waste; extravagance; squandering",
    "level": "N3",
    "nuance": "Refers to wasting or squandering money, time, or energy on useless things. Can be used with する as a verb (浪費する). Contrast with 節約 (saving). ⚠️ Haruka's Voice Column: 'Waste of money? ...Spending all your savings trying to buy me the perfect anniversary gift isn't a waste... W-Wait! I mean, you shouldn't waste money! But... I do love the present you gave me...' / 【ハルカ部長のワンポイント指導】『無駄遣い（浪費）は絶対に厳禁よ！...でもね、私への記念日プレゼントを選ぶためにあんたが時間やお金を注ぎ込むことは、浪費なんかじゃないんだから！...っ、とても嬉しかったわよ！』",
    "exampleJa": "価値のないものにお金を使うのは、単なるエネルギーの_______です。",
    "exampleEn": "Spending money on worthless things is a mere waste of energy.",
    "demoQuestions": [
      {
        "question": "時間を_______している暇はありません。今すぐ作業を開始しましょう。",
        "choices": ["浪費", "予定", "結果", "解決"],
        "answers": ["浪費"],
        "explanation": {
          "ja": "時間を無駄にダラダラと消費する「浪費（している）」が正解です。ハルカ部長：『時間の浪費はダメ！でも、私との甘い沈黙（見つめ合い）の時間は、どれだけ浪費したって構わないんだからね…』",
          "en": "Since it means lazily spending time without purpose, 'wasting' (rōhi) is correct. Haruka: 'Wasting time is bad! But you know, no matter how much time we waste in sweet silence (staring at each other), I really don't mind...'"
        }
      },
      {
        "question": "若い頃に大金を手にした彼は、娯楽にすべての金を_______してしまいました。",
        "choices": ["浪費", "計画", "準備", "説明"],
        "answers": ["浪費"],
        "explanation": {
          "ja": "お金を湯水のように無駄遣いする「浪費（して）」が適切です。ハルカ部長：『お金を浪費して破産？！バカね！もしあんたが破産したら、私が一生養ってあげるから心配しないでいいわよ！』",
          "en": "'Squandering' (rōhi) which means wasting money like water is appropriate. Haruka: 'Squandering money and going bankrupt?! Idiot! If you go bankrupt, I'll support you for the rest of your life, so don't worry!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "慌てる": {
    "word": "慌てる",
    "reading": "あわてる (awateru)",
    "meaning": "to panic; get flustered; hurry in confusion",
    "level": "N3",
    "nuance": "Refers to getting flustered, panicking, or acting in a confused hurry due to an unexpected event or lack of time. Often used as 慌てずに (without panicking). ⚠️ Haruka's Voice Column: 'Don't panic! ...But when you suddenly get so close to my face and look into my eyes, how could I not get flustered?! My heart is racing because of you, dummy! Take responsibility!' / 【ハルカ部長のワンポイント指導】『何があっても慌てないで！...って、あんたが突然こんなに至近距離に顔を近づけて見つめてくるから、私が慌てる（焦る）んでしょ！心臓が壊れそうなのはあんたのせいよ！』",
    "exampleJa": "地震が起きたときは、_______に非常出口へ避難してください。",
    "exampleEn": "When an earthquake occurs, please evacuate to the emergency exit without panicking.",
    "demoQuestions": [
      {
        "question": "遅刻しそうになって、彼は_______て服を後ろ前に着てしまいました。",
        "choices": ["慌て", "予定し", "結果し", "関係し"],
        "answers": ["慌て"],
        "explanation": {
          "ja": "焦ってパニックになり混乱して行動する様子「慌て（て）」が正解です。ハルカ部長：『慌てて服を反対に着るなんてドジね！可愛いところもあるじゃない。私が優しく着替えさせてあげましょうか？』",
          "en": "Since it represents acting in a confused, panicked hurry, 'panic/fluster' (awateru) is correct. Haruka: 'How clumsy of you to get flustered and put your clothes on backwards! You have a cute side too. Shall I gently help you change?'"
        }
      },
      {
        "question": "どんなトラブルが起きても、決して_______ずに対処することが重要です。",
        "choices": ["慌て", "計画せ", "準備せ", "説明せ"],
        "answers": ["慌て"],
        "explanation": {
          "ja": "動揺せずに冷静に対応する「慌て（ずに）」が適切です。ハルカ部長：『慌てずに対処！完璧ね！でも、私が急にあんたの耳元で「好き」って囁いたら、慌てずに冷静でいられるかしら？』",
          "en": "'Panic' (awateru) which means acting calmly without agitation is appropriate. Haruka: 'Dealing without panic! Perfect! But if I suddenly whisper \"I love you\" in your ear, I wonder if you can stay calm without panicking?'"
        }
      }
    ],
    "color": "#34495e"
  },
  "刺激": {
    "word": "刺激",
    "reading": "しげき (shigeki)",
    "meaning": "stimulation; stimulus; excitement; inspiration",
    "level": "N3",
    "nuance": "Refers to physical stimulation (spices, light) or emotional stimulation/inspiration (meeting a rival, seeing a great movie). Can be used with する as a verb (刺激する). ⚠️ Haruka's Voice Column: 'Need stimulation? ...Is spending time with me not stimulating enough for you?! Do I need to be even more \"tsun\" to get your heart pumping?! Hphm!' / 【ハルカ部長のワンポイント指導】『刺激的な日常ね！...私と過ごす毎日が、あんたにとって一番刺激的でドキドキする体験でしょ？！これ以上「ツン」を強くして刺激を与えてあげましょうか？！』",
    "exampleJa": "ライバルの素晴らしい活躍を見て、私も大いに_______を受けました。",
    "exampleEn": "Seeing my rival's wonderful performance, I also received great stimulation.",
    "demoQuestions": [
      {
        "question": "このカレーはスパイスが効いていて、胃に強い_______を与えます。",
        "choices": ["刺激", "心配", "予定", "関係"],
        "answers": ["刺激"],
        "explanation": {
          "ja": "感覚器官や消化器に与える物理的反応「刺激」が正解です。ハルカ部長：『胃への刺激ね！でも、私のあんたへのツンデレ愛は、胃じゃなくてあんたの「ハート（心臓）」に強烈な刺激を与えるんだから！』",
          "en": "Since it refers to physical reactions on sensory or digestive organs, 'stimulation/stimulus' (shigeki) is correct. Haruka: 'Stimulation to the stomach! But you know, my tsundere love for you gives a powerful stimulation to your \"heart\" instead of your stomach!'"
        }
      },
      {
        "question": "新しい環境で仕事をすることは、脳を_______し、新しいアイデアを生みます。",
        "choices": ["刺激", "計画", "準備", "説明"],
        "answers": ["刺激"],
        "explanation": {
          "ja": "働きかけて活性化させる「刺激（し/する）」が適切です。ハルカ部長：『脳を刺激！完璧ね！じゃあ、私のこのうるうるした上目遣いで、あんたの男性ホルモンと恋心を猛烈に刺激してあげる！』",
          "en": "'Stimulate' (shigeki suru) meaning acting upon and activating is appropriate. Haruka: 'Stimulating the brain! Perfect! Then, with this moist upturned gaze of mine, I'll intensely stimulate your male hormones and romantic feelings!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "感激": {
    "word": "感激",
    "reading": "かんげき (kangeki)",
    "meaning": "deep emotion; deep impression; inspiration",
    "level": "N3",
    "nuance": "Refers to being deeply moved, touched, or inspired by someone's kindness, achievement, or words. Can be used with する as a verb (感激する). ⚠️ Haruka's Voice Column: 'Deeply moved? ...Hearing you say \"I will stay with you forever\" with such a serious face makes me so incredibly moved... I-It's just dust in my eyes! I'm not crying, you dummy!' / 【ハルカ部長のワンポイント指導】『感激しちゃったじゃない！...あんたに「一生先輩についていきます」なんて真顔で言われて、私が感激しないわけないでしょ...っ！な、涙なんて流してないわよ、ただの埃よ！』",
    "exampleJa": "ファンからの温かい応援メッセージを読んで、彼女は胸がいっぱいになり_______しました。",
    "exampleEn": "Reading the warm support messages from fans, her heart became full and she was deeply moved.",
    "demoQuestions": [
      {
        "question": "心のこもった素晴らしい贈り物をもらい、本当に_______しました。",
        "choices": ["感激", "予定", "結果", "関係"],
        "answers": ["感激"],
        "explanation": {
          "ja": "深く心を動かされて喜び感動する「感激（した）」が正解です。ハルカ部長：『感激のプレゼントね！一番のプレゼントは、あんたが私の隣に一生居続けてくれることなんだからね！』",
          "en": "Since it means being deeply moved, joyful, and touched, 'deeply moved/inspired' (kangeki) is correct. Haruka: 'Deeply moved by the gift! The absolute greatest gift is you continuing to stay right next to me for the rest of your life!'"
        }
      },
      {
        "question": "観客は、彼の情熱的なピアノ演奏に深く_______しました。",
        "choices": ["感激", "計画", "準備", "説明"],
        "answers": ["感激"],
        "explanation": {
          "ja": "強い感動を受ける「感激（した）」が適切です。ハルカ部長：『ピアノ演奏に感激！私はね、あんたが私のために不器用ながら一生懸命淹れてくれた、このちょっと苦いコーヒーに一番感激してるわ…』",
          "en": "'Deeply moved/inspired' (kangeki suru) indicating receiving strong emotion is appropriate. Haruka: 'Moved by the piano play! As for me, I am most deeply moved by this slightly bitter coffee that you clumsily but earnestly brewed just for me...'"
        }
      }
    ],
    "color": "#e84393"
  },
  "同情": {
    "word": "同情",
    "reading": "どうじょう (dōjō)",
    "meaning": "sympathy; compassion; pity",
    "level": "N3",
    "nuance": "Refers to having sympathy, compassion, or pity for someone in difficulty or distress. Can be used with する as a verb (同情する). ⚠️ Haruka's Voice Column: 'Sympathy? ...Don't look at me with sympathetic eyes just because my business proposal got rejected! If you want to comfort me, just hug me and tell me everything is going to be okay!' / 【ハルカ部長のワンポイント指導】『同情なんていらないわよ！...企画書が却下されて落ち込んでる私に、同情するくらいなら、黙って私をギュッと強く抱きしめて「大丈夫です」って言いなさいよ！バカ！』",
    "exampleJa": "彼の不幸な身の上話を聞いて、誰もが深く_______しました。",
    "exampleEn": "Hearing his unfortunate personal story, everyone deeply sympathized.",
    "demoQuestions": [
      {
        "question": "被災地の人々の苦難に_______を寄せる多くのメッセージが届きました。",
        "choices": ["同情", "予定", "結果", "関係"],
        "answers": ["同情"],
        "explanation": {
          "ja": "他人の苦痛を我がことのように思う気持ち「同情（を寄せる）」が正解です。ハルカ部長：『同情を寄せる！でもね、私に対する「愛情」は、同情じゃなくて100%本物の情熱的な愛にしなさいよ！』",
          "en": "Since it represents feeling another's pain as one's own, 'sympathy/compassion' (dōjō) is correct. Haruka: 'Offering sympathy! But you know, make sure your \"affection\" for me is 100% genuine passionate love, not sympathy!'"
        }
      },
      {
        "question": "安易な_______は、かえって相手のプライドを傷つけることがあります。",
        "choices": ["同情", "計画", "準備", "説明"],
        "answers": ["同情"],
        "explanation": {
          "ja": "上から目線の薄っぺらい憐れみ「同情（安易な同情）」が適切です。ハルカ部長：『安易な同情！そうよ！私は可哀想なんかじゃない！あんたという世界一の部下がいるんだから、最強に幸せよ！』",
          "en": "'Sympathy/pity' (dōjō) representing a shallow, top-down pity is appropriate. Haruka: 'Easy sympathy! Exactly! I am not pitiful at all! Since I have you, the world's best subordinate, I am tremendously happy!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "苦情": {
    "word": "苦情",
    "reading": "くじょう (kujō)",
    "meaning": "complaint; grievance; objection",
    "level": "N3",
    "nuance": "Refers to a complaint, grievance, or objection regarding a service, product, or neighbor behavior. Often used as 苦情を言う (to complain) or 苦情の処理 (handling complaints). ⚠️ Haruka's Voice Column: 'Complaints? ...Are you complaining that I am too strict with you?! ...I-It's only because I want you to grow... and because I care about you more than anyone else in this company! Dummy!' / 【ハルカ部長のワンポイント指導】『私への苦情（クレーム）？！私が厳しすぎるって文句あるの？！...っ、それはあんたに早く一人前になってほしいからで、誰よりもあんたを大切に思ってるからよ！バカ！』",
    "exampleJa": "近所の騒音について、アパートの管理人に_______を申し立てました。",
    "exampleEn": "Regarding the noise in the neighborhood, I filed a complaint with the apartment manager.",
    "demoQuestions": [
      {
        "question": "顧客からの_______に対して、誠実かつ迅速に対応することが企業の信頼につながります。",
        "choices": ["苦情", "心配", "予定", "解決"],
        "answers": ["苦情"],
        "explanation": {
          "ja": "不満やクレームを表す「苦情（への対応）」が正解です。ハルカ部長：『顧客の苦情！でもね、私に対する「構ってくれない」っていう心の苦情も、早く甘いデートで処理しなさい！』",
          "en": "Since it represents dissatisfaction or claims, 'complaint' (kujō) is correct. Haruka: 'Customer complaints! But you know, resolve my own mental complaint of \"you aren't paying attention to me\" with a sweet date quickly too!'"
        }
      },
      {
        "question": "夜中に大声で歌うのは、近所迷惑になり_______が来ますよ。",
        "choices": ["苦情", "計画", "準備", "説明"],
        "answers": ["苦情"],
        "explanation": {
          "ja": "近隣住民から寄せられる抗議「苦情（が来る）」が適切です。ハルカ部長：『夜中の歌声で苦情！ふん、私が夜中にあんたの家の前でラブソングを歌ったら、苦情じゃなくて窓を開けて歓迎しなさい！』",
          "en": "'Complaint' (kujō) representing protests from neighbors is appropriate. Haruka: 'Complaints due to midnight singing! Hmph, if I sing a love song in front of your house at midnight, welcome me by opening the window instead of complaining!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "勘違い": {
    "word": "勘違い",
    "reading": "かんちがい (kanchigai)",
    "meaning": "misunderstanding; wrong guess; mistaken idea",
    "level": "N3",
    "nuance": "Refers to a misunderstanding, wrong guess, or mistaken idea about a fact or someone's intention. Can be used with する as a verb (勘違いする). ⚠️ Haruka's Voice Column: 'Don't go getting the wrong idea! I only invited you to my room strictly to help you study, not for anything else! You dense blockhead! Don't make me spell out my racing heartbeat!' / 【ハルカ部長のワンポイント指導】『変な勘違いしないでよね！...別にあんたを私の部屋に招いたのは、語学勉強を集中して手伝うためなんだから！変な勘違い（妄想）したら、即座に処罰するからね！』",
    "exampleJa": "彼の言葉をすっかり_______していて、全く違う場所に行ってしまいました。",
    "exampleEn": "I completely misunderstood his words and went to a completely different place.",
    "demoQuestions": [
      {
        "question": "私が彼女のメールの意図を_______していたことが、トラブルの原因でした。",
        "choices": ["勘違い", "予定", "結果", "関係"],
        "answers": ["勘違い"],
        "explanation": {
          "ja": "相手の意図を誤って解釈する「勘違い（していた）」が正解です。ハルカ部長：『勘違いが原因！でもね、私が「あんたなんか嫌い」って言ったのはね、ただのツンよ！「本当は大好き」の勘違いじゃないわよ！』",
          "en": "Since it means incorrectly interpreting another's intention, 'misunderstanding' (kanchigai) is correct. Haruka: 'Misunderstanding was the cause! But you know, when I said \"I hate someone like you\", that was just a tsun! It's not a misunderstanding of \"actually I love you\"!'"
        }
      },
      {
        "question": "自分はプロの選手になれると_______している弟は、毎日熱心に練習しています。",
        "choices": ["勘違い", "計画", "準備", "説明"],
        "answers": ["勘違い"],
        "explanation": {
          "ja": "事実とは異なる思い込みをしている「勘違い（している）」が適切です。ハルカ部長：『自分を過信して勘違い！でもね、「部長は俺のことが好き」っていうあんたの勘違いは、100%正しいからね！』",
          "en": "'Mistaken/misunderstanding' (kanchigai) representing having an assumption different from fact is used. Haruka: 'Overestimating oneself and misunderstanding! But you know, your assumption of \"the manager likes me\" is 100% correct!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "誠実": {
    "word": "誠実",
    "reading": "せいじつ (seijitsu)",
    "meaning": "sincerity; honesty; faithfulness",
    "level": "N3",
    "nuance": "Refers to being sincere, honest, faithful, and serious in character or attitude. Often used as 誠実な人 (sincere person) or 誠実に対応する (deal with sincerity). ⚠️ Haruka's Voice Column: 'Your only good trait is your absolute sincerity. If you ever lose that sincerity and betray me by looking at other girls... I will never forgive you in a million years! Stay faithful to me!' / 【ハルカ部長のワンポイント指導】『あんたの唯一の素晴らしい長所は、その馬鹿正直なくらい「誠実」なところよ。もしその誠実さを忘れて私を裏切ったりしたら…一生許さないんだからね！私だけを誠実に愛しなさい！』",
    "exampleJa": "どんな困難な状況でも、顧客に対して常に_______に対応する姿勢が大切です。",
    "exampleEn": "In any difficult situation, the attitude of always dealing with clients with sincerity is important.",
    "demoQuestions": [
      {
        "question": "彼は約束を必ず守る非常に_______な人物で、皆から信頼されています。",
        "choices": ["誠実", "予定", "結果", "関係"],
        "answers": ["誠実"],
        "explanation": {
          "ja": "真心があって嘘偽りなく真面目な人柄「誠実」が正解です。ハルカ部長：『誠実な人物！そうね、あんたのその誠実さがね、私の冷たい頑なな心をこんなに優しく（デレ）溶かしちゃったのよ…』",
          "en": "Since it represents a personality that is sincere, truthful, and serious, 'sincere/faithful' (seijitsu) is correct. Haruka: 'A sincere person! Yes, your sincerity, you know, has gently melted (dere) my cold, stubborn heart like this...'"
        }
      },
      {
        "question": "彼女は私の悩みに対して、本当に_______に耳を傾けてくれました。",
        "choices": ["誠実", "計画", "準備", "説明"],
        "answers": ["誠実"],
        "explanation": {
          "ja": "真摯に向き合って心を込める「誠実（に）」が適切です。ハルカ部長：『誠実に耳を傾ける！えらいわ！じゃあ、私の「今夜ずっと一緒にいたい」っていう無言の甘えにも、誠実に耳を傾けなさい！』",
          "en": "'Sincerely' (seijitsu ni) which means dealing earnestly and wholeheartedly is appropriate. Haruka: 'Listening sincerely! Admirable! Then, listen sincerely to my silent display of affection of \"I want to stay together all night tonight\" too!'"
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 16 (12 WORDS - SESSION 8 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P16)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 8 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
