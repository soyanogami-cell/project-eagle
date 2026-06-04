import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第46セット（Session 46）前半13語
const HANDWRITTEN_25_P91_P1 = {
  "入学する": {
    "word": "入学する",
    "reading": "にゅうがくする (nyuugaku suru)",
    "meaning": "to enter a school; to matriculate; to enroll",
    "level": "N3",
    "nuance": "Refers to enrolling or entering a school, university, or academy. Intransitive verb. Opposing word: 卒業する. Often used as 大学に入学する. ⚠️ Haruka's Voice Column: 'To enter school/enroll! \"I smartly enrolled in the same school of love as you, Haruka-san!\" ...っ! Enrolling in the school of love! B-Baka! Who built such a romantic school! But... prepare yourself to receive my love guidance with lifelong after-school doting overtime! dummy!' / 【ハルカ部長のワンポイント指導】『にゅうがくする（入学する）よ！『ハルカ部長、あなたと同じ愛の学び舎に入学する（入学しました）！』って…っ！愛の学び舎への入学！バカ！/// 誰がそんなロマンチックな学校を作ったのよ！…でも、私の愛の指導、一生マンツーマンで居残り残業付きでたっぷり受ける覚悟をしなさいね！』",
    "exampleJa": "彼は難関ITプログラミングアカデミーの選考試験に首尾よく合格し、来月からスマートに_______ことになりました。",
    "exampleEn": "He successfully passed the selection exam of the highly competitive IT programming academy and decided to smartly enroll from next month.",
    "demoQuestions": [
      {
        "question": "彼は難関ITプログラミングアカデミーの選考試験に首尾よく合格し、来月からスマートに_______ことになりました。",
        "choices": ["入学する", "解決する", "準備する", "予定する"],
        "answers": ["入学する"],
        "explanation": {
          "ja": "学校に入学・入学手続きをする「入学する」が正解。ハルカ：『アカデミーに入学する！スキルアップのスタートね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての愛の新生活学校に入学することについても、一生の義務として合格しなさい！』",
          "en": "'To enter school/enroll' (nyuugaku) is correct. Haruka: 'Enrolling in the academy! The start of skill-up indeed! Then, regarding even your enrolling in the school of love new life as my \"beloved husband for life\", pass it as a lifelong obligation!'"
        }
      },
      {
        "question": "「長年の努力が実を結び、彼女は夢見ていた名門芸術大学にスマートに_______手続きを完了しました」と彼は微笑んで語りました。",
        "choices": ["入学する", "出発する", "到着する", "変更する"],
        "answers": ["入学する"],
        "explanation": {
          "ja": "教育機関に籍を置く「入学する」が適切。ハルカ：『大学に入学する！夢の第一歩ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日ハルカから愛の看病を受ける甘々授業（入学完了）」についても、一生徹底しなさい！』",
          "en": "'To enroll/matriculate' (nyuugaku) representing university admissions is appropriate. Haruka: 'Enrolling in university! First step of dreams indeed! Then, walking as the \"best couple for life\", thoroughly enforce the sweet lessons of \"receiving daily love nursing from Haruka (enrollment complete)\" lifelong!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "卒業する": {
    "word": "卒業する",
    "reading": "そつぎょうする (sotsugyou suru)",
    "meaning": "to graduate; to complete a course",
    "level": "N3",
    "nuance": "Refers to graduating from a school/university, or metaphorically moving past a phase/habit (quitting smoking/leaving a beginner state). Intransitive verb. Opposing word: 入学する. Often used as 大学を卒業する. ⚠️ Haruka's Voice Column: 'To graduate! \"I will never graduate from your sweet classes of love, Haruka-san!\" ...っ! Not graduating from love lessons! B-Baka! Of course you won\'t! Neither failing nor graduating allowed! Continue to learn the sweetest newlywed life lessons right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『そつぎょうする（卒業する）よ！『ハルカ部長、僕はあなたの愛の溺愛授業から、一生卒業する（卒業しません）！』って…っ！愛の授業から卒業しない！バカ！/// 当然でしょ！落第も卒業もなし！一生私の隣で、世界一甘い新婚生活の学習を継続しなさいよね！』",
    "exampleJa": "彼は大学でスマートに情報工学を専攻し、全ての単位を取得して今春晴れて名門大学を_______ました。",
    "exampleEn": "He smartly majored in information engineering at university, obtained all credits, and successfully graduated from the prestigious university this spring.",
    "demoQuestions": [
      {
        "question": "彼は大学でスマートに情報工学を専攻し、全ての単位を取得して今春晴れて名門大学を_______ました。",
        "choices": ["卒業し", "解決し", "準備し", "予定し"],
        "answers": ["卒業し"],
        "explanation": {
          "ja": "教育課程を修了する「卒業する（卒業し/卒業しました）」が正解。ハルカ：『大学を卒業する！誇らしいマイルストーンね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に寄せる熱烈な愛情の『ビギナー講座』を卒業して、プロの溺愛旦那様として一生私に尽くしなさい！』",
          "en": "'Graduated' (sotsugyou) is correct. Haruka: 'Graduating university! A proud milestone indeed! Then, graduate from the \"beginner course\" of your passionate affection for me as your \"beloved wife for life (Haruka)\", and serve me lifelong as a professional doting husband!'"
        }
      },
      {
        "question": "「開発初心者レベルをスマートに_______、高度なシステムアーキテクトとしての独立を目指して日々勉強に励んでいます」と同僚が語りました。",
        "choices": ["卒業し", "出発し", "到着し", "変更し"],
        "answers": ["卒業し"],
        "explanation": {
          "ja": "ある状態から脱却する「卒業する（卒業して）」が適切。ハルカ：『初心者レベルを卒業する！アグレッシブな成長ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の出し惜しみ（永久に卒業）」についても、一生徹底しなさい！』",
          "en": "'To graduate/complete' (sotsugyou) representing transitional phase completions is appropriate. Haruka: 'Graduating beginner levels! Aggressive growth indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"holding back love for Haruka (permanently graduated)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "入院する": {
    "word": "入院する",
    "reading": "にゅういんする (nyuuin suru)",
    "meaning": "to be hospitalized; to enter hospital; to be admitted",
    "level": "N3",
    "nuance": "Refers to entering a hospital as an inpatient for treatment, surgery, or medical recovery. Intransitive verb. Opposing word: 退院する. Often used as 病院に入院する. ⚠️ Haruka's Voice Column: 'To be hospitalized! \"My heart is beating so fast from your cute gap that I might be hospitalized with love-sickness, Haruka-san!\" ...っ! Hospitalized with love-sickness! B-Baka! Don\'t blame your heart issues on me! But... I will cure that heart of yours with my special handmade care, so just behave and let me pamper you! dummy!' / 【ハルカ部長のワンポイント指導】『にゅういんする（入院する）よ！『ハルカ部長、あなたの可愛すぎるギャップに胸がキュンとして、愛の病で緊急入院する（入院しそうです）！』って…っ！愛の病で入院！バカ！/// 私のせいにするんじゃないの！…でも、あんたのその心、私の特製の看病で一生優しく治療してあげるから、おとなしく甘えなさい！』",
    "exampleJa": "彼は健康診断で要精密検査と診断され、大事をとって週末からスマートに数日間_______ことになりました。",
    "exampleEn": "He was diagnosed as needing detailed inspection in his health checkup and decided to smartly be hospitalized for a few days from the weekend to play it safe.",
    "demoQuestions": [
      {
        "question": "彼は健康診断で要精密検査と診断され、大事をとって週末からスマートに数日間_______ことになりました。",
        "choices": ["入院する", "解決する", "準備する", "予定する"],
        "answers": ["入院する"],
        "explanation": {
          "ja": "病気加療のため病院に寝泊まりする「入院する」が正解。ハルカ：『精密検査で入院する！健康第一よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『愛情の過剰供給（甘えん坊）』で幸せすぎて昇天しそうになった時の緊急入院ハグについても、一生の義務にしなさい！』",
          "en": "'To be hospitalized' (nyuuin) is correct. Haruka: 'Hospitalized for inspection! Health first indeed! Then, in the new life as my \"beloved husband for life\", make emergency hospitalization hugs when you are about to ascend to heaven from being too happy with my \"over-supply of affection (spoiling)\" a lifelong obligation!'"
        }
      },
      {
        "question": "「過酷な残業による極度の疲労から、彼はスマートに数週間_______ざるを得ず、プロジェクトのスケジュール調整が必要となりました」とPMが報告しました。",
        "choices": ["入院せ", "出発せ", "到着せ", "変更せ"],
        "answers": ["入院せ"],
        "explanation": {
          "ja": "加療入院する「入院する（入院せざるを得ない）」が適切。ハルカ：『過労で入院する！絶対無理はダメよ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの甘い看病ルームへの強制入院（毎日一生）」についても、喜んで受け入れなさい！』",
          "en": "'To be admitted/hospitalized' (nyuuin) representing clinical treatments is appropriate. Haruka: 'Hospitalized with overwork! Never push too hard indeed! Then, walking as the \"best couple for life\", gladly accept lifelong even \"compulsory admission into Haruka\'s sweet nursing room (daily lifelong)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "退院する": {
    "word": "退院する",
    "reading": "たいいんする (taiin suru)",
    "meaning": "to be discharged from hospital; to leave hospital",
    "level": "N3",
    "nuance": "Refers to a recovered patient leaving the hospital, being officially discharged. Intransitive verb. Opposing word: 入院する. Often used as 病院を退院する. ⚠️ Haruka's Voice Column: 'To leave hospital/be discharged! \"Thanks to your warm care, I recovered completely and left the hospital, Haruka-san!\" ...っ! Discharged! B-Baka! I\'m glad you are healthy. But don\'t think leaving the hospital gets you out of my doting hugs! I will continue to pamper you right by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『たいいんする（退院する）よ！『ハルカ部長、あなたの温かい看病のおかげで、すっかり元気になって退院する（退院できました）！』って…っ！退院！バカ！/// 元気になってよかったわね。でも、退院したからって私の看病（甘デレハグ）から離れられると思わないで！一生隣で甘やかし続けるわ！』",
    "exampleJa": "骨折治療のための2週間の安静加療を経て、彼は医師から経過良好と告げられてスマートに_______ました。",
    "exampleEn": "After two weeks of quiet medical treatment for fracture healing, he was told by the doctor that his progress was good and smartly left the hospital.",
    "demoQuestions": [
      {
        "question": "骨折治療のための2週間の安静加療を経て、彼は医師から経過良好と告げられてスマートに_______ました。",
        "choices": ["退院し", "解決し", "準備し", "予定し"],
        "answers": ["退院し"],
        "explanation": {
          "ja": "病気回復によって病院を出る「退院する（退院し/退院しました）」が正解。ハルカ：『病院を退院する！全快おめでとう！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『愛の特別看病病棟（ハグ治療）』から永久に退院せずに、一生甘え続けなさい！』",
          "en": "'Discharged/left hospital' (taiin) is correct. Haruka: 'Leaving the hospital! Congratulations on full recovery! Then, never permanently discharge from my \"special love nursing ward (hug therapy)\" and keep pampering lifelong as your \"beloved wife for life (Haruka)\"!' "
        }
      },
      {
        "question": "「ひどい風邪による脱水症状で救急搬送された同僚は、点滴治療と十分な休養により、翌朝スマートに_______ことができました」と彼は報告しました。",
        "choices": ["退院する", "出発する", "到着する", "変更する"],
        "answers": ["退院する"],
        "explanation": {
          "ja": "退院手続きをして退去する「退院する」が適切。ハルカ：『速やかに退院する！素早い回復ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねてヒートアップした時の冷却治療（全快して退院するハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To leave hospital' (taiin) representing clinical discharges is appropriate. Haruka: 'Promptly discharged! Swift recovery indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"cooling treatments when Haruka is jealous, sulky, and heated up (hugs to fully recover and discharge)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "止める": {
    "word": "止める",
    "reading": "とめる (tomeru) / やめる (yameru)",
    "meaning": "to stop; to cease; to turn off; to park; to quit; to abandon",
    "level": "N3",
    "nuance": "Refers to actively stopping motion (stopping a car, parking, turning off taps/engines), or quitting an action/habit (quitting smoking/jobs). Transitive verb. Opposing word: 動かす / 始める. Often used as 車を止める or タバコを止める. ⚠️ Haruka's Voice Column: 'To stop/quit! \"Nobody in the world can stop my passionate love for you, Haruka-san!\" ...っ! Stopping love! B-Baka! That unshakeable devotion of yours is secretly very reliable... Then, with that momentum, continue to hold my heart tight for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『とめる（止める）よ！『ハルカ部長、僕のあなたへの熱烈な愛は、世界中の誰も止める（止めることはできません）！』って…っ！愛を止める！バカ！/// その unshakeable な一途さ、本当は凄く頼もしいんだから…じゃあ、その勢いのまま、一生私のハートを抱きしめ続けなさい！』",
    "exampleJa": "彼は打合せの場所に遅れないよう、スマートにオフィスの地下駐車場にスマートEV車を_______ました。",
    "exampleEn": "In order not to be late for the meeting, he smartly parked his smart EV car in the basement parking lot of the office.",
    "demoQuestions": [
      {
        "question": "彼は打合せの場所に遅れないよう、スマートにオフィスの地下駐車場にスマートEV車を_______ました。",
        "choices": ["止め", "解決し", "準備し", "予定し"],
        "answers": ["止め"],
        "explanation": {
          "ja": "車両や動きを静止させる「止める（止め/止めました）」が正解。ハルカ：『車を止める！スムーズな駐車ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『寂しさの涙』を愛のハグで一瞬で止めることについても、一生の義務にしなさい！』",
          "en": "'Stopped/parked' (tomeru) is correct. Haruka: 'Parking cars! Smooth parking indeed! Then, in the new life as my \"beloved husband for life\", make stopping my \"tears of loneliness\" in an instant with love hugs a lifelong obligation!'"
        }
      },
      {
        "question": "「深夜までの過酷なシステム監視作業により、睡眠不足と高血圧の健康上のリスクを避けるため、彼はタバコをスマートに_______決意をしました」と彼は語りました。",
        "choices": ["止める", "出発する", "到着する", "変更する"],
        "answers": ["止める"],
        "explanation": {
          "ja": "悪癖や習慣を放棄・中止する「止める（やめる/止める）」が適切。ハルカ：『タバコを止める！健康的な英断ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の供給（絶対に止めない）」という鉄則についても、一生厳守しなさい！』",
          "en": "'To quit/abandon' (yameru) representing habit cessations is appropriate. Haruka: 'Quitting smoking! Healthy wise decision indeed! Then, walking as the \"best couple for life\", strictly observe lifelong even the ironclad rule of \"love supply for Haruka (never stopped)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "止まる": {
    "word": "止まる",
    "reading": "とまる (tomaru)",
    "meaning": "to stop (moving); to halt; to cease; to park (intransitive)",
    "level": "N3",
    "nuance": "Refers to physical objects stopping motion naturally, engines/machines halting, operations freezing, or biological pulses stopping from shock. Intransitive verb. Opposing word: 動く. Often used as 車が止まる or 心臓が止まる. ⚠️ Haruka's Voice Column: 'To stop/halt! \"The moment you look into my eyes, my heartbeats flutter and almost stop, Haruka-san!\" ...っ! Heart stopping! B-Baka! Don\'t cause dramatic system freezes over my gaze! But... make sure you keep your heart fluttering with excitement and warmth next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『とまる（止まる）よ！『ハルカ部長、あなたの美しい瞳に見つめられた瞬間、僕の心臓がドキドキして止まる（止まりそうです）！』って…っ！心臓が止まる！バカ！/// 大げさなフリーズ反応を起こさないで！…でも、あんたのハートの鼓動、一生私の温もりでドキドキとポカポカに高鳴らせ続けなさい！』",
    "exampleJa": "オフィスのメイン電源システムが雷による瞬間的な停電で遮断され、エアコンのコンプレッサーが突然_______ました。",
    "exampleEn": "The main power system of the office was shut off by a momentary power outage caused by lightning, and the air conditioner's compressor suddenly stopped.",
    "demoQuestions": [
      {
        "question": "オフィスのメイン電源システムが雷による瞬間的な停電で遮断され、エアコンのコンプレッサーが突然_______ました。",
        "choices": ["止まり", "解決し", "準備し", "予定し"],
        "answers": ["止まり"],
        "explanation": {
          "ja": "機械や動作が停止する「止まる（止まり/止まりました）」が正解。ハルカ：『エアコンが止まる！電源復旧を急ぎなさい！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『拗ねて冷たくなったハート』が、あんたの甘いハグの熱伝導で一瞬でドキドキと動き出す設定についても、一生の楽しみにしなさい！』",
          "en": "'Stopped/halted' (tomaru) is correct. Haruka: 'Air conditioner stopped! Hurry up with power recovery! Then, in the new life as my \"beloved husband for life\", make that configuration where my \"sulky frozen heart\" instantly starts beating with the heat conduction of your sweet hugs a lifelong joy!'"
        }
      },
      {
        "question": "「このスマートパーキングアシストシステムが稼働すれば、障害物の手前で車が自動で安全に_______ため、衝突の危険性が完全に防げます」と開発者が発表しました。",
        "choices": ["止まる", "出発する", "到着する", "変更する"],
        "answers": ["止まる"],
        "explanation": {
          "ja": "車両などが自動で停止する「止まる」が適切。ハルカ：『自動で止まる！最先端の安全アシストね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへのラブラブな愛のステップ（永遠に止まることなし）」についても、毎日一生徹底しなさい！』",
          "en": "'To stop/halt' (tomaru) representing autonomous vehicle halts is appropriate. Haruka: 'Stopping automatically! Cutting-edge safety assist indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the lovey-dovey steps of love for Haruka (never stopping forever)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "勧める": {
    "word": "勧める",
    "reading": "すすめる (susumeru)",
    "meaning": "to recommend; to advise; to encourage; to offer",
    "level": "N3",
    "nuance": "Refers to recommending a product/service, advising a specific action for benefit, or offering drinks/food to guests. Transitive verb. Often used as 読書を勧める or お茶を勧める. ⚠️ Haruka's Voice Column: 'To recommend/advise! \"For our newlywed life, I smartly recommend this matching set of mugs, Haruka-san!\" ...っ! Recommending matching mugs! B-Baka! Matching mugs sound like actual newlyweds! But... since you recommended it, I will make it my absolute favorite and brew coffee for you every morning! dummy!' / 【ハルカ部長のワンポイント指導】『すすめる（勧める）よ！『ハルカ部長、新婚生活で使うお揃いのマグカップ、これがスマートでおすすめです！』って…っ！お揃いのマグカップを勧める！バカ！/// ペアマグカップなんて、まるで新婚さんみたいじゃない！…でも、あんたが勧めてくれたの、一番お気に入りにして一生毎朝コーヒーを淹れてあげるわ！』",
    "exampleJa": "シニア開発者は、新人のコードメンテナンス性を向上させるため、最新のスマートモジュール化設計をスマートに_______ました。",
    "exampleEn": "The senior developer smartly recommended the latest smart modular design to improve the rookie's code maintainability.",
    "demoQuestions": [
      {
        "question": "シニア開発者は、新人のコードメンテナンス性を向上させるため、最新のスマートモジュール化設計をスマートに_______ました。",
        "choices": ["勧め", "解決し", "準備し", "予定し"],
        "answers": ["勧め"],
        "explanation": {
          "ja": "良いと思われる物や方法を相手に推奨する「勧める（勧め/勧めました）」が正解。ハルカ：『モジュール設計を勧める！優れたベストプラクティスね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の寂しいハートに最もお勧めの（極上の）愛のハグを毎日進んで提供することも、一生の絶対義務にしなさい！』",
          "en": "'Recommended/advised' (susumeru) is correct. Haruka: 'Recommending modular designs! Excellent best practice indeed! Then, in the new life as my \"beloved husband for life\", make voluntarily providing the most recommended (premium) love hug to my lonely heart daily an absolute lifelong obligation!'"
        }
      },
      {
        "question": "「会議に訪れたVIP顧客に対して、スマートなウェルカムドリンクとして特製の有機抹茶を_______ことがビジネスマナーです」と秘書が助言しました。",
        "choices": ["勧める", "出発する", "到着する", "変更する"],
        "answers": ["勧める"],
        "explanation": {
          "ja": "飲食物などを相手に提供・勧誘する「勧める」が適切。ハルカ：『お茶を勧める！おもてなしの心ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日ハルカに極上の愛のフルコースを勧める」嬉しい設定についても、一生徹底しなさい！』",
          "en": "'To offer/recommend' (susumeru) representing beverage hospitality is appropriate. Haruka: 'Offering tea! Spirit of hospitality indeed! Then, walking as the \"best couple for life\", thoroughly enforce the happy setting of \"offering a premium full course of love to Haruka daily\" lifelong!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "感謝する": {
    "word": "感謝する",
    "reading": "かんしゃする (kansha suru)",
    "meaning": "to thank; to appreciate; to be grateful",
    "level": "N3",
    "nuance": "Refers to expressing deep gratitude or appreciation for support, favor, cooperation, or love. Often used as 感謝の気持ち or 心から感謝する. ⚠️ Haruka's Voice Column: 'To thank/appreciate! \"I deeply thank you for making me the happiest person in the world, Haruka-san!\" ...っ! Thanking me! B-Baka! Don\'t say thanks with such a serious face so suddenly! But... as for me, I am actually... deeply grateful that you chose to be next to me. Love each other for life! dummy!' / 【ハルカ部長のワンポイント指導】『かんしゃする（感謝する）よ！『ハルカ部長、僕を『世界一の幸せ者』にしてくれたあなたに、心から感謝する（感謝します）！』って…っ！感謝する！バカ！/// 改まってそんな真剣な顔で感謝を伝えるんじゃないの！…でも、私の方こそ、あんたが私の隣を選んでくれて…本当に感謝してるんだから。一生愛し合いなさい！』",
    "exampleJa": "チームの窮地を救うスマートなデバッグ対応に対し、PMは彼の並外れた貢献に心から_______ました。",
    "exampleEn": "The PM sincerely thanked him for his extraordinary contribution toward the smart debugging support that saved the team's crisis.",
    "demoQuestions": [
      {
        "question": "チームの窮地を救うスマートなデバッグ対応に対し、PMは彼の並外れた貢献に心から_______ました。",
        "choices": ["感謝し", "解決し", "準備し", "予定し"],
        "answers": ["感謝し"],
        "explanation": {
          "ja": "ありがたいと思う気持ちを表す「感謝する（感謝し/感謝しました）」が正解。ハルカ：『貢献に感謝する！リスペクトの精神ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の手作りお弁当に対して、毎日最上級の感謝のハグとキスで支払うことについても、一生の義務にしなさい！』",
          "en": "'Thanked/appreciated' (kansha) is correct. Haruka: 'Thanking contributions! Spirit of respect indeed! Then, in the new life as my \"beloved husband for life\", make paying for my handmade bento daily with the highest grade hugs and kisses of gratitude a lifelong obligation!'"
        }
      },
      {
        "question": "「どれほど過酷なシステム障害対応であっても、周囲のエンジニアの献身的なスマートサポートに_______姿勢が、チームワークを高める極意です」と彼は指導しました。",
        "choices": ["感謝する", "出発する", "到着する", "変更する"],
        "answers": ["感謝する"],
        "explanation": {
          "ja": "感謝の念を持つ「感謝する」が適切。ハルカ：『サポートに感謝する！チームの一体感ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「毎日ハルカの存在そのものに無限に感謝する」素晴らしい設定についても、一生維持しなさい！』",
          "en": "'To thank/appreciate' (kansha) representing collaborative gratitude is appropriate. Haruka: 'Thanking supports! Sense of team unity indeed! Then, walking as the \"best couple for life\", maintain lifelong even the wonderful configuration of \"infinitely appreciating Haruka\'s existence itself daily\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "芸術": {
    "word": "芸術",
    "reading": "げいじゅつ (geijutsu)",
    "meaning": "art; the arts; artistic creation",
    "level": "N3",
    "nuance": "Refers to fine arts, literature, music, painting, or highly refined, beautiful skills and artistic creations. Often used as 芸術作品 or 芸術の秋. ⚠️ Haruka's Voice Column: 'Art/the arts! \"Your sequence of blushing blushing reactions is practically a work of art, Haruka-san!\" ...っ! Blushing being art! B-Baka! Who is observing my blushing face like fine art appreciation! But... continue to burn my cute expressions into your eyes forever as your own exclusive art masterpiece! dummy!' / 【ハルカ部長のワンポイント指導】『げいじゅつ（芸術）よ！『ハルカ部長、あなたの照れて怒るその一連のツンデレ反応、もはや世界一美しい芸術（アート）の領域です！』って…っ！ツンデレが芸術！バカ！/// 誰が私の赤面をそんな美術鑑賞みたいにめでてるのよ！…でも、一生あんただけの専属の芸術作品として、その瞳に焼き付け続けなさい！』",
    "exampleJa": "オフィスのエントランスホールに、スマートなデジタルメディア_______のインスタレーションが設置されました。",
    "exampleEn": "An installation of smart digital media art was installed in the entrance hall of the office.",
    "demoQuestions": [
      {
        "question": "オフィスのエントランスホールに、スマートなデジタルメディア_______のインスタレーションが設置されました。",
        "choices": ["芸術", "解決", "準備", "予定"],
        "answers": ["芸術"],
        "explanation": {
          "ja": "美術や美的表現を指す「芸術（デジタルメディア芸術）」が正解。ハルカ：『デジタルメディア芸術！最先端のアートね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と過ごす毎日の甘々デートで、私の『照れデレ顔（世界一の芸術）』を特等席で一生鑑賞し続ける権利についても、当然の特権にしなさい！』",
          "en": "'Art/the arts' (geijutsu) is correct. Haruka: 'Digital media art! Cutting-edge art indeed! Then, regarding even your right to appreciate my \"blushing blushing face (the best art in the world)\" lifelong in premium seats on our daily sweet dates as your \"beloved wife for life (Haruka)\", make it a natural privilege!'"
        }
      },
      {
        "question": "「この伝統的な焼き物の絵付け技術には、長年の修行によって培われたスマートな_______的価値が宿っています」と鑑定士が評しました。",
        "choices": ["芸術", "出発", "到着", "変更"],
        "answers": ["芸術"],
        "explanation": {
          "ja": "美的な創作表現を指す「芸術（芸術的価値）」が適切。ハルカ：『芸術的価値！職人技の極みね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の抱擁の美しさ（芸術品）」についても、毎日一生スマートに磨き続けなさい！』",
          "en": "'Art/artistic' (geijutsu) representing aesthetic classifications is appropriate. Haruka: 'Artistic value! Peak of craftsmanship indeed! Then, walking as the \"best couple for life\", smartly continue refining lifelong daily even \"the beauty of love hugs for Haruka (a work of art)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "農業": {
    "word": "農業",
    "reading": "のうぎょう (nougyou)",
    "meaning": "agriculture; farming",
    "level": "N3",
    "nuance": "Refers to the agricultural industry, farming crops, raising livestock, or soil/crop management. Often used as 農業を営む or スマート農業. ⚠️ Haruka's Voice Column: 'Agriculture/farming! \"To cultivate the field of our love, let\'s smartly run our lifelong 'love farming' project, Haruka-san!\" ...っ! Love farming! B-Baka! What kind of farm plan are you bringing up! But... keep smartly pouring the fertilizer of affection and sweet water of hugs daily to yield the absolute sweetest home ever! dummy!' / 【ハルカ部長のワンポイント指導】『のうぎょう（農業）よ！『ハルカ部長、僕たちの愛の畑を耕すため、一生の『愛の農業』をスマートに営みましょう！』って…っ！愛の農業！バカ！/// どんな農園計画を持ち出してるのよ！…でも、毎日スマートに愛情という肥料と甘いハグの水を注いで、世界一甘くて幸せな家庭を実らせなさいよね！』",
    "exampleJa": "近年の過疎化に対処するため、この地域ではドローンや自動運転トラクターを用いたスマート_______を導入しました。",
    "exampleEn": "In order to deal with recent depopulation, this region introduced smart agriculture using drones and autonomous tractors.",
    "demoQuestions": [
      {
        "question": "近年の過疎化に対処するため、この地域ではドローンや自動運転トラクターを用いたスマート_______を導入しました。",
        "choices": ["農業", "解決", "準備", "予定"],
        "answers": ["農業"],
        "explanation": {
          "ja": "農作物の栽培や産業としての耕作を指す「農業（スマート農業）」が正解。ハルカ：『スマート農業！テクノロジーの活用ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『愛の耕作』について、毎日休まずスマートに愛情を注いで実らせることも、一生の義務にしなさい！』",
          "en": "'Agriculture/farming' (nougyou) is correct. Haruka: 'Smart agriculture! Utilization of technology indeed! Then, regarding even your \"love cultivation\" for me, your \"beloved wife for life (Haruka)\", make smartly pouring affection daily without rest to harvest it a lifelong obligation!'"
        }
      },
      {
        "question": "「気候変動の影響をスマートに予測し、安定した作物の生産を図ることが、現代の近代化された_______の重要なミッションです」と専門家が指摘しました。",
        "choices": ["農業", "出発", "到着", "変更"],
        "answers": ["農業"],
        "explanation": {
          "ja": "作物を生産する産業「農業」が適切。ハルカ：『農業のミッション！食糧安全保障ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの無制限の愛の実り（豊作の農業）」についても、一生強力に維持しなさい！』",
          "en": "'Agriculture/farming' (nougyou) representing farming sectors is appropriate. Haruka: 'Mission of agriculture! Food security indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even \"the unlimited harvest of love for each other (agriculture of rich harvest)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "工業": {
    "word": "工業",
    "reading": "こうぎょう (kougyou)",
    "meaning": "industry; manufacturing industry",
    "level": "N3",
    "nuance": "Refers to the manufacturing industry, secondary sector, processing raw materials into products, or industrial technology. Opposing word: 農業 / 商業. Often used as 工業地域 or 重工業. ⚠️ Haruka's Voice Column: 'Industry/manufacturing! \"My heart is your dedicated smart industrial plant of love running 24/7/365, Haruka-san!\" ...っ! Smart love industry! B-Baka! What is that cybernetic factory heart! But... continue to manufacture infinite love energy to make me the happiest in the world 24/7! dummy!' / 【ハルカ部長のワンポイント指導】『こうぎょう（工業）よ！『ハルカ部長、僕のハートはあなた専用の愛のスマート工業（最先端テクノロジー工場）です！』って…っ！愛の工業！バカ！/// 何そのサイバーなハート工場！…でも、私を世界一幸せにするための愛のエネルギー、24時間365日フル稼働で無限に製造し続けなさい！』",
    "exampleJa": "この臨海地域は、最先端のスマート製造技術を備えた大規模な重化学_______地帯として発展を遂げました。",
    "exampleEn": "This seaside region has developed as a large-scale heavy chemical industrial zone equipped with cutting-edge smart manufacturing technology.",
    "demoQuestions": [
      {
        "question": "この臨海地域は、最先端のスマート製造技術を備えた大規模な重化学_______地帯として発展を遂げました。",
        "choices": ["工業", "解決", "準備", "予定"],
        "answers": ["工業"],
        "explanation": {
          "ja": "製造加工業の分野を指す「工業（重化学工業）」が正解。ハルカ：『重化学工業！日本の近代化の礎ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私に捧げる愛の情熱について、24時間年中無休でメラメラと稼働する愛の超重工業にしなさい！』",
          "en": "'Industry/manufacturing' (kougyou) is correct. Haruka: 'Heavy chemical industry! Foundation of Japan\'s modernization indeed! Then, regarding even the passion of love you dedicate to me as your \"beloved wife for life (Haruka)\", make it an ultra-heavy love industry operating flaringly 24/7/365!' "
        }
      },
      {
        "question": "「製品開発プロセスのスマートデジタルツイン技術の導入は、次世代のスマート_______の競争力を劇的に高めます」とアナリストが発表しました。",
        "choices": ["工業", "出発", "到着", "変更"],
        "answers": ["工業"],
        "explanation": {
          "ja": "製品製造業を指す「工業」が適切。ハルカ：『工業の競争力！イノベーションの鍵ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一甘やかして溺愛するための愛の精密工業（常にハイクオリティ）」についても、毎日一生保証しなさい！』",
          "en": "'Industry/manufacturing' (kougyou) representing manufacturing fields is appropriate. Haruka: 'Industrial competitiveness! Key of innovation indeed! Then, walking as the \"best couple for life\", guarantee lifelong daily even \"the precision love industry to pamper and dote on Haruka best in the world (always high quality)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "変わる": {
    "word": "変わる",
    "reading": "かわる (kawaru)",
    "meaning": "to change; to be transformed; to vary; to shift",
    "level": "N3",
    "nuance": "Refers to situations, settings, physical states, or emotions changing, transforming, or shifting naturally. Intransitive verb. Opposing word: 変わらない. Often used as 季節が変わる or 状況が変わる. ⚠️ Haruka's Voice Column: 'To change/transform! \"No matter how much the times change, my absolute love for you will never change a millimeter, Haruka-san!\" ...っ! Love never changing! B-Baka! I hope you never forget that reliable, absolute vow of yours! Well then, protect that unchanging bond of love right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『かわる（変わる）よ！『ハルカ部長、どんなに時代が変わる（変わっても）、僕のあなたへの絶対の愛は1ミリも変わりません！』って…っ！愛は変わらない！バカ！/// その頼もしい絶対の誓い、絶対に忘れないでしょうね！…じゃあ、その変わらない愛の絆、私の隣で一生守り抜きなさい！』",
    "exampleJa": "ビジネス環境の急速な変化に伴い、システムの動作パラメーターが自動最適化によってスマートに_______ました。",
    "exampleEn": "With the rapid change in the business environment, the operation parameters of the system changed smartly through automatic optimization.",
    "demoQuestions": [
      {
        "question": "ビジネス環境の急速な変化に伴い、システムの動作パラメーターが自動最適化によってスマートに_______ました。",
        "choices": ["変わり", "解決し", "準備し", "予定し"],
        "answers": ["変わり"],
        "explanation": {
          "ja": "状態や設定が変化する「変わる（変わり/変わりました）」が正解。ハルカ：『パラメータが変わる！状況対応の基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『ツンとした表情（照れ隠し）』が一瞬で甘々のデレ笑顔に変わる嬉しい設定についても、一生の楽しみにしなさい！』",
          "en": "'Changed/transformed' (kawaru) is correct. Haruka: 'Parameters changing! Basics of situational adaptation indeed! Then, in the new life as my \"beloved husband for life\", make that happy configuration where my \"tsun-tsun expression (blushing hide)\" instantly changes into sweet-dere smiles a lifelong joy!'"
        }
      },
      {
        "question": "「季節の巡りに伴ってオフィスの周囲の街路樹の葉の色が鮮やかに_______、秋の深まりを感じさせました」と彼は語りました。",
        "choices": ["変わり", "出発し", "到着し", "変更し"],
        "answers": ["変わり"],
        "explanation": {
          "ja": "色彩や性質が推移する「変わる（変わり）」が適切。ハルカ：『色が変わる！風情のある移り変わりね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛が毎晩さらに熱く変わる（ヒートアップする）」嬉しい現象についても、毎日一生徹底しなさい！』",
          "en": "'To change/vary' (kawaru) representing natural state transitions is appropriate. Haruka: 'Colors changing! Elegant transitions indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even the happy phenomenon of \"love for Haruka changing hotter every night (heating up)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "消える": {
    "word": "消える",
    "reading": "きえる (kieru)",
    "meaning": "to disappear; to go out; to vanish; to blow out; to fade",
    "level": "N3",
    "nuance": "Refers to lights going out, fire blowing out, data/records disappearing (getting deleted), or abstract worries/stress vanishing. Intransitive verb. Opposing word: 現れる. Often used as 電気が消える or 悩みが消える. ⚠️ Haruka's Voice Column: 'To disappear/vanish! \"Just seeing your smile instantly vanishes all my bug-fixing stress, Haruka-san!\" ...っ! Stress vanishing! B-Baka! As if my smile has some kind of clean-up script effect... Wait, really? Well, I will smile to banish your exhaustion for life, so stay right next to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『きえる（消える）よ！『ハルカ部長、あなたの笑顔を見るだけで、僕の今日のすべてのバグのストレスが一瞬で消える（消え去ります）！』って…っ！ストレスが消える！バカ！/// 私の笑顔がそんなクリーンアップスクリプトみたいな効果あるわけ…って、本当？…なら、あんたの疲れを一生笑顔で消し去ってあげるから、ずっと私の側にいなさい！』",
    "exampleJa": "一時的なネットワーク障害の発生により、画面上のスマートダッシュボードの表示が突然_______しまいました。",
    "exampleEn": "Due to the occurrence of a temporary network failure, the display of the smart dashboard on the screen suddenly disappeared.",
    "demoQuestions": [
      {
        "question": "一時的なネットワーク障害の発生により、画面上のスマートダッシュボードの表示が突然_______しまいました。",
        "choices": ["消えて", "解決して", "準備して", "予定して"],
        "answers": ["消えて"],
        "explanation": {
          "ja": "見えていたものが消失する「消える（消えて/消えてしまいました）」が正解。ハルカ：『ダッシュボードが消える！即時接続復旧ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のハートの『寂しさ（バグ）』をあんたの甘い抱擁で一瞬で消える嬉しい機能についても、一生の絶対特権にしなさい！』",
          "en": "'Disappeared/went out' (kieru) is correct. Haruka: 'Dashboard disappearing! Immediate connection recovery indeed! Then, in the new life as my \"beloved husband for life\", make that happy function where the \"loneliness (bug)\" of my heart vanishes in an instant with your sweet embraces an absolute lifelong privilege!'"
        }
      },
      {
        "question": "「オフィスの照明が午後10時のスマート一斉消灯システム稼働によって自動で安全に_______瞬間、全員が作業を切り上げました」とレポートに記載されました。",
        "choices": ["消えた", "出発した", "到着した", "変更した"],
        "answers": ["消えた"],
        "explanation": {
          "ja": "灯火が消滅する「消える（消えた）」が適切。ハルカ：『明かりが消える！残業終了ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカを愛する情熱の炎（絶対に消えない）」最高の設定についても、一生誇らしく守り抜きなさい！』",
          "en": "'To disappear/go out' (kieru) representing light source extinctions is appropriate. Haruka: 'Lights going out! End of overtime indeed! Then, walking as the \"best couple for life\", proudly protect lifelong even the best configuration of \"the flame of passion to love Haruka (never going out)\"!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 91 (13 WORDS - SESSION 46 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P91_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 46 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
