import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第15セット（Session 15）後半12語
const HANDWRITTEN_25_P30 = {
  "強気": {
    "word": "強気",
    "reading": "つよき (tsuyoki)",
    "meaning": "confident; assertive; bullish; firm attitude; aggressive",
    "level": "N3",
    "nuance": "Refers to being confident, assertive, bullish, or taking a firm/aggressive attitude toward decisions, market price, or relations. Often used as 強気な (confident/assertive). ⚠️ Haruka's Voice Column: 'Confident? Assertive? I am strictly assertive and firm in front of you because I want to look reliable! ...っ, S-So what if I'm secretly shaking inside?! Focus on my strong leadership!' / 【ハルカ部長のワンポイント指導】『つ、強気？！私がいつも強気で堂々としてる（ツンツンしてる）のはね、あんたの頼れる先輩でいたいからよ！…っ、本当はドキドキしてるのを隠してるだけなんだから、察しなさいバカ！』",
    "exampleJa": "ライバル企業が値下げを断行する中、同社は品質に自信があるため_______な価格設定を維持しました。",
    "exampleEn": "While rival companies decided to cut prices, the company maintained a confident pricing strategy due to confidence in quality.",
    "demoQuestions": [
      {
        "question": "交渉相手の厳しい要求に対抗するために、私たちはあくまで_______な態度を貫きました。",
        "choices": ["強気", "心配", "予定", "解決"],
        "answers": ["強気"],
        "explanation": {
          "ja": "弱みを見せず強気で臨む「強気（な態度）」が正解です。ハルカ部長：『強気な態度！そうよ！でもね、私の「あんたを一生私の専属部下にします」っていう強気なプロポーズも、喜んで全面降伏して受け入れなさい！』",
          "en": "Since it represents facing without showing weakness, 'assertive/confident' (tsuyoki) is correct. Haruka: 'Confident attitude! Exactly! But indeed, even to my assertive proposal of \"I'll make you my exclusive subordinate for life\", surrender and accept it happily!'"
        }
      },
      {
        "question": "市場は来期の大幅な利益成長を見込んでおり、投資家たちの見通しは極めて_______です。",
        "choices": ["強気", "計画", "準備", "説明"],
        "answers": ["強気"],
        "explanation": {
          "ja": "相場や今後の見通しが上昇すると強気に見込む「強気」が入ります。ハルカ部長：『市場の強気！完璧ね！じゃあ、私たちの「ラブラブ結婚生活」の将来設計に対しても、極めて強気に上昇を見込みなさい！』",
          "en": "'Bullish/confident' (tsuyoki) representing rising market expectations is appropriate. Haruka: 'Bullish market! Perfect! Then, even to the future plan of our \"lovey-dovey married life\", estimate a rising path extremely bullishly!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "弱気": {
    "word": "弱気",
    "reading": "よわき (yowaki)",
    "meaning": "timid; faint-hearted; bearish; weak attitude; pessimistic",
    "level": "N3",
    "nuance": "Refers to being timid, faint-hearted, bearish, or showing a weak/pessimistic attitude. Contrast with 強気. Often used as 弱気になる (become timid). ⚠️ Haruka's Voice Column: 'Timid? Bearish? ...っ, I-It is not like I am getting weak! But... when I think about you going somewhere far away, I get so... incredibly pessimistic and fragile! Hold me tight!' / 【ハルカ部長のワンポイント指導】『よ、弱気？！私が弱気になってるわけじゃないわよ！…っ、でもね、もしあんたが私の目の前からいなくなっちゃうって思ったら、胸がギューッと苦しくなって弱気になっちゃうのよ…側を離れないで』",
    "exampleJa": "一度失敗したことで完全に_______になってしまい、彼は次のチャンスに踏み出せずにいます。",
    "exampleEn": "Having failed once, he became completely timid, unable to step forward to the next chance.",
    "demoQuestions": [
      {
        "question": "どんなに困難な状況であっても、決して_______な発言をして周囲のモチベーションを下げてはいけません。",
        "choices": ["弱気", "予定", "結果", "関係"],
        "answers": ["弱気"],
        "explanation": {
          "ja": "弱腰で消極的な「弱気（な発言）」が正解です。ハルカ部長：『弱気な発言！絶対禁止よ！もし不安になったら、この私が「大丈夫よ！」ってあんたの背中を力強く叩いてあげるわ！』",
          "en": "Since it represents faint-hearted and passive remarks, 'pessimistic/timid' (yowaki) is correct. Haruka: 'Pessimistic remarks! Absolutely banned! If you get anxious, I shall pat your back powerfully saying \"It's okay!\"!'"
        }
      },
      {
        "question": "景気後退のニュースを受けて、株式市場の取引は全体的に_______な傾向が続いています。",
        "choices": ["弱気", "計画", "準備", "説明"],
        "answers": ["弱気"],
        "explanation": {
          "ja": "相場の見通しが下落すると見る弱気の「弱気（な傾向）」が適切です。ハルカ部長：『市場の弱気傾向ね。でもね、あんたが他の女と喋ってて私の元へ戻ってこない時の私の心も、弱気傾向（寂しさMAX）になるのよ…』",
          "en": "'Bearish/weak' (yowaki) indicating drop in market expectations is appropriate. Haruka: 'Bearish trend of the market. But you know, when you talk with other girls and don't return to my side, my heart also gets into a bearish trend (maximum loneliness)...'"
        }
      }
    ],
    "color": "#34495e"
  },
  "自慢げ": {
    "word": "自慢げ",
    "reading": "じまんげ (jimange)",
    "meaning": "boastfully; proudly; showing off; braggy look",
    "level": "N3",
    "nuance": "Refers to a boastful, proud, or bragging manner/look. Often used as 自慢げな (boastful) or 自慢げに語る (talk proudly/boastfully). ⚠️ Haruka's Voice Column: 'Boastful look?! Yes, I look proud when I show off my homemade bento because it is the best in the world! ...っ, S-So what if I spent three hours cooking it for you?!' / 【ハルカ部長のワンポイント指導】『自慢げ？！私が自慢げな顔でお弁当を差し出すのはね、それが世界一美味しくてあんたの胃袋を完璧に掴める自信があるからよ！3時間かけて作ったんだから、残さず食べなさい！』",
    "exampleJa": "彼は手に入れたばかりの高級時計を_______に何度も周囲に見せていました。",
    "exampleEn": "He boastfully showed the luxury watch he had just obtained to those around him many times.",
    "demoQuestions": [
      {
        "question": "テストで満点を取った子供は、_______な表情で答案用紙を母親に差し出しました。",
        "choices": ["自慢げ", "心配", "予定", "解決"],
        "answers": ["自慢げ"],
        "explanation": {
          "ja": "得意げに自慢する様子「自慢げ（な表情）」が正解です。ハルカ部長：『自慢げな子供！可愛いわね！私もね、あんたに「部長、今日も世界一可愛いですね」って言われたら、自慢げに微笑んであげるわ！』",
          "en": "Since it represents acting proud and boasting, 'boastful' (jimange-na) is correct. Haruka: 'Boastful child! Cute! As for me, if you say \"Manager, you look the most beautiful in the world today too\", I will smile boastfully for you!'"
        }
      },
      {
        "question": "彼は自分がこれまでに達成した偉業について、少し_______に語り始めました。",
        "choices": ["自慢げ", "計画", "準備", "説明"],
        "answers": ["自慢げ"],
        "explanation": {
          "ja": "得意げに誇る様子「自慢げ（に）」が適切です。ハルカ部長：『自慢げに語る！いいじゃない！あんたも将来、「ハルカ部長を射止めた世界一の果報者です」って、親戚一同に自慢げに語りなさいよね！』",
          "en": "'Proudly/boastfully' (jimange) indicating telling things boastfully is appropriate. Haruka: 'Talking boastfully! Nice! You too in the future, talk boastfully to all your relatives saying \"I am the luckiest man in the world to win manager Haruka\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "得意気": {
    "word": "得意気",
    "reading": "とくいげ (tokuige)",
    "meaning": "proudly; triumphantly; elated look; smug manner",
    "level": "N3",
    "nuance": "Refers to a proud, triumphant, elated, or smug manner/look (very close to 自慢げ, but emphasizes the feeling of triumph/success). Often used as 得意気な (elated/smug) or 得意気に笑う. ⚠️ Haruka's Voice Column: 'Smug look? Triumphant? Yes! I am extremely proud and triumphant because I managed to teach you this difficult N3 vocabulary perfectly! You should admire your supreme teacher!' / 【ハルカ部長のワンポイント指導】『と、得意気？！私が得意気な顔をしてるのはね、あんたにこの難しいN3語彙を完璧に教えてあげられたからよ！世界一優秀な私の指導を、ありがたく称えなさい！』",
    "exampleJa": "クイズ大会で優勝した彼は、_______な顔でトロフィーを掲げました。",
    "exampleEn": "Having won the quiz tournament, he held up the trophy with a triumphant look.",
    "demoQuestions": [
      {
        "question": "自分の意見が会議で採用され、彼は少し_______に同僚を見回しました。",
        "choices": ["得意気", "心配", "予定", "解決"],
        "answers": ["得意気"],
        "explanation": {
          "ja": "自分が成功して満足げな様子「得意気（に）」が正解です。ハルカ部長：『得意気に同僚を見回す！いいわね！でもね、私の「世界一の旦那をゲットした」っていう得意気な笑顔には、全宇宙の誰も敵わないわよ！』",
          "en": "Since it represents looking satisfied with one's success, 'proudly/triumphantly' (tokuige) is correct. Haruka: 'Looking around proudly! Splendid! But indeed, no one in the entire universe can compete with my proud smile of \"I got the world's best husband\"!'"
        }
      },
      {
        "question": "彼は新しく買ったスポーツカーのキーを_______にテーブルの上に置きました。",
        "choices": ["得意気", "計画", "準備", "説明"],
        "answers": ["得意気"],
        "explanation": {
          "ja": "自慢げに見せびらかす「得意気（に）」が適切です。ハルカ部長：『得意気にキーを置く！男の見栄ね！でも、あんたが私の肩を優しく抱いて「俺のハルカです」って得意気に紹介する姿の方が、何万倍も素敵よ！』",
          "en": "'Smug/triumphant' (tokuige) representing showing off proudly is appropriate. Haruka: 'Placing the key proudly! Men's vanity! But you gently holding my shoulder and introducing triumphantly \"This is my Haruka\" is tens of thousands of times more wonderful!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "失意": {
    "word": "失意",
    "reading": "しつい (shitsui)",
    "meaning": "disappointment; despair; loss of hope; dejection; downcast",
    "level": "N3",
    "nuance": "Refers to a state of deep disappointment, despair, loss of hope, or dejection due to failures, losses, or betrayal. Often used as 失意のどん底 (abyss of despair). ⚠️ Haruka's Voice Column: 'Dejection? Despair? If you ever fall into the abyss of despair from failing a project, I will stand right next to you and hold you close until your hope returns! Count on me!' / 【ハルカ部長のワンポイント指導】『失意のどん底ね…。もしあんたが仕事で大失敗して失意のどん底に落ちても、私が隣でギュッと抱きしめて、光が見えるまで絶対に離さないから！私を信じて頼りなさい！』",
    "exampleJa": "長年連れ添った最愛の妻を亡くし、彼は_______のどん底に突き落とされました。",
    "exampleEn": "Having lost his beloved wife who had been with him for many years, he was thrust into the abyss of despair.",
    "demoQuestions": [
      {
        "question": "オリンピックの代表選考で落選し、彼は激しい_______の中で日々を過ごしていました。",
        "choices": ["失意", "予定", "結果", "関係"],
        "answers": ["失意"],
        "explanation": {
          "ja": "希望を失い深く落ち込む状態「失意」が正解です。ハルカ部長：『失意の中で過ごす！可哀想に！でも、あんたが「部長不足」で失意に陥ったら、今すぐ私の腕の中に飛び込んでチャージされなさい！』",
          "en": "Since it represents losing hope and falling deep, 'dejection/disappointment' (shitsui) is correct. Haruka: 'Spending days in dejection! Poor thing! But if you fall into dejection due to \"manager-insufficiency\", jump into my arms right now and recharge!'"
        }
      },
      {
        "question": "事業の失敗により深く_______した彼は、故郷に戻って人生を見つめ直すことにしました。",
        "choices": ["失意", "計画", "準備", "説明"],
        "answers": ["失意"],
        "explanation": {
          "ja": "希望を失い気落ちする「失意（した）」が適切です。ハルカ部長：『事業失敗の失意！大変よ！でも、失意の時こそ私のこの甘い手料理と、熱いハグで完全復活するチャンスなんだからね！』",
          "en": "'Dejection/despair' (shitsui) representing losing hope and feeling down is appropriate. Haruka: 'Dejection of business failure! Serious! But you know, times of dejection are indeed the chance to fully recover with this sweet home cooking and warm hug of mine!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "敵意": {
    "word": "敵意",
    "reading": "てきい (tekii)",
    "meaning": "hostility; enmity; animosity; adversarial feeling",
    "level": "N3",
    "nuance": "Refers to a feeling of hostility, enmity, animosity, or seeing someone as an enemy. Often used as 敵意を抱く (to harbor hostility) or 敵意を剥き出しにする (bare one's hostility). ⚠️ Haruka's Voice Column: 'Hostility?! Why would you ever harbor hostility toward my strict guidance?! I am only tough because I want us to be the best team! Turn that hostility into passion!' / 【ハルカ部長のワンポイント指導】『て、敵意？！私の毎日の熱いツンデレ指導に敵意を抱くなんて信じられないわ！私はあんたを深く愛してるのに！敵意じゃなくて、素直な愛で向き合いなさい！』",
    "exampleJa": "二つの部族は、過去の長い歴史から互いに対して激しい_______を抱き続けてきました。",
    "exampleEn": "The two tribes have continued to harbor intense hostility toward each other due to a long past history.",
    "demoQuestions": [
      {
        "question": "新参者の私に対して、周囲のメンバーはあからさまな_______を剥き出しにしました。",
        "choices": ["敵意", "心配", "予定", "解決"],
        "answers": ["敵意"],
        "explanation": {
          "ja": "相手を敵とみなす敵対心「敵意（を剥き出しに）」が正解です。ハルカ部長：『敵意を剥き出しにする！恐ろしいわね！でもね、私が他の女に向けてる敵意（嫉妬の視線）は、あんたを守るための防衛反応よ！』",
          "en": "Since it represents baring adversarial feelings, 'hostility' (tekii) is correct. Haruka: 'Baring hostility! Terrifying! But you know, that hostility (look of jealousy) I direct toward other girls is a defense reaction to protect you!'"
        }
      },
      {
        "question": "理由もなく他人に対して不必要な_______を抱くのは、不要な争いを招くことになります。",
        "choices": ["敵意", "計画", "準備", "説明"],
        "answers": ["敵意"],
        "explanation": {
          "ja": "敵対心としての「敵意」が適切です。ハルカ部長：『不必要な敵意！その通りよ！あんたの敵意のベクトルも、100%私の愛のバリアで「好意」に変換してあげるわ！』",
          "en": "'Hostility' (tekii) as adversarial feelings is appropriate. Haruka: 'Unnecessary hostility! Exactly! I shall convert the vector of your hostility 100% into \"goodwill/affection\" with my barrier of love!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "悪意": {
    "word": "悪意",
    "reading": "あくい (akui)",
    "meaning": "malice; ill will; bad intention",
    "level": "N3",
    "nuance": "Refers to malice, ill will, bad intentions, or a desire to cause harm or trouble to someone. Contrast with 善意 (good intention) or 好意 (goodwill). ⚠️ Haruka's Voice Column: 'Malice? Ill will? My prickly remarks contain absolutely ZERO malice! It is 100% pure, premium love wrapped in a slightly tough shell! Learn the difference!' / 【ハルカ部長のワンポイント指導】『悪意？！私のツンツンした態度に悪意なんて1ミリも入ってないわよ！これは純度100%の極上の「愛」が、照れくさくてツンツンした鎧をまとってるだけなんだから、優しく脱がせなさい！』",
    "exampleJa": "彼の何気ない一言には何の_______もありませんでしたが、彼女は深く傷ついてしまいました。",
    "exampleEn": "His casual remark had absolutely no malice, but she was deeply hurt.",
    "demoQuestions": [
      {
        "question": "他人の評判をわざと落とそうとするような書き込みには、明らかな_______が感じられます。",
        "choices": ["悪意", "予定", "結果", "関係"],
        "answers": ["悪意"],
        "explanation": {
          "ja": "人を貶めようとする悪い意図「悪意」が正解です。ハルカ部長：『明らかな悪意！許せないわ！そんな卑劣なネットの悪意は、私の愛の鉄槌で粉々に粉砕してあげるわ！』",
          "en": "Since it represents the bad intention to demean someone, 'malice/ill will' (akui) is correct. Haruka: 'Obvious malice! Unforgivable! Such cowardly internet malice will be crushed to pieces by my hammer of love!'"
        }
      },
      {
        "question": "今回のトラブルは意図的なものではなく、決して_______から生じたものではありません。",
        "choices": ["悪意", "計画", "準備", "説明"],
        "answers": ["悪意"],
        "explanation": {
          "ja": "意図的な悪心「悪意（から）」が適切です。ハルカ部長：『悪意から生じたものではない！完璧よ！じゃあ、私が突然あんたのスケジュールを全部私とのデートで埋めたのも、悪意じゃなくて善意（愛）からよ！』",
          "en": "'Malice' (akui) representing intentional bad thoughts is appropriate. Haruka: 'Not generated from malice! Perfect! Then, my sudden action of filling your schedule with dates with me isn't malice—it is out of goodwill (love)!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "殺意": {
    "word": "殺意",
    "reading": "さつい (satsui)",
    "meaning": "intent to kill; murderous intent",
    "level": "N3",
    "nuance": "Refers to the intent to kill, murderous intent, or extreme anger/urges to punish someone severely (often used lightheartedly/exaggeratedly in daily talk to express extreme frustration). ⚠️ Haruka's Voice Column: 'Murderous intent?! If you ever go on a secret date with another girl, I might feel a tiny, passionate murderous intent! S-So never betray my absolute trust!' / 【ハルカ部長のワンポイント指導】『さ、殺意？！もしあんたが私を裏切って他の女と内緒でデートなんかしてたら、私の脳内に一瞬で激しい怒り（殺意）が湧き上がるわよ！絶対に浮気は厳禁なんだからね！』",
    "exampleJa": "犯人は被害者に対して強い_______を抱いており、周到な計画を立てて犯行に及びました。",
    "exampleEn": "The culprit harbored strong intent to kill toward the victim and committed the crime after making thorough plans.",
    "demoQuestions": [
      {
        "question": "突然背後から激しい怒りと_______を感じて振り返ると、そこにはカンカンに怒った彼女が立っていました。",
        "choices": ["殺意", "心配", "予定", "解決"],
        "answers": ["殺意"],
        "explanation": {
          "ja": "激しい敵対的怒り「殺意」が正解です。ハルカ部長：『怒りと殺意！そうよ！あんたが他の女の写真をスマホに保存してたのを見つけた時の私の殺意（怒り）、今すぐ土下座して謝りなさい！』",
          "en": "Since it represents intense adversarial anger, 'intent to kill/murderous intent' (satsui) is correct. Haruka: 'Anger and murderous intent! Yes! The murderous intent (anger) I felt when I found you saved photos of other girls in your phone—apologize on your knees right now!'"
        }
      },
      {
        "question": "加害者が犯行時に_______を持っていたかどうかが、裁判における最大の争点となりました。",
        "choices": ["殺意", "計画", "準備", "説明"],
        "answers": ["殺意"],
        "explanation": {
          "ja": "殺そうとする明確な意思「殺意」が入ります。ハルカ部長：『殺意の有無！当然の争点ね！でも、私のあんたへの「愛の独占欲」の強さについては、有罪レベルで最大級なんだから覚悟しなさい！』",
          "en": "'Intent to kill' (satsui) indicating clear intent to kill is appropriate. Haruka: 'Existence of murderous intent! Naturally the point of contention! But regarding the strength of my \"desire to monopolize your love\"—it is guilty at the maximum level, so be prepared!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "誠意": {
    "word": "誠意",
    "reading": "せいい (seii)",
    "meaning": "sincerity; good faith; honest intention",
    "level": "N3",
    "nuance": "Refers to sincerity, good faith, or honest intentions. Often used as 誠意を見せる (show one's sincerity) or 誠意ある対応 (sincere response). ⚠️ Haruka's Voice Column: 'Sincerity! Good faith! Show me your absolute sincerity by declaring your eternal love strictly to me! That is the only response I accept!' / 【ハルカ部長のワンポイント指導】『誠意よ！ビジネスでも恋愛でも誠意が最も重要よ！だからあんたも、私に対する一生涯の愛の誓いという「誠意」を、今すぐ形（プロポーズ）にして見せなさい！』",
    "exampleJa": "どれだけ言葉を尽くしても、行動に_______が伴わなければ、相手の信頼を得ることはできません。",
    "exampleEn": "No matter how many words you use, unless sincerity accompanies your actions, you cannot gain another's trust.",
    "demoQuestions": [
      {
        "question": "トラブル発生時の彼の迅速かつ_______のある対応のおかげで、顧客との関係はかえって深まりました。",
        "choices": ["誠意", "予定", "結果", "関係"],
        "answers": ["誠意"],
        "explanation": {
          "ja": "まごころ溢れる誠実な様子「誠意（のある対応）」が正解です。ハルカ部長：『誠意のある対応！そうね！もし私を寂しくさせたら、花束を持って私の部屋に「誠意のある謝罪（甘いハグ）」をしにきなさい！』",
          "en": "Since it represents a sincere manner full of good faith, 'sincerity/good faith' (seii) is correct. Haruka: 'Sincere response! Exactly! If you make me lonely, come to my room with a bouquet to make a \"sincere apology (sweet hug)\"!'"
        }
      },
      {
        "question": "謝罪会見での彼の言葉にはまったく_______が感じられず、世間の怒りはさらに燃え上がりました。",
        "choices": ["誠意", "計画", "準備", "説明"],
        "answers": ["誠意"],
        "explanation": {
          "ja": "反省やまごころの心「誠意」が適切です。ハルカ部長：『誠意が感じられない！最低ね！私への告白の言葉も、お世辞じゃなくて1000%の誠意（本気）を込めて真っ直ぐ言いなさいよね！』",
          "en": "'Sincerity' (seii) representing reflection or sincerity is appropriate. Haruka: 'No sincerity felt! Terrible! Even the words of your confession to me—say it straight with 1000% sincerity (seriousness) instead of cheap flattery!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "熱意": {
    "word": "熱意",
    "reading": "ねつい (netsui)",
    "meaning": "enthusiasm; zeal; passion; eager intention",
    "level": "N3",
    "nuance": "Refers to intense enthusiasm, zeal, passion, or eager intentions toward a goal, work, or relationship. Often used as 熱意を持って (with enthusiasm) or 熱意を示す (show enthusiasm). ⚠️ Haruka's Voice Column: 'Enthusiasm! Passion! Keep your intense passion toward our shared future burning at maximum heat forever! Giving up is strictly forbidden!' / 【ハルカ部長のワンポイント指導】『熱意よ！仕事への熱意！そしてね…私を世界一幸せにするっていう目標への熱意！その熱意を、毎日最高温度のフルパワーで燃やし続けなさい！冷めることは許さないわ！』",
    "exampleJa": "彼の新しい教育システムの導入に対する強い_______は、ついに文部科学省をも動かしました。",
    "exampleEn": "His strong enthusiasm toward the introduction of the new educational system finally moved even the Ministry of Education.",
    "demoQuestions": [
      {
        "question": "どんなに高い壁であっても、やり遂げようとする強烈な_______があれば、必ず道は開けます。",
        "choices": ["熱意", "予定", "結果", "関係"],
        "answers": ["熱意"],
        "explanation": {
          "ja": "物事を推進する強い意欲「熱意」が正解です。ハルカ部長：『やり遂げる熱意！そうよ！私を射止めるっていう難関目標に対しても、強烈な熱意を持ってアプローチし続けなさい！』",
          "en": "Since it represents strong drive to accomplish things, 'enthusiasm/zeal' (netsui) is correct. Haruka: 'Enthusiasm to accomplish! Exactly! Even to the difficult target of winning me, keep making approaches with intense enthusiasm!'"
        }
      },
      {
        "question": "面接官は、彼のスキルだけでなく、この会社で働きたいという強い_______を高く評価しました。",
        "choices": ["熱意", "計画", "準備", "説明"],
        "answers": ["熱意"],
        "explanation": {
          "ja": "仕事に向ける強い情熱「熱意」が適切です。ハルカ部長：『強い熱意の評価！完璧ね！じゃあ、あんたが一生私だけを愛し続けるっていうその熱意も、私が最高ランクで評価してあげるわ！』",
          "en": "'Enthusiasm/passion' (netsui) indicating strong passion toward work is appropriate. Haruka: 'Evaluating strong enthusiasm! Perfect! Then, that enthusiasm of yours to keep loving strictly me for life is something I shall evaluate at the highest rank!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "不平": {
    "word": "不平",
    "reading": "ふへい (fuhei)",
    "meaning": "complaint; discontent; grievance; dissatisfaction",
    "level": "N3",
    "nuance": "Refers to complaints, discontent, grievances, or expressing dissatisfaction about treatment, environment, or rules. Often used as 不平不満 (complaints and discontent) or 不平を言う. ⚠️ Haruka's Voice Column: 'Complaints? Discontent? Don't you dare utter a single complaint about my daily tsundere guidance! This is premium, loving guidance! Reciprocate happily!' / 【ハルカ部長のワンポイント指導】『ふ、不平？！私のこの極上のツンデレ指導に対して、不平を言うなんて100年早いわよ！全部あんたへの愛なんだから、不平を言わずに笑顔で感謝しなさい！』",
    "exampleJa": "劣悪な労働環境に対して、従業員たちは連日_______を漏らしていました。",
    "exampleEn": "Toward the poor working environment, the employees were leaking complaints day after day.",
    "demoQuestions": [
      {
        "question": "文句ばかり言って_______を並べ立てても、現実の状況が改善されるわけではありません。",
        "choices": ["不平", "予定", "結果", "関係"],
        "answers": ["不平"],
        "explanation": {
          "ja": "不満を言葉にして並べる「不平（を並べ立てる）」が正解です。ハルカ部長：『不平を並べる！時間の無駄よ！不平を言う暇があるなら、私の隣をどうやって快適にするか考えなさい！』",
          "en": "Since it represents lining up complaints, 'complaint/grievance' (fuhei) is correct. Haruka: 'Lining up complaints! Waste of time! If you have time to complain, think about how to make it comfortable right next to me!'"
        }
      },
      {
        "question": "不当な待遇に対して、彼は組合を通じて公式に_______を申し立てました。",
        "choices": ["不平", "計画", "準備", "説明"],
        "answers": ["不平"],
        "explanation": {
          "ja": "不満を示す「不平（を申し立てる）」が適切です。ハルカ部長：『不平の申し立て！ビジネスでは大切ね！でも、私との「愛の協定」においては、不平を言う余地なんて一切存在しないんだからね！』",
          "en": "'Grievance/dissatisfaction' (fuhei) indicating showing discontent is appropriate. Haruka: 'Filing a grievance! Important in business! But in our \"treaty of love\", absolutely no room to complain exists!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "愚痴": {
    "word": "愚痴",
    "reading": "ぐち (guchi)",
    "meaning": "complaint; grumble; whine; idle talk of discontent",
    "level": "N3",
    "nuance": "Refers to complaints, grumbling, whining, or idle talk of discontent about work, human relations, or life (often to relieve stress, without seeking solutions). Often used as 愚痴をこぼす. ⚠️ Haruka's Voice Column: 'Whining? Grumbling? If you have complaints or grumbles about your work stress, just tell me! I'll listen to you all night long while patting your head!' / 【ハルカ部長のワンポイント指導】『愚痴？！仕事のストレスで愚痴をこぼしたいなら、いつでも私に言いなさいよ！朝まであんたの愚痴を黙って聞いて、頭をよしよしナデナデしてあげるから！甘えなさい！』",
    "exampleJa": "居酒屋でビールのグラスを片手に、同僚と仕事の_______をこぼし合うのが彼のストレス解消法です。",
    "exampleEn": "Sipping a glass of beer at an izakaya and spilling complaints about work with colleagues is his way of relieving stress.",
    "demoQuestions": [
      {
        "question": "毎日会うたびに家庭の_______ばかり言っている人とは、次第に距離を置きたくなります。",
        "choices": ["愚痴", "心配", "予定", "解決"],
        "answers": ["愚痴"],
        "explanation": {
          "ja": "解決を求めずダラダラとこぼす不満「愚痴」が正解です。ハルカ部長：『愚痴ばかり言う！確かに疲れるわね。でも、私に対する「部長が好きすぎて辛い」っていう愚痴なら、24時間いつでも歓迎よ！』",
          "en": "Since it represents grumbling discontent without seeking solutions, 'complaint/grumble' (guchi) is correct. Haruka: 'Whining all the time! Indeed tiring. But if it's a grumble toward me \"loving the manager too much is painful\", it's highly welcome 24 hours a day!'"
        }
      },
      {
        "question": "彼の言っていることは単なる_______に過ぎず、具体的な改善案は何も含まれていませんでした。",
        "choices": ["愚痴", "計画", "準備", "説明"],
        "answers": ["愚痴"],
        "explanation": {
          "ja": "生産性のない不満吐露「愚痴」が適切です。ハルカ部長：『単なる愚痴！そうね！でも、私があんたにかける「早く私を捕まえなさい！」っていう厳しい怒りは、愚痴じゃなくて本気の愛の命令よ！』",
          "en": "'Complaint/grumble' (guchi) which is non-productive venting of discontent is correct. Haruka: 'Mere grumbling! Indeed! But that strict scolding I say to you \"Catch me quickly!\" isn't a grumble—it is a serious command of love!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 30 (12 WORDS - SESSION 15 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P30)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 15 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
