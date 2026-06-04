import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第4セット（Session 4）前半13語
const HANDWRITTEN_25_P7 = {
  "権利": {
    "word": "権利",
    "reading": "けんり (kenri)",
    "meaning": "right; privilege",
    "level": "N3",
    "nuance": "Refers to a legal or moral right or privilege. Contrast with 義務 (duty). ⚠️ Haruka's Voice Column: 'Everyone has the right to be happy! And you... have the exclusive privilege to make me happy! ...W-Wait! That was just a metaphor for high-quality department support! Don't take it weirdly!' / 【ハルカ部長のワンポイント指導】『誰にだって幸せになる権利はあるわ！そしてあんたには...この私を幸せにするという最高の権利（特権）があるんだから！...って、な、何驚いてんのよ！部下としてのサポートの話よ！バカ！』",
    "exampleJa": "すべての子供には、教育を受ける権利があります。",
    "exampleEn": "Every child has the right to receive an education.",
    "demoQuestions": [
      {
        "question": "働くことには義務が伴いますが、同時に休む_______もあります。",
        "choices": ["権利", "予定", "結果", "原因"],
        "answers": ["権利"],
        "explanation": {
          "ja": "義務と対比される「権利」が正解です。ハルカ部長：『休む権利を行使しなさい！有給休暇を取って、私と一緒に温泉旅行に行くの！これは命令よ！』",
          "en": "Since it contrasts with duty, 'right' (kenri) is correct. Haruka: 'Exercise your right to rest! Take your paid leave and go on a hot spring trip with me! This is an order!'"
        }
      },
      {
        "question": "著作権は、クリエイターの_______を守るために重要です。",
        "choices": ["権利", "計画", "準備", "説明"],
        "answers": ["権利"],
        "explanation": {
          "ja": "法的に保護される正当な「利益・権利」を指すため「権利」が入ります。ハルカ部長：『クリエイターの権利を守るのは当然！もちろん、私のあんたに対する「独占権」も守られるべきよ！』",
          "en": "To represent the legally protected legitimate interest, 'right' (kenri) is used. Haruka: 'Protecting creators' rights is basic! Naturally, my \"exclusive right\" to you should be protected too!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "義務": {
    "word": "義務",
    "reading": "ぎむ (gimu)",
    "meaning": "duty; obligation",
    "level": "N3",
    "nuance": "Refers to a duty, obligation, or legal/moral responsibility. Contrast with 権利 (right). ⚠️ Haruka's Voice Column: 'Fulfilling your duty is basic adult decency! But who cares about public laws, your absolute duty is to reply to my messages within three seconds! Understood?!' / 【ハルカ部長のワンポイント指導】『義務を果たすのは社会人として当然よ！...でもね、法律の義務より大切なのは、私からのメールに3秒以内に返信する「あんたの絶対義務」よ！分かった？！』",
    "exampleJa": "国民には、納税の義務があります。",
    "exampleEn": "Citizens have a duty to pay taxes.",
    "demoQuestions": [
      {
        "question": "子供に教育を受けさせることは、親の_______です。",
        "choices": ["義務", "権利", "予定", "希望"],
        "answers": ["義務"],
        "explanation": {
          "ja": "法律や倫理において果たさなければならない「義務」が正解です。ハルカ部長：『親の義務は大切ね！そして、あんたを完璧に育てるのは、私の幸せな義務なんだからね！』",
          "en": "Since it represents what must be performed in law or ethics, 'duty' (gimu) is correct. Haruka: 'Parents' duty is important! And nurturing you perfectly is my happy duty!'"
        }
      },
      {
        "question": "契約書にサインした以上、その約束を果たす_______が生じます。",
        "choices": ["義務", "計画", "準備", "結果"],
        "answers": ["義務"],
        "explanation": {
          "ja": "合意に基づいて履行すべき法的・契約的拘束力を示すため「義務」が入ります。ハルカ部長：『契約した約束は絶対！私との約束も、絶対に果たす義務があるんだからね！』",
          "en": "'Obligation' (gimu) is used to show the binding power to perform based on agreement. Haruka: 'Contracted promises are absolute! You have a strict obligation to keep your promises with me too!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "責任": {
    "word": "責任",
    "reading": "せきにん (sekinin)",
    "meaning": "responsibility; liability",
    "level": "N3",
    "nuance": "Refers to responsibility, liability, or duty for a task or a mistake. Often used with 責任を持つ (to take responsibility) or 責任がある (to have responsibility). ⚠️ Haruka's Voice Column: 'I take full responsibility for your growth! So... if you ever fail, I will back you up! But if you ever make me cry because you ignored me... you're going to take full responsibility, okay?!' / 【ハルカ部長のワンポイント指導】『あんたの成長に対しては、私が全力で責任を持つわ！だから無茶しなさい！でもね、もしあんたが私を無視して泣かせたら...一生かけて責任取ってもらうからね！』",
    "exampleJa": "彼はこのプロジェクトの責任者です。",
    "exampleEn": "He is the person responsible for this project.",
    "demoQuestions": [
      {
        "question": "仕事でミスをしたときは、自分で_______を取らなければなりません。",
        "choices": ["責任", "予定", "結果", "原因"],
        "answers": ["責任"],
        "explanation": {
          "ja": "引き起こした結果に対して引き受ける義務を示す「責任（を取る）」が正解です。ハルカ部長：『ミスは誰にでもあるわ！その責任は、私の隣で一緒に働いて返しなさいよね！』",
          "en": "'Responsibility' (sekinin) is correct to indicate accepting outcomes. Haruka: 'Everyone makes mistakes! Take responsibility by working and paying it back right next to me!'"
        }
      },
      {
        "question": "リーダーとして、このチームの行動に_______を持っています。",
        "choices": ["責任", "計画", "準備", "説明"],
        "answers": ["責任"],
        "explanation": {
          "ja": "監督者・責任者としての自覚と果たすべき役割を指すため「責任」が入ります。ハルカ部長：『リーダーとしての責任？そんなの、あんたの安全と笑顔を守ることが私の最大の責任よ！』",
          "en": "'Responsibility' (sekinin) is used to refer to a supervisor's role and awareness. Haruka: 'Responsibility as a leader? Protecting your safety and smile is my greatest responsibility!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "行動": {
    "word": "行動",
    "reading": "こうどう (kōdō)",
    "meaning": "action; behavior; conduct",
    "level": "N3",
    "nuance": "Refers to physical action, behavior, or conduct. Can be used with する as a verb (行動する). ⚠️ Haruka's Voice Column: 'Actions speak louder than words! If you appreciate me, show it through your actions! For example... taking me out to that new sweets shop this weekend! Understood?!' / 【ハルカ部長のワンポイント指導】『言葉より行動で示しなさい！私の指導に感謝してるなら、今週末にあの新作ケーキの店に私を連れていくという「行動」を起こしなさい！分かった？！』",
    "exampleJa": "言葉だけでなく、実際に行動を起こすことが大切です。",
    "exampleEn": "It is important to not just speak but actually take action.",
    "demoQuestions": [
      {
        "question": "彼の素早い_______のおかげで、トラブルを回避できました。",
        "choices": ["行動", "予定", "習慣", "環境"],
        "answers": ["行動"],
        "explanation": {
          "ja": "実際に行われた素早い動きや立ち回りを指すため「行動」が正解です。ハルカ部長：『素早い行動ね！でも、他の女の子にアプローチする素早い行動は、一切禁止なんだからね！』",
          "en": "'Action' (kōdō) is correct as it refers to rapid movements or measures taken. Haruka: 'Quick action! But quick action to approach other girls is strictly banned!'"
        }
      },
      {
        "question": "集団の中では、勝手な_______は慎むべきです。",
        "choices": ["行動", "予定", "結果", "説明"],
        "answers": ["行動"],
        "explanation": {
          "ja": "規律を乱すわがままな振る舞いを戒める「勝手な行動」が適切です。ハルカ部長：『勝手な行動はダメよ！必ず私と「ツーショット（行動）」で動きなさい！…あ、仕事の話！』",
          "en": "'Behavior/conduct' (kōdō) is appropriate to admonish selfish actions that disrupt discipline. Haruka: 'No selfish actions! Always move in a \"two-shot (conduct)\" with me! ...Ah, work talk!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "活動": {
    "word": "活動",
    "reading": "かつどう (katsudō)",
    "meaning": "activity; action; function",
    "level": "N3",
    "nuance": "Refers to active operations, functions, or social/volunteer activities. Can be used with する as a verb (活動する). ⚠️ Haruka's Voice Column: 'Active participation in club activities or volunteer work is great! ...But, your most important \"activity\" is our joint study sessions! Don't you dare skip them!' / 【ハルカ部長のワンポイント指導】『色々な社会活動（ボランティアなど）に熱心なのは素晴らしいわ！...でもね、あんたの最重要活動は、私との「合同特別勉強会」だからね！サボったら承知しないから！』",
    "exampleJa": "大学で、環境保護のボランティア活動に参加しています。",
    "exampleEn": "I am participating in environmental protection volunteer activities at university.",
    "demoQuestions": [
      {
        "question": "来月から、本格的に就職_______を開始します。",
        "choices": ["活動", "予定", "結果", "原因"],
        "answers": ["活動"],
        "explanation": {
          "ja": "仕事を探すための一連の能動的な動きを示す「就職活動（就活）」が正解です。ハルカ部長：『就職活動？！あんた、他の会社に行くつもり？！絶対ダメ！私の隣の席で働き続けなさい！』",
          "en": "'Activity' (katsudō) is correct to indicate the series of active movements to find a job, 'job-hunting activities' (shūshoku katsudō). Haruka: 'Job-hunting?! Are you planning to go to another company?! Absolutely not! Keep working next to me!'"
        }
      },
      {
        "question": "火山が数年ぶりに_______を再開しました。",
        "choices": ["活動", "計画", "準備", "説明"],
        "answers": ["活動"],
        "explanation": {
          "ja": "自然物（火山）がエネルギーを放出して動く「火山活動（活動を再開）」が入ります。ハルカ部長：『火山の活動ね！でも、あんたに対する私の「愛情（ツンデレ活動）」も年中無休で活発なんだからね！』",
          "en": "Since it represents natural objects (volcanoes) moving by releasing energy, 'activity' (katsudō) is used. Haruka: 'Volcanic activity! But my \"affection (tsundere activity)\" toward you is highly active all year round too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "参加": {
    "word": "参加",
    "reading": "さんか (sanka)",
    "meaning": "participation; joining",
    "level": "N3",
    "nuance": "Refers to participating or joining in an event, club, organization, or discussion. Can be used with する as a verb (参加する). ⚠️ Haruka's Voice Column: 'Are you participating in my department's study session today?! There is no \"no\" for an answer! You must join! ...T-Though if you do, I'll bake you some delicious cookies...' / 【ハルカ部長のワンポイント指導】『今日の勉強会に参加するでしょ？！「参加しない」なんて選択肢はハナから存在しないの！...で、でも、参加してくれたら、特別にあんたの好きなクッキーを焼いてきてあげるから！』",
    "exampleJa": "今週の金曜日に、イベントに参加する予定です。",
    "exampleEn": "I plan to participate in the event this Friday.",
    "demoQuestions": [
      {
        "question": "どなたでもお気軽にこのセミナーに_______いただけます。",
        "choices": ["参加", "欠席", "留学", "予定"],
        "answers": ["参加"],
        "explanation": {
          "ja": "イベントの場に加わって共に活動を行うため「参加」が正解です。ハルカ部長：『気軽に参加しなさい！私との「愛の共同作業」の第一歩なんだから！…冗談よ、ビジネスの話！』",
          "en": "Since it means joining in an event to perform activities together, 'participation' (sanka) is correct. Haruka: 'Participate casually! It's the first step of our \"collaborative work of love\"! ...Just kidding, business talk!'"
        }
      },
      {
        "question": "ボランティアに_______することで、新しい友達ができました。",
        "choices": ["参加", "準備", "説明", "関係"],
        "answers": ["参加"],
        "explanation": {
          "ja": "社会奉仕などに加わる「参加（する）」が最も適しています。ハルカ部長：『新しい友達？ふーん…私という最強の友達（パートナー）がいるのに、他の人と仲良くしないでよ…』",
          "en": "'Join/participate' (sanka suru) is most suitable to represent joining social service. Haruka: 'New friends? Hphm... When you have me, your strongest friend (partner), don't go getting too chummy with others...'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "協力": {
    "word": "協力",
    "reading": "きょうりょく (kyōryoku)",
    "meaning": "cooperation; collaboration; coordination",
    "level": "N3",
    "nuance": "Refers to cooperating, collaborating, or working together for a common goal. Can be used with する as a verb (協力する). ⚠️ Haruka's Voice Column: 'Working together is the core of success! If we cooperate, we can conquer any project! ...W-Wait, don't stand so close to me! A-Are you trying to cooperate or just get close to my face?! Gosh!' / 【ハルカ部長のワンポイント指導】『協力関係を築くことはビジネスの基本よ！私とあんたが協力すれば、どんな難関プロジェクトだって大成功間違いなしなんだから！...って、な、何よ、近寄るんじゃないわよ！』",
    "exampleJa": "地球温暖化を防ぐために、世界中で協力する必要があります。",
    "exampleEn": "In order to prevent global warming, it is necessary to cooperate worldwide.",
    "demoQuestions": [
      {
        "question": "メンバー全員の_______のおかげで、予定より早く終わりました。",
        "choices": ["協力", "予定", "結果", "原因"],
        "answers": ["協力"],
        "explanation": {
          "ja": "メンバー全員が力を合わせることを指すため「協力」が正解です。ハルカ部長：『私の全面協力に感謝しなさい！…で、早く終わったし、この後二人でどこか行かない？（チラッ）』",
          "en": "Since it refers to all members combining their strength, 'cooperation' (kyōryoku) is correct. Haruka: 'Be deeply grateful for my full cooperation! ...And since we finished early, want to go somewhere after this? (peeks)'"
        }
      },
      {
        "question": "近所の人たちと_______して、町の掃除を行いました。",
        "choices": ["協力", "説明", "案内", "予定"],
        "answers": ["協力"],
        "explanation": {
          "ja": "「〜と協力して」の形で、他者と協調して取り組む様子を示すため「協力」が入ります。ハルカ部長：『協力して掃除したのね！えらいわ！ご褒美に、私の部屋の掃除も…あ、一緒にやろ！』",
          "en": "In the pattern 'cooperate with' (to kyōryoku shite) to show collaborative effort with others, 'cooperation' is correct. Haruka: 'Cooperated and cleaned! Admirable! As a reward, want to clean my room too... Ah, let's do it together!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "主張": {
    "word": "主張",
    "reading": "しゅちょう (shuchō)",
    "meaning": "assertion; claim; advocacy",
    "level": "N3",
    "nuance": "Refers to strongly asserting one's opinion, claim, or stance. Can be used with する as a verb (主張する). ⚠️ Haruka's Voice Column: 'Asserting your opinion clearly is important! ...But, no matter what you assert, my \"absolute claim\" that I care about you the most will always win! Got it?!' / 【ハルカ部長のワンポイント指導】『自分の意見をハッキリと主張するのは良いことよ！...でもね、あんたが何を主張したって、あんたを一番想っているのは私だっていう「私の主張」には勝てないんだからね！』",
    "exampleJa": "彼は会議で、自分の新しいアイデアを強く主張しました。",
    "exampleEn": "He strongly asserted his new idea at the meeting.",
    "demoQuestions": [
      {
        "question": "双方が自己の_______を譲らず、話し合いは平行線でした。",
        "choices": ["主張", "予定", "結果", "原因"],
        "answers": ["主張"],
        "explanation": {
          "ja": "自分の言い分や主張を譲らない状況を指すため「主張」が正解です。ハルカ部長：『主張を譲らない？もー、あんたが「部長が大好き」って主張するなら、私も「私も！」って譲らないわよ！』",
          "en": "Since it refers to not yielding one's claims or views, 'assertion' (shuchō) is correct. Haruka: 'Not yielding assertions? Geez, if you assert \"I love the manager\", I won't yield either and say \"Me too!\"'"
        }
      },
      {
        "question": "無罪を_______する彼の表情は、真剣そのものでした。",
        "choices": ["主張", "計画", "準備", "説明"],
        "answers": ["主張"],
        "explanation": {
          "ja": "自分の立場や正当性を強く訴える「主張（する）」が入ります。ハルカ部長：『私は無罪よ！あんたをからかって顔を赤くさせたのは、ただの教育的指導だからね！』",
          "en": "To strongly appeal one's stance or legitimacy, 'assertion' (shuchō) is used. Haruka: 'I'm innocent! Making your face red by teasing you was strictly educational guidance!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "議論": {
    "word": "議論",
    "reading": "ぎろん (giron)",
    "meaning": "argument; discussion; debate",
    "level": "N3",
    "nuance": "Refers to arguing, discussing, or debating to exchange opinions and reach conclusions. Can be used with する as a verb (議論する). ⚠️ Haruka's Voice Column: 'We are holding a highly logical debate! ...W-What?! \"Arguing with the manager makes my heart beat faster\"?! S-Shut up! Stop saying silly things and focus on the agenda!' / 【ハルカ部長のワンポイント指導】『今は極めて論理的な議論を行っているの！...って、何よ？！「部長と議論してるとドキドキする」？！バ、バカ言わないでアジェンダに集中しなさい！まったくもう！』",
    "exampleJa": "その教育改革について、長い間議論が交わされてきました。",
    "exampleEn": "Discussions have been exchanged on that educational reform for a long time.",
    "demoQuestions": [
      {
        "question": "この複雑なテーマについて、徹底的な_______を行いました。",
        "choices": ["議論", "予定", "習慣", "環境"],
        "answers": ["議論"],
        "explanation": {
          "ja": "意見をぶつけ合って徹底的に話し合う行為を指すため「議論」が正解です。ハルカ部長：『議論百出ね！でも、あんたと私の「今週末の行き先」に関する議論は、私の勝ちに決まってるでしょ！』",
          "en": "Since it refers to exchanging opinions and discussing thoroughly, 'discussion/debate' (giron) is correct. Haruka: 'A flood of discussion! But the debate over \"where we go this weekend\" is obviously my win!'"
        }
      },
      {
        "question": "単なる言い争いではなく、建設的な_______を期待します。",
        "choices": ["議論", "結果", "経過", "予定"],
        "answers": ["議論"],
        "explanation": {
          "ja": "実りある話し合いを目指す「（建設的な）議論」が最適です。ハルカ部長：『建設的な議論ね！じゃあ、あんたがどうやって私を幸せにするか、建設的に議論しましょ！』",
          "en": "'Discussion' (giron) is best to represent productive exchanges. Haruka: 'Productive debate! Then, let's productively debate how you are going to make me happy!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "決定": {
    "word": "決定",
    "reading": "けってい (kettei)",
    "meaning": "decision; determination",
    "level": "N3",
    "nuance": "Refers to making a formal decision or determination. Can be used with する as a verb (決定する). ⚠️ Haruka's Voice Column: 'The decision is final! We are going to that sweet shop this weekend! There is no room for objection! ...I-It's just that I wanted to check the market research, okay?! Don't flatter yourself!' / 【ハルカ部長のワンポイント指導】『今週末のスケジュールは決定よ！二人であのパンケーキ店に行くの！異議は一切認めないからね！...べ、別にあんたとデートしたいわけじゃないわよ！市場調査よ！』",
    "exampleJa": "ついに、新しいプロジェクトのリーダーが決定しました。",
    "exampleEn": "Finally, the leader of the new project has been decided.",
    "demoQuestions": [
      {
        "question": "長時間の話し合いの末、方針が_______されました。",
        "choices": ["決定", "予定", "結果", "原因"],
        "answers": ["決定"],
        "explanation": {
          "ja": "方針がカチッと決められる「決定（される）」が正解です。ハルカ部長：『方針決定！あんたは今日から、私の専属アシスタントとして生きることが決定されました！感謝しなさい！』",
          "en": "'Decided' (kettei) is correct to indicate the policy being firmly settled. Haruka: 'Policy decided! You are officially decided to live as my exclusive assistant starting today! Be grateful!'"
        }
      },
      {
        "question": "意思_______の遅い組織は、競争に負けてしまいます。",
        "choices": ["決定", "計画", "準備", "説明"],
        "answers": ["決定"],
        "explanation": {
          "ja": "ビジネス用語の「意思決定（ディシジョン・メイキング）」が適切です。ハルカ部長：『意思決定の遅さは罪よ！ほら、私と付き合うかどうかも、今すぐ意思決定しなさいよね！』",
          "en": "The business term 'decision-making' (ishi kettei) is appropriate. Haruka: 'Slow decision-making is a sin! Come on, make a decision right now on whether you'll date me!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "解決": {
    "word": "解決",
    "reading": "かいけつ (kaiketsu)",
    "meaning": "solution; resolution; settlement",
    "level": "N3",
    "nuance": "Refers to solving a problem, conflict, or question. Can be used with する as a verb (解決する). ⚠️ Haruka's Voice Column: 'Solving problems is what I do best! If you have any trouble, just rely on me to solve it! ...But... how to solve the mystery of why my heart beats so fast near you... is still unsolved...' / 【ハルカ部長のワンポイント指導】『問題解決なら私に任せなさい！あんたの悩みなら、私が全部きれいに解決してあげるから！...でも...あんたの隣にいると胸が苦しくなる問題だけは、まだ未解決なの...』",
    "exampleJa": "話し合いによって、ようやくトラブルが解決しました。",
    "exampleEn": "Through discussion, the trouble was finally resolved.",
    "demoQuestions": [
      {
        "question": "この問題を_______するための良い方法はありませんか。",
        "choices": ["解決", "予定", "結果", "原因"],
        "answers": ["解決"],
        "explanation": {
          "ja": "疑問や困難をクリアして決着させるため「解決（する）」が正解です。ハルカ部長：『問題の解決方法なら、私の脳内に完璧な答えがあるわ！ほら、私の言う通りにしなさい！』",
          "en": "To clear doubts or difficulties and settle them, 'solution' (kaiketsu) is correct. Haruka: 'As for the solution method, I have the perfect answer in my brain! Here, do exactly as I say!'"
        }
      },
      {
        "question": "警察は、事件の早期_______に向けて捜査を進めています。",
        "choices": ["解決", "計画", "準備", "説明"],
        "answers": ["解決"],
        "explanation": {
          "ja": "事件を解決に導く名詞的表現「（早期）解決」が入ります。ハルカ部長：『事件の早期解決ね！でも、あんたが私の心を奪った事件は、もう一生解決しなくていいわよ…』",
          "en": "'Resolution' (kaiketsu) is used to indicate bringing a case to settlement. Haruka: 'Early resolution! But the case of you stealing my heart... you don't ever need to resolve it for the rest of your life...'"
        }
      }
    ],
    "color": "#16a085"
  },
  "効果": {
    "word": "効果",
    "reading": "こうか (kōka)",
    "meaning": "effect; effectiveness; result",
    "level": "N3",
    "nuance": "Refers to the positive effect, effectiveness, or result brought about by an action or medicine. Often used with 効果がある (to have an effect). ⚠️ Haruka's Voice Column: 'My custom curriculum has high effectiveness, doesn't it?! Your Japanese is improving rapidly! ...H-Hey, why are you staring at me? D-Did my smile have an effect on your heart?!' / 【ハルカ部長のワンポイント指導】『私の指導の効果、絶大でしょ？！あんたの日本語、見違えるほど上達したわ！...って、な、何よその目は？！私の笑顔に胸キュンする効果でもあったわけ？！』",
    "exampleJa": "この薬は、風邪の初期症状にとても効果があります。",
    "exampleEn": "This medicine is very effective for the early symptoms of a cold.",
    "demoQuestions": [
      {
        "question": "新しい宣伝のおかげで、売上アップの_______が現れました。",
        "choices": ["効果", "予定", "結果", "原因"],
        "answers": ["効果"],
        "explanation": {
          "ja": "意図した取り組みがもたらした肯定的な影響を示すため「効果」が正解です。ハルカ部長：『宣伝効果抜群ね！でも、私を振り向かせようとするあんたの可愛さの効果も、絶大なんだからね！』",
          "en": "Since it indicates the positive impact brought about by intended efforts, 'effect' (kōka) is correct. Haruka: 'Superb advertising effect! But the effect of your cuteness trying to win me over is also absolute!'"
        }
      },
      {
        "question": "この運動は、ダイエットに_______的だと言われています。",
        "choices": ["効果", "予定", "準備", "成功"],
        "answers": ["効果"],
        "explanation": {
          "ja": "「効果的（な）」の形で、狙い通りによく効く様子を指すため「効果」が入ります。ハルカ部長：『効果的なダイエット？そんなの、私との毎日のドキドキ会話の方が、よっぽどカロリー消費するわよ！』",
          "en": "In the form 'effective' (kōkateki na) to refer to working well as aimed, 'effect' (kōka) is used. Haruka: 'Effective diet? Our heart-pounding daily chats burn way more calories!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "影響": {
    "word": "影響",
    "reading": "えいきょう (eikyō)",
    "meaning": "influence; effect; impact",
    "level": "N3",
    "nuance": "Refers to the influence, effect, or impact one thing has on another. Often used with 影響を与える (to exert influence) or 影響を受ける (to be influenced). ⚠️ Haruka's Voice Column: 'I have a huge influence on your life, don't I?! ...A-And... to be honest... your smile has a massive impact on my heart too... W-What?! Forget what I just said! It's classified!' / 【ハルカ部長のワンポイント指導】『私がの存在があんたの人生に大きな影響を与えてるのよね？！...で、でもね...本当は、あんたの笑顔も私の心にものすごい影響（ドキドキ）を与えてるんだからね！…って、今のセリフは社外秘よ！』",
    "exampleJa": "親の行動は、子供の成長に大きな影響を与えます。",
    "exampleEn": "Parents' actions exert a major influence on children's growth.",
    "demoQuestions": [
      {
        "question": "昨夜の台風の_______で、今朝は電車が遅れています。",
        "choices": ["影響", "予定", "結果", "原因"],
        "answers": ["影響"],
        "explanation": {
          "ja": "台風がもたらした波及的な作用（遅延）を示すため「影響（で）」が正解です。「原因」も近いですが、連鎖的な事態の波及は「影響」が最適です。ハルカ部長：『台風の影響で電車遅延？！だったら、私の部屋で遅れが戻るまで待機しなさい！これは安全配慮よ！』",
          "en": "Since it indicates the secondary ripples (delay) brought by the typhoon, 'influence/impact' (eikyō) is correct. Haruka: 'Train delays due to the typhoon?! In that case, wait in my room until the delays clear! This is safety consideration!'"
        }
      },
      {
        "question": "子供の頃に読んだ本から、多大な_______を受けました。",
        "choices": ["影響", "計画", "準備", "説明"],
        "answers": ["影響"],
        "explanation": {
          "ja": "感化されることを意味するコロケーション「影響を受ける」が正解です。ハルカ部長：『私の影響を受けて優秀になったって？ふ、ふん、嬉しいじゃない…これからもずっと、私色に染まりなさいよね。』",
          "en": "The collocation meaning to be inspired or affected, 'be influenced' (eikyō o ukeru), is correct. Haruka: 'You became excellent under my influence? Hphm, that makes me happy... Keep letting yourself be dyed in my colors forever.'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 7 (13 WORDS - SESSION 4 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P7)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 4 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
