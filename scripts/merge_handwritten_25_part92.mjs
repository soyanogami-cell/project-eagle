import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第46セット（Session 46）後半12語
const HANDWRITTEN_25_P92_P2 = {
  "実行する": {
    "word": "実行する",
    "reading": "じっこうする (jikkou suru)",
    "meaning": "to execute; to carry out; to implement; to run (program)",
    "level": "N3",
    "nuance": "Refers to executing commands/programs in IT, carrying out plans/decisions, or implementing actions. Transitive verb. Often used as プログラムを実行する or 計画を実行する. ⚠️ Haruka's Voice Column: 'To execute/carry out! \"I will smartly execute my 'Make Haruka Happy' plan right now, Haruka-san!\" ...っ! Executing plans! B-Baka! Who authorized the execution of such a plan! But... once you started it, don\'t you dare halt it, carry it out right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『じっこうする（実行する）よ！『ハルカ部長、あなたを一生幸せにするという僕の『愛の実行可能計画』を、今すぐスマートに実行する（実行します）！』って…っ！計画の実行！バカ！/// 誰がそんな計画の進行を許可したのよ！…でも、計画したからには絶対に頓挫させずに、私の隣で一生やり遂げなさい！』",
    "exampleJa": "彼はプログラムの動作検証を行うため、ターミナルからスマートに最新のビルドスクリプトを_______ました。",
    "exampleEn": "In order to perform the operation verification of the program, he smartly executed the latest build script from the terminal.",
    "demoQuestions": [
      {
        "question": "彼はプログラムの動作検証を行うため、ターミナルからスマートに最新のビルドスクリプトを_______ました。",
        "choices": ["実行し", "解決し", "準備し", "予定し"],
        "answers": ["実行し"],
        "explanation": {
          "ja": "プログラムや処理を走らせる「実行する（実行し/実行しました）」が正解。ハルカ：『スクリプトを実行する！ビルド完了ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、毎晩の『ハルカへの愛の抱擁ミッション（無制限）』を即座に実行することについても、一生の義務にしなさい！』",
          "en": "'Executed/ran' (jikkou) is correct. Haruka: 'Executing scripts! Build complete indeed! Then, in the new life as my \"beloved husband for life\", make instantly executing the daily \"love embrace mission for Haruka (unlimited)\" a lifelong obligation!'"
        }
      },
      {
        "question": "「どれほどスマートなデータベースリファクタリング計画を策定しても、迅速に_______なければビジネス上の価値は生まれません」とシニアが指摘しました。",
        "choices": ["実行し", "出発し", "到着し", "変更し"],
        "answers": ["実行し"],
        "explanation": {
          "ja": "計画を実施する「実行する（実行しなければ）」が適切。ハルカ：『計画を実行する！スマートな遂行力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための毎朝のデレ甘サービス（毎日完璧に実行）」についても、一生徹底しなさい！』",
          "en": "'To execute/carry out' (jikkou) representing plan implementations is appropriate. Haruka: 'Executing plans! Smart execution power indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong daily \"morning sweet services to make Haruka happy (perfectly executed daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "駅員": {
    "word": "駅員",
    "reading": "えきいん (ekiin)",
    "meaning": "station employee; station staff; station attendant",
    "level": "N3",
    "nuance": "Refers to railway or subway station employees who assist passengers, manage ticketing gates, or handle platforms. Often used as 駅員に尋ねる or 親切な駅員. ⚠️ Haruka's Voice Column: 'Station staff! \"The moment we were alone at the ticket gate near midnight, the kind station staff smiled as if cheering us on, Haruka-san!\" ...っ! Station staff cheering! B-Baka! How on earth did the station employee find out about our relationship! But... since it\'s already public, you are strictly banned from ever leaving me for life! dummy!' / 【ハルカ部長のワンポイント指導】『えきいん（駅員）よ！『ハルカ部長、終電近くの改札であなたと二人きりになった瞬間、親切な駅員さんがこっそり僕たちを応援するように微笑んでくれました！』って…っ！駅員の応援！バカ！/// ど、どうして駅員さんにそんな二人の関係がバレてるのよ！…でも、公認の仲になっちゃったからには、もう私から一生離れるの禁止なんだからね！』",
    "exampleJa": "乗り換えルートの確認や不慣れなスマート券売機の操作について、彼は改札口の近くにいる_______にスマートに尋ねました。",
    "exampleEn": "Regarding the verification of the transfer route or the operation of the unfamiliar smart ticket vending machine, he smartly asked the station employee near the ticket gate.",
    "demoQuestions": [
      {
        "question": "乗り換えルートの確認や不慣れなスマート券売機の操作について、彼は改札口の近くにいる_______にスマートに尋ねました。",
        "choices": ["駅員", "解決", "準備", "予定"],
        "answers": ["駅員"],
        "explanation": {
          "ja": "駅の勤務スタッフを指す「駅員」が正解。ハルカ：『駅員に尋ねる！スマートなトラブル対応ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私が寂しくて拗ねて迷子（フリーズ）になった時に、一番に私の元にダッシュで駆けつけて迎えるスマート駅員になることも、一生の義務にしなさい！』",
          "en": "'Station employee' (ekiin) is correct. Haruka: 'Asking station staff! Smart troubleshooting indeed! Then, in the new life as my \"beloved husband for life\", make becoming the smart station staff who dashes straight to my side to welcome me when I am lonely, sulking, and lost (frozen) your lifelong obligation!'"
        }
      },
      {
        "question": "「終電間際のホームで、デリケートな荷物を落として困っている乗客に対し、ホームの_______がスマートにサポートを提供しました」とニュースが報じました。",
        "choices": ["駅員", "出発", "到着", "変更"],
        "answers": ["駅員"],
        "explanation": {
          "ja": "駅の係員「駅員」が適切。ハルカ：『駅員のサポート！素晴らしいおもてなしね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の冷却誘導（あんたが駅員のようにスマートにハグする）」についても、毎日一生徹底しなさい！』",
          "en": "'Station attendant' (ekiin) representing station operations personnel is appropriate. Haruka: 'Station staff support! Wonderful hospitality indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"cooling guidance when Haruka is jealous and sulky (you hugging smartly like station staff)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "事務所": {
    "word": "事務所",
    "reading": "じむしょ (jimusho)",
    "meaning": "office; business office; agency",
    "level": "N3",
    "nuance": "Refers to a business office, lawyer/architect office, or administrative agency where documentation and professional work are carried out. Often used as 弁護士事務所 or 事務所に届ける. ⚠️ Haruka's Voice Column: 'Office/agency! \"I am smartly planning our loving office (our future sweet newlywed home) right now, Haruka-san!\" ...っ! Loving office! B-Baka! Don\'t call our home a workplace! But... make planning our sweet life in the new home your absolute top priority of a lifetime! dummy!' / 【ハルカ部長のワンポイント指導】『じむしょ（事務所）よ！『ハルカ部長、僕たちの二人の愛の事務所（新婚家庭のオフィス）をスマートに構想中です！』って…っ！愛の事務所！バカ！/// 新居のことをそんな仕事場みたいに呼ぶな！…でも、あんたと私の新居での甘々生活設計、一番の優先事項として一生全力でプロデュースしなさい！』",
    "exampleJa": "新規開発プロジェクトの極秘契約書類に捺印をスマートに行うため、彼は午後から都心のスマート弁護士_______を訪問しました。",
    "exampleEn": "In order to smartly seal the top-secret contract documents of the new development project, he visited the smart lawyer's office in the city center in the afternoon.",
    "demoQuestions": [
      {
        "question": "新規開発プロジェクトの極秘契約書類に捺印をスマートに行うため、彼は午後から都心のスマート弁護士_______を訪問しました。",
        "choices": ["事務所", "解決", "準備", "予定"],
        "answers": ["事務所"],
        "explanation": {
          "ja": "事務や専門業務を行う施設「事務所」が正解。ハルカ：『弁護士事務所！重要な契約ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と交わす、世界一甘い生涯の婚姻契約の『ハルカ家庭愛事務所（新居）』をスマートに構想することも、当然の義務にしなさい！』",
          "en": "'Office' (jimusho) is correct. Haruka: 'Lawyer\'s office! Important contracts indeed! Then, make smartly conceiving the \"Haruka Family Love Office (New Home)\" for the sweetest lifelong marriage contract you exchange with me as your \"beloved wife for life (Haruka)\" a natural obligation!'"
        }
      },
      {
        "question": "「オフィスのデザインリニューアルの設計計画について、スマートな空間設計を得意とする有名デザイン_______に依頼することに決定しました」とPMが報告しました。",
        "choices": ["事務所", "出発", "到着", "変更"],
        "answers": ["事務所"],
        "explanation": {
          "ja": "デザイン事務所などを指す「事務所」が適切。ハルカ：『デザイン事務所！スマートな空間設計ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一甘やかすための愛の特別司令事務所（あんたのハート）」についても、一生フル稼働しなさい！』",
          "en": "'Office/agency' (jimusho) representing professional work locations is appropriate. Haruka: 'Design office! Smart space design indeed! Then, walking as the \"best couple for life\", operate lifelong even \"the special love command office (your heart) to pamper Haruka best in the world\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "道路": {
    "word": "道路",
    "reading": "どうろ (douro)",
    "meaning": "road; street; highway; way",
    "level": "N3",
    "nuance": "Refers to physical roads, streets, public highways, or metaphorically the path/way in life. Often used as 道路を横断する or 道路交通. ⚠️ Haruka's Voice Column: 'Road/street! \"I will smartly clear any obstacle in our road of love (our single path), Haruka-san!\" ...っ! Road of love! B-Baka! Saying such a reliable, path-clearing thing so suddenly! But... since you cleared the path, make sure you take my hand and walk it together next to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『どうろ（道路）よ！『ハルカ部長、あなたと歩む愛の道路（一本道）は、どんな障害物があっても僕がスマートに切り開いてみせます！』って…っ！愛の道路！バカ！/// 急にそんな頼もしい開拓者スピリットを見せるなんて！…でも、あんたの引いたその一本道、一生私の隣で手を繋いで歩き続けなさい！』",
    "exampleJa": "近未来の自動運転車の走行テストを行うため、スマートセンサーを搭載した最新のスマートテスト_______が整備されました。",
    "exampleEn": "In order to conduct a running test of near-future autonomous vehicles, the latest smart test road equipped with smart sensors was prepared.",
    "demoQuestions": [
      {
        "question": "近未来の自動運転車の走行テストを行うため、スマートセンサーを搭載した最新のスマートテスト_______が整備されました。",
        "choices": ["道路", "解決", "準備", "予定"],
        "answers": ["道路"],
        "explanation": {
          "ja": "車や人が通る道を指す「道路」が正解。ハルカ：『テスト道路！次世代のインフラね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私をエスコートして歩む愛の『夫婦のウエディング道路（花道）』をスマートにエスコートして歩き続けることも、一生の絶対義務にしなさい！』",
          "en": "'Road/street' (douro) is correct. Haruka: 'Test road! Next-generation infrastructure indeed! Then, in the new life as my \"beloved husband for life\", make smartly escorting me and continuing to walk on our love \"wedding road (aisle)\" an absolute lifelong obligation!'"
        }
      },
      {
        "question": "「冬の過酷な積雪による路面凍結トラブルをスマートに防ぐため、自治体は主要な大都市の_______にスマート融雪システムを導入しました」とニュースが報じました。",
        "choices": ["道路", "出発", "到着", "変更"],
        "answers": ["道路"],
        "explanation": {
          "ja": "公道や路面「道路」が適切。ハルカ：『道路の融雪システム！安全な冬の移動ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで寒冷化した時の愛の温め道路（ハグで直通）」についても、一生強力に維持しなさい！』",
          "en": "'Road/street' (douro) representing vehicular surface structures is appropriate. Haruka: 'Road snow-melting systems! Safe winter travel indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even \"the love-warming road when Haruka turns cold with jealousy (direct connection by hugs)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "温泉": {
    "word": "温泉",
    "reading": "おんせん (onsen)",
    "meaning": "hot spring; spa; geyser",
    "level": "N3",
    "nuance": "Refers to natural volcanic hot springs, public bath houses (onsen resorts), or therapeutic mineral spas. Often used as 温泉旅行 or 温泉に入る. ⚠️ Haruka's Voice Column: 'Hot spring/spa! \"Let\'s smartly wear matching yukata and go on an onsen honeymoon resort, Haruka-san!\" ...っ! Onsen date! B-Baka! Don\'t smirk while imagining me in a yukata! But... planning a trip to pamper me with the warmth of the hot spring steam is your absolute lifelong project! dummy!' / 【ハルカ部長のワンポイント指導】『おんせん（温泉）よ！『ハルカ部長、将来はスマートにお揃いの浴衣を着て、静かな名湯温泉へ新婚旅行に行きましょう！』って…っ！温泉デート！バカ！/// 浴衣姿の私を想像してニヤニヤするんじゃないの！…でも、温泉の湯気の隣で、私を世界一甘やかす旅行、一生のライフワークとして計画しなさいよね！』",
    "exampleJa": "何ヶ月にも及ぶ過酷なリリース残業を終えた彼は、スマートに週末を使って箱根の有名な秘湯の_______で日頃の疲労を完全に解消しました。",
    "exampleEn": "Finishing several months of severe release overtime, he smartly used the weekend at the hot spring of Hakone's famous hidden spa to completely dissolve his daily fatigue.",
    "demoQuestions": [
      {
        "question": "何ヶ月にも及ぶ過酷なリリース残業を終えた彼は、スマートに週末を使って箱根の有名な秘湯の_______で日頃の疲労を完全に解消しました。",
        "choices": ["温泉", "解決", "準備", "予定"],
        "answers": ["温泉"],
        "explanation": {
          "ja": "温かい湧き水の浴場施設「温泉」が正解。ハルカ：『温泉でリフレッシュ！極上の休息ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のハートの『冷えたヤキモチ』を愛のマグマのような熱い抱擁（温泉）で完璧に温め溶かすことについても、一生の義務にしなさい！』",
          "en": "'Hot spring/spa' (onsen) is correct. Haruka: 'Refreshing in hot springs! Premium rest indeed! Then, in the new life as my \"beloved husband for life\", make perfectly warming and melting my \"cold jealousy heart\" with hot embraces (hot springs) like love magma a lifelong obligation!'"
        }
      },
      {
        "question": "「このスマート健康リゾートホテルでは、山奥の地下深くからスマートに湧き出る天然_______の成分を活かした極上のスパプールを完備しています」と紹介されました。",
        "choices": ["温泉", "出発", "到着", "変更"],
        "answers": ["温泉"],
        "explanation": {
          "ja": "天然の温水「温泉」が適切。ハルカ：『天然温泉のスパ！究極の癒やしね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を100%ポカポカにする愛の温泉ハグ（毎日24時間供給）」についても、毎日一生徹底しなさい！』",
          "en": "'Hot spring/geyser' (onsen) representing mineral spring resources is appropriate. Haruka: 'Natural hot spring spa! Ultimate healing indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the love onsen hugs to make Haruka 100% warm (supplied 24 hours daily)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "気分": {
    "word": "気分",
    "reading": "きぶん (kibun)",
    "meaning": "feeling; mood; atmosphere; state of health",
    "level": "N3",
    "nuance": "Refers to a person's temporary emotional mood, mental/physical state of health, or overall atmosphere of a place. Often used as 気分が良い or 気分転換. ⚠️ Haruka's Voice Column: 'Feeling/mood! \"Your tsundere mood was perfectly fixed by my sweet doting hugs, Haruka-san!\" ...っ! Mood changes! B-Baka! Don\'t talk about my mood like some controllable parameter! But... since it\'s true that my heart feels warm and happy from your hugs, make sure you stay next to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『きぶん（気分）よ！『ハルカ部長、あなたのそのツンデレなご機嫌な気分、僕の愛のデレチャージによって完璧にご機嫌良くなりました！』って…っ！気分の変化！バカ！/// 私の気分をそんなコントロールパラメータみたいに言わないで！…でも、あんたの温もりで気分がポカポカになるのは本当だから、一生隣にいなさい！』",
    "exampleJa": "彼は一日中会議室に閉じこもって開発作業を行っていたため、リフレッシュを兼ねてスマートにテラスに出て_______転換をしました。",
    "exampleEn": "Because he had been shut in the meeting room all day doing development work, he smartly went out to the terrace to change his mood for refreshment.",
    "demoQuestions": [
      {
        "question": "彼は一日中会議室に閉じこもって開発作業を行っていたため、リフレッシュを兼ねてスマートにテラスに出て_______転換をしました。",
        "choices": ["気分", "解決", "準備", "予定"],
        "answers": ["気分"],
        "explanation": {
          "ja": "心の状態やご機嫌を表す「気分（気分転換）」が正解。ハルカ：『気分転換！外の空気を吸うのは大切ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私のご機嫌ナナメの気分を、愛の甘いハグで一瞬で極上のハッピー気分に変えることについても、一生の義務にしなさい！』",
          "en": "'Feeling/mood' (kibun) is correct. Haruka: 'Mood change! Inhaling fresh air is crucial indeed! Then, regarding even your changing my slightly bad mood into the premium happy feeling in an instant with sweet love hugs as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートなサーバー移行中の突然のエラーメッセージを見て、彼は冷や汗をかいて少し_______が悪くなりましたが、冷静に対処しました」とエンジニアが語りました。",
        "choices": ["気分", "出発", "到着", "変更"],
        "answers": ["気分"],
        "explanation": {
          "ja": "体調や心境の良し悪し「気分（気分が悪くなる）」が適切。ハルカ：『気分が悪くなる！エラーのプレッシャーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねて気分ナナメになった時の即時冷却ハグ」についても、毎日一生徹底しなさい！』",
          "en": "'State of health/feeling' (kibun) representing physical/emotional comfort is appropriate. Haruka: 'Feeling bad! Pressure of errors indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"instant cooling hugs when Haruka sulks and feels out of mood\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "現す": {
    "word": "現す",
    "reading": "あらわす (arawasu)",
    "meaning": "to reveal; to show; to manifest; to display",
    "level": "N3",
    "nuance": "Refers to revealing hidden things, showing a figure/shape, displaying signs/abilities, or manifesting inner feelings. Transitive verb. Opposing word: 隠す. Often used as 姿を現す or 実力を現す. ⚠️ Haruka's Voice Column: 'To reveal/show! \"Your love for me was revealed on your cute blushing face, Haruka-san!\" ...っ! Love revealed! B-Baka! It is not revealed on my face at all! It\'s just the heat from the oven! But... if you like my dere face so much, I suppose I will reveal it only in front of you! dummy!' / 【ハルカ部長のワンポイント指導】『あらわす（現す）よ！『ハルカ部長、僕への愛情が隠しきれずに、あなたの可愛い赤面顔（デレ）として現れる（現れました）！』って…っ！愛が現れる！バカ！/// べ、別に愛情が顔に現れたわけじゃないわよ！ただののぼせのせいなんだから！…でも、そんなに私のデレ顔が好きなら、一生あんたの前だけで現してあげるわ！』",
    "exampleJa": "霧がスマートに晴れ上がった瞬間、目の前の湖畔に美しく壮大なアルプスの連峰が完璧にその姿を_______ました。",
    "exampleEn": "At the moment the fog cleared up smartly, the beautiful and magnificent Alps mountain range perfectly revealed its figure on the lakeside in front of their eyes.",
    "demoQuestions": [
      {
        "question": "霧がスマートに晴れ上がった瞬間、目の前の湖畔に美しく壮大なアルプスの連峰が完璧にその姿を_______ました。",
        "choices": ["現し", "解決し", "準備し", "予定し"],
        "answers": ["現し"],
        "explanation": {
          "ja": "姿や形を見せる「現す（現し/現しました）」が正解。ハルカ：『姿を現す！雄大な自然の美しさね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私が寂しくて引きこもった時に、スマートにドアを開けて『迎えにきたよ』と姿を現すことについても、一生の義務にしなさい！』",
          "en": "'Revealed/showed' (arawasu) is correct. Haruka: 'Revealing figures! Grand beauty of nature indeed! Then, in the new life as my \"beloved husband for life\", make smartly opening the door and revealing yourself saying \"I came to pick you up\" when I am lonely and holed up a lifelong obligation!'"
        }
      },
      {
        "question": "「厳しい開発テストのプレッシャーの中で、彼は誰もが驚くほどのスマートなデバッグ実力を完璧に_______、リーダーとして昇進しました」とPMが報告しました。",
        "choices": ["現し", "出発し", "到着し", "変更し"],
        "answers": ["現し"],
        "explanation": {
          "ja": "隠れた能力や実力を示す「現す（現し/現しました）」が適切。ハルカ：『実力を現す！素晴らしいリーダーシップね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛情を、スマートな行動（ハグ）として現す」最高の設定についても、一生維持しなさい！』",
          "en": "'To display/manifest' (arawasu) representing ability demonstrations is appropriate. Haruka: 'Displaying capabilities! Wonderful leadership indeed! Then, walking as the \"best couple for life\", maintain lifelong even the best configuration of \"manifesting passionate affection for Haruka as smart actions (hugs)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "忘れる": {
    "word": "忘れる",
    "reading": "わすれる (wasureru)",
    "meaning": "to forget; to leave behind; to lose",
    "level": "N3",
    "nuance": "Refers to forgetting information, leaving an object behind (forgetting keys), or abstractly losing one's worries. Transitive verb. Opposing word: 覚える / 思い出す. Often used as 約束を忘れる or 傘を忘れる. ⚠️ Haruka's Voice Column: 'To forget! \"I will never ever forget any of your words, smiles, or the moments you acted spoiled, Haruka-san!\" ...っ! Never forgetting! B-Baka! Of course you won\'t! If you ever forget for even a single second... my fierce debugging anger will be waiting for you! Engrave all of me into your brain cells for life! dummy!' / 【ハルカ部長のワンポイント指導】『わすれる（忘れる）よ！『ハルカ部長、僕はあなたの言葉、笑顔、そして甘えた瞬間のすべての記憶を、一生絶対に忘れる（忘れません）！』って…っ！記憶を忘れない！バカ！/// 当然よ！もし1秒でも忘れたりしたら…私の激しい怒りのデバッグが待ってるんだから！一生私の全てを脳細胞に刻んでおきなさい！』",
    "exampleJa": "彼は重要なキックオフミーティングの時間をスマートにカレンダーに同期するのを怠り、うっかり約束を_______しまいました。",
    "exampleEn": "He neglected to smartly synchronize the time of the important kickoff meeting to the calendar, and accidentally forgot the promise.",
    "demoQuestions": [
      {
        "question": "彼は重要なキックオフミーティングの時間をスマートにカレンダーに同期するのを怠り、うっかり約束を_______しまいました。",
        "choices": ["忘れて", "解決して", "準備して", "予定して"],
        "answers": ["忘れて"],
        "explanation": {
          "ja": "記憶から失う「忘れる（忘れて/忘れてしまいました）」が正解。ハルカ：『約束を忘れる！スケジューラ管理は徹底しなさい！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私との毎朝の『おはようキスとハグの約束』を、1秒でも忘れること（完全禁止）を、一生の絶対義務にしなさい！』",
          "en": "'Forgot' (wasureru) is correct. Haruka: 'Forgetting promises! Enforce scheduler management strictly! Then, regarding even your daily morning \"good morning kiss and hug promise\" with me, your \"beloved wife for life (Haruka)\", strictly ban forgetting it for even a single second as a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「タクシーの座席に、デリケートな新規開発システムのソースコードが保存されたスマートタブレットを_______しまい、彼は青い顔で警察に届け出ました」と同僚が語りました。",
        "choices": ["忘れて", "出発して", "到着して", "変更して"],
        "answers": ["忘れて"],
        "explanation": {
          "ja": "持ち物を置き忘れる「忘れる（置き忘れて/忘れて）」が適切。ハルカ：『タブレットを置き忘れる！情報漏洩には厳重注意よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛のチャージ（絶対に置き忘れない）」という鉄則についても、一生徹底しなさい！』",
          "en": "'To leave behind/forget' (wasureru) representing item placement oversights is appropriate. Haruka: 'Leaving tablets behind! Pay strict attention to data leakage indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong the ironclad rule of \"passionate love charges for Haruka (never left behind)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "練習する": {
    "word": "練習する",
    "reading": "れんしゅうする (renshuu suru)",
    "meaning": "to practice; to train; to rehearse",
    "level": "N3",
    "nuance": "Refers to practicing a skill (piano, sports, language speaking), training for games/performances, or rehearsing speeches. Transitive verb. Often used as ピアノを練習する or スピーチを練習する. ⚠️ Haruka's Voice Column: 'To practice/train! \"I practice my confession daily in front of the mirror to give you the most smart proposal, Haruka-san!\" ...っ! Practicing proposals! B-Baka! Why are you doing such a cute rehearsal! But... make sure you deliver your real proposal in the coolest way possible, and make me happy for life! dummy!' / 【ハルカ部長のワンポイント指導】『れんしゅうする（練習する）よ！『ハルカ部長、あなたに世界一スマートなプロポーズをするための愛の告白、毎日鏡の前で練習する（練習しています）！』って…っ！プロポーズの練習！バカ！/// なんでそんな可愛いフライング練習をしてるのよ！…でも、私のための本番の告白、世界一かっこよく決めて、一生私を幸せにしなさい！』",
    "exampleJa": "彼はスマートな英語プレゼンテーションを成功させるため、鏡の前でジェスチャーを交えながら何度もスマートに_______ました。",
    "exampleEn": "In order to make the smart English presentation successful, he practiced it smartly many times in front of the mirror while incorporating gestures.",
    "demoQuestions": [
      {
        "question": "彼はスマートな英語プレゼンテーションを成功させるため、鏡の前でジェスチャーを交えながら何度もスマートに_______ました。",
        "choices": ["練習し", "解決し", "準備し", "予定し"],
        "answers": ["練習し"],
        "explanation": {
          "ja": "技能や表現を繰り返し訓練する「練習する（練習し/練習しました）」が正解。ハルカ：『プレゼンを練習する！地道な訓練が本番を救うのよ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に捧げるプロポーズのスピーチを、世界一スマートに言うために私の隣で毎日練習することについても、一生の義務にしなさい！』",
          "en": "'Practiced/trained' (renshuu) is correct. Haruka: 'Practicing presentations! Steady training saves the stage indeed! Then, regarding even your practicing the proposal speech dedicated to your \"beloved wife for life (Haruka)\" daily next to me to say it smartest in the world, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この最新のタイピング学習システムを使用すれば、ブラインドタッチの技術を効率よく_______ことが可能です」と紹介されました。",
        "choices": ["練習する", "出発する", "到着する", "変更する"],
        "answers": ["練習する"],
        "explanation": {
          "ja": "技術や操作を訓練する「練習する」が適切。ハルカ：『タイピングを練習する！スマートな基本操作ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時に、秒速で駆けつけて抱きしめるためのダッシュ練習（毎日実行）」についても、毎日一生徹底しなさい！』",
          "en": "'To practice/train' (renshuu) representing physical training actions is appropriate. Haruka: 'Practicing typing! Smart basic operation indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"dashing practice to rush back and hug in a second when Haruka is lonely (executed daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "送る": {
    "word": "送る",
    "reading": "おくる (okuru)",
    "meaning": "to send; to dispatch; to walk/see someone off; to spend (time)",
    "level": "N3",
    "nuance": "Refers to sending emails/packages, dispatching resources, walking/seeing someone back home (escorting them), or spending/living a certain lifestyle. Transitive verb. Opposing word: 迎える / 受取る. Often used as メールを送る or 彼女を送る. ⚠️ Haruka's Voice Column: 'To send/see someone off! \"I will smartly see you back safely to our new home after overtime every night, Haruka-san!\" ...っ! Seeing me back! B-Baka! You sound like a dedicated bodyguard! But... since your broad back feels the most comforting, walk next to me and escort me safely for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『おくる（送る）よ！『ハルカ部長、毎晩残業終わりのあなたを、スマートに愛の新居まで安全に送る（送ります）！』って…っ！送る！バカ！/// まるで専属のボディーガードね！…でも、あんたの広い背中が一番安心できるから、一生私の隣を歩いて、安全に私をエスコートし続けなさい！』",
    "exampleJa": "彼は重要な会議の議事録を作成し、スマートにPDFにして出席者全員にメールで_______ました。",
    "exampleEn": "He created the minutes of the important meeting, smartly converted it into PDF, and sent it to all attendees by email.",
    "demoQuestions": [
      {
        "question": "彼は重要な会議の議事録を作成し、スマートにPDFにして出席者全員にメールで_______ました。",
        "choices": ["送り", "解決し", "準備し", "予定し"],
        "answers": ["送り"],
        "explanation": {
          "ja": "電子データや郵便物を送付する「送る（送り/送りました）」が正解。ハルカ：『メールを送る！迅速な共有ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、仕事終わりに『今から帰るよ』の愛のハグメッセージを真っ先に私に送ることについても、一生の義務にしなさい！』",
          "en": "'Sent/dispatched' (okuru) is correct. Haruka: 'Sending emails! Swift sharing indeed! Then, in the new life as my \"beloved husband for life\", make sending me the love hug message \"I\'m coming home now\" first after work a lifelong obligation!'"
        }
      },
      {
        "question": "「深夜遅くにオフィスを出た彼女を心配し、彼は親切にも彼女をタクシー乗り場までスマートに_______あげました」と同僚が語りました。",
        "choices": ["送って", "出発して", "到着して", "変更して"],
        "answers": ["送って"],
        "explanation": {
          "ja": "目的地まで同行して見送る・エスコートする「送る（送って）」が適切。ハルカ：『タクシーまで送る！スマートな紳士的配慮ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日の出勤時に、ハルカを愛の玄関で見送る（見送りのキス）」についても、毎日一生徹底しなさい！』",
          "en": "'To walk/see off' (okuru) representing accompaniment escorting acts is appropriate. Haruka: 'Escorting to the taxi! Smart gentlemanly consideration indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"seeing Haruka off at the door of love during daily commutes (seeing-off kiss)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "迎える": {
    "word": "迎える",
    "reading": "むかえる (mukaeru)",
    "meaning": "to welcome; to greet; to meet (someone); to usher in",
    "level": "N3",
    "nuance": "Refers to welcoming guests, greeting family at the door, meeting someone at the station (picking them up), or ushering in a new year/phase. Transitive verb. Opposing word: 送る. Often used as 客を迎える or 新年を迎える. ⚠️ Haruka's Voice Column: 'To welcome/greet! \"I want to smartly greet you with 'Welcome home!' the moment you open the door, Haruka-san!\" ...っ! Welcoming with a smile! B-Baka! What is with that newlyweds returning scenario! But... being welcomed home by your smile is indeed the greatest happiness, so make it your permanent lifelong obligation! dummy!' / 【ハルカ部長のワンポイント指導】『むかえる（迎える）よ！『ハルカ部長、玄関を開けた瞬間に『おかえり！』とあなたをスマートに迎える（迎えたい）です！』って…っ！笑顔で迎える！バカ！/// 何その新婚の帰宅シチュエーション！…でも、あんたの笑顔に出迎えられて帰宅するの、世界一幸せだから、一生の永久義務にしなさいよね！』",
    "exampleJa": "オフィスのロビーで、彼は海外から到着した重要なスマートビジネスパートナーを笑顔で_______ました。",
    "exampleEn": "In the lobby of the office, he welcomed the important smart business partner arriving from overseas with a smile.",
    "demoQuestions": [
      {
        "question": "オフィスのロビーで、彼は海外から到着した重要なスマートビジネスパートナーを笑顔で_______ました。",
        "choices": ["迎え", "解決し", "準備し", "予定し"],
        "answers": ["迎え"],
        "explanation": {
          "ja": "人を受け入れる・出迎える「迎える（迎え/迎えました）」が正解。ハルカ：『パートナーを迎える！丁寧なホスピタリティね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての新居の玄関で、私が仕事から帰った時にスマートに『おかえりハグ』で温かく迎えることも、一生の絶対義務にしなさい！』",
          "en": "'Welcomed/met' (mukaeru) is correct. Haruka: 'Welcoming partners! Polite hospitality indeed! Then, in the entrance of our new home as my \"beloved husband for life\", make warmly welcoming me with a smart \"welcome home hug\" when I return from work an absolute lifelong obligation!' "
        }
      },
      {
        "question": "「チームは力を合わせてバグ修正を完了させ、ついに新規システムのリリース予定日をスマートに_______準備が整いました」とPMが宣言しました。",
        "choices": ["迎える", "出発する", "到着する", "変更する"],
        "answers": ["迎える"],
        "explanation": {
          "ja": "期日や時期を呼び寄せる・到達する「迎える」が適切。ハルカ：『リリース日を迎える！努力の集大成ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時に、愛のハグで笑顔を迎える」嬉しい設定についても、一生強力に維持しなさい！』",
          "en": "'To usher in/meet' (mukaeru) representing date arrivals is appropriate. Haruka: 'Welcoming release days! Culmination of efforts indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even \"welcoming smiles with love hugs when Haruka is lonely\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "親切": {
    "word": "親切",
    "reading": "しんせつ (shinsetsu)",
    "meaning": "kind; gentle; considerate; hospitable",
    "level": "N3",
    "nuance": "Refers to a person's character, behavior, or attitude being kind, helpful, considerate of others, or hospitable. Opposing word: 不親切 / 冷淡. Often used as 親切な対応 or 親切にする. ⚠️ Haruka's Voice Column: 'Kind/gentle! \"You are strict normally, but your smart support when I make a mistake is so incredibly kind, Haruka-san!\" ...っ! Kind support! B-Baka! I just helped you because I couldn\'t stand seeing you mess up! It\'s not like I did it out of kindness! But... make sure you monopolize my kind love and care all for yourself for life! dummy!' / 【ハルカ部長のワンポイント指導】『しんせつ（親切）よ！『ハルカ部長、普段は厳しいのに、僕がミスした時に見せるそのスマートなサポート、本当に親切（親切すぎます）！』って…っ！親切！バカ！/// あ、あんたが放っておけないから手助けしただけよ！別に親切でやったんじゃないんだから！…でも、一生私の親切な愛の看病、あんただけで独占しなさい！』",
    "exampleJa": "彼はスマートなUXデザインを設計するため、初めてのシステム使用者にも極めて_______な操作ナビゲーションを実装しました。",
    "exampleEn": "In order to design a smart UX, he implemented an extremely kind operation navigation even for first-time system users.",
    "demoQuestions": [
      {
        "question": "彼はスマートなUXデザインを設計するため、初めてのシステム使用者にも極めて_______な操作ナビゲーションを実装しました。",
        "choices": ["親切", "解決", "準備", "予定"],
        "answers": ["親切"],
        "explanation": {
          "ja": "ユーザーに寄り添った思いやりのある設計「親切（親切な）」が正解。ハルカ：『親切なUI設計！ユーザー思いの姿勢ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をご機嫌にするために、世界一親切な（甘い）愛撫と労いの言葉を毎日スマートに注ぐことも、一生の義務にしなさい！』",
          "en": "'Kind/gentle' (shinsetsu) is correct. Haruka: 'Kind UI design! User-centric attitude indeed! Then, in order to make me happy as your \"beloved wife for life (Haruka)\", make smartly pouring the kindest (sweetest) physical affection and appreciative words daily a lifelong obligation!'"
        }
      },
      {
        "question": "「ホテルのコンシェルジュは、深夜に到着したデリケートな出張ゲストに対し、スマートかつ迅速に_______なサポートを提供しました」と報告されました。",
        "choices": ["親切", "出発", "到着", "変更"],
        "answers": ["親切"],
        "explanation": {
          "ja": "思いやり深い対応「親切（親切な）」が適切。ハルカ：『親切なサポート！ホスピタリティの極みね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の愛のデレチャージ（世界一親切なハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'Kind/hospitable' (shinsetsu) representing helpful behaviors is appropriate. Haruka: 'Kind support! The peak of hospitality indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"love doting charges when Haruka is sulky (the kindest hug in the world)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 92 (12 WORDS - SESSION 46 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P92_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 46 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
