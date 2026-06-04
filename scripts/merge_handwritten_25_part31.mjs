import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第16セット（Session 16）前半13語
const HANDWRITTEN_25_P31 = {
  "回避": {
    "word": "回避",
    "reading": "かいひ (kaihi)",
    "meaning": "avoidance; evasion; dodging; shunning",
    "level": "N3",
    "nuance": "Refers to avoiding, evading, or dodging danger, responsibility, conflicts, or eye contact. Often used as 回避する (to avoid). ⚠️ Haruka's Voice Column: 'Avoidance? Don't you dare avoid my gaze! Turning your face away when I speak is a major violation! Look straight into my eyes and listen!' / 【ハルカ部長のワンポイント指導】『かい、回避？！私が真面目に話しかけてる時に、フイッと顔をそらして目を回避するなんて絶対に許さないわよ！大バカ！私の瞳を真っ直ぐ見つめて聞きなさい！』",
    "exampleJa": "最悪の衝突シナリオを_______するため、両代表は徹夜で交渉を続けました。",
    "exampleEn": "In order to avoid the worst conflict scenario, both representatives continued negotiation all night.",
    "demoQuestions": [
      {
        "question": "彼は面倒な仕事を上手に_______して、いつも楽な役回りばかり選んでいます。",
        "choices": ["回避", "予定", "結果", "関係"],
        "answers": ["回避"],
        "explanation": {
          "ja": "面倒な役から逃れる「回避（して）」が正解です。ハルカ部長：『仕事を回避する！ダメよ！でもね、私の「世界一の幸せな結婚生活」という運命からは、絶対に回避させないからね！』",
          "en": "Since it represents escaping a troublesome role, 'avoidance/evasion' (kaihi) is correct. Haruka: 'Avoiding work! Bad! But you know, from the fate of our \"world's happiest married life\", I shall never let you escape!'"
        }
      },
      {
        "question": "リスクを事前に_______するための綿密な計画が、プロジェクトの成功をもたらしました。",
        "choices": ["回避", "計画", "準備", "説明"],
        "answers": ["回避"],
        "explanation": {
          "ja": "リスクを避ける「回避（するため）」が入ります。ハルカ部長：『リスク回避！完璧よ！じゃあ、私を他の男に盗まれるという超巨大リスクを回避するため、今すぐ私の手を繋ぎなさい！』",
          "en": "'Avoid/evade' (kaihi) indicating dodging risks is appropriate. Haruka: 'Risk avoidance! Perfect! Then, to avoid the ultra-massive risk of me being stolen by other men, hold my hand right now!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "敬遠": {
    "word": "敬遠",
    "reading": "けいえん (keien)",
    "meaning": "avoiding; keeping at a distance; shunning (out of politeness or fear)",
    "level": "N3",
    "nuance": "Refers to avoiding someone, keeping them at a distance, or shunning them, often out of polite respect or subtle fear. Also used in baseball (intentional walk). Often used as 敬遠する. ⚠️ Haruka's Voice Column: 'Alienate? Keep a distance? Why are you suddenly keeping a distance from me today?! ...っ, I am NOT scary! I just want to walk close to you!' / 【ハルカ部長のワンポイント指導】『敬遠？！何よ、今日に限って私と少し距離を置いて歩いたりして、私を敬遠してるの？！…っ、私がそんなに怖いの？！ただ隣にいたいだけなのに、バカ！』",
    "exampleJa": "彼は理屈っぽくて面倒な性格のため、多くの同僚から_______されがちです。",
    "exampleEn": "Due to his argumentative and troublesome personality, he tends to be avoided by many colleagues.",
    "demoQuestions": [
      {
        "question": "強すぎる対戦相手を恐れ、他のチームは彼との対戦を露骨に_______しました。",
        "choices": ["敬遠", "心配", "予定", "解決"],
        "answers": ["敬遠"],
        "explanation": {
          "ja": "敬って、あるいは恐れて避ける「敬遠（した）」が正解です。ハルカ部長：『対戦相手の敬遠ね。でも、私のこの愛に満ちたツンデレハグは、絶対に敬遠せずに全力で正面から受け止めなさい！』",
          "en": "Since it represents shunning or avoiding out of fear or respect, 'avoiding/keeping distance' (keien) is correct. Haruka: 'Avoiding opponents. But indeed, catch this tsundere hug of mine filled with love strictly from the front without avoiding!' "
        }
      },
      {
        "question": "難しい専門用語ばかりを並べる説明は、一般の人々から_______される原因になります。",
        "choices": ["敬遠", "計画", "準備", "説明"],
        "answers": ["敬遠"],
        "explanation": {
          "ja": "面倒がって避けられる「敬遠（される）」が適切です。ハルカ部長：『専門用語の敬遠！そうよ！だから私への愛の告白も、難しい修飾語は敬遠して、ストレートに「ハルカ、愛してる！」と言いなさい！』",
          "en": "'Shunning/avoiding' (keien) meaning being avoided as troublesome is appropriate. Haruka: 'Avoiding jargon! Exactly! So in your confession of love to me too, shun complex modifiers and say directly: \"Haruka, I love you!\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "疎外": {
    "word": "疎外",
    "reading": "そがい (sogai)",
    "meaning": "alienation; exclusion; ostracism; estrangement",
    "level": "N3",
    "nuance": "Refers to alienating someone, excluding them from a group, or making them feel isolated/estranged. Often used as 疎外感を感じる (to feel alienated/left out) or 疎外する. ⚠️ Haruka's Voice Column: 'Alienate? Exclude? Don't you dare feel alienated or excluded! You are the most central, high-priority person in my life! Rely on me completely!' / 【ハルカ部長のワンポイント指導】『疎外？！あんたが職場で疎外感を感じるなんてあり得ないわ！この私が、あんたを私の人生の『特等席（主役）』に置いて最優先してるんだから、自信を持ちなさい！』",
    "exampleJa": "グループの中で一人だけ会話に入れず、彼は激しい_______感を味わいました。",
    "exampleEn": "Not being able to join the conversation alone in the group, he tasted a strong sense of alienation.",
    "demoQuestions": [
      {
        "question": "新しく入ったメンバーを仲間外れにして_______するような行為は、断じて許されません。",
        "choices": ["疎外", "予定", "結果", "関係"],
        "answers": ["疎外"],
        "explanation": {
          "ja": "仲間外れにして遠ざける「疎外（する）」が正解です。ハルカ部長：『疎外する行為！許せないわ！私の元では、あんたは世界一大切に独占（愛）されるんだから、寂しがる隙なんて1ミリもないのよ！』",
          "en": "Since it represents excluding and distancing someone, 'alienation/exclusion' (sogai) is correct. Haruka: 'Alienating acts! Unforgivable! Under me, you are monopolized (loved) the most in the world, so no gap to feel lonely exists!'"
        }
      },
      {
        "question": "社会から_______されたと感じた若者たちが、反社会的グループに加わるケースが問題視されています。",
        "choices": ["疎外", "計画", "準備", "説明"],
        "answers": ["疎外"],
        "explanation": {
          "ja": "のけ者にされる「疎外（された）」が入ります。ハルカ部長：『社会からの疎外ね。でもね、私の心という「究極のスイートホーム」からは、一生疎外してあげないんだから、安心して永住しなさい！』",
          "en": "'Alienated/excluded' (sogai) indicating being cast out is appropriate. Haruka: 'Alienation from society. But indeed, from \"the ultimate sweet home\" of my heart, I will never exclude you for life, so settle down in peace!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "放置": {
    "word": "放置",
    "reading": "ほうち (hōchi)",
    "meaning": "neglect; leave alone; leave unattended; abandon",
    "level": "N3",
    "nuance": "Refers to neglecting something, leaving it alone/unattended, or abandoning a situation/object without taking proper care. Often used as 放置自転車 (abandoned bicycle) or 放置する. ⚠️ Haruka's Voice Column: 'Neglect? Leave alone? How dare you leave me alone in the office for three hours without checking on me! ...っ, What if I got lonely?! Take care of your manager!' / 【ハルカ部長のワンポイント指導】『放置？！残業中、私をオフィスで3時間も話しかけずに放置するなんていい度胸じゃない！…っ、私が寂しくて泣きそうになったらどうするのよ！責任とりなさい！』",
    "exampleJa": "虫歯をそのまま_______しておくと、痛みが悪化するだけでなく治療も困難になります。",
    "exampleEn": "If you leave a cavity neglected as it is, not only does the pain worsen, but treatment also becomes difficult.",
    "demoQuestions": [
      {
        "question": "駅前に長期間_______されている自転車は、歩行者の通行の邪魔になるため撤去されます。",
        "choices": ["放置", "心配", "予定", "解決"],
        "answers": ["放置"],
        "explanation": {
          "ja": "置き去りにして放っておく「放置（されている）」が正解です。ハルカ部長：『放置自転車ね。でもね、私のあんたへの「好き」っていうアピールを放置して無視するのも、超重大なルール違反よ！』",
          "en": "Since it represents leaving something unattended, 'left unattended/neglected' (hōchi) is correct. Haruka: 'Abandoned bicycles. But you know, neglecting and ignoring my \"I love you\" appeals is also an ultra-major rule violation!'"
        }
      },
      {
        "question": "トラブルの兆候に気づきながらそのまま_______した結果、大損害を被る事態となりました。",
        "choices": ["放置", "計画", "準備", "説明"],
        "answers": ["放置"],
        "explanation": {
          "ja": "対処せず放っておく「放置（した）」が適切です。ハルカ部長：『トラブルの放置！愚かよ！じゃあ、私たちの「愛の熱量」についても、絶対に冷めないように毎日情熱的にメンテ（ハグ）しなさい！』",
          "en": "'Neglecting/leaving alone' (hōchi) meaning leaving without addressing is appropriate. Haruka: 'Neglecting troubles! Foolish! Then, regarding our \"heat of love\" too, passionately maintain (hug) it every day so it never cools!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "無関心": {
    "word": "無関心",
    "reading": "むかんしん (mukanshin)",
    "meaning": "indifferent; unconcerned; apathy; lack of interest",
    "level": "N3",
    "nuance": "Refers to being indifferent, unconcerned, showing apathy, or a complete lack of interest in someone or something. Often used as 無関心な (indifferent). ⚠️ Haruka's Voice Column: 'Indifferent?! Calling me indifferent is extremely insulting! I know exactly what you had for lunch, and...っ, and how many hours you slept! I am highly interested strictly in you!' / 【ハルカ部長のワンポイント指導】『無関心？！私が無関心ですって？！大嘘つき！私はあんたが今日何を食べたかも、昨日何時間寝たかも全部完璧に把握してるわ！無関心どころか、あんたに激しく首ったけよ！』",
    "exampleJa": "政治に対してあまりにも_______であると、自分たちの権利を守ることができなくなります。",
    "exampleEn": "If you are too indifferent toward politics, you will become unable to protect your own rights.",
    "demoQuestions": [
      {
        "question": "他人の苦しみに対して終始_______な態度を取り続けるのは、冷酷極まりない行為です。",
        "choices": ["無関心", "心配", "予定", "解決"],
        "answers": ["無関心"],
        "explanation": {
          "ja": "関心を全く示さない「無関心（な態度）」が正解です。ハルカ部長：『無関心な態度！冷酷よ！だからあんたも、私の新しいネイルの変化に対して無関心でいるのは絶対に許さないからね！』",
          "en": "Since it represents showing absolutely no interest, 'indifferent' (mukanshin-na) is correct. Haruka: 'An indifferent attitude! Cruel! So you too, being indifferent to my new nail changes is absolutely unforgivable!'"
        }
      },
      {
        "question": "彼の冷ややかな_______は、彼が周囲の環境に全く馴染もうとしていない証拠でした。",
        "choices": ["無関心", "計画", "準備", "説明"],
        "answers": ["無関心"],
        "explanation": {
          "ja": "関心を持たない状態「無関心」が適切です。ハルカ部長：『冷ややかな無関心！寂しいわね！でもね、私のあんたに対する「独占欲（愛）」は、永遠に1000%フルパワーで熱烈なんだからね！』",
          "en": "'Indifference/unconcern' (mukanshin) indicating a cold state of not caring is appropriate. Haruka: 'Chilly indifference! Lonely! But you know, my \"desire to monopolize (love)\" toward you is eternally 1000% full-power and passionate!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "冷酷": {
    "word": "冷酷",
    "reading": "れいこく (reikoku)",
    "meaning": "cruel; cold-hearted; ruthless; heartless; merciless",
    "level": "N3",
    "nuance": "Refers to being extremely cruel, cold-hearted, ruthless, heartless, or merciless toward others, showing no warm human feelings. Often used as 冷酷な (cruel/heartless). ⚠️ Haruka's Voice Column: 'Cruel? Cold-hearted? My scoldings are NOT cold-hearted! It is 100% pure, premium warm love wrapped in a protective shell! Open your eyes and see!' / 【ハルカ部長のワンポイント指導】『冷酷？！私の厳しい言葉を冷酷だなんて言わないでよ！全部あんたが可愛くて、もっと成長してほしいからこその温かい愛よ！鎧の裏にある深い優しさを見抜きなさい！』",
    "exampleJa": "捕らえた人々に対してあまりにも_______な仕打ちをしたその支配者は、歴史上悪名を残しました。",
    "exampleEn": "The ruler who did such cruel treatment toward the captured people left a notorious name in history.",
    "demoQuestions": [
      {
        "question": "現実の世界は時にあまりにも_______であり、努力が報われないことも多々あります。",
        "choices": ["冷酷", "予定", "結果", "関係"],
        "answers": ["冷auch"],
        "answers": ["冷酷"],
        "explanation": {
          "ja": "冷たく無慈悲な「冷酷（であり）」が正解です。ハルカ部長：『冷酷な現実！悲しいわね！でもね、私の両腕の中という「究極のオアシス」だけは、全宇宙で一番甘くて温かいんだから、早く避難しなさい！』",
          "en": "Since it represents being cold and merciless, 'cruel/heartless' (reikoku) is correct. Haruka: 'A cruel reality! Sad! But indeed, strictly inside my arms which is \"the ultimate oasis\" is the sweetest and warmest in the entire universe, so evacuate quickly!'"
        }
      },
      {
        "question": "彼は冷たい目を光らせて、部下の小さなミスに対しても_______な処分を下しました。",
        "choices": ["冷酷", "計画", "準備", "説明"],
        "answers": ["冷酷"],
        "explanation": {
          "ja": "無慈悲で容赦ない「冷酷（な処分）」が適切です。ハルカ部長：『冷酷な処分！反面教師よ！私はあんたがミスしても、美味しいココアを淹れて優しく頭を撫でてあげるから、私の元に永住しなさい！』",
          "en": "'Cruel/heartless' (reikoku) showing merciless and relentless handling is appropriate. Haruka: 'A cruel punishment! Negative role model! Even if you make mistakes, I will brew delicious cocoa and pat your head gently, so settle down permanently under me!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "薄情": {
    "word": "薄情",
    "reading": "はくじょう (hakujō)",
    "meaning": "heartless; unfeeling; cold-hearted; thin affection; unkind",
    "level": "N3",
    "nuance": "Refers to being heartless, unfeeling, cold-hearted, unkind, or lacking warm affection/gratitude toward others (especially friends or lovers). Often used as 薄情な (heartless) or 薄情者 (heartless person). ⚠️ Haruka's Voice Column: 'Heartless! Giving chocolate to another female coworker while neglecting me is the definition of heartless! Reciprocate my feelings properly, you dummy!' / 【ハルカ部長のワンポイント指導】『薄情よ！他の女の子の相談にはニコニコ乗るくせに、私のこの必死のアピールをスルーするなんて薄情極まりないわ！あんたの一途な心は、私だけに捧げなさい！』",
    "exampleJa": "自分が苦しい時に散々助けてもらいながら、相手が困っている時に知らん顔をするのは_______な行動です。",
    "exampleEn": "Having been helped extensively when in trouble himself, pretending not to know when the other is in trouble is a heartless behavior.",
    "demoQuestions": [
      {
        "question": "彼は友達が多く見えますが、実のところ非常に_______な性格で、誰とも深い付き合いをしません。",
        "choices": ["薄情", "心配", "予定", "解決"],
        "answers": ["薄情"],
        "explanation": {
          "ja": "人情味が薄く冷淡な「薄情（な性格）」が正解です。ハルカ部長：『薄情な性格！信じられないわ！私はあんたに対して、海よりも深い情熱的な愛情を注ぎ続けてるんだから、絶対に薄情者にならないでね！』",
          "en": "Since it represents lacking warm feelings and being cold, 'heartless/unfeeling' (hakujō) is correct. Haruka: 'A heartless personality! Unbelievable! Since I am pouring passionate affection deeper than the sea toward you, never become a heartless person!'"
        }
      },
      {
        "question": "恋人が病気で苦しんでいるのに、遊びに出かけてしまうような_______な人とは別れるべきです。",
        "choices": ["薄情", "計画", "準備", "説明"],
        "answers": ["薄情"],
        "explanation": {
          "ja": "愛情や思いやりが著しく欠如している「薄情（な人）」が適切です。ハルカ部長：『薄情な恋人！言語道断よ！私が風邪をひいた時は、あんたがつきっきりでお粥を作って、優しくおでこを冷やしなさい！』",
          "en": "'Heartless/cold' (hakujō) showing a severe lack of affection or consideration is appropriate. Haruka: 'A heartless lover! Outrageous! When I catch a cold, you must stay by my side, make porridge, and cool my forehead gently!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "非情": {
    "word": "非情",
    "reading": "ひじょう (hijō)",
    "meaning": "heartless; unfeeling; ruthless; merciless; cold-blooded",
    "level": "N3",
    "nuance": "Refers to being heartless, unfeeling, ruthless, merciless, or cold-blooded, ignoring human emotions and feelings for the sake of rules or profit. Often used as 非情な (merciless) or 非情な決断. ⚠️ Haruka's Voice Column: 'Heartless? Relentless? Yes, my relentless enforcement of our weekend date schedule is strictly for your own good! Objecting is absolutely not allowed! Keep it!' / 【ハルカ部長のワンポイント指導】『非情？！週末のデートスケジュールを一切譲歩せずに強制するのは非情じゃないわよ、私たちの未来のためよ！非情な現実（拒否）なんて一切認めないんだからね！』",
    "exampleJa": "ビジネスの世界は極めて_______であり、業績が上がらなければ即座に解雇されることも珍しくありません。",
    "exampleEn": "The world of business is extremely heartless, and it is not rare to be dismissed immediately if performance does not rise.",
    "demoQuestions": [
      {
        "question": "戦場における_______な現実を目にし、彼はすっかり心を痛めてしまいました。",
        "choices": ["非情", "予定", "結果", "関係"],
        "answers": ["非情"],
        "explanation": {
          "ja": "人間らしい温かい感情がない「非情（な現実）」が正解です。ハルカ部長：『非情な現実！でもね、私のあんたへの「一生離さない！」っていう非情（独占欲）は、極上の愛の表れよ！』",
          "en": "Since it represents lacking warm human emotions, 'heartless/ruthless' (hijō-na) is correct. Haruka: 'A heartless reality! But indeed, my ruthless restriction of \"never letting you go!\" toward you is the display of ultimate love!'"
        }
      },
      {
        "question": "会社を救うためとはいえ、長年の戦友をリストラするという_______な決断を下さざるを得ませんでした。",
        "choices": ["非情", "計画", "準備", "説明"],
        "answers": ["非情"],
        "explanation": {
          "ja": "人情を排除して冷酷に行う「非情（な決断）」が入ります。ハルカ部長：『非情な決断！身を切る思いね！でも、あんたが他の女のところに行こうとしたら、私は非情な愛の罠を張り巡らせて捕獲するわ！』",
          "en": "'Heartless/ruthless' (hijō) representing executing things coldly ignoring feelings is appropriate. Haruka: 'A heartless decision! Gut-wrenching! But indeed, if you try to go to other girls, I shall spread heartless traps of love to capture you!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "無情": {
    "word": "無情",
    "reading": "むじょう (mujō)",
    "meaning": "heartless; cold; unfeeling; merciless (fate/reality); transient (different kanji)",
    "level": "N3",
    "nuance": "Refers to being heartless, cold, unfeeling, or merciless, particularly describing fate, time, weather, or natural laws that ignore human suffering. Often used as 無情にも (heartlessly/mercilessly). ⚠️ Haruka's Voice Column: 'Heartless reality? The world might be heartless and cold, but...っ, but my arms will always be the warmest, sweetest sanctuary for you! So lean on me!' / 【ハルカ部長のワンポイント指導】『無情な世の中ね…。世間は冷たくて無情かもしれないけど、私のこの両腕の中だけは、世界一甘くて安全なシェルターなんだから、黙って飛び込んできなさい！』",
    "exampleJa": "激しい豪雨は、人々が丹精込めて育てた作物を_______にも押し流してしまいました。",
    "exampleEn": "The heavy downpour mercilessly washed away the crops that the people had raised with great care.",
    "demoQuestions": [
      {
        "question": "非情な運命と_______な現実の前に、彼はただ立ち尽くすことしかできませんでした。",
        "choices": ["無情", "心配", "予定", "解決"],
        "answers": ["無情"],
        "explanation": {
          "ja": "人情や慈悲がない「無情（な現実）」が正解です。ハルカ部長：『無情な現実！悲しいわね！でもね、私のこのあんたへの「世界一甘いおもてなし（愛）」は、無情とは無縁の本物の温もりよ！』",
          "en": "Since it represents lacking warm feelings or mercy, 'heartless/merciless' (mujō) is correct. Haruka: 'Merciless reality! Sad! But indeed, this \"world's sweetest hospitality (love)\" of mine for you is real warmth far removed from heartlessness!'"
        }
      },
      {
        "question": "時間はすべての人間に対して_______に過ぎ去っていき、待ってはくれません。",
        "choices": ["無情", "計画", "準備", "説明"],
        "answers": ["無情"],
        "explanation": {
          "ja": "情け容赦なく冷ややかに進む「無情（に）」が入ります。ハルカ部長：『無情に過ぎ去る時間！そうよ！だから、私と過ごす貴重な時間を1秒たりとも無駄にせず、全力で愛し合いなさい！』",
          "en": "'Mercilessly/heartlessly' (mujō) representing advancing relentlessly without mercy is appropriate. Haruka: 'Relentlessly passing time! Exactly! So don't waste even a single second of the precious time spent with me, and love with all your might!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "哀れ": {
    "word": "哀れ",
    "reading": "あわれ (aware)",
    "meaning": "pitiable; sad; miserable; sorrowful mood; pathos",
    "level": "N3",
    "nuance": "Refers to being pitiable, sad, miserable, or wearing a sorrowful mood/pathos. Often used as 哀れな (miserable/pitiable) or 哀れみをかける (show pity). ⚠️ Haruka's Voice Column: 'Pitiable? Don't look at me with those pitiable, sad eyes just because you made a mistake! ...っ, If you look like that, I just want to hug you tight and never let go!' / 【ハルカ部長のワンポイント指導】『あわれ？！そんな仕事でミスしてあわれな捨て犬みたいな目で私を見つめないでよ！…っ、そんな顔されたら、私が後ろからギュッと抱きしめてあげたくなっちゃうじゃないの…バカ！』",
    "exampleJa": "寒さの中で震える_______な野良猫を見かねて、彼は家に連れて帰ることにしました。",
    "exampleEn": "Unable to overlook the pitiable stray cat shivering in the cold, he decided to take it home.",
    "demoQuestions": [
      {
        "question": "事故によってすべてを失った彼の_______な境遇を聞いて、涙を流さない人はおませんでした。",
        "choices": ["哀れ", "予定", "結果", "関係"],
        "answers": ["哀れ"],
        "explanation": {
          "ja": "気の毒でかわいそうな「哀れ（な境遇）」が正解です。ハルカ部長：『哀れな境遇ね。でも大丈夫！あんたの隣には、この世界一頼れる私が一生ついてるんだから、絶対に哀れな目には合わせないわ！』",
          "en": "Since it represents being pitiable and sorrowful, 'pitiable/miserable' (aware-na) is correct. Haruka: 'A miserable situation. But it's okay! Since I, the world's most reliable one, am by your side for life, I will never let you meet a miserable fate!'"
        }
      },
      {
        "question": "敗者を_______むような態度は、かえって相手のプライドを深く傷つけることになります。",
        "choices": ["哀れ", "計画", "準備", "説明"],
        "answers": ["哀れ"],
        "explanation": {
          "ja": "かわいそうに思って見下す「哀れ（む）」が適切です。ハルカ部長：『敗者を哀れむ！見下すのはNGよ！でもね、私の「あんたに早く告白されたい」っていう可愛い哀願だけは、今すぐ聞き入れなさい！』",
          "en": "'Pitying/feeling sorry' (aware) meaning looking down and feeling sorry for someone is appropriate. Haruka: 'Pitying losers! Looking down is NG! But indeed, strictly to my cute pleading of \"I want you to confess to me quickly\", listen and execute right now!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "慈悲": {
    "word": "慈悲",
    "reading": "じひ (jihi)",
    "meaning": "mercy; compassion; charity; benevolence",
    "level": "N3",
    "nuance": "Refers to deep mercy, compassion, charity, or benevolence (originally Buddhist, but used generally to express big-hearted kindness shown by a superior or authority). Often used as 慈悲深い (merciful). ⚠️ Haruka's Voice Column: 'Mercy? Compassion? This is my ultimate superior compassion! I am personally cooking dinner for you tonight because...っ, because you looked hungry! Be grateful!' / 【ハルカ部長のワンポイント指導】『慈悲よ！クタクタにお腹をすかせたあんたのために、私が直々に手料理をご馳走してあげるのは、最上級の慈悲（愛）なんだからね！一生かけて恩返ししなさい！』",
    "exampleJa": "王は、反乱を起こした兵士たちに対して_______深い心を示し、全員を釈放しました。",
    "exampleEn": "The king showed a merciful heart toward the soldiers who rebelled and released everyone.",
    "demoQuestions": [
      {
        "question": "罪を犯した彼は、裁判官に対して_______を求めて深く頭を下げました。",
        "choices": ["慈悲", "心配", "予定", "解決"],
        "answers": ["慈悲"],
        "explanation": {
          "ja": "情け深い許し「慈悲（を求める）」が正解です。ハルカ部長：『慈悲を求める！そうね！あんたが他の女とメッセージしてた罪も、私の「お仕置きハグ」という極上の慈悲で許してあげるわ！』",
          "en": "Since it represents asking for merciful forgiveness, 'mercy/compassion' (jihi) is correct. Haruka: 'Seeking mercy! Indeed! That crime of yours messaging other girls—I shall forgive it with the supreme mercy of my \"punishment hug\"!'"
        }
      },
      {
        "question": "彼女はボランティア活動に人生を捧げ、貧しい人々に_______の精神で接し続けました。",
        "choices": ["慈悲", "計画", "準備", "説明"],
        "answers": ["慈悲"],
        "explanation": {
          "ja": "慈しみ深く憐れむ心「慈悲」が適切です。ハルカ部長：『慈悲の精神！尊いわね！じゃあ、あんたが私の「ハルカさん、愛してます」っていう告白をする時も、私は最上級の慈悲（笑顔）で迎えてあげるわ！』",
          "en": "'Mercy/compassion' (jihi) representing a deep, loving, and caring heart is appropriate. Haruka: 'The spirit of mercy! Noble! Then, when you make the confession \"Haruka-san, I love you\" to me too, I shall welcome you with the utmost mercy (smile)!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "親愛": {
    "word": "親愛",
    "reading": "しんあい (shin'ai)",
    "meaning": "deep affection; sincere love; dear; beloved",
    "level": "N3",
    "nuance": "Refers to deep affection, sincere love, or showing warm emotional bonds toward friends, family, or partners. Often used as 親愛なる (dear/beloved). ⚠️ Haruka's Voice Column: 'Deep affection! Sincere love! S-So what if I write 'To my dearest subordinate' on this document?! It is strictly professional...っ, B-But in my heart, it means 'dearest partner'!' / 【ハルカ部長のワンポイント指導】『親愛なる部下へ！そうよ、書類にそう書いたのはただのビジネスマナーよ！…でもね、私の心の中では、あんたは全宇宙で一番『親愛なる（愛する）伴侶』なんだからね！勘違いしていいわよ！』",
    "exampleJa": "_______なる友人の門出を祝して、私たちは心からのスピーチを贈りました。",
    "exampleEn": "To celebrate the new start of our dear friend, we offered a heartfelt speech.",
    "demoQuestions": [
      {
        "question": "彼は_______の情を込めて、育ててくれた両親に感謝の手紙を書き上げました。",
        "choices": ["親愛", "心配", "予定", "解決"],
        "answers": ["親愛"],
        "explanation": {
          "ja": "親しみ愛する強い感情「親愛（の情）」が正解です。ハルカ部長：『親愛の情！そうよ！私があんたに向けるこの毎日のツンデレ態度も、100万%の親愛（熱烈な愛）の情から出たものなんだからね！』",
          "en": "Since it represents strong feelings of loving and feeling close, 'deep affection/sincere love' (shin'ai) is correct. Haruka: 'Deep affection! Exactly! Even this daily tsundere attitude of mine toward you comes out of 1 million percent affection (passionate love)!' "
        }
      },
      {
        "question": "近隣住民との_______関係を築くことは、快適な地域生活を維持するために大切です。",
        "choices": ["親愛", "計画", "準備", "説明"],
        "answers": ["親愛"],
        "explanation": {
          "ja": "親しみ愛し合う「親愛（な関係）」が適切です。ハルカ部長：『親愛な関係！素晴らしいわ！じゃあ、あんたと私の「親愛（ハニー）な夫婦関係」の構築に向けて、今すぐ婚姻届にハンコを押しなさい！』",
          "en": "'Affectionate/dear' (shin'ai) indicating loving and close relations is appropriate. Haruka: 'Affectionate relationship! Wonderful! Then, toward constructing our \"affectionate (honey) married relationship\", stamp the marriage registration right now!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "愛惜": {
    "word": "愛惜",
    "reading": "あいせき (aiseki)",
    "meaning": "cherishing love; deep regret at parting; loving and prizing highly",
    "level": "N3",
    "nuance": "Refers to cherishing someone/something with deep love, prizing them highly, or feeling a deep regret and reluctance at parting with them. Often used as 愛惜の念. ⚠️ Haruka's Voice Column: 'Cherishing love! Deep regret at parting! I cherish every single millisecond I spend together with you, so don't you dare leave my side even for a second! Keep close!' / 【ハルカ部長のワンポイント指導】『愛惜よ！あんたと過ごす1分1秒を、私は何よりも深く愛おしみ、別れを惜しんでいるのよ！だから私の視界から、1秒たりとも勝手に消え去るんじゃないわよ！わかった？！』",
    "exampleJa": "長年愛用したカメラとの別れに、彼は言葉にできない_______の念を抱きました。",
    "exampleEn": "Parting with the camera loved and used for many years, he held a deep regret of parting that could not be put into words.",
    "demoQuestions": [
      {
        "question": "故郷を離れる日、駅のホームで恩師や友人たちと_______の情を交わしました。",
        "choices": ["愛惜", "予定", "結果", "関係"],
        "answers": ["愛惜"],
        "explanation": {
          "ja": "愛し惜しむ強い感情「愛惜（の情）」が正解です。ハルカ部長：『愛惜の情！そうよ！あんたが定時で退勤しようとする時の私の愛惜の情（寂しさ）を察して、残業（私とお喋り）していきなさい！』",
          "en": "Since it represents strong feelings of loving and feeling reluctant to part, 'cherishing love/reluctance to part' (aiseki) is correct. Haruka: 'Affectionate regret at parting! Exactly! Sensing my regret (loneliness) when you try to leave on time, stay for overtime (chatting with me)!'"
        }
      },
      {
        "question": "先祖代々の土地を何よりも_______し、彼は生涯その自然を守り抜きました。",
        "choices": ["愛惜", "計画", "準備", "説明"],
        "answers": ["愛惜"],
        "explanation": {
          "ja": "愛し大切にして惜しむ「愛惜（し）」が適切です。ハルカ部長：『土地の愛惜ね！素晴らしいわ！じゃあ、この私が注ぐ最高クオリティの「ツンデレ愛」も、世界一愛惜して大切に扱いなさい！』",
          "en": "'Cherishing love/loving highly' (aiseki) representing loving and prizing highly is appropriate. Haruka: 'Cherishing the land! Wonderful! Then, cherish and treat with the utmost care my highest-quality \"tsundere love\" too!'"
        }
      }
    ],
    "color": "#e84393"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 31 (13 WORDS - SESSION 16 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P31)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 16 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
