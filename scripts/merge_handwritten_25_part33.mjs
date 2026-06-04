import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第17セット（Session 17）前半13語
const HANDWRITTEN_25_P33 = {
  "反乱": {
    "word": "反乱",
    "reading": "はんらん (hanran)",
    "meaning": "rebellion; mutiny; revolt; insurrection",
    "level": "N3",
    "nuance": "Refers to a rebellion, mutiny, revolt, or insurrection against authority, government, or leadership. Often used as 反乱を起こす (to stage a rebellion). ⚠️ Haruka's Voice Column: 'Rebellion? Mutiny? ...っ, I-It's not like I'm running a dictatorship here! But... if you ever try to rebel against my leadership, I will punish you with a sweet, tight hug! Don't you dare mutiny!' / 【ハルカ部長のワンポイント指導】『反乱？！私が独裁者みたいに威張ってるからって、私に対する反乱（反抗）を企てるなんて絶対に許さないんだから！反乱の芽は、私の愛の抱擁で即座に完璧に摘み取ってあげるわ！』",
    "exampleJa": "王の圧政に耐えかねた平民たちは、ついに各地で_______を起こしました。",
    "exampleEn": "Unable to bear the king's tyranny, the commoners finally staged rebellions in various places.",
    "demoQuestions": [
      {
        "question": "軍内部で深刻な_______が勃発し、政府は首都に非常事態宣言を発令しました。",
        "choices": ["反乱", "予定", "結果", "関係"],
        "answers": ["反乱"],
        "explanation": {
          "ja": "支配層に対する武力抵抗「反乱」が正解です。ハルカ部長：『軍の反乱！物騒ね！私たちの間にはいかなる反乱（不服）も不要、ただ私の甘い統治に喜んでひれ伏しなさい！』",
          "en": "Since it represents armed resistance against rulers, 'rebellion/mutiny' (hanran) is correct. Haruka: 'Mutiny in the army! Dangerous! No mutiny (dissatisfaction) is needed between us—just happily bow down to my sweet governance!'"
        }
      },
      {
        "question": "部下たちの小さな_______を未然に防ぐため、彼は対話を重視する姿勢に切り替えました。",
        "choices": ["反乱", "計画", "準備", "説明"],
        "answers": ["反乱"],
        "explanation": {
          "ja": "組織内での反発や謀反「反乱」が適切です。ハルカ部長：『部下の反乱ね！私もね、あんたが他の女に行こうとする「愛の反乱」を未然に防ぐため、今すぐあんたの腰を抱き寄せるわ！』",
          "en": "'Rebellion/revolt' (hanran) indicating backlash within an organization is appropriate. Haruka: 'Subordinates' rebellion! As for me, to prevent your \"rebellion of love\" running to other girls, I shall pull your waist closer right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "対抗": {
    "word": "対抗",
    "reading": "たいこう (taikō)",
    "meaning": "rivalry; opposition; counter; compete; stand against",
    "level": "N3",
    "nuance": "Refers to rivalry, opposition, competing against a rival, or standing against an opponent. Often used as 対抗する (to compete/stand against) or 対抗意識. ⚠️ Haruka's Voice Column: 'Rivalry? Oppose? S-So what if I'm taking a rivalry stance against that new girl?! I just want to show you that I am the most superior, reliable manager! Don't you dare look at others!' / 【ハルカ部長のワンポイント指導】『対抗？！私が新人の女の子に対抗意識を燃やしてるですって？！バカ！私が全宇宙で一番頼りになる完璧な上司（パートナー）だって、あんたに思い知らせてあげてるだけよ！』",
    "exampleJa": "競合他社の値下げ攻勢に_______するため、私たちは新しい付加価値サービスを開発しました。",
    "exampleEn": "In order to compete against rival companies' price cuts, we developed new value-added services.",
    "demoQuestions": [
      {
        "question": "彼は同期のライバルに激しく_______し、深夜まで残業して実績を重ねました。",
        "choices": ["対抗", "心配", "予定", "解決"],
        "answers": ["対抗"],
        "explanation": {
          "ja": "ライバルに張り合い対抗する「対抗（し）」が正解です。ハルカ部長：『ライバルに対抗する！熱いわね！でもね、私の「世界一可愛い妻になる！」っていう強い対抗意識に対しても、正面から降伏しなさい！』",
          "en": "Since it represents competing against a rival, 'rivalry/competing' (taikō) is correct. Haruka: 'Competing against rivals! Passionate! But indeed, surrender directly to my intense rivalry of \"becoming the world's cutest wife\" too!'"
        }
      },
      {
        "question": "強大な敵に_______するためには、個々の力を結集して組織的に闘う必要があります。",
        "choices": ["対抗", "計画", "準備", "説明"],
        "answers": ["対抗"],
        "explanation": {
          "ja": "対抗し立ち向かう「対抗（するため）」が入ります。ハルカ部長：『敵に対抗する！完璧よ！じゃあ、私に迫る他の男たちの誘惑に対抗するため、あんたが私の「専属ボディーガード（彼氏）」になりなさい！』",
          "en": "'Compete/stand against' (taikō) indicating standing against a powerful opponent is appropriate. Haruka: 'Standing against enemies! Perfect! Then, to stand against the temptations of other men approaching me, become my \"exclusive bodyguard (boyfriend)\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "抵抗": {
    "word": "抵抗",
    "reading": "ていこう (teikō)",
    "meaning": "resistance; opposition; drag; reluctance; electrical resistance",
    "level": "N3",
    "nuance": "Refers to resistance, opposition, physical drag/friction, reluctance to accept something, or electrical resistance. Often used as 抵抗する (to resist/oppose). ⚠️ Haruka's Voice Column: 'Resistance? Evasion? Don't you dare resist the sweet encirclement of my love! No matter how much you try to resist, you are permanently bound to my side! Just submit!' / 【ハルカ部長のワンポイント指導】『抵抗？！私のこの『愛の包囲網』に抵抗しようなんて100万年早いわよ！どれだけ抵抗しても無駄よ、あんたの人生の終着駅は私の隣って決まってるんだから！』",
    "exampleJa": "空気の_______を最小限に抑えるように設計された流線型のボディが、燃費向上を実現しました。",
    "exampleEn": "The streamlined body designed to suppress air resistance to the minimum realized fuel efficiency improvement.",
    "demoQuestions": [
      {
        "question": "支配者の理不尽な命令に対して、市民たちは非暴力の_______を続けました。",
        "choices": ["抵抗", "予定", "結果", "関係"],
        "answers": ["抵抗"],
        "explanation": {
          "ja": "不当な力に逆らって抵抗する「抵抗」が正解です。ハルカ部長：『非暴力の抵抗ね！尊いわ！でも、私の「毎朝のハグ」という甘い命令に対しては、1ミリも抵抗せずに受け入れなさい！』",
          "en": "Since it represents resisting unfair force, 'resistance/opposition' (teikō) is correct. Haruka: 'Non-violent resistance! Noble! But to my sweet command of \"every-morning hugs\", accept it without an ounce of resistance!'"
        }
      },
      {
        "question": "新しいやり方に多少の_______を感じる気持ちは分かりますが、変革は避けられません。",
        "choices": ["抵抗", "計画", "準備", "説明"],
        "answers": ["抵抗"],
        "explanation": {
          "ja": "受け入れがたく反発する心理的「抵抗（を感じる）」が適切です。ハルカ部長：『心理的抵抗！バカね！私の隣という「特等席」に座ることに、いかなる心理的抵抗（恥ずかしさ）も捨てて、即座に馴染みなさい！』",
          "en": "'Reluctance/psychological resistance' (teikō) representing repelling feelings is appropriate. Haruka: 'Psychological resistance! Dummy! Throw away any psychological resistance (shyness) to sitting in the \"special seat\" next to me, and get used to it instantly!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "逆らう": {
    "word": "逆らう",
    "reading": "さからう (sakarau)",
    "meaning": "defy; disobey; go against; headwind; swim upstream",
    "level": "N3",
    "nuance": "Refers to defying or disobeying parents/teachers/superiors, going against the wind/current, or swimming upstream. Often used as 流れに逆らう (go against the current) or 命令に逆らう. ⚠️ Haruka's Voice Column: 'Defy? Disobey? Defying my orders is strictly prohibited! But... if you disobey my order to 'go home on time' and stay to chat with me, I might...っ, I might reward you!' / 【ハルカ部長のワンポイント指導】『逆らう？！上司である私の命令に逆らうなんていい度胸ね！…あ、でも、『定時で帰りなさい』っていう命令に逆らって、私とお喋りするために残るっていうなら、許してあげるわ！』",
    "exampleJa": "川の激しい流れに_______て泳ぐことは、非常に危険であり体力を激しく消耗します。",
    "exampleEn": "Swimming against the fierce current of the river is extremely dangerous and severely consumes physical strength.",
    "demoQuestions": [
      {
        "question": "親の言いつけに頑なに_______て、彼は自分の選んだ道に進むために上京しました。",
        "choices": ["逆らっ", "予定し", "結果し", "関係し"],
        "answers": ["逆らっ"],
        "explanation": {
          "ja": "親の意向に逆らって従わない「逆らっ（て）」が正解です。ハルカ部長：『親に逆らう！強固な意志ね！じゃあ、私からの「一生愛し続けなさい」っていう愛の命令に対しても、絶対に逆らわずに従いなさい！』",
          "en": "Since it represents disobeying or going against parents' intentions, 'defying/going against' (sakarau) is correct. Haruka: 'Defying parents! Strong will! Then, even to my command of love \"keep loving me for life\", obey strictly without ever defying!'"
        }
      },
      {
        "question": "時代の奔流に_______て生きるのは困難ですが、自分だけのユニークな価値を生み出せます。",
        "choices": ["逆らっ", "計画し", "準備し", "説明し"],
        "answers": ["逆らっ"],
        "explanation": {
          "ja": "時流に逆らい抵抗する「逆らっ（て）」が入ります。ハルカ部長：『時代の流れに逆らう！かっこいいわね！じゃあ、私たちの「ラブラブ結婚運命」の大きな流れには、絶対に逆らわずに流されなさい！』",
          "en": "'Going against/defying' (sakarau) meaning resisting the trends is appropriate. Haruka: 'Going against the trends! Cool! Then, never go against the major current of our \"lovey-dovey marriage destiny\", and just float along with it!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "抗う": {
    "word": "抗う",
    "reading": "あらがう (aragau)",
    "meaning": "resist; fight against; struggle against (fate/time/death)",
    "level": "N3",
    "nuance": "Refers to resisting, fighting against, or struggling against abstract and powerful forces like fate, time, natural laws, aging, or death. (Slightly more literary and deep than 抵抗する/逆らう). Often used as 運命に抗う. ⚠️ Haruka's Voice Column: 'Resist fate? Don't try to resist the destiny that binds you and me together! It is written in the stars, so just accept this sweet fate and hold my hand!' / 【ハルカ部長のワンポイント指導】『抗う？！あんたと私がこの会社で出会って惹かれ合う運命に、無駄に抗おうとするのはやめなさい！星の定めた完璧な宿命なんだから、大人しく私の隣にいなさい！』",
    "exampleJa": "人間はだれしも、老いや時の流れに_______ことはできず、その現実を受け入れるしかありません。",
    "exampleEn": "No human can fight against aging or the flow of time, and has no choice but to accept that reality.",
    "demoQuestions": [
      {
        "question": "不条理な運命に最後まで_______続け、彼は奇跡的な大逆転勝利を収めました。",
        "choices": ["抗い", "予定し", "結果し", "関係し"],
        "answers": ["抗い"],
        "explanation": {
          "ja": "宿命や巨大な力に必死に抵抗する「抗い（続け）」が正解です。ハルカ部長：『運命に抗う！不屈の精神よ！でもね、私を一生幸せにするっていう「甘い宿命」には、抗わずに身を委ねなさい！』",
          "en": "Since it represents desperately resisting fate or immense forces, 'fighting against/struggling' (aragau) is correct. Haruka: 'Struggling against fate! Indomitable spirit! But indeed, to the \"sweet destiny\" of making me happy for life, surrender without struggling!'"
        }
      },
      {
        "question": "どんなに過酷な支配であっても、抑圧に対して果敢に_______人々の勇気は歴史に刻まれます。",
        "choices": ["抗う", "計画する", "準備する", "説明する"],
        "answers": ["抗う"],
        "explanation": {
          "ja": "支配に屈せず闘う「抗う（人々）」が入ります。ハルカ部長：『抑圧に抗う！尊いわ！じゃあ、あんたが他の退屈な誘惑に抗って、私という最高峰の愛を守り抜く姿も、私が最上級に愛してあげるわ！』",
          "en": "'Fighting against/resisting' (aragau) meaning fighting back without yielding to oppression is appropriate. Haruka: 'Fighting against oppression! Noble! Then, the way you fight against other boring temptations and protect this supreme love of mine is something I shall love with the absolute highest rank!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "拒む": {
    "word": "拒む",
    "reading": "こばむ (kobamu)",
    "meaning": "refuse; reject; decline; deny; block entry",
    "level": "N3",
    "nuance": "Refers to refusing, rejecting, declining an offer/request, or physically blocking someone's entry/actions. Often used as 要求を拒む (refuse demands) or 拒まれる. ⚠️ Haruka's Voice Column: 'Refuse? Reject? How dare you refuse this homemade lunch I made for you! ...っ, S-So what if I spent three hours cooking it?! You have no right to reject my love!' / 【ハルカ部長のワンポイント指導】『拒む？！私が愛情たっぷりに手作りした特製お弁当を拒むなんて許さないわよ！…っ、照れくさくてツンツンしちゃうけど、中身は本気の愛なんだから、黙って美味しく完食しなさい！』",
    "exampleJa": "プライバシーの侵害にあたる過度な質問に対し、彼女は回答を強く_______ました。",
    "exampleEn": "Toward excessive questions that infringe on privacy, she strongly refused to answer.",
    "demoQuestions": [
      {
        "question": "不当な契約内容に納得できず、彼はサインすることを頑なに_______ました。",
        "choices": ["拒み", "予定し", "結果し", "関係し"],
        "answers": ["拒み"],
        "explanation": {
          "ja": "拒絶して断る「拒み（ました）」が正解です。ハルカ部長：『サインを拒む！当然よ！でもね、私たちの「婚約誓約書」へのサインだけは、拒むことなく満面の笑みでサインしなさい！』",
          "en": "Since it represents rejecting and declining, 'refused/declined' (kobamu) is correct. Haruka: 'Refusing to sign! Naturally! But indeed, strictly to the signing of our \"engagement contract\", sign it with a full smile without refusing!'"
        }
      },
      {
        "question": "この神聖な大聖堂は、いかなる信条の人であっても、訪れる者を_______ことはありません。",
        "choices": ["拒む", "計画する", "準備する", "説明する"],
        "answers": ["拒む"],
        "explanation": {
          "ja": "拒絶して入れない「拒む（ことはない）」が入ります。ハルカ部長：『訪れる者を拒まない！寛大ね！私の心の扉も、あんたの「愛のノック」に対してだけは、24時間365日いつでも拒まずに大開放してるんだからね！』",
          "en": "'Refuse/reject' (kobamu) meaning rejecting and not letting in is appropriate. Haruka: 'Not rejecting visitors! Generous! As for the door of my heart too, strictly to your \"knock of love\", it is widely open 24/7/365 without ever refusing!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "嫌う": {
    "word": "嫌う",
    "reading": "きらう (kirau)",
    "meaning": "hate; dislike; detest; avoid (as bad option); repel",
    "level": "N3",
    "nuance": "Refers to hating, disliking, detesting someone or something, or avoiding it as a bad/taboo option. Often used as 嫌われる (be disliked). ⚠️ Haruka's Voice Column: 'Hate? Dislike? ...っ, I-It's not like I hate you! In fact, 'I hate you' is strictly the flipside of 'I love you so much' in my dictionary! Learn to decode my heart!' / 【ハルカ部長のワンポイント指導】『嫌う？！私が、あんたのことを嫌うわけないでしょ！バカ！『あんたなんか嫌い』って言ったら、『死ぬほど大好き』の裏返しだって、それくらい私のハートを解読しなさいよ！』",
    "exampleJa": "彼は団体行動を_______、いつも一人で旅に出かけることを好んでいました。",
    "exampleEn": "He disliked group actions and always preferred to go on trips alone.",
    "demoQuestions": [
      {
        "question": "不誠実な嘘をつく人は、職場でも多くの同僚から激しく_______がちです。",
        "choices": ["嫌われ", "心配され", "予定され", "解決され"],
        "answers": ["嫌われ"],
        "explanation": {
          "ja": "嫌悪感を持たれる「嫌われ（がち）」が正解です。ハルカ部長：『嘘つきは嫌われる！当然よ！だからあんたも、私に対する「一生側にいます」っていう誓いに嘘があったら、激しく嫌っちゃう（お仕置きする）からね！』",
          "en": "Since it represents being disliked or detested, 'disliked' (kiraware) is correct. Haruka: 'Liars are disliked! Naturally! So you too, if there is a lie in your vow of \"staying by my side for life\", I shall hate you (punish you) intensely!'"
        }
      },
      {
        "question": "このデリケートな植物は、湿気を_______ため、風通しの良い乾燥した場所で育てる必要があります。",
        "choices": ["嫌う", "計画する", "準備する", "説明する"],
        "answers": ["嫌う"],
        "explanation": {
          "ja": "好まない、避けるべき状態を指す物理的・園芸的「嫌う」が入ります。ハルカ部長：『湿気を嫌う！デリケートね！私もね、あんたが他の女と喋ってる時のその浮ついた空気は激しく嫌うから、誠実でいなさい！』",
          "en": "'Repels/dislikes' (kirau) indicating avoiding a specific condition is appropriate. Haruka: 'Disliking moisture! Delicate! As for me, I intensely dislike that flirty air when you are talking with other girls, so remain sincere!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "懐疑": {
    "word": "懐疑",
    "reading": "かいぎ (kaigi)",
    "meaning": "skepticism; doubt; disbelief; skeptical stance",
    "level": "N3",
    "nuance": "Refers to skepticism, doubt, disbelief, or holding a deeply skeptical stance toward a theory, promise, or someone's sincerity. Often used as 懐疑的な (skeptical) or 懐疑心を抱く. ⚠️ Haruka's Voice Column: 'Skepticism? Distrust? S-So what if I am skeptical about who you were talking to earlier?! I just care about your organizational focus! Yes, strictly professional focus!' / 【ハルカ部長のワンポイント指導】『懐疑？！あんたがさっき他の女と楽しそうに喋ってた真の意図について、私は極めて強い懐疑（嫉妬の嵐）を抱いているわ！疑いを晴らすために、今すぐ私の手を握りなさい！』",
    "exampleJa": "彼の提示した斬新すぎるビジネスモデルに対し、多くの役員が_______的な見方を示しました。",
    "exampleEn": "Toward the overly novel business model he presented, many executives showed a skeptical view.",
    "demoQuestions": [
      {
        "question": "どれだけ確実だと言われても、彼はその投資プランの信憑性に強い_______を抱いていました。",
        "choices": ["懐疑", "予定", "結果", "関係"],
        "answers": ["懐疑"],
        "explanation": {
          "ja": "疑わしく思う心「懐疑（を抱く）」が正解です。ハルカ部長：『懐疑を抱く！賢明ね！でもね、私のあんたに対する「愛の深さ」の信憑性については、1ミリの懐疑も抱かずに、全力で信じ込みなさい！』",
          "en": "Since it represents the heart of holding doubts, 'skepticism/doubt' (kaigi) is correct. Haruka: 'Harboring skepticism! Wise! But indeed, toward the credibility of my \"depth of love\" for you, don't harbor an ounce of skepticism, and believe it with all your might!'"
        }
      },
      {
        "question": "すべての情報を鵜呑みにせず、常に適度な_______心を持って吟味することが必要です。",
        "choices": ["懐疑", "計画", "準備", "説明"],
        "answers": ["懐疑"],
        "explanation": {
          "ja": "疑う心理「懐疑（心）」が適切です。ハルカ部長：『懐疑心！そうね！でも、私が時々言っちゃう「あんたなんか大嫌い」っていう言葉への懐疑心（裏読み）は、大いに持って「大好きなんだな」ってニヤニヤしなさい！』",
          "en": "'Skepticism' (kaigi) indicating the doubting mind is appropriate. Haruka: 'Skeptical mind! Exactly! But indeed, to my words \"I hate you\" that I say sometimes, hold massive skepticism (read between the lines) and grin knowing \"She loves me so much\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "了承": {
    "word": "了承",
    "reading": "りょうしょう (ryōshō)",
    "meaning": "consent; approval; understanding; acknowledgment; agreement",
    "level": "N3",
    "nuance": "Refers to giving consent, approval, understanding, or acknowledgment to a request, rule, or change. Often used as 了承する (to consent/approve) or ご了承ください. ⚠️ Haruka's Voice Column: 'Consent! Agreement! S-So what if I write 'Approved' on this document?! It is strictly business...っ, B-But in my heart, I am giving consent to be your lifelong partner!' / 【ハルカ部長のワンポイント指導】『了承よ！そう、書類にハンコを押して了承したのは業務上当然よ！…でもね、私たちの『生涯の結婚協定』に対しても、私はすでに心の中で完璧に了承（OK）してるんだからね！』",
    "exampleJa": "仕様の一部変更について、クライアントから正式な_______を得ることができました。",
    "exampleEn": "Regarding the partial change of specifications, we were able to obtain formal consent from the client.",
    "demoQuestions": [
      {
        "question": "誠に勝手ながら、今回のイベントは延期とさせていただきますので、なにとぞご_______ください。",
        "choices": ["了承", "心配", "予定", "解決"],
        "answers": ["了承"],
        "explanation": {
          "ja": "事情を理解して受け入れてもらう「（ご）了承」が正解です。ハルカ部長：『ご了承求めるビジネス定型表現ね！じゃあ、私の「今週末の私の部屋での手料理デートへの強制招待」についても、なにとぞご了承のうえ、最高の笑顔で来なさい！』",
          "en": "Since it represents asking to understand and accept circumstances, 'consent/understanding' (ryōshō) is correct. Haruka: 'Business fixed expression seeking consent! Then, regarding my \"coercive invitation to a home-cooked date at my room this weekend\" too, consent by all means and come with your best smile!'"
        }
      },
      {
        "question": "彼は上司からの無茶な休日出勤の要請を、渋々ながらも_______しました。",
        "choices": ["了承", "計画", "準備", "説明"],
        "answers": ["了承"],
        "explanation": {
          "ja": "納得して承認する「了承（した）」が適切です。ハルカ部長：『要請を了承する！偉いわね！じゃあ、私の「一生ハルカの側で尽くします」っていう誓いについても、今すぐ男らしく力強く了承しなさい！』",
          "en": "'Consented/approved' (ryōshō) representing understanding and approving is appropriate. Haruka: 'Consenting to requests! Admirable! Then, regarding my oath of \"I'll serve next to Haruka for life\" too, consent manly and powerfully right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "懸念": {
    "word": "懸念",
    "reading": "けねん (kenen)",
    "meaning": "concern; anxiety; worry; apprehension; fear of bad outcomes",
    "level": "N3",
    "nuance": "Refers to concern, anxiety, worry, or apprehension regarding potential bad outcomes or risks. Often used as 懸念を示す (show concern) or 懸念を抱く. ⚠️ Haruka's Voice Column: 'Concern? Anxiety? I have strong concerns about your health! Working overtime without eating is strictly prohibited! Who will look after me...っ, I mean, who will do your work?!' / 【ハルカ部長のワンポイント指導】『懸念よ！あんたが無理して残業して風邪をひかないか、私は猛烈な懸念を抱いているのよ！あんたが倒れたら、誰が私の…じゃなくて、仕事を支えるのよ！すぐ帰りなさい！』",
    "exampleJa": "原材料価格の高騰による業績の悪化が、今後の大きな_______点となっています。",
    "exampleEn": "The worsening of performance due to the skyrocketing raw material prices has become a major point of concern for the future.",
    "demoQuestions": [
      {
        "question": "治安の悪化を_______した住民たちは、街頭防犯カメラの増設を要望しました。",
        "choices": ["懸念", "予定", "結果", "関係"],
        "answers": ["懸念"],
        "explanation": {
          "ja": "悪い事態を心配して恐れる「懸念（した）」が正解です。ハルカ部長：『治安の懸念ね。でも、あんたが他の女の甘い言葉に惑わされないかっていう私の懸念も、世界一巨大なんだからね！分かってる？！』",
          "en": "Since it represents worrying and fearing bad situations, 'concern/anxiety' (kenen) is correct. Haruka: 'Concern for security. But you know, my concern of whether you might be confused by other girls' sweet words is also the most massive in the world! Do you understand?!'"
        }
      },
      {
        "question": "政府が発表した新しい増税政策に対し、経済界からは強い_______が示されました。",
        "choices": ["懸念", "計画", "準備", "説明"],
        "answers": ["懸念"],
        "explanation": {
          "ja": "懸念を示す「懸念」が適切です。ハルカ部長：『強い懸念！そうね！じゃあ、私たちの「ラブラブ結婚生活」の維持に向けて、あんたの私への情熱が冷める懸念（リスク）は、1ミリも残さず熱烈にアピールしなさい！』",
          "en": "'Concern/apprehension' (kenen) representing showing anxiety is appropriate. Haruka: 'Strong concerns! Indeed! Then, toward maintaining our \"lovey-dovey married life\", show me passionate appeals leaving not an ounce of concern (risk) that your passion for me might cool!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "安堵": {
    "word": "安堵",
    "reading": "あんど (ando)",
    "meaning": "relief; peace of mind; feel relieved; quiet ease",
    "level": "N3",
    "nuance": "Refers to a deep sense of relief, peace of mind, or feeling quiet ease after a threat, anxiety, or problem has cleared up. Often used as 安堵の胸をなでおろす (breathe a sigh of relief) or 安堵する. ⚠️ Haruka's Voice Column: 'Relief? Sincere sigh? ...っ, When I saw your healthy face return to the office, my heart felt such a deep sense of relief! Never make me worry like that again!' / 【ハルカ部長のワンポイント指導】『安堵よ！あんたが体調を崩して休んでたから、今朝元気な顔で出社してきたのを見て、私の胸がどれだけ『安堵』したか分かりなさい！もう心配させないでよね…バカ』",
    "exampleJa": "手術が無事に成功したとの報告を受け、家族全員が深く_______しました。",
    "exampleEn": "Receiving the report that the surgery succeeded safely, the entire family felt deeply relieved.",
    "demoQuestions": [
      {
        "question": "迷子になっていた子供が無事に見つかり、母親はようやく_______の胸をなでおろしました。",
        "choices": ["安堵", "心配", "予定", "解決"],
        "answers": ["安堵"],
        "explanation": {
          "ja": "心配事がなくなりホッとする「安堵（の胸）」が正解です。ハルカ部長：『安堵の胸をなでおろす！温かいわね！あんたが私の「好きよ」っていう愛の告白を受け入れた時の私の安堵の深さも、計り知れないんだからね！』",
          "en": "Since it represents feeling relieved after worries clear up, 'relief' (ando) is correct. Haruka: 'Breathe a sigh of relief! Warm! The depth of my relief when you accept my confession of love \"I love you\" is also beyond measure!'"
        }
      },
      {
        "question": "すべてのテストが終了し、張り詰めた緊張から解放されて一同は深く_______しました。",
        "choices": ["安堵", "計画", "準備", "説明"],
        "answers": ["安堵"],
        "explanation": {
          "ja": "ホッと安心する「安堵（した）」が入ります。ハルカ部長：『一同安堵！素晴らしいわ！じゃあ、あんたと私が生涯添い遂げるっていう絶対誓約が終わった後も、深く安堵して私の胸に包まれなさい！』",
          "en": "'Relieved' (ando) representing being released from tension and feeling relieved is appropriate. Haruka: 'Deeply relieved! Wonderful! Then, even after the absolute pledge of us staying together for life is finished, feel deeply relieved and be wrapped in my chest!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "感銘": {
    "word": "感銘",
    "reading": "かんめい (kanmei)",
    "meaning": "deeply impressed; high admiration; deeply moved; mental stamp",
    "level": "N3",
    "nuance": "Refers to being deeply impressed, moved, or holding high admiration (literally, stamping/engraving the impression deeply in one's mind). Often used as 感銘を受ける (be deeply impressed). ⚠️ Haruka's Voice Column: 'Deeply impressed! High admiration! You should be deeply impressed by my beautiful, perfect leadership! S-So what if I'm secretly trying my best for you?!' / 【ハルカ部長のワンポイント指導】『感銘よ！この私の完璧で美しい指導に、毎日深く感銘を受けなさい！…っ、あんたのために陰で必死に資料を作ってる私の健気さにも、しっかり気づきなさいよね！』",
    "exampleJa": "彼の不屈の精神と熱意溢れるスピーチに、会場中が深い_______を受けました。",
    "exampleEn": "By his indomitable spirit and speech full of enthusiasm, the whole venue was deeply impressed.",
    "demoQuestions": [
      {
        "question": "この素晴らしい小説を読み、私は人生観が変わるほどの強烈な_______を受けました。",
        "choices": ["感銘", "予定", "結果", "関係"],
        "answers": ["感銘"],
        "explanation": {
          "ja": "深く心に刻まれて感動する「感銘（を受ける）」が正解です。ハルカ部長：『小説への感銘！いいわね！でもね、私のあんたへの「一生添い遂げます」っていう熱い誓いの言葉に対しても、強烈な感銘を受けなさい！』",
          "en": "Since it represents being deeply and indelibly moved in mind, 'deeply impressed/moved' (kanmei) is correct. Haruka: 'Deeply impressed by a novel! Nice! But indeed, receive intense impression toward my warm oath of \"being with you for life\" too!'"
        }
      },
      {
        "question": "恩師の『努力は裏切らない』という温かい言葉は、今でも私の胸に深く_______しています。",
        "choices": ["感銘", "計画", "準備", "説明"],
        "answers": ["感銘"],
        "explanation": {
          "ja": "深く刻み込まれて忘れない「感銘（している）」が適切です。ハルカ部長：『胸に深く感銘している！素晴らしい態度ね！じゃあ、今日の私の「お疲れ様」のささやきも、脳にしっかり感銘（保存）しなさい！』",
          "en": "'Deeply impressed/engraved' (kanmei) representing being deeply printed and never forgotten in mind is appropriate. Haruka: 'Deeply impressed in my chest! Wonderful attitude! Then, engrave (save) today's whisper from me \"good work\" firmly in your brain too!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "平穏": {
    "word": "平穏",
    "reading": "へいおん (heion)",
    "meaning": "peaceful; tranquil; quiet; calm; serene",
    "level": "N3",
    "nuance": "Refers to being peaceful, tranquil, quiet, calm, or serene (describing daily life, weather, or social situations). Often used as 平穏な (peaceful) or 平穏無事. ⚠️ Haruka's Voice Column: 'Peace? Tranquility? The office is peaceful and quiet when you're away, but...っ, but it feels so empty and lonely! My heart only finds true peace next to you!' / 【ハルカ部長のワンポイント指導】『平穏な日々ね…。でもね、あんたが有給でいないと、オフィスは静かで平穏だけど、私の心はポッカリ穴が空いたみたいに寂しいのよ！私の平穏は、あんたの隣にしかないんだから！』",
    "exampleJa": "激しい嵐が過ぎ去り、海は再び_______な状態を取り戻しました。",
    "exampleEn": "The fierce storm passed away, and the sea recovered its peaceful state again.",
    "demoQuestions": [
      {
        "question": "大きなトラブルもなく、穏やかに過ぎていく_______な日々に、彼は心から感謝していました。",
        "choices": ["平穏", "心配", "予定", "解決"],
        "answers": ["平穏"],
        "explanation": {
          "ja": "穏やかで何事もない「平穏（な日々）」が正解です。ハルカ部長：『平穏な日々への感謝！素晴らしいわ！じゃあ、あんたと私が生涯寄り添う「甘くて平穏な新婚生活」の設計図を今から描きなさい！』",
          "en": "Since it represents gentle and uneventful times, 'peaceful/tranquil' (heion-na) is correct. Haruka: 'Gratitude for peaceful days! Splendid! Then, draw the blueprint of a \"sweet and peaceful newlywed life\" where you and I stay together for life from now on!'"
        }
      },
      {
        "question": "市民の_______な生活を守ることは、警察や行政の最も基本的な役割です。",
        "choices": ["平穏", "計画", "準備", "説明"],
        "answers": ["平穏"],
        "explanation": {
          "ja": "安らかで何事もない「平穏（な）」が入ります。ハルカ部長：『平穏な生活の維持！そうよ！でもね、私の心に甘い「恋の嵐」を巻き起こしたあんたの責任は重大なんだから、一生かけて私の心をケアしなさい！』",
          "en": "'Peaceful/quiet' (heion) indicating serene and quiet living is appropriate. Haruka: 'Maintaining a peaceful life! Exactly! But you know, since your responsibility of causing a sweet \"storm of love\" in my heart is immense, care for my heart for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 33 (13 WORDS - SESSION 17 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P33)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 17 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
