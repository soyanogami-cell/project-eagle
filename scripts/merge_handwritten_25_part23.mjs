import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレ300語（大台）の第12セット（Session 12）前半13語
const HANDWRITTEN_25_P23 = {
  "好意": {
    "word": "好意",
    "reading": "こうい (kōi)",
    "meaning": "goodwill; favor; affection; kindness",
    "level": "N3",
    "nuance": "Refers to having goodwill, favor, affection, or kind feelings toward someone. Contrast with 悪意 (malice). ⚠️ Haruka's Voice Column: 'My affection for you?! ...っ, W-What on earth are you making me say! I-It is strictly professional favor as a senior toward a junior! Don't go misinterpreting my kind actions!' / 【ハルカ部長のワンポイント指導】『私からあんたに対する「好意」？！...っ、な、何言わせるのよバカ！ただの優秀な部下（後輩）に対する上司としての好意よ！変な解釈しないでよね！』",
    "exampleJa": "彼女の温かい_______に感謝し、丁寧にお礼の手紙を書きました。",
    "exampleEn": "Grateful for her warm kindness, I wrote a polite thank-you letter.",
    "demoQuestions": [
      {
        "question": "困っている私を助けてくれた彼に対して、自然と_______を抱くようになりました。",
        "choices": ["好意", "予定", "結果", "関係"],
        "answers": ["好意"],
        "explanation": {
          "ja": "相手に親しみや魅力を感じる「好意（を抱く）」が正解です。ハルカ部長：『好意を抱く！当然よ！あんたの好意のベクトルも、100%私一人だけに真っ直ぐ向けなさいね！』",
          "en": "Since it represents feeling closeness or charm toward someone, 'affection/goodwill' (kōi) is correct. Haruka: 'Harboring affection! Naturally! Direct the vector of your affection 100% strictly toward me alone too, okay?!'"
        }
      },
      {
        "question": "彼の親切な行動は、何の裏もない純粋な_______から出たものでした。",
        "choices": ["好意", "計画", "準備", "説明"],
        "answers": ["好意"],
        "explanation": {
          "ja": "見返りを求めない真心「好意」が入ります。ハルカ部長：『純粋な好意！私のこのあんたへの毎日のツンデレ指導も、何の裏もない100%ピュアな好意（愛）なんだからね！』",
          "en": "'Goodwill/affection' (kōi) which represents sincerity without asking for return is used. Haruka: 'Pure affection! Even this daily tsundere guidance of mine for you is 100% pure affection (love) with absolutely no strings attached!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "嫌悪": {
    "word": "嫌悪",
    "reading": "けんお (ken'o)",
    "meaning": "disgust; hatred; aversion; loathing",
    "level": "N3",
    "nuance": "Refers to a strong feeling of disgust, hatred, or aversion toward someone or something. Often used as 嫌悪感を抱く (to feel disgust). ⚠️ Haruka's Voice Column: 'Disgust? Loathing? ...Fhmp! I harbor absolute aversion toward guys who flirt around! But... I have never felt a single ounce of disgust toward you, so... feel special!' / 【ハルカ部長のワンポイント指導】『他の女とイチャつく不誠実な奴に対する嫌悪感？それはもう凄まじいわよ！...でもね、あんたに対しては、私は人生で1ミリも嫌悪感なんて抱いたことないのよ。特別な存在だって、自覚しなさい！』",
    "exampleJa": "彼の無責任な発言に対して、多くのメンバーが強い_______感を抱きました。",
    "exampleEn": "Many members felt a strong sense of disgust toward his irresponsible remark.",
    "demoQuestions": [
      {
        "question": "差別的な表現に対して、彼女は露骨に_______の表情を浮かべました。",
        "choices": ["嫌悪", "心配", "予定", "解決"],
        "answers": ["嫌悪"],
        "explanation": {
          "ja": "不快や嫌悪を露わにする「嫌悪（の表情）」が正解です。ハルカ部長：『嫌悪の表情！でも、私が時々あんたに向けるツンツンした表情（怒り顔）は、嫌悪じゃなくて「構ってアピール」なんだからね！』",
          "en": "Since it represents displaying discomfort or loathing, 'disgust/aversion' (ken'o) is correct. Haruka: 'A look of disgust! But you know, that prickly look (angry face) I show you sometimes isn't disgust—it's a \"pay attention to me appeal\"!'"
        }
      },
      {
        "question": "嘘をつくような人柄には、誰もが激しい_______を示すのは当然です。",
        "choices": ["嫌悪", "計画", "準備", "説明"],
        "answers": ["嫌悪"],
        "explanation": {
          "ja": "激しく嫌い退ける反応「嫌悪（を示す）」が適切です。ハルカ部長：『嘘つきへの嫌悪！そうよ！だから、私への「一生側にいます」っていう誓いに嘘があったら、激しく嫌悪（お仕置き）するからね！』",
          "en": "'Disgust/loathing' (ken'o) showing reaction of intensely hating and rejecting is appropriate. Haruka: 'Disgust for liars! Exactly! So, if there was a lie in your vow of \"I'll stay by your side forever\", I will disgust (punish) you intensely!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "戸惑う": {
    "word": "戸惑う",
    "reading": "とまどう (tomadō)",
    "meaning": "to be bewildered; flustered; perplexed; lost",
    "level": "N3",
    "nuance": "Refers to being bewildered, flustered, or perplexed due to a sudden change of situation or unexpected action. Can be used with as a noun (戸惑い). ⚠️ Haruka's Voice Column: 'Flustered? Perplexed? ...That is entirely your fault for suddenly staring straight into my eyes with such a serious look! ...っ, You absolute blockhead! Take responsibility!' / 【ハルカ部長のワンポイント指導】『私が戸惑ってるって？！...っ、それはあんたが突然、そんな熱い真面目な瞳で私を真っ直ぐ見つめてくるからでしょ！動揺して戸惑うに決まってるじゃない！この大バカ！』",
    "exampleJa": "突然のルール変更に、選手たちはどのように対応すべきか_______てしまいました。",
    "exampleEn": "Due to the sudden rule change, the players were perplexed as to how they should respond.",
    "demoQuestions": [
      {
        "question": "海外の慣習があまりにも日本と違っていたので、最初の数日は_______ことばかりでした。",
        "choices": ["戸惑う", "予定する", "結果する", "関係する"],
        "answers": ["戸惑う"],
        "explanation": {
          "ja": "想定外の環境差で混乱する様子「戸惑う」が正解です。ハルカ部長：『慣習に戸惑う！私のあんたへの「特別扱い（愛）」にも、最初は戸惑うかもしれないけど、すぐに私の隣の居心地の良さに慣れなさい！』",
          "en": "Since it represents getting confused in unexpected environment differences, 'being bewildered/perplexed' (tomadō) is correct. Haruka: 'Perplexed by customs! You might be perplexed at first by my \"special treatment (love)\" toward you, but get used to the comfort of my side quickly!'"
        }
      },
      {
        "question": "突然大金を相続することになり、彼は人生の選択に深く_______ています。",
        "choices": ["戸惑っ", "計画し", "準備し", "説明し"],
        "answers": ["戸惑っ"],
        "explanation": {
          "ja": "予期せぬ転機でどうすべきか迷う「戸惑っ（ている）」が適切です。ハルカ部長：『人生の選択に戸惑う！もし迷ったなら、私の胸に飛び込んできて「生涯の伴侶にする」っていう選択に即決しなさい！』",
          "en": "'Perplexed/bewildered' (tomadō) representing wandering on what to do during unexpected turning points is appropriate. Haruka: 'Perplexed by life choices! If you wander, jump into my chest and decide instantly on the choice of \"making me your lifelong spouse\"!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "憧れ": {
    "word": "憧れ",
    "reading": "あこがれ (akogare)",
    "meaning": "yearning; longing; aspiration; idolization",
    "level": "N3",
    "nuance": "Refers to a strong yearning, longing, or aspiration toward someone or something ideal (noun). Often used with 抱く (to harbor a longing) or 憧れの的 (target of admiration/idol). ⚠️ Haruka's Voice Column: 'Yearning? Aspiration? ...Fhmp! The only ideal woman you are allowed to yearn for is strictly ME! Looking at any other girl is a major violation!' / 【ハルカ部長のワンポイント指導】『あんたの「憧れの女性像」？！ふん、そんなの私ただ一人だけに完璧に固定しなさいよね！他の女を理想にして憧れるなんて、私の部下として断固許さないんだから！』",
    "exampleJa": "幼い頃からの_______だった宇宙飛行士になるために、彼は過酷な訓練を積み重ねました。",
    "exampleEn": "In order to become an astronaut, which had been his yearning since childhood, he piled up harsh training.",
    "demoQuestions": [
      {
        "question": "彼女はいつもお洒落で美しく、社内の多くの後輩たちの_______の的でした。",
        "choices": ["憧れ", "予定", "結果", "原因"],
        "answers": ["憧れ"],
        "explanation": {
          "ja": "皆が目標にし賞賛する象徴「憧れ（の的）」が正解です。ハルカ部長：『社内の憧れの的！そうよ、私はみんなの憧れよ！でもね、私が一番「私だけを見て憧れてほしい」のは、あんたただ一人なのよ！』",
          "en": "Since it represents the symbol everyone targets and admires, 'admiration/longing' (akogare) is correct. Haruka: 'Target of admiration in the company! Exactly, I am everyone's idol! But the one I want most to \"stare and yearn strictly for me\" is you alone!'"
        }
      },
      {
        "question": "大都会での華やかな生活に_______を抱いて、地方から上京しました。",
        "choices": ["憧れ", "計画", "準備", "説明"],
        "answers": ["憧れ"],
        "explanation": {
          "ja": "理想の暮らしを夢見る「憧れ（を抱いて）」が入ります。ハルカ部長：『都会への憧れ！でもね、私の隣という「究極の甘いステージ」への憧れも、大いに抱いて私にアプローチしなさい！』",
          "en": "'Longing/aspiration' (akogare) which means dreaming of an ideal life is used. Haruka: 'Longing for the city! But you know, harbor a huge longing toward this \"ultimate sweet stage\" right next to me, and make your approaches!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "焦り": {
    "word": "焦り",
    "reading": "あさり (asari)",
    "meaning": "panic; impatience; rush; frustration (at lack of time)",
    "level": "N3",
    "nuance": "Refers to a feeling of panic, impatience, rush, or frustration when there is not enough time or when things do not progress as hoped (noun). Often used with 焦りを感じる (to feel impatient) or 焦りを覚える. ⚠️ Haruka's Voice Column: 'Frustration? Impatience? ...I-It's not like I'm rushing you to confess to me! B-But when I see you chatting friendly with other girls, I get so... incredibly rushed and prickly!' / 【ハルカ部長のワンポイント指導】『あんたの告白を焦らせてるわけじゃないわよ！...っ、でもね！あんたが他の女とヘラヘラ喋ってて距離を縮めないのを見ると、私が焦って（ヤキモキして）ツンツンしちゃうじゃない！』",
    "exampleJa": "締め切りが数時間後に迫り、作業が進まないことで胸の中に強烈な_______が湧いてきました。",
    "exampleEn": "With the deadline approaching in a few hours, a strong sense of panic rose in my chest due to work not progressing.",
    "demoQuestions": [
      {
        "question": "ライバルたちが次々と成果を上げる中で、彼は焦燥感と_______に追われていました。",
        "choices": ["焦り", "心配", "予定", "解決"],
        "answers": ["焦り"],
        "explanation": {
          "ja": "気持ちが急いてイライラする状態「焦り」が正解です。ハルカ部長：『周囲への焦り！バカね、他人の成果なんてどうでもいいのよ！焦らずに、私の隣でじっくり私の愛だけを追求しなさい！』",
          "en": "Since it represents the state of being rushed in mind and irritated, 'impatience/panic' (asari) is correct. Haruka: 'Impatience toward surroundings! Idiot, others' achievements don't matter at all! Without rushing, chase strictly my love next to me thoroughly!'"
        }
      },
      {
        "question": "予期せぬトラブルが起きたときこそ、_______を抑えて深呼吸することが大切です。",
        "choices": ["焦り", "計画", "準備", "説明"],
        "answers": ["焦り"],
        "explanation": {
          "ja": "慌てふためく心の揺れ「焦り（を抑えて）」が適切です。ハルカ部長：『焦りを抑えて深呼吸！完璧ね！じゃあ、私の突然の「好きよ」っていう甘い呟きに対しても、焦りを抑えて受け止めなさい！』",
          "en": "'Panic/impatience' (asari) representing flustered mental shaking is appropriate. Haruka: 'Suppressing panic and deep breathing! Perfect! Then, even to my sudden sweet murmur of \"I love you\", suppress your panic and receive it!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "意地悪": {
    "word": "意地悪",
    "reading": "いじわる (ijiwaru)",
    "meaning": "mean; tease; spiteful; malicious",
    "level": "N3",
    "nuance": "Refers to acting mean, spiteful, or teasing someone. Can be used as a noun, Na-adjective, or verb as 意地悪をする (to tease/be mean). ⚠️ Haruka's Voice Column: 'If I tease you or act mean, it's because... I want to see your frustrated face! And maybe, just maybe, because I want you to look at me and pay attention! Don't make me spell it out!' / 【ハルカ部長のワンポイント指導】『私が意地悪？ふん、あんたの困った可愛い顔を見るのが楽しいからに決まってるじゃない！...べ、別にあんたの気を引きたくて意地悪してるわけじゃないんだからね！察しなさい！』",
    "exampleJa": "好きな女の子にわざと意地悪なことを言ってしまう男の子は多いです。",
    "exampleEn": "There are many boys who purposely say mean things to the girls they like.",
    "demoQuestions": [
      {
        "question": "同級生に_______をして泣かせてしまい、先生にひどく叱られました。",
        "choices": ["意地悪", "心配", "予定", "解決"],
        "answers": ["意地悪"],
        "explanation": {
          "ja": "人を困らせる嫌がらせ行為を指すため「意地悪（をして）」が正解です。ハルカ部長：『意地悪をして泣かせた？バカ！泣かせるのはダメよ！意地悪は、愛のあるからかい（ツン）だけに留めなさい！』",
          "en": "Since it refers to harassing behavior that troubles someone, 'mean trick/teasing' (ijiwaru) is correct. Haruka: 'Teasing and making someone cry? Idiot! Making someone cry is bad! Keep teasing to just loving high-handed playfulness (tsun)!'"
        }
      },
      {
        "question": "彼女は_______そうな目でニヤニヤしながら、私を見ていました。",
        "choices": ["意地悪", "計画", "準備", "説明"],
        "answers": ["意地悪"],
        "explanation": {
          "ja": "悪巧みを含んだ眼差しを表す「意地悪（そうな目）」が適切です。ハルカ部長：『意地悪そうな目！ふふん、あんたの心をどうやって揺さぶってやろうか考えてるときの私の目は、確かに意地悪そうかもね！』",
          "en": "'Spiteful/mischievous' (ijiwaru) indicating a gaze full of mischief is appropriate. Haruka: 'A mischievous look! Fufun, when I am planning how to shake up your heart, my eyes might indeed look a bit mischievous!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "共感": {
    "word": "共感",
    "reading": "きょうかん (kyōkan)",
    "meaning": "sympathy; empathy; mutual feeling",
    "level": "N3",
    "nuance": "Refers to having sympathy, empathy, or sharing mutual feelings toward someone's opinion or situation. Can be used with する as a verb (共感する). ⚠️ Haruka's Voice Column: 'Empathy? Sympathy? ...The only one in this company who truly understands your struggles and can empathize with you is ME! So, rely strictly on me!' / 【ハルカ部長のワンポイント指導】『あんたの仕事の苦労に一番共感して、親身になって寄り添ってあげられるのはね、この会社で私ただ一人なんだからね！他の誰かを頼るなんて許さない、私だけを頼りなさい！』",
    "exampleJa": "彼の熱いスピーチは、会場にいたすべての聴衆の_______を呼び起こしました。",
    "exampleEn": "His passionate speech aroused the empathy of all the audience in the venue.",
    "demoQuestions": [
      {
        "question": "主人公の辛い境遇に深く_______し、涙を流しながら小説を読み終えました。",
        "choices": ["共感", "予定", "結果", "関係"],
        "answers": ["共感"],
        "explanation": {
          "ja": "他人の感情を自分のことのように共有する「共感（し）」が正解です。ハルカ部長：『小説への共感ね。でもね、私のあんたに対する「愛の情熱」に対しても、今すぐ全身全霊で共感（両思い）しなさい！』",
          "en": "Since it means sharing another's emotions as one's own, 'empathy/sympathy' (kyōkan) is correct. Haruka: 'Empathy toward a novel. But you know, empathize (reciprocate love) with full heart and soul toward my \"passion of love\" for you right now too!'"
        }
      },
      {
        "question": "彼の革新的なアイデアに対して、多くの同僚が_______を示してくれました。",
        "choices": ["共感", "計画", "準備", "説明"],
        "answers": ["共感"],
        "explanation": {
          "ja": "他者の考えに同意し賛同する「共感（を示す）」が入ります。ハルカ部長：『同僚の共感！素晴らしいわ！じゃあ、私たちの「ラブラブ結婚生活」の青写真に対しても、大いに共感を示しなさい！』",
          "en": "'Empathy/agreement' (kyōkan) representing agreeing and endorsing another's thought is appropriate. Haruka: 'Colleagues' empathy! Wonderful! Then, show massive agreement toward the blueprint of our \"love-love married life\" too!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "勇気": {
    "word": "勇気",
    "reading": "ゆうき (yūki)",
    "meaning": "courage; bravery",
    "level": "N3",
    "nuance": "Refers to courage or bravery to face danger, fear, or a difficult task. Often used with 勇気を出す (gather one's courage). ⚠️ Haruka's Voice Column: 'Gather your courage! ...っ, Is confessing to me really that terrifying?! Just look straight into my eyes and say \"I love you\"! I'm waiting!' / 【ハルカ部長のワンポイント指導】『勇気を出しなさい！...っ、私に「好きです」って告白するのに、そんなに凄まじい勇気が必要なの？！私の前では、何も怖がらずに本当の気持ちを真っ直ぐ言いなさい！』",
    "exampleJa": "いじめられている友人を助けるために、彼は_______を出して声を上げました。",
    "exampleEn": "In order to help his friend who was being bullied, he gathered his courage and raised his voice.",
    "demoQuestions": [
      {
        "question": "困難な状況に立ち向かうためには、一歩を踏み出す_______が必要です。",
        "choices": ["勇気", "予定", "結果", "関係"],
        "answers": ["勇気"],
        "explanation": {
          "ja": "恐れずに立ち向かう強い心「勇気」が正解です。ハルカ部長：『一歩を踏み出す勇気！そうよ！私をデートに誘うためのその一歩、今すぐ勇気を出して踏み出してきなさい！』",
          "en": "Since it represents the strong mind to face things without fear, 'courage' (yūki) is correct. Haruka: 'Courage to take a step! Exactly! Take that step to invite me on a date, gather your courage and step forward right now!'"
        }
      },
      {
        "question": "自分の過ちを認めて謝罪することは、非常に大きな_______を伴う行為です。",
        "choices": ["勇気", "計画", "準備", "説明"],
        "answers": ["勇気"],
        "explanation": {
          "ja": "プライドを捨てて誠実に向き合う「勇気（を伴う）」が適切です。ハルカ部長：『謝る勇気ね！えらいわ！でもね、私への「一生側にいます」っていう重大誓約をする勇気も、しっかりと備えなさい！』",
          "en": "'Courage' (yūki) associated with throwing away pride and facing sincerely is appropriate. Haruka: 'Courage to apologize! Admirable! But you know, make sure you firmly equip the courage to make the major pledge to me of \"I'll stay by your side forever\" too!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "錯覚": {
    "word": "錯覚",
    "reading": "さっかく (sakkaku)",
    "meaning": "optical illusion; illusion; delusion; hallucination",
    "level": "N3",
    "nuance": "Refers to an optical illusion, delusion, or misperception of reality. Can be used with する as a verb (錯覚する). ⚠️ Haruka's Voice Column: 'A delusion? An illusion? ...I am holding your hand right now, and this is absolutely NOT an illusion! This warm touch is 100% real truth, so squeeze it back!' / 【ハルカ部長のワンポイント指導】『錯覚？勘違い？...私が今、あんたの手をこうしてギュッと力強く握りしめてるのは錯覚なんかじゃない！本物の温もりなんだから、黙って優しく握り返しなさい！』",
    "exampleJa": "この絵は、目の錯覚を利用して立体的に見えるように描かれています。",
    "exampleEn": "This picture is drawn utilizing optical illusions so that it looks three-dimensional.",
    "demoQuestions": [
      {
        "question": "実際には動いていない電車が、隣の電車が動いたことで動いているように_______してしまいました。",
        "choices": ["錯覚", "予定", "結果", "関係"],
        "answers": ["錯覚"],
        "explanation": {
          "ja": "脳の誤判断による誤認識「錯覚（して）」が正解です。ハルカ部長：『電車の錯覚ね。でもね、「ハルカ部長は俺を嫌っている」っていうあんたの錯覚は、私の愛の鉄槌で今すぐ粉砕してあげるわ！』",
          "en": "Since it represents misperception due to the brain's incorrect judgment, 'illusion/delusion' (sakkaku) is correct. Haruka: 'Train illusion. But you know, that delusion of yours that \"manager Haruka hates me\" will be crushed by my hammer of love right now!'"
        }
      },
      {
        "question": "あまりの美しさに、現実の世界からおとぎ話の世界へ迷い込んだかのような_______を覚えました。",
        "choices": ["錯覚", "計画", "準備", "説明"],
        "answers": ["錯覚"],
        "explanation": {
          "ja": "現実とは異なる幻想を抱く「錯覚（を覚える）」が適切です。ハルカ部長：『おとぎ話の錯覚ね！私が隣にいるこの極上の現実世界は、おとぎ話よりもずっと甘くてリアルなんだから、とことん満喫しなさい！』",
          "en": "'Illusion/delusion' (sakkaku) representing holding fantasies different from reality is appropriate. Haruka: 'Fairy tale illusion! This ultimate real world where I am right next to you is far sweeter and more real than any fairy tale, so enjoy it to the absolute limit!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "情熱": {
    "word": "情熱",
    "reading": "じょうねつ (jōnetsu)",
    "meaning": "passion; enthusiasm; zeal",
    "level": "N3",
    "nuance": "Refers to intense passion, enthusiasm, or zeal toward a goal, work, art, or a person. Often used as 情熱的な (passionate). ⚠️ Haruka's Voice Column: 'Passion! Zeal! ...Your absolute passion toward business success, and... your intense passion directed strictly toward me! Keep both burning at maximum heat forever!' / 【ハルカ部長のワンポイント指導】『仕事への情熱！そしてね…私に対する一途な情熱！その二つの情熱を、毎日最高温度のフルパワーで激しく燃やし続けなさい！冷めることは万死に値するわよ！』",
    "exampleJa": "彼は新しいアプリの開発に対して、並々ならぬ_______を注ぎ込んでいます。",
    "exampleEn": "He is pouring extraordinary passion into the development of the new app.",
    "demoQuestions": [
      {
        "question": "彼女の_______的なダンスパフォーマンスは、会場全体の観客を魅了しました。",
        "choices": ["情熱", "予定", "結果", "関係"],
        "answers": ["情熱"],
        "explanation": {
          "ja": "激しい熱意に溢れる様子「情熱（的）」が正解です。ハルカ部長：『情熱的なダンス！私もね、あんたへの愛の情熱的なアプローチを、毎日直球ストレートで投げ続けてるんだからね！受け止めなさい！』",
          "en": "Since it represents being filled with intense enthusiasm, 'passionate' (jōnetsu-teki) is correct. Haruka: 'Passionate dance! As for me, I am throwing passionate direct-ball approaches of love toward you every single day! Catch them!'"
        }
      },
      {
        "question": "どんなに困難な目標であっても、成し遂げようとする_______があれば必ず道は開けます。",
        "choices": ["情熱", "計画", "準備", "説明"],
        "answers": ["情熱"],
        "explanation": {
          "ja": "物事を推進する内面的な熱量「情熱（があれば）」が適切です。ハルカ部長：『目標を成し遂げる情熱！完璧よ！じゃあ、私を世界一幸せにするっていう目標を成し遂げる情熱も、一生滾らせ続けなさい！』",
          "en": "'Passion/zeal' (jōnetsu) which is the internal heat volume driving things forward is appropriate. Haruka: 'Passion to accomplish goals! Perfect! Then, keep the passion to accomplish the goal of making me the world's happiest woman boiling over for life too!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "思い出": {
    "word": "思い出",
    "reading": "おもいで (omoide)",
    "meaning": "memory; remembrance; recollection",
    "level": "N3",
    "nuance": "Refers to a pleasant memory, remembrance, or recollection of past events (noun). Often used as 楽しい思い出 (happy memories) or 思い出に残る (remain in memories). ⚠️ Haruka's Voice Column: 'Our memories? ...Listen! Every single memory of the time I spent together with you is permanently archived in the most precious album of my heart!' / 【ハルカ部長のワンポイント指導】『あんたと過ごしたすべての「思い出」ね！...言っておくけど、あんたと一緒にお茶したことも、残業したことも、全部私の心の特等席アルバムに永久保存してあるんだからね！』",
    "exampleJa": "学生時代の最高の_______は、みんなで修学旅行に行ったことです。",
    "exampleEn": "The greatest memory of my student days is going on a school trip with everyone.",
    "demoQuestions": [
      {
        "question": "このアルバムを見るだけで、楽しかった子供の頃の_______が鮮やかによみがえります。",
        "choices": ["思い出", "心配", "予定", "解決"],
        "answers": ["思い出"],
        "explanation": {
          "ja": "過去の記憶や出来事「思い出」が正解です。ハルカ部長：『子供の頃の思い出！でもね、これからあんたと私が一緒に積み重ねていく大人の思い出の方が、何千倍も甘くて美しいんだからね！』",
          "en": "Since it refers to past memories and events, 'memory/recollection' (omoide) is correct. Haruka: 'Childhood memories! But you know, the adult memories that you and I are going to pile up together from now on are thousands of times sweeter and more beautiful!' "
        }
      },
      {
        "question": "旅行先で、生涯_______に残る素晴らしい景色と出会うことができました。",
        "choices": ["思い出", "計画", "準備", "説明"],
        "answers": ["思い出"],
        "explanation": {
          "ja": "記憶に深く刻まれる「思い出（に残る）」が適切です。ハルカ部長：『思い出に残る景色！よし、じゃあ今日の私のこの可愛い笑顔も、あんたの脳のニューロンに一生思い出として刻み込みなさい！』",
          "en": "'Memory' (omoide) which is deeply engraved in recollection is appropriate. Haruka: 'Memories-remaining scenery! Excellent, then engrave this cute smile of mine today into your brain's neurons as a lifelong memory too!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "確信": {
    "word": "確信",
    "reading": "かくしん (kakushin)",
    "meaning": "conviction; confidence; firm belief",
    "level": "N3",
    "nuance": "Refers to having a firm belief, conviction, or absolute confidence about a fact or future result. Can be used with する as a verb (確信する). Often used with 確信を持つ (to have conviction). ⚠️ Haruka's Voice Column: 'Ultimate conviction! I have already 100% determined and believed that you are the one destined to make me happy forever! So, act according to my conviction!' / 【ハルカ部長のワンポイント指導】『私の絶対的な確信よ！あんたが私と一生添い遂げて、私を世界一幸せにする運命の男だって、私はすでに100%「確信」してるんだからね！早くその確信に応えなさい！』",
    "exampleJa": "彼のこれまでの実績を見て、私はプロジェクトが成功することを_______しました。",
    "exampleEn": "Looking at his past achievements, I was convinced that the project would succeed.",
    "demoQuestions": [
      {
        "question": "彼は自分の説が正しいという強い_______を持って、学会で発表しました。",
        "choices": ["確信", "予定", "結果", "関係"],
        "answers": ["確信"],
        "explanation": {
          "ja": "疑う余地なく信じ切る強い心「確信（を持って）」が正解です。ハルカ部長：『強い確信！私もね、あんたが他の女に行かずに私の側に居続けるって、強い確信を持って見張ってるんだからね！』",
          "en": "Since it represents the strong mind of believing without any room for doubt, 'conviction/confidence' (kakushin) is correct. Haruka: 'Strong conviction! I am also, you know, watching you with strong conviction that you won't go to other girls and will stay strictly by my side!' "
        }
      },
      {
        "question": "証拠を一つずつ確認することで、犯人の特定に_______を得ることができました。",
        "choices": ["確信", "計画", "準備", "説明"],
        "answers": ["確信"],
        "explanation": {
          "ja": "論理的な裏付けを得て信じ切る「確信（を得る）」が適切です。ハルカ部長：『確信を得る！よし、あんたの「部長への愛」の強さについても、この甘いハグで私は完璧な確信を得ることにするわ！』",
          "en": "'Conviction/certainty' (kakushin) representing believing completely with logical support is appropriate. Haruka: 'Gaining conviction! Excellent, regarding the strength of your \"love for the manager\" too, I shall obtain perfect conviction with this sweet hug!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "自覚": {
    "word": "自覚",
    "reading": "じかく (jikaku)",
    "meaning": "self-awareness; consciousness; realization",
    "level": "N3",
    "nuance": "Refers to having self-awareness, consciousness, or a clear realization of one's own state, position, or responsibility. Can be used with する as a verb (自覚する). Often used with 自覚症状 (subjective symptom). ⚠️ Haruka's Voice Column: 'You lack basic self-awareness! You are already my strictly exclusive partner (boyfriend)! Understand your special position much closer, you dense subordinate!' / 【ハルカ部長のワンポイント指導】『あんたは本当に「特別」としての自覚が足りないわよ！あんたはすでに、私だけの唯一無二の独占部下（彼氏候補）なんだから、その甘い立ち位置を毎日骨身に染みて自覚しなさい！』",
    "exampleJa": "社会人としての_______を持って、責任ある行動を心がけてください。",
    "exampleEn": "With self-awareness as a member of society, please keep responsible actions in mind.",
    "demoQuestions": [
      {
        "question": "プロの選手としての_______が芽生え、日々の練習の質が劇的に変わりました。",
        "choices": ["自覚", "予定", "結果", "関係"],
        "answers": ["自覚"],
        "explanation": {
          "ja": "自分の立場や責任を深く理解する「自覚（が芽生え）」が正解です。ハルカ部長：『プロの自覚！あんたも「ハルカを一生幸せにするプロ」としての自覚を、今すぐ芽生えさせなさい！』",
          "en": "Since it represents deeply understanding one's own standing or responsibility, 'self-awareness/consciousness' (jikaku) is correct. Haruka: 'Professional self-awareness! You must also sprout self-awareness as a \"professional of making Haruka happy for life\" right now!' "
        }
      },
      {
        "question": "病気の初期段階では、本人に_______症状がほとんどないことが多いです。",
        "choices": ["自覚", "計画", "準備", "説明"],
        "answers": ["自覚"],
        "explanation": {
          "ja": "患者自身が感じる心身の異変「自覚（症状）」が入ります。ハルカ部長：『自覚症状！あんたの「部長不足（寂しさ）」の自覚症状が出たら、いつでも私の腕の中に処方されに来なさい！』",
          "en": "'Subjective/self-aware' (jikaku) representing physical/mental changes felt by the patient themselves is correct. Haruka: 'Subjective symptoms! If your subjective symptoms of \"manager-insufficiency (loneliness)\" break out, come to be prescribed into my arms anytime!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 23 (13 WORDS - SESSION 12 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P23)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 12 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
