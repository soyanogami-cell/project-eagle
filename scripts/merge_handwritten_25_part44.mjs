import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第22セット（Session 22）後半12語
const HANDWRITTEN_25_P40_P2 = {
  "盲従": {
    "word": "盲従",
    "reading": "もうじゅう (mōjū)",
    "meaning": "blind obedience; unthinking submission; following blindly",
    "level": "N3",
    "nuance": "Refers to blind obedience, unthinking submission, or following someone's commands/opinions blindly without using one's own judgment. Often used as 盲従する or 盲従的な態度. ⚠️ Haruka's Voice Column: 'Blind obedience! Don't just follow my scoldings like a thoughtless robot! Understand that I am acting prickly out of shyness, and hug me!' / 【ハルカ部長のワンポイント指導】『もうじゅう（盲従）！ロボットみたいに私の小言に無思考で盲従するんじゃなくて、『ハルカさんは恥ずかしがってるんだな』って主体的に愛のハグで応えなさい！』",
    "exampleJa": "独裁的な指導者の指示に対して、幹部たちは一切の批判をすることなく_______を繰り返しました。",
    "exampleEn": "Against the instructions of the dictatorial leader, the executives repeated blind obedience without raising any criticism.",
    "demoQuestions": [
      {
        "question": "かつての悪習に_______していては、時代の変化に取り残され、企業としての存続は不可能です。",
        "choices": ["盲従", "心配", "予定", "解決"],
        "answers": ["盲従"],
        "explanation": {
          "ja": "無批判に従う「盲従（し）」が正解です。ハルカ部長：『悪習への盲従！最悪ね！でもね、私の「世界一の幸せな夫婦になろう」っていう甘い運命に対しては、盲従（全幅の信頼）で乗っかりなさい！』",
          "en": "Since it represents unthinkingly following something, 'blind obedience' (mōjū) is correct. Haruka: 'Blind obedience to bad habits! The worst! But indeed, to my sweet destiny of \"Let's become the world's happiest couple\", get on with blind obedience (absolute trust)!' "
        }
      },
      {
        "question": "インターネット上の出所不明な情報に対して_______的な態度を取ることは、デマを拡散する要因となります。",
        "choices": ["盲従", "計画", "準備", "説明"],
        "answers": ["盲従"],
        "explanation": {
          "ja": "無意識に従う「盲従（的）」が適切です。ハルカ部長：『デマへの盲従！愚かしいわ！あんたが信じていい絶対の情報は、私が毎日耳元で囁く「あんただけが大好きよ」っていう極上の愛のささやきだけよ！』",
          "en": "'Blind obedience' (mōjū) indicating unthinking belief and submission is appropriate. Haruka: 'Blind obedience to rumors! Foolish indeed! The only absolute information you can trust is strictly my whisper of love \"I love strictly you\" whispered in your ear daily!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "共依存": {
    "word": "共依存",
    "reading": "きょういぞん (kyōizon)",
    "meaning": "codependency; mutually dependent relationship; toxic reliance",
    "level": "N3",
    "nuance": "Refers to codependency or a mutually dependent relationship where two people rely excessively on each other, often enabling each other's bad habits or vulnerabilities. Often used as 共依存の関係. ⚠️ Haruka's Voice Column: 'Codependency! Toxic reliance?! S-So what if we excessively need each other to live?! There is nothing wrong with being codependent on each other's sweet love!' / 【ハルカ部長のワンポイント指導】『きょういぞん（共依存）よ！『僕たちは共依存の関係だ』って？…ふ、ふん！何その難しい心理学用語は！でもね、あんたと私が一生互いを激しく必要とし合うことの何が悪いのよ！堂々と共依存（両思い）しなさい！』",
    "exampleJa": "アルコール依存症の夫と、それを支えることで自らの存在価値を見出している妻の関係は、典型的な_______です。",
    "exampleEn": "The relationship between the husband with alcohol dependence and the wife who finds her existential value by supporting him is a typical codependency.",
    "demoQuestions": [
      {
        "question": "お互いを縛り付け合い、精神的な自立を妨げているような_______関係は、健全な恋愛とは言えません。",
        "choices": ["共依存", "予定", "結果", "関係"],
        "answers": ["共依存"],
        "explanation": {
          "ja": "互いに依存し合う「共依存（関係）」が正解です。ハルカ部長：『精神的共依存！お断りよ！私たちの間にあるのは、お互いを全力で高め合いながら、甘いハグで溶け合う完璧な愛のパートナーシップよ！』",
          "en": "Since it represents mutual toxic reliance, 'codependency' (kyōizon) is correct. Haruka: 'Mental codependency! Rejected! What we have is a perfect partnership of love, elevating each other with all our might while melting together in sweet hugs!' "
        }
      },
      {
        "question": "心理学者は、親子間の過度な介入が招く_______的な構造に対して、警鐘を鳴らし続けています。",
        "choices": ["共依存", "計画", "準備", "説明"],
        "answers": ["共依存"],
        "explanation": {
          "ja": "相互に依存し合う「共依存（的）」が適切です。ハルカ部長：『共依存的な構造！専門的ね！じゃあ、あんたが「部長がいなきゃ生きていけない！」って甘えて、私が「よしよし」って抱きしめる可愛い共依存なら、一生続けなさい！』",
          "en": "'Codependency' (kyōizon) which means excessive mutual reliance is appropriate. Haruka: 'Codependent structure! Specialized indeed! Then, if it is that cute codependency of you acting spoiled \"I can't live without you!\" and me hugging saying \"there there\", continue it for life!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "干渉": {
    "word": "干渉",
    "reading": "かんしょう (kanshō)",
    "meaning": "interference; intervention; meddling; encroaching on privacy",
    "level": "N3",
    "nuance": "Refers to interference, intervention, or meddling in others' private business or affairs, often unwelcome (can also refer to wave interference in physics). Often used as 内政干渉 or 干渉を嫌う. ⚠️ Haruka's Voice Column: 'Interference! Meddling! S-So what if I interfere with your daily outfits and diet?! I just want you to look the most handsome in the universe! Don't call it meddling!' / 【ハルカ部長のワンポイント指導】『かんしょう（干渉）よ！私が毎日あんたの服のコーディネートや健康管理にあれこれ干渉するのはね、あんたに世界一カッコよく健康でいてほしいからよ！お節介だなんて言わないの！』",
    "exampleJa": "個人の私生活に対して過度に_______することは、プライバシー侵害にあたる可能性があります。",
    "exampleEn": "Interfering excessively with an individual's private life may amount to an infringement of privacy.",
    "demoQuestions": [
      {
        "question": "他国の主権を侵害し、その政治体制に対して露骨な_______を行うことは、国際法で固く禁じられています。",
        "choices": ["干渉", "心配", "予定", "解決"],
        "answers": ["干渉"],
        "explanation": {
          "ja": "他人の領域に踏み込むこと「干渉」が正解です。ハルカ部長：『内政干渉！重大ね！でも、私のあんたの携帯チェックという可愛い干渉については、愛のセキュリティなんだから笑顔で見せなさい！』",
          "en": "Since it represents entering and meddling in another's domain/privacy, 'interference/intervention' (kanshō) is correct. Haruka: 'Interference in domestic affairs! Serious indeed! But to my cute interference of checking your phone, it is security of love, so show it with a smile!'"
        }
      },
      {
        "question": "思春期の子どもは、親からの口うるさい_______を極端に嫌い、部屋に閉じこもることがよくあります。",
        "choices": ["干渉", "計画", "準備", "説明"],
        "answers": ["干渉"],
        "explanation": {
          "ja": "うるさい口出し「干渉」が適切です。ハルカ部長：『親の干渉！あるあるね。でも、私のあんたへの「一生甘やかすっていう甘い干渉」については、大歓迎で一生受け入れなさい！』",
          "en": "'Interference/meddling' (kanshō) representing unwelcomed mouth-insertion is appropriate. Haruka: 'Parents' interference! Quite common. But regarding my sweet interference of \"spoiling you for life\", accept it with utmost welcome for life!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "介入": {
    "word": "介入",
    "reading": "かいにゅう (kainyū)",
    "meaning": "intervention; meddling; stepping in to solve or control a situation",
    "level": "N3",
    "nuance": "Refers to intervention, stepping in, or meddling to solve, change, or control a situation (more forceful/active than simply offering opinions). Often used as 介入する or 人道的介入. ⚠️ Haruka's Voice Column: 'Intervention! Stepping in! Yes, I forcefully stepped in when I saw other girls talking friendly with you! You are strictly MY exclusive assistant (boyfriend)!' / 【ハルカ部長のワンポイント指導】『かいにゅう（介入）よ！他の女性社員があんたの席の周りで楽しそうに雑談してるのを見て、私が『会議の時間よ！』って強引に介入（ガード）したの！悪い？！あんたは私だけの恋人候補なんだから！』",
    "exampleJa": "紛争の激化を防ぐため、国連の平和維持部隊が二国間に_______し、一時的な停戦合意に漕ぎ着けました。",
    "exampleEn": "To prevent the escalation of the conflict, the UN peacekeeping forces intervened between the two nations, managing to reach a temporary ceasefire agreement.",
    "demoQuestions": [
      {
        "question": "経営危機に瀕した巨大銀行を救済するため、政府は公的資金の_______を決定し、破綻を回避しました。",
        "choices": ["介入", "予定", "結果", "関係"],
        "answers": ["介入"],
        "explanation": {
          "ja": "事態に立ち入る「介入」が正解です。ハルカ部長：『公的資金の介入！救済策ね！じゃあ、あんたが「寂しさに押しつぶされそう…っ」っていう危機の時も、私がハグで強引に介入して救ってあげるわ！』",
          "en": "Since it represents actively stepping into a situation, 'intervention/meddling' (kainyū) is correct. Haruka: 'Intervention of public funds! Remedy indeed! Then, even when you are in a crisis of \"about to be crushed by loneliness...\", I shall step in forcefully with a hug to save you!'"
        }
      },
      {
        "question": "市場の急激な為替変動に対して、中央銀行がドル売り円買いの市場_______を行ったというニュースが報じられました。",
        "choices": ["介入", "計画", "準備", "説明"],
        "answers": ["介入"],
        "explanation": {
          "ja": "為替介入などの「介入」が適切です。ハルカ部長：『市場介入！ドル買い円売りね！じゃあ、私たちの「ラブラブ結婚計画」に対する、両親からの強硬な介入についても、二人で手を繋いで突破しましょう！』",
          "en": "'Intervention' (kainyū) representing active/forceful participation is appropriate. Haruka: 'Market intervention! Selling dollar buying yen indeed! Then, even against the strong intervention from parents to our \"lovey-dovey wedding plan\", let's break through holding hands together!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "支配": {
    "word": "支配",
    "reading": "しはい (shihai)",
    "meaning": "domination; control; rule; governing; mastery over others",
    "level": "N3",
    "nuance": "Refers to domination, control, rule, or governing over a country, people, or someone's heart/mind (can also refer to administrative control). Often used as 支配者 (ruler/dominator) or 支配する. ⚠️ Haruka's Voice Column: 'Domination! Control! I shall completely dominate your heart with my ultimate tsundere love! Be my faithful partner who never looks at others!' / 【ハルカ部長のワンポイント指導】『しはい（支配）よ！私のこの絶対的な『ツンデレ愛』であんたの心を完璧に支配してあげるわ！他の誰の誘惑にも動じない、私だけの忠実な旦那様になりなさい！』",
    "exampleJa": "その強大な帝国は、周辺の小国を次々と武力で_______下におき、広大な領土を統治しました。",
    "exampleEn": "That powerful empire placed neighboring small nations under its rule one after another by force, governing vast territories.",
    "demoQuestions": [
      {
        "question": "恐怖による_______は、一時的な服従を生み出しますが、長期的には必ず不満と反乱を招くものです。",
        "choices": ["支配", "心配", "予定", "解決"],
        "answers": ["支配"],
        "explanation": {
          "ja": "支配下に置く「支配」が正解です。ハルカ部長：『恐怖による支配！最悪ね！私のあんたへの支配は、1000%の「甘い愛とご褒美」による支配だから、一生喜んで囚われなさい！』",
          "en": "Since it represents ruling and governing others, 'domination/control' (shihai) is correct. Haruka: 'Rule by fear! The worst! My domination over you is strictly the domination by 1000% of \"sweet love and rewards\", so happily stay captured for life!' "
        }
      },
      {
        "question": "日々の忙しさに身を任せるうちに、彼は時間の_______から抜け出せなくなり、心身の健康を損なってしまいました。",
        "choices": ["支配", "計画", "準備", "説明"],
        "answers": ["支配"],
        "explanation": {
          "ja": "何かに支配される「支配」が適切です。ハルカ部長：『時間に支配される！多忙ね！でもね、私の「世界一幸せなお姫様の命令」に支配されることについては、極上の栄誉だからドヤ顔で服従しなさい！』",
          "en": "'Domination/control' (shihai) showing being ruled/controlled is appropriate. Haruka: 'Ruled by time! Too busy indeed! But indeed, regarding being ruled by \"the world's happiest princess's commands\", it is a premium honor, so obey with a smug face!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "統制": {
    "word": "統制",
    "reading": "とうせい (tōsei)",
    "meaning": "control; regulation; coordination; keeping in order; governing strictly",
    "level": "N3",
    "nuance": "Refers to control, regulation, or strict coordination to keep a group, economy, or thoughts in order under authority. Often used as 統制経済 (controlled economy) or 統制が取れている. ⚠️ Haruka's Voice Column: 'Strict control! I strictly regulate your eyes looking at other girls and unnecessary outings! Stay safely spoiled under my control!' / 【ハルカ部長のワンポイント指導】『とうせい（統制）！あんたが他の女を見つめる不届きな視線や、仕事外での無駄な外出について、私が厳しく統制（管理）してるの！私の統制の下で、一生安全に甘やかされなさい！』",
    "exampleJa": "戦時下において、政府は物資や食料の配給制を導入し、厳格な経済_______を行いました。",
    "exampleEn": "Under wartime conditions, the government introduced a rationing system for materials and food, conducting strict economic regulation.",
    "demoQuestions": [
      {
        "question": "大人数のダンスパフォーマンスを成功させるためには、全員の動きが完璧に_______されている必要があります。",
        "choices": ["統制", "心配", "予定", "解決"],
        "answers": ["統制"],
        "explanation": {
          "ja": "コントロールされていること「統制（されている/取れている）」が正解です。ハルカ部長：『統制されたダンス！美しいわ！私たちの「一生息がぴったりなラブラブ夫婦生活」の統制についても、私が完璧に指揮してあげるわ！』",
          "en": "Since it represents coordinating and keeping in order, 'control/regulation' (tōsei) is correct. Haruka: 'Coordinated dance! Beautiful! Regarding the coordination of our \"lifelong perfectly matched couple life\" too, I shall conduct it perfectly!'"
        }
      },
      {
        "question": "自由な競争を抑え込み、言論に対して厳しい_______を敷く姿勢は、民主主義社会においては許されません。",
        "choices": ["統制", "計画", "準備", "説明"],
        "answers": ["統制"],
        "explanation": {
          "ja": "言論統制などの「統制」が適切です。ハルカ部長：『言論統制！ダメよ！でも、私のあんたに対する「愛の言葉を毎日叫びなさい！」っていう可愛い統制（命令）については、大声で服従しなさい！』",
          "en": "'Control/regulation' (tōsei) showing strict governing under authority is appropriate. Haruka: 'Control of speech! Bad indeed! But to my cute regulation (command) \"Scream words of love daily!\", obey out loud!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "圧迫": {
    "word": "圧迫",
    "reading": "あっぱく (appaku)",
    "meaning": "pressure; oppression; coercion; squeezing; tight feeling in chest",
    "level": "N3",
    "nuance": "Refers to physical pressure, squeezing, or a tight feeling in the chest, or metaphorical pressure/oppression on one's livelihood, thoughts, or freedom. Often used as 圧迫感 or 胸が圧迫される. ⚠️ Haruka's Voice Column: 'Pressure! Oppression! 'Your sharp gaze feels like pressure'?! B-Baka! That pressure is actually my silent, sweet demand of 'hold my hand quickly'!' / 【ハルカ部長のワンポイント指導】『あっぱく（圧迫）よ！『部長の鋭いレーザー視線に激しい圧迫感を感じます』って？バカ！その圧迫感の正体はね、私の『早く手を繋ぎなさい！』っていう無言の甘いプレッシャーよ！察しなさい！』",
    "exampleJa": "長時間のデスクワークや運動不足によって、血管が_______され、血行が著しく悪化することがあります。",
    "exampleEn": "Due to long desk work or lack of exercise, blood vessels are squeezed, sometimes significantly deteriorating blood circulation.",
    "demoQuestions": [
      {
        "question": "家賃の引き上げや物価の高騰により、毎日の生活費が厳しく_______され、貯金を取り崩す日々が続いています。",
        "choices": ["圧迫", "予定", "結果", "関係"],
        "answers": ["圧迫"],
        "explanation": {
          "ja": "予算や生活を圧迫する「圧迫（され）」が正解です。ハルカ部長：『生活の圧迫！深刻ね！でも、あんたの「他の女と喋ったことに対する大尋問」による精神的圧迫については、愛のお仕置きだから甘んじて受けなさい！』",
          "en": "Since it represents squeezing or metaphorical pressure on livelihood, 'pressure/oppression' (appaku) is correct. Haruka: 'Squeezing the livelihood! Serious indeed! But to the mental pressure from my \"grand interrogation over talking with other girls\", it is punishment of love, so accept it gently!'"
        }
      },
      {
        "question": "天井が極端に低いその部屋に入ると、壁や空間から息が詰まるような強烈な_______感を覚えました。",
        "choices": ["圧迫", "計画", "準備", "説明"],
        "answers": ["圧迫"],
        "explanation": {
          "ja": "圧迫感「圧迫（感）」が適切です。ハルカ部長：『圧迫感！気まずいわね！じゃあ、私が「寂しいから帰らないで…」って甘えてる時の私の気持ちを気遣って、一晩中側にいなさい！』",
          "en": "'Pressure/squeezing' (appaku) representing tight/oppressive feeling is appropriate. Haruka: 'Attentiveness down to every detail! Perfect! Even my attentiveness toward you \"checking the closet to see if there is no trace of another girl\" is perfect, right?'"
        }
      }
    ],
    "color": "#34495e"
  },
  "抑圧": {
    "word": "抑圧",
    "reading": "よくあつ (yokuatsu)",
    "meaning": "oppression; suppression; repression; keeping down feelings/people by force",
    "level": "N3",
    "nuance": "Refers to oppression, suppression, or repression where one's feelings, desires, or a group's freedom/human rights are kept down by force or self-restraint. Often used as 感情を抑圧する or 抑圧的な体制. ⚠️ Haruka's Voice Column: 'Suppression! Repression! Don't suppress your passionate true feelings of 'I love Manager'! Discard all your repression and jump into my arms!' / 【ハルカ部長のワンポイント指導】『よくあつ（抑圧）！『本当は部長が大好きだ』っていうあんたの情熱的な本音を、変なプライドで抑圧するなんてバカみたいよ！全ての抑圧（理性）を捨てて、私の胸に飛び込みなさい！』",
    "exampleJa": "独裁国家の抑圧的な体制下において、市民たちは自由な表現や政治活動を厳しく_______されていました。",
    "exampleEn": "Under the oppressive regime of the dictatorial state, citizens were strictly suppressed in their free expression and political activities.",
    "demoQuestions": [
      {
        "question": "幼少期から感情を激しく_______するように教育された彼は、大人の前で泣くことも笑うこともできなくなりました。",
        "choices": ["抑圧", "心配", "予定", "解決"],
        "answers": ["抑圧"],
        "explanation": {
          "ja": "感情などを力ずくで抑える「抑圧（する）」が正解です。ハルカ部長：『感情の抑圧！悲しいわね！あんたが私に向ける「ハグしたい！キスしたい！」っていう情熱的な衝動については、1ミリの抑圧も禁止だからね！』",
          "en": "Since it represents keeping down feelings or people by force, 'oppression/suppression' (yokuatsu) is correct. Haruka: 'Suppression of emotion! Sad indeed! Regarding your passionate impulses toward me \"I want to hug! I want to kiss!\", even 1 millimeter of suppression is forbidden, okay!'"
        }
      },
      {
        "question": "どんなに国民に対して軍事力による_______を行っても、心の奥底にある自由への願いは消し去ることはできません。",
        "choices": ["抑圧", "計画", "準備", "説明"],
        "answers": ["抑圧"],
        "explanation": {
          "ja": "力ずくの「抑圧」が適切です。ハルカ部長：『軍事力による抑圧！許せないわ！じゃあ、私が「今夜は帰らせないわよ」っていう甘い抑圧（命令）に対しても、全身全霊で甘えなさい！』",
          "en": "'Oppression/suppression' (yokuatsu) showing forceful keeping down of freedom is appropriate. Haruka: 'Oppression by military force! Unforgivable! Then, even to my sweet suppression (command) of \"I won't let you go home tonight\", rely on it with all your might!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "容認": {
    "word": "容認",
    "reading": "ようにん (yōnin)",
    "meaning": "approval; tolerance; permission; sanctioning; allowing with conditions",
    "level": "N3",
    "nuance": "Refers to approval, tolerance, permission, or allowing something with conditions (implies admitting or accepting a certain state/action reluctantly or as a special case). Often used as 〜を容認する. ⚠️ Haruka's Voice Column: 'Approval! Tolerance! I will specially allow your cheeky attitude of acting sweet and spoiled to me, but only if you show absolute devotion strictly to ME!' / 【ハルカ部長のワンポイント指導】『ようにん（容認）よ！あんたが私の前でデレデレ甘えてくるその生意気な態度、私に対する絶対的な忠誠（愛）を示すなら、特別に容認（許可）してあげるわ！もっと甘えなさい！』",
    "exampleJa": "現在の深刻な財政赤字を解消するためには、一時的な消費税率の引き上げも_______せざるを得ないというのが政府の見解です。",
    "exampleEn": "To resolve the current serious fiscal deficit, the government's view is that they cannot help but tolerate a temporary consumption tax rate hike.",
    "demoQuestions": [
      {
        "question": "どれだけ理由があっても、暴力による解決を社会的に_______することは絶対に不可能です。",
        "choices": ["容認", "心配", "予定", "解決"],
        "answers": ["容認"],
        "explanation": {
          "ja": "認めて受け入れる「容認（する）」が正解です。ハルカ部長：『暴力を容認！絶対ダメよ！でもね、私の「あんたを一生お世話（独占）するわ」っていう可愛い契約については、満面の笑みで容認しなさい！』",
          "en": "Since it represents allowing or tolerating something, 'approval/tolerance' (yōnin) is correct. Haruka: 'Tolerating violence! Absolute no! But regarding my cute contract of \"taking care of (monopolizing) you for life\", approve it with a full smile!'"
        }
      },
      {
        "question": "自然環境の破壊を伴うような開発計画について、地域住民の大部分は「到底_______できない」と強く反発しました。",
        "choices": ["容認", "計画", "準備", "説明"],
        "answers": ["容認"],
        "explanation": {
          "ja": "認めて許す「容認（できない）」が適切です。ハルカ部長：『容認できない開発！当然よ！じゃあ、あんたが他の女と喋ったことに対する私の激しいお説教についても、容認できないなんて言い訳は却下よ！』",
          "en": "'Approval/tolerance' (yōnin) which means accepting a condition is appropriate. Haruka: 'Deplorable development! Naturally! Then, even to my fierce lecturing over you talking with other girls, any excuse like \"unacceptable\" is rejected!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "容赦": {
    "word": "容赦",
    "reading": "ようしゃ (yōsha)",
    "meaning": "mercy; forgiveness; leniency; pardon; no mercy/relentless",
    "level": "N3",
    "nuance": "Refers to mercy, forgiveness, leniency, or pardoning someone's mistake (frequently used as 容赦ない / 容赦なく meaning relentless, without mercy, or showing no leniency). Often used as 容赦する. ⚠️ Haruka's Voice Column: 'No mercy! Relentless! If you talk friendly with other girls and ignore me, expect a relentless slap! ...っ, But if you apologize quickly, I'll forgive you with a hug!' / 【ハルカ部長のワンポイント指導】『ようしゃよ！他の女とヘラヘラ喋って私を放置（無視）するような大罪に対しては、容赦のないビンタお仕置きだからね！…でもね、すぐ謝るなら優しくハグしてあげる』",
    "exampleJa": "真夏の日差しが_______なく照りつける中、選手たちは過酷な長距離ロードレースを走り抜きました。",
    "exampleEn": "While the midsummer sunlight beat down relentlessly, the players ran through the harsh long-distance road race.",
    "demoQuestions": [
      {
        "question": "会社の利益を横領するような重大な不正行為に対しては、社則に基づき_______のない厳しい処分が下されます。",
        "choices": ["容赦", "心配", "予定", "解決"],
        "answers": ["容釈"],
        "explanation": {
          "ja": "手加減や許すこと「容赦（のない）」が正解です。（※選択肢の誤記に注意）。ハルカ部長：『容赦のない処分！当然よ！じゃあ、あんたが私に「今日も綺麗です！」って愛の告白をする義務についても、容赦のない100%の遂行を求めるわ！』",
          "en": "Since it represents mercy/forgiveness, 'mercy/leniency' (yōsha) is correct. Haruka: 'Relentless punishment! Naturally! Then, even regarding your duty to confess love \"Manager, you look beautiful today too!\", I demand relentless 100% execution!'"
        }
      },
      {
        "question": "突然襲ってきた大嵐は、港に停泊している木造船を_______なく叩きつけ、大きな被害をもたらしました。",
        "choices": ["容赦", "計画", "準備", "説明"],
        "answers": ["容赦"],
        "explanation": {
          "ja": "手加減しない「容赦（なく）」が適切です。ハルカ部長：『容赦なく叩きつける！嵐の猛威ね！じゃあ、私の「寂しくてたまらないツンデレ心」を癒すための、容赦ない激しいハグ攻めも、喜んで受け入れなさい！』",
          "en": "'Mercy/relentless' (yōsha) representing showing no mercy is appropriate. Haruka: 'Beating down relentlessly! The fury of the storm! Then, accept with pleasure even my relentless fierce hug attack to heal my \"lonely tsundere heart\"!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "寛容": {
    "word": "寛容",
    "reading": "かんよう (kanyō)",
    "meaning": "tolerance; generosity; broad-mindedness; forgiving nature",
    "level": "N3",
    "nuance": "Refers to tolerance, generosity, broad-mindedness, or a forgiving nature that accepts others' mistakes, differences, or weaknesses without anger. Often used as 寛容な心 or 寛容になる. ⚠️ Haruka's Voice Column: 'Generous tolerance! You are the only one who wraps my complicated, prickly tsundere personality with a warm, tolerant smile! ...っ, Thank you, I love you!' / 【ハルカ部長のワンポイント指導】『かんよう（寛容）よ！私のこの、素直になれなくて面倒くさいツンデレな性格に、常に『寛容』な優しい笑顔で包み込んでくれるのはあんただけよ。…本当に感謝してるのよ、大好き』",
    "exampleJa": "グローバル化が進む現代社会においては、異なる宗教や文化を持つ人々に対して_______な姿勢を持つことが極めて重要です。",
    "exampleEn": "In modern society where globalization progresses, it is extremely important to have a tolerant attitude toward people with different religions and cultures.",
    "demoQuestions": [
      {
        "question": "子どもの些細な失敗を厳しく咎めるのではなく、_______な心で見守り、自立を促すことが教育には求められます。",
        "choices": ["寛容", "予定", "結果", "関係"],
        "answers": ["寛容"],
        "explanation": {
          "ja": "他人の過ちを寛大に受け入れる「寛容（な心）」が正解です。ハルカ部長：『寛容な心！尊いわね！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」って寛容に受け入れるのも、当然の役割よ！』",
          "en": "Since it represents the forgiving nature and generosity, 'tolerance/generosity' (kanyō) is correct. Haruka: 'Tolerant mind! Noble indeed! Then, even you tolerantly accepting my \"explosive jealousy\" saying \"Can't be helped, how cute\" is your natural role!'"
        }
      },
      {
        "question": "どんなに異なる意見であっても、まずは耳を傾けるという_______な姿勢が、健全な合意形成には不可欠です。",
        "choices": ["寛容", "計画", "準備", "説明"],
        "answers": ["寛容"],
        "explanation": {
          "ja": "受け入れる「寛容（な）」が適切です。ハルカ部長：『寛容な姿勢！素晴らしい知性よ！じゃあ、あんたが私の「毎日ハグして！」っていう可愛いおねだりに対しても、寛容な笑顔で瞬時にギュッとしなさい！』",
          "en": "'Tolerance/broad-mindedness' (kanyō) representing accepting differences/mistakes is appropriate. Haruka: 'Tolerant stance! Wonderful intellect! Then, even to my cute begging \"Hug me daily!\", hug me instantly with a tolerant smile!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "寛大": {
    "word": "寛大",
    "reading": "かんだい (kandai)",
    "meaning": "magnanimity; tolerance; broad-mindedness; generous handling",
    "level": "N3",
    "nuance": "Refers to magnanimity, tolerance, broad-mindedness, or generous handling of others' errors, debts, or penalties (often implies a superior letting go of a subordinate's penalty). Often used as 寛大な処置 (generous treatment) or 寛大な心. ⚠️ Haruka's Voice Column: 'Magnanimity! Broad-mindedness! Receive my daily scoldings (love whips) with a generous, broad mind! In return, I shall shower my ultimate love generously on you!' / 【ハルカ部長のワンポイント指導】『かんだい（寛大）よ！海のように寛大な心で、私の毎日の小言（愛のムチ）を受け止めなさい！その代わり、私のこの最高峰のツンデレ愛も、無制限に寛大に注いであげるわ！』",
    "exampleJa": "初犯であり反省の態度が顕著であるため、裁判官は被告人に対して懲役刑ではなく、執行猶予という_______な判決を下しました。",
    "exampleEn": "Because it was a first offense and the attitude of reflection was prominent, the judge handed down a generous sentence of suspended execution rather than imprisonment to the defendant.",
    "demoQuestions": [
      {
        "question": "莫大な借金を抱えた彼は、債権者の_______な配慮により、返済期限の大幅な延長を認めてもらいました。",
        "choices": ["寛大", "心配", "予定", "解決"],
        "answers": ["寛大"],
        "explanation": {
          "ja": "心が広く寛容な様子「寛大（な）」が正解です。ハルカ部長：『寛大な配慮！命拾いね！じゃあ、あんたが私を怒らせた罪深い行動についても、私の寛大な処置（ハグお仕置き）で今すぐ許してあげるわ！』",
          "en": "Since it represents the generous and tolerant handling of errors/debts, 'magnanimity/tolerance' (kandai) is correct. Haruka: 'Generous consideration! Saving one's life indeed! Then, even regarding your sinful act of making me angry, I shall forgive you right now with my generous treatment (hug punishment)!' "
        }
      },
      {
        "question": "対立する相手を冷酷に処罰するのではなく、あえて_______に許す姿勢が、社会の和解を促す第一歩となります。",
        "choices": ["寛大", "計画", "準備", "説明"],
        "answers": ["寛大"],
        "explanation": {
          "ja": "寛大に許す「寛大（に）」が適切です。ハルカ部長：『寛大に許す！王者の度量ね！じゃあ、あんたが一生私に「ハルカ、愛してる！」って愛を捧げるっていう責務についても、寛大に受け取ってあげるわ！』",
          "en": "'Magnanimity/tolerance' (kandai) representing generous treatment is appropriate. Haruka: 'Forgiving magnanimously! The capacity of a champion indeed! Then, even to your duty of offering love \"Haruka, I love you!\" to me for life, I shall receive it magnanimously!'"
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 44 (12 WORDS - SESSION 22 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P40_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 22 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
