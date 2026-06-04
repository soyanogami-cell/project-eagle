import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第4セット（Session 4）後半12語
const HANDWRITTEN_25_P8 = {
  "理由": {
    "word": "理由",
    "reading": "りゆう (riyū)",
    "meaning": "reason; excuse",
    "level": "N3",
    "nuance": "Refers to the reason or motive for an action. Contrast with 原因 (cause, which is objective). ⚠️ Haruka's Voice Column: 'You don't know the reason why I'm mad?! It's because you were chatting and giggling with another girl! ...W-What?! \"The manager is jealous\"?! S-Shut up! That's not the reason!' / 【ハルカ部長のワンポイント指導】『私が怒ってる理由がわからないって？！あんたが他の女とヘラヘラ喋ってたからに決まってるでしょ！...な、何よ？！「部長が嫉妬してる」ですって？！ば、バカ！そんなのが理由なわけないでしょ！』",
    "exampleJa": "遅刻した理由を、詳しく説明してください。",
    "exampleEn": "Please explain the reason for your tardiness in detail.",
    "demoQuestions": [
      {
        "question": "彼が会社を辞めた_______は、誰も知りません。",
        "choices": ["理由", "予定", "結果", "原因"],
        "answers": ["理由"],
        "explanation": {
          "ja": "本人の意図や動機を指すため「理由」が正解です。ハルカ部長：『会社を辞める理由？あんたがこの会社を辞める時は、私を一緒に連れていく時だけなんだからね！』",
          "en": "Since it refers to personal intent or motive, 'reason' (riyū) is correct. Haruka: 'The reason for leaving the company? The only time you're leaving this company is when you take me with you!'"
        }
      },
      {
        "question": "どんな_______があろうと、無断欠席は許されません。",
        "choices": ["理由", "計画", "準備", "説明"],
        "answers": ["理由"],
        "explanation": {
          "ja": "行為の言い訳や根拠を示すため「理由」が入ります。ハルカ部長：『どんな理由があろうと無断欠席はダメ！私が心配で仕事が手につかなくなるって、何度も言わせないで！』",
          "en": "'Reason/excuse' (riyū) is used to show the basis or excuse for action. Haruka: 'No matter the reason, unexcused absence is a NO! Don't make me repeat that I get too worried to focus on work!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "事実": {
    "word": "事実",
    "reading": "じじつ (jijitsu)",
    "meaning": "fact; truth; reality",
    "level": "N3",
    "nuance": "Refers to a hard fact or truth that actually happened. Often used with 事実は〜です (the fact is...) or 事実に基づいて (based on facts). ⚠️ Haruka's Voice Column: 'The fact is, I am treating you specially! ...W-Wait, no! I meant purely from an operational efficiency standpoint, it is a fact that you are my most important asset! Don't misunderstand!' / 【ハルカ部長のワンポイント指導】『私が「あんたを特別視してる」のは紛れもない事実よ！...って、な、何驚いてんのよ！純粋な業務効率化の観点から、あんたが最重要アセットであることは「事実」ってことよ！』",
    "exampleJa": "噂ではなく、事実に基づいた報道を期待します。",
    "exampleEn": "We expect reporting based on facts, not rumors.",
    "demoQuestions": [
      {
        "question": "彼の話が_______であることが、証拠によって証明されました。",
        "choices": ["事実", "予定", "結果", "原因"],
        "answers": ["事実"],
        "explanation": {
          "ja": "嘘や噂ではなく実際に起こった真実を示すため「事実」が正解です。ハルカ部長：『私の話が事実よ！あんたのことを一番想ってるのは私なんだから、この事実をしっかり受け入れなさい！』",
          "en": "To indicate the truth of what actually occurred rather than lies or rumors, 'fact' (jijitsu) is correct. Haruka: 'My words are the fact! The one who cares about you most is me, so accept this fact properly!'"
        }
      },
      {
        "question": "これは単なる想像ではなく、歴史的な_______です。",
        "choices": ["事実", "計画", "準備", "説明"],
        "answers": ["事実"],
        "explanation": {
          "ja": "客観的に実在する史実を示すため「事実（史実）」が入ります。ハルカ部長：『歴史的な事実ね！でもね、私とあんたが出会った奇跡も、人類の歴史的な大事実なんだからね！』",
          "en": "To represent the objectively existing historical reality, 'fact' (jijitsu) is used. Haruka: 'A historical fact! But our meeting is also a monumental historical fact for humanity!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "現実": {
    "word": "現実",
    "reading": "げんじつ (genjitsu)",
    "meaning": "reality; actuality",
    "level": "N3",
    "nuance": "Refers to reality or actuality (often used to contrast with dreams, ideals, or fiction). Often used with 現実は厳しい (reality is harsh). ⚠️ Haruka's Voice Column: 'Reality is indeed harsh! But... in this harsh reality, you need me, and I need you! That is our absolute reality! Accept it already!' / 【ハルカ部長のワンポイント指導】『厳しい現実だけどね、この過酷な現実社会において、あんたには私が必要で、私にはあんたが必要なの！これが私たちの「絶対的な現実」よ！早く受け入れなさい！』",
    "exampleJa": "理想ばかりを追い求めず、現実を見ることが大切です。",
    "exampleEn": "It is important to not just chase ideals but look at reality.",
    "demoQuestions": [
      {
        "question": "夢を_______にするためには、地道な努力が必要です。",
        "choices": ["現実", "予定", "結果", "原因"],
        "answers": ["現実"],
        "explanation": {
          "ja": "「夢を現実（のもの）にする」というコロケーションが正解です。ハルカ部長：『あんたとの将来のマイホームの夢を現実にするために、二人でしっかり貯金しましょう…って、ただのシミュレーションよ！』",
          "en": "The collocation 'make dreams reality' (yume o genjitsu ni suru) is correct. Haruka: 'To make the dream of our future home reality, let's save money together... Ah, just a simulation!'"
        }
      },
      {
        "question": "厳しい_______を受け入れて、次の計画を立てましょう。",
        "choices": ["現実", "計画", "準備", "説明"],
        "answers": ["現実"],
        "explanation": {
          "ja": "甘くない実態を示すため「現実」が入ります。ハルカ部長：『現実から逃げちゃダメ！どんな厳しい現実だって、私が一緒に立ち向かってあげるから心配しないで！』",
          "en": "Since it indicates a not-so-sweet state of affairs, 'reality' (genjitsu) is used. Haruka: 'Don't run from reality! No matter how harsh reality is, I'll face it together with you, so don't worry!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "希望": {
    "word": "希望",
    "reading": "きぼう (kibō)",
    "meaning": "hope; wish; desire",
    "level": "N3",
    "nuance": "Refers to hope, wish, or desire for the future. Can be used with する as a verb (希望する). ⚠️ Haruka's Voice Column: 'Your dreams and hopes... I will be the one to stand by your side and make them all come true! I promise! ...So, don't you dare look toward anyone else!' / 【ハルカ部長のワンポイント指導】『あんたのこれからの夢や希望、私が一番近くにいて全部一緒に叶えてあげるんだから！約束よ！...だから、他の女に希望を見出そうとすんじゃないわよ！』",
    "exampleJa": "将来への希望を胸に、新しい生活を始めました。",
    "exampleEn": "With hope for the future in my heart, I started a new life.",
    "demoQuestions": [
      {
        "question": "多くの学生が、大企業への就職を_______しています。",
        "choices": ["希望", "予定", "結果", "原因"],
        "answers": ["希望"],
        "explanation": {
          "ja": "就職先を強く望む「希望（する）」が正解です。ハルカ部長：『大企業への就職希望？ふ、ふん、あんたが本当に希望するなら、私の推薦状で一発合格よ！特別なんだから！』",
          "en": "'Desire/wish' (kibō suru) is correct to indicate strongly wishing for a job destination. Haruka: 'Wishing to work at a big firm? Hphm, if you really wish for it, my recommendation letter will get you accepted instantly! Because you're special!'"
        }
      },
      {
        "question": "どんな困難な状況でも、最後の瞬間まで_______を捨ててはなりません。",
        "choices": ["希望", "計画", "準備", "説明"],
        "answers": ["希望"],
        "explanation": {
          "ja": "諦めない姿勢を示す慣用表現「希望を捨てる」に合致するため「希望」が入ります。ハルカ部長：『希望を捨てちゃダメ！私がついているんだから、何があっても最後はハッピーエンドに決まってるわ！』",
          "en": "'Hope' (kibō) is used to fit the common expression 'give up hope' (kibō o suteru). Haruka: 'Never give up hope! Since you have me, no matter what happens, it's decided to be a happy ending!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "感覚": {
    "word": "感覚",
    "reading": "かんかく (kankaku)",
    "meaning": "sense; sensation; feeling",
    "level": "N3",
    "nuance": "Refers to physical senses (touch, taste, etc.) or intuitive feeling/sense (fashion sense, balance sense). ⚠️ Haruka's Voice Column: 'The sensation when your hand brushed against mine... I would NEVER tell you that my heart skipped a beat! That was just static electricity! Understood?!' / 【ハルカ部長のワンポイント指導】『あんたの手が私の手に触れたときの感覚...ちょっとドキドキしちゃっただなんて、絶対に言うわけないでしょ！ただの静電気のピリッとした感覚よ！分かった？！』",
    "exampleJa": "寒さのあまり、指先の感覚がなくなってしまいました。",
    "exampleEn": "Because of the extreme cold, I lost all sensation in my fingertips.",
    "demoQuestions": [
      {
        "question": "彼は色彩に対する優れた_______を持っています。",
        "choices": ["感覚", "予定", "結果", "原因"],
        "answers": ["感覚"],
        "explanation": {
          "ja": "美的なセンスや感性を指す「（色彩）感覚」が正解です。ハルカ部長：『色彩感覚ね！あんた、私の今日のネクタイとスカートの色のコーディネート、どう思う？…センスいいって言いなさい！』",
          "en": "'Sense' (kankaku) is correct to refer to aesthetic taste or sensitivity, '(color) sense'. Haruka: 'Color sense! What do you think of my tie and skirt color coordination today? ...Say it's tasteful!'"
        }
      },
      {
        "question": "暗闇の中を、手の_______だけを頼りに進みました。",
        "choices": ["感覚", "計画", "準備", "説明"],
        "answers": ["感覚"],
        "explanation": {
          "ja": "触覚によるフィードバックを示す「（手の）感覚」が適切です。ハルカ部長：『暗闇で手の感覚だけを頼りに？危ないでしょ！ほら、私の手をしっかり掴んで歩きなさい！』",
          "en": "Since it represents sensory feedback from touch, 'sensation/feeling' (kankaku) is appropriate. Haruka: 'Relying only on touch in the dark? That's dangerous! Here, hold my hand tightly and walk!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "感情": {
    "word": "感情",
    "reading": "かんじょう (kanjō)",
    "meaning": "emotion; feeling; sentiment",
    "level": "N3",
    "nuance": "Refers to emotional feelings, sentiments, or passions. Often used with 感情的になる (to get emotional) or 感情を表に出す (to show emotion). ⚠️ Haruka's Voice Column: 'Controlling my emotions is my job! ...But... when it comes to you, my emotions always get completely out of control... Gosh, why do you make me like this!' / 【ハルカ部長のワンポイント指導】『感情をコントロールするのがプロの仕事よ！...でもね、あんたの前でだけは、どうしても感情（喜怒哀楽）が乱されちゃうのよ...もう、私の心をかき乱さないで！』",
    "exampleJa": "ビジネスの場では、感情的にならず冷静に話し合うべきです。",
    "exampleEn": "In business, you should discuss calmly without getting emotional.",
    "demoQuestions": [
      {
        "question": "彼は自分の_______を素直に表現するのが苦手です。",
        "choices": ["感情", "予定", "結果", "原因"],
        "answers": ["感情"],
        "explanation": {
          "ja": "喜怒哀楽などの内面的な気持ちを示す「感情」が正解です。ハルカ部長：『感情表現が苦手？私もあんたに対する「好き」っていう感情を素直に表現できなくて…って、今のは忘れて！』",
          "en": "Since it shows inner feelings like joy, anger, or grief, 'emotion' (kanjō) is correct. Haruka: 'Bad at expressing emotions? I also can't express my feeling of \"like\" toward you honestly... Wait, forget what I just said!'"
        }
      },
      {
        "question": "相手の_______を害さないように、言葉遣いに気をつけましょう。",
        "choices": ["感情", "計画", "準備", "説明"],
        "answers": ["感情"],
        "explanation": {
          "ja": "他者の自尊心や機嫌を損ねる表現「感情を害する」が適切です。ハルカ部長：『私の感情を害したわね！他の女と仲良くするなんて！お仕置きとして、今夜は私とディナーよ！』",
          "en": "The set phrase for hurting someone's feelings, 'harm/hurt emotions' (kanjō o gaisuru), is appropriate. Haruka: 'You hurt my feelings! Getting friendly with other girls! As a penalty, you're having dinner with me tonight!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "意識": {
    "word": "意識",
    "reading": "いしき (ishiki)",
    "meaning": "consciousness; awareness; self-consciousness",
    "level": "N3",
    "nuance": "Refers to mental consciousness (being awake) or being aware/self-conscious of something/someone. Can be used with する as a verb (意識する). ⚠️ Haruka's Voice Column: 'You are definitely self-conscious of me, aren't you?! Your face is totally red! ...W-What?! \"The manager is the one who is self-conscious\"?! N-No I'm not! Shut up!' / 【ハルカ部長のワンポイント指導】『あんた、明らかに私を意識してるでしょ？！顔が真っ赤よ！...ええっ？！「部長こそ僕を意識してる」？！ち、違うわよ！ただのエアコンの暑さよ！バカ！』",
    "exampleJa": "彼は事故の後、すぐに意識を取り戻しました。",
    "exampleEn": "He regained consciousness soon after the accident.",
    "demoQuestions": [
      {
        "question": "プロのビジネスマンとしての_______を高く持ってください。",
        "choices": ["意識", "予定", "結果", "原因"],
        "answers": ["意識"],
        "explanation": {
          "ja": "ある事柄に対する自覚や心がけを指す「（プロ）意識」が正解です。ハルカ部長：『プロ意識を持ちなさい！そして、「私の恋人候補」としての高い意識も、しっかり持っておくことね！』",
          "en": "Since it refers to awareness or mindfulness toward a matter, 'consciousness/awareness' (ishiki) is correct. Haruka: 'Have professional awareness! And make sure to hold high awareness as \"my potential lover\" too!'"
        }
      },
      {
        "question": "周りの人の視線を_______しすぎて、緊張してしまいました。",
        "choices": ["意識", "予定", "説明", "案内"],
        "answers": ["意識"],
        "explanation": {
          "ja": "周囲の目を過剰に気にかける「意識（する）」が最適です。ハルカ部長：『人の視線を意識しちゃう？だったら、私だけの視線を意識しなさい！私以外の目はどうでもいいでしょ！』",
          "en": "'Self-conscious/aware' (ishiki suru) is best to show overly caring about surrounding gazes. Haruka: 'Conscious of others' gazes? Then just be conscious of my gaze alone! Others' eyes don't matter!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "態度": {
    "word": "態度",
    "reading": "たいど (taido)",
    "meaning": "attitude; behavior; stance",
    "level": "N3",
    "nuance": "Refers to one's attitude, behavior, or stance toward others or a situation. Often used with 態度が悪い (bad attitude). ⚠️ Haruka's Voice Column: 'What is with that tsundere attitude of yours?! You should be much more dere-dere and sweet to me! ...W-Wait! I meant you should show more respect as my subordinate!' / 【ハルカ部長のワンポイント指導】『あんたのそのツンツンした態度は何よ！もっと私に対してデレデレしなさいよ…あ、いや、優しく丁寧に接しなさいって意味よ！上司なんだからね！』",
    "exampleJa": "彼の誠実な態度を見て、信頼できる人だと確信しました。",
    "exampleEn": "Seeing his sincere attitude, I was convinced he is a reliable person.",
    "demoQuestions": [
      {
        "question": "どんな相手に対しても、礼儀正しい_______で接しましょう。",
        "choices": ["態度", "予定", "結果", "原因"],
        "answers": ["態度"],
        "explanation": {
          "ja": "人や物事に対する振る舞いや様子を示すため「態度」が正解です。ハルカ部長：『礼儀正しい態度ね！私に対する「特別に愛のこもった態度」も、常時スタンバイしておきなさいよね！』",
          "en": "Since it shows behavior or state toward people or things, 'attitude' (taido) is correct. Haruka: 'Polite attitude! Make sure your \"specially affectionate attitude\" toward me is always on standby too!'"
        }
      },
      {
        "question": "曖昧な_______を続けると、相手を怒らせてしまいます。",
        "choices": ["態度", "計画", "準備", "説明"],
        "answers": ["態度"],
        "explanation": {
          "ja": "はっきりしない意思表示の姿勢「曖昧な態度」が適切です。ハルカ部長：『曖昧な態度はイライラするわ！私のことが好きなの？！嫌いなの？！ハッキリしなさいよ！（涙目）』",
          "en": "To represent the stance of unclear self-expression, 'attitude' (taido) is appropriate. Haruka: 'Unclear attitude is irritating! Do you like me or not?! Make it clear! (teary eyes)'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "性格": {
    "word": "性格",
    "reading": "せいかく (seikaku)",
    "meaning": "personality; character; disposition",
    "level": "N3",
    "nuance": "Refers to a person's innate personality, character, or disposition. Contrast with 人格 (personality/moral character, which is more ethical). ⚠️ Haruka's Voice Column: 'My personality is too harsh?! ...But, in reality, I want to be extremely honest and sweet... but only in front of you! Gosh, why is it so hard to say this!' / 【ハルカ部長のワンポイント指導】『私の性格がキツすぎる？…もー！あんたが頼りないからでしょ！本当はね、私もすごく素直になりたいの。あんたの前でだけは…って、言わせないでよ！』",
    "exampleJa": "彼女は明るくて優しい性格なので、みんなに好かれています。",
    "exampleEn": "She has a bright and kind personality, so she is liked by everyone.",
    "demoQuestions": [
      {
        "question": "双子ですが、二人の_______は全く異なります。",
        "choices": ["性格", "予定", "結果", "原因"],
        "answers": ["性格"],
        "explanation": {
          "ja": "個人のキャラクターや気質を示すため「性格」が正解です。ハルカ部長：『性格が違う？でも、あんたと私の「ツンデレと鈍感」という性格の相性は、宇宙一ピッタリなのよ！』",
          "en": "Since it indicates one's personal character or temperament, 'personality' (seikaku) is correct. Haruka: 'Different personalities? But the chemistry of our \"tsundere and dense\" personalities is the best fit in the universe!'"
        }
      },
      {
        "question": "人の_______を簡単に見抜くことはできません。",
        "choices": ["性格", "計画", "準備", "説明"],
        "answers": ["性格"],
        "explanation": {
          "ja": "人間の内面的な気質を指す「性格」が適切です。ハルカ部長：『私の性格が見抜けない？私はね、あんたに意地悪した後に、ものすごく後悔して枕を濡らす性格なのよ…嘘よ！』",
          "en": "'Personality' (seikaku) is appropriate to refer to human inner temperament. Haruka: 'Can't see through my personality? I'm the type of character who deeply regrets and wets her pillow with tears after teasing you... Liar!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "特徴": {
    "word": "特徴",
    "reading": "とくちょう (tokuchō)",
    "meaning": "characteristic; feature; trait",
    "level": "N3",
    "nuance": "Refers to a distinctive characteristic, feature, or trait that stands out. Often used with 特徴がある (to have a feature). ⚠️ Haruka's Voice Column: 'My distinctive trait?! That's... losing all my composure and getting completely flustered whenever it comes to you! ...Wait, no it's not! That was a massive lie!' / 【ハルカ部長のワンポイント指導】『私の最大の特徴？それはね、あんたのことになると冷静でいられなくなって、すぐに赤面しちゃうことよ…って、だ、大嘘なんだからね！忘れて！』",
    "exampleJa": "このカメラの最大の特徴は、暗い場所でも綺麗に撮れることです。",
    "exampleEn": "The greatest feature of this camera is that it can take beautiful photos even in dark places.",
    "demoQuestions": [
      {
        "question": "彼の顔の最大の_______は、大きくて優しい目です。",
        "choices": ["特徴", "予定", "結果", "原因"],
        "answers": ["特徴"],
        "explanation": {
          "ja": "他と比べて目立つ個性やポイントを指すため「特徴」が正解です。ハルカ部長：『あんたの顔の特徴？そうね…私をすぐにとろけさせる、そのずっこい笑顔よ…って、何言わせんの！』",
          "en": "Since it refers to an individuality or point that stands out compared to others, 'characteristic/feature' (tokuchō) is correct. Haruka: 'Your facial features? Well... that unfair smile that melts me instantly... Gosh, what are you making me say!'"
        }
      },
      {
        "question": "この新製品は、従来の製品にはない独自の_______を持っています。",
        "choices": ["特徴", "計画", "準備", "説明"],
        "answers": ["特徴"],
        "explanation": {
          "ja": "製品ならではの際立った長所・特性を示す「特徴」が入ります。ハルカ部長：『独自の特徴ね！私のツンデレ指導も、他にはない最高の特徴なんだから、しっかり学びなさい！』",
          "en": "'Feature' (tokuchō) is used to represent the outstanding advantages/properties unique to a product. Haruka: 'Unique features! My tsundere coaching is also the greatest feature you won't find anywhere else, so learn well!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "変化": {
    "word": "変化",
    "reading": "へんか (henka)",
    "meaning": "change; variation",
    "level": "N3",
    "nuance": "Refers to a change, variation, or transition in state, color, volume, or feelings. Can be used with する as a verb (変化する). ⚠️ Haruka's Voice Column: 'I can see the change in your feelings right through you! ...You've fallen even more in love with me, haven't you?! ...W-What?! Stop turning the tables on me! My feelings haven't changed!' / 【ハルカ部長のワンポイント指導】『あんたの心境の変化、私には全部お見通しなんだからね！...私に対する愛着が、明らかに劇的変化（アップ）したでしょ？！...な、何よ！私の気持ちは不変よ！』",
    "exampleJa": "季節の移り変わりとともに、山の木々の色が変化します。",
    "exampleEn": "With the transition of seasons, the colors of mountain trees change.",
    "demoQuestions": [
      {
        "question": "気温の急激な_______についていけず、風邪を引いてしまいました。",
        "choices": ["変化", "予定", "結果", "原因"],
        "answers": ["変化"],
        "explanation": {
          "ja": "状態や数値の揺れ動きを示すため「（気温の）変化」が正解です。ハルカ部長：『気温の変化で風邪？！もー！私の体温で温めてあげるから近くに来なさい…あ、おしくらまんじゅうよ！』",
          "en": "Since it indicates fluctuations of a state or numerical value, '(temperature) change' (henka) is correct. Haruka: 'Caught a cold from temp changes?! Geez! I'll warm you up with my body heat, so come close... Ah, just a squish game!'"
        }
      },
      {
        "question": "時代の流れに合わせて、私たちの生活様式も_______してきました。",
        "choices": ["変化", "計画", "準備", "説明"],
        "answers": ["変化"],
        "explanation": {
          "ja": "移り変わって異なる状態になる「変化（する）」が最適です。ハルカ部長：『生活様式の変化ね！でも、私があんたを指導するこのスタイルだけは、一生変化しないからね！』",
          "en": "'Change' (henka suru), which means transitioning into a different state, is best. Haruka: 'Changes in lifestyle! But the style of me coaching you is the only thing that will never change for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "発達": {
    "word": "発達",
    "reading": "はったつ (hattatsu)",
    "meaning": "development; growth",
    "level": "N3",
    "nuance": "Refers to the development or growth of technology, brain, body, or industry. Can be used with する as a verb (発達する). ⚠️ Haruka's Voice Column: 'The development of IT technology? Pfft! More importantly, the development of your affection toward me is way more remarkable! ...W-What?! Don't look at me like that! Just accept it!' / 【ハルカ部長のワンポイント指導】『IT技術の発達？ふん！それより、あんたの私に対する愛情の発達（成長）の方が、よっぽど著しいわよ！...な、何赤くなってんのよ！早く認めて私を抱き…あ、何でもない！』",
    "exampleJa": "交通網の発達により、旅行が非常に便利になりました。",
    "exampleEn": "Due to the development of the transportation network, traveling has become very convenient.",
    "demoQuestions": [
      {
        "question": "台風は_______しながら、日本列島に接近しています。",
        "choices": ["発達", "予定", "結果", "原因"],
        "answers": ["発達"],
        "explanation": {
          "ja": "気象（台風）が勢力を拡大して成長する「発達（しながら）」が正解です。ハルカ部長：『台風が発達して近づいてるわ！危ないから、今日は私の部屋から一歩も出ちゃダメよ！』",
          "en": "Since it represents the weather (typhoon) expanding its power and growing, 'developing' (hattatsu) is correct. Haruka: 'The typhoon is developing and approaching! It's dangerous, so don't take a single step out of my room today!'"
        }
      },
      {
        "question": "文明の_______は、私たちの暮らしを豊かにしました。",
        "choices": ["発達", "計画", "準備", "説明"],
        "answers": ["発達"],
        "explanation": {
          "ja": "社会や知的な体系が高度に成長する「（文明の）発達」が入ります。ハルカ部長：『文明の発達！でも、あんたの私への気配りの発達も、もっと高度にアップデートしなさいよね！』",
          "en": "'Development' (hattatsu) is used to indicate the advanced growth of society or intellectual systems. Haruka: 'Development of civilization! But you must also update the development of your consideration for me much more highly!'"
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 8 (12 WORDS - SESSION 4 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P8)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 4 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
