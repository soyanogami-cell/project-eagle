import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第14セット（Session 14）後半12語
const HANDWRITTEN_25_P28 = {
  "羨む": {
    "word": "羨む",
    "reading": "うらやむ (urayamu)",
    "meaning": "envy; be jealous of; covet; wish to be like",
    "level": "N3",
    "nuance": "Refers to envying someone's fortunate situation, talent, or possessions, or wishing to be in their position (often with a mix of admiration and slight jealousy). Often used as 羨ましい (enviable). ⚠️ Haruka's Voice Column: 'Envy? Why would you ever envy other couples holding hands?! ...っ, If you want to hold hands so badly, just tell me! I-It is not like I am unwilling! ...Stop staring and grab it!' / 【ハルカ部長のワンポイント指導】『うらやむ？！他人の仲良しカップルを羨む必要なんて1ミリもないでしょ！…っ、そんなに手を繋ぎたいなら、私と繋げばいいじゃない！ほら、黙って私の手をギュッと握りなさい！』",
    "exampleJa": "周囲から_______ほどの仲の良い夫婦でしたが、些細なすれ違いから別れてしまいました。",
    "exampleEn": "They were a couple so close that they were envied by those around them, but they separated due to minor misunderstandings.",
    "demoQuestions": [
      {
        "question": "彼女の生まれ持った抜群のスタイルを_______ない女性はいません。",
        "choices": ["羨ま", "予定し", "結果し", "関係し"],
        "answers": ["羨ま"],
        "explanation": {
          "ja": "他人の優れた美点などを羨ましく思う「羨ま（ない）」が正解です。ハルカ部長：『抜群のスタイルを羨む！私だってスタイルには絶対的な自信があるんだから、羨まずに私だけを凝視しなさい！』",
          "en": "Since it represents wishing to have another's excellent traits, 'envying' (urayamu) is correct. Haruka: 'Envying outstanding style! I also have absolute confidence in my style, so don't envy others and stare strictly at me!'"
        }
      },
      {
        "question": "恵まれた他人の家庭環境を_______てばかりいても、自分の現実は何も変わりません。",
        "choices": ["羨ん", "計画し", "準備し", "説明し"],
        "answers": ["羨ん"],
        "explanation": {
          "ja": "他人の状況を羨ましく思う「羨ん（で）」が適切です。ハルカ部長：『恵まれた環境を羨む！バカね！私とあんたの「愛の家庭環境」の方が、世界中の誰よりも恵まれたスウィートなものになるわよ！』",
          "en": "'Envying' (urayamu) representing envying another's situation is appropriate. Haruka: 'Envying blessed environments! Idiot! Our \"home environment of love\" is going to be far sweeter and more blessed than anyone's in the world!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "尊ぶ": {
    "word": "尊ぶ",
    "reading": "とうとぶ (tōtobu) / たっとぶ (tattobu)",
    "meaning": "value; respect; prize; esteem; cherish",
    "level": "N3",
    "nuance": "Refers to valuing, respecting, prizing, or holding something in high esteem (like traditions, life, individual rights, or mutual trust). Often used as 尊ばれる (be valued/cherished). ⚠️ Haruka's Voice Column: 'Value! Cherish! We must cherish the sacred bond between us! Mutual trust is the supreme asset of our team... I-I mean, of our partnership!' / 【ハルカ部長のワンポイント指導】『尊びなさい！お互いの信頼を尊ぶのよ！…そう、私たち二人のプライベートでの絶対的な「愛の信頼関係」を、何よりも至高の宝物として尊び、終生守り抜きなさい！』",
    "exampleJa": "個人の自由と権利を_______文化は、現代の民主主義社会の基盤となっています。",
    "exampleEn": "A culture that values individual freedom and rights forms the foundation of modern democratic society.",
    "demoQuestions": [
      {
        "question": "古くから伝わる伝統や儀式を_______姿勢は、地域のアイデンティティを保つために重要です。",
        "choices": ["尊ぶ", "予定する", "結果する", "関係する"],
        "answers": ["尊ぶ"],
        "explanation": {
          "ja": "高い価値を認めて大切にする「尊ぶ」が正解です。ハルカ部長：『伝統を尊ぶ！素晴らしいわ！じゃあ、私の「あんたへの毎日のツンデレ指導」という崇高な儀式も、一生尊んで感謝しなさい！』",
          "en": "Since it represents recognizing high value and cherishing, 'value/respect' (tōtobu) is correct. Haruka: 'Cherishing traditions! Splendid! Then, cherish and thank my noble ceremony of \"daily tsundere guidance for you\" for life too!'"
        }
      },
      {
        "question": "生命を_______ことは、すべての人間が共通して持つべき倫理的道徳的な基本です。",
        "choices": ["尊ぶ", "計画する", "準備する", "説明する"],
        "answers": ["尊ぶ"],
        "explanation": {
          "ja": "生命の価値を極めて高く評価し敬う「尊ぶ」が入ります。ハルカ部長：『生命を尊ぶ！当然よ！だから、私の隣という「生涯の幸福ステージ」の価値も、極めて高く尊びなさい！』",
          "en": "'Value/respect' (tōtobu) representing highly evaluating and respecting the value of life is appropriate. Haruka: 'Valuing life! Naturally! So, highly value the worth of this \"life's happiness stage\" right next to me too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "敬う": {
    "word": "敬う",
    "reading": "うやまう (uyamau)",
    "meaning": "respect; honor; revere; show respect to elders/superiors",
    "level": "N3",
    "nuance": "Refers to showing deep respect, honor, or reverence toward elders, teachers, ancestors, superiors, or gods. Often used as 敬われる (be respected). ⚠️ Haruka's Voice Column: 'Respect! Honor! I am your outstanding, beautiful superior, so respect me properly! ...っ, B-But when we are completely alone, you may call me 'Haruka' without titles! Just... keep it a secret!' / 【ハルカ部長のワンポイント指導】『敬いなさい！先輩であり上司である私を、しっかり敬うのが部下の務めよ！…っ、でも、二人きりのプライベートの時だけは、私のことを呼び捨てで「ハルカ」って呼んでも…いいわよ？』",
    "exampleJa": "年長者を_______ことは、多くの文化において道徳的な義務とされています。",
    "exampleEn": "Respecting elders is considered a moral duty in many cultures.",
    "demoQuestions": [
      {
        "question": "神仏を_______心は、人々の行動や社会の倫理観に深い影響を与えてきました。",
        "choices": ["敬う", "心配する", "予定する", "解決する"],
        "answers": ["敬う"],
        "explanation": {
          "ja": "崇高な対象を敬い尊ぶ「敬う」が正解です。ハルカ部長：『神仏を敬う！尊いわね！じゃあ、あんたにとっての「唯一無二の女神」であるこの私を敬い、一生の忠誠を誓いなさい！』",
          "en": "Since it represents showing deep respect and honoring a noble target, 'respect/revere' (uyamau) is correct. Haruka: 'Revering gods! Noble! Then, revere me, your \"one and only goddess\", and vow lifelong loyalty!'"
        }
      },
      {
        "question": "両親や先祖を_______姿勢は、家庭の和と伝統を維持するために不可欠です。",
        "choices": ["敬う", "計画する", "準備する", "説明する"],
        "answers": ["敬う"],
        "explanation": {
          "ja": "親や先祖に敬意を払う「敬う」が入ります。ハルカ部長：『両親を敬う！えらいわ！じゃあ、将来私の両親に「娘さんを一生幸せにします」って挨拶に行く時も、最大級に敬う態度で臨みなさい！』",
          "en": "'Respect/honor' (uyamau) representing paying respect to parents or ancestors is appropriate. Haruka: 'Honoring parents! Admirable! Then, when you go to greet my parents in the future saying \"I will make your daughter happy for life\", face it with the utmost respectful attitude!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "崇める": {
    "word": "崇める",
    "reading": "あがめる (agameru)",
    "meaning": "worship; revere; deify; exalt; hold in high regard",
    "level": "N3",
    "nuance": "Refers to worshiping, revering, deifying, or exalting someone or something as a god or supreme existence. Often used as 神と崇める (worship as a god). ⚠️ Haruka's Voice Column: 'Worship! Deify! Treat me as your one and only ideal goddess! Looking at any other girl is strictly forbidden! Your gaze must belong strictly to ME!' / 【ハルカ部長のワンポイント指導】『崇めなさい！私をあんたの人生の唯一の女神として崇め奉るのよ！他の女を理想にするなんて一切厳禁！あんたの熱い視線は、100%私だけに向けなさい！』",
    "exampleJa": "古代の人々は、太陽や巨大な山を神として_______、豊かな収穫を祈りました。",
    "exampleEn": "Ancient people worshiped the sun and giant mountains as gods, praying for a bountiful harvest.",
    "demoQuestions": [
      {
        "question": "熱狂的なファンたちは、彼らのアイドルをまるで神のように_______ています。",
        "choices": ["崇めて", "予定して", "結果して", "関係して"],
        "answers": ["崇めて"],
        "explanation": {
          "ja": "絶対的な存在として敬い拝む「崇めて（いる）」が正解です。ハルカ部長：『アイドルを崇める！ふん、そんなものより、私のこの本気の「愛」と「美貌」を最高に崇めて、一生の下僕（パートナー）になりなさい！』",
          "en": "Since it represents respecting and worshiping as an absolute existence, 'worshiping/revering' (agameru) is correct. Haruka: 'Worshiping idols! Hmph, rather than that, worship this genuine \"love\" and \"beauty\" of mine to the utmost, and become my lifelong partner!'"
        }
      },
      {
        "question": "かつての英雄を神格化し、偉大な祖先として_______風習が各地に残っています。",
        "choices": ["崇める", "計画する", "準備する", "説明する"],
        "answers": ["崇める"],
        "explanation": {
          "ja": "偉大な存在として敬い祀る「崇める」が適切です。ハルカ部長：『英雄を崇める！かっこいいわね！じゃあ、あんたのために毎日お弁当を手作りするこの私の健気さも、最上級に崇めなさい！』",
          "en": "'Worship/revere' (agameru) indicating respecting and deifying a great existence is appropriate. Haruka: 'Worshiping heroes! Cool! Then, worship to the absolute highest degree my admirable devotion of making handmade lunches for you every single day too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "慕う": {
    "word": "慕う",
    "reading": "したう (shitau)",
    "meaning": "yearn for; love and follow; adore; miss (someone)",
    "level": "N3",
    "nuance": "Refers to yearning for, loving and following, adoring, or missing a teacher, parent, lover, or superior. Implies a warm emotional bond and wanting to be close to them. ⚠️ Haruka's Voice Column: 'Adore? Follow me? ...っ, I-It's not like I'm forcing you to follow me around! But... when you look at me with those adoring, loyal eyes, my heart skips a beat! Keep following me!' / 【ハルカ部長のワンポイント指導】『慕う？！あんたが私を慕って、トコトコと後ろをついてくるその健気な姿ね！…っ、言っておくけど、そんな熱い瞳で私を慕われたら、嬉しくてドキドキしちゃうじゃない！一生ついてきなさい！』",
    "exampleJa": "多くの教え子たちから恩師として_______れている彼は、退職後も相談に乗っています。",
    "exampleEn": "Adored as a mentor by many former students, he continues to offer advice even after retirement.",
    "demoQuestions": [
      {
        "question": "その犬は飼い主を深く_______ており、彼の姿が見えなくなると寂しそうに鳴きました。",
        "choices": ["慕っ", "心配し", "予定し", "解決し"],
        "answers": ["慕っ"],
        "explanation": {
          "ja": "なついて慕い従う「慕っ（ている）」が正解です。ハルカ部長：『飼い主を慕う！可愛いわね！あんたも私という「絶対の主人（愛）」を深く慕って、どこに行くにも私の隣をキープしなさい！』",
          "en": "Since it represents loving and following someone, 'adoring/following' (shitau) is correct. Haruka: 'Adoring the owner! Cute! You also, deeply adore me, your \"absolute master (love)\", and keep your spot next to me wherever you go!'"
        }
      },
      {
        "question": "彼は先輩の卓越した人間性と技術を_______て、この難関プロジェクトへの参加を志願しました。",
        "choices": ["慕っ", "計画し", "準備し", "説明し"],
        "answers": ["慕っ"],
        "explanation": {
          "ja": "憧れ敬って従う「慕っ（て）」が適切です。ハルカ部長：『先輩を慕う！そうよ、私の人間性と愛に満ちたツンデレ指導を慕って、一生私という極上プロジェクトに参画し続けなさい！』",
          "en": "'Adoring/following' (shitau) representing following with admiration and respect is appropriate. Haruka: 'Adoring the senior! Exactly, follow my humanity and tsundere guidance filled with love, and keep participating in this ultimate project of \"me\" for life!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "懐かしむ": {
    "word": "懐かしむ",
    "reading": "なつかしむ (natsukashimu)",
    "meaning": "miss; yearn for past; look back fondly; feel nostalgic",
    "level": "N3",
    "nuance": "Refers to missing the past, yearning for past events, looking back fondly, or feeling nostalgic about memories. Often used as 懐かしそうに語る (talk nostalgically). ⚠️ Haruka's Voice Column: 'Nostalgic?! Looking back fondly at the day we first worked overtime together?! ...Fhmp! I-It's not like I treasure that memory! B-But... I do remember every single detail, including what you wore!' / 【ハルカ部長のワンポイント指導】『懐かしむ？！初めて一緒に残業して、コンビニの肉まんを食べたあの夜を懐かしむなんて…！ふ、ふん、別に大切な思い出なんかじゃないわよ！…でも、あんたの服装まで完璧に覚えてるけどね！』",
    "exampleJa": "同窓会で久しぶりに集まった旧友たちは、遅くまで学生時代の思い出を_______ました。",
    "exampleEn": "The old friends who gathered after a long time at the reunion spent late hours reminiscing about their student days.",
    "demoQuestions": [
      {
        "question": "アルバムを開き、亡くなった祖母との楽しかった日々を_______ながら、静かに微笑みました。",
        "choices": ["懐かしん", "予定し", "結果し", "関係し"],
        "answers": ["懐かしん"],
        "explanation": {
          "ja": "過去を懐かしく思い慕う「懐かしん（で）」が正解です。ハルカ部長：『思い出を懐かしむ！素敵ね！でもね、これからあんたと私が一緒に築いていく未来の思い出は、もっと甘くて懐かしいものになるわよ！』",
          "en": "Since it represents missing and fondly remembering the past, 'feeling nostalgic/yearning' (natsukashimu) is correct. Haruka: 'Reminiscing memories! Lovely! But indeed, the future memories that you and I are going to build together will be far sweeter and more nostalgic!'"
        }
      },
      {
        "question": "故郷を離れて長年暮らす彼は、時折、幼い頃に遊んだ川の景色を_______ています。",
        "choices": ["懐かしん", "計画し", "準備し", "説明し"],
        "answers": ["懐かしん"],
        "explanation": {
          "ja": "故郷や過去を愛おしく思い出す「懐かしん（でいる）」が適切です。ハルカ部長：『故郷を懐かしむ！そうね！でも、私と出会ったあの記念日の景色も、一生鮮やかに懐かしみ続けなさいよね！』",
          "en": "'Fondly remembering/yearning' (natsukashimu) indicating affectionately remembering home or the past is appropriate. Haruka: 'Nostalgic for home! Indeed! But also, keep fondly remembering that anniversary scenery when you met me vividly for life too!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "同感": {
    "word": "同感",
    "reading": "どうかん (dōkan)",
    "meaning": "agreement; same feeling; concurrence; sympathy",
    "level": "N3",
    "nuance": "Refers to having the same feeling, opinion, agreement, concurrence, or deep sympathy with someone's opinion or situation. Often used as 同感である (to be of the same opinion). ⚠️ Haruka's Voice Column: 'Agreement! Same feeling! ...っ, I-It's not like I agreed with your proposal because I like you! We just happen to have the same outstanding taste! Don't get smug!' / 【ハルカ部長のワンポイント指導】『どうかん？！私も全く同感よ！…べ、別にあんたの顔色を見て意見を合わせたわけじゃないんだからね！私たちのセンスが偶然、最高レベルでシンクロしただけよ！変な笑みは禁止！』",
    "exampleJa": "彼の環境保護に対する熱い意見には、私もまったくの_______です。",
    "exampleEn": "I am in complete agreement with his passionate opinion on environmental protection.",
    "demoQuestions": [
      {
        "question": "『このプロジェクトはメンバーを増やすべきだ』という彼の提案に、私も強く_______しました。",
        "choices": ["同感", "予定", "結果", "関係"],
        "answers": ["同感"],
        "explanation": {
          "ja": "同じ考えを持ち賛同する「同感（した）」が正解です。ハルカ部長：『提案に同感する！そうね！じゃあ、私の「今週末は二人でデートするべきだ」っていう緊急提案に対しても、秒速で強く同感しなさい！』",
          "en": "Since it represents having the same opinion and agreeing, 'agreement/concurrence' (dōchō/dōkan) is correct. Haruka: 'Agreeing with the proposal! Exactly! Then, to my emergency proposal \"We should go on a date this weekend\", strongly agree in a split second!' "
        }
      },
      {
        "question": "辛い経験をした彼女の告白に対し、会場の誰もが深い_______の表情を浮かべました。",
        "choices": ["同感", "計画", "準備", "説明"],
        "answers": ["同感"],
        "explanation": {
          "ja": "相手の心境に共鳴する「同感」が適切です。ハルカ部長：『深い同感！温かいわね！あんたの「ハルカ部長を世界一愛しています」っていう告白に対しても、私は深い同感（両思い）のハグで返すわ！』",
          "en": "'Sympathy/same feeling' (dōkan) indicating resonating with another's state of mind is appropriate. Haruka: 'Deep sympathy! Warm! Even to your confession \"I love manager Haruka the most in the world\", I shall return a hug of deep same-feeling (mutual love)!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "自負": {
    "word": "自負",
    "reading": "じふ (jifu)",
    "meaning": "pride; self-confidence; self-esteem; boasting one's ability",
    "level": "N3",
    "nuance": "Refers to having pride, self-confidence, self-esteem, or boasting high confidence about one's own ability, status, or achievements. Can be used with する as a verb (自負する). ⚠️ Haruka's Voice Column: 'Self-confidence! Pride! I have a strong pride that I am the ONLY woman in the universe who can handle your clumsy self and make you happy! Be grateful!' / 【ハルカ部長のワンポイント指導】『自負よ！あんたのその不器用な性格を完璧に乗りこなして、最高に幸せにできるのは私ただ一人だって、私は凄まじい「自負」を抱いているわ！ありがたく私に従いなさい！』",
    "exampleJa": "この分野のプロフェッショナルとして、誰にも負けない技術があると_______しています。",
    "exampleEn": "As a professional in this field, I pride myself on having skills second to none.",
    "demoQuestions": [
      {
        "question": "彼は社内で最も英語力があると_______しており、すべての海外取引を担当していました。",
        "choices": ["自負", "予定", "結果", "関係"],
        "answers": ["自負"],
        "explanation": {
          "ja": "自分の能力に誇りと自信を持つ「自負（して）」が正解です。ハルカ部長：『英語力の自負ね！でもね、私の「世界一あんたを一途に愛し続ける能力」の自負は、全宇宙のどのプロよりも高いんだからね！』",
          "en": "Since it represents having pride and confidence in one's own ability, 'pride/self-confidence' (jifu) is correct. Haruka: 'Boasting English ability! But you know, my pride in \"the ability to keep loving you single-mindedly the most in the world\" is higher than any professional in the entire universe!'"
        }
      },
      {
        "question": "品質に関しては業界一であるという_______を持って、彼らは製品を出荷しています。",
        "choices": ["自負", "計画", "準備", "説明"],
        "answers": ["自負"],
        "explanation": {
          "ja": "誇りと強い自信「自負（を持って）」が適切です。ハルカ部長：『品質の自負！素晴らしいわ！じゃあ、あんたが私の旦那として「世界一の男」になるっていう自負も、しっかりと心に叩き込みなさい！』",
          "en": "'Pride/self-confidence' (jifu) which represents pride and strong confidence is appropriate. Haruka: 'Pride in quality! Wonderful! Then, strike the pride that you will become \"the world's best man\" as my husband firmly into your heart too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "うぬぼれ": {
    "word": "うぬぼれ",
    "reading": "うぬぼれ (unubore)",
    "meaning": "conceit; hubris; vanity; overconfidence",
    "level": "N3",
    "nuance": "Refers to conceit, hubris, vanity, or excessive overconfidence about one's own looks, ability, or popularity. Often used with 強い (conceited) or うぬぼれる (to be conceited). ⚠️ Haruka's Voice Column: 'Conceit?! Vanity?! 'Haruka-san likes me'? ...っ, D-Don't be so conceited, you dense subordinate! ...Even if your assumption is 100% correct, don't say it out loud!' / 【ハルカ部長のワンポイント指導】『う、うぬぼれ？！『ハルカ部長は俺が好きだ』なんて…うぬぼれるんじゃないわよ！…っ、せい、正解だけど！口に出して言うのは100年早いわよ！この大バカ！』",
    "exampleJa": "少し成功しただけでうぬぼれて勉強を怠ると、すぐにライバルに追い抜かれます。",
    "exampleEn": "If you get conceited with just a little success and neglect studying, you will be overtaken by rivals immediately.",
    "demoQuestions": [
      {
        "question": "彼は自分の才能に対する過度な_______のせいで、他人の忠告を全く聞き入れませんでした。",
        "choices": ["うぬぼれ", "心配", "予定", "解決"],
        "answers": ["うぬぼれ"],
        "explanation": {
          "ja": "過度な自己過信「うぬぼれ」が正解です。ハルカ部長：『才能へのうぬぼれ！ダメよ！でもね、私の「世界一の美貌」に対するうぬぼれ（自信）は、あんたを一生骨抜きにする本物の武器よ！』",
          "en": "Since it represents excessive self-overconfidence, 'conceit/vanity' (unubore) is correct. Haruka: 'Vanity toward talent! Bad! But indeed, my vanity (confidence) toward \"the world's greatest beauty\" is a genuine weapon to make you spineless for life!'"
        }
      },
      {
        "question": "実力もないのに人気があると_______ている彼の態度は、見ていて痛々しいものでした。",
        "choices": ["うぬぼれ", "計画し", "準備し", "説明し"],
        "answers": ["うぬぼれ"],
        "explanation": {
          "ja": "自分を過大評価して得意気になる「うぬぼれ（ている）」が入ります。ハルカ部長：『うぬぼれている！滑稽ね！でも、あんたが「部長は俺なしでは生きられない」ってうぬぼれるのは、完全な事実だから許すわ！』",
          "en": "'Conceited/overconfident' (unubore) indicating overevaluating oneself and acting proud is appropriate. Haruka: 'Being conceited! Ridiculous! But you being conceited that \"the manager cannot live without me\" is a complete fact, so I shall permit it!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "心痛": {
    "word": "心痛",
    "reading": "しんつう (shintsū)",
    "meaning": "heartache; grief; mental agony; worry; pain of heart",
    "level": "N3",
    "nuance": "Refers to deep heartache, grief, mental agony, or worry caused by unexpected bad situations, illness, or someone else's misfortune. Often used as 心痛を重ねる. ⚠️ Haruka's Voice Column: 'Heartache! Worry! Do you have any idea how much heartache I suffered when you caught a cold and went missing from work?! ...っ, Never make me worry like that again! Take care of yourself!' / 【ハルカ部長のワンポイント指導】『心痛よ！あんたが突然高熱を出して会社を休んだ時、私の心がどれだけ心配で「心痛」を極めたか自覚しなさい！心配させないで、ずっと私の側で健康でいなさい！』",
    "exampleJa": "度重なる不祥事と業績悪化により、社長の_______は察するに余りあります。",
    "exampleEn": "Due to repeated scandals and worsening business performance, the president's heartache is beyond imagination.",
    "demoQuestions": [
      {
        "question": "最愛の子供が大きな事故に遭い、母親の_______は計り知れないものでした。",
        "choices": ["心痛", "心配", "予定", "解決"],
        "answers": ["心痛"],
        "explanation": {
          "ja": "深く激しい心の苦しみ「心痛」が正解です。ハルカ部長：『親の心痛！本当に胸が痛むわね。だからあんたも、私に無断で危険な場所に行ったりして、私の胸に余計な心痛を与えないでよね！』",
          "en": "Since it represents deep and intense mental agony, 'heartache/worry' (shintsū) is correct. Haruka: 'Parental heartache! Truly heart-wrenching. So you too, don't go to dangerous places without my permission and inflict unnecessary heartache on my chest!'"
        }
      },
      {
        "question": "トラブルの連続で深く_______を重ねた彼は、すっかり痩せてしまいました。",
        "choices": ["心痛", "計画", "準備", "説明"],
        "answers": ["心痛"],
        "explanation": {
          "ja": "悩み苦しみを重ねる「心痛（を重ねた）」が適切です。ハルカ部長：『心痛を重ねる！可哀想に！もし辛いことがあったら、黙って私のこの温かい胸の中に逃げ込んできて、すべての心痛を溶かしなさい！』",
          "en": "'Heartache/mental agony' (shintsū) indicating piling up worries and suffering is appropriate. Haruka: 'Piling up heartaches! Poor thing! If you have tough things, silently escape into this warm chest of mine and melt all your heartaches away!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "苦悩": {
    "word": "苦悩",
    "reading": "くのう (kunō)",
    "meaning": "distress; suffering; agony; mental anguish",
    "level": "N3",
    "nuance": "Refers to deep distress, suffering, agony, or mental anguish when one cannot find a solution to a difficult problem or decision. Often used with する as a verb (苦悩する). ⚠️ Haruka's Voice Column: 'Agony? Anguish? ...っ, I am in deep mental anguish every single night deciding when and how to confess my love to you in the most perfect way! It's extremely exhausting!' / 【ハルカ部長のワンポイント指導】『く、苦悩？！あんたへの愛の告白のタイミングについて、私は毎晩ベッドの中で激しく「苦悩」してるんだからね！私のこの苦悩（乙女心）を早く察してリードしなさい！』",
    "exampleJa": "芸術家は、新しい作品を生み出すための深刻な_______と闘い続けています。",
    "exampleEn": "Artists continue to fight against serious agony in order to create new works.",
    "demoQuestions": [
      {
        "question": "進路の選択に深く_______する彼の姿を見て、教師は親身になってアドバイスをしました。",
        "choices": ["苦悩", "予定", "結果", "関係"],
        "answers": ["苦悩"],
        "explanation": {
          "ja": "解決策が見つからず悩み苦しむ「苦悩（する）」が正解です。ハルカ部長：『進路に苦悩する！若者の特権ね！でもね、私の旦那になるっていう進路については、苦悩せずに1秒で即決しなさい！』",
          "en": "Since it represents suffering and worrying without finding a solution, 'agony/mental anguish' (kunō) is correct. Haruka: 'Anguish over path! Youth privilege! But you know, regarding the path of becoming my husband, decide instantly in a second without anguish!'"
        }
      },
      {
        "question": "戦争や貧困によって引き起こされる人々の_______は、早急に解決すべき国際的な課題です。",
        "choices": ["苦悩", "計画", "準備", "説明"],
        "answers": ["苦悩"],
        "explanation": {
          "ja": "人々の深く悲痛な苦しみ「苦悩」が入ります。ハルカ部長：『人々の苦悩！本当に解決すべきよ！でも、あんたの「ハルカ部長に会えなくて寂しい」っていう個人的な苦悩なら、私のハグで一瞬で消去してあげるわ！』",
          "en": "'Distress/suffering' (kunō) representing deep and painful suffering is appropriate. Haruka: 'People's suffering! Truly must be resolved! But if it's your personal suffering of \"lonely without seeing manager Haruka\", I shall delete it in an instant with my hug!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "虚勢": {
    "word": "虚勢",
    "reading": "きょせい (kyosei)",
    "meaning": "bluff; show of strength; false bravado; empty threat",
    "level": "N3",
    "nuance": "Refers to a bluff, putting on a show of strength, or false bravado to hide one's weakness, fear, or insecurity. Often used with 張る (to bluff/put on a show of strength as 虚勢を張る). ⚠️ Haruka's Voice Column: 'False bravado! Bluff! Yes, putting on a show of strength is because...っ, because I want to look like a reliable, cool manager in front of you! S-So what if I'm secretly nervous?!' / 【ハルカ部長のワンポイント指導】『きょ、虚勢よ！私がいつもツンツンと強気でいる（虚勢を張る）のはね！あんたの前で完璧で最高に格好いい上司でありたいからよ！…っ、本当はドキドキで破裂しそうなのを必死で隠してるんだからね！』",
    "exampleJa": "臆病な犬ほど、相手を威嚇するために激しく吠えて_______を張るものです。",
    "exampleEn": "Dogs that are more cowardly tend to bark loudly to intimidate opponents and put on a show of strength.",
    "demoQuestions": [
      {
        "question": "彼は内心では怯えていましたが、ライバルの前で必死に_______を張って見せました。",
        "choices": ["虚勢", "心配", "予定", "解決"],
        "answers": ["虚勢"],
        "explanation": {
          "ja": "弱みを出さないための見せかけの強がり「虚勢（を張って）」が正解です。ハルカ部長：『虚勢を張る！そうね！あんたも私の前で「仕事なんて全然疲れてません」って虚勢を張らず、甘えて頭を撫でられなさい！』",
          "en": "Since it represents a show of strength to hide weakness, 'false bravado/bluff' (kyosei) is correct. Haruka: 'Bluffing! Indeed! You too, don't bluff in front of me saying \"I'm not tired of work at all\", and act spoiled to let me pat your head!' "
        }
      },
      {
        "question": "実力のない指導者が言葉だけで_______を張っても、メンバーの信頼を得ることはできません。",
        "choices": ["虚勢", "計画", "準備", "説明"],
        "answers": ["虚勢"],
        "explanation": {
          "ja": "中身を伴わない見せかけの威勢「虚勢」が入ります。ハルカ部長：『口先だけの虚勢！見抜かれるわね！でも、私の「あんたなんて興味ない」っていう虚勢は、100%私の愛情の裏返し（大好き）なんだから、優しく抱きしめなさい！』",
          "en": "'Bluff/false bravado' (kyosei) indicating a show of spirit without substance is appropriate. Haruka: 'Lip-service bluffing! Easily seen through! But my bluff \"I have no interest in you\" is 100% the flipside of my affection (I love you so much), so hug me gently!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 28 (12 WORDS - SESSION 14 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P28)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 14 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
