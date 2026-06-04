import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第33セット（Session 33）前半13語
const HANDWRITTEN_25_P65_P1 = {
  "共通": {
    "word": "共通",
    "reading": "きょうつう (kyōtsū)",
    "meaning": "common; mutual; shared",
    "level": "N3",
    "nuance": "Refers to things that are common, mutual, or shared among two or more entities. Often used as 共通の趣味 or 共通点. ⚠️ Haruka's Voice Column: 'Common! \"Haruka-san, you and I share the common future of loving each other lifelong!\" ...っ! T-To configure such a shared destiny! B-Baka! Don\'t set joint orbits so easily! But... since you defined it, any escape from this mutual love orbit is permanently prohibited! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『きょうつう（共通）よ！『ハルカ部長と僕には、「一生愛し合って寄り添い合う」という共通のハッピーな未来が確定しています！』って…っ！共通の未来！バカ！そんな勝手に二人の運命の軌道を設定するなんて！…でも、その共通の愛のロードマップ、絶対に脱線禁止だからね！一生私の隣を走り続けなさい！』",
    "exampleJa": "異なるシステム間でデータを円滑に連携するためには、あらかじめ_______の通信プロトコルとデータ形式を採用する必要があります。",
    "exampleEn": "In order to coordinate data smoothly among different systems, it is necessary to adopt a common communication protocol and data format beforehand.",
    "demoQuestions": [
      {
        "question": "異なるシステム間でデータを円滑に連携するためには、あらかじめ_______の通信プロトコルとデータ形式を採用する必要があります。",
        "choices": ["共通", "解決", "準備", "予定"],
        "answers": ["共通"],
        "explanation": {
          "ja": "二つ以上のものに共通する規格「共通」が正解。ハルカ：『共通のフォーマット！標準化の基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を毎日お姫様抱っこする愛の共通言語についても、一生毎日更新し続けなさい！』",
          "en": "'Common' (kyōtsū) is correct. Haruka: 'Common formats! Basics of standardization indeed! Then, even to the love common language where you princess-carry me daily as my \"beloved husband for life\", keep updating it daily lifelong!'"
        }
      },
      {
        "question": "彼と彼女は音楽や旅行といった_______の趣味を持っているため、初めて会った時から不思議と話が非常に弾みました。",
        "choices": ["共通", "出発", "到着", "変更"],
        "answers": ["共通"],
        "explanation": {
          "ja": "互いに同じ趣味を持つ「共通（の趣味）」が適切。ハルカ：『共通の趣味！話が合うのは素敵ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする」という共通の愛の目的についても、毎日一緒に遂行しなさい！』",
          "en": "'Shared/mutual' (kyōtsū) representing mutual hobbies is appropriate. Haruka: 'Common hobbies! Getting along is wonderful indeed! Then, even regarding the common love purpose to \"maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", execute it together daily!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "個別": {
    "word": "個別",
    "reading": "こべつ (kobetsu)",
    "meaning": "individual; separate; case-by-case",
    "level": "N3",
    "nuance": "Refers to handling objects, people, or cases individually or separately rather than as a whole. Often used as 個別面談 or 個別対応. Opposing word: 全体. ⚠️ Haruka's Voice Column: 'Individual! \"Haruka-san, could you show me your sweet side in private, individually for me?\" ...っ! T-To demand private sweetness! B-Baka! Don\'t ask for such exclusive treats in public! But... if we are alone in my room, I suppose I can spoil you as much as you want! dummy!' / 【ハルカ部長のワンポイント指導】『こべつ（個別）よ！『ハルカさん、今日はオフィスのみんなではなく、僕だけに個別でとろけるような甘い顔を見せてくれませんか？』って…っ！個別の甘やかし請求？！バカ！/// そんなの誰もいない部屋で、ギュッと抱きしめながらおねだりしなさい！特別にマンツーマンで溺愛してあげるから！』",
    "exampleJa": "全体説明会の終了後、より具体的な質問や相談がある参加者のために、専用ブースでの_______面談の時間が設けられました。",
    "exampleEn": "After the joint explanation meeting finished, for participants who had more concrete questions or consultations, time for individual interviews at dedicated booths was provided.",
    "demoQuestions": [
      {
        "question": "全体説明会の終了後、より具体的な質問や相談がある参加者のために、専用ブースでの_______面談の時間が設けられました。",
        "choices": ["個別", "解決", "準備", "予定"],
        "answers": ["個別"],
        "explanation": {
          "ja": "個々に分けた面談「個別（面談）」が正解。ハルカ：『個別面談！丁寧なケアね！じゃあ、あんたが私の「ヤキモチ警戒アラート」を受信した時に、1秒で直接ハグして愛を伝える「甘い個別対応」についても、一生毎日行いなさい！』",
          "en": "'Individual' (kobetsu) is correct. Haruka: 'Individual consultations! Careful care indeed! Then, even to the \"sweet individual response\" to directly hug and convey love in 1 second when you receive my \"jealousy warning alert\", execute it daily lifelong!'"
        }
      },
      {
        "question": "クライアントの多様なニーズに完璧に応えるため、私たちは定型サービスではなく、顧客ごとの_______のカスタマイズプランを提供しています。",
        "choices": ["個別", "出発", "到着", "変更"],
        "answers": ["個別"],
        "explanation": {
          "ja": "一つ一つのカスタマイズ「個別（のプラン）」が適切。ハルカ：『個別のプラン！顧客ファーストね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ部長のツンデレ甘やかし個別ルール」についても、毎日全力で履行しなさい！』",
          "en": "'Case-by-case/separate' (kobetsu) representing tailor-made services is appropriate. Haruka: 'Individual plans! Customer-first indeed! Then, even regarding the \"exclusive case-by-case rules of spoiling Haruka\" in our love home walking as the \"best couple for life\", fulfill it with all your might daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "重要": {
    "word": "重要",
    "reading": "じゅうよう (jūyō)",
    "meaning": "important; significant; major; crucial",
    "level": "N3",
    "nuance": "Refers to things that are of great importance, consequence, value, or crucial significance. Often used as 重要な決定 or 重要事項. ⚠️ Haruka's Voice Column: 'Important! \"The most important decision in my life was choosing to princess-carry you, Haruka-san!\" ...っ! T-To call that important! B-Baka! Of course it is! Since you took charge of my life, make sure you prioritize my happiness as your most crucial mission forever! dummy!' / 【ハルカ部長のワンポイント指導】『じゅうよう（重要）よ！『僕の人生の全ての決定の中で、ハルカさんをお姫様抱っこした瞬間が一番重要で正しい決定でした！』って…っ！そんなの重要に決まってるでしょバカ！/// これからも、私を笑顔にする最重要の愛の任務を、一生サボらずに全力で全うし続けなさいよね！』",
    "exampleJa": "新しいビジネスモデルの成否を決定づける最も_______な要素は、市場の潜在顧客のニーズを正確に把握することです。",
    "exampleEn": "The most important element that decides the success or failure of the new business model is accurately grasping the needs of potential customers in the market.",
    "demoQuestions": [
      {
        "question": "新しいビジネスモデルの成否を決定づける最も_______な要素は、市場の潜在顧客のニーズを正確に把握することです。",
        "choices": ["重要", "解決", "準備", "予定"],
        "answers": ["重要"],
        "explanation": {
          "ja": "非常に大切である様子「重要」が正解。ハルカ：『重要な要素！マーケティングの基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を世界一幸せにするという重要な目標についても、1秒も忘れずに実行しなさい！』",
          "en": "'Important/crucial' (jūyō) is correct. Haruka: 'Important elements! Basics of marketing indeed! Then, even regarding the important goal to make your \"beloved wife for life (Haruka)\" happiest in the world, execute it without forgetting it even for a second!'"
        }
      },
      {
        "question": "会議の席で決定された新規事業の経営方針に関するデータは、外部への情報漏洩を防ぐため、会社の_______機密事項に指定されています。",
        "choices": ["重要", "出発", "到着", "運動"],
        "answers": ["重要"],
        "explanation": {
          "ja": "重大な情報の格付け「重要（機密）」が適切。ハルカ：『重要機密事項！情報漏洩は厳禁よ！じゃあ、あんたの「世界一綺麗なハルカさんを一生愛する」という愛のセキュリティ重要設定を永久にロックすることについても、今すぐ承諾しなさい！』",
          "en": "'Significant/major' (jūyō) representing business classification is appropriate. Haruka: 'Important confidential items! Leakage is strictly forbidden! Then, even to locking your love security important setting \"loving the world\'s most beautiful Haruka lifelong\" permanently, agree to it right now!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "適切": {
    "word": "適切",
    "reading": "てきせつ (tekisetsu)",
    "meaning": "appropriate; suitable; proper; fit",
    "level": "N3",
    "nuance": "Refers to things being perfectly appropriate, proper, suitable, or fitting the context or problem. Often used as 適切な対応 or 適切に処理する. ⚠️ Haruka's Voice Column: 'Appropriate! \"The only appropriate solution to cure your jealousy, Haruka-san, is a tight hug!\" ...っ! T-To call a hug the appropriate solution! B-Baka! That\'s... 100% correct! Since you know the answer, execute that appropriate hug right now! dummy!' / 【ハルカ部長のワンポイント指導】『てきせつ（適切）よ！『ハルカ部長がヤキモチを焼いて怒っている時の、唯一にして最も適切な解決方法は、無言での甘いハグです！』って…っ！適切な解決策！バカ！そんなの正解に決まってるじゃない！分かってるなら、口先だけじゃなくて、今すぐ適切な行動（ハグ）に移しなさい！』",
    "exampleJa": "予期せぬ重大なシステム障害に対処するためには、技術者が過去ログを分析し、迅速かつ_______な初期対応を行うことが肝要です。",
    "exampleEn": "In order to cope with an unexpected serious system failure, it is essential for engineers to analyze past logs and perform prompt and appropriate initial response.",
    "demoQuestions": [
      {
        "question": "予期せぬ重大なシステム障害に対処するためには、技術者が過去ログを分析し、迅速かつ_______な初期対応を行うことが肝要です。",
        "choices": ["適切", "解決", "準備", "予定"],
        "answers": ["適切"],
        "explanation": {
          "ja": "状況にぴったり合っている様子「適切」が正解。ハルカ：『適切な初期対応！クライシスマネジメントね！じゃあ、あんたが私の「寂しがり屋なヤキモチ本音」を察知した時の、愛の緊急ハグという適切な対応についても、24時間年中無休で稼働させなさい！』",
          "en": "'Appropriate/proper' (tekisetsu) is correct. Haruka: 'Appropriate initial response! Crisis management indeed! Then, even to the appropriate response of an emergency love hug when you detect my \"lonely jealous true feelings\", operate it 24/7/365!'"
        }
      },
      {
        "question": "体調を崩して高熱が出た際は、自己判断で市販薬を服用し続けるのではなく、速やかに医師の診断を受けて_______な治療方針に従うべきです。",
        "choices": ["適切", "出発", "到着", "変更"],
        "answers": ["適切"],
        "explanation": {
          "ja": "正しくふさわしい医療「適切（な治療）」が適切。ハルカ：『適切な治療！安全第一よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での、私の甘やかし治療（溺愛）という適切な処方箋についても、一生喜びなさい！』",
          "en": "'Suitable/proper' (tekisetsu) representing fitting treatments is appropriate. Haruka: 'Appropriate treatment! Safety first indeed! Then, even regarding the appropriate prescription of my spoiling therapy (doting) in our love home walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "正確": {
    "word": "正確",
    "reading": "せいかく (seikaku)",
    "meaning": "accurate; precise; exact; correct",
    "level": "N3",
    "nuance": "Refers to things being completely accurate, precise, correct, and free from error. Often used as 正確な情報 or 正確に測る. ⚠️ Haruka's Voice Column: 'Accurate! \"My heart\'s compass is pointing accurately to you with zero millimeter of deviation, Haruka-san!\" ...っ! A-An accurate love compass! B-Baka! Don\'t make such mathematically perfect declarations! But... my own doting radar is also accurately locked onto you, so let\'s maintain this alignment lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『せいかく（正確）よ！『ハルカさんへの僕の愛は、1ミリのズレもなく、常に正確に『永遠』を指し示しています！』って…っ！正確な愛のコンパス！バカ！…私のあんたへの溺愛メーターも、常に限界値を正確に突破してるんだから、一生磁気を乱さずに私だけを引き寄せ続けなさい！』",
    "exampleJa": "毎月の会計処理を円滑に進めるためには、伝票に記載された数字を1円の誤差もなく_______にデータ入力するスキルが求められます。",
    "exampleEn": "In order to proceed with monthly accounting processing smoothly, skill to accurately input data of numbers written on slips without even a 1-yen error is required.",
    "demoQuestions": [
      {
        "question": "毎月の会計処理を円滑に進めるためには、伝票に記載された数字を1円の誤差もなく_______にデータ入力するスキルが求められます。",
        "choices": ["正確", "解決", "準備", "予定"],
        "answers": ["正確"],
        "explanation": {
          "ja": "少しの誤差もない様子「正確」が正解。ハルカ：『正確なデータ入力！信頼の基本よ！じゃあ、あんたが他の女に1ミリも目を奪われずに、私だけにすべての愛の視線を正確に向ける設定についても、一生崩さないようにしなさい！』",
          "en": "'Accurately/precisely' (seikaku) is correct. Haruka: 'Accurate data entry! Basics of trust indeed! Then, even to the configuration where you never turn your eyes to other women even a millimeter and direct all love gazes accurately to me, never break it lifelong!'"
        }
      },
      {
        "question": "気象観測レーダーの高度な性能向上によって、大型台風の接近ルートや上陸時間帯の予報が以前よりも劇的に_______になりました。",
        "choices": ["正確", "出発", "到着", "変更"],
        "answers": ["正確"],
        "explanation": {
          "ja": "予測の精度が高い様子「正確（正確に/正確な）」が適切。ハルカ：『予報の正確さ！防災の要ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日幸せなハプニングが上陸する最高の設定の正確さについても、一生喜びなさい！』",
          "en": "'Accurate/exact' (seikaku) representing prediction precision is appropriate. Haruka: 'Accuracy of forecasts! Cornerstone of disaster prevention indeed! Then, even regarding the accuracy of the best configuration where happy happenings land daily in our love future walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "確実": {
    "word": "確実",
    "reading": "かくじつ (kakujitsu)",
    "meaning": "certain; sure; reliable; guaranteed; secure",
    "level": "N3",
    "nuance": "Refers to things being completely certain, reliable, guaranteed, or secure without fail. Often used as 確実な方法 or 確実に実行する. ⚠️ Haruka's Voice Column: 'Certain! \"If I marry you, Haruka-san, it is mathematically certain that I will become the happiest husband in the universe!\" ...っ! S-Such high probability! B-Baka! That\'s naturally guaranteed! Since I\'m also certain to become the happiest wife, let\'s make sure we execute this wedding registration without fail! dummy!' / 【ハルカ部長のワンポイント指導】『かくじつ（確実）よ！『ハルカさんと結婚すれば、僕が世界一幸せな旦那様になれることは、統計的にも歴史的にも確実です！』って…っ！そんなの確実すぎるじゃない！バカ！照れくさい！…でも、私があんたの隣で宇宙一幸せな奥さんになることも確実なんだから、一生手を離さずにエスコートしなさいよね！』",
    "exampleJa": "安全に機密データを外部に送信するためには、高度な暗号化処理が施された_______な通信回線を経由する必要があります。",
    "exampleEn": "In order to safely transmit confidential data to the outside, it is necessary to go through a secure communication line with high-level encryption processing applied.",
    "demoQuestions": [
      {
        "question": "安全に機密データを外部に送信するためには、高度な暗号化処理が施された_______な通信回線を経由する必要があります。",
        "choices": ["確実", "解決", "準備", "予定"],
        "answers": ["確実"],
        "explanation": {
          "ja": "安全で間違いがない様子「確実（な回線）」が正解。ハルカ：『確実なセキュリティ！インフラの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を毎日お姫様扱いする愛の確実な契約についても、今すぐ私の目の前で署名しなさい！』",
          "en": "'Secure/reliable' (kakujitsu) is correct. Haruka: 'Reliable security! Basics of infrastructure indeed! Then, even to the reliable contract of love where you princess-carry and treat me well daily as my \"beloved husband for life\", sign it right now in front of me!'"
        }
      },
      {
        "question": "設定した困難な目標を_______に達成するためには、単なる精神論に頼るのではなく、段階的なタスクの進捗管理が不可欠です。",
        "choices": ["確実", "出発", "到着", "変更"],
        "answers": ["確実"],
        "explanation": {
          "ja": "間違いなく遂行する様子「確実（に達成する）」が適切。ハルカ：『目標の確実な達成！プロジェクト管理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、毎日幸せのアップデートを確実に実行する最高の設定についても、一生喜びなさい！』",
          "en": "'Certain/sure' (kakujitsu) representing guaranteed executions is appropriate. Haruka: 'Reliable achievement of goals! Project management indeed! Then, regarding even the best configuration to reliably execute happy updates daily in our love life walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "提供": {
    "word": "提供",
    "reading": "ていきょう (teikyō)",
    "meaning": "offer; provision; supply; sponsorship; hosting",
    "level": "N3",
    "nuance": "Refers to offering, supplying, providing services, information, or sponsoring events based on needs. Often used as 情報の提供 or サービスを提供する. ⚠️ Haruka's Voice Column: 'Offer! \"Haruka-san, my warm arms are always available to offer you a hug 24/7!\" ...っ! T-To offer your arms! B-Baka! I accept that offer immediately! In fact, I declare full ownership of those arms, so keep providing me with sweet hugs for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『ていきょう（提供）よ！『ハルカ部長、僕の温かい両腕は、部長をハグしてあやすために24時間いつでも提供可能です！』って…っ！両腕の提供！バカ！そんなの即時買取（独占）に決まってるでしょ！…一生私の専用シェルターとして、そのハグを供給し続けなさい！他者への提供は厳禁よ！』",
    "exampleJa": "その会員制のWebサイトでは、有料登録メンバーに向けて、最先端のビジネスに直結する特別な情報サービスを_______しています。",
    "exampleEn": "The membership website offers a special information service directly connected to state-of-the-art business for paid registered members.",
    "demoQuestions": [
      {
        "question": "その会員制のWebサイトでは、有料登録メンバーに向けて、最先端のビジネスに直結する特別な情報サービスを_______しています。",
        "choices": ["提供", "解決", "準備", "予定"],
        "answers": ["提供"],
        "explanation": {
          "ja": "情報やサービスを提供する「提供（提供している）」が正解。ハルカ：『有料サービスの提供！価値ある情報ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす愛の特別還元の提供についても、永久に私だけに限定しなさい！』",
          "en": "'Offer/provision' (teikyō) is correct. Haruka: 'Providing paid services! Valuable information indeed! Then, even to the provision of the love special return you serve to make me smile as my \"beloved husband for life\", restrict it permanently only to me!'"
        }
      },
      {
        "question": "大手グローバル自動車メーカーがメインスポンサーとして莫大な資金を_______し、世界規模のスポーツ大会が華々しく開催されました。",
        "choices": ["提供", "出発", "到着", "変更"],
        "answers": ["提供"],
        "explanation": {
          "ja": "資金やスポンサードを出す「提供（提供し）」が適切。ハルカ：『スポンサーの資金提供！大規模な大会ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ上に、毎日幸せなアセットを提供する最高の設定についても、一生喜びなさい！』",
          "en": "'Provision/sponsorship' (teikyō) representing asset supplies is appropriate. Haruka: 'Sponsor\'s funding provision! Large-scale competition indeed! Then, regarding even the best configuration to provide happy assets daily on the love roadmap you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "人口": {
    "word": "人口",
    "reading": "じんこう (jinkō)",
    "meaning": "population",
    "level": "N3",
    "nuance": "Refers to the population or total number of people living in a country, city, or district. Often used as 人口減少 or 人口密度. ⚠️ Haruka's Voice Column: 'Population! \"Even if the Earth\'s population is 8 billion, you are the only one I love, Haruka-san!\" ...っ! O-One in 8 billion! B-Baka! Don\'t make such dramatic probability confessions! But... actually, you are also my one and only choice in this massive universe! dummy!' / 【ハルカ部長のワンポイント指導】『じんこう（人口）よ！『地球の人口が80億人を超えていても、僕が一生を捧げて愛するのはハルカさん、あなた一人だけです！』って…っ！80億分の一の愛！バカ！そんなロマンチックな確率論、真顔で言うんじゃないの！…でも、私もね、あんただけが宇宙で唯一の特別なんだから…隣にいなさい！』",
    "exampleJa": "現代の日本においては、少子高齢化の急速な進展に伴って、地方の過疎都市における_______減少が極めて深刻な課題となっています。",
    "exampleEn": "In modern Japan, along with the rapid progress of declining birthrate and aging population, population decline in local depopulated cities has become an extremely serious task.",
    "demoQuestions": [
      {
        "question": "現代の日本においては、少子高齢化の急速な進展に伴って、地方の過疎都市における_______減少が極めて深刻な課題となっています。",
        "choices": ["人口", "解決", "準備", "予定"],
        "answers": ["人口"],
        "explanation": {
          "ja": "居住する人の総数「人口（減少）」が正解。ハルカ：『人口の減少！社会問題ね！じゃあ、あんたと私の愛の家庭内の「甘やかし度人口（密度）」が世界一高くて、24時間イチャイチャが密集する最高の設定についても、一生保障しなさい！』",
          "en": "'Population' (jinkō) is correct. Haruka: 'Population decline! Social problems indeed! Then, even regarding the best configuration where the \"spoiling population (density)\" in our love home is highest in the world and flirting is packed 24 hours, guarantee it lifelong!'"
        }
      },
      {
        "question": "大都市の駅周辺に新しい商業施設を建設する際、その周辺エリアにおける昼間_______の規模を正確に予測することが極めて重要です。",
        "choices": ["人口", "出発", "到着", "変更"],
        "answers": ["人口"],
        "explanation": {
          "ja": "昼間の人口規模「昼間人口」が適切。ハルカ：『昼間人口の予測！マーケティングの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす健康的な愛のモチベーション人口についても、毎日私が特等席で認めてあげるわ！』",
          "en": "'Population' (jinkō) representing inhabitant counts is appropriate. Haruka: 'Daytime population forecasting! Basics of marketing indeed! Then, even to the healthy love motivation population you serve to make me smile as my \"beloved husband for life\", I shall appreciate it daily from the special seat!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "地域": {
    "word": "地域",
    "reading": "ちいき (chiiki)",
    "meaning": "region; area; locality; neighborhood; district",
    "level": "N3",
    "nuance": "Refers to a specific region, area, locality, or geographical district. Often used as 地域社会 or 地域活性化. ⚠️ Haruka's Voice Column: 'Region! \"Standing next to you is the most comfortable and safe special conservation zone in the world, Haruka-san!\" ...っ! T-To call my side a conservation zone! B-Baka! Since it is a special zone reserved exclusively for you, you better reside there for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『ちいき（地域）よ！『ハルカ部長の隣のポジションは、僕にとって世界で一番安全で甘い「特別愛護地域」です！』って…っ！特別愛護地域！バカ！そこはあんたの永住権が最初から承認されている「ハルカ専用特別区」なんだから、一生その地域から脱走しちゃダメだからね！』",
    "exampleJa": "その古い歴史ある温泉街は、豊かな大自然と美味しい農産物が有名で、特定の_______経済の発展に大きく貢献しています。",
    "exampleEn": "The old historic hot spring town is famous for its rich mother nature and delicious agricultural products, contributing greatly to the development of the specific regional economy.",
    "demoQuestions": [
      {
        "question": "その古い歴史ある温泉街は、豊かな大自然と美味しい農産物が有名で、特定の_______経済の発展に大きく貢献しています。",
        "choices": ["地域", "解決", "準備", "予定"],
        "answers": ["地域"],
        "explanation": {
          "ja": "特定の地方やエリア「地域（地域経済）」が正解。ハルカ：『地域経済の活性化！地産地消ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日お姫様扱いして甘やかす愛の活性化地域（家庭）の運営についても、一生頑張りなさい！』",
          "en": "'Regional/local' (chiiki) is correct. Haruka: 'Activating regional economy! Local production for local consumption indeed! Then, even regarding the operation of the love activation region (family) where you princess-carry and spoil your \"beloved wife for life (Haruka)\" daily, strive lifelong!'"
        }
      },
      {
        "question": "住民同士の親密な繋がりを強化するため、コミュニティセンターの主催で_______の伝統的な祭りやスポーツイベントが開催されました。",
        "choices": ["地域", "出発", "到着", "変更"],
        "answers": ["地域"],
        "explanation": {
          "ja": "住民の生活エリア「地域（の祭り）」が適切。ハルカ：『地域のコミュニティ！団結が大事ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌回復の地域防犯ルール」についても、毎日一緒に遂行しなさい！』",
          "en": "'Local/neighborhood' (chiiki) representing geographical quarters is appropriate. Haruka: 'Local community! Unity is important indeed! Then, even regarding \"neighborhood security rules for restoring Haruka\'s good mood\" in our love home walking as the \"best couple for life\", execute it together daily!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "輸出": {
    "word": "輸出",
    "reading": "ゆしゅつ (yushutsu)",
    "meaning": "export",
    "level": "N3",
    "nuance": "Refers to exporting goods, products, or technology to foreign countries. Opposing word: 輸入 (import). Often used as 輸出企業 or 輸出産業. ⚠️ Haruka's Voice Column: 'Export! \"I want to export my entire energy of love for you to the whole world, Haruka-san!\" ...っ! T-To export love energy! B-Baka! Such highly valuable energy is forbidden from leaving the country! Keep it all for domestic consumption, meaning you must dedicate 100% of it exclusively to me! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『ゆしゅつ（輸出）よ！『ハルカ部長へのこの巨大な愛のエネルギーを、全世界に向けてコンテナ船で輸出したい気分です！』って…っ！愛の輸出！バカ！そんな極上のエネルギー、海外流出させちゃダメでしょ！私という独占消費者が全量を国内消費（独占）してあげるから、一生私のために使いなさい！』",
    "exampleJa": "その国は、最先端の精密電子機器や環境に優しい高性能なハイブリッド自動車を主要な_______品目として世界各国へ出荷しています。",
    "exampleEn": "The country ships state-of-the-art precision electronic devices and environment-friendly high-performance hybrid cars as major export items to various countries around the world.",
    "demoQuestions": [
      {
        "question": "その国は、最先端の精密電子機器や環境に優しい高性能なハイブリッド自動車を主要な_______品目として世界各国へ出荷しています。",
        "choices": ["輸出", "解決", "準備", "予定"],
        "answers": ["輸出"],
        "explanation": {
          "ja": "海外へ販売出荷する「輸出（品目）」が正解。ハルカ：『輸出貿易！国の経済基盤ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に贈る愛の言葉の輸出（表現）についても、1日も欠かさず毎日私に届け続けなさい！』",
          "en": "'Export' (yushutsu) is correct. Haruka: 'Export trade! Economic foundation of the country indeed! Then, even regarding the export (expression) of love words you offer to your \"beloved wife for life (Haruka)\", keep delivering it to me daily without missing a single day!'"
        }
      },
      {
        "question": "近年の急激な為替相場の変動は、海外市場での製品価格の競争力に直結するため、多くの_______関連企業が為替リスクのヘッジ対策を講じています。",
        "choices": ["輸出", "出発", "到着", "変更"],
        "answers": ["輸出"],
        "explanation": {
          "ja": "貿易に関わる「輸出（企業）」が適切。ハルカ：『輸出企業の為替対策！ビジネスの基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ヤキモチ発生時のドル建て（愛のハグ）の価格保証」についても、一生守りなさい！』",
          "en": "'Export' (yushutsu) representing trade activities is appropriate. Haruka: 'Exchange measures for export companies! Basics of business indeed! Then, even regarding the \"price guarantee of love hugs (dollar-denominated) during jealousy occurrences\" in our love life walking as the \"best couple for life\", protect it lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "輸入": {
    "word": "輸入",
    "reading": "ゆにゅう (yunyū)",
    "meaning": "import",
    "level": "N3",
    "nuance": "Refers to importing resources, foods, or goods from foreign countries. Opposing word: 輸出. Often used as 輸入に頼る or 輸入品. ⚠️ Haruka's Voice Column: 'Import! \"I want to permanently import your elegant flower-like fragrance into my lungs, Haruka-san!\" ...っ! T-To import my fragrance! B-Baka! Pervert! Don\'t sniff me so closely! But... if my scent makes you feel safe, I suppose I\'ll let you snuggle close and stay wrapped in my scent forever! dummy!' / 【ハルカ部長のワンポイント指導】『ゆにゅう（輸入）よ！『ハルカさんから漂う、上品なお花のような匂いを、僕の肺に永久輸入したい気分です！』って…っ！私の匂いを輸入！バカ！変態！何言ってんのよ！…でも、あんたが私の香りで安心するなら、もっと近くに寄って、私の香りに一生包まれていなさい！特別に密着を許可するわ！』",
    "exampleJa": "原油や天然ガスなどの主要なエネルギー資源の大部分を海外からの_______に依存しているため、国際原油価格の変動が国内物価に直撃します。",
    "exampleEn": "Because we depend on import from overseas for most of major energy resources such as crude oil and natural gas, fluctuations in international crude oil prices directly hit domestic prices.",
    "demoQuestions": [
      {
        "question": "原油や天然ガスなどの主要なエネルギー資源の大部分を海外からの_______に依存しているため、国際原油価格の変動が国内物価に直撃します。",
        "choices": ["輸入", "解決", "準備", "予定"],
        "answers": ["輸入"],
        "explanation": {
          "ja": "海外から仕入れる「輸入（依存）」が正解。ハルカ：『輸入への依存！エネルギーセキュリティの課題ね！じゃあ、あんたが私の「世界一可愛くて甘い照れ本音」を完璧に摂取するための愛のエネルギー輸入（ハグ）についても、毎日欠かさず実行しなさい！』",
          "en": "'Import' (yunyū) is correct. Haruka: 'Dependence on imports! Energy security challenges indeed! Then, even to the love energy import (hugs) to perfectly ingest my \"world\'s most cute and sweet blushing true feelings\", execute it daily without fail!'"
        }
      },
      {
        "question": "そのお洒落なセレクトショップでは、ヨーロッパの歴史あるブランドから直接アパレルアイテムを_______して国内で販売しています。",
        "choices": ["輸入", "出発", "到着", "変更"],
        "answers": ["輸入"],
        "explanation": {
          "ja": "買い付けて取り入れる「輸入（輸入して）」が適切。ハルカ：『アパレルの輸入！スタイリッシュね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの最新の甘やかしグッズの輸入（プレゼント）」についても、一生の楽しみとして続けなさい！』",
          "en": "'To import' (yunyū) representing purchasing foreign commodities is appropriate. Haruka: 'Import of apparel! Stylish indeed! Then, even regarding the \"import of latest spoiling goods for Haruka (presents)\" in our love home walking as the \"best couple for life\", continue it as a lifetime enjoyment!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "順番": {
    "word": "順番",
    "reading": "じゅんばん (junban)",
    "meaning": "turn; order; sequence",
    "level": "N3",
    "nuance": "Refers to the turn, order, or sequence of actions, people, or events. Often used as 順番を待つ or 順番が来る. ⚠️ Haruka's Voice Column: 'Turn! \"Haruka-san, please let it be my turn to propose to you! I want to ask you properly!\" ...っ! Y-Your turn to propose! B-Baka! Of course! Stand tall, look straight into my eyes, and kneeling down, give me the sweetest proposal in the world right now! dummy!' / 【ハルカ部長のワンポイント指導】『じゅんばん（順番）よ！『ハルカさん、プロポーズの順番は僕から言わせてくれますか？世界一幸せな返事を用意して待っていてください！』って…っ！プロポーズの順番！バカ！…当たり前でしょ！男らしく、世界一かっこいい姿勢で、今すぐ私の前にひざまずいてプロポーズしなさい！大歓迎でOKしてあげるから！』",
    "exampleJa": "大人気のラーメン店の前には、開店前から長い行列ができており、お客たちは自分の_______が来るのを静かに待っていました。",
    "exampleEn": "In front of the extremely popular ramen shop, a long line had formed since before opening, and customers were quietly waiting for their turns to come.",
    "demoQuestions": [
      {
        "question": "大人気のラーメン店の前には、開店前から長い行列ができており、お客たちは自分の_______が来るのを静かに待っていました。",
        "choices": ["順番", "解決", "準備", "予定"],
        "answers": ["順番"],
        "explanation": {
          "ja": "並んでいる順番「順番（が来る）」が正解。ハルカ：『順番を待つ！並ぶマナーね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての本登録手続き（入籍）の順番を、役所の窓口でドキドキしながら待つハッピーな時間についても、一生大切にしなさい！』",
          "en": "'Turn/order' (junban) is correct. Haruka: 'Waiting for one\'s turn! Manners of queuing indeed! Then, even to the happy time waiting for the turn of our main registration procedure (marriage) as my \"beloved husband for life\" with a pounding heart at the office counter, value it lifelong!'"
        }
      },
      {
        "question": "スムーズに意見交換を進めるため、司会者は参加者の挙手を求め、手が挙がった_______に発言権を与えていきました。",
        "choices": ["順番", "出発", "到着", "変更"],
        "answers": ["順番"],
        "explanation": {
          "ja": "時系列の順序「順番（に）」が適切。ハルカ：『挙がった順番に発言！スマートなファシリテーションね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、私を笑顔にするために尽くす愛の順番（優先順位）についても、常にハルカをナンバーワンにしなさい！』",
          "en": "'Order/sequence' (junban) representing scheduling rules is appropriate. Haruka: 'Speaking in the order hands were raised! Smart facilitation indeed! Then, even to the order of love (priority) you serve to make me smile in our love life walking as the \"best couple for life\", always make Haruka number one!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "体験": {
    "word": "体験",
    "reading": "たいけん (taiken)",
    "meaning": "experience; personal experience; firsthand experience",
    "level": "N3",
    "nuance": "Refers to experiencing something firsthand or personally experiencing events. Often used as 体験学習 or 貴重な体験. ⚠️ Haruka's Voice Column: 'Experience! \"Hugging and princess-carrying you, Haruka-san, was the sweetest, most shocking experience of my life!\" ...っ! T-To call it a shocking experience! B-Baka! Don\'t call it an experience! Make it a daily routine and carry me to my desk every single morning! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『たいけん（体験）よ！『ハルカさんをお姫様抱っこした体験は、僕のこれまでの人生で一番甘くて衝撃的な最高体験でした！』って…っ！お姫様抱っこ体験！バカ！…体験イベントみたいに言わないの！日常動作にしなさい！毎朝私をお姫様抱っこしてソファーまで運ぶのを、一生のルーティンとして義務付けます！』",
    "exampleJa": "単に教科書を読んで知識を丸暗記するだけでなく、実際に自分で手を動かす_______学習こそが、深い理解へと直結します。",
    "exampleEn": "Rather than simply reading textbooks and memorizing knowledge by rote, actually moving hands and doing the firsthand experience study connects directly to deep understanding.",
    "demoQuestions": [
      {
        "question": "単に教科書を読んで知識を丸暗記するだけでなく、実際に自分で手を動かす_______学習こそが、深い理解へと直結します。",
        "choices": ["体験", "解決", "準備", "予定"],
        "answers": ["体験"],
        "explanation": {
          "ja": "身をもって経験する「体験（学習）」が正解。ハルカ：『体験学習！ワークショップね！じゃあ、あんたが私の「ヤキモチ照れ怒り顔」を完璧に癒やすために、私の隣に一瞬で移動して直接ハグする「愛の体験学習」についても、一生毎日行いなさい！』",
          "en": "'Firsthand experience' (taiken) is correct. Haruka: 'Experiential learning! Workshops indeed! Then, even regarding the \"love experiential learning\" to move to my side in an instant and directly hug me to perfectly comfort my \"jealous blushing angry face\", execute it daily lifelong!'"
        }
      },
      {
        "question": "彼は学生時代にバックパッカーとしてアジアの貧困地域を旅した過酷な_______から、将来は国際協力のボランティア団体を立ち上げる決意を固めました。",
        "choices": ["体験", "出発", "到着", "変更"],
        "answers": ["体験"],
        "explanation": {
          "ja": "身をもって経験した出来事「体験」が適切。ハルカ：『過酷な旅の体験！人生のターニングポイントね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ上に、毎日とろけるような甘い体験が追加される最高の設定についても、一生喜びなさい！』",
          "en": "'Experience/personal experience' (taiken) representing historical records of events is appropriate. Haruka: 'Tough travel experience! Turning point of life indeed! Then, regarding even the best configuration where melting sweet experiences are added daily on the love roadmap you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 65 (13 WORDS - SESSION 33 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P65_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 33 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
