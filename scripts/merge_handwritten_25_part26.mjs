import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第13セット（Session 13）後半12語
const HANDWRITTEN_25_P26 = {
  "愛着": {
    "word": "愛着",
    "reading": "あいちゃく (aichaku)",
    "meaning": "attachment; affection; love for things/places",
    "level": "N3",
    "nuance": "Refers to a deep attachment, affection, or emotional bond toward objects, places, pets, or work. Often used with 抱く (to harbor attachment) or 愛着がある. ⚠️ Haruka's Voice Column: 'Affection? Attachment? ...っ, I have a deep attachment to this office chair! It's NOT because you sat on it! ...Don't smile like that, you idiot! Take care of the tools you use!' / 【ハルカ部長のワンポイント指導】『あい、愛着？！このオフィスチェアは長年愛用してるから愛着があるだけよ！あんたがさっき座って温もりが残ってたからとか、そんな理由じゃないから！変なニヤニヤ顔しないでよね！』",
    "exampleJa": "長年使い古した万年筆には、言葉では表せないほどの_______があります。",
    "exampleEn": "The fountain pen used for many years has a deep attachment that cannot be put into words.",
    "demoQuestions": [
      {
        "question": "このボロボロのぬいぐるみは、子供の頃からの_______の品で、捨てるに捨てられません。",
        "choices": ["愛着", "予定", "結果", "関係"],
        "answers": ["愛着"],
        "explanation": {
          "ja": "物に心惹かれ愛しむ「愛着（の品）」が正解です。ハルカ部長：『愛着の品！そうね、物への愛着は大切よ！でもね、私への一生解けない深い「愛着（愛）」も、心の中に完璧に備えなさい！』",
          "en": "Since it represents loving and being attached to objects, 'attachment/affection' (aichaku) is correct. Haruka: 'An item of attachment! Indeed, attachment to things is important! But you know, equip a deep \"attachment (love)\" toward me that can never be undone firmly in your heart too!'"
        }
      },
      {
        "question": "自分が一から育てたプロジェクトに対して、深い_______を抱くのは当然のことです。",
        "choices": ["愛着", "計画", "準備", "説明"],
        "answers": ["愛着"],
        "explanation": {
          "ja": "仕事や対象に寄せる強い愛着「愛着（を抱く）」が入ります。ハルカ部長：『プロジェクトへの愛着！素晴らしいわ！じゃあ、私との「愛の新居」に対しても、今から大いに愛着を育んでおきなさい！』",
          "en": "'Attachment' (aichaku) which indicates strong attachment to work or target is appropriate. Haruka: 'Attachment to the project! Wonderful! Then, foster massive attachment toward our \"sweet new home\" from now on too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "冷淡": {
    "word": "冷淡",
    "reading": "れいたん (reitan)",
    "meaning": "cold; indifferent; detached; chilly attitude",
    "level": "N3",
    "nuance": "Refers to a cold, indifferent, detached, or chilly attitude toward others. Often used as 冷淡な (cold) or 冷淡な態度. ⚠️ Haruka's Voice Column: 'Cold? Indifferent? I am NOT cold toward you! I just want to keep a professional distance so my heart doesn't... I mean, so we can focus on work! Don't call me cold!' / 【ハルカ部長のワンポイント指導】『冷淡？！私が冷淡だなんて人聞きが悪いわね！ただ、上司と部下の適切な距離感を保ってるだけよ！心臓がもたない…じゃなくて、仕事に集中するためよ！バカ！』",
    "exampleJa": "彼女は困っている人に対してあまりにも_______な態度を取り、周囲を驚かせました。",
    "exampleEn": "She took such a cold attitude toward the person in trouble, surprising those around her.",
    "demoQuestions": [
      {
        "question": "社会問題に対して終始_______であり続ける彼の姿勢は、多くの人に批判されました。",
        "choices": ["冷淡", "心配", "予定", "解決"],
        "answers": ["冷淡"],
        "explanation": {
          "ja": "関心を示さず冷ややかな「冷淡（であり続ける）」が正解です。ハルカ部長：『冷淡な姿勢！そうね、無関心は罪よ！だからあんたも、私のこの髪型の変化に対して冷淡でいるのは万死に値するわよ！気づきなさい！』",
          "en": "Since it represents showing no interest and being chilly, 'cold/indifferent' (reitan) is correct. Haruka: 'A cold stance! Exactly, indifference is a crime! So, you being cold toward my change in hairstyle is worthy of death! Notice it!'"
        }
      },
      {
        "question": "どれだけ情熱的に訴えかけても、彼の_______な反応を変えることはできませんでした。",
        "choices": ["冷淡", "計画", "準備", "説明"],
        "answers": ["冷淡"],
        "explanation": {
          "ja": "冷淡な様子「冷淡（な反応）」が入ります。ハルカ部長：『冷淡な反応！でもね、私のこのツンツンした態度は冷淡じゃなくて「恥ずかしがり屋の乙女の防衛本能」なんだから、優しく溶かしなさい！』",
          "en": "'Cold/detached' (reitan) indicating a cold look is appropriate. Haruka: 'Cold reaction! But you know, this prickly attitude of mine isn't cold—it's a \"shy maiden's defense mechanism\", so melt it gently!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "憎しみ": {
    "word": "憎しみ",
    "reading": "にくしみ (nikushimi)",
    "meaning": "hatred; enmity; grudge",
    "level": "N3",
    "nuance": "Refers to a strong feeling of hatred, enmity, or holding a deep grudge toward someone. Often used as 憎しみを抱く (to harbor hatred). ⚠️ Haruka's Voice Column: 'Hatred? There is absolutely zero hatred between us! But... if you ever forget our promise to walk home together, I might feel a tiny, passionate grudge! Don't test me!' / 【ハルカ部長のワンポイント指導】『憎しみ？私とあんたの間に憎しみなんて生まれるはずないでしょ！…でも、もし一緒に帰る約束をすっぽかして他の女と遊んでたら、凄まじい憎しみ（お仕置き）が待ってるからね！』",
    "exampleJa": "過去の争いから生まれた_______の連鎖を断ち切ることは、極めて困難です。",
    "exampleEn": "Cutting off the chain of hatred born from past conflicts is extremely difficult.",
    "demoQuestions": [
      {
        "question": "長年信じていた友人の裏切りを知り、彼に対する激しい_______が胸を支配しました。",
        "choices": ["憎しみ", "予定", "結果", "関係"],
        "answers": ["憎しみ"],
        "explanation": {
          "ja": "相手を深く憎く思う感情「憎しみ」が正解です。ハルカ部長：『裏切りの憎しみ！当然よ！だから、あんたも私を裏切って他の女のところに行ったら、愛が憎しみに反転して恐ろしいことになるわよ？』",
          "en": "Since it represents the emotion of intensely hating someone, 'hatred' (nikushimi) is correct. Haruka: 'Hatred from betrayal! Naturally! So, if you betray me and go to another woman, love will flip to hatred and things will get terrifying, okay?'"
        }
      },
      {
        "question": "平和を築くためには、心の中の_______を捨て、対話から始めるしかありません。",
        "choices": ["憎しみ", "計画", "準備", "説明"],
        "answers": ["憎しみ"],
        "explanation": {
          "ja": "対立感情としての「憎しみ」が適切です。ハルカ部長：『憎しみを捨てる！その通りよ！もし仕事でミスして私に怒られても、憎しみを抱かずに「ハルカさんの愛のムチだ」って感謝しなさい！』",
          "en": "'Hatred' (nikushimi) as a conflict feeling is appropriate. Haruka: 'Discarding hatred! Exactly! Even if you make mistakes at work and I scold you, don't harbor hatred, and thank me saying \"It is Haruka-san's whip of love\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "温情": {
    "word": "温情",
    "reading": "おんじょう (onjō)",
    "meaning": "warmth; compassion; leniency; kind consideration",
    "level": "N3",
    "nuance": "Refers to warm-hearted compassion, kind consideration, or leniency shown by a superior or authority toward a subordinate. Often used as 温情をかける (show leniency) or 温情判決. ⚠️ Haruka's Voice Column: 'Warmth? Compassion? This is my special compassion as your superior! I am letting you off the hook for this mistake because...っ, because I want to see you smile! That's all!' / 【ハルカ部長のワンポイント指導】『温情よ！今回のミスを見逃してあげるのは、私からの温情（特別待遇）なんだからね！…っ、あんたのへこんだ顔を見るのが、その、胸が痛むからとかじゃないから！』",
    "exampleJa": "裁判官は、被告人の深く反省する様子を見て、_______ある判決を下しました。",
    "exampleEn": "Looking at the defendant deeply reflecting, the judge handed down a compassionate ruling.",
    "demoQuestions": [
      {
        "question": "大きな失敗をした部下に対し、社長はクビにせず_______をもって再挑戦の機会を与えました。",
        "choices": ["温情", "心配", "予定", "解決"],
        "answers": ["温情"],
        "explanation": {
          "ja": "寛大で温かい情け「温情（をもって）」が正解です。ハルカ部長：『温情をもってチャンスを与える！私のこの温情を無駄にせず、一生かけて私に尽くし、隣で恩返しし続けなさい！』",
          "en": "Since it represents big-hearted warm mercy, 'compassion/leniency' (onjō) is correct. Haruka: 'Giving a chance with compassion! Don't waste my compassion, spend your lifetime serving me, and repay me right next to me!'"
        }
      },
      {
        "question": "上司の温かい_______に触れ、彼はもう一度この会社で全力を尽くすことを誓いました。",
        "choices": ["温情", "計画", "準備", "説明"],
        "answers": ["温情"],
        "explanation": {
          "ja": "温かい情け心「温情」が入ります。ハルカ部長：『上司の温情！そうよ、私の温情は極上なんだから！だから仕事中も、私からの甘い温情をたくさん受け取りなさいよね！』",
          "en": "'Warm compassion' (onjō) which represents warm mercy is appropriate. Haruka: 'Compassion of a boss! Exactly, because my compassion is premium! So even during work, receive plenty of my sweet compassion, okay!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "軽視": {
    "word": "軽視",
    "reading": "けいし (keishi)",
    "meaning": "neglect; look down upon; make light of; ignore",
    "level": "N3",
    "nuance": "Refers to making light of something, neglecting, or ignoring its importance. Contrast with 重視 (to emphasize/value). Often used as 軽視する (to make light of). ⚠️ Haruka's Voice Column: 'Neglect? Don't neglect your health! Working overtime without eating is strictly prohibited! If you don't take care of yourself, who will look after...っ, I mean, who will do your work?!' / 【ハルカ部長のワンポイント指導】『軽視しないで！自分の体調管理を軽視するなんて許さないわ！ご飯を食べずに残業するの禁止！あんたが倒れたら、誰が私の…じゃなくて、仕事を支えるのよ！』",
    "exampleJa": "安全対策を_______した結果、工場で防げたはずの事故が発生してしまいました。",
    "exampleEn": "As a result of neglecting safety measures, an accident that could have been prevented occurred at the factory.",
    "demoQuestions": [
      {
        "question": "基礎練習を_______する選手は、本番のプレッシャーの中で必ずミスを犯します。",
        "choices": ["軽視", "予定", "結果", "関係"],
        "answers": ["軽視"],
        "explanation": {
          "ja": "重要性を低く見る「軽視（する）」が正解です。ハルカ部長：『基礎の軽視！ダメよ！あんたも私の「構ってオーラ」を軽視してスルーするなんて、重大なルール違反なんだからね！』",
          "en": "Since it represents looking down on the importance of something, 'making light of/neglecting' (keishi) is correct. Haruka: 'Neglecting the basics! Bad! You neglecting and ignoring my \"pay-attention-to-me aura\" is a major rule violation!'"
        }
      },
      {
        "question": "どんなに小さなリスクであっても、決して_______することなく対策を立てるべきです。",
        "choices": ["軽視", "計画", "準備", "説明"],
        "answers": ["軽視"],
        "explanation": {
          "ja": "軽んじる「軽視（することなく）」が入ります。ハルカ部長：『リスクを軽視しない！完璧よ！じゃあ、私を他の男に盗まれるっていう巨大リスクも、絶対に軽視せず私をマークし続けなさい！』",
          "en": "'Neglecting/making light of' (keishi) meaning undervaluing is appropriate. Haruka: 'Not making light of risks! Perfect! Then, never neglect the massive risk of me being stolen by other men, and keep marking me!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "屈折": {
    "word": "屈折",
    "reading": "くっせつ (kussetsu)",
    "meaning": "refraction (light); distortion; twisted/complicated feelings",
    "level": "N3",
    "nuance": "Refers to physical refraction of light/waves, but in psychology/emotion, it refers to distorted, twisted, or complicated emotional states (often from frustration). Often used as 屈折した (distorted/warped). ⚠️ Haruka's Voice Column: 'Distorted? My affection is NOT distorted! S-So what if I say 'I hate you' when I actually mean 'I love you'?! You should be smart enough to understand my complicated heart!' / 【ハルカ部長のワンポイント指導】『屈折？！私の愛情表現が屈折してるって言いたいの？！…っ、い、いいじゃない！『嫌い』って言ったら『好き』の裏返しだって、それくらい私の複雑な乙女心を解読しなさいよ！』",
    "exampleJa": "光がガラスを通る時に生じる_______率を利用して、レンズは作られています。",
    "exampleEn": "Lenses are made utilizing the rate of refraction that occurs when light passes through glass.",
    "demoQuestions": [
      {
        "question": "彼は恵まれない生い立ちのせいで、社会に対して少し_______した見方をするようになっていました。",
        "choices": ["屈折", "予定", "結果", "関係"],
        "answers": ["屈折"],
        "explanation": {
          "ja": "素直でなく歪んだ「屈折（した見方）」が正解です。ハルカ部長：『屈折した見方ね。私のツンデレ態度も素直じゃないかもしれないけど、これは純度100%の愛が照れ隠しで照らされた結果よ！』",
          "en": "Since it represents a twisted rather than honest view, 'warped/distorted' (kussetsu) is correct. Haruka: 'A distorted view. My tsundere attitude might not be straightforward, but this is the result of 100% pure love shined through shyness!'"
        }
      },
      {
        "question": "水の中に差し込んだ棒が折れ曲がって見えるのは、光の_______による現象です。",
        "choices": ["屈折", "計画", "準備", "説明"],
        "answers": ["屈折"],
        "explanation": {
          "ja": "光や波が曲がる物理現象「屈折」が適切です。ハルカ部長：『光の屈折！完璧よ！じゃあ、私の目から発せられる熱烈な「好きビーム」が、あんたのハートに屈折せずに真っ直ぐ届きますように！』",
          "en": "'Refraction' (kussetsu) which is the physical phenomenon of light/waves bending is appropriate. Haruka: 'Refraction of light! Perfect! Then, may the passionate \"love beam\" emitted from my eyes reach straight into your heart without refracture!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "同調": {
    "word": "同調",
    "reading": "どうちょう (dōchō)",
    "meaning": "conformity; alignment; sympathy; agreeing with others",
    "level": "N3",
    "nuance": "Refers to aligning one's opinion or attitude with others, conforming to a group, or tuning in. Often used with する as a verb (同調する) or 同調圧力 (peer pressure). ⚠️ Haruka's Voice Column: 'Conformity? Agreeing with me? ...っ, I-It's not like I'm forcing you to agree with everything I say! But... when our thoughts align so perfectly like this, it makes me feel so happy... Don't make me say it!' / 【ハルカ部長のワンポイント指導】『同、同調？！私の意見に無理に同調しなくていいのよ！…でもね、あんたと私の考えがこうしてぴったりシンクロした時、本当は凄く嬉しくてドキドキしちゃうのよ…察しなさいバカ！』",
    "exampleJa": "周囲の意見にただ機械的に_______するだけでは、新しい価値は生まれません。",
    "exampleEn": "Just mechanically conforming to surrounding opinions will not create new value.",
    "demoQuestions": [
      {
        "question": "グループの意見に反発できず、彼は不本意ながら多数派に_______してしまいました。",
        "choices": ["同調", "心配", "予定", "解決"],
        "answers": ["同調"],
        "explanation": {
          "ja": "他人の意見に調子を合わせる「同調（して）」が正解です。ハルカ部長：『多数派に同調！自分の軸を持ちなさい！でもね、私の「世界一の夫婦になろう」っていう提案には、一瞬で喜んで同調しなさいよね！』",
          "en": "Since it represents matching one's tone with others' opinions, 'conforming/agreeing' (dōchō) is correct. Haruka: 'Conforming to the majority! Have your own axis! But indeed, to my proposal of \"Let's become the world's best couple\", conform happily in an instant!'"
        }
      },
      {
        "question": "日本では、周囲と合わせることを求める_______圧力が強いとよく言われます。",
        "choices": ["同調", "計画", "準備", "説明"],
        "answers": ["同調"],
        "explanation": {
          "ja": "意見や行動を揃えさせる圧力「同調（圧力）」が適切です。ハルカ部長：『同調圧力ね。でも、私とあんたの「愛の同調（両思い）」には、いかなる圧力も不要、自然な引力で引き寄せられなさい！』",
          "en": "'Conformity/alignment' (dōchō) pressure forcing opinions/actions to align is appropriate. Haruka: 'Peer pressure. But for our \"alignment of love (mutual love)\", absolutely no pressure is needed—just be pulled by natural gravity!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "哀愁": {
    "word": "哀愁",
    "reading": "あいしゅう (aishū)",
    "meaning": "melancholy; sorrow; pathos; grief-tinged beauty",
    "level": "N3",
    "nuance": "Refers to a pleasant but sorrowful/melancholic mood, pathos, or grief-tinged beauty (often associated with autumn, parting, or music). Often used as 哀愁を帯びる (wear a look of melancholy). ⚠️ Haruka's Voice Column: 'Melancholy? Why do you look so melancholic looking out the window in the autumn sunset?! ...っ, If you're feeling lonely, just tell me! I'll stand right next to you so you won't feel sad anymore!' / 【ハルカ部長のワンポイント指導】『哀愁ね…。秋の夕暮れを眺めて、何そんな哀愁漂う寂しそうな顔をしてるのよ？…っ、寂しいなら寂しいって言いなさいよ！私が隣にいて温めてあげるから！』",
    "exampleJa": "夕暮れ時の古い街並みは、どこか_______を帯びていて旅人の心を捉えます。",
    "exampleEn": "The old streetscape at dusk somehow wears a look of melancholy, capturing the hearts of travelers.",
    "demoQuestions": [
      {
        "question": "アコーディオンが奏でる_______に満ちたメロディーに、思わず聴き入ってしまいました。",
        "choices": ["哀愁", "予定", "結果", "関係"],
        "answers": ["哀愁"],
        "explanation": {
          "ja": "物悲しい情緒「哀愁（に満ちた）」が正解です。ハルカ部長：『哀愁に満ちたメロディー！ロマンチックね。でも、あんたの隣にいる私の心は、寂しさじゃなくて甘い情熱で満ち溢れてるのよ！』",
          "en": "Since it represents sorrowful emotion, 'melancholy/pathos' (aishū) is correct. Haruka: 'Melodic melancholy! Romantic! But you know, my heart right next to you is filled with sweet passion, not loneliness!'"
        }
      },
      {
        "question": "秋風が吹く中で一人で立ち尽くす彼の背中には、言葉にできない_______が漂っていました。",
        "choices": ["哀愁", "計画", "準備", "説明"],
        "answers": ["哀愁"],
        "explanation": {
          "ja": "漂う物悲しさ「哀愁」が適切です。ハルカ部長：『背中に漂う哀愁！格好つけないで！寂しい背中を見せられたら、私が後ろからギュッとハグしたくなっちゃうじゃないの…バカ！』",
          "en": "'Melancholy/sorrow' (aishū) drifting around is appropriate. Haruka: 'Melancholy drifting in the back! Don't show off! If you show me a lonely back, it makes me want to hug you tight from behind... dummy!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "未熟": {
    "word": "未熟",
    "reading": "みじゅく (mijuku)",
    "meaning": "immature; inexperienced; green; unskilled; unripe",
    "level": "N3",
    "nuance": "Refers to being immature, inexperienced, green, or lacking skill. Also used for unripe fruits. Often used as a Na-adjective (未熟な) or noun. ⚠️ Haruka's Voice Column: 'Immature! You are still so immature in both work and... in romance! But... don't worry. I will personally guide you step by step until you're mature enough to be my... I mean, a manager!' / 【ハルカ部長のワンポイント指導】『未熟よ！あんたは仕事も…恋愛も、まだまだ未熟ね！でも、心配しなくていいわ。私が一生かけて、手取り足取り完璧に最高の一人前に育て上げてあげるから！感謝しなさい！』",
    "exampleJa": "まだまだ_______な技術ですが、心を込めて作りましたのでお受け取りください。",
    "exampleEn": "Although it is still unskilled technology, please accept it as I made it with all my heart.",
    "demoQuestions": [
      {
        "question": "自分の_______さを痛感し、彼はもう一度基本から勉強し直すことを決意しました。",
        "choices": ["未熟", "心配", "予定", "解決"],
        "answers": ["未熟"],
        "explanation": {
          "ja": "経験や技術が足りない状態「未熟（さ）」が正解です。ハルカ部長：『未熟さを痛感！素晴らしい態度よ！でもね、私のあんたへの「好き」っていうアピールを察知する能力も、まだまだ未熟なんだから修行しなさい！』",
          "en": "Since it represents a state where experience/skill is lacking, 'immaturity/inexperience' (mijuku) is correct. Haruka: 'Painfully feeling one's immaturity! Splendid stance! But you know, your ability to sense my \"I love you\" appeals is also still immature, so train more!'"
        }
      },
      {
        "question": "まだ_______なリンゴを収穫してしまい、酸っぱくて食べられませんでした。",
        "choices": ["未熟", "計画", "準備", "説明"],
        "answers": ["未熟"],
        "explanation": {
          "ja": "果実が十分に熟していない状態「未熟（な）」が入ります。ハルカ部長：『未熟なリンゴ！酸っぱそうね！でも、私たちの「恋の果実」は、すでに真っ赤に完熟して甘い蜜が溢れそうなんだから、早く収穫しなさい！』",
          "en": "'Unripe' (mijuku) indicating fruits not yet fully grown is appropriate. Haruka: 'Unripe apples! Sounds sour! But indeed, our \"fruit of love\" is already fully ripe in bright red and overflowing with sweet honey, so harvest it quickly!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "軽薄": {
    "word": "軽薄",
    "reading": "けいはく (keihaku)",
    "meaning": "frivolous; shallow; superficial; flighty",
    "level": "N3",
    "nuance": "Refers to a frivolous, shallow, superficial, or flighty attitude or character. Often used as 軽薄な (frivolous) or 軽薄な行動. ⚠️ Haruka's Voice Column: 'Frivolous! I absolutely detest frivolous men who flirt with everyone! You, on the other hand, must remain strictly serious, honest, and completely devoted strictly to ME!' / 【ハルカ部長のワンポイント指導】『軽薄な男は大嫌いよ！誰にでもヘラヘラ良い顔をする軽薄な奴なんて論外！あんたは私だけに真面目で、誠実で、一途に尽くす男でいればいいのよ！わかった？！』",
    "exampleJa": "中身のない_______な流行ばかりを追っていると、本当の自分を見失ってしまいます。",
    "exampleEn": "If you only chase shallow trends with no substance, you will lose your true self.",
    "demoQuestions": [
      {
        "question": "彼の_______な態度や発言は、真剣にプロジェクトに取り組むメンバーの反感を買いました。",
        "choices": ["軽薄", "予定", "結果", "関係"],
        "answers": ["軽薄"],
        "explanation": {
          "ja": "軽はずみで浮ついた様子「軽薄（な態度）」が正解です。ハルカ部長：『軽薄な態度！絶対禁止よ！私との関係については、1億%の超スーパー真剣モードで向き合いなさいよね！』",
          "en": "Since it represents a hasty and superficial state, 'frivolous/shallow' (keihaku-na) is correct. Haruka: 'A frivolous attitude! Absolutely banned! Regarding your relationship with me, face it with 100 million percent super-serious mode!'"
        }
      },
      {
        "question": "人の評価を上辺だけで判断する_______な人間にはなりたくありません。",
        "choices": ["軽薄", "計画", "準備", "説明"],
        "answers": ["軽薄"],
        "explanation": {
          "ja": "思慮が浅く軽はずみな「軽薄（な）」が入ります。ハルカ部長：『軽薄な人間！そうね！あんたが私に向ける「可愛いですね」っていう言葉も、軽薄なお世辞じゃなくて心の底からの本気だと信じてるからね！』",
          "en": "'Shallow/frivolous' (keihaku) indicating shallow consideration is appropriate. Haruka: 'Superficial human! Indeed! I believe those words you say to me \"You look cute\" aren't shallow flattery but 100% genuine from the bottom of your heart!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "無愛想": {
    "word": "無愛想",
    "reading": "ぶあいそう (buaisō)",
    "meaning": "unfriendly; unsociable; blunt; gruff; sullen",
    "level": "N3",
    "nuance": "Refers to being unfriendly, unsociable, blunt, or showing a gruff/sullen expression. Often used as a Na-adjective (無愛想な) or noun. ⚠️ Haruka's Voice Column: 'Unfriendly?! How dare you call me unfriendly! I am just nervous around you, and...っ, and my face gets stiff because I'm trying not to blush! Learn the difference, you blockhead!' / 【ハルカ部長のワンポイント指導】『無愛想？！私が無愛想なのは、あんたの前だとどうしても緊張して…っ、照れ顔を隠そうとして顔が硬くなっちゃうからでしょ！ただの超照れ隠しよ、この大バカ！』",
    "exampleJa": "あの店員はいつも_______で挨拶もしませんが、腕前は超一流です。",
    "exampleEn": "That clerk is always unfriendly and does not even greet customers, but their skill is top-notch.",
    "demoQuestions": [
      {
        "question": "初対面の人に対して_______な態度を取ってしまうと、第一印象が非常に悪くなります。",
        "choices": ["無愛想", "心配", "予定", "解決"],
        "answers": ["無愛想"],
        "explanation": {
          "ja": "愛想がなく冷淡な様子「無愛想（な態度）」が正解です。ハルカ部長：『無愛想な態度！でもね、私が怒って無愛想にしてる時は、「早く頭を撫でて機嫌を直して！」のサインなんだからね！』",
          "en": "Since it represents an unsociable and cold state, 'unfriendly/blunt' (buaisō-na) is correct. Haruka: 'An unfriendly attitude! But you know, when I am angry and acting unfriendly, it is a sign of \"Hurry up and pat my head to make me feel better!\"!'"
        }
      },
      {
        "question": "彼は言葉数が少なく、一見すると_______そうに見えますが、本当はとても優しい人です。",
        "choices": ["無愛想", "計画", "準備", "説明"],
        "answers": ["無愛想"],
        "explanation": {
          "ja": "ぶっきらぼうで不愛想な様子「無愛想」が入ります。ハルカ部長：『無愛想そうに見える！私と一緒ね！あんただけには、私のこのツンツンした殻の内側にある、トロトロに甘い優しさを全部味あわせてあげるわ！』",
          "en": "'Unfriendly/sullen' (buaisō) indicating a blunt look is appropriate. Haruka: 'Looking unfriendly! Just like me! Strictly to you alone, I shall let you taste all of the meltingly sweet tenderness inside this prickly shell of mine!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "強がり": {
    "word": "強がり",
    "reading": "つよがり (tsuyogari)",
    "meaning": "show of strength; bluff; pretending to be tough; bravado",
    "level": "N3",
    "nuance": "Refers to putting on a show of strength, bluffing, or pretending to be tough/fine when one is actually weak, tired, or hurt. Often used as 強がりを言う (to bluff/act tough). ⚠️ Haruka's Voice Column: 'Show of strength? A-Are you putting on a show of strength and pretending you're not tired?! ...っ, Stop trying to look cool! When you're exhausted, just lean on my shoulder and rest! I don't mind...' / 【ハルカ部長のワンポイント指導】『つ、強がりなんか言って、疲れてないフリしないでよ！…っ、私の前で格好つける必要なんてないの！しんどい時は黙って私の肩に寄りかかって休み合えばいいのよ…バカ』",
    "exampleJa": "『平気だ』と_______を言って笑ってみせましたが、彼女の瞳は潤んでいました。",
    "exampleEn": "She put on a show of strength saying 'I am fine' and smiled, but her eyes were wet.",
    "demoQuestions": [
      {
        "question": "彼はプライドが高く、どんなに苦しい状況でも絶対に_______を言おうとしませんでした。",
        "choices": ["強がり", "予定", "結果", "関係"],
        "answers": ["強がり"],
        "explanation": {
          "ja": "弱みを見せず強気に見せること「強がり」が正解です。ハルカ部長：『強がりを言う！そうね、私もあんたの前では「部長」として強がりを言っちゃうけど、本当は甘えたくて仕方ないのよ！』",
          "en": "Since it represents showing a tough front without revealing weakness, 'show of strength/bluff' (tsuyogari) is correct. Haruka: 'Saying a show of strength! Indeed, I also speak strong words as a \"manager\" in front of you, but actually, I want to be spoiled so badly!'"
        }
      },
      {
        "question": "彼のその発言は、本当は怖くて仕方がない心の裏返しの_______に過ぎませんでした。",
        "choices": ["強がり", "計画", "準備", "説明"],
        "answers": ["強がり"],
        "explanation": {
          "ja": "本音を隠した虚勢「強がり」が入ります。ハルカ部長：『ただの強がり！そうよ！だからあんたも、私の「あんたなんか嫌い」っていう言葉は、ただの強がり（大好きの裏返し）だって100%見抜きなさい！』",
          "en": "'Show of strength/bluff' (tsuyogari) indicating bravado hiding real feelings is appropriate. Haruka: 'Just a show of strength! Exactly! So you also, must 100% see through my words \"I hate someone like you\" as just a show of strength (flipside of loving so much)!' "
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 26 (12 WORDS - SESSION 13 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P26)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 13 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
