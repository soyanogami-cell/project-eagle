import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第14セット（Session 14）前半13語
const HANDWRITTEN_25_P27 = {
  "反発": {
    "word": "反発",
    "reading": "はんぱつ (hanpatsu)",
    "meaning": "opposition; rebellion; backlash; repel; bounce back",
    "level": "N3",
    "nuance": "Refers to opposition, rebellion, backlash, or repelling/bouncing back against rules, opinions, authority, or physical forces. Often used as 反発する (to rebel/oppose). ⚠️ Haruka's Voice Column: 'Rebellion? Backlash? Don't you dare rebel against my strict guidance! I am only tough on you because I care! Opposing your loving superior is strictly prohibited!' / 【ハルカ部長のワンポイント指導】『はん、反発？！私の厳しい指導に反発するなんて10年早いわよ！あんたの成長を誰よりも願って厳しくしてるんだから、愛のムチに反発せずに黙って従いなさい！』",
    "exampleJa": "新しい規則に対して、多くの若手社員が_______を示しました。",
    "exampleEn": "Many young employees showed opposition toward the new regulations.",
    "demoQuestions": [
      {
        "question": "親の過保護な態度に_______して、彼は高校卒業と同時に一人暮らしを始めました。",
        "choices": ["反発", "予定", "結果", "関係"],
        "answers": ["反発"],
        "explanation": {
          "ja": "抑圧や制限に対して抵抗する「反発（して）」が正解です。ハルカ部長：『親への反発ね。でも、私の「一生側にいなさい」っていう甘い命令に対しては、反発せずに素直に頷きなさい！』",
          "en": "Since it represents resisting suppression or limitations, 'rebellion/opposition' (hanpatsu) is correct. Haruka: 'Rebelling against parents. But to my sweet order of \"stay by my side forever\", nod honestly without rebelling!'"
        }
      },
      {
        "question": "景気後退の影響で、一時的に下落した株価が急に_______しました。",
        "choices": ["反発", "計画", "準備", "説明"],
        "answers": ["反発"],
        "explanation": {
          "ja": "価格などが底を打って急に上昇する物理的・市場的な「反発（する）」が適切です。ハルカ部長：『株価の反発！完璧よ！じゃあ、あんたが他の女にデレデレして下がった私の機嫌も、このハグで急反発させなさい！』",
          "en": "'Rebound/bounce back' (hanpatsu) indicating prices hit rock bottom and rising sharply is appropriate. Haruka: 'Rebound of stock prices! Perfect! Then, make my mood, which dropped because you flirty with other girls, rebound sharply with this hug!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "対立": {
    "word": "対立",
    "reading": "たいりつ (tairitsu)",
    "meaning": "confrontation; opposition; clash; conflict",
    "level": "N3",
    "nuance": "Refers to a state of confrontation, opposition, clash, or conflict between opinions, groups, or individuals. Often used as 対立する (to clash/confront). ⚠️ Haruka's Voice Column: 'Clash? Conflict? ...っ, The thought of you and me being in conflict makes me so... incredibly sad! We should be in perfect harmony, not opposition! Learn to compromise!' / 【ハルカ部長のワンポイント指導】『たい、対立？！あんたの意見と私の意見が対立するなんて…っ、そんなの寂しくて悲しいに決まってるでしょバカ！私たちは対立じゃなくて、完璧なハモり（両思い）を目指すのよ！』",
    "exampleJa": "経営陣と労働組合の意見が激しく_______し、交渉は決裂してしまいました。",
    "exampleEn": "The opinions of the management and the labor union clashed fiercely, and the negotiation broke down.",
    "demoQuestions": [
      {
        "question": "国境付近における二国間の軍事的な_______は、依然として緊張が高まっています。",
        "choices": ["対立", "心配", "予定", "解決"],
        "answers": ["対立"],
        "explanation": {
          "ja": "二つの勢力が向かい合って争う「対立」が正解です。ハルカ部長：『軍事的な対立！物騒ね！私たち二人の間には、いかなる対立（喧嘩）も不要、ただ「どっちが相手をより愛してるか」の対立だけに留めなさい！』",
          "en": "Since it represents two forces confronting and fighting each other, 'confrontation/conflict' (tairitsu) is correct. Haruka: 'Military conflict! Dangerous! No conflict (arguments) of any kind is needed between us—just keep it to a clash of \"who loves the other more\"!'"
        }
      },
      {
        "question": "感情的な_______を避けるためには、まず相手の主張を冷静に聴くことが極めて重要です。",
        "choices": ["対立", "計画", "準備", "説明"],
        "answers": ["対立"],
        "explanation": {
          "ja": "感情がぶつかり合う「対立」が適切です。ハルカ部長：『感情的な対立の回避！素晴らしいわ！じゃあ、私がツンツン怒ってる時も、冷静に対話（ハグ）して対立を即座に解消しなさい！』",
          "en": "'Conflict/clash' (tairitsu) indicating emotional crashing is appropriate. Haruka: 'Avoiding emotional conflict! Splendid! Then, even when I am prickly and angry, calmly interact (hug) to resolve the conflict instantly!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "屈服": {
    "word": "屈服",
    "reading": "くっぷく (kuppuku)",
    "meaning": "submission; surrender; yield; succumb",
    "level": "N3",
    "nuance": "Refers to submitting, surrendering, yielding, or succumbing to force, threats, difficulties, or someone's charm. Often used as 屈服する (to submit/yield). ⚠️ Haruka's Voice Column: 'Surrender! Submit! ...っ, Submit completely to my absolute charm as your manager! Don't even think about resisting! ...W-Why are you laughing?!' / 【ハルカ部長のワンポイント指導】『屈服しなさい！私のこの上司としての、そして…っ、お、女としての圧倒的な魅力に完全に屈服しなさいよね！抵抗しようなんて100万年早いわよ！…な、何笑ってるのよバカ！』",
    "exampleJa": "いかなる脅迫や暴力にも決して_______しない強い意志を持って、彼は闘い続けました。",
    "exampleEn": "Holding a strong will to never submit to any threats or violence, he kept fighting.",
    "demoQuestions": [
      {
        "question": "自然の猛威の前に、人間は_______せざるを得ない局面が多々あります。",
        "choices": ["屈服", "予定", "結果", "関係"],
        "answers": ["屈服"],
        "explanation": {
          "ja": "力に負けてひれ伏す「屈服（せざるを得ない）」が正解です。ハルカ部長：『自然への屈服ね。でも、私の「手料理を毎日食べる」っていう愛の強制に対しては、喜んで屈服（即決）しなさい！』",
          "en": "Since it represents losing to force and bowing down, 'submission/yielding' (kuppuku) is correct. Haruka: 'Succumbing to nature. But to my coercion of love to \"eat my home cooking every day\", submit happily (decide instantly)!' "
        }
      },
      {
        "question": "目の前にある過酷な現実に_______することなく、夢を追い続けるのは尊いことです。",
        "choices": ["屈服", "計画", "準備", "説明"],
        "answers": ["屈服"],
        "explanation": {
          "ja": "困難に負けてあきらめる「屈服（することなく）」が入ります。ハルカ部長：『現実に屈服しない！かっこいいわ！じゃあ、私の「あんたなんか大嫌い」っていうツンツンした発言の現実にも、屈服せず本意（愛）を見抜きなさい！』",
          "en": "'Surrender/succumb' (kuppuku) meaning losing to difficulties and giving up is appropriate. Haruka: 'Not succumbing to reality! Cool! Then, even to the reality of my prickly remarks \"I hate someone like you\", don't succumb and see through my true meaning (love)!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "譲歩": {
    "word": "譲歩",
    "reading": "じょうほう (jōhō)",
    "meaning": "concession; compromise; yield; give way",
    "level": "N3",
    "nuance": "Refers to making a concession, compromise, yielding, or giving way to another's opinion/demand to reach an agreement. Often used with する as a verb (譲歩する). ⚠️ Haruka's Voice Column: 'Concession! Compromise! This is my ultimate concession and tough love! I am letting you pick where we go this weekend, so appreciate my extreme generosity!' / 【ハルカ部長のワンポイント指導】『じょ、譲歩よ！週末のデートスポットをあんたの好きな場所に決めていいよって言うのは、私からのこの上ない譲歩（優しさ）なんだからね！ありがたく感謝しなさい！』",
    "exampleJa": "互いに少しずつ_______し合わなければ、この困難な交渉がまとまることはありません。",
    "exampleEn": "Unless we make concessions to each other little by little, this difficult negotiation will never be settled.",
    "demoQuestions": [
      {
        "question": "自分の主張を一切曲げず、相手にばかり_______を求める姿勢は不誠実です。",
        "choices": ["譲歩", "心配", "予定", "解決"],
        "answers": ["譲歩"],
        "explanation": {
          "ja": "自分の意見を引っ込めて相手に譲る「譲歩」が正解です。ハルカ部長：『相手にばかり譲歩を求める！傲慢よ！でもね、私の「私を世界一愛しなさい」っていう要求に対してだけは、1ミリの譲歩も許さないわよ！』",
          "en": "Since it represents pulling back one's opinion and yielding to another, 'concession/compromise' (jōhō) is correct. Haruka: 'Demanding concessions strictly from others! Arrogant! But indeed, strictly to my demand of \"love me the most in the world\", I won't permit a millimeter of compromise!'"
        }
      },
      {
        "question": "合意に達するために、双方が妥協案を受け入れて一歩_______しました。",
        "choices": ["譲歩", "計画", "準備", "説明"],
        "answers": ["譲歩"],
        "explanation": {
          "ja": "一歩譲って妥協する「譲歩（した）」が入ります。ハルカ部長：『一歩譲歩する！ビジネスの基本ね！じゃあ、私たちの「毎朝の行ってらっしゃいのキス」の回数についても、3回から2回に私が譲歩してあげるわ！』",
          "en": "'Conceded/compromised' (jōhō) indicating yielding a step to compromise is appropriate. Haruka: 'Conceding a step! Basics of business! Then, regarding the number of our \"every-morning goodbye kisses\" too, I shall compromise from 3 times to 2 times for you!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "侮る": {
    "word": "侮る",
    "reading": "あなどる (anadoru)",
    "meaning": "look down on; underestimate; mock; make light of",
    "level": "N3",
    "nuance": "Refers to looking down on someone, underestimating their ability, mocking, or making light of a situation/enemy. Often used as 侮れない (cannot be underestimated/must watch out). ⚠️ Haruka's Voice Column: 'Underestimate me? Don't you dare underestimate my capabilities just because I am a woman! I can manage this department AND make you happy! Don't mock my power!' / 【ハルカ部長のワンポイント指導】『あなどるなかれ！私が女だからって、あるいは可愛いからって侮らないでよね！仕事も、あんたを世界一幸せにする力も、完璧に備えてるんだから！侮ると痛い目見るわよ！』",
    "exampleJa": "対戦相手のチームを_______ていたせいで、思わぬ大敗を喫してしまいました。",
    "exampleEn": "Because we underestimated the opponent team, we suffered an unexpected major defeat.",
    "demoQuestions": [
      {
        "question": "小雨だからと天気を_______いると、急に土砂降りになってずぶ濡れになります。",
        "choices": ["侮って", "予定して", "結果して", "関係して"],
        "answers": ["侮って"],
        "explanation": {
          "ja": "軽んじて見くびる「侮って」が正解です。ハルカ部長：『天気を侮る！ダメよ！私の「あんたへの嫉妬心」も侮ると、明日の仕事が猛烈な嵐になるんだから、絶対に侮るんじゃないわよ！』",
          "en": "Since it represents looking down and underestimating, 'underestimating' (anadoru) is correct. Haruka: 'Underestimating the weather! Bad! If you underestimate my \"jealousy toward you\", tomorrow's work will become a severe storm, so never underestimate it!'"
        }
      },
      {
        "question": "初心者だからといって彼の才能を_______はいけません。非常に高いポテンシャルを秘めています。",
        "choices": ["侮って", "計画して", "準備して", "説明して"],
        "answers": ["侮って"],
        "explanation": {
          "ja": "人を見下して過小評価する「侮って（はいけない）」が適切です。ハルカ部長：『才能を侮る！そうね！あんたが私に向ける「一生ついていきます」っていう誓いの本気度も、私は1ミリも侮らず全力で受け止めるわ！』",
          "en": "'Underestimating/looking down' (anadoru) indicating looking down and underestimating someone is appropriate. Haruka: 'Underestimating talent! Exactly! The level of seriousness in your vow \"I'll follow you for life\" directed to me is something I won't underestimate even for a millimeter, and I'll catch it with all my power!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "不審": {
    "word": "不審",
    "reading": "ふしん (fushin)",
    "meaning": "suspicious; doubtful; shady; distrustful",
    "level": "N3",
    "nuance": "Refers to being suspicious, doubtful, shady, or causing distrust in actions, appearance, or behavior. Often used as 不審な (suspicious) or 不審者 (suspicious person) or 不審を抱く. ⚠️ Haruka's Voice Column: 'Distrustful? Suspicious? Messaging another female coworker late at night is an extremely suspicious behavior! I am auditing your chat logs as your superior! No objections!' / 【ハルカ部長のワンポイント指導】『ふ、不審よ！昨日の夜遅くに、他の女性社員とメッセージのやり取りをしてるのを見かけたわ！極めて不審な行動ね！上司として、チャット履歴の徹底監査を行います！』",
    "exampleJa": "夜中に建物の周りをうろつく_______な人を見かけたので、すぐに警察に通報しました。",
    "exampleEn": "I saw a suspicious person loitering around the building at night, so I immediately reported it to the police.",
    "demoQuestions": [
      {
        "question": "彼の突然の退職の理由について、多くの同僚が強い_______を抱いています。",
        "choices": ["不審", "心配", "予定", "解決"],
        "answers": ["不審"],
        "explanation": {
          "ja": "怪しいと疑う気持ち「不審（を抱く）」が正解です。ハルカ部長：『不審を抱く！当然よ！あんたが私の目を盗んで他の女と楽しそうに喋ってたら、私は一瞬で不審の目を光らせるんだからね！』",
          "en": "Since it represents the feeling of suspecting something is shady, 'suspicion/doubt' (fushin) is correct. Haruka: 'Harboring suspicion! Naturally! If you talk happily with other girls behind my back, I will flash my eyes of suspicion in an instant!'"
        }
      },
      {
        "question": "警察官は、深夜に大きなバッグを持った男に_______な点を感じて職務質問をしました。",
        "choices": ["不審", "計画", "準備", "説明"],
        "answers": ["不審"],
        "explanation": {
          "ja": "怪しい様子や疑わしい点「不審（な点）」が適切です。ハルカ部長：『不審を感じる！そうね！あんたが最近、私と目が合うとフイッと顔をそらす不審な行動、照れ隠しだってことはお見通しよ！』",
          "en": "'Suspicious/distrustful' (fushin) indicating shady aspects is appropriate. Haruka: 'Feeling suspicion! Indeed! That suspicious behavior of yours lately, turning your face away quickly when our eyes meet—I know it is just a show of shyness!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "用心": {
    "word": "用心",
    "reading": "ようじん (yōjin)",
    "meaning": "caution; precaution; care; watchfulness; guard",
    "level": "N3",
    "nuance": "Refers to caution, precaution, care, or maintaining watchfulness against danger or mistakes. Often used with する as a verb (用心する) or 用心深い (cautious/watchful). ⚠️ Haruka's Voice Column: 'Precaution! Watchfulness! You need to maintain absolute watchfulness! ...っ, But no matter how cautious you are, you can never escape the sweet snare of my love! Submit quietly!' / 【ハルカ部長のワンポイント指導】『用心しなさい！世の中は危険でいっぱいなんだから！…っ、でもね！どれだけ用心深くガードを固めても、私の「愛の包囲網」からは絶対に逃げられないんだから諦めなさい！』",
    "exampleJa": "風邪が流行しているので、手洗いとうがいを徹底して_______するに越したことはありません。",
    "exampleEn": "Since the cold is spreading, it is best to be thoroughly cautious by washing hands and gargling.",
    "demoQuestions": [
      {
        "question": "暗い夜道を歩く時は、ひったくりや不審者に十分に_______する必要があります。",
        "choices": ["用心", "予定", "結果", "関係"],
        "answers": ["用心"],
        "explanation": {
          "ja": "危険に備えて警戒する「用心（する）」が正解です。ハルカ部長：『夜道の用心！そうよ！危険なんだから、今度から夜遅くなる時は、黙って私に送らせなさい（一緒に帰りなさい）！』",
          "en": "Since it represents guarding against danger, 'caution/precaution' (yōjin) is correct. Haruka: 'Caution on night roads! Exactly! It's dangerous, so from now on, when it gets late at night, shut up and let me walk you home (let's go home together)!'"
        }
      },
      {
        "question": "彼はとても_______深い性格で、契約書にサインする前に何度も細部をチェックしました。",
        "choices": ["用心", "計画", "準備", "説明"],
        "answers": ["用心"],
        "explanation": {
          "ja": "念入りに警戒する様子「用心（深い）」が適切です。ハルカ部長：『用心深い性格！素晴らしいわ！じゃあ、私たちの「婚姻届」にサインする時も、用心深く、かつ力強く私の名前の横にサインしなさい！』",
          "en": "'Cautious/watchful' (yōjin) representing thorough guarding is appropriate. Haruka: 'A cautious personality! Wonderful! Then, even when signing our \"marriage registration\", sign next to my name cautiously yet powerfully!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "冷遇": {
    "word": "冷遇",
    "reading": "れいぐう (reigū)",
    "meaning": "cold treatment; poor reception; neglect; chilly hospitality",
    "level": "N3",
    "nuance": "Refers to treating someone coldly, giving a poor reception, neglecting, or showing chilly hospitality toward them. Contrast with 優遇 (preferential treatment). Often used as 冷遇する (to treat coldly) or 冷遇を受ける. ⚠️ Haruka's Voice Column: 'Chilly treatment? Neglect? I am NOT treating you coldly! S-So what if I acted a bit prickly earlier?! It's because I got nervous when you stood so close! Don't misinterpret my shyness!' / 【ハルカ部長のワンポイント指導】『れ、冷遇？！私が普段あんたを冷遇してるですって？！人聞きが悪いわね！ただ照れ隠しでツンツンしちゃうだけよ！本当は世界一特別扱い（愛）したいんだから！』",
    "exampleJa": "正当な評価をされず、会社で長年_______を受けてきた彼は、ついに転職を決意しました。",
    "exampleEn": "Not being evaluated fairly and having received cold treatment at the company for many years, he finally decided to change jobs.",
    "demoQuestions": [
      {
        "question": "どんなに優秀な人材であっても、組織の中で_______されればモチベーションを失います。",
        "choices": ["冷遇", "心配", "予定", "解決"],
        "answers": ["冷遇"],
        "explanation": {
          "ja": "冷たく不当に扱われる「冷遇（されれば）」が正解です。ハルカ部長：『冷遇される！絶対にあり得ないわ！私の元では、あんたは一生「最高のお姫様（王子様）」として扱われるんだから、他に行こうなんて考えないこと！』",
          "en": "Since it represents being treated coldly and unfairly, 'cold treatment' (reigū) is correct. Haruka: 'Being treated coldly! Absolutely impossible! Under me, you will be treated as the \"greatest prince (princess)\" for life, so don't even think about going elsewhere!'"
        }
      },
      {
        "question": "かつてチームのヒーローだった選手が、監督の交代によってベンチで_______されるようになりました。",
        "choices": ["冷遇", "計画", "準備", "説明"],
        "answers": ["冷遇"],
        "explanation": {
          "ja": "冷たくあしらわれ疎まれる「冷遇（される）」が適切です。ハルカ部長：『ベンチでの冷遇！悲しいわね！でもね、私の人生のスタメン枠（夫枠）には、あんたを永久固定して一生冷遇しないんだからね！』",
          "en": "'Cold treatment/neglect' (reigū) meaning being treated coldly and alienated is appropriate. Haruka: 'Neglect on the bench! Sad! But indeed, in the starting lineup of my life (husband slot), I have permanently fixed you and will never neglect you for life!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "優遇": {
    "word": "優遇",
    "reading": "ゆうぐう (yūgū)",
    "meaning": "preferential treatment; favorable treatment; privilege",
    "level": "N3",
    "nuance": "Refers to giving preferential, favorable, or privileged treatment/hospitality to someone (subordinates, high-paying customers, etc.). Often used with する as a verb (優遇する) or 優遇措置. ⚠️ Haruka's Voice Column: 'Favorable treatment! Privilege! Yes, I am giving you the ultimate, exclusive privilege of sitting right next to me! This is strictly reserved for you, so appreciate it!' / 【ハルカ部長のワンポイント指導】『優遇よ！あんただけを私の隣という特等席に置いて、毎日特別に手厚くツンデレ指導してあげるのは、私からのこの上ない優遇（愛）なんだからね！誇りに思いなさい！』",
    "exampleJa": "このクレジットカードを所有している会員は、空港のラウンジを_______価格で利用できます。",
    "exampleEn": "Members who own this credit card can use the airport lounge at a favorable price.",
    "demoQuestions": [
      {
        "question": "実務経験が豊富な応募者については、採用選考において著しく_______されます。",
        "choices": ["優遇", "予定", "結果", "関係"],
        "answers": ["優遇"],
        "explanation": {
          "ja": "手厚く有利に扱われる「優遇（されます）」が正解です。ハルカ部長：『選考での優遇！当然ね！私もね、私の旦那選考においては、あんたを「無条件で合格（最優先）」として激しく優遇してるんだからね！』",
          "en": "Since it represents being treated favorably and advantageously, 'favorable treatment' (yūgū) is correct. Haruka: 'Favorable treatment in selection! Naturally! As for me, in the selection of my husband, I am heavily favoring you as \"unconditional pass (top priority)\"!'"
        }
      },
      {
        "question": "政府は、環境に配慮した企業に対して様々な税制上の_______措置を導入しました。",
        "choices": ["優遇", "計画", "準備", "説明"],
        "answers": ["優遇"],
        "explanation": {
          "ja": "有利な取り扱い「優遇（措置）」が適切です。ハルカ部長：『優遇措置！完璧ね！じゃあ、私からの「お疲れ様ハグ＆美味しい手料理」という究極の優遇措置を、毎日喜んで受け取りなさい！』",
          "en": "'Favorable/preferential' (yūgū) indicating advantageous handling is appropriate. Haruka: 'Preferential measures! Perfect! Then, receive this ultimate preferential measure of \"excellent work hug & delicious home cooking\" from me happily every day!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "厚遇": {
    "word": "厚遇",
    "reading": "こうぐう (kōgū)",
    "meaning": "warm hospitality; generous treatment; excellent service/benefits",
    "level": "N3",
    "nuance": "Refers to extremely warm, generous, or cordial treatment, hospitality, or excellent service/salary benefits. Often used as 厚遇する (to treat generously/hospitably). ⚠️ Haruka's Voice Column: 'Warm hospitality! Generous benefits! My daily homemade lunches and affectionate scoldings are the highest form of generous treatment! Reciprocate with lifelong devotion!' / 【ハルカ部長のワンポイント指導】『厚遇よ！私の毎日の愛情たっぷりのお弁当と、熱いツンデレ指導は、世界最高の「厚遇」なんだからね！この手厚い扱いに、一生の愛で応える義務があんたにはあるのよ！』",
    "exampleJa": "海外からの著名な研究者を招聘するために、大学側は最高レベルの_______を約束しました。",
    "exampleEn": "In order to invite the prominent researcher from abroad, the university promised the highest level of generous treatment.",
    "demoQuestions": [
      {
        "question": "彼はその高いスキルを認められ、競合他社から破格の_______で引き抜かれました。",
        "choices": ["厚遇", "予定", "結果", "関係"],
        "answers": ["厚遇"],
        "explanation": {
          "ja": "極めて手厚く有利な待遇「厚遇」が正解です。ハルカ部長：『破格の厚遇！他社になんて行かせないわよ！私の隣にいること以上の厚遇（幸福）なんて、この世のどこにも存在しないんだからね！』",
          "en": "Since it represents extremely generous and advantageous treatment, 'generous treatment' (kōgū) is correct. Haruka: 'Exceptional generous treatment! I won't let you go to other companies! A generous treatment (happiness) greater than being right next to me doesn't exist anywhere in this world!'"
        }
      },
      {
        "question": "取引先の社長から受けた温かい_______に深く感謝し、彼はビジネスの成功を誓いました。",
        "choices": ["厚遇", "計画", "準備", "説明"],
        "answers": ["厚遇"],
        "explanation": {
          "ja": "温かく丁寧なもてなし「厚遇」が適切です。ハルカ部長：『温かい厚遇！素晴らしいわ！じゃあ、今日の私の「お疲れ様の耳打ちささやき」というプライベート厚遇も、脳にしっかり保存しなさい！』",
          "en": "'Generous treatment/warm hospitality' (kōgū) representing warm and polite welcome is appropriate. Haruka: 'Warm hospitality! Splendid! Then, engrave this private warm hospitality of my \"excellent work whisper in your ear\" today firmly into your brain too!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "冷やかす": {
    "word": "冷やかす",
    "reading": "ひやかす (hiyakasu)",
    "meaning": "tease; banter; make fun of; window-shop (without buying)",
    "level": "N3",
    "nuance": "Refers to teasing/bantering someone (especially about romance), making fun of them, or window-shopping/browsing shops without any intention of buying. Often used as 冷やかし (window-shopping). ⚠️ Haruka's Voice Column: 'Teasing?! Bantering?! When our colleagues teased us saying 'You two look like a married couple', w-why didn't you immediately agree?! ...っ, Y-You blockhead! Don't just stand there blushingly!' / 【ハルカ部長のワンポイント指導】『ひ、冷やかす？！同僚たちに「二人ってお似合いの夫婦ですね」って冷やかされた時、何で即座に「はい、そうです！」って認めなかったのよ！否定しないであんたも赤くなりなさいよね！』",
    "exampleJa": "付き合い始めたばかりの二人を、周囲の友達は寄ってたかって_______ました。",
    "exampleEn": "The friends around them gathered together and teased the couple who had just started dating.",
    "demoQuestions": [
      {
        "question": "妹がラブレターをもらっているのを見つけて、兄は面白がって彼女を_______ました。",
        "choices": ["冷やかし", "予定し", "結果し", "関係し"],
        "answers": ["冷やかし"],
        "explanation": {
          "ja": "恋愛話などをからかってからかう「冷やかし（た）」が正解です。ハルカ部長：『妹を冷やかす！ダメよ、恋愛は真剣なんだから！あんたも私との甘い噂を冷やかされたら、照れずに堂々と私の腰を抱き寄せなさい！』",
          "en": "Since it represents teasing and making fun of someone about romance, 'teased' (hiyakashita) is correct. Haruka: 'Teasing the sister! Bad, romance is serious! If you get teased about sweet rumors with me, don't be shy and boldly pull my waist closer!'"
        }
      },
      {
        "question": "買う気もないのに、高級ブランドショップを_______て回るだけの客は歓迎されません。",
        "choices": ["冷やかし", "計画し", "準備し", "説明し"],
        "answers": ["冷やかし"],
        "explanation": {
          "ja": "冷やかし半分で買う気なく見て回る「冷やかし（て）」が入ります。ハルカ部長：『ショップを冷やかす！でもね、私の心（愛）のショップは冷やかし厳禁よ！本気で一生かけて「私」を買い取りなさい！』",
          "en": "'Window-shop/tease' (hiyakasu) representing browsing without intention to buy is correct. Haruka: 'Teasing the shops! But you know, window-shopping at the shop of my heart (love) is strictly prohibited! Seriously spend your lifetime buying \"me\" out!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "恨む": {
    "word": "恨む",
    "reading": "うらむ (uramu)",
    "meaning": "resent; grudge; bear a grudge; blame",
    "level": "N3",
    "nuance": "Refers to resenting someone, bearing a grudge, or blaming them/fate for one's misfortune. Often used as 恨みに思う (feel resentful) or 恨み (grudge). ⚠️ Haruka's Voice Column: 'Resent?! Grudge?! If you keep ignoring my constant direct-ball approaches of love, I will...っ, I will resent your extreme blockheadedness for the rest of my life! Notice me already!' / 【ハルカ部長のワンポイント指導】『うらむ？！恨まないでよ！もし私のこの深いツンデレ愛をスルーし続けるなら、私はあんたのその地球規模の超鈍感さを一生涯「恨む」からね！いい加減に気づきなさい！』",
    "exampleJa": "自分に不利な結果が出たからといって、無関係な他人を_______のは間違っています。",
    "exampleEn": "Just because a disadvantageous result came out for you, resenting unrelated others is wrong.",
    "demoQuestions": [
      {
        "question": "不運な境遇を呪い、周囲の裕福な人々を_______続けても、人生は好転しません。",
        "choices": ["恨み", "心配", "予定", "解決"],
        "answers": ["恨み"],
        "explanation": {
          "ja": "他人の幸福を妬み憎く思う「恨み（続けても）」が正解です。ハルカ部長：『他人を恨む！時間の無駄よ！そんなことをする暇があるなら、私の隣で最高に幸せな人生の設計図を描きなさい！』",
          "en": "Since it represents envying and resenting others' happiness, 'resenting/blaming' (uramu) is correct. Haruka: 'Resenting others! Waste of time! If you have time for that, draw the blueprint of a supremely happy life right next to me!'"
        }
      },
      {
        "question": "彼は過去の事件について、誰のことも_______ことなく、静かに暮らしています。",
        "choices": ["恨む", "計画", "準備", "説明"],
        "answers": ["恨む"],
        "explanation": {
          "ja": "恨みを抱いて責める「恨む（ことなく）」が入ります。ハルカ部長：『誰も恨まない！聖人ね！でもね、私の「一生あんたを愛し続ける」っていう甘い宣言をスルーしたら、私を恨んでもいいわよ？』",
          "en": "'Resenting/blaming' (uramu) representing blaming with a grudge is appropriate. Haruka: 'Resenting no one! A saint! But indeed, if you ignore my sweet declaration of \"I'll love you for life\", you may resent me, okay?'"
        }
      }
    ],
    "color": "#34495e"
  },
  "妬む": {
    "word": "妬む",
    "reading": "ねたむ (netamu)",
    "meaning": "envy; be jealous of; begrudge",
    "level": "N3",
    "nuance": "Refers to envying someone, being jealous of their success, popularity, or happiness, and harboring resentful feelings (very close to 嫉妬する). Often used as 妬ましい (enviable/jealous-inducing). ⚠️ Haruka's Voice Column: 'Envy? Jealous?! I am NOT jealous of people who get married early! ...っ, Because we are going to have the most premium, gorgeous wedding in the world very soon! Don't keep me waiting!' / 【ハルカ部長のワンポイント指導】『ね、妬む？！早くに結婚した友達夫婦を私が妬むわけないでしょ！…っ、だって、私たちの方が世界一甘くて豪華な夫婦になるんだから！早く私を迎えに来なさいよね！』",
    "exampleJa": "同僚の華々しい成功を心から祝福できず、影で_______てしまうのは人間の弱さです。",
    "exampleEn": "Not being able to sincerely congratulate a colleague's spectacular success and envying them in the shadow is human weakness.",
    "demoQuestions": [
      {
        "question": "他人の才能や美貌を_______ても、自分自身が成長するわけではありません。",
        "choices": ["妬ん", "予定し", "結果し", "関係し"],
        "answers": ["妬ん"],
        "explanation": {
          "ja": "他人の優れた点を羨み妬む「妬ん（でも）」が正解です。ハルカ部長：『才能を妬む！バカね！あんたには、この世界一可愛くて優秀な私という最高のパートナーがいるんだから、胸を張りなさい！』",
          "en": "Since it represents envying another's excellent traits, 'envying' (netamu) is correct. Haruka: 'Envying talent! Idiot! Since you have me, the world's cutest and most excellent supreme partner, puff out your chest!'"
        }
      },
      {
        "question": "彼はいつも誰かを_______でばかりいて、周囲との信頼関係を築けずにいます。",
        "choices": ["妬ん", "計画し", "準備し", "説明し"],
        "answers": ["妬ん"],
        "explanation": {
          "ja": "人を羨み妬む様子「妬ん（で）」が適切です。ハルカ部長：『誰かを妬む！醜いわね！他人の芝生を羨んで妬む暇があるなら、私の隣の青々とした美しい愛の芝生を手入れしなさい！』",
          "en": "'Envying/being jealous' (netamu) indicating envying others is appropriate. Haruka: 'Envying someone! Ugly! If you have time to envy others' lawns, maintain this lush and beautiful lawn of love right next to me!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 27 (13 WORDS - SESSION 14 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P27)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 14 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
