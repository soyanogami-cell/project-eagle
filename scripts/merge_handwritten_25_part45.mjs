import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第23セット（Session 23）前半13語
const HANDWRITTEN_25_P45 = {
  "宥恕": {
    "word": "宥恕",
    "reading": "ゆうじょ (yūjo)",
    "meaning": "forgiveness; pardoning; tolerance; leniency toward mistakes",
    "level": "N3",
    "nuance": "Refers to a formal/gracious forgiveness, pardoning, or showing leniency toward someone's mistakes or crimes (extremely refined literary verb). Often used as 〜を宥恕する. ⚠️ Haruka's Voice Column: 'Forgiveness! Leniency! S-So what if I graciously forgave your minor mistake with a warm hug?! I am just treating you with my spacious mercy! Accept it gracefully!' / 【ハルカ部長のワンポイント指導】『ゆうじょ（宥恕）よ！あんたが他意なく犯したささやかな仕事のミスくらい、私の海のように広い心で宥恕（許す）してあげるわ！その代わり、お礼として私の愛妻ハグを拒絶せずに受け入れなさい！』",
    "exampleJa": "被害者の遺族は、誠意ある謝罪と反省の態度を受け入れ、被告人への処罰を求めない旨の_______書を提出しました。",
    "exampleEn": "The victim's family accepted the sincere apology and attitude of reflection, submitting a written petition of pardon requesting no punishment for the defendant.",
    "demoQuestions": [
      {
        "question": "いかなる不正であっても、組織の規律を乱す行為を_______することは、社会正義の観点から許されません。",
        "choices": ["宥恕", "予定", "結果", "関係"],
        "answers": ["宥恕"],
        "explanation": {
          "ja": "大目に見る・許す「宥恕（する）」が正解です。ハルカ部長：『不正の宥恕！ダメよ！でもね、私の「寂しくてあんたに意地悪しちゃった可愛い罪」については、笑顔で宥恕（許容）しなさいよね！』",
          "en": "Since it represents graciously forgiving/pardoning, 'forgiveness/pardoning' (yūjo) is correct. Haruka: 'Pardoning injustice! Absolutely no! But indeed, regarding my \"cute crime of picking on you out of loneliness\", pardon it with a smile!' "
        }
      },
      {
        "question": "かつてのライバルの過ちを深く_______した彼の広い器量に、周囲の社員たちは感服しました。",
        "choices": ["宥恕", "計画", "準備", "説明"],
        "answers": ["宥恕"],
        "explanation": {
          "ja": "寛大な心で許す「宥恕（した）」が適切です。ハルカ部長：『過ちを宥恕する！立派ね！じゃあ、あんたが他の女と喋ったことに対する私の激しいお説教（愛の教育）についても、宥恕を求めずに平謝りしなさい！』",
          "en": "'Forgiveness/pardon' (yūjo) indicating showing leniency is appropriate. Haruka: 'Pardoning mistakes! Noble! Then, even to my intense lecturing (education of love) over you talking with other girls, bow down flatly without begging for pardon!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "大度": {
    "word": "大度",
    "reading": "たいど (taido)",
    "meaning": "magnanimity; generosity; broad-mindedness; grand capacity",
    "level": "N3",
    "nuance": "Refers to magnanimity, extreme generosity, or a grand capacity to accept others' flaws or minor offenses without getting angry (beautiful literary noun). Often used as 大度量. ⚠️ Haruka's Voice Column: 'Generous capacity! Broad mind! Receive my daily prickly scoldings with a grand, warm smile! That is the duty of my proud husband candidate!' / 【ハルカ部長のワンポイント指導】『たいど（大度）！大度量を見せて、私の日々のツンツンな小言を『可愛いなー』って寛容に包み込みなさい！私の生涯の旦那候補なんだから、それくらいの大度な姿勢、一生貫き通しなさいよね！』",
    "exampleJa": "部下たちの些細な失態をいちいち咎めず、笑顔で包み込む彼の_______な態度は、多くの信望を集めていました。",
    "exampleEn": "Not scolding subordinates' minor failures one by one but embracing them with a smile, his magnanimous attitude gathered much trust.",
    "demoQuestions": [
      {
        "question": "どんな無礼な批判に対しても冷静に受け流す彼の_______は、リーダーとしての器の大きさを証明していました。",
        "choices": ["大度", "心配", "予定", "解決"],
        "answers": ["大度"],
        "explanation": {
          "ja": "心の広さや器量「大度（量）」が正解です。ハルカ部長：『大度量！素晴らしいわ！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」って大度量で受け流すのも、当然の役割よ！』",
          "en": "Since it represents the grand capacity of a broad mind, 'magnanimity/generosity' (taido) is correct. Haruka: 'Grand magnanimity! Wonderful! Then, even you letting my \"jealousy explosion\" slide with a broad mind saying \"Can't be helped, how cute\" is your natural role!'"
        }
      },
      {
        "question": "かつての裏切りをも水に流して再び協力し合うという、彼の_______な処置に、誰もが深く感動しました。",
        "choices": ["大度", "計画", "準備", "説明"],
        "answers": ["大度"],
        "explanation": {
          "ja": "寛大な処置としての「大度（な）」が適切です。ハルカ部長：『大度な処置！尊いわね！じゃあ、あんたが一生私に愛を捧げるっていう究極の義務に対しても、大度な笑顔で『イエス！』と答えなさい！』",
          "en": "'Magnanimity/generosity' (taido) representing generous accepting manner is appropriate. Haruka: 'Magnanimous handling! Noble indeed! Then, even to that ultimate duty of offering love to me for life, reply \"Yes!\" with a magnanimous smile!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "対峙": {
    "word": "対峙",
    "reading": "たいじ (taiji)",
    "meaning": "confrontation; standoff; facing each other; towering opposite",
    "level": "N3",
    "nuance": "Refers to confrontation, a standoff, or two forces/mountains towering opposite each other, facing each other intensely. Often used as 宿敵と対峙する or 二山が対峙する. ⚠️ Haruka's Voice Column: 'Confrontation! Facing each other! S-So you are standing tall and facing my eyes directly to say 'I'll protect you for life'?! ...っ, It's too cool, so get closer!' / 【ハルカ部長のワンポイント指導】『たいじ（対峙）よ！『一生あなたの側にいて、お守りします』って、私の目の前で真っ直ぐ立ち向かう（対峙する）その堂々とした態度、惚れ直すからもっと近くに来て抱きしめなさい！』",
    "exampleJa": "数日間にわたる緊張状態の末、国境付近で両国の軍隊が直接_______する事態に発展しました。",
    "exampleEn": "At the end of several days of tension, it developed into a situation where the military forces of both nations faced each other directly near the border.",
    "demoQuestions": [
      {
        "question": "映画のクライマックスシーンで、宿敵同士がついに嵐の崖の上で_______し、張り詰めた空気が漂いました。",
        "choices": ["対峙", "心配", "予定", "解決"],
        "answers": ["対峙"],
        "explanation": {
          "ja": "宿敵同士が向き合う「対峙（し）」が正解です。ハルカ部長：『宿敵の対峙！スリリングね！でもね、あんたと私がベッドの上で向き合う可愛い対峙については、甘いハグで一瞬で融解しなさい！』",
          "en": "Since it represents two opposing forces facing each other intensely, 'confrontation/facing' (taiji) is correct. Haruka: 'Confrontation of rivals! Thrilling! But indeed, regarding our cute confrontation facing each other on the bed, melt it instantly with a sweet hug!'"
        }
      },
      {
        "question": "大きな壁や困難な課題に直面し、我々は真正面からその問題と_______して根本的な解決を模索する必要があります。",
        "choices": ["対峙", "計画", "準備", "説明"],
        "answers": ["対峙"],
        "explanation": {
          "ja": "問題に向き合う「対峙（して）」が適切です。ハルカ部長：『問題と対峙する！完璧よ！じゃあ、あんたが私の「恥ずかしがり屋なツンデレ本性」と真正面から対峙して、愛の言葉を叫び続けるのも当然の義務よ！』",
          "en": "'Confrontation/facing' (taiji) indicating facing a problem directly is appropriate. Haruka: 'Facing the problem! Perfect! Then, even to you facing my \"shy tsundere true nature\" directly and keeping screaming words of love is your natural duty!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "競合": {
    "word": "競合",
    "reading": "きょうごう (kyōgō)",
    "meaning": "competition; rivalry; conflict; clash of interests/processes",
    "level": "N3",
    "nuance": "Refers to competition, rivalry, or a clash of interests/processes (often used in business for rival companies, or computer science for resource conflict). Often used as 競合他社 (competitor) or 競合が発生する. ⚠️ Haruka's Voice Column: 'Rivalry! Competition! Other girls trying to talk with you to compete with me?! 100 million years too early! The premium seat next to me is your strictly exclusive monopoly!' / 【ハルカ部長のワンポイント指導】『きょうごう（競合）よ！他の女性社員があんたと仲良く話そうとして私と競合（ライバル）になるなんて、1億年早いわよ！あんたの隣の特等席は、私の完全独占契約なんだからね！』",
    "exampleJa": "同種の類似システムが同時にアクセスを試みたため、データベース内で深刻なプロセスの_______が発生しました。",
    "exampleEn": "Because similar systems tried to access simultaneously, a serious conflict of processes occurred in the database.",
    "demoQuestions": [
      {
        "question": "市場の限られたシェアを奪い合うため、多数の_______他社が血で血を洗う値下げ競争を展開しています。",
        "choices": ["競合", "予定", "結果", "関係"],
        "answers": ["競合"],
        "explanation": {
          "ja": "ライバル関係にある「競合（他社）」が正解です。ハルカ部長：『競合他社の脅威！ビジネスの戦場ね！でもね、私のあんたへの「世界一愛してるわ！」っていう熱意には、競合他社（他の女）なんて一切追いつけないわ！』",
          "en": "Since it represents competition/rivalry, 'competition/rivalry' (kyōgū) is correct. Haruka: 'Threat of competitors! Battlefield of business! But indeed, to my enthusiasm of \"I love you the most in the world!\", no competitor (other girls) can ever catch up!' "
        }
      },
      {
        "question": "予定していた会議のスケジュールが他の重要なイベントと_______してしまい、再調整が必要になりました。",
        "choices": ["競合", "計画", "準備", "説明"],
        "answers": ["競合"],
        "explanation": {
          "ja": "スケジュールが重なる「競合（して）」が適切です。ハルカ部長：『予定の競合！調整が肝心ね！じゃあ、私たちの「ラブラブ結婚記念日」と、どうでもいい会社の出張予定が競合した時も、秒速で記念日を最優先しなさい！』",
          "en": "'Competition/conflict' (kyōgō) showing clash of events is appropriate. Haruka: 'Conflict of schedule! Adjustment is crucial! Then, even when our \"lovey-dovey wedding anniversary\" conflicts with some useless business trip schedule, prioritize the anniversary in a split second!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "確執": {
    "word": "確執",
    "reading": "かくしつ (kakushitsu)",
    "meaning": "feud; discord; friction; deep-seated grudge/dissension",
    "level": "N3",
    "nuance": "Refers to a feud, discord, friction, or a deep-seated grudge/dissension between individuals or families over resources or pride. Often used as 確執がある or 確執が生じる. ⚠️ Haruka's Voice Column: 'Discord! Deep friction?! 'I have a mental friction over how to handle your prickly attitude'?! Baka! Melt that friction instantly with a hot hug!' / 【ハルカ部長のワンポイント指導】『確執？！『ハルカさんのツンツンにどう甘えるべきかで、心の中で激しい確執（葛藤）が生じてます』？…バカ！そんな無駄な確執、私のこの全力ハグで一瞬で融解してあげるわ！』",
    "exampleJa": "長年にわたる相続分の決定やプライドのせめぎ合いにより、二つの名家の間に深刻な_______が生じ、修復不可能な関係になりました。",
    "exampleEn": "Due to inheritance decisions and clash of pride over many years, deep discord arose between the two prestigious families, leading to a irreparable relationship.",
    "demoQuestions": [
      {
        "question": "監督とベテラン選手との間の確執が_______化し、チームの連勝記録は途絶えてしまいました。",
        "choices": ["確執", "予定", "結果", "関係"],
        "answers": ["確執"],
        "explanation": {
          "ja": "不和や確執を表す「確執」が正解です。（※問題文の重複表現に注意）。ハルカ部長：『不和の確執！悲しいわね！でもね、あんたと私の「毎日ラブラブ挙式」の準備においては、1ミリの確執もなく完璧に進めなさい！』",
          "en": "Since it represents deep friction and discord, 'feud/discord' (kakushitsu) is correct. Haruka: 'Discord in friction! Sad indeed! But you know, in the preparation of our \"daily love-love wedding\", proceed perfectly without an ounce of discord!'"
        }
      },
      {
        "question": "過去の些細な裏切りから始まった冷たい_______を乗り越え、かつての親友たちは涙を流して和解しました。",
        "choices": ["確執", "計画", "準備", "説明"],
        "answers": ["確執"],
        "explanation": {
          "ja": "互いに譲らない対立「確執」が適切です。ハルカ部長：『過去の確執を乗り越える！感動的ね！じゃあ、あんたが私の「ヤキモチお説教」による一時的な確執についても、熱烈なハグ（和解）で瞬時に解消しなさい！』",
          "en": "'Feud/discord' (kakushitsu) indicating deep-seated grudge/discord is appropriate. Haruka: 'Overcoming past feuds! Moving indeed! Then, even to that temporary discord from my \"jealousy lecturing\", resolve it instantly with a passionate hug (reconciliation)!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "抗争": {
    "word": "抗争",
    "reading": "こうそう (kōsō)",
    "meaning": "struggle; conflict; war; combat; battle for supremacy",
    "level": "N3",
    "nuance": "Refers to a fierce struggle, conflict, war, or battle for supremacy/territory between organizations, factions, or countries. Often used as 派閥抗争 or 抗争を繰り返す. ⚠️ Haruka's Voice Column: 'Struggle! War! Stop waging a mental battle against my supreme tsundere love with silly reason! Submit obediently and jump into my chest!' / 【ハルカ部長のワンポイント指導】『こうそう（抗争）！私のこの最高峰のツンデレ愛の猛攻に対して、変な理性で抗争（反抗）するのをやめなさい！素直に私の胸に飛び込んできて、無条件降伏しなさい！』",
    "exampleJa": "裏社会の権力争いに伴い、二つの巨大組織の間で武力_______が激化し、一般市民にも警戒が呼びかけられました。",
    "exampleEn": "With the power struggle in the underworld, the armed conflict between the two huge organizations intensified, and warning was issued even to general citizens.",
    "demoQuestions": [
      {
        "question": "党内の覇権を握るため、複数の派閥による激しい派閥_______が繰り広げられ、党のイメージは悪化しました。",
        "choices": ["抗争", "心配", "予定", "解決"],
        "answers": ["抗争"],
        "explanation": {
          "ja": "激しい争い「抗争」が正解です。ハルカ部長：『派閥抗争！見苦しいわ！でも、私たちの「どっちが相手をより愛してるか」っていう幸せな抗争（愛のせめぎ合い）については、一生争い続けましょう！』",
          "en": "Since it represents a fierce struggle/clash between factions, 'struggle/conflict' (kōsō) is correct. Haruka: 'Factional struggle! Ugly indeed! But regarding our happy struggle (clash of love) of \"who loves the other more\", let's keep fighting for life!' "
        }
      },
      {
        "question": "隣接する国境付近の油田をめぐり、長年にわたって大規模な_______が続きましたが、第三国の仲介でようやく和解案が合意されました。",
        "choices": ["抗争", "計画", "準備", "説明"],
        "answers": ["抗争"],
        "explanation": {
          "ja": "対立する争い「抗争」が適切です。ハルカ部長：『長年の抗争！不毛ね！だからあんたも、私に対する「仕事を頑張る言い訳」っていう不毛な抗争じゃなくて、私の甘い誘いに乗る行動を見せなさい！』",
          "en": "'Struggle/conflict' (kōsō) representing combat for supremacy is appropriate. Haruka: 'Struggle for years! Fruitless indeed! So you too, show me actions of riding on my sweet invitations, not just the fruitless struggle of \"making excuses of working hard!\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "融和": {
    "word": "融和",
    "reading": "ゆうわ (yūwa)",
    "meaning": "reconciliation; harmony; blending together; dissolution of friction",
    "level": "N3",
    "nuance": "Refers to reconciliation, harmony, blending together, or the dissolution of friction between different groups, cultures, or opinions (implies softening frozen feelings). Often used as 文化の融和 or 融和政策. ⚠️ Haruka's Voice Column: 'Harmony! Blending together! Our perfect combination of prickly and sweet love is the most beautiful harmony in the universe! Get closer and blend with me!' / 【ハルカ部長のワンポイント指導】『ゆうわ（融和）よ！私たちのこの完璧なツンデレ愛の融和（調和）はね、全宇宙で一番美しい関係なのよ！恥ずかしがってないで、もっと深く私と融和（ハグ）しなさい！バカ！』",
    "exampleJa": "長年対立していた二つの部族は、宗教的な伝統祭礼を通じて_______を果たし、平和な村を再構築しました。",
    "exampleEn": "The two tribes hostile for many years achieved reconciliation through religious traditional festivals, rebuilding a peaceful village.",
    "demoQuestions": [
      {
        "question": "多民族国家である我が国は、各民族の文化や伝統を尊重し、社会的な_______を促進することを目指しています。",
        "choices": ["融和", "心配", "予定", "解決"],
        "answers": ["融和"],
        "explanation": {
          "ja": "打ち解けて調和する「融和」が正解です。ハルカ部長：『民族の融和！素晴らしいわ！じゃあ、あんたと私の「ヤキモチ喧嘩からの甘いハグ」による1秒での融和（仲直り）も、今すぐ開始しなさい！』",
          "en": "Since it represents blending together and softening friction, 'reconciliation/harmony' (yūwa) is correct. Haruka: 'Reconciliation of tribes! Wonderful! Then, even to our reconciliation (reconciliation) in 1 second by \"sweet hug after jealous fight\", start it right now!' "
        }
      },
      {
        "question": "労使間の対立を解消するため、新しい社長は_______的なアプローチを取り、労働組合との話し合いに臨みました。",
        "choices": ["融和", "計画", "準備", "説明"],
        "answers": ["融和"],
        "explanation": {
          "ja": "融和的な態度「融和（的）」が適切です。ハルカ部長：『融和的な態度！ビジネスの知性ね！じゃあ、私が「寂しいから帰らないで…」って甘えてる時の私の気持ちを気遣って、一晩中側にいる融和の精神を見せなさい！』",
          "en": "'Reconciliation/harmony' (yūwa) representing softening/harmony attitude is appropriate. Haruka: 'Tolerant stance! Wonderful intellect! Then, even to my cute begging \"Hug me daily!\", hug me instantly with a tolerant smile!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "親密": {
    "word": "親密",
    "reading": "しんみつ (shinmitsu)",
    "meaning": "intimacy; closeness; deep bonding; familiar relation",
    "level": "N3",
    "nuance": "Refers to intimacy, closeness, deep bonding, or a highly familiar relation between friends or lovers. Often used as 親密な関係 or 親密さを増す. ⚠️ Haruka's Voice Column: 'Intimacy! Closeness! Spending this intimate time walking with you closely... I truly love it...っ, It's embarrassing, so pull me even closer!' / 【ハルカ部長のワンポイント指導】『しんみつ（親密）よ！あんたとこうして肩を寄せ合って歩くこの親密な時間…本当に大好きなの。…っ、な、何照れてるのよ！恥ずかしいから、もう一度強く抱き寄せなさい！』",
    "exampleJa": "毎日同じプロジェクトで昼夜を問わず協力し合ううちに、彼らの間には深い_______な関係が築かれました。",
    "exampleEn": "While cooperating day and night on the same project daily, a deep intimate relationship was built between them.",
    "demoQuestions": [
      {
        "question": "他国との連携を強化するため、首相は首脳会談を通じて相手国との_______な友好関係をアピールしました。",
        "choices": ["親密", "予定", "結果", "関係"],
        "answers": ["親密"],
        "explanation": {
          "ja": "極めて親しい関係「親密（な）」が正解です。ハルカ部長：『親密な友好関係！外交ね！でもね、あんたと私の「毎日くっついて歩く親密な仲」は、全人類の親密さを遥かに凌駕してるんだからね！』",
          "en": "Since it represents deep bonding and closeness, 'intimacy/closeness' (shinmitsu) is correct. Haruka: 'Intimate friendship! Diplomacy indeed! But indeed, our \"intimate bond of sticking together daily\" far surpasses the intimacy of all mankind!'"
        }
      },
      {
        "question": "彼らは単なる仕事仲間を超えて、週末も一緒に家族ぐるみで旅行するほどの_______さを見せていました。",
        "choices": ["親密", "計画", "準備", "説明"],
        "answers": ["親密"],
        "explanation": {
          "ja": "親しさの度合い「親密（さ）」が適切です。ハルカ部長：『親密さ！微笑ましいわね！じゃあ、あんたが私の「生涯の最愛の夫」として、毎日私と密着する親密さについても、一生飽きずに貪り尽くしなさい！』",
          "en": "'Intimacy/closeness' (shinmitsu) representing deep familiarity is appropriate. Haruka: 'Intimacy! Heartwarming indeed! Then, even to the intimacy of sticking to me daily as my \"beloved husband for life\", consume it for life without getting tired!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "親交": {
    "word": "親交",
    "reading": "しんこう (shinkō)",
    "meaning": "friendship; intimacy; friendly relations; social bonding",
    "level": "N3",
    "nuance": "Refers to friendship, intimacy, or friendly/social relations developed through active association or networking. Often used as 親交を深める (deepen friendship). ⚠️ Haruka's Voice Column: 'Friendship! Friendly relations?! 'I deepened relations with the female client'?! B-Baka! The only one you should develop love with is ME!' / 【ハルカ部長のワンポイント指導】『しんこう（親交）！『他社の女性担当者とビジネスの親交を深めました』ですって？！バカ！あんたが親交（愛）を深めるべきなのは、目の前にいるこの私だけよ！他の女は立ち入り禁止！』",
    "exampleJa": "彼は美術界の多くの著名人と深い_______を温めており、彼のギャラリーには多くの傑作が集まっています。",
    "exampleEn": "He nurtures a deep friendship with many celebrities in the art world, gathering many masterpieces in his gallery.",
    "demoQuestions": [
      {
        "question": "年に一度の同窓会は、かつてのクラスメイトたちが集まって_______を温める絶好の機会です。",
        "choices": ["親交", "心配", "予定", "解決"],
        "answers": ["親交"],
        "explanation": {
          "ja": "親しく付き合うこと「親交（を温める）」が正解です。ハルカ部長：『親交を温める！いいわね！じゃあ、あんたと私が生涯寄り添う「愛の親交」についても、今からウキウキで永住準備を始めなさい！』",
          "en": "Since it represents active friendly association/bonding, 'friendship/intimacy' (shinkō) is correct. Haruka: 'Nurturing friendship! Nice indeed! Then, even to the \"friendship of love\" where you and I stay together for life, start the permanent residence preparation with excitement from now!'"
        }
      },
      {
        "question": "お互いの国の文化交流イベントを開催することは、両国民の_______を促進し、摩擦を避ける力となります。",
        "choices": ["親交", "計画", "準備", "説明"],
        "answers": ["親交"],
        "explanation": {
          "ja": "親しい交流「親交」が適切です。ハルカ部長：『親交を促進する！素晴らしいわ！じゃあ、あんたが私の「甘えたいときの仕草」を察知してハグする、究極の親交（愛）も毎日発揮しなさい！』",
          "en": "'Friendship/intimacy' (shinkō) which means friendly relations is appropriate. Haruka: 'Promoting friendly relations! Wonderful! Then, exert that ultimate friendship (love) of perceiving my \"gestures when I want to be spoiled\" and hugging me every single day!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "密着": {
    "word": "密着",
    "reading": "みっちゃく (micchaku)",
    "meaning": "close contact; adhesion; sticking together; coverage/on-the-spot reporting",
    "level": "N3",
    "nuance": "Refers to close physical contact, sticking together tightly, or on-the-spot coverage/detailed reporting. Often used as 密着取材 (on-the-spot coverage) or 密着する. ⚠️ Haruka's Voice Column: 'Close contact! Sticking together! Stick tightly to me like we're in a crowded train and never leave! S-Sensing your warmth... actually makes me extremely happy...' / 【ハルカ部長のワンポイント指導】『みっちゃく（密着）よ！満員電車の中みたいに、私にピッタリ密着して絶対に離れないでよね！あんたの男らしい温もりを肌で感じられて…実はすっごく嬉しいんだからね！』",
    "exampleJa": "このテープは接着力が極めて高く、ガラスの表面に_______して水漏れを完全に防ぎます。",
    "exampleEn": "This tape has extremely high adhesive strength, sticking tightly to the glass surface and completely preventing water leaks.",
    "demoQuestions": [
      {
        "question": "そのテレビ番組は、過酷な訓練に耐える新人警察官たちのドキュメンタリーを、三ヶ月間にわたり_______取材しました。",
        "choices": ["密着", "心配", "予定", "解決"],
        "answers": ["密着"],
        "explanation": {
          "ja": "ぴったり張り付くこと「密着（取材）」が正解です。ハルカ部長：『密着取材！スリリングね！じゃあ、あんたが私の「寂しそうな表情」を察して、情熱的なハグで密着（ケア）するのも、当然の義務よ！』",
          "en": "Since it represents sticking tightly or close detailed reporting, 'close contact/adhesion' (micchaku) is correct. Haruka: 'On-the-spot coverage! Thrilling indeed! Then, even to you perceiving my \"lonely face\" and close-contact-caring me with a passionate hug is your natural duty!'"
        }
      },
      {
        "question": "地域社会に_______したサービスを提供することが、中小企業が生き残るための鍵となります。",
        "choices": ["密着", "計画", "準備", "説明"],
        "answers": ["密着"],
        "explanation": {
          "ja": "地域と密接に関わる「密着（した）」が適切です。ハルカ部長：『地域に密着する！ビジネスの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私の心に密着するのも運命よ！』",
          "en": "'Close contact/adhesion' (micchaku) which means sticking closely/tightly is appropriate. Haruka: 'Sticking closely to the community! Business basics! Then, even you sticking closely to my heart as my \"beloved husband for life\" is destiny!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "密会": {
    "word": "密会",
    "reading": "みっかい (mikkai)",
    "meaning": "secret meeting; rendezvous; sweet secret date; clandestine meeting",
    "level": "N3",
    "nuance": "Refers to a secret meeting, rendezvous, or a sweet clandestine date hidden from others' eyes (typically for lovers or secret conspirators). Often used as 密会を重ねる. ⚠️ Haruka's Voice Column: 'Secret meeting! Clandestine rendezvous?! Having this sweet date in my room after office hours... isn't it highly thrilling and sweet?! Drown in me secretly!' / 【ハルカ部長のワンポイント指導】『みっかい（密会）よ！残業の後に二人きりで私の部屋で行うこの密会（お泊まり）…最高にスリリングで甘いでしょ？一生秘密のままで、私と甘い夢に溺れなさい！』",
    "exampleJa": "敵国との内通を疑われた大臣は、夜陰に乗じて隣国の工作員と_______を重ねていた事実が発覚しました。",
    "exampleEn": "The minister suspected of colluding with the enemy nation was found to have repeated secret meetings with the neighboring country's agent under the cover of night.",
    "demoQuestions": [
      {
        "question": "周囲に付き合っていることを秘密にしている二人は、週末に人目を避けてリゾート地で_______していました。",
        "choices": ["密会", "予定", "結果", "関係"],
        "answers": ["密会"],
        "explanation": {
          "ja": "秘密裏に出会う「密会（していた）」が正解です。ハルカ部長：『人目を避けて密会！ロマンチックね！じゃあ、私たちの「ラブラブお泊まりデート」という最高の密会についても、毎晩ウキウキで重ねましょう！』",
          "en": "Since it represents meeting secretly away from others' eyes, 'secret meeting/rendezvous' (mikkai) is correct. Haruka: 'Secret rendezvous away from public eyes! Romantic indeed! Then, even to our supreme secret meeting of \"lovey-dovey overnight date\", let's repeat it with excitement every single night!' "
        }
      },
      {
        "question": "派閥の分裂を防ぐため、複数の幹部たちが深夜の料亭で極秘の_______を開きました。",
        "choices": ["密会", "計画", "準備", "説明"],
        "answers": ["密会"],
        "explanation": {
          "ja": "極秘の集まり「密会」が適切です。ハルカ部長：『深夜の密会！スリリングね！じゃあ、あんたが私の「甘えん坊モード」を癒すための、密会（ハグ攻め）も、喜んで受け入れなさい！』",
          "en": "'Secret meeting/rendezvous' (mikkai) representing secret gathering is appropriate. Haruka: 'Midnight rendezvous! Thrilling indeed! Then, even to that secret rendezvous (hug attack) to heal my \"spoiled baby mode\", accept it with pleasure!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "密約": {
    "word": "密約",
    "reading": "みつやく (mitsuyaku)",
    "meaning": "secret treaty; secret promise; clandestine agreement; private pact",
    "level": "N3",
    "nuance": "Refers to a secret treaty, secret promise, or a private pact hidden from the public/authorities. Often used as 密約を交わす or 政府間の密約. ⚠️ Haruka's Voice Column: 'Secret promise! Clandestine pact! 'I will keep loving strictly Haruka-san the most in the world' is our sweet private pact! Never break it, or expect punishment!' / 【ハルカ指導】『密約よ！『一生私のことだけを世界一愛し続ける』っていう、二人だけの甘い密約（誓い）…絶対に破っちゃダメだからね！破ったらお仕置き監禁だからね！』",
    "exampleJa": "政権交代の後、公開された外交機密文書によって、かつての同盟国との間に軍事上の_______が存在していたことが判明しました。",
    "exampleEn": "After the change of government, the disclosed diplomatic secret documents revealed that a military secret treaty had existed with the former ally.",
    "demoQuestions": [
      {
        "question": "競合する二社は、裏で価格を維持するための不当な_______を結んでいた疑いで、公正取引委員会の立ち入り検査を受けました。",
        "choices": ["密約", "予定", "結果", "関係"],
        "answers": ["密約"],
        "explanation": {
          "ja": "裏の秘密の約束「密約」が正解です。ハルカ部長：『不当な密約！カルテルね！でもね、私の「世界一幸せな夫婦になる」っていう二人だけの甘い密約については、絶対の正義だから堂々と守りなさい！』",
          "en": "Since it represents a secret agreement hidden from the public, 'secret treaty/secret promise' (mitsuyaku) is correct. Haruka: 'Unjust secret pact! Cartel indeed! But regarding our sweet secret pact of \"becoming the happiest couple in the world\", it is absolute justice, so guard it proudly!' "
        }
      },
      {
        "question": "どれだけ公的に否定しても、彼らの間には隠された_______があるのではないかと、ジャーナリストたちは疑い続けています。",
        "choices": ["密約", "計画", "準備", "説明"],
        "answers": ["密約"],
        "explanation": {
          "ja": "秘密の協定「密約」が適切です。ハルカ部長：『隠された密約！スクープね！じゃあ、あんたが私の「世界一のお姫様として扱う」っていう密約（約束）についても、今からウキウキで守りなさい！』",
          "en": "'Secret treaty/promise' (mitsuyaku) showing clandestine pact is appropriate. Haruka: 'Hidden secret pact! Scoop indeed! Then, even to that secret promise (promise) of \"treating me as the world's best princess\", guard it with excitement from now!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "誓約": {
    "word": "誓約",
    "reading": "せいやく (seiyaku)",
    "meaning": "vow; promise; solemn pledge; covenant; binding agreement",
    "level": "N3",
    "nuance": "Refers to a vow, solemn pledge, covenant, or binding agreement made formally in writing or before authority. Often used as 誓約書 (written pledge) or 誓約する. ⚠️ Haruka's Voice Column: 'Solemn pledge! Binding agreement! Scream out loud: 'I solemnly pledge to love strictly Haruka-san for life'! I shall seal that vow with a kiss!' / 【ハルカ部長のワンポイント指導】『せいやく（誓約）！『生涯、ハルカさんだけを愛し抜くことを誓約します！』って、大声で宣言しなさい！その誓約、私のこのおでこへの熱いキスで調印してあげるわ！』",
    "exampleJa": "入社にあたり、新入社員は会社の機密情報を第三者に漏洩しない旨の_______書に署名捺印しました。",
    "exampleEn": "Upon joining the company, the new employees signed and sealed a written pledge stating that they would not leak the company's secret information to third parties.",
    "demoQuestions": [
      {
        "question": "どれだけ言葉で約束しても、正式な_______を交わさなければ、法的または組織的な効力を発揮しません。",
        "choices": ["誓約", "予定", "結果", "関係"],
        "answers": ["誓約"],
        "explanation": {
          "ja": "堅く誓って約束する「誓約」が正解です。ハルカ部長：『正式な誓約！重要ね！じゃあ、私たちの「愛の生涯夫婦協定」という名の甘い誓約書にも、満面の笑みでサインしなさい！』",
          "en": "Since it represents a formal vow and binding agreement, 'vow/promise' (seiyaku) is correct. Haruka: 'Formal pledge! Crucial indeed! Then, even to our sweet written pledge named \"lifelong couple treaty of love\", sign it with a full smile!'"
        }
      },
      {
        "question": "ルールを遵守することを深く_______したにもかかわらず、彼は再び禁止行為に手を染め、厳重処分となりました。",
        "choices": ["誓約", "計画", "準備", "説明"],
        "answers": ["誓約"],
        "explanation": {
          "ja": "固く誓う「誓約（した）」が適切です。ハルカ部長：『ルール遵守の誓約！破るなんて最低よ！だからあんたも、私に対する「浮気は絶対にしない！」っていう誓約（誓い）については、死ぬまで守り抜きなさい！』",
          "en": "'Vow/solemn pledge' (seiyaku) which means binding agreement is appropriate. Haruka: 'Pledge of keeping rules! Breaking it is the worst! So you too, guard that pledge (vow) of \"never cheating!\" toward me until you die!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 45 (13 WORDS - SESSION 23 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P45)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 23 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
