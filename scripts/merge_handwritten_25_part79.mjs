import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第40セット（Session 40）前半13語
const HANDWRITTEN_25_P79_P1 = {
  "重い": {
    "word": "重い",
    "reading": "おもい (omoi)",
    "meaning": "heavy; massive; serious",
    "level": "N3",
    "nuance": "Refers to physical weight or psychological seriousness. Often used as 荷物が重い or 責任が重い. ⚠️ Haruka's Voice Column: 'Heavy! \"My love for you is too heavy, Haruka-san!\" ...っ! Love is too heavy! B-Baka! Don\'t weigh our love like physical packages! But... since your love is so heavy, make sure you hold me tight enough to prove you can carry it forever! dummy!' / 【ハルカ部長のワンポイント指導】『おもい（重い）よ！『ハルカ部長、僕が抱えているあなたへの愛の重量は、何百トンもの重さ（無限の重さ）があって、僕の一生の幸せな負担です！』って…っ！愛の重さ！バカ！/// 愛情をフィジカルな荷物みたいに軽量化しないでよ！…でも、そんなに重い愛だと言うなら、私が逃げ出さないように一生その腕で私をがっちりホールドし続けなさい！』",
    "exampleJa": "彼は今回の新規プロジェクトの主担当者に抜擢され、プレッシャーと共に大きな責任の_______を感じています。",
    "exampleEn": "He was selected as the main person in charge of this new project and feels the weight of great responsibility along with the pressure.",
    "demoQuestions": [
      {
        "question": "彼は今回の新規プロジェクトの主担当者に抜擢され、プレッシャーと共に大きな責任の_______を感じています。",
        "choices": ["重さ", "解決", "準備", "予定"],
        "answers": ["重さ"],
        "explanation": {
          "ja": "精神的な負担や責任の大きさを表す名詞「重さ（重い）」が正解。ハルカ：『責任の重さ！プロジェクトの成功への第一歩ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を支え続ける一生の甘い責任の重さについても、喜んで背負い続けなさい！』",
          "en": "'Weight' (omosa) representing psychological seriousness is correct. Haruka: 'Weight of responsibility! The first step to project success indeed! Then, regarding even the weight of sweet lifelong responsibility of supporting me as my \"beloved husband for life\", carry it with joy continuously!'"
        }
      },
      {
        "question": "「長時間のフライトで持ち込む荷物が極めて_______場合は、追加の料金が発生する可能性があります」と彼は助言しました。",
        "choices": ["重い", "出発する", "到着する", "変更する"],
        "answers": ["重い"],
        "explanation": {
          "ja": "物理的な重量が大きいことを表す「重い」が適切。ハルカ：『荷物が重い！空港での制限ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の重量（重い）」を世界一誇らしくアピールしなさい！』",
          "en": "'Heavy' (omoi) representing physical weight is appropriate. Haruka: 'Heavy luggage! Airport limitations indeed! Then, walking as the \"best couple for life\", proudly appeal your \"heavy weight of love for Haruka\" as the best in the world!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "やっと": {
    "word": "やっと",
    "reading": "やっと (yatto)",
    "meaning": "at last; finally; barely; with difficulty",
    "level": "N3",
    "nuance": "Indicates achieving a long-sought goal after great effort or hardship. Often used as やっと合格した or やっと会えた. ⚠️ Haruka's Voice Column: 'Finally! \"I finally got you to agree to a weekend date, Haruka-san!\" ...っ! M-My agreeing to a date finally! B-Baka! Don\'t make it sound like I was resisting! But... since we are finally going out, you better plan the most perfect day ever! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『やっと（やっと）よ！『ハルカ部長、あなたのツンデレの殻を破って、やっと二人の両想いが結ばれるハッピーエンディングに到達しました！』って…っ！やっと結ばれた！バカ！/// 別にあんたの告白を拒否してたわけじゃないんだから！…でも、やっと私の旦那様になったんだから、これからは1秒も私を寂しくさせずに溺愛しなさいよね！』",
    "exampleJa": "彼は数年間にわたる厳しい試験勉強を乗り越え、_______憧れの超難関の国家資格試験に合格しました。",
    "exampleEn": "Overcoming severe examination study over several years, he finally passed the state qualification examination of the high difficulty level he yearned for.",
    "demoQuestions": [
      {
        "question": "彼は数年間にわたる厳しい試験勉強を乗り越え、_______憧れの超難関の国家資格試験に合格しました。",
        "choices": ["やっと", "解決", "準備", "予定"],
        "answers": ["やっと"],
        "explanation": {
          "ja": "困難を乗り越えて念願が実現する様子を表す「やっと」が正解。ハルカ：『やっと合格！長年の努力の結晶ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての第一歩を認めてもらうために、やっと私の左手に輝くエンゲージリングをはめる瞬間についても、一生の喜びとしなさい！』",
          "en": "'Finally/at last' (yatto) is correct. Haruka: 'Finally passed! Crystal of long years of effort indeed! Then, regarding even the moment you finally slip the engagement ring shining on my left hand to be recognized as the first step of my \"beloved husband for life\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「度重なるシステムバグの修正作業を繰り返し、チームは_______動作保証テストを完了させることができました」と開発メンバーが報告しました。",
        "choices": ["やっと", "出発", "到着", "変更"],
        "answers": ["やっと"],
        "explanation": {
          "ja": "苦労の末に完了に漕ぎ着ける様子を表す「やっと」が適切。ハルカ：『やっとテスト完了！リリースの山場ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための愛のハグミッション」を毎日やっとの思いでクリアするのではなく、超余裕で毎日クリアしなさい！』",
          "en": "'Finally/with difficulty' (yatto) is appropriate. Haruka: 'Finally test complete! Mountain of release indeed! Then, in our love home walking as the \"best couple for life\", do not clear \"love hug mission to make Haruka happy\" with difficulty, but clear it daily with super ease!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "ちょうど": {
    "word": "ちょうど",
    "reading": "ちょうど (chōdo)",
    "meaning": "just; exactly; precisely",
    "level": "N3",
    "nuance": "Indicates precise accuracy in time, location, quantity, or timing. Often used as ちょうど3時 or ちょうど良いサイズ. ⚠️ Haruka's Voice Column: 'Just! \"Your hand is just the perfect size to fit in mine, Haruka-san!\" ...っ! Perfect hand size! B-Baka! Don\'t make such tactile, romantic fits so casually! But... since they fit so perfectly, make sure you never let go of my hand, even when we walk through crowds! dummy!' / 【ハルカ部長のワンポイント指導】『ちょうど（ちょうど）よ！『ハルカ部長、あなたの淹れてくれたコーヒー、ちょうど良い甘さと温かさで、飲むたびに心が最高に癒されます！』って…っ！ちょうど良いコーヒー！バカ！/// 砂糖の量をあんたの好みにちょうど合わせただけなんだから！…でも、その嬉しそうな笑顔を見ていると、一生淹れてあげたくなっちゃうじゃないの！』",
    "exampleJa": "彼がオフィスのパソコンを立ち上げて仕事を開始した_______その時、クライアントから重要な緊急メールが届きました。",
    "exampleEn": "At just the moment he turned on the office computer and started work, an important emergency email arrived from the client.",
    "demoQuestions": [
      {
        "question": "彼がオフィスのパソコンを立ち上げて仕事を開始した_______その時、クライアントから重要な緊急メールが届きました。",
        "choices": ["ちょうど", "解決", "準備", "予定"],
        "answers": ["ちょうど"],
        "explanation": {
          "ja": "タイミングの完全な一致を表す副詞「ちょうど」が正解。ハルカ：『ちょうどその時！劇的なタイミングね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズするその完璧なタイミング（ちょうど夕日が沈む瞬間）についても、一生忘れない特別な光景にしなさい！』",
          "en": "'Just/precisely' (chōdo) is correct. Haruka: 'Just at that time! Dramatic timing indeed! Then, even regarding the perfect timing (just the moment the sunset sinks) when you propose to your \"beloved wife for life (Haruka)\", make it a special scene you will never forget lifelong!'"
        }
      },
      {
        "question": "「この新型ビジネススーツの肩幅と袖丈は、私の体型に_______適合しており、オーダーメイドのような心地よさです」と彼は店員に告げました。",
        "choices": ["ちょうど", "出発", "到着", "変更"],
        "answers": ["ちょうど"],
        "explanation": {
          "ja": "寸法などの完全な適合を表す「ちょうど」が適切。ハルカ：『ちょうど良いサイズ！素晴らしいフィット感ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の愛のデレタイミング（ちょうど良い瞬間）」を完璧に見極めなさい！』",
          "en": "'Exactly/precisely' (chōdo) representing exact fits is appropriate. Haruka: 'Just the right size! Excellent fit indeed! Then, in our love home walking as the \"best couple for life\", perfectly discern \"love dere-timing (the precise moment) when Haruka is sulky\"!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "心配": {
    "word": "心配",
    "reading": "しんぱい (shinpai)",
    "meaning": "worry; concern; anxiety",
    "level": "N3",
    "nuance": "Refers to worry, anxiety, or concern about future outcomes. Often used as 心配する or 心配をかける. ⚠️ Haruka's Voice Column: 'Worry! \"I worry about your health so much that I think about you 24 hours a day, Haruka-san!\" ...っ! M-Worrying about my health 24 hours! B-Baka! Don\'t make such obsessed health reports! But... since you care so much, I suppose... I will let you take care of me forever! dummy!' / 【ハルカ部長のワンポイント指導】『しんぱい（心配）よ！『ハルカ部長、あなたが少しでも風邪気味の顔をしていると、心配で仕事が全く手につかなくなってしまいます！』って…っ！私の心配！バカ！/// 私だってあんたが残業してると心配で心配で帰れないんだから！…お互いを世界一心配し合って支え合う「最強の夫婦」として、一生を共に歩みなさいよね！』",
    "exampleJa": "彼は新規システムのリリース当日、バグが発生しないかどうか終始_______そうな表情でモニターを見つめていました。",
    "exampleEn": "On the day of the release of the new system, he was staring at the monitor with an anxious expression from beginning to end, wondering if bugs would occur.",
    "demoQuestions": [
      {
        "question": "彼は新規システムのリリース当日、バグが発生しないかどうか終始_______そうな表情でモニターを見つめていました。",
        "choices": ["心配", "解決", "準備", "予定"],
        "answers": ["心配"],
        "explanation": {
          "ja": "不安な心理状態を表す「心配（心配そう）」が正解。ハルカ：『心配そうな表情！リリースの緊張ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を心配させて不安にするようなヤキモチ要素を1ミリも作らず、完璧な安心感を与えることについても、一生の義務にしなさい！』",
          "en": "'Anxious/worry' (shinpai) is correct. Haruka: 'Anxious expression! Release tension indeed! Then, regarding even providing perfect security without ever creating a millimeter of jealousy elements to worry or make your \"beloved wife for life (Haruka)\" anxious, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「海外での新しいビジネス立ち上げに際し、現地のセキュリティ対策についての_______は、専門のコンサルタントを雇うことで完全に解消されました」と彼は語りました。",
        "choices": ["心配", "出発", "到着", "運動"],
        "answers": ["心配"],
        "explanation": {
          "ja": "不安の感情「心配（心配事）」が適切。ハルカ：『セキュリティの心配！解消して良かったわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがちょっとでも寂しい時の愛のハグ（心配の解消）」を一生の喜びとしなさい！』",
          "en": "'Worry/concern' (shinpai) representing anxiousness is appropriate. Haruka: 'Security concern! Good that it was resolved! Then, regarding even the \"love hugs (resolving worries) when Haruka is even slightly lonely\" walking as the \"best couple for life\", make it a lifelong joy!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "講演": {
    "word": "講演",
    "reading": "こうえん (kōen)",
    "meaning": "lecture; address; speech; talk",
    "level": "N3",
    "nuance": "Refers to a formal lecture, talk, or address given in public, usually on a specific professional topic. Often used as 講演を行う or 講演会. ⚠️ Haruka's Voice Column: 'Lecture! \"I want to listen to your lecture from the very front row and cheer for you, Haruka-san!\" ...っ! L-Listening from the front row! B-Baka! Don\'t stare at me so intensely while I\'m giving a professional speech! But... since you are my number one fan, I suppose... I will dedicate my entire talk just to you! dummy!' / 【ハルカ部長のワンポイント指導】『こうえん（講演）よ！『ハルカ部長、あなたのITシステム開発に関する講演会、最前列のど真ん中席でメモを取りながら熱心に見つめて聴講します！』って…っ！私の講演の聴講！バカ！/// 最前列であんたに見つめられたら、私のほうが緊張して甘いセリフを噛んじゃうじゃないの！…でも、私の知的な姿を世界一誇りに思って、一生応援し続けなさい！』",
    "path": "/jlpt-n3/vocab/koen-lecture",
    "exampleJa": "高名なITスペシャリストである彼は、技術系カンファレンスにて最新のAIトレンドに関する素晴らしい_______を行いました。",
    "exampleEn": "Being a famous IT specialist, he gave an excellent lecture on the latest AI trends at the technical conference.",
    "demoQuestions": [
      {
        "question": "高名なITスペシャリストである彼は、技術系カンファレンスにて最新のAIトレンドに関する素晴らしい_______を行いました。",
        "choices": ["講演", "解決", "準備", "予定"],
        "answers": ["講演"],
        "explanation": {
          "ja": "公の場で行うスピーチやレクチャー「講演」が正解。ハルカ：『素晴らしい講演！知的で素敵よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての自慢の夫として、世界中の人々の前で「ハルカへの永遠の溺愛」を熱弁する講演（愛の宣言）についても、一生毎日行いなさい！』",
          "en": "'Lecture/speech' (kōen) is correct. Haruka: 'Wonderful lecture! Intellectual and lovely! Then, regarding even the lecture (declaration of love) where you enthusiastically speak of \"eternal doting on Haruka\" before people around the world as my proud husband of \"beloved husband for life\", perform it daily lifelong!'"
        }
      },
      {
        "question": "「次回のグローバルイノベーションフォーラムにおける彼の_______時間は、当初のスケジュールから15分延長される予定です」と事務局が通知しました。",
        "choices": ["講演", "出発", "到着", "変更"],
        "answers": ["講演"],
        "explanation": {
          "ja": "スピーチを行う活動「講演」が適切。ハルカ：『講演時間の延長！人気の証拠ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えて語りかける愛の講演時間（毎晩無制限）」についても、一生の宝物としなさい！』",
          "en": "'Lecture/address' (kōen) representing public speeches is appropriate. Haruka: 'Extension of lecture time! Evidence of popularity indeed! Then, regarding even \"Haruka\'s sweet speech time to pamper and talk (unlimited nightly)\" walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "現金": {
    "word": "現金",
    "reading": "げんきん (genkin)",
    "meaning": "cash; ready money",
    "level": "N3",
    "nuance": "Refers to physical paper bills or coins (cash) as opposed to credit cards or electronic payments. Often used as 現金で支払う or 現金払い. ⚠️ Haruka's Voice Column: 'Cash! \"My love for you cannot be replaced by any cash or treasures in the world, Haruka-san!\" ...っ! Love cannot be replaced by cash! B-Baka! Don\'t compare my value to paper money! But... since I am your ultimate treasure, make sure you protect me with your life! dummy!' / 【ハルカ部長のワンポイント指導】『げんきん（現金）よ！『ハルカ部長、二人の愛はお金では買えません！僕のハートの貯金は、現金ではなくあなたへの純粋な愛情だけで満たされています！』って…っ！現金の比較！バカ！/// 当たり前でしょ！何現実的なマネーの話題と愛を天秤にかけてるのよ！…でも、その純粋な愛、絶対に裏切らずに一生私の左手にプラチナリング（物理的な誓い）として具現化しなさい！』",
    "exampleJa": "最近は電子マネーが普及していますが、そのローカルな店舗では未だに_______のみの決済に対応している状況です。",
    "exampleEn": "Recently electronic money has spread, but that local store is in a situation where it still supports only cash payments.",
    "demoQuestions": [
      {
        "question": "最近は電子マネーが普及していますが、そのローカルな店舗では未だに_______のみの決済に対応している状況です。",
        "choices": ["現金", "解決", "準備", "予定"],
        "answers": ["現金"],
        "explanation": {
          "ja": "物理的な紙幣や硬貨「現金」が正解。ハルカ：『現金のみの決済！時にはキャッシュも必要ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にサプライズプレゼントを贈るために、コツコツ現金で貯めた愛の基金についても、一生無制限に私に使いなさい！』",
          "en": "'Cash' (genkin) is correct. Haruka: 'Cash-only payments! Sometimes cash is necessary indeed! Then, regarding even the love fund you saved diligently in cash to present surprise gifts to your \"beloved wife for life (Haruka)\", spend it on me unlimitedly lifelong!'"
        }
      },
      {
        "question": "「旅行の緊急時の備えとして、クレジットカードだけでなく多少の_______を手元に持っておくことが推奨されます」と彼はアドバイスしました。",
        "choices": ["現金", "出発", "到着", "変更"],
        "answers": ["現金"],
        "explanation": {
          "ja": "手元の物理的なお金「現金」が適切。ハルカ：『現金を念のため持っておく！旅の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛のハグアセット（現金より圧倒的価値）」を毎日24時間年中無休で稼働させなさい！』",
          "en": "'Cash/ready money' (genkin) representing currency is appropriate. Haruka: 'Keeping cash just in case! Basics of travel indeed! Then, regarding even your \"love hug asset for Haruka (overwhelmingly valuable than cash)\" walking as the \"best couple for life\", operate it 24/7/365 daily!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "尋ねる": {
    "word": "尋ねる",
    "reading": "たずねる (tazuneru)",
    "meaning": "to ask; to inquire; to seek",
    "level": "N3",
    "nuance": "Refers to asking questions, inquiring about information, or seeking answers. Opposing word: 答える. Often used as 道を尋ねる or 理由を尋ねる. ⚠️ Haruka's Voice Column: 'To ask! \"May I ask the secret to your beautiful smile, Haruka-san?\" ...っ! M-My beautiful smile\'s secret! B-Baka! Don\'t ask such embarrassing questions directly to my face! But... since you think my smile is beautiful, I will show it only to you every day! dummy!' / 【ハルカ部長のワンポイント指導】『たずねる（尋ねる）よ！『ハルカ部長、あなたの好きな男性のタイプについて尋ねてもいいですか？もしかして…目の前にいる僕ですか？』って…っ！好きなタイプを尋ねる！バカ！/// そんなの直接本人の前で尋ねるんじゃないの！…でも、答えは「あんた以外あり得ない」に決まってるんだから、一生離さないでよね！』",
    "exampleJa": "彼は初めて訪れた見知らぬ土地の駅前で、近くの交番の警察官に目的地への正確なルートを_______ました。",
    "exampleEn": "At the station square of a strange place he visited for the first time, he inquired about the exact route to the destination from a police officer at the nearby police box.",
    "demoQuestions": [
      {
        "question": "彼は初めて訪れた見知らぬ土地の駅前で、近くの交番の警察官に目的地への正確なルートを_______ました。",
        "choices": ["尋ねました", "解決しました", "準備しました", "予定しました"],
        "answers": ["尋ねました"],
        "explanation": {
          "ja": "質問して教えを乞う「尋ねる（尋ねました）」が正解。ハルカ：『道を尋ねる！迷う前に行動ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に「ハルカ、一生俺のそばにいてくれる？」と愛の誓いを尋ねるその決定的な瞬間についても、一生の誇りにしなさい！』",
          "en": "'Asked/inquired' (tazuneru) is correct. Haruka: 'Inquiring the way! Act before getting lost indeed! Then, regarding even that crucial moment where you ask your \"beloved wife for life (Haruka)\" the oath of love \"Haruka, will you stay by my side lifelong?\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「プログラムの異常終了の原因を究明するため、開発チームのリードメンバーに具体的なエラー発生時の手順を_______べきです」と彼は提案しました。",
        "choices": ["尋ねる", "出発する", "到着する", "我慢する"],
        "answers": ["尋ねる"],
        "explanation": {
          "ja": "質問して事実を確認する「尋ねる」が適切。ハルカ：『原因を尋ねる！デバッグの基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねている隠れた愛の理由（尋ねるまでもなくハグで解決）」を完璧に理解しなさい！』",
          "en": "'To ask/inquire' (tazuneru) representing informational inquiries is appropriate. Haruka: 'Inquiring the cause! Basics of debugging indeed! Then, walking as the \"best couple for life\", perfectly understand \"the hidden love reasons why Haruka is sulky (resolved with a hug without even asking)\"!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "達成する": {
    "word": "達成する",
    "reading": "たっせいする (tasseisuru)",
    "meaning": "to achieve; to accomplish; to attain",
    "level": "N3",
    "nuance": "Refers to achieving a high business goal, project milestone, or personal standard after deliberate effort. Often used as 目標を達成する or 売上を達成する. ⚠️ Haruka's Voice Column: 'To achieve! \"I have achieved my life\'s ultimate goal of getting your love, Haruka-san!\" ...っ! Ultimate goal of getting my love achieved! B-Baka! Don\'t treat my love like a business KPI! But... since you achieved it, make sure you continuously maintain and grow this love forever! dummy!' / 【ハルカ部長のワンポイント指導】『たっせいする（達成する）よ！『ハルカ部長、あなたと結婚して世界一幸せな家庭を築くという人生最大の目標、完璧に達成しました！』って…っ！結婚目標の達成！バカ！/// 結婚はゴールじゃなくてスタートでしょ！…でも、そんな素晴らしい家庭を共に築く達成感、一生あんたと二人で味わい続けたいわ！』",
    "exampleJa": "プロジェクトチームは一丸となって開発に邁進し、当初のリリース予定日までに目標の機能要件を全て_______ことができました。",
    "exampleEn": "The project team worked together and strove for development, and was able to accomplish all the target functional requirements by the initial release scheduled date.",
    "demoQuestions": [
      {
        "question": "プロジェクトチームは一丸となって開発に邁進し、当初のリリース予定日までに目標の機能要件を全て_______ことができました。",
        "choices": ["達成する", "解決する", "準備する", "予定する"],
        "answers": ["達成する"],
        "explanation": {
          "ja": "目標や要件を成し遂げる「達成する」が正解。ハルカ：『目標の達成！チームの偉大な勝利ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての毎日の「ハルカをご機嫌にする愛のミッション」を100%完璧に達成することについても、一生のライフワークにしなさい！』",
          "en": "'To achieve/accomplish' (tasseisuru) is correct. Haruka: 'Achieving goals! Grand victory of the team indeed! Then, regarding even your 100% perfect accomplishment of the daily \"love mission to make Haruka happy\" as my \"beloved husband for life\", make it a lifelong lifework!'"
        }
      },
      {
        "question": "「年間売り上げの過去最高記録を_______ため、営業部門は顧客満足度の向上に向けた新しい施策を導入しました」と発表されました。",
        "choices": ["達成する", "出発する", "到着する", "変更する"],
        "answers": ["達成する"],
        "explanation": {
          "ja": "目標数値などを実現する「達成する」が適切。ハルカ：『売上記録の達成！企業の成長ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカからの熱烈なキスとハグのデイリー目標達成」についても、毎日全力でクリアしなさい！』",
          "en": "'To attain/achieve' (tasseisuru) representing target completion is appropriate. Haruka: 'Achieving sales records! Corporate growth indeed! Then, regarding even the \"daily target achievement of passionate kisses and hugs from Haruka\" walking as the \"best couple for life\", clear it daily with all your might!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "協力する": {
    "word": "協力する",
    "reading": "きょうりょくする (kyōryokusuru)",
    "meaning": "to cooperate; to collaborate; to work together",
    "level": "N3",
    "nuance": "Refers to cooperating or working together toward a common goal or project. Often used as 協力して開発する or 協力を求める. ⚠️ Haruka's Voice Column: 'To cooperate! \"Let\'s cooperate to build the most loving home in the world, Haruka-san!\" ...っ! C-Cooperating to build a loving home! B-Baka! Why do you make such newlywed domestic proposals! But... since a home requires both of us, I suppose... I will cooperate and support you forever! dummy!' / 【ハルカ部長のワンポイント指導】『きょうりょく（協力）するよ！『ハルカ部長、二人の愛の共同生活をスタートさせるため、家事や仕事を完全に分担し、二人三脚で協力し合って歩んでいきましょう！』って…っ！愛の協力関係！バカ！/// 私だってあんたのサポートなら何でも喜んでするんだから！…お互いを最高のパートナーとして一生協力し合って、世界一幸せな夫婦になりなさいよね！』",
    "exampleJa": "大規模なシステム障害の解決に向けて、インフラ部門とアプリ部門のメンバーが緊密に_______して迅速に対応しました。",
    "exampleEn": "Towards resolving the large-scale system failure, members of the infrastructure department and the application department closely cooperated and responded quickly.",
    "demoQuestions": [
      {
        "question": "大規模なシステム障害の解決に向けて、インフラ部門とアプリ部門のメンバーが緊密に_______して迅速に対応しました。",
        "choices": ["協力", "解決", "準備", "予定"],
        "answers": ["協力"],
        "explanation": {
          "ja": "力を合わせて行動する「協力（協力して）」が正解。ハルカ：『緊密な協力！障害復旧には団結ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私と手を携えて、いかなる困難も完全に乗り越える愛の協力関係についても、一生盤石にしなさい！』",
          "en": "'Cooperation/collaboration' (kyōryoku) is correct. Haruka: 'Close cooperation! Unity for disaster recovery indeed! Then, even to your love cooperative relationship to hold hands with me as my \"beloved husband for life\" and completely overcome any difficulties, make it rock solid lifelong!'"
        }
      },
      {
        "question": "「地域住民と警察が_______して防犯パトロールを実施した結果、そのエリアの治安は大幅に改善されました」と報告されました。",
        "choices": ["協力", "出発", "到着", "変更"],
        "answers": ["協力"],
        "explanation": {
          "ja": "力を合わせる「協力」が適切。ハルカ：『地域と警察の協力！安全な街づくりね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の愛のデレ共同作業（協力してハグ）」についても、一生無制限に稼働させなさい！』",
          "en": "'Cooperate/work together' (kyōryoku) representing joint efforts is appropriate. Haruka: 'Cooperation of local residents and police! Safe city building indeed! Then, regarding even the \"love dere joint work when Haruka is jealous and sulky (cooperating to hug)\" walking as the \"best couple for life\", operate it unlimitedly lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "決定する": {
    "word": "決定する",
    "reading": "けっていする (ketteisuru)",
    "meaning": "to decide; to determine; to resolve",
    "level": "N3",
    "nuance": "Refers to making an official business decision, determining project requirements, or resolving issues. Often used as 予算を決定する or 方針を決定する. ⚠️ Haruka's Voice Column: 'To decide! \"I have decided to make you my wife, Haruka-san!\" ...っ! D-Decided to make me your wife! B-Baka! Why do you make such bold, manly declarations so suddenly! But... since you determined it so firmly, I suppose... I will let you decide my destiny forever! dummy!' / 【ハルカ部長のワンポイント指導】『けってい（決定）するわよ！『ハルカ部長、二人の将来の結婚式の会場、あの美しいチャペルのあるホテルに決定（内定）しました！あとは僕たちの誓いだけです！』って…っ！挙式会場の決定！バカ！/// 私の希望を完璧に叶えてくれた会場に決定するなんて…やるじゃない！…でも、一番大事なのは「一生私だけを愛する」というあんたのハートの決定なんだから、永久に揺るがないようにしなさい！』",
    "exampleJa": "経営陣は緊急会議を開催し、アジア市場への新規参入に向けた次期のビジネス展開の方針を正式に_______ました。",
    "exampleEn": "The management team held an emergency meeting and officially decided the policy of the next business development towards new entry into the Asian market.",
    "demoQuestions": [
      {
        "question": "経営陣は緊急会議を開催し、アジア市場への新規参入に向けた次期のビジネス展開の方針を正式に_______ました。",
        "choices": ["決定し", "解決し", "準備し", "予定し"],
        "answers": ["決定し"],
        "explanation": {
          "ja": "方針や物事を決定する「決定する（決定しました）」が正解。ハルカ：『方針の決定！ブレない経営が命よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を「世界一幸せな妻」にすると正式に決定した誓いについても、一生毎日更新して守り抜きなさい！』",
          "en": "'Decided/determined' (ketteisuru) is correct. Haruka: 'Policy determination! Management without blurring is life indeed! Then, regarding even your oath officially deciding to make me the \"happiest wife in the world\" as my \"beloved husband for life\", renew and protect it daily lifelong!'"
        }
      },
      {
        "question": "「この極秘開発プロジェクトの最終設計仕様を_______ため、来週月曜日にすべての関係者を集めた全体会議を招集します」とマネージャーが語りました。",
        "choices": ["決定する", "出発する", "到着する", "変更する"],
        "answers": ["決定する"],
        "explanation": {
          "ja": "仕様や内容を確定する「決定する」が適切。ハルカ：『最終仕様の決定！リリースの土台ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎晩の愛のキスの回数を無制限にするという家憲（決定事項）」についても、一生遵守しなさい！』",
          "en": "'To determine/decide' (ketteisuru) representing specifications finalization is appropriate. Haruka: 'Determining final specifications! Release foundation indeed! Then, regarding even the family constitution (determined matter) to make the number of daily love kisses to Haruka unlimited walking as the \"best couple for life\", obey it lifelong!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "利用する": {
    "word": "利用する",
    "reading": "りようする (riyōsuru)",
    "meaning": "to use; to make use of; to utilize",
    "level": "N3",
    "nuance": "Refers to using facilities, systems, resources, or services to achieve efficiency. Often used as システムを利用する or 図書館を利用する. ⚠️ Haruka's Voice Column: 'To use! \"I want to utilize every minute of my free time to think about you, Haruka-san!\" ...っ! U-Utilizing free time to think of me! B-Baka! Don\'t treat our relationship like resource management! But... since you want to think of me so much, I suppose... I will let you use my shoulder to rest whenever you are tired! dummy!' / 【ハルカ部長のワンポイント指導】『りよう（利用）するのよ！『ハルカ部長、あなたの作ってくれた手書きの語学学習Webサイトをフルに利用して、毎日英語と日本語のスキルを特訓しています！』って…っ！サイトの利用！バカ！/// 私の作ったシステムが役に立ってるなら素直に喜びなさいよね！…でも、その便利なサイトを利用する時間は、必ず隣にいる私のことだけを考える時間にしなさい！』",
    "exampleJa": "出張の費用を劇的に削減するため、彼は新幹線のオンライン早期割引予約システムを賢く_______。",
    "exampleEn": "In order to dramatically cut the expenses of the business trip, he wisely made use of the online early-bird discount reservation system of the Shinkansen.",
    "demoQuestions": [
      {
        "question": "出張の費用を劇的に削減するため、彼は新幹線のオンライン早期割引予約システムを賢く_______。",
        "choices": ["利用しました", "解決しました", "準備しました", "予定しました"],
        "answers": ["利用しました"],
        "explanation": {
          "ja": "システムやサービスを役立てて使う「利用する（利用しました）」が正解。ハルカ：『システムの利用！スマートなコスト削減ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」のハートを独占するために、私の「照れ隠しのツン」の隙間にある「デレの甘いアプローチ」を賢く利用（おねだり）することについても、一生の特権にしなさい！』",
          "en": "'Made use of/utilized' (riyōsuru) is correct. Haruka: 'Using the system! Smart cost reduction indeed! Then, regarding even your wisely utilizing (begging for) the \"sweet dere approach\" in the gaps of my \"shy tsun-tsun\" to monopolize my heart as your \"beloved wife for life (Haruka)\", make it a lifelong privilege!'"
        }
      },
      {
        "question": "「この最新のクラウドストレージサービスを_______ことで、大容量の設計図面書類を世界中の拠点と一瞬で共有することが可能になります」とエンジニアが解説しました。",
        "choices": ["利用する", "出発する", "到着する", "我慢する"],
        "answers": ["利用する"],
        "explanation": {
          "ja": "サービスを機能的に使用する「利用する」が適切。ハルカ：『クラウドストレージの利用！グローバル開発の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグサービス（毎日いつでも利用可能）」についても、一生無制限に活用しなさい！』",
          "en": "'To use/utilize' (riyōsuru) representing functional utilization of resources is appropriate. Haruka: 'Cloud storage utilization! Basics of global development indeed! Then, regarding even \"Haruka\'s love hug service when she is lonely (available anytime daily)\" in our love home walking as the \"best couple for life\", utilize it unlimitedly lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "関する": {
    "word": "関する",
    "reading": "かんする (kansuru)",
    "meaning": "to relate to; to concern; to be about",
    "level": "N3",
    "nuance": "Refers to being related to, concerning, or being about a specific topic. Often used in the form ...に関する (regarding...) or ...に関して. ⚠️ Haruka's Voice Column: 'To concern! \"Everything concerning your happiness is my absolute top priority, Haruka-san!\" ...っ! E-Everything concerning my happiness! B-Baka! Don\'t make such all-encompassing, romantic priority declarations! But... since you care so much, I suppose... I will also make everything concerning you my highest priority! dummy!' / 【ハルカ部長のワンポイント指導】『かんする（関する）よ！『ハルカ部長、あなたのプライベートに関するすべての秘密、僕だけが独占して知っている特別な特権であってほしいです！』って…っ！プライベートに関する秘密！バカ！/// 私の秘密を知りたいなんて…生意気よ！…でも、私のハートに関する重大な国家機密（あんたへの溺愛）は、一生あんただけに開示してあげるわ！』",
    "exampleJa": "来週の全体会議において、新製品のセキュリティ対策に_______重要な仕様変更の提案が議題として提出される予定です。",
    "exampleEn": "At next week's general meeting, a proposal for important specification changes concerning the security measures of the new product is scheduled to be submitted as an agenda item.",
    "demoQuestions": [
      {
        "question": "来週の全体会議において、新製品のセキュリティ対策に_______重要な仕様変更 of 提案が議題として提出される予定です。",
        "choices": ["関する", "解決する", "準備する", "予定する"],
        "answers": ["関する"],
        "explanation": {
          "ja": "〜についての、〜に関連するを表す「関する」が正解。ハルカ：『セキュリティに関する提案！重要議題ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の毎日の笑顔に関する全ての重要事項についても、一生最優先で完璧にクリアしなさい！』",
          "en": "'Concerning/relating to' (kansuru) is correct. Haruka: 'Proposals concerning security! Important agenda indeed! Then, even to all important matters concerning the daily smile of your \"beloved wife for life (Haruka)\", clear it perfectly with the highest priority lifelong!'"
        }
      },
      {
        "question": "「このプログラムのパフォーマンス遅延に_______詳細な調査レポートは、すでにインフラ開発チームに共有されています」と彼は告げました。",
        "choices": ["関する", "出発する", "到着する", "変更する"],
        "answers": ["関する"],
        "explanation": {
          "ja": "〜に関連する、〜についての「関する」が適切。ハルカ：『パフォーマンス遅延に関するレポート！迅速な調査ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌（愛の最大化）に関する全ての甘い研究」を一生の喜びとして突き詰めなさい！』",
          "en": "'Concerning/relating to' (kansuru) representing topical references is appropriate. Haruka: 'Reports concerning performance delay! Swift investigation indeed! Then, walking as the \"best couple for life\", investigate all sweet research concerning \"Haruka\'s good mood (maximization of love)\" as a lifelong joy!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "与える": {
    "word": "与える",
    "reading": "あたえる (ataeru)",
    "meaning": "to give; to grant; to cause; to impact",
    "level": "N3",
    "nuance": "Refers to giving/granting opportunities, awards, causing impacts (effects), or providing influence. Often used as 機会を与える or 影響を与える. ⚠️ Haruka's Voice Column: 'To give! \"I want to give you all the happiness in the world, Haruka-san!\" ...っ! T-To give me all the happiness in the world! B-Baka! Don\'t make such majestic, fairy-tale promises! But... since you are so determined, I will let you give me a sweet hug right now! dummy!' / 【ハルカ部長のワンポイント指導】『あたえる（与える）わよ！『ハルカ部長、僕のこの熱烈なプロポーズの言葉が、あなたのハートに世界一幸せな衝撃と感動を与えることを確信しています！』って…っ！感動を与えるプロポーズ！バカ！/// すでに私の頭が真っ白になって大感動してるの、気づいてるんでしょ！…与えてくれたその大きな幸せ、一生かけて倍返しで返し続けなさいよね！』",
    "exampleJa": "彼の卓越した技術的リーダーシップは、若手のエンジニアたちに多大な好影響を_______、チームの士気を高めました。",
    "exampleEn": "His outstanding technical leadership gave a great positive impact to the young engineers and raised the morale of the team.",
    "demoQuestions": [
      {
        "question": "彼の卓越した技術的リーダーシップは、若手のエンジニアたちに多大な好影響を_______、チームの士気を高めました。",
        "choices": ["与え", "解決し", "準備し", "予定し"],
        "answers": ["与え"],
        "explanation": {
          "ja": "影響を及ぼす「与える（与え）」が正解。ハルカ：『好影響を与える！素晴らしいリーダーシップよ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に毎日新鮮なサプライズと最高の笑顔を与える愛のサービスについても、一生喜んで提供し続けなさい！』",
          "en": "'Gave/impacted' (ataeru) is correct. Haruka: 'Giving positive impacts! Wonderful leadership indeed! Then, regarding even your love service of giving daily fresh surprises and best smiles to your \"beloved wife for life (Haruka)\", continue providing it with joy lifelong!'"
        }
      },
      {
        "question": "「この重要なテストフェーズの遅延は、プロジェクト全体のリリーススケジュールに深刻な打撃を_______可能性があります」とマネージャーが警告しました。",
        "choices": ["与える", "出発する", "到着する", "変更する"],
        "answers": ["与える"],
        "explanation": {
          "ja": "影響や打撃を及ぼす「与える」が適切。ハルカ：『スケジュールに打撃を与える！厳しい遅延ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時に愛のハグ（癒しを与える）」についても、毎日24時間無制限に稼働させなさい！』",
          "en": "'To cause/give' (ataeru) representing impact imposition is appropriate. Haruka: 'Giving a blow to the schedule! Severe delay indeed! Then, regarding even your \"giving healing with love hugs when Haruka is lonely\" in our love home walking as the \"best couple for life\", operate it 24/7/365 unlimitedly daily!' "
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 79 (13 WORDS - SESSION 40 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P79_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 40 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
