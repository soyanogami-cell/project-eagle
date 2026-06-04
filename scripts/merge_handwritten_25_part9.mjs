import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第5セット（Session 5）前半13語
const HANDWRITTEN_25_P9 = {
  "限界": {
    "word": "限界",
    "reading": "げんかい (genkai)",
    "meaning": "limit; bound; border",
    "level": "N3",
    "nuance": "Refers to the limit, bound, or maximum capability of a person, physical capacity, or system. ⚠️ Haruka's Voice Column: '\"I've reached my limit\"?! Don't you dare give up in front of me! If you think you've hit your limit, I'll pull you up and carry you past it! ...S-So, just keep looking forward and hold onto me!' / 【ハルカ部長のワンポイント指導】『「もう限界です」だなんて、私の前で弱音を吐くんじゃないわよ！限界だと思ったら、私がそこから引き上げてさらに先へ連れていってあげるわよ！...だ、だから、前だけ見て私についてきなさい！』",
    "exampleJa": "体力の限界まで走り続けました。",
    "exampleEn": "I kept running to the limit of my physical strength.",
    "demoQuestions": [
      {
        "question": "私たちは、徹夜続きで肉体的な_______に達していました。",
        "choices": ["限界", "予定", "結果", "原因"],
        "answers": ["限界"],
        "explanation": {
          "ja": "体力や精神力の最大許容量に達した様子を指す「限界（に達する）」が正解です。ハルカ部長：『肉体的な限界？！もー！今すぐ私の部屋でふかふかのベッドで寝なさい！これは業務上の休養命令よ！』",
          "en": "Since it refers to reaching the maximum capacity of physical or mental strength, 'limit' (genkai) is correct. Haruka: 'Physical limit?! Gosh! Sleep in the fluffy bed at my room right now! This is an official rest order!'"
        }
      },
      {
        "question": "能力の_______を決めずに、挑戦し続けることが大切です。",
        "choices": ["限界", "計画", "準備", "説明"],
        "answers": ["限界"],
        "explanation": {
          "ja": "自分の能力に枠（リミット）をはめない文脈なので「限界」が入ります。ハルカ部長：『自分の限界を勝手に決めるんじゃないわよ！あんたの可能性は、無限大なんだからね！』",
          "en": "'Limit' (genkai) is used to mean not putting a restriction on one's own ability. Haruka: 'Don't decide your own limits on your own! Your potential is infinite!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "競争": {
    "word": "競争",
    "reading": "きょうそう (kyōso)",
    "meaning": "competition; rivalry",
    "level": "N3",
    "nuance": "Refers to competition or rivalry between businesses, students, or athletes. Can be used with する as a verb (競争する). ⚠️ Haruka's Voice Column: 'Competition is what makes us grow! But remember, no matter how many rivals you compete with, I am the only one who will always support you from the very best spot! Got it?!' / 【ハルカ部長のワンポイント指導】『競争相手がいるからこそ成長できるのよ！でもね、どんなライバルと競争したって、あんたを一番特等席で応援してあげるのは、この私だけなんだからね！分かった？！』",
    "exampleJa": "ライバル企業との激しい競争に勝たなければなりません。",
    "exampleEn": "We must win the fierce competition with rival companies.",
    "demoQuestions": [
      {
        "question": "市場での激しい_______により、製品の価格が下がりました。",
        "choices": ["競争", "予定", "結果", "原因"],
        "answers": ["競争"],
        "explanation": {
          "ja": "企業同士が競い合う関係を示す「（市場）競争」が正解です。ハルカ部長：『激しい競争ね！でも、あんたを誰が一番幸せにするかっていう競争なら、私が単独トップに決まってるわ！』",
          "en": "Since it refers to the relationship of businesses competing against each other, 'competition' (kyōso) is correct. Haruka: 'Fierce competition! But in the competition of who makes you happiest, I'm obviously the single top leader!'"
        }
      },
      {
        "question": "徒競走で、彼と速さを_______しました。",
        "choices": ["競争", "計画", "準備", "説明"],
        "answers": ["競争"],
        "explanation": {
          "ja": "スピードを競い合う「競争（する）」が入ります。ハルカ部長：『私と徒競走で競争？いいわよ！もし私が勝ったら…今日の放課後、デートにつきあってもらうからね！』",
          "en": "'Compete' (kyōso suru), which means competing in speed, is used. Haruka: 'Compete in a footrace with me? Fine! If I win... you're accompanying me on a date after school!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "勝利": {
    "word": "勝利",
    "reading": "しょうり (shōri)",
    "meaning": "victory; triumph",
    "level": "N3",
    "nuance": "Refers to a formal victory or triumph in a match, competition, or court. Often used with 勝利を収める (to achieve victory). Contrast with 敗北 (defeat). ⚠️ Haruka's Voice Column: 'We grabbed the victory! Magnificent! ...H-Hey, why are you staring at me? I-It's not like I wanted us to win just so I could celebrate alone with you or anything! Don't look at me like that!' / 【ハルカ部長のワンポイント指導】『勝利よ！私たちの完全勝利！...な、何よその目は。別に、勝利のお祝いとしてあんたと二人きりでお寿司を食べに行きたいから頑張ったわけじゃないからね！』",
    "exampleJa": "厳しい練習に耐えて、ついに勝利を手にしました。",
    "exampleEn": "Enduring strict practice, we finally grabbed the victory.",
    "demoQuestions": [
      {
        "question": "私たちのチームが、ついに決勝戦で_______を収めました。",
        "choices": ["勝利", "敗北", "予定", "結果"],
        "answers": ["勝利"],
        "explanation": {
          "ja": "試合や戦いで勝つポジティブな結果を示す表現「勝利を収める」が正解です。ハルカ部長：『勝利の美酒ならぬ、勝利の高級スイーツで祝杯よ！ほら、あーんしなさい！あーん！』",
          "en": "The positive expression for winning a match or fight, 'achieve victory' (shōri o osameru), is correct. Haruka: 'Let's celebrate with premium victory sweets! Come on, open wide! Ahhh!'"
        }
      },
      {
        "question": "正義の_______を信じて、最後まで戦い抜きましょう。",
        "choices": ["勝利", "予定", "説明", "準備"],
        "answers": ["勝利"],
        "explanation": {
          "ja": "価値のある勝ち取る結末を示すため「勝利」が入ります。ハルカ部長：『あんたへのアプローチの勝利を信じて、私も絶対に諦めないんだからね！覚悟しておきなさい！』",
          "en": "To represent the valuable outcome of winning, 'victory' (shōri) is used. Haruka: 'Believing in my victory to win you over, I will never, ever give up! Prepare yourself!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "敗北": {
    "word": "敗北",
    "reading": "はいぼく (haiboku)",
    "meaning": "defeat; loss",
    "level": "N3",
    "nuance": "Refers to defeat or loss in a match or competition. Can be used with する as a verb (敗北する). Contrast with 勝利 (victory). ⚠️ Haruka's Voice Column: 'A defeat?! How frustrating! But don't you dare stay moping around! A single defeat is just a stepping stone to your ultimate victory! I will train you to be invincible, so follow me!' / 【ハルカ部長のワンポイント指導】『敗北だなんて悔しいじゃない！でもね、いつまでも落ち込んでんじゃないわよ！一回の敗北は次の大勝利のスパイス！次は無敵にしてあげるから、私についてきなさい！』",
    "exampleJa": "実力の差を痛感し、潔く敗北を認めました。",
    "exampleEn": "Keenly feeling the difference in ability, I gracefully accepted the defeat.",
    "demoQuestions": [
      {
        "question": "ライバルに完敗し、手痛い_______を喫しました。",
        "choices": ["敗北", "勝利", "予定", "結果"],
        "answers": ["敗北"],
        "explanation": {
          "ja": "手痛く負けるコロケーション「敗北を喫する」が正解です。ハルカ部長：『手痛い敗北ね…でもね、敗北の痛みを知るあんたは、以前より100倍強くなってるわよ。よしよし。』",
          "en": "The collocation representing losing painfully, 'suffer defeat' (haiboku o kissuru), is correct. Haruka: 'A painful defeat... But knowing the pain of defeat makes you a hundred times stronger than before. There, there.'"
        }
      },
      {
        "question": "どんな状況でも、_______を恐れては前へ進めません。",
        "choices": ["敗北", "計画", "準備", "説明"],
        "answers": ["敗北"],
        "explanation": {
          "ja": "前進を阻む要因としての「負けることの恐怖（敗北）」が入ります。ハルカ部長：『敗北を恐れるな！私が最強のバックアップとして後ろに控えてるんだから、思い切り突っ込みなさい！』",
          "en": "'Defeat' (haiboku) is used to represent the fear of losing that blocks progress. Haruka: 'Don't fear defeat! Since I'm standing behind you as your strongest backup, dash forward with all you've got!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "挑戦": {
    "word": "挑戦",
    "reading": "ちょうせん (chōsen)",
    "meaning": "challenge; attempt; trial",
    "level": "N3",
    "nuance": "Refers to taking on a difficult challenge or making a bold attempt at something new. Can be used with する as a verb (挑戦する). ⚠️ Haruka's Voice Column: 'Taking on new challenges is the essence of growth! If you want to challenge yourself with something difficult, I will support you with all my heart! ...So, let's challenge this future together!' / 【ハルカ部長のワンポイント指導】『新しいことに挑戦する姿勢、本当に素晴らしいわ！あんたがどんな高い壁に挑戦したって、私が全身全霊で支えてあげる！...だから、一緒にこの未来に挑戦しましょう！』",
    "exampleJa": "新しい資格の取得に向けて、全力で挑戦します。",
    "exampleEn": "I will challenge myself with all my might toward acquiring a new qualification.",
    "demoQuestions": [
      {
        "question": "前人未到の記録への_______が、ついに始まりました。",
        "choices": ["挑戦", "予定", "結果", "原因"],
        "answers": ["挑戦"],
        "explanation": {
          "ja": "困難な記録への果敢な取り組みを示す「挑戦」が正解です。ハルカ部長：『素晴らしい挑戦よ！でもね、私の鉄壁の心を振り向かせるっていう超難関な挑戦も、しっかり続けなさいよね！』",
          "en": "Since it represents a bold effort toward a difficult record, 'challenge' (chōsen) is correct. Haruka: 'A wonderful challenge! But make sure to keep up the super-difficult challenge of winning over my ironclad heart too!'"
        }
      },
      {
        "question": "失敗を恐れずに、新しい仕事に_______してください。",
        "choices": ["挑戦", "予定", "説明", "案内"],
        "answers": ["挑戦"],
        "explanation": {
          "ja": "新しい仕事に果敢に取り組む「挑戦（する）」が最適です。ハルカ部長：『新しい仕事に挑戦するのね！私が24時間監視…じゃなくて、徹底サポートしてあげるから安心してやりなさい！』",
          "en": "'Challenge' (chōsen suru) is best to show boldly tackling new work. Haruka: 'Challenging new work! I will monitor you 24 hours... I mean, thoroughly support you, so do it with ease!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "友情": {
    "word": "友情",
    "reading": "ゆうじょう (yūjō)",
    "meaning": "friendship; fellowship",
    "level": "N3",
    "nuance": "Refers to the bond of friendship or fellowship between friends. Often used with 友情を深める (to deepen friendship). ⚠️ Haruka's Voice Column: 'Friendship is indeed beautiful! ...But... is the bond between you and me really just \"friendship\"?! ...N-Not that I want it to be love or anything! Gosh, forget what I just said!' / 【ハルカ部長のワンポイント指導】『友達同士の友情って、本当に美しいわよね。...でもね、あんたと私の間のこの絆って、本当にただの「友情」なわけ？！...べ、別に恋人になりたいとか、そういう意味じゃないわよ！』",
    "exampleJa": "学生時代の友情は、一生の宝物になります。",
    "exampleEn": "Friendship from student days becomes a lifetime treasure.",
    "demoQuestions": [
      {
        "question": "スポーツを通じて、お互いの_______を深めました。",
        "choices": ["友情", "予定", "結果", "原因"],
        "answers": ["友情"],
        "explanation": {
          "ja": "友人同士の温かい心のつながりを表すため「友情（を深める）」が正解です。ハルカ部長：『友情を深めたの？いいことね！でも、私との「特別な絆」を深めることも最優先事項よ！』",
          "en": "Since it represents the warm emotional bond between friends, 'friendship' (yūjō) is correct. Haruka: 'Deepened your friendship? Nice! But deepening your \"special bond\" with me is also a top priority!'"
        }
      },
      {
        "question": "_______を壊さないように、相手の気持ちを尊重しましょう。",
        "choices": ["友情", "計画", "準備", "説明"],
        "answers": ["友情"],
        "explanation": {
          "ja": "友人関係の崩壊を防ぐ文脈なので「友情（を壊さない）」が入ります。ハルカ部長：『友情を壊さないように？…じゃあ、私たちのこの甘酸っぱい関係を壊さないためには、どうすればいいか分かってる？（見つめる）』",
          "en": "Since the context is preventing the collapse of friend relations, 'friendship' (yūjō) is used. Haruka: 'To not ruin friendship? ...Then, do you know what we should do to not ruin our sweet-and-sour relationship? (stares)'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "信頼": {
    "word": "信頼",
    "reading": "しんらい (shinrai)",
    "meaning": "trust; reliance; confidence",
    "level": "N3",
    "nuance": "Refers to trust, reliance, or confidence placed in someone's character, ability, or honesty. Can be used with する as a verb (信頼する). ⚠️ Haruka's Voice Column: 'Trust is built over time. And... to be honest... I trust you more than anyone else in the entire world! ...W-What?! Stop turning red! I-It's just professional trust!' / 【ハルカ部長のワンポイント指導】『信頼関係を一朝一夕で築くことはできないわ。...でもね、私はあんたのことを、世界中の誰よりも深く信頼しているんだから。...な、何赤くなってんのよ！上司部下の仕事上の信頼の話よ！』",
    "exampleJa": "彼は仕事が丁寧なので、多くの顧客から信頼されています。",
    "exampleEn": "Because his work is thorough, he is trusted by many clients.",
    "demoQuestions": [
      {
        "question": "新しいリーダーは、チーム全員から厚い_______を得ています。",
        "choices": ["信頼", "予定", "結果", "原因"],
        "answers": ["信頼"],
        "explanation": {
          "ja": "他者から勝ち得る信用の高さを指すコロケーション「信頼（を得る）」が正解です。ハルカ部長：『厚い信頼ね！私もあんたから「一生を預けられるほどの厚い信頼」を得たいわ…って、何言わせんのよ！』",
          "en": "The collocation representing high credibility gained from others, 'gain trust' (shinrai o eru), is correct. Haruka: 'Thick trust! I also want to gain \"thick trust enough to entrust your whole life\" from you... Gosh, what are you making me say!'"
        }
      },
      {
        "question": "お互いを_______し合うことで、強いチームが作られます。",
        "choices": ["信頼", "予定", "説明", "準備"],
        "answers": ["信頼"],
        "explanation": {
          "ja": "相互に信じ頼り合う関係性「信頼（し合う）」が適切です。ハルカ部長：『信頼し合う関係！あんたが私を信じてくれるなら、私は何があってもあんたの盾になって守り抜くから！』",
          "en": "'Trust' (shinrai) is appropriate for the relationship of believing and relying on each other. Haruka: 'A relationship of mutual trust! If you believe in me, I'll be your shield and protect you no matter what!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "愛情": {
    "word": "愛情",
    "reading": "あいじょう (aijō)",
    "meaning": "love; affection",
    "level": "N3",
    "nuance": "Refers to deep love, affection, or warm caring feelings for family, partners, or friends. ⚠️ Haruka's Voice Column: 'A-Affection?! S-Stop using such highly suggestive words! My strictly scolding attitude is also a form of high-quality affection toward you! ...Wait! Forget that! That was classified!' / 【ハルカ部長のワンポイント指導】『あ、愛情？！仕事中にそんな刺激の強い言葉を使うんじゃないわよ！私の厳しい指導だって、あんたに対する最上級の「愛情表現（ツンデレ）」なんだからね！...って、今のセリフは社外秘よ！』",
    "exampleJa": "両親からたくさんの愛情を受けて育ちました。",
    "exampleEn": "I grew up receiving a lot of affection from my parents.",
    "demoQuestions": [
      {
        "question": "ペットにたっぷりと_______を注いで育てています。",
        "choices": ["愛情", "予定", "結果", "原因"],
        "answers": ["愛情"],
        "explanation": {
          "ja": "温かく慈しむ心を注ぐため「愛情（を注ぐ）」が正解です。ハルカ部長：『愛情を注ぐのね！私もあんたにたっぷりと愛情（指導）を注ぎ込んであげているんだから、感謝しなさい！』",
          "en": "Since it means pouring warm caring feelings, 'affection/love' (aijō) is correct. Haruka: 'Pouring affection! I'm pouring plenty of affection (coaching) into you too, so show some gratitude!'"
        }
      },
      {
        "question": "彼の言葉には、家族への深い_______が感じられました。",
        "choices": ["愛情", "計画", "準備", "説明"],
        "answers": ["愛情"],
        "explanation": {
          "ja": "他者を想う深く温かい愛のニュアンスを示すため「愛情」が入ります。ハルカ部長：『深い愛情ね！私のこのあんたに対する深い愛情（ツンデレ）も、早く五感で感じ取りなさいよね！』",
          "en": "To show the nuance of deep and warm love for others, 'affection' (aijō) is used. Haruka: 'Deep affection! You'd better perceive my deep affection (tsundere) for you with all your five senses quickly too!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "期待": {
    "word": "期待",
    "reading": "きたい (kitai)",
    "meaning": "expectation; anticipation; hope",
    "level": "N3",
    "nuance": "Refers to having high expectations, anticipation, or hopes for someone's success or an outcome. Can be used with する as a verb (期待する). ⚠️ Haruka's Voice Column: 'I have extremely high expectations for your future! ...S-So, don't you dare disappoint me! I'll be watching your growth closer than anyone else! ...N-Not because I'm obsessed with you!' / 【ハルカ部長のワンポイント指導】『私はあんたの将来に、ものすごく期待しているんだからね！...だ、だから、絶対に私を失望させないでよね！誰よりも近くで、あんたの成長を見守っててあげるから！』",
    "exampleJa": "新入社員の活躍に、会社全体が期待しています。",
    "exampleEn": "The entire company has high expectations for the active performance of the new employees.",
    "demoQuestions": [
      {
        "question": "親からの過度な_______は、子供にとってプレッシャーになることがあります。",
        "choices": ["期待", "予定", "結果", "原因"],
        "answers": ["期待"],
        "explanation": {
          "ja": "他者に向ける成果への望みを指す名詞「期待」が正解です。ハルカ部長：『過度な期待がプレッシャー？でも、私のあんたへの期待は、愛があるから重くないでしょ！頑張りなさい！』",
          "en": "Since it refers to wishing for others' achievements, 'expectation' (kitai) is correct. Haruka: 'Excessive expectations cause pressure? But my expectations for you have love, so they aren't heavy! Do your best!'"
        }
      },
      {
        "question": "ファンの_______に応えて、彼は見事なホームランを放ちました。",
        "choices": ["期待", "計画", "準備", "説明"],
        "answers": ["期待"],
        "explanation": {
          "ja": "望みや期待に報いる「期待に応える」のコロケーションが最適です。ハルカ部長：『期待に応える！私の「今日一緒に帰りたい」っていう無言の期待にも、早く応えなさいよ、この鈍感！』",
          "en": "The collocation representing living up to hopes or expectations, 'meet expectations' (kitai ni kotaeru), is best. Haruka: 'Meet expectations! Respond quickly to my silent expectation of \"wanting to go home together today\", you dense dummy!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "後悔": {
    "word": "後悔",
    "reading": "こうかい (kōkai)",
    "meaning": "regret; repentance",
    "level": "N3",
    "nuance": "Refers to regretting or repenting past actions or choices. Can be used with する as a verb (後悔する). ⚠️ Haruka's Voice Column: 'Never live a life of regrets! Make choices that you won't regret! And... choosing to work right next to me... is a choice you will absolutely NEVER regret! I guarantee it!' / 【ハルカ部長のワンポイント指導】『後悔するような生き方は絶対にしないで！自分で選んだ道を突き進みなさい！そして…私の隣で働くことを選んだことだけは、絶対に後悔させないからね！私が保証するわ！』",
    "exampleJa": "若い頃にもっと勉強しておけばよかったと、後悔しています。",
    "exampleEn": "I regret that I should have studied harder when I was young.",
    "demoQuestions": [
      {
        "question": "あのとき、本当のことを言わなかったことを激しく_______しています。",
        "choices": ["後悔", "予定", "結果", "原因"],
        "answers": ["後悔"],
        "explanation": {
          "ja": "過去の行動を悔やむ感情を表すため「後悔（している）」が正解です。ハルカ部長：『後悔してるの？だったら、今すぐ本当のことを言いなさい！私への愛の告白でもいいのよ！』",
          "en": "To express the emotion of repenting past actions, 'regret' (kōkai) is correct. Haruka: 'Regretting? Then say the truth right now! Even a confession of love to me is fine!'"
        }
      },
      {
        "question": "一度決めた以上、もう_______はしません。",
        "choices": ["後悔", "計画", "準備", "説明"],
        "answers": ["後悔"],
        "explanation": {
          "ja": "決意したのちに悔やむ行為を否定する「後悔（はしない）」が入ります。ハルカ部長：『後悔しない決意！素晴らしいわ！私もあんたを特別扱いしたことを、絶対に後悔しないんだからね！』",
          "en": "'Regret' (kōkai) is used to deny repenting after a decision. Haruka: 'No regret determination! Splendid! I will absolutely never regret treating you specially either!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "誤解": {
    "word": "誤解",
    "reading": "ごかい (gokai)",
    "meaning": "misunderstanding; misconception",
    "level": "N3",
    "nuance": "Refers to misunderstanding or misinterpreting someone's words, intentions, or actions. Can be used with する as a verb (誤解する). Contrast with 理解 (understanding). ⚠️ Haruka's Voice Column: 'I told you, that was a misunderstanding! I didn't prepare extra snacks just because I wanted to spend time with you or anything! ...D-Don't grin! It's just a misconception!' / 【ハルカ部長のワンポイント指導】『だから、ただの誤解だって言ってるでしょ！別にあんたとお喋りしたいからって、お茶菓子を多めに買ってきたわけじゃないわよ！...に、ニヤニヤすんじゃないわよ、誤解よ！』",
    "exampleJa": "私の言葉が足りず、彼に誤解を与えてしまいました。",
    "exampleEn": "Due to my lack of words, I caused him to have a misunderstanding.",
    "demoQuestions": [
      {
        "question": "話し合いが足りなかったため、お互いに_______が生じてしまいました。",
        "choices": ["誤解", "理解", "予定", "解決"],
        "answers": ["誤解"],
        "explanation": {
          "ja": "意思疎通のズレによる誤った解釈「誤解（が生じる）」が正解です。ハルカ部長：『誤解が生じたの？もー、私の言葉の裏にある「照れ（デレ）」を、100%正確に解釈しなさいよね！』",
          "en": "'Misunderstanding' (gokai) due to a slip in communication is correct. Haruka: 'A misunderstanding arose? Geez, interpret the \"blushing (dere)\" behind my words 100% accurately!'"
        }
      },
      {
        "question": "そんな冷たい態度を取ると、彼を_______してしまいますよ。",
        "choices": ["誤解", "計画", "準備", "説明"],
        "answers": ["誤解"],
        "explanation": {
          "ja": "相手の意図を間違って解釈する「誤解（する）」が適切です。ハルカ部長：『私の冷たい態度を誤解しないで！これは、あんたが他の女と話してたから拗ねてるだけなんだから！（あっ）』",
          "en": "'Misunderstand' (gokai suru) which means wrongly interpreting others' intent is appropriate. Haruka: 'Don't misunderstand my cold attitude! This is just me sulking because you talked with another girl! (Ah)'"
        }
      }
    ],
    "color": "#d35400"
  },
  "理解": {
    "word": "理解",
    "reading": "りかい (rikai)",
    "meaning": "understanding; comprehension",
    "level": "N3",
    "nuance": "Refers to understanding, comprehension, or empathy for a logic, meaning, or feeling. Can be used with する as a verb (理解する). Contrast with 誤解 (misunderstanding). ⚠️ Haruka's Voice Column: 'Do you really understand my feelings?! ...N-Not that I want to test your love or anything! I just mean whether you understand my scolding logic! Gosh, why are you so slow at reading between the lines!' / 【ハルカ部長のワンポイント指導】『あんた、私の本当の気持ちをちゃんと理解できてるわけ？！...べ、別にあんたの愛を試したいとかじゃなくて、私の論理的指導の話よ！なんでそんなに行間を読むのが遅いのよ！』",
    "exampleJa": "この難しい数式の内容を、ようやく理解することができました。",
    "exampleEn": "I was finally able to understand the content of this difficult mathematical formula.",
    "demoQuestions": [
      {
        "question": "お互いの立場を_______し合うことが、良好な関係を保つ秘訣です。",
        "choices": ["理解", "誤解", "予定", "関係"],
        "answers": ["理解"],
        "explanation": {
          "ja": "他者の事情や心情を察して共感する「理解（し合う）」が正解です。ハルカ部長：『私の心情を理解しなさい！私が「早く帰りなさい」って言う時は、「もっと一緒にいたい」って意味よ！』",
          "en": "Since it means sensing and empathizing with others' situations or emotions, 'understanding' (rikai) is correct. Haruka: 'Understand my heart! When I say \"Go home early\", it means \"I want to stay with you more\"!'"
        }
      },
      {
        "question": "この教科書は、初心者にも_______しやすいように書かれています。",
        "choices": ["理解", "予定", "計画", "準備"],
        "answers": ["理解"],
        "explanation": {
          "ja": "「理解しやすい」の形で、内容が分かりやすく腑に落ちやすい様子を示すため「理解」が入ります。ハルカ部長：『理解しやすい教科書？でも、私のあんたへの感情は、超難解で理解しにくいでしょ？…ふふん。』",
          "en": "In the form 'easy to understand' (rikai shiyasui) to show content is clear and easy to grasp, 'understanding' is used. Haruka: 'An easy-to-understand textbook? But my feelings for you are super complex and hard to understand, right? ...Hphm.'"
        }
      }
    ],
    "color": "#16a085"
  },
  "誤り": {
    "word": "誤り",
    "reading": "あやまり (ayamari)",
    "meaning": "error; mistake; slip",
    "level": "N3",
    "nuance": "Refers to a mistake, error, or slip (formal/written word). Contrast with 間違い (machigai, more colloquial). ⚠️ Haruka's Voice Column: 'Detecting errors in your reports is my duty! But more importantly, the biggest error in your life is not realizing how much I care about you! ...W-What?! Stop looking at me like that!' / 【ハルカ部長のワンポイント指導】『提出資料の誤り（ミス）を見つけ出すのは上司の役目よ！でもね、あんたの人生最大の誤りは、私がどれだけあんたを特別扱いしてるかに気付かないことなんだからね！』",
    "exampleJa": "レポートの中にいくつかの文法の誤りを発見しました。",
    "exampleEn": "I discovered several grammatical errors in the report.",
    "demoQuestions": [
      {
        "question": "計算の_______がないか、電卓を使って二重にチェックしました。",
        "choices": ["誤り", "予定", "結果", "原因"],
        "answers": ["誤り"],
        "explanation": {
          "ja": "計算ミスや数値のエラーを指すため「（計算の）誤り」が正解です。ハルカ部長：『誤りがないか二重チェック！でも、私の心境の計算には、一切の誤り（狂い）はないんだからね！』",
          "en": "Since it refers to a calculation mistake or numerical error, 'error' (ayamari) is correct. Haruka: 'Double check for errors! But there is absolutely zero error in the calculations of my feelings!'"
        }
      },
      {
        "question": "_______を正すことで、より正確なデータを構築できます。",
        "choices": ["誤り", "計画", "準備", "説明"],
        "answers": ["誤り"],
        "explanation": {
          "ja": "データの間違いを修正する文脈に合致するため「誤り（を正す）」が入ります。ハルカ部長：『誤りを正しなさい！あんたが「部長は怖い」って言う誤った認識を、今すぐ「優しい」に正しなさい！』",
          "en": "'Error' (ayamari) is used to fit the context of fixing mistakes in data. Haruka: 'Correct your errors! Correct your wrong perception of \"the manager is scary\" to \"sweet\" right now!'"
        }
      }
    ],
    "color": "#c0392b"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 9 (13 WORDS - SESSION 5 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P9)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 5 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
