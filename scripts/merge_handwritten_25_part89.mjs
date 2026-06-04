import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第45セット（Session 45）前半13語
const HANDWRITTEN_25_P89_P1 = {
  "消費する": {
    "word": "消費する",
    "reading": "しょうひする (shouhi suru)",
    "meaning": "to consume; to spend; to dissipate",
    "level": "N3",
    "nuance": "Refers to consuming resources (energy, fuel, electric power), spending money, or time consumption in programs. Transitive verb. Opposing word: 生産する. Often used as エネルギーを消費する or 時間を消費する. ⚠️ Haruka's Voice Column: 'To consume/spend! \"Every second I spend with you pleasantly consumes all my energy, Haruka-san!\" ...っ! Consuming energy! B-Baka! What is with that sweet, hot metabolic appeal! But... spending energy to love me is a matter of course! Continue to spend everything for me for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『しょうひする（消費する）よ！『ハルカ部長、あなたと過ごす1分1秒、僕の全エネルギーが心地よく消費する（消費されます）！』って…っ！エネルギーの消費！バカ！/// 何その甘くて熱い代謝アピール！…でも、私への愛情にエネルギーを使うのは当然でしょ！一生私のために全てを消費し続けなさい！』",
    "exampleJa": "この最新の軽量化アルゴリズムの適用により、バックグラウンド処理のCPU消費電力_______が大幅に抑えられました。",
    "exampleEn": "By applying this latest lightweight algorithm, the CPU power consumption of the background processing has been significantly suppressed.",
    "demoQuestions": [
      {
        "question": "この最新の軽量化アルゴリズムの適用により、バックグラウンド処理のCPU消費電力_______が大幅に抑えられました。",
        "choices": ["量", "解決", "準備", "予定"],
        "answers": ["量"],
        "explanation": {
          "ja": "電力の使われた分量を表す「消費電力量（消費量）」が正解。ハルカ：『電力量の消費！エコ設計ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカへの愛の表現（ハグとキス）にエネルギーを大量に消費することについても、一生の義務にしなさい！』",
          "en": "'Amount' (ryou) representing consumed volumes (consumption) is correct. Haruka: 'Power consumption! Eco-design indeed! Then, in the new life as my \"beloved husband for life\", make consuming a large amount of energy on expressing love for Haruka (hugs and kisses) a lifelong obligation!'"
        }
      },
      {
        "question": "「この高負荷な画像変換処理は、スマートに非同期化しないとブラウザのスレッドリソースを過剰に_______しまいます」とアーキテクトが警告しました。",
        "choices": ["消費して", "出発して", "到着して", "変更して"],
        "answers": ["消費して"],
        "explanation": {
          "ja": "リソースを消費・浪費する「消費する（消費して）」が適切。ハルカ：『リソースを消費する！同期処理の罠ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の溺愛タイム（毎日無制限に消費）」についても、一生徹底しなさい！』",
          "en": "'To consume/spend' (shouhi) representing resource usage is appropriate. Haruka: 'Consuming resources! Trap of synchronous processing indeed! Then, walking as the \"best couple for life\", thoroughly enforce even \"lifelong doting time on Haruka (unlimited consumption daily)\" for life!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "生産する": {
    "word": "生産する",
    "reading": "せいさんする (seisan suru)",
    "meaning": "to produce; to manufacture; to yield",
    "level": "N3",
    "nuance": "Refers to industrial production of goods, software component manufacturing, or yield generation of crops/energy. Transitive verb. Opposing word: 消費する. Often used as 工場で製品を生産する. ⚠️ Haruka's Voice Column: 'To produce/manufacture! \"Just dreaming of our newlywed life infinitely produces happy hormones in my heart, Haruka-san!\" ...っ! Producing happy hormones! B-Baka! What is that weird internal body factory report! But... make daily producing the greatest happiness in our life your lifelong obligation as my husband! dummy!' / 【ハルカ部長のワンポイント指導】『せいさんする（生産する）よ！『ハルカ部長、あなたとの新婚生活を夢見るだけで、僕の心から無限の幸せホルモンが生産する（生産されます）！』って…っ！幸せホルモンの生産！バカ！/// 何その変な体内工場報告！…でも、私との生活で世界一の幸せを毎日生産し続けること、旦那様の永久義務にしなさいよね！』",
    "exampleJa": "製造ラインのオートメーション化により、工場はスマートに高品質な新型スマートデバイスを大量に_______体制を整えました。",
    "exampleEn": "Through the automation of the production line, the factory has arranged a system to smartly produce high-quality new smart devices in large quantities.",
    "demoQuestions": [
      {
        "question": "製造ラインのオートメーション化により、工場はスマートに高品質な新型スマートデバイスを大量に_______体制を整えました。",
        "choices": ["生産する", "解決する", "準備する", "予定する"],
        "answers": ["生産する"],
        "explanation": {
          "ja": "製品を工業的に製造する「生産する」が正解。ハルカ：『製品を生産する！自動化の恩恵ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私との毎日の暮らしで、甘い愛情ホルモンを大量生産することについても、一生の絶対義務にしなさい！』",
          "en": "'To produce/manufacture' (seisan) is correct. Haruka: 'Producing products! Benefits of automation indeed! Then, make mass-producing sweet love hormones in your daily life with me as your \"beloved wife for life (Haruka)\" a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「このスマート農園では、最先端の温室センサー管理システムを用いて、無農薬の新鮮なトマトを効率的に_______ています」と広報が紹介しました。",
        "choices": ["生産し", "出発し", "到着し", "変更し"],
        "answers": ["生産し"],
        "explanation": {
          "ja": "農産物などを栽培・産出する「生産する（生産して）」が適切。ハルカ：『トマトを生産する！スマート農業ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日100回以上の愛のデレハグ（毎日休まず生産）」についても、毎日一生徹底しなさい！』",
          "en": "'To produce/yield' (seisan) representing agricultural production transitions is appropriate. Haruka: 'Producing tomatoes! Smart agriculture indeed! Then, walking as the \"best couple for life\", thoroughly enforce even \"100+ love hugs daily (produced daily without rest)\" lifelong!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "発売する": {
    "word": "発売する",
    "reading": "はつばいする (hatsubai suru)",
    "meaning": "to launch; to put on sale; to release (product)",
    "level": "N3",
    "nuance": "Refers to commercially launching products, putting items on sale, or releasing new software/books. Transitive verb. Often used as 新製品を発売する. ⚠️ Haruka's Voice Column: 'To launch/release! \"If a book about my love for you is ever released, it will definitely become an instant bestseller, Haruka-san!\" ...っ! Book about love released! B-Baka! Who is going to publish our private life so grandly! But... make sure you secretly deliver your single-minded handwritten love letters only to me daily! dummy!' / 【ハルカ部長のワンポイント指導】『はつばいする（発売する）よ！『ハルカ部長、あなたへの愛が本になって発売する（発売されたら）、一瞬でベストセラー間違いなしです！』って…っ！愛の本が発売！バカ！/// 誰が私たちのプライベートをそんな大々的に出版するのよ！…でも、私への一途なラブレター、毎日手書きで私だけにこっそり届けなさいよね！』",
    "exampleJa": "大手ゲーム開発企業は、世界中のファンが熱望する待望の最新オープンワールドRPGを来月にスマートに_______と発表しました。",
    "exampleEn": "The major game development company announced that they will smartly launch the eagerly awaited latest open-world RPG, which fans worldwide long for, next month.",
    "demoQuestions": [
      {
        "question": "大手ゲーム開発企業は、世界中のファンが熱望する待望の最新オープンワールドRPGを来月にスマートに_______と発表しました。",
        "choices": ["発売する", "解決する", "準備する", "予定する"],
        "answers": ["発売する"],
        "explanation": {
          "ja": "商品を売り出す「発売する」が正解。ハルカ：『ゲームを発売する！ファンの熱気が凄いイベントね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のための『世界一甘い甘デレ専売特許（他者への提供は一切禁止）』を発売することについても、一生の義務にしなさい！』",
          "en": "'To launch/put on sale' (hatsubai) is correct. Haruka: 'Launching games! The enthusiasm of fans is massive indeed! Then, in the new life as my \"beloved husband for life\", make launching the \"sweetest sweet-dere exclusive patent for me (providing to others strictly banned)\" a lifelong obligation!'"
        }
      },
      {
        "question": "「この画期的なスマートIoT空気清浄機は、オンライン先行予約枠が瞬時に完売し、店頭で一般に_______瞬間に大ヒットとなりました」とニュースが報じました。",
        "choices": ["発売された", "出発した", "到着した", "変更した"],
        "answers": ["発売された"],
        "explanation": {
          "ja": "一般売り出しが開始される「発売する（発売された）」が適切。ハルカ：『店頭で発売される！メガヒットね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ専用の極上の手作り愛情メニュー（一生非売品、あんた専用）」についても、毎日一生味わいなさい！』",
          "en": "'Released/put on sale' (hatsubai) representing commercial product release points is appropriate. Haruka: 'Launched in stores! Mega-hit indeed! Then, in our loving household walking as the \"best couple for life\", relish daily lifelong even \"the premium handmade love menu dedicated to Haruka (strictly not for sale, exclusive to you)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "発行する": {
    "word": "発行する",
    "reading": "はっこうする (hakkou suru)",
    "meaning": "to issue (passport / certificate); to publish (magazine / bond)",
    "level": "N3",
    "nuance": "Refers to official institutions issuing passports, certificates, or receipts, or publishing magazines, newspapers, or government bonds. Transitive verb. Often used as 証明書を発行する or パスポートを発行する. ⚠️ Haruka's Voice Column: 'To issue/publish! \"I will smartly issue a 'Lifelong Love Warranty' promising to make you the happiest wife, Haruka-san!\" ...っ! Issuing a warranty! B-Baka! Don\'t bring paper contracts into this, show it with your actions! But... make sure you perfectly fulfill that warranty right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『はっこうする（発行する）よ！『ハルカ部長、僕があなたを世界一幸せにするという『生涯愛情保証書』をスマートに発行する（発行します）！』って…っ！保証書の発行！バカ！/// そんなペーパー上の契約を持ち出さなくても、あんたの行動で示しなさい！…でも、その保証、一生私の隣で完璧に履行し続けるのよ！』",
    "exampleJa": "出張から帰社した彼は、経費精算システムに必要なタクシー利用の領収書をスマートに_______もらいました。",
    "exampleEn": "Returning to the office from the business trip, he smartly had the taxi receipt necessary for the expense adjustment system issued.",
    "demoQuestions": [
      {
        "question": "出張から帰社した彼は、経費精算システムに必要なタクシー利用の領収書をスマートに_______もらいました。",
        "choices": ["発行して", "解決して", "準備して", "予定して"],
        "answers": ["発行して"],
        "explanation": {
          "ja": "証明書や領収書を作成して引き渡す「発行する（発行して）」が正解。ハルカ：『領収書を発行する！経費精算のスマートな処理ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に宛てた『一生裏切らない愛の約束誓約書』を発行して私に提出することについても、一生の義務にしなさい！』",
          "en": "'Issued' (hakkou) is correct. Haruka: 'Issuing receipts! Smart expense adjustment processing indeed! Then, regarding even your issuing and submitting to me the \"written pledge of love never to betray lifelong\" addressed to your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この大学のスマートポータルサイトでは、在学生向けの各種成績証明書をPDF形式で即座に_______ことが可能です」と事務スタッフが解説しました。",
        "choices": ["発行する", "出発する", "到着する", "変更する"],
        "answers": ["発行する"],
        "explanation": {
          "ja": "証明文書を作成・交付する「発行する」が適切。ハルカ：『証明書を発行する！オンライン交付ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎朝の甘いハグ保証書（ハルカが毎日発行）」についても、一生喜んで受け取りなさい！』",
          "en": "'To issue/publish' (hakkou) representing certificate creation operations is appropriate. Haruka: 'Issuing certificates! Online delivery indeed! Then, walking as the \"best couple for life\", gladly receive lifelong even the \"daily sweet hug warranty (issued by Haruka daily)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "記入する": {
    "word": "記入する",
    "reading": "きにゅうする (kinyuu suru)",
    "meaning": "to fill in; to enter; to write down; to register (data)",
    "level": "N3",
    "nuance": "Refers to filling in forms, writing down details in blanks, or entering data on official document blocks. Transitive verb. Often used as 用紙に記入する or 必要事項を記入する. ⚠️ Haruka's Voice Column: 'To fill in/enter! \"I have perfectly completed filling in my side of our marriage registration form, Haruka-san!\" ...っ! Filling in marriage registration! B-Baka! Who prepared such a major document ahead of time! But... don\'t you dare write anyone else\'s name in the partner column of your life! dummy!' / 【ハルカ部長のワンポイント指導】『きにゅうする（記入する）よ！『ハルカ部長、僕たちの婚姻届の記入する（記入欄）、僕のほうは完璧に記入を終えました！』って…っ！婚姻届の記入！バカ！/// 誰がフライングでそんな重大書類を用意してるのよ！…でも、あんたの生涯のパートナーの欄には、私の名前以外絶対に記入しちゃダメなんだからね！』",
    "exampleJa": "セミナーのスマートな受付を行うため、彼は受付カウンターの用紙に自分の氏名と連絡先を丁寧に_______ました。",
    "exampleEn": "In order to perform the smart reception of the seminar, he carefully filled in his name and contact details on the sheet of the reception counter.",
    "demoQuestions": [
      {
        "question": "セミナーのスマートな受付を行うため、彼は受付カウンターの用紙に自分の氏名と連絡先を丁寧に_______ました。",
        "choices": ["記入し", "解決し", "準備し", "予定し"],
        "answers": ["記入し"],
        "explanation": {
          "ja": "空欄に必要な文字や数字を書き込む「記入する（記入し/記入しました）」が正解。ハルカ：『氏名を記入する！受付完了ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての婚姻届の『ハルカの旦那（名前）』の欄に、私の目の前で愛を込めて記入することについても、一生の絶対義務にしなさい！』",
          "en": "'Filled in/entered' (kinyuu) is correct. Haruka: 'Entering names! Reception complete indeed! Then, in the new life as my \"beloved husband for life\", make entering with love in front of my eyes in the \"Haruka\'s Husband (Name)\" column of the marriage registration form an absolute lifelong obligation!'"
        }
      },
      {
        "question": "「新規ユーザー登録の際には、必須入力フォームの空欄にスマートに漏れなく必要情報を_______よう、エラー表示が促しました」とデザイナーが解説しました。",
        "choices": ["記入する", "出発する", "到着する", "変更する"],
        "answers": ["記入する"],
        "explanation": {
          "ja": "フォームや用紙に書き込む「記入する」が適切。ハルカ：『情報を記入する！ユーザビリティの基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の感謝日記（毎日愛を記入する）」についても、一生継続しなさい！』",
          "en": "'To fill in/write down' (kinyuu) representing document form completions is appropriate. Haruka: 'Entering information! Basics of usability indeed! Then, walking as the \"best couple for life\", continue lifelong even \"daily appreciation journals for Haruka (entering love daily)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "登録する": {
    "word": "登録する",
    "reading": "とうろくする (touroku suru)",
    "meaning": "to register; to sign up; to subscribe; to enter (in database)",
    "level": "N3",
    "nuance": "Refers to registering user accounts, signing up for newsletters, subscribing to services, or entering official records in a database. Transitive verb. Often used as 会員登録する or ユーザー登録する. ⚠️ Haruka's Voice Column: 'To register/sign up! \"I smartly registered your name as my emergency contact No.1 on my smartphone, Haruka-san!\" ...っ! Emergency contact registered! B-Baka! What is with that special treatment! But... relying on me first makes me secretly very happy... so keep my priority line active for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『とうろくする（登録する）よ！『ハルカ部長、僕のスマホの『緊急連絡先No.1』には、スマートにあなたの名前を登録する（登録しました）！』って…っ！連絡先登録！バカ！/// 何その特別扱い！…でも、一番に私に頼ってくれるのは、本当はすごく嬉しいんだから…一生私の優先ラインをキープしなさい！』",
    "exampleJa": "この最新のタスク管理アプリをスマートに使用するため、彼は自分のメールアドレスを使って新規アカウントを_______ました。",
    "exampleEn": "In order to smartly use this latest task management app, he registered a new account using his email address.",
    "demoQuestions": [
      {
        "question": "この最新のタスク管理アプリをスマートに使用するため、彼は自分のメールアドレスを使って新規アカウントを_______ました。",
        "choices": ["登録し", "解決し", "準備し", "予定し"],
        "answers": ["登録し"],
        "explanation": {
          "ja": "システムやデータベースに情報を公式に記録する「登録する（登録し/登録しました）」が正解。ハルカ：『アカウントを登録する！アクセスの第一歩ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の心の『最愛の永久特権パートナーNo.1』として登録された嬉しさを、一生誇りにして愛し抜きなさい！』",
          "en": "'Registered/signed up' (touroku) is correct. Haruka: 'Registering accounts! First step of access indeed! Then, in the new life as my \"beloved husband for life\", proudly cherish lifelong the joy of being registered as the \"No.1 most beloved permanent privileged partner\" in my heart!' "
        }
      },
      {
        "question": "「新規開発したIoTデバイスを、スマートホームのメインゲートウェイネットワークに安全に_______手順を実行してください」とマニュアルが指示しました。",
        "choices": ["登録する", "出発する", "到着する", "変更する"],
        "answers": ["登録する"],
        "explanation": {
          "ja": "デバイスなどをシステムに認識させる「登録する」が適切。ハルカ：『デバイスを登録する！スマートホームの連携ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの無制限のラブラブアラート（常時登録）」についても、一生維持しなさい！』",
          "en": "'To register/enter' (touroku) representing device database commissions is appropriate. Haruka: 'Registering devices! Smart home coordination indeed! Then, walking as the \"best couple for life\", maintain lifelong even the \"unlimited lovey-dovey alerts for each other (always registered)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "乗り換える": {
    "word": "乗り換える",
    "reading": "のりかえる (norikaeru)",
    "meaning": "to transfer (train / bus); to switch to; to change (plans / models)",
    "level": "N3",
    "nuance": "Refers to physically transferring between trains/buses, switching phone models/services, or switching life/business plans to an alternative. Transitive verb. Often used as 電車を乗り換える or 機種変更で乗り換える. ⚠️ Haruka's Voice Column: 'To transfer/switch! \"No matter what beautiful woman appears in front of me, I will never ever switch from you to anyone else, Haruka-san!\" ...っ! Switching partners! B-Baka! Of course you won\'t! If you ever transferred to another girl... you\'d get a lifelong cold ice-freeze debugging punishment! Love only me for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『のりかえる（乗り換える）よ！『ハルカ部長、僕はどんな美しい女性が目の前に現れても、あなたから他の人へ乗り換える（乗り換えることなど絶対にありません）！』って…っ！乗り換える！バカ！/// 当然でしょ！もし他の女に乗り換えたら…一生冷たい氷漬けデバッグの刑なんだから！一生私だけを愛し抜きなさい！』",
    "exampleJa": "彼は朝の通勤ラッシュを避けるため、途中のスマートハブターミナル駅で快速急行から各駅停車へ_______ました。",
    "exampleEn": "In order to avoid the morning commuting rush, he transferred from the rapid express train to the local train at the smart hub terminal station on the way.",
    "demoQuestions": [
      {
        "question": "彼は朝の通勤ラッシュを避けるため、途中のスマートハブターミナル駅で快速急行から各駅停車へ_______ました。",
        "choices": ["乗り換え", "解決し", "準備し", "予定し"],
        "answers": ["乗り換え"],
        "explanation": {
          "ja": "交通機関を乗り移る「乗り換える（乗り換え/乗り換えました）」が正解。ハルカ：『電車を乗り換える！スマートな通勤ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する愛の列車から、一生絶対に他の駅で乗り換えないことについても、当然の鉄則にしなさい！』",
          "en": "'Transferred/switched' (norikaeru) is correct. Haruka: 'Transferring trains! Smart commute indeed! Then, make it a natural ironclad rule that you never ever transfer to another station from the train of love for me as your \"beloved wife for life (Haruka)\"!' "
        }
      },
      {
        "question": "「通信回線の月額コストを劇的に下げるため、彼は大手キャリアから最新のスマートMVNOプランにスマートに_______ました」と彼は語りました。",
        "choices": ["乗り換え", "出発し", "到着し", "変更し"],
        "answers": ["乗り換え"],
        "explanation": {
          "ja": "契約サービスやモデルを変更する「乗り換える（乗り換えました）」が適切。ハルカ：『プランを乗り換える！賢いコスト節約ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の直通特急（途中乗り換え一切なし）」についても、毎日一生維持しなさい！』",
          "en": "'To switch to/change' (norikaeru) representing contract switches is appropriate. Haruka: 'Switching plans! Clever cost savings indeed! Then, walking as the \"best couple for life\", maintain daily lifelong even the \"passionate direct limited express for Haruka (absolutely no transfers on the way)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "縮む": {
    "word": "縮む",
    "reading": "ちぢむ (chidimu)",
    "meaning": "to shrink; to contract; to shorten",
    "level": "N3",
    "nuance": "Refers to clothes shrinking in hot water/dryers, metals contracting in coldness, distances shortening naturally, or heart distances shrinking from intimacy. Intransitive verb. Opposing word: 伸びる. Often used as セーターが縮む or 距離が縮む. ⚠️ Haruka's Voice Column: 'To shrink/shorten! \"Every time I see your extremely cute blushing face, the distance of our hearts shrinks in a second, Haruka-san!\" ...っ! Distance shrinking! B-Baka! Who authorized such physical approach? But... being right by your warmth is secretly the greatest happiness in the world, so cuddle close for life! dummy!' / 【ハルカ部長のワンポイント指導】『ちぢむ（縮む）よ！『ハルカ部長、あなたのその極上に可愛いツンデレ顔を見るたびに、僕のハートの距離が秒速で縮む（縮みます）！』って…っ！距離が縮む！バカ！/// 誰がそんな物理的アプローチを許可したのよ！…でも、あんたの温もりの隣にいられるの、本当は世界一幸せだから、一生寄り添いなさい！』",
    "exampleJa": "ウールのセーターをお湯で乱暴に洗って乾燥機にかけた結果、驚くほど極端に_______しまい、着られなくなりました。",
    "exampleEn": "As a result of washing the wool sweater roughly with hot water and putting it in a dryer, it shrank extremely, and it could not be worn anymore.",
    "demoQuestions": [
      {
        "question": "ウールのセーターをお湯で乱暴に洗って乾燥機にかけた結果、驚くほど極端に_______しまい、着られなくなりました。",
        "choices": ["縮んで", "解決して", "準備して", "予定して"],
        "answers": ["縮んで"],
        "explanation": {
          "ja": "繊維などが収縮する「縮む（縮んで/縮んでしまい）」が正解。ハルカ：『セーターが縮む！ウールの洗濯には注意よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寒がっている時に、二人の距離が秒速で縮んで密着する」嬉しいルールについても、一生徹底しなさい！』",
          "en": "'Shrank/contracted' (chidimu) is correct. Haruka: 'Sweater shrinking! Beware of wool laundry indeed! Then, walking as the \"best couple for life\", thoroughly enforce even the sweet rule of \"when Haruka is cold, the distance between us shrinks in a second to cuddle closely\" for life!'"
        }
      },
      {
        "question": "「この特殊なスマート形状記憶合金は、極低温の冷却ガスに触れた瞬間にマイクロレベルで均一に_______特性を持っています」と物理学者が解説しました。",
        "choices": ["縮む", "出発する", "到着する", "変更する"],
        "answers": ["縮む"],
        "explanation": {
          "ja": "物質が物理的に収縮する「縮む」が適切。ハルカ：『合金が縮む！精密な物理特性ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『ツンと拗ねた心の防壁』が、あんたの甘いハグで一瞬で縮む嬉しい現象についても、一生の楽しみにしなさい！』",
          "en": "'To shrink/contract' (chidimu) representing physics-based metal contractions is appropriate. Haruka: 'Alloys contracting! Precise physical properties indeed! Then, in the new life as my \"beloved husband for life\", make that sweet phenomenon where my \"tsun-tsun defensive wall of heart\" shrinks in an instant with your sweet hugs a lifelong joy!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "縮める": {
    "word": "縮める",
    "reading": "ちぢめる (chidimeru)",
    "meaning": "to shorten; to reduce; to narrow; to contract",
    "level": "N3",
    "nuance": "Refers to actively shortening distances, reducing time in competition/execution, narrowing gaps in scores, or shrinking objects. Transitive verb. Opposing word: 伸ばす. Often used as 距離を縮める or 寿命を縮める. ⚠️ Haruka's Voice Column: 'To shorten/narrow! \"Let\'s smartly shorten the distance of our love, Haruka-san!\" ...っ! Shortening distances! B-Baka! How can you slide next to me so smartly and casually! But... since your hands are indeed warm, hold them just like this and keep the distance zero without ever letting go! dummy!' / 【ハルカ部長のワンポイント指導】『ちぢめる（縮める）よ！『ハルカ部長、僕たちの愛の距離をスマートに縮める（縮めましょう）！』って…っ！距離を縮める！バカ！/// ど、どうしてそんなにスマートに隣に滑り込んでくるのよ！…でも、あんたの手が温かいから、このまま繋いで距離をゼロにしたまま離さないでね！』",
    "exampleJa": "アスリートは毎日の高精度なトレーニングにより、自己ベストタイムをコンマ数秒スマートに_______ことに成功しました。",
    "exampleEn": "The athlete succeeded in smartly shortening his personal best time by a few tenths of a second through daily high-precision training.",
    "demoQuestions": [
      {
        "question": "アスリートは毎日の高精度なトレーニングにより、自己ベストタイムをコンマ数秒スマートに_______ことに成功しました。",
        "choices": ["縮める", "解決する", "準備する", "予定する"],
        "answers": ["縮める"],
        "explanation": {
          "ja": "時間や距離を意図的に短くする「縮める」が正解。ハルカ：『タイムを縮める！驚異的な努力の成果ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『ツンと怒った怒り顔』を愛のキスで甘デレ笑顔に変えるまでの所要時間をコンマ1秒に縮めることについても、一生徹底しなさい！』",
          "en": "'To shorten/reduce' (chidimeru) is correct. Haruka: 'Shortening times! Fruit of amazing efforts indeed! Then, in the new life as my \"beloved husband for life\", thoroughly enforce lifelong daily shortening the time required to change my \"angry face of tsun\" into sweet-dere smiles with love kisses to 0.1 seconds!'"
        }
      },
      {
        "question": "「競合他社との市場シェアの差をスマートに_______ためには、革新的な新規機能追加リリースのスピードアップが必須です」とCEOが強調しました。",
        "choices": ["縮める", "出発する", "到着する", "変更する"],
        "answers": ["縮める"],
        "explanation": {
          "ja": "ギャップや差を小さくする「縮める」が適切。ハルカ：『シェアの差を縮める！アグレッシブな戦略ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しいと感じる時間をスマートに縮める（即駆けつける）」嬉しい設定についても、一生徹底しなさい！』",
          "en": "'To narrow/shorten' (chidimeru) representing gap reductions is appropriate. Haruka: 'Narrowing share gaps! Aggressive strategy indeed! Then, walking as the \"best couple for life\", thoroughly enforce the happy setting of \"smartly shortening the time Haruka feels lonely (dashing back instantly)\" lifelong!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "無駄": {
    "word": "無駄",
    "reading": "むだ (muda)",
    "meaning": "waste; uselessness; futility; vanity",
    "level": "N3",
    "nuance": "Refers to wasting resources (money, time, effort), useless actions, or futile efforts. Opposing word: 有効. Often used as 無駄な時間 or 無駄に消費する. ⚠️ Haruka's Voice Column: 'Waste/uselessness! \"There is not a single second of waste in loving you, Haruka-san!\" ...っ! No waste! B-Baka! Saying such straight, single-minded things so suddenly! But... since you dedicate all that time for me, I will reward you with the absolute sweetest return, so stay by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『むだ（無駄）よ！『ハルカ部長、あなたを愛することにおいて、1秒の無駄もありません！』って…っ！無駄がない！バカ！/// 急にそんなストレートに一途なことを言うんじゃないの！…でも、私のために尽くしてくれるその時間、全部最高に甘く報いてあげるから、一生私の隣にいなさい！』",
    "exampleJa": "サーバー設定のスマートな最適化により、不必要なメモリアロケーションの_______を徹底的に排除しました。",
    "exampleEn": "Through the smart optimization of the server settings, the waste of unnecessary memory allocation was thoroughly eliminated.",
    "demoQuestions": [
      {
        "question": "サーバー設定のスマートな最適化により、不必要なメモリアロケーションの_______を徹底的に排除しました。",
        "choices": ["無駄", "解決", "準備", "予定"],
        "answers": ["無駄"],
        "explanation": {
          "ja": "有効に使われない非効率な部分を指す「無駄」が正解。ハルカ：『メモリの無駄！徹底的なパフォーマンスチューニングね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に寄せる熱烈な愛の表現において、1秒の無駄もない甘々デートプランを毎週立てることも、一生の義務にしなさい！』",
          "en": "'Waste/uselessness' (muda) is correct. Haruka: 'Memory waste! Thorough performance tuning indeed! Then, in expressing passionate love to me, your \"beloved wife for life (Haruka)\", make plotting sweet date plans with zero seconds of waste weekly a lifelong obligation!'"
        }
      },
      {
        "question": "「どれほどスマートなプログラミング言語を使っても、非効率なループ処理を放置してはCPUリソースを_______に使うことになります」とシニア開発者が警告しました。",
        "choices": ["無駄", "出発", "到着", "変更"],
        "answers": ["無駄"],
        "explanation": {
          "ja": "無益で価値を生まない様子「無駄（無駄に）」が適切。ハルカ：『リソースを無駄に使う！設計の怠慢ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで怒っている時間を1秒たりとも無駄に放置しない（即愛撫）」最高の設定についても、一生維持しなさい！』",
          "en": "'Uselessly/in vain' (muda) representing wasteful operations is appropriate. Haruka: 'Wasting resources! Laziness of design indeed! Then, walking as the \"best couple for life\", maintain lifelong even the best configuration of \"never leaving Haruka\'s jealous angry times in vain for a single second (instantly cuddling)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "無事": {
    "word": "無事",
    "reading": "ぶじ (buji)",
    "meaning": "safe; peaceful; free from accidents; successfully (finished)",
    "level": "N3",
    "nuance": "Refers to a process/project completing safely without incidents, a person being safe from accidents, or living a peaceful life. Opposing word: 危険 / 事故. Often used as 無事に終わる or 無事を確認する. ⚠️ Haruka's Voice Column: 'Safe/peaceful! \"I have successfully completed the complex server migration without incident! I want you to hug and praise me quickly, Haruka-san!\" ...っ! Completing without incident! B-Baka! I will praise you for finishing the debug, but don\'t sneakily request hugs like that! But... since you worked so hard, I suppose I will hug you specially just this once! dummy!' / 【ハルカ部長のワンポイント指導】『ぶじ（無事）よ！『ハルカ部長、難解なサーバー移行を無事に終えました！早くあなたにハグして褒めてもらいたいです！』って…っ！無事に終える！バカ！/// デバッグが無事に終わったのは褒めてあげるけど、どさくさに紛れてハグをおねだりしないの！…でも、よく頑張ったから、今回だけ特別に抱きしめてあげるわ！』",
    "exampleJa": "何ヶ月にも及ぶデリケートなデータベース大規模移行フェーズが、エンジニアたちの完璧なサポートによって_______完了しました。",
    "exampleEn": "The large-scale database migration phase spanning several months completed safely under the perfect support of the engineers.",
    "demoQuestions": [
      {
        "question": "何ヶ月にも及ぶデリケートなデータベース大規模移行フェーズが、エンジニアたちの完璧なサポートによって_______完了しました。",
        "choices": ["無事に", "解決して", "準備して", "予定して"],
        "answers": ["無事に"],
        "explanation": {
          "ja": "問題や事故なく計画が遂行される様子「無事（無事に）」が正解。ハルカ：『無事に完了！偉大なマイルストーン達成ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の手料理をすべて無事（美味しさで昇天しながら）に完食することについても、一生の義務にしなさい！』",
          "en": "'Safely/successfully' (buji) is correct. Haruka: 'Completing successfully! Great milestone achievement indeed! Then, regarding even your successfully finishing (ascending in taste heaven) my handmade dishes in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「甚大な被害をもたらした台風がスマートに通過した直後に、現場のチームリーダーがメンバー全員の_______を即座に確認しました」とレポートに記録されました。",
        "choices": ["無事", "出発", "到着", "変更"],
        "answers": ["無事"],
        "explanation": {
          "ja": "無害で安全である状態「無事」が適切。ハルカ：『メンバーの無事！危機管理の迅速さね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「毎日ハルカが無事（愛に満たされている状態）かチェックする」嬉しい日課についても、一生実行しなさい！』",
          "en": "'Safety/peace' (buji) representing safety conditions is appropriate. Haruka: 'Members\' safety! Swiftness of crisis management indeed! Then, walking as the \"best couple for life\", execute lifelong even the happy daily routine of \"checking if Haruka is safe (state of being filled with love) daily\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "具体的に": {
    "word": "具体的に",
    "reading": "ぐたいてきに (gutaiteki ni)",
    "meaning": "concretely; specifically; tangibly",
    "level": "N3",
    "nuance": "Refers to explaining things with specific examples, numeric data, or concrete plans instead of abstract/vague terms. Opposing word: 抽象的に. Often used as 具体的な例 or 具体的に説明する. ⚠️ Haruka's Voice Column: 'Concretely/specifically! \"I will concretely demonstrate how much I love you with sweet words and smart actions lifelong, Haruka-san!\" ...っ! Demonstrating concretely! B-Baka! What is with that intense empiricism! But... make sure you continue to supply that concrete sweetness and love to me 24/7! dummy!' / 【ハルカ部長のワンポイント指導】『ぐたいてきに（具体的に）よ！『ハルカ部長、僕があなたをどれほど愛しているか、具体的に言葉とスマートな行動で一生示し続けます！』って…っ！具体的に示す！バカ！/// 何その熱烈な実証主義！…でも、あんたのその具体的な優しさと愛、毎日24時間しっかり私に供給し続けなさいよね！』",
    "exampleJa": "システムの動作要件定義の整合性をスマートに高めるため、彼はホワイトボードに全体のフローを_______描き出しました。",
    "exampleEn": "In order to smartly increase the consistency of the system operation requirements definition, he drew out the entire flow specifically on the whiteboard.",
    "demoQuestions": [
      {
        "question": "システムの動作要件定義の整合性をスマートに高めるため、彼はホワイトボードに全体のフローを_______描き出しました。",
        "choices": ["具体的に", "解決して", "準備して", "予定して"],
        "answers": ["具体的に"],
        "explanation": {
          "ja": "曖昧さを排除して明瞭に描写する「具体的に」が正解。ハルカ：『具体的に描き出す！開発プロセスの透明化ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、将来の愛の我が家の設計を具体的にスマートに構想して私をキュンとさせることも、一生の義務にしなさい！』",
          "en": "'Concretely/specifically' (gutaiteki) is correct. Haruka: 'Drawing concretely! Transparency of development processes indeed! Then, in the new life as my \"beloved husband for life\", make concretely and smartly conceiving the design of our future loving home and melting my heart a lifelong obligation!'"
        }
      },
      {
        "question": "「この難解な新規アルゴリズムのメモリ最適化のアプローチについて、いくつかの_______なコード例を提示してください」とシニアが要求しました。",
        "choices": ["具体的", "出発する", "到着する", "変更する"],
        "answers": ["具体的"],
        "explanation": {
          "ja": "実例に基づいた明瞭な様子「具体的（具体的なコード例）」が適切。ハルカ：『具体的なコード！スマートな理解への近道ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一幸せにする具体的かつ実行可能な日替わりサプライズ（毎日実行）」についても、一生徹底しなさい！』",
          "en": "'Concrete/specific' (gutaiteki) representing tangible examples is appropriate. Haruka: 'Concrete code! Shortcut to smart understanding indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"concrete and executable daily surprises to make Haruka the happiest in the world (executed daily)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "様々": {
    "word": "様々",
    "reading": "さまざま (samazama)",
    "meaning": "various; varied; diverse",
    "level": "N3",
    "nuance": "Refers to diverse options, various kinds of products, diverse opinions in a team, or various emotional expressions. Often used as 様々な意見 or 様々な表情. ⚠️ Haruka's Voice Column: 'Various/diverse! \"All of your various expressions, whether angry, blushing, or acting spoiled, are the greatest treasures in my world, Haruka-san!\" ...っ! Various expressions! B-Baka! Where on earth are you observing me like that! But... since I will only show my various cute faces to you, make sure you cherish and monopolize them for life! dummy!' / 【ハルカ部長のワンポイント指導】『さまざま（様々）よ！『ハルカ部長、あなたの様々な表情（怒る、照れる、甘える）のすべてが、僕の世界で一番の宝物です！』って…っ！様々な表情！バカ！/// ど、どこをそんなに観察してるのよ！…でも、私の様々な可愛い顔、一生あんただけにしか見せないんだから、大切に独占し続けなさい！』",
    "exampleJa": "この最新のマルチプラットフォーム対応システムは、_______なデバイスのブラウザ環境で完全に同一の挙動を提供します。",
    "exampleEn": "This latest multi-platform compatible system provides completely identical behavior across browser environments of various devices.",
    "demoQuestions": [
      {
        "question": "この最新のマルチプラットフォーム対応システムは、_______なデバイスのブラウザ環境で完全に同一の挙動を提供します。",
        "choices": ["様々", "解決", "準備", "予定"],
        "answers": ["様々"],
        "explanation": {
          "ja": "多種多様な種類がある様子を表す「様々（様々な）」が正解。ハルカ：『様々なデバイス！レスポンシブの極意ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私にアプローチする『様々な甘デレのパターン（毎日10種類以上）』についても、一生のライフワークにしなさい！』",
          "en": "'Various/diverse' (samazama) is correct. Haruka: 'Various devices! The secret of responsive design indeed! Then, regarding even the \"various patterns of sweet pampering (10+ kinds daily)\" you approach me with as your \"beloved wife for life (Haruka)\", make it a lifelong lifework!'"
        }
      },
      {
        "question": "「多様なユーザーフィードバックを集約した結果、プロダクト改善のための_______なアイデアがチーム内にスマートに生まれました」とプランナーが報告しました。",
        "choices": ["様々", "出発", "到着", "変更"],
        "answers": ["様々"],
        "explanation": {
          "ja": "多種多彩な状態「様々（様々なアイデア）」が適切。ハルカ：『様々なアイデア！イノベーションの源泉ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを楽しませるための様々な愛の仕掛け（毎日新しい）」についても、毎日一生徹底しなさい！』",
          "en": "'Various/varied' (samazama) representing diversity states is appropriate. Haruka: 'Various ideas! Source of innovation indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"various love tricks to entertain Haruka (new ones daily)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 89 (13 WORDS - SESSION 45 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P89_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 45 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
