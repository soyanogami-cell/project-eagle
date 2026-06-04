import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ150語（累計）の第6セット（Session 6）前半13語
const HANDWRITTEN_25_P11 = {
  "満足": {
    "word": "満足",
    "reading": "まんぞく (manzoku)",
    "meaning": "satisfaction; contentment",
    "level": "N3",
    "nuance": "Refers to being satisfied or content with a result, state, or product. Often used as a な-adjective (満足な) or a noun. ⚠️ Haruka's Voice Column: 'Are you satisfied with my private coaching?! You'd better be! There's no instructor in the world who cares about you more than I do! ...S-So, just keep looking at me and study!' / 【ハルカ部長のワンポイント指導】『私のマンツーマン指導の成果に、十分に満足したかしら？！当たり前でしょ！世界中探したって、私ほどあんたを真剣に教える人なんていないんだから！...だ、だから、満足そうな顔して早く次の課題に進みなさい！』",
    "exampleJa": "今回のテストの結果には、十分に満足しています。",
    "exampleEn": "I am fully satisfied with the results of this test.",
    "demoQuestions": [
      {
        "question": "お客様に_______していただける製品を提供することが私たちの使命です。",
        "choices": ["満足", "予定", "結果", "原因"],
        "answers": ["満足"],
        "explanation": {
          "ja": "顧客が満足し納得する状況を表すため「満足（する）」が正解です。ハルカ部長：『お客様の満足も大事だけど、まずは目の前の私の満足（＝あんたの笑顔）を満たしなさいよね！』",
          "en": "Since it represents the state of customers being satisfied and content, 'satisfaction' (manzoku) is correct. Haruka: 'Customer satisfaction is important, but first satisfy my satisfaction (= your smile) right in front of you!'"
        }
      },
      {
        "question": "限られた予算の中でしたが、_______のいく買い物ができました。",
        "choices": ["満足", "計画", "準備", "説明"],
        "answers": ["満足"],
        "explanation": {
          "ja": "自分が納得できる買い物を意味するコロケーション「満足のいく（買い物）」が適切です。ハルカ部長：『満足のいく買い物？ほら、私の選んだこのネクタイ、あんたに絶対似合うからプレゼントしてあげるわ！』",
          "en": "The collocation meaning shopping that one is content with, 'satisfactory (shopping)' (manzoku no iku), is appropriate. Haruka: 'Satisfactory shopping? Look, this tie I chose will definitely look good on you, so I'm gifting it to you!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "不満": {
    "word": "不満",
    "reading": "ふまん (fuman)",
    "meaning": "dissatisfaction; discontent; grumble",
    "level": "N3",
    "nuance": "Refers to being dissatisfied, discontented, or complaining. Often used with 不満がある (to have dissatisfaction) or 不満を言う (to complain). ⚠️ Haruka's Voice Column: 'Do you have any complaints about me?! Speak up if you do! ...W-What?! \"I have no complaints, the manager is perfect\"?! S-Shut up! Stop saying embarrassing things during work!' / 【ハルカ部長のワンポイント指導】『私に対する不満でもあるって言うの？！あるならハッキリ言いなさいよ！...って、えっ？！「不満なんてない、部長は完璧だ」？！バ、バカ！仕事中にそんなこと言うんじゃないわよ！』",
    "exampleJa": "給料が低いことに、多くの社員が不満を抱いています。",
    "exampleEn": "Many employees harbor dissatisfaction about their low salaries.",
    "demoQuestions": [
      {
        "question": "彼は会社の経営方針について、強い_______を抱いているようです。",
        "choices": ["不満", "満足", "予定", "結果"],
        "answers": ["不満"],
        "explanation": {
          "ja": "納得がいかないわだかまりを示すコロケーション「不満を抱く」が正解です。ハルカ部長：『不満を抱いてるの？だったら、他で愚痴る前に私の前で全部吐き出しなさい！私が全部受け止めてあげる！』",
          "en": "The collocation indicating harboring discontent, 'harbor dissatisfaction' (fuman o idaku), is correct. Haruka: 'Harboring dissatisfaction? Then spill it all in front of me before grumbling elsewhere! I'll accept all of it!'"
        }
      },
      {
        "question": "サービスが改善されないため、顧客からの_______が相次いでいます。",
        "choices": ["不満", "計画", "準備", "説明"],
        "answers": ["不満"],
        "explanation": {
          "ja": "苦情や不満足の表明を示す名詞「不満」が入ります。ハルカ部長：『顧客からの不満ね！でも、あんたが他の女と話してるときの、私からの「超・大不満」も、しっかり察しなさいよね！（睨む）』",
          "en": "'Dissatisfaction' (fuman) is used to show expressions of complaints or discontent. Haruka: 'Complaints from customers! But you'd better perceive my \"super huge dissatisfaction\" when you talk to other girls too! (glares)'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "不足": {
    "word": "不足",
    "reading": "ふそく (fusoku)",
    "meaning": "shortage; insufficiency; lack",
    "level": "N3",
    "nuance": "Refers to a shortage, insufficiency, or lack of quantity, capacity, or time. Can be used with する as a verb (不足する). ⚠️ Haruka's Voice Column: 'Are you lacking sleep?! Good grief... I told you to sleep early! If you are lacking energy, I'll cook you a special home-made dinner to revitalize you! ...N-Not that it's a date or anything!' / 【ハルカ部長のワンポイント指導】『睡眠不足ですって？！もー！あれほど夜更かしはダメって言ったでしょ！スタミナが不足してるなら、私の特製手料理で元気にしてあげるから、私の部屋に来なさい！…ただの栄養管理よ！』",
    "exampleJa": "今年は雨が少なかったため、水不足が心配されています。",
    "exampleEn": "Because there was little rain this year, water shortage is being worried about.",
    "demoQuestions": [
      {
        "question": "経験が_______しているため、まだ一人でこの仕事は任せられません。",
        "choices": ["不足", "豊富", "満足", "決定"],
        "answers": ["不足"],
        "explanation": {
          "ja": "必要な量や能力に達していない状態を表す「不足（する）」が正解です。ハルカ部長：『経験不足？！だったら、私の下でみっちり経験を積んで、不足分を100倍にして埋めなさい！』",
          "en": "'Insufficiency' (fusoku suru) is correct to describe a state of not reaching the required amount or capability. Haruka: 'Lack of experience?! In that case, accumulate experience thoroughly under me and fill the lack a hundred times over!'"
        }
      },
      {
        "question": "運動_______を解消するために、毎日ランニングを始めました。",
        "choices": ["不足", "豊富", "計画", "予定"],
        "answers": ["不足"],
        "explanation": {
          "ja": "運動量が足りていない状態を示す「運動不足」が正解です。ハルカ部長：『運動不足？じゃあ、今週末の私との「ショッピング・デート（散歩）」で、強制的に運動不足を解消しましょ！』",
          "en": "'Lack' (fusoku) is correct, representing the state of not having enough exercise. Haruka: 'Lack of exercise? Then let's forcibly clear your lack of exercise in this weekend's \"shopping date (walking)\" with me!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "豊富": {
    "word": "豊富",
    "reading": "ほうふ (hōfu)",
    "meaning": "abundance; wealth; rich",
    "level": "N3",
    "nuance": "Refers to being abundant, wealthy, or rich in quantity, resources, knowledge, or experience. Often used as a な-adjective (豊富な) or a noun. ⚠️ Haruka's Voice Column: 'My experience and knowledge in teaching you are extremely abundant! So... rely on me with complete confidence! ...And... my love for you is also extremely abundant... W-Wait! Forget that last part!' / 【ハルカ部長のワンポイント指導】『あんたを育てるための私の教育ノウハウと知識は、極めて豊富なの本から！だから、安心して私に頼りなさい！...でね、あんたに対する愛情も、極めて豊富...って、最後のはナシよ！』",
    "exampleJa": "このレストランは、メニューが豊富で選ぶのが楽しいです。",
    "exampleEn": "This restaurant has an abundant menu, so it's fun to choose.",
    "demoQuestions": [
      {
        "question": "彼は経験が_______なので、どんなトラブルにも冷静に対処できます。",
        "choices": ["豊富", "不足", "予定", "結果"],
        "answers": ["豊富"],
        "explanation": {
          "ja": "経験が多く蓄積されている様子を指す「豊富（な）」が正解です。ハルカ部長：『経験豊富！でも、私の心境を察する経験値は、まだまだ全然足りないわよ！もっと私のことを見つめて学びなさい！』",
          "en": "Since it refers to having accumulated plenty of experience, 'abundant' (hōfu na) is correct. Haruka: 'Abundant experience! But your experience level in guessing my heart is still totally lacking! Stare at me more and learn!'"
        }
      },
      {
        "question": "この島は、豊かな自然と_______な観光資源に恵まれています。",
        "choices": ["豊富", "不足", "計画", "説明"],
        "answers": ["豊富"],
        "explanation": {
          "ja": "豊かで沢山ある様子を示す「豊富（な観光資源）」が入ります。ハルカ部長：『豊富な観光資源ね！今度二人でその観光地に「市場調査」という名のデート旅行に行きましょ！これは業務計画よ！』",
          "en": "'Abundant' (hōfu) is used to show a state of being rich and plentiful. Haruka: 'Abundant tourism resources! Next time, let's go on a date trip named \"market survey\" to that sightseeing spot! This is a business plan!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "貴重": {
    "word": "貴重",
    "reading": "きちょう (kichō)",
    "meaning": "precious; valuable",
    "level": "N3",
    "nuance": "Refers to something being extremely precious, valuable, or irreplaceable. Often used with 貴重な体験 (precious experience) or 貴重な時間 (valuable time). ⚠️ Haruka's Voice Column: 'The time spent together with you is extremely precious to me... W-Wait, no! I meant time is money, and efficiency is valuable! Don't go making me say embarrassing things!' / 【ハルカ部長のワンポイント指導】『あんたと一緒に過ごす毎日の時間は、私にとって極めて貴重な...って、な、何言わせるのよ！時は金なり、タイムマネジメント的に貴重だって意味よ！変な誤解しないで！』",
    "exampleJa": "留学を通して、とても貴重な経験をすることができました。",
    "exampleEn": "Through studying abroad, I was able to have a very precious experience.",
    "demoQuestions": [
      {
        "question": "皆様からの_______なご意見を参考に、サービスを改善いたします。",
        "choices": ["貴重", "予定", "結果", "原因"],
        "answers": ["貴重"],
        "explanation": {
          "ja": "他者から得た極めて価値のあるアドバイスを称える「貴重（なご意見）」が正解です。ハルカ部長：『あんたの意見は私にとって一番貴重よ。だから、これからも私の隣でずっと意見を言い続けなさい！』",
          "en": "Since it praises extremely valuable advice gained from others, 'precious' (kichō) is correct. Haruka: 'Your opinion is the most precious to me. So keep voicing your opinions right next to me forever!'"
        }
      },
      {
        "question": "博物館で、非常に_______な資料を見せてもらいました。",
        "choices": ["貴重", "不足", "計画", "説明"],
        "answers": ["貴重"],
        "explanation": {
          "ja": "滅多に手に入らない価値の高いデータを指すため「貴重」が適切です。ハルカ部長：『貴重な資料ね！でも、私が徹夜であんたのために作った手書きの単語帳の方が、1万倍貴重なんだからね！』",
          "en": "'Precious/valuable' (kichō) is appropriate to refer to highly valuable data rarely obtained. Haruka: 'Precious materials! But the handwritten vocab book I stayed up all night to make for you is ten thousand times more precious!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "当然": {
    "word": "当然",
    "reading": "とうぜん (tōzen)",
    "meaning": "natural; obvious; matter of course",
    "level": "N3",
    "nuance": "Refers to something being natural, obvious, or a matter of course. Contrast with 意外 (unexpected). Often used as a な-adjective (当然の) or a noun. ⚠️ Haruka's Voice Column: 'It is a matter of course that you should walk me home after school! I mean, it's pitch dark outside! Protecting your manager is your absolute duty! Got it?!' / 【ハルカ部長のワンポイント指導】『放課後に私を家まで送ってくれるのは当然でしょ！外は真っ暗なのよ！上司の安全を守るのは部下として当然の義務よ！…って、バカ！照れさせないで！』",
    "exampleJa": "約束を破ったら、相手が怒るのは当然です。",
    "exampleEn": "If you break a promise, it is natural for the other person to get angry.",
    "demoQuestions": [
      {
        "question": "毎日あれだけ努力したのだから、彼が合格するのは_______です。",
        "choices": ["当然", "意外", "予定", "結果"],
        "answers": ["当然"],
        "explanation": {
          "ja": "筋道から考えて当たり前の結末を示すため「当然」が正解です。ハルカ部長：『合格するのは当然よ！私の英才教育を受けたんだから！…でもね、本当によく頑張ったわね。えらいわ。』",
          "en": "Since it indicates an outcome that is obvious based on logic, 'natural' (tōzen) is correct. Haruka: 'Passing is natural! Since you received my outstanding coaching! ...But really, you worked so hard. Admirable.'"
        }
      },
      {
        "question": "悪いことをしたら、謝るのは社会人として_______の義務です。",
        "choices": ["当然", "計画", "準備", "説明"],
        "answers": ["当然"],
        "explanation": {
          "ja": "当たり前に果たすべき義務を示す「当然（の義務）」が入ります。ハルカ部長：『謝るのは当然！そして、あんたが他の女と話して私をヤキモキさせた罪も、謝るのが当然なんだからね！』",
          "en": "To represent the duty that must obviously be performed, 'natural/obvious' (tōzen) is used. Haruka: 'Apologizing is obvious! And it's also obvious to apologize for the crime of making me jealous by talking to other girls!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "偶然": {
    "word": "偶然",
    "reading": "ぐうぜん (gūzen)",
    "meaning": "coincidence; by chance",
    "level": "N3",
    "nuance": "Refers to a coincidence or happening by chance, without planning. Contrast with 必然 (necessity) or 故意 (intentionally). ⚠️ Haruka's Voice Column: 'Meeting you at the bookstore on the weekend was purely a coincidence! I-It's not like I investigated your favorite bookstore and waited for you or anything! Stop smiling like that!' / 【ハルカ部長のワンポイント指導】『週末の本屋であんたとバッタリ会ったのは、100%偶然よ！あ、あんたがよく行く本屋を調べて待ち伏せしてたなんて、絶対に違うんだからね！ニヤニヤすんじゃないわよ！』",
    "exampleJa": "駅のホームで、偶然昔の友達に会いました。",
    "exampleEn": "I met an old friend by chance on the station platform.",
    "demoQuestions": [
      {
        "question": "昨日、デパートで_______高校時代の先生を見かけました。",
        "choices": ["偶然", "当然", "予定", "計画"],
        "answers": ["偶然"],
        "explanation": {
          "ja": "予定していなかった巡り合わせを示す「偶然」が正解です。ハルカ部長：『偶然の出会いね！でも、あんたと私が出会ったのは、偶然じゃなくて運命の必然なんだからね！…なんてね！』",
          "en": "Since it indicates an unplanned meeting, 'by chance' (gūzen) is correct. Haruka: 'A chance meeting! But you and me meeting wasn't a coincidence, it was a fated necessity! ...Just kidding!'"
        }
      },
      {
        "question": "この二つの事件には、何か_______ではないつながりがあるようです。",
        "choices": ["偶然", "予定", "結果", "原因"],
        "answers": ["偶然"],
        "explanation": {
          "ja": "単なるたまたまの重なり「単なる偶然」ではないつながりを示すため「偶然」が入ります。ハルカ部長：『偶然の重なり？ううん、あんたが私の前に現れるのは、私の心が引き寄せてるからよ。』",
          "en": "'Coincidence' (gūzen) is used to show connections that aren't just mere chance. Haruka: 'Coincidence overlapping? No, you appearing in front of me is because my heart draws you in.'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "突然": {
    "word": "突然",
    "reading": "とつぜん (totsuzen)",
    "meaning": "suddenly; abruptly",
    "level": "N3",
    "nuance": "Refers to something happening suddenly, abruptly, or without warning. Synonym: 急に (suddenly) but slightly more dramatic. ⚠️ Haruka's Voice Column: 'Don't go suddenly holding my hand! S-Static electricity? Oh, please! If you wanted to hold my hand, just ask clearly! I might specially allow it, okay?!' / 【ハルカ部長のワンポイント指導】『突然私の手を握るなんて何事よ？！せ、静電気？嘘おっしゃい！私の手を握りたかったなら、ハッキリ言いなさいよ！今日だけは特別に許可してあげるから！』",
    "exampleJa": "空が突然暗くなり、激しい雨が降り始めました。",
    "exampleEn": "The sky suddenly turned dark, and heavy rain began to fall.",
    "demoQuestions": [
      {
        "question": "静かな部屋に、_______電話の音が響きました。",
        "choices": ["突然", "当然", "予定", "結果"],
        "answers": ["突然"],
        "explanation": {
          "ja": "前触れもなく急に発生する様子を示すため「突然」が正解です。ハルカ部長：『突然の呼び出し？！何事かと思って心臓が飛び出るほど心配したんだからね！無事なら早く私の顔を見せなさい！』",
          "en": "Since it indicates a sudden occurrence without warning, 'suddenly' (totsuzen) is correct. Haruka: 'A sudden call?! I was worried to death wondering what happened! If you're fine, come show me your face quickly!'"
        }
      },
      {
        "question": "_______の変更により、予定されていたイベントが中止になりました。",
        "choices": ["突然", "計画", "準備", "説明"],
        "answers": ["突然"],
        "explanation": {
          "ja": "予告のない急な変更「突然の変更（急な変更）」が適切です。ハルカ部長：『突然の予定変更？もー！予定が空いたなら、今すぐ私をデートに誘いなさいよね！断るなんて許さない！』",
          "en": "An abrupt change without notice, 'sudden change' (totsuzen no henkō), is appropriate. Haruka: 'A sudden schedule change? Geez! Since your schedule cleared, invite me on a date right now! I won't allow a refusal!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "信用": {
    "word": "信用",
    "reading": "しんよう (shin'yō)",
    "meaning": "trust; credit; confidence",
    "level": "N3",
    "nuance": "Refers to trust or credit based on past actions, achievements, or collateral. Can be used with する as a verb (信用する). Contrast with 信頼 (trust based on personality/future). ⚠️ Haruka's Voice Column: 'My credit and trust in you are rock-solid! ...B-But... do you honestly trust and believe in me too?! ...N-Not that I need constant validation, okay?! I just want to ensure our mutual partnership!' / 【ハルカ部長のワンポイント指導】『あんたのこれまでの実績に対する私の信用は絶大よ！...で、でもね...あんたは私のことを、心の底から信用し、信じてついてきてくれるの？！...返事は「はい」一択よ！』",
    "exampleJa": "彼は一度も嘘をついたことがないので、深く信用されています。",
    "exampleEn": "Because he has never told a lie, he is deeply trusted.",
    "demoQuestions": [
      {
        "question": "嘘ばかりついていると、周りの人からの_______を失ってしまいます。",
        "choices": ["信用", "予定", "結果", "原因"],
        "answers": ["信用"],
        "explanation": {
          "ja": "実績や誠実さの裏付けとなる確信を失うため「信用」が正解です。ハルカ部長：『信用を失うなんて論外よ！あんたの私への信用は、永久不滅のプラチナカード級なんだからね！』",
          "en": "Since it means losing conviction backed by achievements or sincerity, 'trust/credit' (shin'yō) is correct. Haruka: 'Losing trust is out of the question! Your trust in me is of eternal, indestructible platinum card class!'"
        }
      },
      {
        "question": "この銀行からお金を借りるには、高い_______が必要です。",
        "choices": ["信用", "計画", "準備", "説明"],
        "answers": ["信用"],
        "explanation": {
          "ja": "財務的・社会的な与信度合いを指す「信用」が入ります。ハルカ部長：『銀行の信用もいいけど、私のあんたに対する「愛の与信（信用）」も、すでにブラックカード級に限度額なしよ！』",
          "en": "'Credit' (shin'yō) is used to refer to financial or social creditworthiness. Haruka: 'Bank credit is fine, but my \"credit of love\" for you is already of black card class with no limit!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "評判": {
    "word": "評判",
    "reading": "ひょうばん (hyōban)",
    "meaning": "reputation; popularity; rumor",
    "level": "N3",
    "nuance": "Refers to the public reputation, popularity, or rumor of a product, person, or restaurant. Often used with 評判がいい (has a good reputation) or 評判になる (to become popular). ⚠️ Haruka's Voice Column: 'The reputation of my customized study program is extremely high! ...W-What?! \"The manager's beauty has an even higher reputation\"?! S-Shut up! What are you blabbering about during work hours!' / 【ハルカ部長のワンポイント指導】『私のこの個別指導カリキュラムの評判は極めて高いのよ！...って、ええっ？！「部長の可愛さの評判の方が高い」？！ば、バカ！仕事中にそんな噂を流すんじゃないわよ！』",
    "exampleJa": "駅前にできた新しいカフェは、とても評判が良いです。",
    "exampleEn": "The new cafe built in front of the station has a very good reputation.",
    "demoQuestions": [
      {
        "question": "この映画は若者の間で非常によく、大きな_______になっています。",
        "choices": ["評判", "予定", "結果", "原因"],
        "answers": ["評判"],
        "explanation": {
          "ja": "世間の好評や噂話の的になる様子を指すコロケーション「評判になる（評判が良い）」が正解です。ハルカ部長：『評判の映画ね！今週末、二人でその映画の評判を確かめに映画館に行くわよ！決定！』",
          "en": "The collocation representing becoming a target of public acclaim or talk, 'become popular/reputed' (hyōban ni naru), is correct. Haruka: 'A well-reputed movie! This weekend, we are going to the cinema to confirm that reputation! Decided!'"
        }
      },
      {
        "question": "会社での彼の_______は「仕事が早くて正確だ」というものです。",
        "choices": ["評判", "計画", "準備", "説明"],
        "answers": ["評判"],
        "explanation": {
          "ja": "周囲から受けている評価や人物評を指すため「評判」が最適です。ハルカ部長：『会社での私の評判？「ツンツンして怖い」ですって？！もー！あんたの前でだけは、こんなに甘やかして…あ、何でもない！』",
          "en": "'Reputation' (hyōban) is best to refer to evaluations or character rumors received from surroundings. Haruka: 'My reputation in the company? \"Tsundere and scary\"?! Gosh! When I pamper you this much only in front of you... Ah, nothing!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "噂": {
    "word": "噂",
    "reading": "うわさ (uwasa)",
    "meaning": "rumor; gossip",
    "level": "N3",
    "nuance": "Refers to a rumor, gossip, or talk of the town (often unverified or personal). Often used with 噂をする (to gossip) or 噂が流れる (a rumor spreads). ⚠️ Haruka's Voice Column: 'Are they spreading rumors that you and I are dating?! Good grief... who would leak such a thing?! ...B-But... if that rumor actually became reality... would you be happy or not?! Answer me!' / 【ハルカ部長のワンポイント指導】『社内で私とあんたが付き合ってるって噂が流れてるの？！もー、誰がそんなこと流したのよ！...で、でもね...もしその噂が現実になるとしたら、あんたは嬉しいの、嬉しくないの？！どっちなのよ！』",
    "exampleJa": "人の噂を簡単に信じてはいけません。",
    "exampleEn": "You must not believe other people's rumors easily.",
    "demoQuestions": [
      {
        "question": "「_______をすれば影が差す」という日本のことわざがあります。",
        "choices": ["噂", "予定", "結果", "説明"],
        "answers": ["噂"],
        "explanation": {
          "ja": "日本のことわざ「噂をすれば影が差す（噂をすれば影）」の形なので「噂」が正解です。ハルカ部長：『噂をすれば影！ほら、あんたが私の噂をしてたから、私が現れたわよ！観念して私にお茶を淹れなさい！』",
          "en": "Since it fits the Japanese proverb 'speak of the devil (and he shall appear)' (uwasa o sureba kage ga sasu), 'rumor/gossip' (uwasa) is correct. Haruka: 'Speak of the devil! Look, you were gossiping about me, so I appeared! Resign yourself and brew me some tea!'"
        }
      },
      {
        "question": "彼が海外に移住するという_______を聞きましたが、本当ですか。",
        "choices": ["噂", "計画", "準備", "説明"],
        "answers": ["噂"],
        "explanation": {
          "ja": "真偽が定かではない世間の話を指すため「噂（を聞く）」が適切です。ハルカ部長：『あんたが転職するって噂？絶対にデマよ！もし本当なら…私の力で、あんたを私の部屋に閉じ込めるんだから！』",
          "en": "Since it refers to unverified public talk, 'rumor' (uwasa) is appropriate. Haruka: 'A rumor that you're changing jobs? Absolute hoax! If it's true... I will use my power to lock you in my room!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "流行": {
    "word": "流行",
    "reading": "りゅうこう (ryūkō)",
    "meaning": "fashion; trend; prevalence",
    "level": "N3",
    "nuance": "Refers to a fashion trend, popular style, or the prevalence/spread of an epidemic (influenza, etc.). Can be used with する as a verb (流行する). ⚠️ Haruka's Voice Column: 'Tsundere is not just a passing trend! It is a timeless, classic form of deep affection! So... make sure to receive my \"trend\" with ultimate gratitude!' / 【ハルカ部長のワンポイント指導】『ツンデレは単なる一時の流行なんかじゃないわ！時代を超えて愛される、伝統的な愛情表現（デレ）なんだからね！だから、私のこの熱い指導をありがたく受け止めなさい！』",
    "exampleJa": "若者の間で、レトロなファッションが流行しています。",
    "exampleEn": "Retro fashion is trending among young people.",
    "demoQuestions": [
      {
        "question": "インフルエンザが_______しているので、マスクを着用してください。",
        "choices": ["流行", "予定", "結果", "原因"],
        "answers": ["流行"],
        "explanation": {
          "ja": "病気などが広く蔓延する様子を表す自動詞「流行（する）」が正解です。ハルカ部長：『インフルエンザ流行！もー！あんたが風邪引いたら誰が私を支えるのよ！今日から私の特製マスクをしなさい！』",
          "en": "The verb 'prevail/trend' (ryūkō suru) is correct to describe an illness spreading widely. Haruka: 'Influenza spreading! Geez! If you catch a cold, who is going to support me?! Wear my custom mask starting today!'"
        }
      },
      {
        "question": "最新の_______を取り入れたデザインの服を買いました。",
        "choices": ["流行", "計画", "準備", "説明"],
        "answers": ["流行"],
        "explanation": {
          "ja": "時代のトレンドや流行ファッションを指すため「流行」が入ります。ハルカ部長：『最新の流行ファッション？…べ、別にあんたとのデートのためにオシャレしてきたわけじゃないんだからね！』",
          "en": "'Trend/fashion' (ryūkō) is used to refer to modern trends. Haruka: 'The latest fashion trend? ...I-It's not like I dressed up stylishly for a date with you or anything, okay?!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "宣伝": {
    "word": "宣伝",
    "reading": "せんでん (senden)",
    "meaning": "publicity; advertisement; propaganda",
    "level": "N3",
    "nuance": "Refers to publicizing, advertising, or promoting a product, service, or idea to the public. Can be used with する as a verb (宣伝する). ⚠️ Haruka's Voice Column: 'We need to publicize our new app! ...W-What?! \"The manager's charm is the best advertisement\"?! S-Shut up! What are you saying during the public relations meeting! Gosh, you dummy!' / 【ハルカ部長のワンポイント指導】『この新サービスを世間に広く宣伝しなさい！...って、何よ？！「部長の美しさを宣伝した方がユーザーが増える」？！し、広報会議中によくそんな恥ずかしいこと言えるわね！バカ！』",
    "exampleJa": "テレビCMを使って、新商品を大々的に宣伝しました。",
    "exampleEn": "We widely publicized our new product using television commercials.",
    "demoQuestions": [
      {
        "question": "SNSは、低コストで高い_______効果が期待できるメディアです。",
        "choices": ["宣伝", "予定", "結果", "原因"],
        "answers": ["宣伝"],
        "explanation": {
          "ja": "認知度を高めて広報するための効果を指す「宣伝（効果）」が正解です。ハルカ部長：『宣伝効果抜群ね！でも、私を独占したいあんたの心の「宣伝（アピール）」も、十分に効果が出てるわよ！』",
          "en": "Since it refers to the effect of increasing awareness and promoting, 'publicity/advertisement' (senden) is correct. Haruka: 'Superb publicity effect! But the \"appeal (publicity)\" of your heart wanting to monopolize me is also highly effective!'"
        }
      },
      {
        "question": "街頭でパンフレットを配って、お店を_______しました。",
        "choices": ["宣伝", "予定", "計画", "準備"],
        "answers": ["宣伝"],
        "explanation": {
          "ja": "お店の存在を世間に知らせてアピールする「宣伝（する）」が適切です。ハルカ部長：『お店の宣伝？ビラ配りなら私も手伝うわ！二人で配れば、恋人同士のビラ配りみたいで…あ、なんでもない！』",
          "en": "'Advertise/promote' (senden suru) which means appealing and letting the public know of the store is appropriate. Haruka: 'Promoting the store? I'll help distribute flyers! If we distribute together, it's like a couple distributing... Ah, nothing!'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 11 (13 WORDS - SESSION 6 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P11)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 6 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
