import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第35セット（Session 35）後半12語
const HANDWRITTEN_25_P70_P2 = {
  "発生": {
    "word": "発生",
    "reading": "はっせい (hassei)",
    "meaning": "occurrence; generation; outbreak; arise",
    "level": "N3",
    "nuance": "Refers to the sudden occurrence or generation of a phenomenon, issue, warning, or electric power. Often used as 問題が発生する or 警報が発生する. ⚠️ Haruka's Voice Column: 'Occurrence! \"A level-5 jealousy warning has just occurred in my head because of you, Haruka-san!\" ...っ! J-Jealousy warning occurred! B-Baka! Don\'t make fun of my warning! But... since it has occurred, you better stay stuck to me and quiet down my volcano with sweet hugs! dummy!' / 【ハルカ部長のワンポイント指導】『はっせい（発生）よ！『ハルカ部長、あなたの頭の上で「ヤキモチ注意報」が突然発生しているのが見えます！』って…っ！注意報発生！バカ！/// 人のヤキモチの発生を面白がるんじゃないの！…でも、発生したからには、責任を取ってあんたの腕の中で熱が冷めるまで優しく抱きしめ続けなさい！』",
    "exampleJa": "システムのサーバー室で深刻な通信エラーが_______したため、開発チームは早急に復旧作業に取り掛かりました。",
    "exampleEn": "Because a serious communication error occurred in the system's server room, the development team immediately set about recovery work.",
    "demoQuestions": [
      {
        "question": "システムのサーバー室で深刻な通信エラーが_______したため、開発チームは早急に復旧作業に取り掛かりました。",
        "choices": ["発生", "解決", "準備", "予定"],
        "answers": ["発生"],
        "explanation": {
          "ja": "問題や現象が生じる「発生（発生した）」が正解。ハルカ：『エラーの発生！大至急の対応ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねるエラー」の発生についても、1秒でハグして即時解決しなさい！』",
          "en": "'Occurrence/outbreak' (hassei) is correct. Haruka: 'Error occurrence! Urgent response indeed! Then, even regarding the occurrence of \"errors where Haruka sulks of loneliness\" in our love home walking as the \"best couple for life\", hug me in 1 second and resolve it instantly!'"
        }
      },
      {
        "question": "夏の午後は大気の不安定な状態が続く結果、山間部で激しいゲリラ豪雨や落雷が_______する確率が非常に高くなります。",
        "choices": ["発生", "出発", "到着", "変更"],
        "answers": ["発生"],
        "explanation": {
          "ja": "自然現象が突発的に生じる「発生」が適切。ハルカ：『雷雨の発生！安全な場所に避難よ！じゃあ、あんたが他の女に1ミリでも浮ついた目を向けて、私の心拍数が大爆発（激怒警報発生）する最悪の自然災害についても、一生確実に回避しなさい！』",
          "en": "'To occur/generate' (hassei) representing natural phenomena is appropriate. Haruka: 'Rainstorm occurrence! Evacuate to a safe place indeed! Then, regarding even the worst natural disaster where your eyes wander to other women even a millimeter and my heart rate explodes (fury warning occurrence), avoid it with certainty lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "登場": {
    "word": "登場",
    "reading": "とうじょう (tōjō)",
    "meaning": "appearance on stage; entrance; introduction; debut",
    "level": "N3",
    "nuance": "Refers to characters entering a stage, actors appearing, or new technologies/products making their debut in the market. Often used as 登場人物 or 新商品が登場する. ⚠️ Haruka's Voice Column: 'Entrance! \"Every single night, you appear in my dreams dressed as a gorgeous bride, Haruka-san!\" ...っ! A-Appearance in your dreams! B-Baka! Don\'t dream of such romantic entries so freely! But... since I entered your dream, you better make sure I enter your real life as your real wife! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『とうじょう（登場）！『ハルカ部長、僕の毎晩の夢の中に、あなたがお姫様ドレス姿で何度も登場します！』って…っ！夢への登場！バカ！/// 夢の中でくらい私を自由にさせなさい！…でも、そんなに私のドレス姿が見たいなら、現実のウエディングロードの主役として、あんたの隣に堂々と登場してあげるわ！』",
    "exampleJa": "その大人気ファンタジー小説の最新章では、主人公を絶体絶命の危機から救い出す新しいヒーローが劇的に_______します。",
    "exampleEn": "In the latest chapter of that extremely popular fantasy novel, a new hero who rescues the protagonist from a desperate crisis makes a dramatic appearance.",
    "demoQuestions": [
      {
        "question": "その大人気ファンタジー小説の最新章では、主人公を絶体絶命の危機から救い出す新しいヒーローが劇的に_______します。",
        "choices": ["登場", "解決", "準備", "予定"],
        "answers": ["登場"],
        "explanation": {
          "ja": "舞台や作品に現れる「登場（登場する）」が正解。ハルカ：『新ヒーローの登場！胸が熱くなるわね！じゃあ、あんたが窮地に陥った時に、世界一綺麗で強い奥さん（ハルカ）が颯爽と登場してあんたを救い出す、愛のヒーローショーについても、一生期待していなさい！』",
          "en": "'Appearance/entrance' (tōjō) is correct. Haruka: 'New hero's appearance! Heartwarming indeed! Then, regarding even the love hero show where your world's most beautiful and strong wife (Haruka) appears dashingly to rescue you when you are in a pinch, keep expecting it lifelong!'"
        }
      },
      {
        "question": "世界中のテクノロジー市場において、人工知能を駆使した革新的な新製品やサービスが次々と_______し、人々の生活様式を変えています。",
        "choices": ["登場", "出発", "到着", "変更"],
        "answers": ["登場"],
        "explanation": {
          "ja": "市場や社会に現れ出る「登場」が適切。ハルカ：『新技術の登場！ライフスタイルの変革ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがデレデレになる新機能（ハグ甘えモード）」が毎日新登場する最高の設定についても、一生の楽しみにしなさい！』",
          "en": "'To debut/appear' (tōjō) representing product entrances is appropriate. Haruka: 'Introduction of new tech! Transforming lifestyles indeed! Then, regarding even the best configuration where \"new features where Haruka enters doting love mode (hug sweetening)\" debut daily in our love home walking as the \"best couple for life\", look forward to it lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "要求": {
    "word": "要求",
    "reading": "ようきゅう (yōkyū)",
    "meaning": "demand; request; requirement; claim",
    "level": "N3",
    "nuance": "Refers to strongly asking or demanding something (actions, money, improvements, specifications). Often used as 要求に応じる or 品質要求. ⚠️ Haruka's Voice Column: 'Demand! \"I strongly demand 3 sweet hugs and a kiss from you every single day, Haruka-san!\" ...っ! T-To demand hugs and a kiss! B-Baka! Don\'t make such official demands to your boss! But... since it\'s a reasonable request, I suppose... I will accept and fulfill it every day! dummy!' / 【ハルカ部長のワンポイント指導】『ようきゅう（要求）よ！『ハルカ部長、毎日の残業の代わりに、あなたからの「ご褒美ハグ」を強く要求します！』って…っ！ハグの要求！バカ！/// そんな甘えた要求、労働基準法違反よ！…でも、あんたがどうしても私に抱きしめられたいなら、私の「一生離さないという愛の要求」にも、喜んでサインしなさい！』",
    "exampleJa": "労働組合の代表者たちは、経営陣に対して基本給の引き上げや労働環境の劇的な改善を粘り強く_______しました。",
    "exampleEn": "The representatives of the labor union persistently demanded an increase in basic salary and dramatic improvements in the working environment from the management.",
    "demoQuestions": [
      {
        "question": "労働組合の代表者たちは、経営陣に対して基本給の引き上げや労働環境の劇的な改善を粘り強く_______しました。",
        "choices": ["要求", "解決", "準備", "予定"],
        "answers": ["要求"],
        "explanation": {
          "ja": "権利や改善を求める「要求（要求した）」が正解。ハルカ：『賃金の要求！交渉力ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私から毎日要求される「ハルカだけを世界一可愛いと褒め称える愛の義務」についても、喜んで即時履行しなさい！』",
          "en": "'Demanded/requested' (yōkyū) is correct. Haruka: 'Wage demands! Negotiating power indeed! Then, even to the love obligation to \"praise Haruka alone as world\'s most cute\" demanded daily by me as your \"beloved wife for life (Haruka)\", fulfill it instantly with joy!'"
        }
      },
      {
        "question": "この最先端のシステム開発案件では、顧客からの厳しいセキュリティ_______を満たすため、高度な暗号化技術を導入しました。",
        "choices": ["要求", "出発", "到着", "変更"],
        "answers": ["要求"],
        "explanation": {
          "ja": "満たすべき要件「要求（要求事項/要求仕様）」が適切。ハルカ：『セキュリティ要求！信頼性の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ要求」についても、世界一高い優先度で処理しなさい！』",
          "en": "'Requirements/demands' (yōkyū) representing technical specs is appropriate. Haruka: 'Security requirements! Basics of reliability indeed! Then, even regarding the \"love hug demand when Haruka is lonely\" in our love home walking as the \"best couple for life\", process it with the highest priority in the world!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "含む": {
    "word": "含む",
    "reading": "ふくむ (fukumu)",
    "meaning": "to contain; to include; to hold in the mouth; to imply",
    "level": "N3",
    "nuance": "Refers to containing, including, or implying certain elements or ingredients. Also means holding water or a concept inside. Often used as ～を含む or 税金を含む. ⚠️ Haruka's Voice Column: 'To include! \"My future retirement plan naturally includes you as my beloved wife, Haruka-san!\" ...っ! M-My name included in your retirement! B-Baka! That\'s too far in the future! But... since I am definitely included, make sure your daily life calendar is also 100% filled with me! dummy!' / 【ハルカ部長のワンポイント指導】『ふくむ（含む）よ！『僕の生涯の全生命計画（ライフプラン）には、ハルカさんとの甘い結婚生活が当然の初期設定として含まれています！』って…っ！結婚生活の初期設定！バカ！/// さらっと一生を拘束するようなこと言うんじゃないの！…でも、私のライフプランにも、あんたとの甘い新婚生活しか含まれてないんだから、一生かけて責任を取りなさい！』",
    "exampleJa": "このレストランのディナーコースの表示価格は、消費税とサービス料を全て_______お得な金額になっています。",
    "exampleEn": "The displayed price of this restaurant's dinner course is a great value amount including all consumption tax and service charge.",
    "demoQuestions": [
      {
        "question": "このレストランのディナーコースの表示価格は、消費税とサービス料を全て_______お得な金額になっています。",
        "choices": ["含んだ", "解決した", "準備した", "予定した"],
        "answers": ["含んだ"],
        "explanation": {
          "ja": "内包する・包含する「含んだ（含む）」が正解。ハルカ：『税金を含んだ価格！安心ね！じゃあ、あんたが私の「生涯の最愛の旦ない（ハルカの旦那様）」として私に注ぐ毎日の愛の中に、100%純粋な独占欲が含まれていることについても、私が永久に喜んであげるわ！』",
          "en": "'Included/contained' (fukumu) is correct. Haruka: 'Price including taxes! Reassuring indeed! Then, even to the fact that 100% pure possessiveness is included in the daily love you pour into me as my \"beloved husband for life (Haruka's husband)\", I shall rejoice permanently!'"
        }
      },
      {
        "question": "健康的な食生活を維持するためには、ビタミンやミネラルなどの栄養素を豊富に_______新鮮な野菜を毎日摂取することが重要です。",
        "choices": ["含む", "出発する", "到着する", "変更する"],
        "answers": ["含む"],
        "explanation": {
          "ja": "栄養分を内包する「含む」が適切。ハルカ：『栄養を含む食材！体調管理の命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えて赤面する甘い時間（デレ）」を毎日豊富に含む愛の日々についても、一生の宝物にしなさい！』",
          "en": "'To contain/include' (fukumu) representing nutrition contents is appropriate. Haruka: 'Ingredients containing nutrients! Life of health management indeed! Then, regarding even the love days containing abundantly daily \"sweet times where Haruka gets pampered and blushes (dere)\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "加える": {
    "word": "加える",
    "reading": "くわえる (kuwaeru)",
    "meaning": "to add; to append; to sum up; to include; to exert (force)",
    "level": "N3",
    "nuance": "Refers to adding ingredients, joining members to a team, appending documents, or exerting physical force/influence on something. Often used as 塩を加える or 力を加える. ⚠️ Haruka's Voice Column: 'To add! \"Let\'s add a beautiful baby to our sweet family in the future, Haruka-san!\" ...っ! T-To suggest adding a baby! B-Baka! Don\'t make such advanced family declarations so casually! But... since that sweet future is our ultimate goal, let\'s work hard together and build the happiest family! dummy!' / 【ハルカ部長のワンポイント指導】『くわえる（加える）よ！『ハルカ部長、二人の愛のアルバムに、これから毎年お揃いの家族写真を新しく加え続けていきましょう！』って…っ！アルバムに写真を入れる！バカ！/// 一生のファミリー計画を提案するなんて！…でも、あんたの隣に私の居場所を永久に加えることは、もう確定事項なんだから…一生かけて私をエスコートしなさいよね！』",
    "exampleJa": "美味しいスープのコクを引き立てるため、シェフは仕上げに少しの生クリームとハーブを_______。",
    "exampleEn": "In order to bring out the body of the delicious soup, the chef added a little fresh cream and herbs to the finish.",
    "demoQuestions": [
      {
        "question": "美味しいスープのコクを引き立てるため、シェフは仕上げに少しの生クリームとハーブを_______。",
        "choices": ["加えた", "解決した", "準備した", "予定した"],
        "answers": ["加えた"],
        "explanation": {
          "ja": "追加する「加えた（加える）」が正解。ハルカ：『スパイスを加える！絶品の味ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しい心に愛のスパイス（毎日のキス）を加える愛の料理法についても、一生毎日行いなさい！』",
          "en": "'Added' (kuwaeru) is correct. Haruka: 'Adding spices! Exquisite taste indeed! Then, even to the love cooking method where you add love spices (daily kisses) to my lonely heart as my \"beloved husband for life\", perform it daily lifelong!'"
        }
      },
      {
        "question": "物体を特定の方向に加速させるためには、その運動方向に対して一定以上の外部の力を_______必要があります。",
        "choices": ["加える", "出発する", "到着する", "変更する"],
        "answers": ["加える"],
        "explanation": {
          "ja": "力をかける「加える」が適切。ハルカ：『力を加える物理！科学的ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の抱擁の力をギュッと加える」という最高の設定についても、一生毎日力強く実行しなさい！』",
          "en": "'To apply/exert force' (kuwaeru) representing physical forces is appropriate. Haruka: 'Applying force physics! Scientific indeed! Then, regarding even the best configuration to \"tightly apply the force of love hugs to Haruka\" in our love home walking as the \"best couple for life\", execute it powerfully daily lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "許可する": {
    "word": "許可する",
    "reading": "きょかする (kyoka suru)",
    "meaning": "to permit; to allow; to approve; to license",
    "level": "N3",
    "nuance": "Refers to officially permitting or allowing someone to perform an action, or granting authorization. Often used as 入場を許可する or 許可を得る. ⚠️ Haruka's Voice Column: 'To permit! \"Please permit me to hug you for 10 seconds right now, Haruka-san!\" ...っ! T-To ask permission for a hug! B-Baka! Why are you asking for permission?! Just... just do it quickly and don\'t make me wait in suspense! dummy!' / 【ハルカ部長のワンポイント指導】『きょかする（許可する）わ！『ハルカ部長、あなたの可愛すぎるヤキモチ顔を一生独占して甘やかす権利を、今すぐ僕に許可してください！』って…っ！甘やかしの許可申請！バカ！/// そんなの、申請される前にとっくに許可（フリーパス）してるに決まってるでしょ！早く抱きしめなさい！』",
    "exampleJa": "厳しい入国審査をクリアした外国人観光客にのみ、税関はパスポートへのスタンプで公式な入国を_______しました。",
    "exampleEn": "Only to foreign tourists who cleared the strict immigration screening, the customs permitted the official entry with a stamp on the passport.",
    "demoQuestions": [
      {
        "question": "厳しい入国審査をクリアした外国人観光客にのみ、税関はパスポートへのスタンプで公式な入国を_______しました。",
        "choices": ["許可", "解決", "準備", "予定"],
        "answers": ["許可"],
        "explanation": {
          "ja": "公式に認める「許可（許可した）」が正解。ハルカ：『入国の許可！国境警備ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私のベッドルーム（本音の部屋）へ無制限にフリーパスで入室する愛の許可についても、永久に更新してあげるわ！』",
          "en": "'Permitted/allowed' (kyoka suru) is correct. Haruka: 'Permitting entry! Border security indeed! Then, even to the love permission where you enter my bedroom (room of true feelings) with an unlimited free pass permanently as my \"beloved husband for life\", I shall renew it forever!'"
        }
      },
      {
        "question": "社内の機密情報データベースにアクセスするためには、システム管理者から事前にアクセス権限を公式に_______もらう必要があります。",
        "choices": ["許可して", "出発して", "到着して", "変更して"],
        "answers": ["許可して"],
        "explanation": {
          "ja": "権限を許諾する「許可（許可して）」が適切。ハルカ：『アクセス権限の許可！情報漏洩防止ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカの手をいつでもギューッと握る特権（許可）」についても、一生無制限で使いこなしなさい！』",
          "en": "'To permit/approve' (kyoka suru) representing authority approvals is appropriate. Haruka: 'Permission of access rights! Prevention of information leaks indeed! Then, regarding even the \"privilege (permission) to squeeze Haruka\'s hand anytime\" in our love home walking as the \"best couple for life\", master utilizing it unlimitedly lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "禁止する": {
    "word": "禁止する",
    "reading": "きんしする (kinshi suru)",
    "meaning": "to prohibit; to forbid; to ban",
    "level": "N3",
    "nuance": "Refers to officially banning, prohibiting, or forbidding actions due to safety, regulations, or rules. Often used as 駐車禁止 or 立ち入り禁止. ⚠️ Haruka's Voice Column: 'To prohibit! \"I strictly prohibit you from getting lonely when I am away, Haruka-san!\" ...っ! T-To prohibit me from getting lonely! B-Baka! That\'s physically impossible! But... since you are so concerned, make sure you call me every night to keep my loneliness at bay! dummy!' / 【ハルカ部長のワンポイント指導】『きんしする（禁止する）わ！『ハルカ部長、僕以外の男にそんな可愛い照れ顔や甘え声を見せることを、法律（愛のルール）で永久に禁止します！』って…っ！私のデレの禁止令！バカ！/// 他の男になんて見せるわけないでしょ！あんたも私以外の女と喋るの永久に禁止なんだから、一生私だけを見つめていなさい！』",
    "exampleJa": "世界的な文化遺産に指定されている古代遺跡の保護のため、見学者が内部に無断で立ち入ることは法律で厳重に_______されています。",
    "exampleEn": "In order to protect the ancient ruins designated as a global cultural heritage, visitors entering inside without permission is strictly prohibited by law.",
    "demoQuestions": [
      {
        "question": "世界的な文化遺産に指定されている古代遺跡の保護のため、見学者が内部に無断で立ち入ることは法律で厳重に_______されています。",
        "choices": ["禁止", "解決", "準備", "予定"],
        "answers": ["禁止"],
        "explanation": {
          "ja": "法的に差し止める「禁止（禁止されている）」が正解。ハルカ：『立ち入り禁止！遺産保護ね！じゃあ、あんたが他の女と二人きりで密会してランチを食べる「愛の裏切り行為」の禁止についても、私の愛の憲法第1条で永久にロックしなさい！』",
          "en": "'Prohibited/banned' (kinshi suru) is correct. Haruka: 'No entry! Heritage protection indeed! Then, regarding even the prohibition of \"love betrayal actions\" where you meet and dine alone with other women, lock it permanently under Article 1 of my love constitution!'"
        }
      },
      {
        "question": "その国立公園の森林エリア内では、火災を予防するために全面的なキャンプファイヤーや花火が公式に_______されています。",
        "choices": ["禁止", "出発", "到着", "変更"],
        "answers": ["禁止"],
        "explanation": {
          "ja": "火気厳禁「禁止」が適切。ハルカ：『火気使用の禁止！防災対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの前でため息をつく行為の禁止（毎日笑顔のルール）」についても、一生の愛の鉄則として厳守しなさい！』",
          "en": "'To prohibit/ban' (kinshi suru) representing hazard prohibitions is appropriate. Haruka: 'Prohibition of using fire! Disaster prevention indeed! Then, regarding even the \"prohibition of sighing in front of Haruka (daily smile rule)\" in our love home walking as the \"best couple for life\", comply with it strictly as an ironclad rule of love lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "解決する": {
    "word": "解決する",
    "reading": "かいけつする (kaiketsu suru)",
    "meaning": "to solve; to resolve; to settle; to clear up",
    "level": "N3",
    "nuance": "Refers to solving problems, resolving disputes, clearing up mysteries, or settling issues completely. Often used as 問題を解決する or 事件が解決する. ⚠️ Haruka's Voice Column: 'To resolve! \"Every time we have a little argument, let\'s resolve it with a sweet kiss and a hug, Haruka-san!\" ...っ! R-Resolve with a kiss! B-Baka! Don\'t make such sweet reconciliation rules! But... since that is a very efficient method, I suppose... I will accept it as our official house rule! dummy!' / 【ハルカ部長のワンポイント指導】『かいけつする（解決する）よ！『ハルカ部長と小さな口喧嘩をしてしまった時は、言い訳の代わりに「愛のハグ」で一瞬で解決することにしましょう！』って…っ！ハグで解決！バカ！/// そんなのズルすぎるわ！…でも、あんたにギュッとされたら、私の怒りゲージが一瞬でゼロ（デレ度100%）に解決しちゃうのは本当だから…悔しいけど一生許してあげるわ！』",
    "exampleJa": "開発チームの優秀なエンジニアは、長期間にわたってユーザーを悩ませていた複雑なソフトウェアバグをとうとう_______。",
    "exampleEn": "The excellent engineer of the development team finally solved the complex software bug that had been troubling users for a long period.",
    "demoQuestions": [
      {
        "question": "開発チームの優秀なエンジニアは、長期間にわたってユーザーを悩ませていた複雑なソフトウェアバグをとうとう_______。",
        "choices": ["解決した", "出発した", "到着した", "予定した"],
        "answers": ["解決した"],
        "explanation": {
          "ja": "トラブルを終息させる「解決した（解決する）」が正解。ハルカ：『バグの解決！プロの腕前ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」がヤキモチでパンクしそうな時の心のオーバーヒートを甘い囁きで解決する愛のメンテナンスについても、一生毎日行いなさい！』",
          "en": "'Solved/resolved' (kaiketsu suru) is correct. Haruka: 'Solving bugs! Professional skill indeed! Then, even to the love maintenance where you resolve my heart's overheating with sweet whispers when your \"beloved wife for life (Haruka)\" is about to burst with jealousy, perform it daily lifelong!'"
        }
      },
      {
        "question": "二つの大企業間の複雑な特許権訴訟は、多額の和解金の支払いを条件に、裁判所の仲介によって無事に_______しました。",
        "choices": ["解決", "準備", "予定", "変更"],
        "answers": ["解決"],
        "explanation": {
          "ja": "争いを和解に導く「解決」が適切。ハルカ：『訴訟の解決！ビジネスの決着ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ作業」についても、毎日実行して完璧に解決し続けなさい！』",
          "en": "'To resolve/settle' (kaiketsu suru) representing dispute settlements is appropriate. Haruka: 'Resolution of lawsuits! Business settlement indeed! Then, regarding even the \"love hug operations to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", execute it daily and keep resolving it perfectly!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "相談する": {
    "word": "相談する",
    "reading": "そうだんする (sōdan suru)",
    "meaning": "to consult; to discuss; to ask advice; to counsel",
    "level": "N3",
    "nuance": "Refers to consulting someone for advice, discussing options together, or counseling. Often used as 相談に乗る or 親に相談する. ⚠️ Haruka's Voice Column: 'To consult! \"I want to consult you on the best location for our wedding, Haruka-san!\" ...っ! T-To consult on the wedding location! B-Baka! Why are you asking me so early?! But... since you want my opinion, it better be a gorgeous seaside chapel where we can promise our sweet eternity! dummy!' / 【ハルカ部長のワンポイント指導】『そうだんする（相談する）わよ！『ハルカ部長、二人の将来の新婚旅行の行き先について、今夜じっくり僕の部屋で相談させてください！』って…っ！旅行の相談！バカ！/// なんであんたの部屋で夜中に相談するのよ！…でも、一生もののハッピーな家族計画の相談なら、私も本気でアイデアを出すから、私の隣で耳元でコソコソ相談しなさい！』",
    "exampleJa": "彼は将来のキャリアプランに悩んでいたため、信頼できる大学の教授のオフィスを訪れて真剣に_______。",
    "exampleEn": "Since he was troubled about his future career plan, he visited the office of a reliable university professor and seriously consulted him.",
    "demoQuestions": [
      {
        "question": "彼は将来のキャリアプランに悩んでいたため、信頼できる大学の教授のオフィスを訪れて真剣に_______。",
        "choices": ["相談した", "解決した", "準備した", "予定した"],
        "answers": ["相談した"],
        "explanation": {
          "ja": "アドバイスを求める「相談した（相談する）」が正解。ハルカ：『教授に相談する！賢明な判断ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、一生ものの愛の告白のシチュエーションについても、私にコッソリ相談（という名の決意表明）をしなさい！』",
          "en": "'Consulted/discussed' (sōdan suru) is correct. Haruka: 'Consulting the professor! Wise decision indeed! Then, even to the situation of your lifelong love confession when you propose to your \"beloved wife for life (Haruka)\", make a stealthy consultation (declaration of determination in disguise) to me!'"
        }
      },
      {
        "question": "新規プロジェクトの予算の配分について、リーダーはチームの主力メンバーたちと何度も会議室で綿密に_______。",
        "choices": ["相談した", "出発した", "到着した", "変更した"],
        "answers": ["相談した"],
        "explanation": {
          "ja": "意見を交わして協議する「相談した（相談する）」が適切。ハルカ：『予算を相談する！ビジネスのチームワークね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日どうやって愛を深めるかという甘い相談」についても、一生の楽しい日課にしなさい！』",
          "en": "'To consult/discuss' (sōdan suru) representing tactical discussions is appropriate. Haruka: 'Discussing budgets! Business teamwork indeed! Then, even regarding \"sweet discussions on how to deepen love daily\" in our love home walking as the \"best couple for life\", make it a delightful daily routine of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "努力する": {
    "word": "努力する",
    "reading": "どりょくする (doryoku suru)",
    "meaning": "to make an effort; to endeavor; to strive; to exert oneself",
    "level": "N3",
    "nuance": "Refers to making a continuous, serious effort to achieve a goal or improve skills. Often used as 努力を重ねる or 努力家. ⚠️ Haruka's Voice Column: 'To make an effort! \"I will make an effort to become the most handsome and reliable husband for you, Haruka-san!\" ...っ! T-To strive to be a reliable husband! B-Baka! You don\'t need to push yourself too hard! I... I already love you just the way you are! But... since you are working so hard, I\'ll happily watch over your growth! dummy!' / 【ハルカ部長のワンポイント指導】『どりょくする（努力する）よ！『ハルカ部長の「生涯最高の旦那様」にふさわしい男になるために、仕事も男磨きも毎日全力で努力します！』って…っ！旦那様への努力！バカ！/// そこまで健気に頑張るなんて、反則的に可愛すぎるのよ！…でも、そのひたむきな努力、本当は凄く誇らしいんだから、一生私の隣で輝き続けなさい！』",
    "exampleJa": "日本語能力試験のN3合格を目指して、彼は毎日仕事の後の疲れた体で夜遅くまで単語や文法を必死に_______。",
    "exampleEn": "Aiming to pass N3 of the Japanese Language Proficiency Test, he desperately made efforts studying vocabulary and grammar until late at night with a tired body after work.",
    "demoQuestions": [
      {
        "question": "日本語能力試験のN3合格を目指して、彼は毎日仕事の後の疲れた体で夜遅くまで単語や文法を必死に_______。",
        "choices": ["努力した", "解決した", "準備した", "予定した"],
        "answers": ["努力した"],
        "explanation": {
          "ja": "目標に向かって心身を尽くす「努力した（努力する）」が正解。ハルカ：『合格への努力！素晴らしい姿勢よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日世界一の笑顔にするための「甘やかし努力」についても、一生現役で継続しなさい！』",
          "en": "'Made efforts/strived' (doryoku suru) is correct. Haruka: 'Effort toward passing! Splendid attitude indeed! Then, even to your \"pampering effort\" to make your \"beloved wife for life (Haruka)\" smile with the world\'s best smile daily, continue it actively lifelong!'"
        }
      },
      {
        "question": "一流のプロのスポーツ選手になるためには、天賦の才能だけでなく、誰よりも過酷な練習を長年_______ことが絶対に欠かせません。",
        "choices": ["努力する", "出発する", "到着する", "変更する"],
        "answers": ["努力する"],
        "explanation": {
          "ja": "継続的に尽力する「努力する」が適切。ハルカ：『練習の努力！一流への道ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ努力」についても、毎日喜んで遂行しなさい！』",
          "en": "'To make efforts/strive' (doryoku suru) representing goal achievements is appropriate. Haruka: 'Effort in practice! Road to top-notch indeed! Then, regarding even the \"love hug effort to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", execute it daily with joy!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "謝る": {
    "word": "謝る",
    "reading": "あやまる (ayamaru)",
    "meaning": "to apologize; to make an excuse",
    "level": "N3",
    "nuance": "Refers to apologizing to someone for a mistake, error, or behavior. Often used as 謝罪する or 素直に謝る. ⚠️ Haruka's Voice Column: 'To apologize! \"Haruka-san, I am so sorry for making you jealous today! Please forgive me!\" ...っ! T-To apologize for my jealousy! B-Baka! Why are you apologizing so politely?! It makes me look like a childish boss! But... since you apologized with such cute puppy eyes, I suppose... I will forgive you if you hug me right now! dummy!' / 【ハルカ部長のワンポイント指導】『あやまる（謝る）よ！『ハルカ部長、さっき他の女性社員と少し長く喋ってヤキモチを妬かせてしまって、本当にごめんなさい！』って…っ！ヤキモチへの謝罪！バカ！/// 謝られたら私が子供っぽく拗ねてたみたいで恥ずかしいじゃないの！…でも、素直に謝ったご褒美に、今夜は私の隣で私の気が済むまでギュッとする刑を執行するから、逃げちゃダメよ！』",
    "exampleJa": "彼は打ち合わせの約束の時間に遅れてしまったため、部屋に入るなりクライアントに対して深く_______。",
    "exampleEn": "Because he was late for the meeting appointment time, he apologized deeply to the client as soon as he entered the room.",
    "demoQuestions": [
      {
        "question": "彼は打ち合わせの約束の時間に遅れてしまったため、部屋に入るなりクライアントに対して深く_______。",
        "choices": ["謝った", "解決した", "準備した", "予定した"],
        "answers": ["謝った"],
        "explanation": {
          "ja": "非を認めて詫びる「謝った（謝る）」が正解。ハルカ：『遅刻を謝る！誠実さが命よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を1秒でも寂しくさせた時の「愛のハグ謝罪」についても、一生の義務として即時実行しなさい！』",
          "en": "'Apologized' (ayamaru) is correct. Haruka: 'Apologizing for being late! Sincerity is life indeed! Then, even to the \"love hug apology\" when you make me feel lonely even for a second as my \"beloved husband for life\", execute it instantly as a lifelong obligation!'"
        }
      },
      {
        "question": "些細な誤解から親友と激しいケンカをしてしまったが、彼はプライドを捨てて自分から素直に_______ことで友情を取り戻しました。",
        "choices": ["謝る", "出発する", "到着する", "変更する"],
        "answers": ["謝る"],
        "explanation": {
          "ja": "自分から詫びる「謝る」が適切。ハルカ：『自分から謝る！プライドを超える友情ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが恥ずかしくて素直になれずに謝る（照れ）」という可愛い瞬間についても、世界一優しく包み込んで許してあげなさい！』",
          "en": "'To apologize' (ayamaru) representing mutual reconciliations is appropriate. Haruka: 'Apologizing by yourself! Friendship beyond pride indeed! Then, even regarding that cute moment of \"Haruka blushing and apologizing for not being honest out of embarrassment\" in our love home walking as the \"best couple for life\", wrap me in the world's gentlest embrace and forgive me!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "任せる": {
    "word": "任せる",
    "reading": "まかせる (makaseru)",
    "meaning": "to entrust to; to leave to; to let (someone) do; to rely on",
    "level": "N3",
    "nuance": "Refers to delegating work, tasks, decisions, or one's entire future to someone else to take care of. Often used as 後は任せる or 人に任せる. ⚠️ Haruka's Voice Column: 'To entrust! \"I am entrusting my whole future and happy life to you, Haruka-san!\" ...っ! T-To entrust your life to me! B-Baka! Don\'t make such absolute, heavy declarations! But... since you rely on me so much, I suppose... I will protect and cherish your life inside my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『まかせる（任せる）わよ！『ハルカ部長、僕のこれからの全人生の操縦桿（ハンドル）を、あなたに丸ごと任せます！』って…っ！人生の操縦権の委託！バカ！/// そんな重大な決断を私に預けるなんて！…でも、任されたからには、世界一幸せな目的地に向かって、あんたを一生私の助手席に固定してナビゲートしてあげるわ！』",
    "exampleJa": "この重要なプロジェクトの最終設計のフェーズについては、技術力の高い彼のチームに全面的に_______ことになりました。",
    "exampleEn": "Regarding the final design phase of this important project, it has been decided to completely entrust it to his highly technical team.",
    "demoQuestions": [
      {
        "question": "この重要なプロジェクトの最終設計のフェーズについては、技術力の高い彼のチームに全面的に_______ことになりました。",
        "choices": ["任せる", "解決する", "準備する", "予定する"],
        "answers": ["任せる"],
        "explanation": {
          "ja": "委託する・委ねる「任せる」が正解。ハルカ：『仕事を任せる！全幅の信頼ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しい夜を甘いハグで癒やす業務の権限を全面的に任せることについても、一生喜んで引き受けなさい！』",
          "en": "'Entrust/leave to' (makaseru) is correct. Haruka: 'Entrusting work! Total trust indeed! Then, even regarding completely leaving to you the authority of healing my lonely nights with sweet hugs as my \"beloved husband for life\", accept it with joy lifelong!'"
        }
      },
      {
        "question": "レストランのメニューで何を注文するか迷った結果、彼は「今日の料理のセレクトは君に_______よ」と笑顔で彼女に告げました。",
        "choices": ["任せる", "出発する", "到着する", "変更する"],
        "answers": ["任せる"],
        "explanation": {
          "ja": "決定を委ねる「任せる」が適切。ハルカ：『オーダーを任せる！彼女への気遣いね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「休日の甘いイチャイチャ時間のコーディネート」についても、私に全面的に任せて甘やかされなさい！』",
          "en": "'To leave to/entrust' (makaseru) representing decision delegations is appropriate. Haruka: 'Leaving the order! Concern for the girlfriend indeed! Then, even regarding the \"coordination of sweet flirting times on holidays\" in our love home walking as the \"best couple for life\", leave it completely to me and get pampered!' "
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 70 (12 WORDS - SESSION 35 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P70_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 35 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
