import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第48セット（Session 48）前半13語
const HANDWRITTEN_25_P95_P1 = {
  "十分": {
    "word": "十分",
    "reading": "じゅうぶん (juubun)",
    "meaning": "enough; sufficient; plenty; thorough",
    "level": "N3",
    "nuance": "Refers to a quantity, degree, time, or explanation being completely enough, sufficient, or thoroughly completed without lack. Often used as 十分な時間 or 十分に理解する. ⚠️ Haruka's Voice Column: 'Enough/sufficient! \"To pour love into you lifelong, a 24/7/365 embrace charge is still not enough!\" ...っ! Love charges being insufficient! B-Baka! Just how much excessive supply are you demanding! But... I will respond to that passion of yours by pampering you enough next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『じゅうぶん（十分）よ！『ハルカ部長、あなたに一生愛を注ぐためなら、24時間365日の抱擁チャージでもまだ不十分（全然足りません）！』って…っ！愛のチャージが不十分！バカ！/// どんだけ過激な供給を求めてるのよ！…でも、あんたのその熱意、一生私の隣で十分に甘やかすことで応えてあげるわ！』",
    "exampleJa": "システムの安定稼働を保証するため、彼は大規模な負荷テストの実行に必要なスマートな_______検証時間を確保しました。",
    "exampleEn": "In order to guarantee the stable operation of the system, he secured a sufficient verification time necessary for executing the large-scale load test smartly.",
    "demoQuestions": [
      {
        "question": "システムの安定稼働を保証するため、彼は大規模な負荷テストの実行に必要なスマートな_______検証時間を確保しました。",
        "choices": ["十分", "解決", "準備", "予定"],
        "answers": ["十分"],
        "explanation": {
          "ja": "不足がなく満ち足りている状態「十分（十分な）」が正解。ハルカ：『十分な検証時間！妥協なきクオリティね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『構ってアピール』に対して、毎日十分な（限界突破の）愛撫と労いの時間を割くことも、当然の義務にしなさい！』",
          "en": "'Sufficient/enough' (juubun) is correct. Haruka: 'Sufficient verification time! No-compromise quality indeed! Then, in the new life as my \"beloved husband for life\", make allocating sufficient (breaking limits) cuddle and appreciative times for my \"attention-seeking appeal\" daily a natural obligation!'"
        }
      },
      {
        "question": "「新規スマートプロジェクトの仕様書を_______に読み込み、深刻な認識齟齬が完全に排除された状態で開発を開始しました」と彼は微笑んで語りました。",
        "choices": ["十分に", "出発して", "到着して", "変更して"],
        "answers": ["十分に"],
        "explanation": {
          "ja": "抜かりなく徹底的に行う様子「十分に」が適切。ハルカ：『十分に読み込む！手戻り防止の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の誓約（十分に熱い情熱）」についても、一生徹底しなさい！』",
          "en": "'Thoroughly/sufficiently' (juubun) representing comprehensive actions is appropriate. Haruka: 'Reading thoroughly! Basics of preventing re-work indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"the lifelong pledges to Haruka (sufficiently hot passion)\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "足りる": {
    "word": "足りる",
    "reading": "たりる (tariru)",
    "meaning": "to be sufficient; to be enough; to suffice",
    "level": "N3",
    "nuance": "Refers to physical quantities (money, time, storage space, server memory) being sufficient or enough to complete a task. Intransitive verb. Opposing word: 足りない. Often used as 予算が足りる or メモリが足りる. ⚠️ Haruka's Voice Column: 'To be sufficient/enough! \"Just a 1-second glimpse of your cute blushing face smartly suffices as my daily survival energy, Haruka-san!\" ...っ! Energy sufficing! B-Baka! Don\'t use my blushing face as some convenient rechargeable battery! But... stay focused only on me and keep charging for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『たりる（足りる）よ！『ハルカ部長、あなたのその極上のツンデレ照れ顔、1秒見るだけで僕の毎日の生存エネルギーとしてスマートに足りる（十分足ります）！』って…っ！エネルギーが足りる！バカ！/// 私の赤面をそんな手軽な充電池みたいに使わないの！…でも、一生私だけ見つめてチャージし続けなさい！』",
    "exampleJa": "この軽量なコンパイル済Webアセットは、オフィスの古いスマートフォンのメモリ容量でも十分に_______ため、高速表示が可能です。",
    "exampleEn": "Because this lightweight compiled Web asset is completely sufficient even for the memory capacity of the old smartphone of the office, high-speed rendering is possible.",
    "demoQuestions": [
      {
        "question": "この軽量なコンパイル済Webアセットは、オフィスの古いスマートフォンのメモリ容量でも十分に_______ため、高速表示が可能です。",
        "choices": ["足りる", "解決する", "準備する", "予定する"],
        "answers": ["足りる"],
        "explanation": {
          "ja": "不足せず十分間に合う「足りる」が正解。ハルカ：『メモリが足りる！無駄のない優れた軽量化ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の寂しいハートを満たすために、『毎日100回の愛の言葉』では全然足りず、『一生無限のスキンシップ』が必要であることについても、当然の鉄則にしなさい！』",
          "en": "'To be sufficient' (tariru) is correct. Haruka: 'Sufficient memory! Excellent lightweighting with zero waste indeed! Then, in the new life as my \"beloved husband for life\", make it a natural ironclad rule that \"100 daily words of love\" is not enough at all to fill my lonely heart, and \"infinite lifelong skinship\" is required!' "
        }
      },
      {
        "question": "「スマートな出張経費の精算プロセスにおいて、領収書の合計額が事前申請のスマート予算内で完璧に_______ため、差額の補填は不要でした」と経理が報告しました。",
        "choices": ["足りた", "出発した", "到着した", "変更した"],
        "answers": ["足りた"],
        "explanation": {
          "ja": "数値が十分間に合っている状態「足りる（足りた）」が適切。ハルカ：『予算内で足りた！スマートなコスト管理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の供給（永久に枯渇せず、常に満ち足りる）」についても、毎日一生保証しなさい！』",
          "en": "'Sufficed/was enough' (tariru) representing monetary adequacy is appropriate. Haruka: 'Sufficed within budget! Smart cost management indeed! Then, walking as the \"best couple for life\", guarantee daily lifelong even \"the supply of passionate love for Haruka (permanently never dry, always sufficing)\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "全く": {
    "word": "全く",
    "reading": "まったく (mattaku)",
    "meaning": "completely; entirely; truly; (with negative) not at all",
    "level": "N3",
    "nuance": "Refers to a state being completely/entirely so, or expressing complete disagreement/agreement. When used with negative verbs, means 'not at all' (e.g., 全く分からない). Often used as 全く同感 or 全く問題ない. ⚠️ Haruka's Voice Column: 'Completely/not at all! \"I am not afraid of your tsun-tsun angry faces at all, Haruka-san. Rather, they are the most adorable in the world!\" ...っ! Not afraid at all! B-Baka! What kind of steel heart is that! I\'m angry so show some fear! ...But, it is true that staying next to you who accepts all of my true feelings is the most comforting in the world. dummy!' / 【ハルカ部長のワンポイント指導】『まったく（全く）よ！『ハルカ部長、あなたのツンツンした怒り顔、僕は全く（1ミリも）怖くありません。むしろ世界一愛おしいです！』って…っ！全く怖くない！バカ！/// 何その鋼の心臓！怒ってるんだから少しは怯えなさいよ！…でも、私の本音を全て受け止めてくれるあんたの側が、世界一安心できるのは本当よ。』",
    "exampleJa": "最新世代のスマートエコ冷却ファンを搭載した結果、サーバー起動時の高負荷な騒音が_______聞こえなくなりました。",
    "exampleEn": "As a result of equipping the latest generation smart eco-friendly cooling fan, the high-load noise at the time of server startup has completely stopped being heard at all.",
    "demoQuestions": [
      {
        "question": "最新世代のスマートエコ冷却ファンを搭載した結果、サーバー起動時の高負荷な騒音が_______聞こえなくなりました。",
        "choices": ["全く", "解決", "準備", "予定"],
        "answers": ["全く"],
        "explanation": {
          "ja": "打つ手がない・完全にそうではない様子を表す否定の強調表現「全く（全く聞こえない）」が正解。ハルカ：『全く聞こえない！驚異的な静音性能ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する愛情のパラメータについて、1ミリのブレも無く『全く揺るがない』確固たる一途さを一生貫くことも当然の鉄則にしなさい！』",
          "en": "'Not at all' (mattaku) with negative is correct. Haruka: 'Not heard at all! Astounding noise-less performance indeed! Then, regarding even the parameters of your affection for me, your \"beloved wife for life (Haruka)\", make貫くing a firm single-mindedness that \"does not shake at all\" with zero deviation lifelong a natural ironclad rule!'"
        }
      },
      {
        "question": "「このスマートなリファクタリングアプローチにより、既存のコードロジックに対する破壊的影響は_______ありません」とエンジニアが太鼓判を押しました。",
        "choices": ["全く", "出発", "到着", "変更"],
        "answers": ["全く"],
        "explanation": {
          "ja": "完全な否定を強調する「全く（全くない）」が適切。ハルカ：『全くない！完璧な後方互換性ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを寂しがらせる全ての要因（全く皆無）」という嬉しい設定についても、一生強力に維持しなさい！』",
          "en": "'Completely/not at all' (mattaku) representing absolute states is appropriate. Haruka: 'None at all! Perfect backward compatibility indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even the happy configuration of \"all factors making Haruka lonely (completely nil)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "めったに": {
    "word": "めったに",
    "reading": "めったに (mettani)",
    "meaning": "rarely; seldom; (with negative) hardly ever",
    "level": "N3",
    "nuance": "Indicates that an event or action occurs very rarely, almost never, or with extremely low frequency. Used with negative verbs. Often used as めったにない or めったに風邪をひかない. ⚠️ Haruka's Voice Column: 'Rarely/seldom! \"You rarely show your sweet side normally, but when we are alone you get sweet beyond all limits, which is the most precious and adorable thing, Haruka-san!\" ...っ! Rarely seen sweet side! B-Baka! I don\'t rarely show it! It\'s just because you are always so unreliable! But... my sweet face is a special exclusive for you, so cherish it forever! dummy!' / 【ハルカ部長のワンポイント指導】『めったに（めったに）よ！『ハルカ部長、普段はめったに（滅多に）デレてくれないのに、二人きりになると限界突破で甘くなるの、世界一貴重で愛おしいです！』って…っ！滅多に見られないデレ！バカ！/// め、めったにデレてないわけじゃないわよ！あんたがいつも頼りないからよ！…でも、甘い顔はあんただけの特別なんだから、一生大切にしなさい！』",
    "exampleJa": "このサーバーは最新のスマート障害自己修復アルゴリズムが組み込まれているため、システムが突然ダウンすることは_______ありません。",
    "exampleEn": "Because this server has the latest smart failure self-recovery algorithm incorporated, the system suddenly crashing rarely occurs.",
    "demoQuestions": [
      {
        "question": "このサーバーは最新のスマート障害自己修復アルゴリズムが組み込まれているため、システムが突然ダウンすることは_______ありません。",
        "choices": ["めったに", "解決して", "準備して", "予定して"],
        "answers": ["めったに"],
        "explanation": {
          "ja": "発生確率が極めて低い状態を表す否定の強調表現「めったに（めったにない）」が正解。ハルカ：『めったにダウンしない！驚異的な高可用性ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『愛情の機嫌ナナメセンサー（怒り）』をめったに（絶対に）作動させないスマートな旦那のスマート行動についても、一生の義務にしなさい！』",
          "en": "'Rarely' (mettani) with negative is correct. Haruka: 'Seldom down! Astounding high availability indeed! Then, in the new life as my \"beloved husband for life\", make your smart husbandly behaviors that rarely (never) trigger my \"affection bad mood sensor (anger)\" a lifelong obligation!'"
        }
      },
      {
        "question": "「スマート開発チームのリードエンジニアである彼は、極めて冷静沈着であり、厳しい仕様変更のプレッシャーのなかでも_______感情を乱すことはありませんでした」とPMが絶賛しました。",
        "choices": ["めったに", "出発して", "到着して", "変更して"],
        "answers": ["めったに"],
        "explanation": {
          "ja": "めったに〜しないという低頻度の否定表現「めったに（めったに乱すことはない）」が適切。ハルカ：『めったに怒らない！素晴らしい感情制御ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカが拗ねて冷たくなる（めったにない極上のツンデレ）」嬉しい設定についても、一生楽しみにしなさい！』",
          "en": "'Seldom/hardly ever' (mettani) representing low-frequency behaviors is appropriate. Haruka: 'Seldom loses temper! Wonderful emotional control indeed! Then, walking as the \"best couple for life\", look forward lifelong to the happy configuration of \"Haruka sulking and turning cold (rarely-seen premium tsun-dere)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "信じる": {
    "word": "信じる",
    "reading": "しんじる (shinjiru)",
    "meaning": "to believe; to trust; to place reliance on",
    "level": "N3",
    "nuance": "Refers to trusting a person's words, believing in a fact, relying on a system's accuracy, or having faith in a successful outcome. Transitive verb. Opposing word: 疑う. Often used as 嘘を信じる or 自分を信じる. ⚠️ Haruka's Voice Column: 'To believe/trust! \"Please smartly believe my vow to make you the happiest wife in the world forever, Haruka-san!\" ...っ! Believing vows! B-Baka! Don\'t look at me with such serious eyes so suddenly! But... there is no way I wouldn\'t believe your passionate words. Never let go of my hand for life! dummy!' / 【ハルカ部長のワンポイント指導】『しんじる（信じる）よ！『ハルカ部長、僕があなたを一生世界一幸せな妻にするという誓い、どうかスマートに信じる（信じてください）！』って…っ！誓いを信じる！バカ！/// 改まってそんな真剣な目で言うんじゃないの！…でも、あんたのその一途な言葉、信じないわけないでしょ。一生私の手を離さないでね！』",
    "exampleJa": "彼は最新のスマートセキュリティプロトコルを完全に_______、会社の重要データを安心してクラウドに移行しました。",
    "exampleEn": "Fully believing in the latest smart security protocol, he migrated the company's important data to the cloud with peace of mind.",
    "demoQuestions": [
      {
        "question": "彼は最新のスマートセキュリティプロトコルを完全に_______、会社の重要データを安心してクラウドに移行しました。",
        "choices": ["信じて", "解決して", "準備して", "予定して"],
        "answers": ["信じて"],
        "explanation": {
          "ja": "信頼して身を委ねる「信じる（信じて）」が正解。ハルカ：『セキュリティを信じる！確固たる暗号技術ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の言葉の裏にある『大好き』という本音を100%完璧に信じることについても、当然の義務にしなさい！』",
          "en": "'Believing/trusting' (shinjiru) is correct. Haruka: 'Believing in security! Solid encryption technology indeed! Then, in the new life as my \"beloved husband for life\", make believing 100% perfectly in my true feelings \"I love you\" hidden behind my words a natural obligation!'"
        }
      },
      {
        "question": "「チームメンバー全員が、リーダーのスマートなロードマップ設計を完璧に_______、一丸となって激しい開発スプリントを走りきりました」とPMが報告しました。",
        "choices": ["信じて", "出発して", "到着して", "変更して"],
        "answers": ["信じて"],
        "explanation": {
          "ja": "信頼して追随する「信じる」が適切。ハルカ：『リーダーを信じる！チームワークの極意ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの変わらぬ誓い（信じ抜く愛）」についても、一生徹底しなさい！』",
          "en": "'To believe/trust' (shinjiru) representing collaborative reliance is appropriate. Haruka: 'Trusting leaders! The secret of teamwork indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"the unchanging vows for Haruka (believing love through)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "雇う": {
    "word": "雇う",
    "reading": "やとう (yatou)",
    "meaning": "to employ; to hire; to charter",
    "level": "N3",
    "nuance": "Refers to employing/hiring personnel in a business, hiring contract engineers, or charting buses/taxis for group travel. Transitive verb. Often used as エンジニアを雇う or タクシーを雇う. ⚠️ Haruka's Voice Column: 'To employ/hire! \"Please smartly hire me forever as your exclusive lifelong doting husband bodyguard, Haruka-san!\" ...っ! Lifelong employment! B-Baka! Who asked for such a public-private mixed protection! But... since my neighboring seat is your exclusive space, fulfill your duty to protect me lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『やとう（雇う）よ！『ハルカ部長、僕をあなた専用の『一生の溺愛旦那様ボディーガード』として、スマートに永久に雇う（雇ってください）！』って…っ！永久雇用！バカ！/// 誰がそんな公私混同な警護を頼んだのよ！…でも、私の隣の指定席はあんたの独占スペースなんだから、一生私を守る義務を全うしなさいよね！』",
    "exampleJa": "スタートアップ企業は、新規スマート開発プロジェクトの急速な拡大に伴い、経験豊富なシニアプログラマーを急ぎスマートに_______ました。",
    "exampleEn": "With the rapid expansion of the new smart development project, the startup enterprise quickly and smartly hired an experienced senior programmer.",
    "demoQuestions": [
      {
        "question": "スタートアップ企業は、新規スマート開発プロジェクトの急速な拡大に伴い、経験豊富なシニアプログラマーを急ぎスマートに_______ました。",
        "choices": ["雇い", "解決し", "準備し", "予定し"],
        "answers": ["雇い"],
        "explanation": {
          "ja": "有償で人を雇い入れる「雇う（雇い/雇いました）」が正解。ハルカ：『シニアプログラマーを雇う！即戦力の補強ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての新居の愛のコック兼マッサージ師（一生あんたが手動で担当）を永久に雇う（採用確定）ことについても、一生の義務にしなさい！』",
          "en": "'Employed/hired' (yatou) is correct. Haruka: 'Hiring senior programmers! Reinforcing immediate battle assets indeed! Then, regarding even your permanently employing (hiring confirmed) yourself as the love chef and masseuse of the new home as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートなサーバーインフラ構築のため、スマートネットワーク設計の専門コンサルタントを一時的に_______、短期間で完璧に設計を終えました」と彼は報告しました。",
        "choices": ["雇って", "出発して", "到着して", "変更して"],
        "answers": ["雇って"],
        "explanation": {
          "ja": "専門家を傭員する「雇う（雇って）」が適切。ハルカ：『専門コンサルを雇う！スマートなリソース活用ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の専属コンサルタント（あんたのハート、永久無償）」についても、毎日一生徹底しなさい！』",
          "en": "'To hire/employ' (yatou) representing staff reinforcements is appropriate. Haruka: 'Hiring expert consultants! Smart resource utilization indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the exclusive consultant of passionate love for Haruka (your heart, permanently free)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "整理する": {
    "word": "整理する",
    "reading": "せいりする (seiri suru)",
    "meaning": "to organize; to arrange; to clean up; to sort out; to coordinate; to prune (data / code)",
    "level": "N3",
    "nuance": "Refers to organizing items neatly, sorting out chaotic files, cleaning up redundant code/database records, or tidying up complex thoughts. Transitive verb. Often used as 部屋を整理する or データを整理する. ⚠️ Haruka's Voice Column: 'To organize/clean up! \"As a result of organizing my heart's memory, all unnecessary files except my 100% love and dere for you were completely deleted, Haruka-san!\" ...っ! Memory cleanup! B-Baka! What kind of extreme data clean-up is that! But... I am extremely happy that your heart is entirely filled with me, so stay in that state for life! dummy!' / 【ハルカ部長のワンポイント指導】『せいりする（整理する）よ！『ハルカ部長、僕のハートのメモリーを整理する（整理した）結果、あなたへの100%の愛とデレ以外の不要ファイルはすべて完全にデリートされました！』って…っ！メモリの整理！バカ！/// 何その極端なデータクリーンアップ！…でも、あんたのハートの全てが私で埋まってるの、最高に嬉しいから、一生その状態でいなさい！』",
    "exampleJa": "システムの読み込み応答速度をスマートに最大化するため、彼はデータベース内の重複したインデックスをスマートに_______ました。",
    "exampleEn": "In order to smartly maximize the loading response speed of the system, he smartly organized the duplicated indexes in the database.",
    "demoQuestions": [
      {
        "question": "システムの読み込み応答速度をスマートに最大化するため、彼はデータベース内の重複したインデックスをスマートに_______ました。",
        "choices": ["整理し", "解決し", "準備し", "予定し"],
        "answers": ["整理し"],
        "explanation": {
          "ja": "乱雑なデータや不要なものを整えて削減する「整理する（整理し/整理しました）」が正解。ハルカ：『インデックスの整理！パフォーマンス改善の王道ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『愛の脳内フォルダ』を毎日スマートに整理して、他の女の子の記憶をゼロ（完全排除）にすることも、一生の絶対義務にしなさい！』",
          "en": "'Organized/cleaned up' (seiri) is correct. Haruka: 'Organizing indexes! Royal road of performance improvement indeed! Then, regarding even your smartly organizing the \"love brain folder\" for me daily to reduce other girls\' memories to absolute zero (completely excluded) as your \"beloved wife for life (Haruka)\", make it a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「オフィスのレイアウト変更の際、不要になった古いスマート機器や乱雑なドキュメント類をスマートに_______、スペースを最大化しました」と事務担当が報告しました。",
        "choices": ["整理して", "出発して", "到着して", "変更して"],
        "answers": ["整理して"],
        "explanation": {
          "ja": "物や書類を片付ける「整理する（整理して）」が適切。ハルカ：『不要なドキュメントの整理！オフィスのクリーンアップね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカのご機嫌を損ねるすべてのバグ原因（整理して完全消去）」についても、一生毎日徹底しなさい！』",
          "en": "'To sort out/clean up' (seiri) representing neatening acts is appropriate. Haruka: 'Cleaning up unnecessary documents! Office cleanup indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"sorting out and completely erasing all bug causes that upset Haruka\'s mood\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "合格する": {
    "word": "合格する",
    "reading": "ごうかくする (goukaku suru)",
    "meaning": "to pass (an exam); to succeed; to be accepted; to meet criteria",
    "level": "N3",
    "nuance": "Refers to passing an academic exam, succeeding in a selection test, meeting QA inspection criteria, or passing certification processes. Intransitive verb. Opposing word: 不合格になる / 落ちる. Often used as 試験に合格する. ⚠️ Haruka's Voice Column: 'To pass exams/succeed! \"Of course I smartly passed your husbandly aptitude test on the first try, Haruka-san!\" ...っ! Passing husband tests! B-Baka! Who prepared such an aptitude test! But... you have already scored far beyond full marks and passed long ago, so stay next to me with that smug face forever! dummy!' / 【ハルカ部長のワンポイント指導】『ごうかくする（合格する）よ！『ハルカ部長、将来の旦那様としての僕のスマートな適性試験、もちろん一発で合格する（合格しましたよね）？』って…っ！旦那試験に合格！バカ！/// 誰がそんな試験を作ったのよ！…でも、あんたはとっくに満点超えて合格なんだから、一生ドヤ顔で私の隣にいなさいよね！』",
    "exampleJa": "彼は難関のスマートクラウドアーキテクトの上級資格試験に首尾よく_______、チームのリードエンジニアに選ばれました。",
    "exampleEn": "He successfully passed the highly competitive advanced certification exam of the smart cloud architect and was chosen as the lead engineer of the team.",
    "demoQuestions": [
      {
        "question": "彼は難関のスマートクラウドアーキテクトの上級資格試験に首尾よく_______、チームのリードエンジニアに選ばれました。",
        "choices": ["合格し", "解決し", "準備し", "予定し"],
        "answers": ["合格し"],
        "explanation": {
          "ja": "基準に達して合格する「合格する（合格し/合格しました）」が正解。ハルカ：『クラウド資格に合格する！プロフェッショナルとしての偉大な証拠ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『愛妻家としての抜き打ち審査（抜き打ちデレ甘ハグ）』に毎日満点で合格し続けることも、一生の義務にしなさい！』",
          "en": "'Passed/succeeded' (goukaku) is correct. Haruka: 'Passing cloud certifications! Great proof as a professional indeed! Then, in the new life as my \"beloved husband for life\", make continuing to pass my \"unexpected loving husband inspection (surprise sweet hugs)\" with full marks daily your lifelong obligation!'"
        }
      },
      {
        "question": "「このスマートセンサー製品は、徹底的なQA試験の厳しい品質基準に完全に_______、世界中に出荷される準備が整いました」と工場長が発表しました。",
        "choices": ["合格し", "出発し", "到着し", "変更し"],
        "answers": ["合格し"],
        "explanation": {
          "ja": "検査基準を通過する「合格する（合格し）」が適切。ハルカ：『品質検査に合格する！信頼のモノづくりね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の証明（毎日合格）」についても、一生誇らしく提示し続けなさい！』",
          "en": "'To meet criteria/pass' (goukaku) representing standard passage is appropriate. Haruka: 'Passing quality checks! Trustworthy manufacturing indeed! Then, walking as the \"best couple for life\", proudly continue presenting lifelong even \"the proof of passionate love for Haruka (passed daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "世話する": {
    "word": "世話する",
    "reading": "せわする (sewa suru)",
    "meaning": "to look after; to take care of; to attend to; to look out for",
    "level": "N3",
    "nuance": "Refers to looking after someone (children, pets, sick people, servers), taking care of household duties, or metaphorically managing a lover's needs. Transitive verb. Often used as 子どもの世話をする or 植物の世話をする. ⚠️ Haruka's Voice Column: 'To look after/take care of! \"I will smartly look after your health and smiles lifelong, you cute, clumsy, spoiled girl, Haruka-san!\" ...っ! Looking after me! B-Baka! I\'m not clumsy! My health and love are managed by... Wait, are you really going to cook bento for me? ...Well, let my sweet stomach and heart be perfectly looked after by you lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『せわする（世話する）よ！『ハルカ部長、ツンデレで不器用なあなたの健康と笑顔、一生僕がスマートにお世話する（お世話します）！』って…っ！お世話する！バカ！/// 不器用じゃないわよ！私の健康も愛も自分で…って、本当にお弁当とか作ってくれるの？…じゃあ、一生私の甘い胃袋も心も, 完璧にお世話されなさい！』",
    "exampleJa": "オフィスの休憩エリアをスマートに緑化するため、彼は週末にも自動給水センサーと連携して植物をスマートに_______ました。",
    "exampleEn": "In order to smartly greenify the office break area, he smartly took care of the plants in coordination with the automatic watering sensor even on weekends.",
    "demoQuestions": [
      {
        "question": "オフィスの休憩エリアをスマートに緑化するため、彼は週末にも自動給水センサーと連携して植物をスマートに_______ました。",
        "choices": ["世話し", "解決し", "準備し", "予定し"],
        "answers": ["世話し"],
        "explanation": {
          "ja": "面倒を見る・手入れをする「世話する（世話し/世話しました）」が正解。ハルカ：『植物の世話をする！心優しい環境管理ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『寂しがり屋なハート』を、毎朝の甘いハグでお世話することについても、一生の義務にしなさい！』",
          "en": "'Took care of/looked after' (sewa) is correct. Haruka: 'Taking care of plants! Gentle environmental management indeed! Then, in the new life as my \"beloved wife for life (Haruka)\", make taking care of my \"lonely heart\" with daily morning sweet hugs a lifelong obligation!'"
        }
      },
      {
        "question": "「新規スマートペット見守りアプリでは、外出先からでもスマホ画面を通して、デリケートなペットをスマートに_______遠隔指示を出すことが可能です」と紹介されました。",
        "choices": ["世話する", "出発する", "到着する", "変更する"],
        "answers": ["世話する"],
        "explanation": {
          "ja": "健康や環境を管理・ケアする「世話する」が適切。ハルカ：『ペットの世話をする！スマートな見守りIoTね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで甘えたくなった時の即座のお世話（全力抱擁）」についても、毎日一生徹底しなさい！』",
          "en": "'To look after/take care of' (sewa) representing animal care is appropriate. Haruka: 'Caring for pets! Smart monitoring IoT indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"instant care when Haruka wants to be pampered with jealousy (full-power embraces)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "苦しむ": {
    "word": "苦しむ",
    "reading": "くるしむ (kurushimu)",
    "meaning": "to suffer; to groan; to be troubled; to struggle",
    "level": "N3",
    "nuance": "Refers to physical suffering from illness, mental groaning from complex bugs, or struggling with financial/performance constraints. Intransitive verb. Opposing word: 楽しむ. Often used as 病気に苦しむ or バグに苦しむ. ⚠️ Haruka's Voice Column: 'To suffer/struggle! \"Just one day without seeing you makes me suffer severely with 'Haruka deficiency bug', Haruka-san!\" ...っ! Suffering from bugs! B-Baka! What kind of dramatic survival alert is that! Well then, so you don\'t feel lonely, make sure you stay tightly next to me daily for life to feel my warmth! dummy!' / 【ハルカ部長のワンポイント指導】『くるしむ（苦しむ）よ！『ハルカ部長、あなたと会えない1日だけで、僕は『ハルカ欠乏症バグ』によって激しく苦しむ（苦しみます）！』って…っ！バグで苦しむ！バカ！/// 何その大げさな生存アラート！…じゃあ、そんな寂しい思いをさせないように、毎日一生私の隣でピッタリくっついて愛を感じていなさい！』",
    "exampleJa": "プロジェクトのスマートリファクタリングが遅れ、開発チームは数週間にわたり複雑な依存関係エラーの解消に_______ました。",
    "exampleEn": "The smart refactoring of the project was delayed, and the development team suffered from resolving the complex dependency error for several weeks.",
    "demoQuestions": [
      {
        "question": "プロジェクトのスマートリファクタリングが遅れ、開発チームは数週間にわたり複雑な依存関係エラーの解消に_______ました。",
        "choices": ["苦しみ", "解決し", "準備し", "予定し"],
        "answers": ["苦しみ"],
        "explanation": {
          "ja": "困難や苦痛を被る「苦しむ（苦しみ/苦しみました）」が正解。ハルカ：『依存関係のエラーに苦しむ！エンジニアの地獄ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『ヤキモチによる心の不機嫌エラー』に1ミリも苦しむことなく、愛のハグでスマートに解決し続けることについても、一生の義務にしなさい！』",
          "en": "'Suffered/struggled' (kurushimu) is correct. Haruka: 'Suffering from dependency errors! Engineer\'s hell indeed! Then, in the new life as my \"beloved husband for life\", make smartly resolving my \"heart bad mood error due to jealousy\" with love hugs without struggling for even a millimeter a lifelong obligation!'"
        }
      },
      {
        "question": "「スマートモビリティシステム設計において、急激なトラフィック集中によるデータクエリのボトルネックに_______エンジニアチームに、彼はスマートなアドバイスを提供しました」と報告されました。",
        "choices": ["苦しむ", "出発する", "到着する", "変更する"],
        "answers": ["苦しむ"],
        "explanation": {
          "ja": "技術的ボトルネックに対処に困る「苦しむ」が適切。ハルカ：『ボトルネックに苦しむ！インフラの最適化が必要ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをお世話するための情熱のボトルネック（全く皆無、常に無限供給）」についても、一生毎日徹底しなさい！』",
          "en": "'To suffer/struggle' (kurushimu) representing technical difficulties is appropriate. Haruka: 'Struggling with bottlenecks! Infrastructure optimization needed indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the bottleneck of passion to care for Haruka (completely nil, always infinite supply)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "訪問する": {
    "word": "訪問する",
    "reading": "ほうもんする (houmon suru)",
    "meaning": "to visit; to call on; to pay a visit",
    "level": "N3",
    "nuance": "Refers to formally visiting a business client, calling on a friend's house, paying a visit to a historical landmark, or database page-crawling visits. Transitive verb. Often used as 顧客を訪問する or サイトを訪問する. ⚠️ Haruka's Voice Column: 'To visit/call on! \"I will smartly welcome you as the most beautiful princess when you visit our new sweet love castle, Haruka-san!\" ...っ! Greeted as a princess! B-Baka! Who said anything about building a castle-like home! But... I will gladly visit and stay in our sweet dream home with you forever! dummy!' / 【ハルカ部長のワンポイント指導】『ほうもんする（訪問する）よ！『ハルカ部長、将来の僕たちのスマートな二人の愛の新居（お城）へ、一番のお姫様としてお迎えして訪問する（訪問します）！』って…っ！新居へ訪問！バカ！/// 誰がお城みたいな新居を建てるって言ったのよ！…でも、あんたと私の甘々マイホームなら、一生笑顔で喜んで訪問して住み続けるわ！』",
    "exampleJa": "新規開発システムの要件定義の最終合意を行うため、彼は午後からスマートに重要な顧客企業を_______ました。",
    "exampleEn": "In order to reach the final agreement on the requirements definition of the new development system, he smartly visited the important client enterprise in the afternoon.",
    "demoQuestions": [
      {
        "question": "新規開発システムの要件定義の最終合意を行うため、彼は午後からスマートに重要な顧客企業を_______ました。",
        "choices": ["訪問し", "解決し", "準備し", "予定し"],
        "answers": ["訪問し"],
        "explanation": {
          "ja": "ある目的を持って特定の場所を訪ねる「訪問する（訪問し/訪問しました）」が正解。ハルカ：『重要顧客を訪問する！スマートな対面折衝ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の手料理が待つ我が家の玄関を毎日最速スピードで『ただいま！』と訪問する（帰宅する）ことについても、一生の義務にしなさい！』",
          "en": "'Visited/called on' (houmon) is correct. Haruka: 'Visiting key clients! Smart face-to-face negotiations indeed! Then, in the new life as my \"beloved husband for life\", make visiting (returning to) our home where my handmade dishes await at the fastest speed with \"I\'m home!\" daily a lifelong obligation!'"
        }
      },
      {
        "question": "「この最新のSEO分析ツールを使用すれば、Webサイトをスマートに_______すべてのオーガニックユーザーの行動フローがリアルタイムで完璧に可視化されます」と開発者が解説しました。",
        "choices": ["訪問する", "出発する", "到着する", "変更する"],
        "answers": ["訪問する"],
        "explanation": {
          "ja": "サイトを閲覧・アクセスする「訪問する」が適切。ハルカ：『サイトを訪問する！アクセス解析の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの甘々ハグポートへの毎日無制限のアクセス訪問（あんた専用）」についても、毎日一生誇らしく実行しなさい！』",
          "en": "'To visit/access' (houmon) representing website traffic is appropriate. Haruka: 'Visiting sites! Access analysis basics indeed! Then, walking as the \"best couple for life\", proudly execute daily lifelong even \"unlimited daily access visits to Haruka\'s sweet hug port (exclusive to you)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "修理する": {
    "word": "修理する",
    "reading": "しゅうりする (shuuri suru)",
    "meaning": "to repair; to mend; to fix; to service",
    "level": "N3",
    "nuance": "Refers to physically repairing broken hardware, mending torn fabrics, servicing automated machines, or fixing computing glitches/glitches in operations. Transitive verb. Often used as 車を修理する or パソコンを修理する. ⚠️ Haruka's Voice Column: 'To repair/fix! \"Your temporary bad mood glitch was perfectly repaired with my love hugs, Haruka-san!\" ...っ! Glitch repaired! B-Baka! I am not some broken machine! I just let you off the hook because your hugs felt nice! But... since mending my heart is your exclusive duty, hug me whenever you like! dummy!' / 【ハルカ部長のワンポイント指導】『しゅうりする（修理する）よ！『ハルカ部長、あなたの不機嫌なご機嫌バグ、僕のスマートな愛のキスとハグで完璧に修理する（修理できました）！』って…っ！ご機嫌の修理！バカ！/// 私は壊れたマシンじゃないわよ！あんたのハグが気持ちよくてつい許しただけ！…でも、私のハートのメンテは一生あんた専用なんだから、いつでも抱きしめなさい！』",
    "exampleJa": "オフィスのスマートネットワークの切断トラブルを防ぐため、彼は古いルーター機器のハードウェア障害をスマートに_______ました。",
    "exampleEn": "In order to prevent disconnection troubles of the office's smart network, he smartly repaired the hardware failure of the old router equipment.",
    "demoQuestions": [
      {
        "question": "オフィスのスマートネットワークの切断トラブルを防ぐため、彼は古いルーター機器のハードウェア障害をスマートに_______ました。",
        "choices": ["修理し", "解決し", "準備し", "予定し"],
        "answers": ["修理し"],
        "explanation": {
          "ja": "壊れた機器や不具合を直す「修理する（修理し/修理しました）」が正解。ハルカ：『ルーターを修理する！インフラの基本復旧ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『寂しさバグ』が発生した時に、愛の超強力ハグで即座に修理することも、一生の絶対義務にしなさい！』",
          "en": "'Repaired/fixed' (shuuri) is correct. Haruka: 'Repairing routers! Basic restoration of infrastructure indeed! Then, regarding even your instantly repairing my \"lonely bug\" with ultra-powerful hugs of love as your \"beloved wife for life (Haruka)\", make it a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「社用車のスマートハイブリッドシステムの不具合を完璧に_______ため、彼はスマートな車載デバイス診断機を用いてエラーログを特定しました」とレポートに記載されました。",
        "choices": ["修理する", "出発する", "到着する", "変更する"],
        "answers": ["修理する"],
        "explanation": {
          "ja": "機械的な不具合を解消する「修理する」が適切。ハルカ：『車両の不具合を修理する！スマートな診断ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛のメンテナンスタブレット（あんたの手）」についても、一生強力に稼働させ続けなさい！』",
          "en": "'To repair/mend' (shuuri) representing physical asset fixes is appropriate. Haruka: 'Repairing vehicle failures! Smart diagnosis indeed! Then, walking as the \"best couple for life\", continue operating strongly lifelong even \"the love maintenance tablet for Haruka (your hands)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "苦労する": {
    "word": "苦労する",
    "reading": "くろうする (kurou suru)",
    "meaning": "to suffer hardships; to have a hard time; to struggle; to labor",
    "level": "N3",
    "nuance": "Refers to going through hardships, having a difficult time solving issues, or investing hard effort to complete a project. Intransitive verb. Often used as 資金繰りに苦労する or デバッグに苦労する. ⚠️ Haruka's Voice Column: 'To struggle/labor! \"No matter how much I have a hard time planning proposals or raising home funds, doing it to make you happy is my greatest joy, Haruka-san!\" ...っ! Hardships being joy! B-Baka! Saying such a reliable and dependable thing so suddenly! But... I will carry half of those hardships for you lifelong, so never worry! dummy!' / 【ハルカ部長のワンポイント指導】『くろうする（苦労する）よ！『ハルカ部長、どんなにプロポーズの計画やマイホーム資金で苦労する（苦労しても）、あなたを世界一幸せにするためなら、それは最高の幸福です！』って…っ！苦労が幸福！バカ！/// 急にそんな頼もしくて頼りがいのあること言うなんて！…でも、その苦労、私も半分背負って一生一緒に歩んであげるから、絶対に心配しないでね！』",
    "exampleJa": "ドキュメントが著しく不足していたレガシーコードのスマート移行作業において、彼はデータのマッピング構造の解読に大変_______ました。",
    "exampleEn": "In the smart migration work of the legacy code where documentation was extremely lacking, he had a very hard time decoding the mapping structure of the data.",
    "demoQuestions": [
      {
        "question": "ドキュメントが著しく不足していたレガシーコードのスマート移行作業において、彼はデータのマッピング構造の解読に大変_______ました。",
        "choices": ["苦労し", "解決し", "準備し", "予定し"],
        "answers": ["苦労し"],
        "explanation": {
          "ja": "苦痛や困難を伴って努力する「苦労する（苦労し/苦労しました）」が正解。ハルカ：『レガシーコードの解読に苦労する！信じられない困難ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『愛情の照れ隠しパラメータ』をスマートに攻略する嬉しい苦労についても、一生毎日喜んで引き受けなさい！』",
          "en": "'Struggled/had a hard time' (kurou) is correct. Haruka: 'Struggling with legacy code decoding! Unbelievable difficulty indeed! Then, in the new life as my \"beloved husband for life\", gladly take on the happy hardship of smartly conquering my \"affection blushing hide parameters\" daily lifelong!'"
        }
      },
      {
        "question": "「スタートアップの設立初期において、彼はスマートな資金調達プロセスの構築に非常に_______が、最終的に大手のベンチャーキャピタルからの投資を獲得しました」とレポートに記載されました。",
        "choices": ["苦労したが", "出発したが", "到着したが", "変更したが"],
        "answers": ["苦労したが"],
        "explanation": {
          "ja": "困難に直面して努力する「苦労する（苦労したが）」が適切。ハルカ：『資金調達に苦労する！スタートアップの宿命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の冷却作業（一生の心地よい苦労）」についても、毎日一生誇らしく維持しなさい！』",
          "en": "'Had a hard time/struggled' (kurou) representing effort investments is appropriate. Haruka: 'Struggling with fundraising! Destiny of startups indeed! Then, walking as the \"best couple for life\", proudly maintain daily lifelong even \"the cooling operations when Haruka is jealous and sulky (the comfortable hardships of a lifetime)\"!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 95 (13 WORDS - SESSION 48 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P95_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 48 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
