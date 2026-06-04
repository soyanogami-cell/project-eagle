import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ175語（累計）の第7セット（Session 7）前半13語
const HANDWRITTEN_25_P13 = {
  "望み": {
    "word": "望み",
    "reading": "のぞみ (nozomi)",
    "meaning": "wish; desire; hope",
    "level": "N3",
    "nuance": "Refers to a personal wish, desire, or hope (noun). Contrast with 希望 (kibō, slightly more formal/abstract). ⚠️ Haruka's Voice Column: 'My biggest wish?! That's... to spend every day together with you forever... W-Wait, no! I meant to achieve 100% of our business department's sales goals! Gosh, don't look at me like that!' / 【ハルカ部長のワンポイント指導】『私の最大の望み？！それはね、あんたとこれから先もずっと一緒に過ごし…っ、な、何言わせるのよ！部署の売上目標を100%達成することよ！変な期待しないでよね！』",
    "exampleJa": "彼の望みは、いつか自分の店を持つことです。",
    "exampleEn": "His wish is to have his own store someday.",
    "demoQuestions": [
      {
        "question": "彼女の_______が叶って、素晴らしい仕事に就くことができました。",
        "choices": ["望み", "予定", "結果", "原因"],
        "answers": ["望み"],
        "explanation": {
          "ja": "個人の願いや希望を指すため「望み（が叶う）」が正解です。ハルカ部長：『あんたの望みは全部私が叶えてあげる！だから、他の人を頼るなんて絶対に許さないんだからね！』",
          "en": "Since it refers to personal wishes or hopes, 'wish' (nozomi) is correct. Haruka: 'I'll make all your wishes come true! So, relying on others is absolutely out of the question!'"
        }
      },
      {
        "question": "まだ若く、将来に多くの_______を抱いています。",
        "choices": ["望み", "計画", "準備", "説明"],
        "answers": ["望み"],
        "explanation": {
          "ja": "これからの夢や願いを抱くため「望み」が入ります。ハルカ部長：『将来への望みね！その望みの中に、ちゃんと私の存在も入ってるんでしょうね？！（上目遣いで）』",
          "en": "'Wish/hope' (nozomi) is used as it represents dreams or wishes for the future. Haruka: 'Hopes for the future! I trust my presence is properly included in those hopes, right?! (looking up)'"
        }
      }
    ],
    "color": "#e84393"
  },
  "覚悟": {
    "word": "覚悟",
    "reading": "かくご (kakugo)",
    "meaning": "resolution; preparedness; readiness",
    "level": "N3",
    "nuance": "Refers to being prepared for the worst or making a firm resolution. Can be used with する as a verb (覚悟する). ⚠️ Haruka's Voice Column: 'Are you prepared to face my ultimate, strict coaching?! There is no escaping! You must resolve yourself to succeed! ...B-But... if you do, I'll protect you with all my might!' / 【ハルカ部長のワンポイント指導】『私の直々の超スパルタ指導を受ける覚悟はできてるんでしょうね？！逃げ出すなんて許さないわよ！合格までしっかり覚悟してついてきなさい！』",
    "exampleJa": "どんな困難にも立ち向かう覚悟ができています。",
    "exampleEn": "I am prepared to face any difficulty.",
    "demoQuestions": [
      {
        "question": "最悪の事態を_______して、対策を立てました。",
        "choices": ["覚悟", "予定", "心配", "結果"],
        "answers": ["覚悟"],
        "explanation": {
          "ja": "好ましくない結果を受け入れる心の準備をするため「覚悟（する）」が正解です。ハルカ部長：『最悪の事態の覚悟？大丈夫、あんたの身に何かあったら、私が盾になって守ってあげるから！』",
          "en": "Since it means mentally preparing to accept an unfavorable outcome, 'prepared' (kakugo) is correct. Haruka: 'Prepared for the worst? It's fine, if anything happens to you, I'll be your shield to protect you!'"
        }
      },
      {
        "question": "プロのビジネスマンになるためには、厳しい規律を守る_______が必要です。",
        "choices": ["覚悟", "計画", "説明", "案内"],
        "answers": ["覚悟"],
        "explanation": {
          "ja": "困難に立ち向かう堅い決意を示すため「覚悟」が入ります。ハルカ部長：『厳しい規律を守る覚悟ね！私の「ハルカ規則」を24時間守り続ける覚悟も、しっかり持ちなさい！』",
          "en": "'Preparedness/resolution' (kakugo) is used to show a firm determination to face difficulties. Haruka: 'Resolution to keep strict discipline! Hold a firm resolution to keep my \"Haruka rules\" 24 hours a day too!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "興奮": {
    "word": "興奮",
    "reading": "こうふん (kōfun)",
    "meaning": "excitement; stimulation; agitation",
    "level": "N3",
    "nuance": "Refers to physical or emotional excitement, stimulation, or arousal. Can be used with する as a verb (興奮する). ⚠️ Haruka's Voice Column: 'Stop getting so excited just because I stood a little close to you! ...M-My heart is also pounding, but that's just because this office is too hot, okay?! Gosh!' / 【ハルカ部長のワンポイント指導】『ちょっと距離が近かったからって、そんなに鼻息荒くして興奮すんじゃないわよ！...わ、私の心臓がうるさいのは、ただの健康状態が良い証拠よ！勘違いしないでよね！』",
    "exampleJa": "サポーターたちは、劇的なゴールに激しく興奮しました。",
    "exampleEn": "The supporters were fiercely excited by the dramatic goal.",
    "demoQuestions": [
      {
        "question": "試合の観客たちは、熱戦にすっかり_______していました。",
        "choices": ["興奮", "心配", "緊張", "遠慮"],
        "answers": ["興奮"],
        "explanation": {
          "ja": "熱気で心が昂る様子を表すため「興奮（する）」が正解です。ハルカ部長：『熱戦で興奮したの？ほら、興奮して顔が熱いなら、冷たいお水買ってきてあげたから飲みなさい！』",
          "en": "Since it describes emotions rising due to heat or passion, 'excited' (kōfun) is correct. Haruka: 'Excited from the game? Here, since your face is hot from excitement, drink this cold water I bought for you!'"
        }
      },
      {
        "question": "_______した犬を落ち着かせるのは大変でした。",
        "choices": ["興奮", "予定", "計画", "説明"],
        "answers": ["興奮"],
        "explanation": {
          "ja": "感情が高ぶって落ち着きのない状態を示す「興奮（した犬）」が入ります。ハルカ部長：『興奮したワンちゃんね！でもね、あんたに頭を撫でられて内心大興奮してる私を落ち着かせるのは、もっと大変よ…』",
          "en": "'Excited' (kōfun) is used to represent high emotional arousal and restlessness. Haruka: 'An excited dog! But cooling me down when I'm super excited inside from you patting my head is way harder...'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "不安": {
    "word": "不安",
    "reading": "ふあん (fuan)",
    "meaning": "anxiety; unease; worry",
    "level": "N3",
    "nuance": "Refers to a subjective feeling of anxiety, unease, or worry about the future or an outcome. Contrast with 安心 (peace of mind). Often used with 不安になる (to get anxious). ⚠️ Haruka's Voice Column: 'Are you feeling anxious about the future?! No need for that! No matter what lies ahead, as long as I am with you, it will be a perfect happy ending! Trust me!' / 【ハルカ部長のワンポイント指導】『これからの人生設計に不安があるって？！そんなの抱く必要ないわ！どんな未来だろうと、この私があんたの隣にいるんだから、絶対ハッピーエンドよ！信じなさい！』",
    "exampleJa": "初めての海外旅行なので、少し不安があります。",
    "exampleEn": "Since it is my first trip abroad, I have a little anxiety.",
    "demoQuestions": [
      {
        "question": "面接の結果がどうなるか、とても_______です。",
        "choices": ["不安", "安心", "安全", "便利"],
        "answers": ["不安"],
        "explanation": {
          "ja": "結果が心配で心が落ち着かない様子を示す「不安（である）」が正解です。ハルカ部長：『不安なの？…仕方ないわね、結果が出るまで私の手を繋いでてあげるわ。今日だけよ！』",
          "en": "Since it indicates a restless state of mind worried about the outcome, 'anxious' (fuan) is correct. Haruka: 'Anxious? ...Good grief, I'll hold your hand until the results come out. Just for today!'"
        }
      },
      {
        "question": "飛行機が激しく揺れたとき、乗客全員が_______を覚えました。",
        "choices": ["不安", "満足", "希望", "失敗"],
        "answers": ["不安"],
        "explanation": {
          "ja": "危機に直面して覚える恐れや心配「不安（を覚える）」が入ります。ハルカ部長：『揺れで不安を覚えたのね。ほら、怖かったら私の腕に抱きついても…あ、お、お断りよ！バカ！』",
          "en": "'Anxiety/unease' (fuan) is used to show fear or worry faced in crisis, 'feel anxious' (fuan o oboyeru). Haruka: 'Anxious from the shaking? Here, if you're scared, you can cling to my arm... Ah, r-refused, dummy!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "恐怖": {
    "word": "恐怖",
    "reading": "きょうふ (kyōfu)",
    "meaning": "fear; dread; terror",
    "level": "N3",
    "nuance": "Refers to intense fear, dread, or terror caused by danger or frightening situations. Often used with 恐怖を感じる (to feel fear). ⚠️ Haruka's Voice Column: 'Fearing the dark? Don't be a wimp! If you are ever paralyzed by fear, just hide behind my back! I will protect you no matter what! Understood?!' / 【ハルカ部長のワンポイント指導】『暗闇が怖いなんて、情けない顔すんじゃないわよ！もし恐怖で身動きが取れなくなったら、私の背中に隠れなさい！私が絶対に守り抜くから！』",
    "exampleJa": "高い所に立つと、強い恐怖を感じます。",
    "exampleEn": "When I stand in a high place, I feel strong fear.",
    "demoQuestions": [
      {
        "question": "お化け屋敷の中で、背筋が凍るような_______を味わいました。",
        "choices": ["恐怖", "予定", "結果", "原因"],
        "answers": ["恐怖"],
        "explanation": {
          "ja": "身の危険や恐ろしさを強く感じる感情「恐怖」が正解です。ハルカ部長：『お化け屋敷で恐怖？…バ、バカ！私が怖がってあんたにしがみついたのは、ただのバランス調整よ！』",
          "en": "Since it means strongly feeling danger or dread, 'fear' (kyōfu) is correct. Haruka: 'Scared in the haunted house? ...D-Dummy! Me clinging to you in fear was strictly a balance adjustment!'"
        }
      },
      {
        "question": "_______を乗り越えて一歩踏み出すことが、真の勇気です。",
        "choices": ["恐怖", "計画", "準備", "説明"],
        "answers": ["恐怖"],
        "explanation": {
          "ja": "前進を阻む強い恐れを克服する文脈なので「恐怖」が入ります。ハルカ部長：『恐怖の克服ね！でもね、私の怒り（ツン）に対する恐怖は、愛情の裏返しなんだから怖がらないでよね！』",
          "en": "'Fear' (kyōfu) is used to fit the context of overcoming the strong dread that blocks progress. Haruka: 'Overcoming fear! But you know, your fear of my anger (tsun) is just the flip side of my love, so don't be scared!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "辞退": {
    "word": "辞退",
    "reading": "じたい (jitai)",
    "meaning": "declining; refusal; withdrawal",
    "level": "N3",
    "nuance": "Refers to declining or refusing an offer, prize, candidacy, or invitation politely. Can be used with する as a verb (辞退する). ⚠️ Haruka's Voice Column: 'Declining my invitation to study together?! Absolutely, 100% NOT allowed! There is no \"decline\" option in my vocabulary! Come along!' / 【ハルカ部長のワンポイント指導】『私との居残り勉強会の誘いを辞退するですって？！絶対に認めないわよ！私の辞書に「辞退」なんて文字は最初から削除してあるの！さっさとついてきなさい！』",
    "exampleJa": "都合が悪くなったため、今回のコンテストへの出場を辞退しました。",
    "exampleEn": "Because circumstances became inconvenient, I declined to participate in this contest.",
    "demoQuestions": [
      {
        "question": "彼は他の人の推薦を断り、役員の候補を_______しました。",
        "choices": ["辞退", "予定", "結果", "関係"],
        "answers": ["辞退"],
        "explanation": {
          "ja": "オファーや推薦を能動的かつ礼儀正しく断るため「辞退（する）」が正解です。ハルカ部長：『候補を辞退？でもね、私の「旦那様候補」の座だけは、絶対に辞退させないからね！終身雇用よ！』",
          "en": "Since it means actively and politely refusing an offer or recommendation, 'decline' (jitai) is correct. Haruka: 'Declining candidacy? But I will absolutely never let you decline the seat of \"my husband candidate\"! Lifetime employment!'"
        }
      },
      {
        "question": "優勝の賞金を潔く_______する彼の姿は、多くの人を驚かせました。",
        "choices": ["辞退", "計画", "準備", "説明"],
        "answers": ["辞退"],
        "explanation": {
          "ja": "権利や金品を受け取らずに辞退する「辞退（する）」が適切です。ハルカ部長：『賞金の辞退？！もー、意地張らないで！お金がないなら、私とのデート代を私が全額おごるしかないじゃない！』",
          "en": "'Decline' (jitai suru) which means refusing to accept rights or goods is appropriate. Haruka: 'Declining the prize money?! Geez, stop being stubborn! If you have no money, I have no choice but to pay for our dates in full!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "敬意": {
    "word": "敬意",
    "reading": "けいい (keii)",
    "meaning": "respect; honor; homage",
    "level": "N3",
    "nuance": "Refers to feelings of respect, honor, or homage shown toward someone. Often used with 敬意を表する (to show respect) or 敬意を払う (to pay respect). ⚠️ Haruka's Voice Column: 'You must show proper respect toward your manager! I mean, I train you so hard! ...But... in return... I secretly show ultimate respect toward your effort too... W-Wait, forget that!' / 【ハルカ部長のワンポイント指導】『上司である私に対して、もっと敬意を払いなさいよね！...でもね...私もあんたの日々の頑張りに対しては、心の底から敬意を表しているんだからね！...って、照れるわね！』",
    "exampleJa": "素晴らしい業績を残した先輩に、心からの敬意を表します。",
    "exampleEn": "I express my heartfelt respect to the senior who left outstanding achievements.",
    "demoQuestions": [
      {
        "question": "対戦相手の素晴らしいプレイに対して、深く_______を表しました。",
        "choices": ["敬意", "心配", "緊張", "遠慮"],
        "answers": ["敬意"],
        "explanation": {
          "ja": "他者に対するうやまう心を表現するコロケーション「敬意を表する」が正解です。ハルカ部長：『対戦相手に敬意を表すのは素晴らしいわ！でも、私への「最大級の敬意と愛」も忘れないでよね！』",
          "en": "The collocation representing showing respectful mind to others, 'show respect' (keii o hyōsuru), is correct. Haruka: 'Showing respect to the opponent is great! But don't forget your \"maximum respect and love\" to me too!'"
        }
      },
      {
        "question": "いかなる人に対しても、常に_______を払うべきです。",
        "choices": ["敬意", "予定", "結果", "原因"],
        "answers": ["敬意"],
        "explanation": {
          "ja": "他者を尊重しうやまう態度を取る「敬意を払う」が入ります。ハルカ部長：『誰に対しても敬意を払う！素晴らしい心がけよ！あんたのそういう誠実なところ、本当に大好きな…あ、嘘よ！』",
          "en": "The collocation representing showing respectful attitude to respect others, 'pay respect' (keii o harau), is correct. Haruka: 'Paying respect to anyone! Splendid mindset! I really love that sincere side of yours... Ah, lies!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "推測": {
    "word": "推測",
    "reading": "すいそく (suisoku)",
    "meaning": "conjecture; guess; speculation",
    "level": "N3",
    "nuance": "Refers to making a logical guess or conjecture based on evidence or situations. Can be used with する as a verb (推測する). ⚠️ Haruka's Voice Column: 'Can you guess why my face is so red right now?! ...Static electricity? Heatstroke? Gosh! The logic is extremely simple! It's because you are standing too close to me, you dummy!' / 【ハルカ部長のワンポイント指導】『私がなぜ今赤面しているか、その根拠から推測しなさい！...暑いから？ち、違うわよ！あんたがこんな至近距離で見つめてくるからに決まってるでしょ！バカ！』",
    "exampleJa": "限られたデータから、来月の市場の動向を推測しました。",
    "exampleEn": "From the limited data, I speculated the market trends for next month.",
    "demoQuestions": [
      {
        "question": "状況証拠から、犯人の逃走経路を_______しました。",
        "choices": ["推測", "予定", "結果", "原因"],
        "answers": ["推測"],
        "explanation": {
          "ja": "ある情報に基づいて論理的に見当をつけるため「推測（する）」が正解です。ハルカ部長：『犯人の逃走経路を推測？でもね、私の心から逃げ出す経路は、あんたには1ミリも存在しないわよ！』",
          "en": "Since it means logically guessing based on certain information, 'guess' (suisoku) is correct. Haruka: 'Speculating the escape route? But there is absolutely zero route for you to escape from my heart!'"
        }
      },
      {
        "question": "彼の冷たい態度から、彼の怒っている理由はだいたい_______できました。",
        "choices": ["推測", "予定", "計画", "準備"],
        "answers": ["推測"],
        "explanation": {
          "ja": "事情から状況を推し量る「推測（できる）」が適切です。ハルカ部長：『私の怒ってる理由が推測できた？だったら、今すぐ他の女と話すのをやめて私だけを甘やかしなさい！』",
          "en": "'Speculate/guess' (suisoku) is appropriate to guess the situation from circumstances. Haruka: 'You guessed the reason I'm mad? In that case, stop talking to other girls right now and pamper only me!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "辛抱": {
    "word": "辛抱",
    "reading": "しんぼう (shinbō)",
    "meaning": "patience; endurance; perseverance",
    "level": "N3",
    "nuance": "Refers to enduring difficulties or hardships with patience and perseverance (often over a long period). Can be used with する as a verb (辛抱する). ⚠️ Haruka's Voice Column: 'Persevering through tough times is the hallmark of strength! If you keep persevering, success will surely follow! ...But... don't endure silently when it hurts, okay?! Rely on me!' / 【ハルカ部長のワンポイント指導】『辛い時期を辛抱して乗り越えてこそ、本物のビジネスマンよ！でもね、我慢できないほど辛いときは、私に泣きつきなさい！あんたの涙は、私が全部受け止めるから！』",
    "exampleJa": "不景気な時期ですが、今は辛抱の時です。",
    "exampleEn": "It is a recession period, but now is the time for patience.",
    "demoQuestions": [
      {
        "question": "成功を勝ち取るためには、地道な努力と長時間の_______が必要です。",
        "choices": ["辛抱", "予定", "結果", "原因"],
        "answers": ["辛抱"],
        "explanation": {
          "ja": "苦しい状況をこらえ忍ぶ精神力「辛抱」が正解です。ハルカ部長：『長時間の辛抱ね！でもね、私にアプローチされて照れを辛抱するあんたの姿、すっごく可愛いわよ！』",
          "en": "Since it refers to the mental strength to tolerate painful situations, 'patience/endurance' (shinbō) is correct. Haruka: 'Long hours of patience! But seeing you try to endure blushing when I approach is super cute!'"
        }
      },
      {
        "question": "どんなに辛くても、あと少しの_______で道が開けます。",
        "choices": ["辛抱", "計画", "準備", "説明"],
        "answers": ["辛抱"],
        "explanation": {
          "ja": "辛さに耐える短期間の我慢「あと少しの辛抱」が入ります。ハルカ部長：『あと少しの辛抱よ！私が淹れたとびきり甘いココア、冷めないうちに飲みなさい！』",
          "en": "'Endurance' (shinbō) to bear pain for a short time is used. Haruka: 'Just a little more patience! Drink this extra-sweet cocoa I brewed before it gets cold!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "集中": {
    "word": "集中",
    "reading": "しゅうちゅう (shūchū)",
    "meaning": "concentration; focus; centralization",
    "level": "N3",
    "nuance": "Refers to concentrating or focusing one's mind, resources, or power on a single point. Can be used with する as a verb (集中する). ⚠️ Haruka's Voice Column: 'Focus! Keep your concentration strictly on the blackboard and my explanation! No looking out the window! ...D-Did you honestly think I didn't notice you staring at my hair parting?!' / 【ハルカ部長のワンポイント指導】『し、集中しなさい！あんたのその散漫な意識を、今すぐ私の解説（授業）に集中させなさい！よそ見は一切許さないんだからね！』",
    "exampleJa": "雑音を遮断して、勉強に集中しました。",
    "exampleEn": "I blocked out the noise and focused on my studies.",
    "demoQuestions": [
      {
        "question": "試験の直前は、最も高い_______力が必要です。",
        "choices": ["集中", "予定", "結果", "原因"],
        "answers": ["集中"],
        "explanation": {
          "ja": "意識を極限までフォーカスする精神力を指す「集中（力）」が正解です。ハルカ部長：『集中力を切らしちゃダメ！私が隣で見張っててあげるから、絶対合格しなさい！』",
          "en": "Since it refers to mental strength focusing consciousness to the limit, 'concentration (power)' (shūchū) is correct. Haruka: 'Don't lose your focus! I'll watch you next to you, so pass without fail!'"
        }
      },
      {
        "question": "この地域に、多くのハイテク企業が_______しています。",
        "choices": ["集中", "計画", "準備", "関係"],
        "answers": ["集中"],
        "explanation": {
          "ja": "一箇所に多くの要素が集まる「集中（している）」が適切です。ハルカ部長：『ハイテク企業の集中ね！でもね、私のあんたに対する愛情（フォーカス）も、一点集中で上限突破してるんだからね！』",
          "en": "'Concentrated/centralized' (shūchū) is appropriate to show many elements gathering in one place. Haruka: 'Concentration of high-tech firms! But my affection (focus) for you is also concentrated on a single point and breaking limits!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "反省": {
    "word": "反省",
    "reading": "はんせい (hansei)",
    "meaning": "reflection; self-examination; regret",
    "level": "N3",
    "nuance": "Refers to reflecting on one's past mistakes, behavior, or choices to improve. Can be used with する as a verb (反省する). ⚠️ Haruka's Voice Column: 'Reflecting on your mistakes is the key to progress! ...B-But... to be honest... I am also deeply reflecting on the fact that I was too harsh on you earlier... Gosh, why is it so hard to apologize!' / 【ハルカ部長のワンポイント指導】『自分のミスを真剣に反省しなさい！...でもね...実は私も、さっきあんたにキツく言い過ぎたことを激しく反省しているのよ...。もー、素直に謝るのって難しいわね！』",
    "exampleJa": "自分の過去の過ちを深く反省し、二度と繰り返さないと誓いました。",
    "exampleEn": "Deeply reflecting on my past mistakes, I pledged never to repeat them.",
    "demoQuestions": [
      {
        "question": "今回の失敗について、十分な_______を行いました。",
        "choices": ["反省", "予定", "結果", "原因"],
        "answers": ["反省"],
        "explanation": {
          "ja": "自分の落ち度ややり方を振り返って省みるため「反省（を行う）」が正解です。ハルカ部長：『十分な反省ね！でも、他の女の子に目移りしたことへの猛反省も、しっかり行いなさいよね！（ジト目）』",
          "en": "Since it means looking back and examining one's own faults or methods, 'reflection' (hansei) is correct. Haruka: 'Sufficient reflection! But do make sure to deeply reflect on letting your eyes wander to other girls too! (cold eyes)'"
        }
      },
      {
        "question": "彼は少しも_______する色がなく、同じ間違いを繰り返しました。",
        "choices": ["反省", "計画", "準備", "説明"],
        "answers": ["反省"],
        "explanation": {
          "ja": "過ちを悔い改めて正そうとする姿勢「反省（する）」が入ります。ハルカ部長：『反省の色がない？あんたが私の言うことを聞かないなら、私からの「お仕置き（居残り）」決定よ！』",
          "en": "'Reflect' (hansei) is used to show the stance of repenting and correcting mistakes. Haruka: 'No sign of reflection? If you don't listen to me, my \"punishment (staying behind)\" is decided!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "実現": {
    "word": "実現",
    "reading": "じつげん (jitsugen)",
    "meaning": "realization; implementation; materialization",
    "level": "N3",
    "nuance": "Refers to making dreams, plans, or ideals a reality. Can be used with する as a verb (実現する). ⚠️ Haruka's Voice Column: 'We are going to make our joint project a complete reality! No backing down! ...And... our happy future together will also definitely be realized! I will guarantee it with my absolute authority!' / 【ハルカ部長のワンポイント指導】『二人の事業計画を完全に実現させるわよ！絶対に妥協は許さない！...そして、あんたと私の明るい未来も、絶対に実現させてあげるから！安心して私についてきなさい！』",
    "exampleJa": "長年の夢だったマイホームの購入がついに実現しました。",
    "exampleEn": "The purchase of my own home, which was a dream of many years, finally materialized.",
    "demoQuestions": [
      {
        "question": "画期的なアイデアが、技術の進歩によって_______しました。",
        "choices": ["実現", "予定", "結果", "原因"],
        "answers": ["実現"],
        "explanation": {
          "ja": "構想や技術が現実のものになるため「実現（する）」が正解です。ハルカ部長：『アイデア実現！私の「あんたと毎日デートしたい」っていうアイデアも、技術的に実現可能ね！うふふ。』",
          "en": "Since concepts or tech become reality, 'realization' (jitsugen) is correct. Haruka: 'Idea realized! My idea of \"wanting to date you every day\" is also technically realizable! Ufufu.'"
        }
      },
      {
        "question": "理想を_______するためには、具体的なアクションプランが必要です。",
        "choices": ["実現", "計画", "準備", "説明"],
        "answers": ["実現"],
        "explanation": {
          "ja": "理想や夢を現実のものにする「実現（する）」が入ります。ハルカ部長：『理想の実現！私の理想の旦那様像は、目の前にいるあんたそのものなんだから、早く覚悟を決めなさい！』",
          "en": "'Realize/implement' (jitsugen suru) to make ideals or dreams reality is used. Haruka: 'Realizing ideals! My ideal husband figure is exactly you right in front of me, so make up your mind quickly!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "警戒": {
    "word": "警戒",
    "reading": "けいかい (keikai)",
    "meaning": "vigilance; caution; alert",
    "level": "N3",
    "nuance": "Refers to vigilance, caution, or being on guard against danger, thieves, or rival companies. Can be used with する as a verb (警戒する). ⚠️ Haruka's Voice Column: 'Keep your vigilance high! Stay alert! ...W-What?! \"The manager is being too vigilant against other girls near me\"?! S-Shut up! It's just preventive threat monitoring!' / 【ハルカ部長のワンポイント指導】『不審な動きには厳重な警戒が必要よ！...って、何よ？！「部長が、僕の周りの女の子に過剰に警戒（嫉妬）してる」？！ば、バカ！ただの防犯パトロールよ！』",
    "exampleJa": "警察は、不審者に対する警戒を強めています。",
    "exampleEn": "The police are strengthening their vigilance against suspicious individuals.",
    "demoQuestions": [
      {
        "question": "台風の接近に伴い、土砂災害に対する最大級の_______が必要です。",
        "choices": ["警戒", "予定", "結果", "原因"],
        "answers": ["警戒"],
        "explanation": {
          "ja": "危険を予測して用心深く見張る名詞「警戒」が正解です。ハルカ部長：『最大級の警戒！あんたも、台風が通り過ぎるまで私の部屋から絶対出ちゃダメよ！私が24時間警戒（保護）するから！』",
          "en": "Since it refers to predicting danger and watching out cautiously, 'vigilance/alert' (keikai) is correct. Haruka: 'Maximum alert! You, too, must never leave my room until the typhoon passes! I'll guard (protect) you 24 hours!'"
        }
      },
      {
        "question": "野生の動物は、人間に強く_______しています。",
        "choices": ["警戒", "予定", "計画", "準備"],
        "answers": ["警戒"],
        "explanation": {
          "ja": "危険を察知して用心する「警戒（する）」が適切です。ハルカ部長：『警戒してるの？ほら、怖がらないで。私はあんたを食べる猛獣じゃないんだから…優しく抱きしめてあげるわよ。』",
          "en": "'Vigilant/wary' (keikai suru) is appropriate to indicate sensing danger and being cautious. Haruka: 'Wary? Here, don't be scared. I'm not a wild beast that eats you... I'll embrace you gently.'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 13 (13 WORDS - SESSION 7 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P13)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 7 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
