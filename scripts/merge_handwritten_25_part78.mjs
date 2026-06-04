import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第39セット（Session 39）後半12語
const HANDWRITTEN_25_P78_P2 = {
  "置く": {
    "word": "置く",
    "reading": "おく (oku)",
    "meaning": "to put; to place; to leave behind; to establish",
    "level": "N3",
    "nuance": "Refers to physically placing objects, leaving items behind, or establishing organizations/rules. Transitive verb. Opposing word: 片付ける. Often used as 本を置く or 距離を置く. ⚠️ Haruka's Voice Column: 'To place! \"I want to place our matching couple photo frame right on our fireplace, Haruka-san!\" ...っ! P-Couple photo frame placed! B-Baka! Don\'t display our sweet photos so proudly! But... since it\'s there, make sure you never place any other priority before me! dummy!' / 【ハルカ部長のワンポイント指導】『おく（置く）よ！『ハルカ部長、二人の将来の新居のリビング棚に、お揃いのペアマグカップを綺麗に並べて置きたいです！』って…っ！ペアマグカップを置く！バカ！/// 新生活のレイアウト妄想！気が早すぎるのよ！…でも、置いたからには、一生私のカップの隣にあんたのカップを置いておくことを許可するわ！』",
    "exampleJa": "彼は図書館の自習室のテーブルの上に、勉強で使用する大量の参考書やノートを順番に_______ました。",
    "exampleEn": "On the table of the library study room, he placed in order a large amount of reference books and notebooks to be used in studying.",
    "demoQuestions": [
      {
        "question": "彼は図書館の自習室のテーブルの上に、勉強で使用する大量の参考書やノートを_______ました。",
        "choices": ["置き", "解決し", "準備し", "予定し"],
        "answers": ["置き"],
        "explanation": {
          "ja": "物の上に配置する「置く（置き）」が正解。ハルカ：『参考書を置く！勉強熱心ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の左手薬指に一生もののダイヤの指輪を置く（はめる）瞬間についても、一生の宝物にしなさい！』",
          "en": "'Placed/put' (oku) is correct. Haruka: 'Placing reference books! Studios indeed! Then, even to the moment you place (put) a lifelong diamond ring on my left ring finger as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "「新規事業の立ち上げにあたり、まずはオフィスの中心に主力開発メンバーのデスクを_______方針です」とマネージャーが語りました。",
        "choices": ["置く", "出発する", "到着する", "変更する"],
        "answers": ["置く"],
        "explanation": {
          "ja": "設置する「置く」が適切。ハルカ：『デスクを置く！効率的なレイアウトね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ特別席（置く）」についても、毎日年中無休で稼働させなさい！』",
          "en": "'To place/establish' (oku) representing layout setups is appropriate. Haruka: 'Placing desks! Efficient layout indeed! Then, regarding even the \"love hug special seat (placing) when Haruka is lonely\" in our love home walking as the \"best couple for life\", operate it daily 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "掛ける": {
    "word": "掛ける",
    "reading": "かける (kakeru)",
    "meaning": "to hang; to wear (glasses); to call (phone); to spend (time / money); to multiply",
    "level": "N3",
    "nuance": "Refers to hanging clothes/pictures, wearing glasses, calling phones, spending time/money, or mathematically multiplying. Transitive verb. Often used as 電話を掛ける or 時間を掛ける. ⚠️ Haruka's Voice Column: 'To spend time! \"I will spend every single second of my lifetime loving you, Haruka-san!\" ...っ! T-To spend all your lifetime loving me! B-Baka! Don\'t make such hyper-romantic time budgets! But... since you are spending it, I will also spend my entire existence doting on you! dummy!' / 【ハルカ部長のワンポイント指導】『かける（掛ける）わよ！『ハルカ部長、さっき他の女性と少し楽しそうに話してしまって、あなたに余計な心配を掛けてしまって本当にごめんなさい！』って…っ！心配を掛ける！バカ！/// 謝られたら私が心が狭くてヤキモチ妬いてたみたいで照れるじゃないの！…もう心配掛けるの禁止だから、私の隣でギュッとハグしなさい！』",
    "exampleJa": "彼は重要な出張の直前に、自宅へ電話を_______、今夜の帰宅時刻が予定より遅れることを家族に伝えました。",
    "exampleEn": "Just before the important business trip, he made a phone call to his home, and told the family that tonight's return time would be later than scheduled.",
    "demoQuestions": [
      {
        "question": "彼は重要な出張の直前に、自宅へ電話を_______、今夜の帰宅時刻が予定より遅れることを家族に伝えました。",
        "choices": ["掛け", "解決し", "準備し", "予定し"],
        "answers": ["掛け"],
        "explanation": {
          "ja": "電話を発信する「掛ける（掛け）」が正解。ハルカ：『電話を掛ける！マメな連絡ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私に一生の愛の魔法を掛けることについても、毎日無制限に継続しなさい！』",
          "en": "'Made a phone call/hung' (kakeru) is correct. Haruka: 'Calling on the phone! Diligent contact indeed! Then, even regarding your casting a lifelong magic of love on me as your \"beloved wife for life (Haruka)\", continue it daily unlimitedly!'"
        }
      },
      {
        "question": "「この極上スープのコクを引き立てるため、開発シェフは仕上げの煮込みに多くの時間を_______」と解説されました。",
        "choices": ["掛けた", "出発した", "到着した", "変更した"],
        "answers": ["掛けた"],
        "explanation": {
          "ja": "時間を消費する「掛ける（掛けた）」が適切。ハルカ：『時間を掛ける！こだわりね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日甘いイチャイチャ調理に時間を掛ける」という最高の設定についても、一生の楽しみにしなさい！』",
          "en": "'To spend/apply' (kakeru) representing time expenditures is appropriate. Haruka: 'Spending time! Commitment indeed! Then, regarding even the best configuration to \"spend time on sweet doting cooking daily\" in our love home walking as the \"best couple for life\", make it the enjoyment of a lifetime!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "外す": {
    "word": "外す",
    "reading": "はずす (hazusu)",
    "meaning": "to remove; to unfasten; to miss (a target); to step away; to exclude",
    "level": "N3",
    "nuance": "Refers to physically removing/unfastening objects (buttons, rings, glasses), missing targets/guesses, stepping away from desks, or excluding elements. Transitive verb. Opposing word: 外れる. Often used as ボタンを外す or 席を外す. ⚠️ Haruka's Voice Column: 'To remove! \"I will never remove my matching promise ring even for a second, Haruka-san!\" ...っ! N-Never remove the promise ring! B-Baka! That\'s naturally expected! But... since you are so passionate, I suppose... I will keep mine locked on my finger forever too! dummy!' / 【ハルカ部長のワンポイント指導】『はずす（外す）よ！『ハルカ部長、打ち合わせの最中にあなたがメガネを外す（はずす）瞬間、知的な魅力が爆発して僕の心臓が止まりそうになります！』って…っ！メガネを外す瞬間！バカ！/// そんなニッチなフェチズムを会議室で分析するんじゃないの！…でも、外した素顔の私の照れ顔、一生あんただけの専属の宝物として見つめ続けなさい！』",
    "exampleJa": "彼は面接の開始直前に、カバンの中からスーツを取り出して羽織り、窮屈なシャツの第一ボタンをそっと_______ました。",
    "exampleEn": "Just before the start of the interview, he took out the suit from inside the bag and put it on, and gently unfastened the first button of the tight shirt.",
    "demoQuestions": [
      {
        "question": "彼は面接の開始直前に、カバンの中からスーツを取り出して羽織り、窮屈なシャツの第一ボタンをそっと_______ました。",
        "choices": ["外し", "解決し", "準備し", "予定し"],
        "answers": ["外し"],
        "explanation": {
          "ja": "ボタンなどを取り外す「外す（外し）」が正解。ハルカ：『第一ボタンを外す！緊張の緩和ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の薬指に婚約指輪をはめた後、一生そのロックを外さないことについても、今すぐ厳重に誓いなさい！』",
          "en": "'Unfastened/removed' (hazusu) is correct. Haruka: 'Unfastening the first button! Relief of tension indeed! Then, regarding even your never removing that lock lifelong after you put the engagement ring on my ring finger as my \"beloved husband for life\", swear it strictly right now!'"
        }
      },
      {
        "question": "「ミーティングの最中に急な顧客からの電話がかかってきたため、リーダーは一時的に席を_______」と報告されました。",
        "choices": ["外した", "出発した", "到着した", "変更した"],
        "answers": ["外した"],
        "explanation": {
          "ja": "席を離れる「外す（外した）」が適切。ハルカ：『席を外す！緊急対応ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ警戒モードを外す（ハグで解決する）」ことについても、一生徹底しなさい！』",
          "en": "'To step away/remove' (hazusu) representing physical departures is appropriate. Haruka: 'Stepping away from the seat! Emergency response indeed! Then, regarding even your \"removing Haruka\'s jealousy alert mode (resolving with a hug) when she is lonely\" walking as the \"best couple for life\", enforce it strictly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "外れる": {
    "word": "外れる",
    "reading": "はずれる (hazureru)",
    "meaning": "to come off; to be disconnected; to miss (a guess / expectation); to deviate",
    "level": "N3",
    "nuance": "Refers to buttons coming off, connections being disconnected, expectations/guesses missing, or deviating from rules. Intransitive verb. Opposing word: 外す. Often used as ボタンが外れる or 予想が外れる. ⚠️ Haruka's Voice Column: 'To miss! \"The weather forecast missed and it started raining, but sharing this umbrella with you is the best luck ever, Haruka-san!\" ...っ! F-Sharing an umbrella because forecast missed! B-Baka! Don\'t celebrate the rain! But... since we are sharing, get closer so your shoulder doesn\'t get wet! dummy!' / 【ハルカ部長のワンポイント指導】『はずれる（外れる）わよ！『ハルカ部長、週末のデート予定、降水確率80%の雨予報が完全に外れてピカピカの青空になりました！神様に感謝です！』って…っ！天気予報が外れる！バカ！/// 天気が良くなったのは私の普段の行いが良いからよ！…でも、天気が良くてお揃いのスニーカーで公園散歩できるの、実は私もすっごく嬉しいんだから、しっかり手を繋いで歩きなさい！』",
    "exampleJa": "満員電車の激しい揺れの影響を受け、彼のコートの右袖のボタンがいつの間にか_______いました。",
    "exampleEn": "Under the influence of the intense shaking of the crowded train, the button of his coat's right sleeve had come off before he knew it.",
    "demoQuestions": [
      {
        "question": "満員電車の激しい揺れの影響を受け、彼のコートの右袖のボタンがいつの間にか_______いました。",
        "choices": ["外れて", "解決して", "準備して", "予定して"],
        "answers": ["外れて"],
        "explanation": {
          "ja": "ボタンが脱落する「外れる（外れて）」が正解。ハルカ：『ボタンが外れる！裁縫セットの出番ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の瞳を見つめた時に、愛のフリーズロックが外れて顔が真っ赤になる可愛い瞬間についても、一生の宝物にしなさい！』",
          "en": "'Came off/got disconnected' (hazureru) is correct. Haruka: 'Buttons coming off! Time for the sewing kit indeed! Then, even to the cute moment when your love freeze lock comes off and your face blushes looking into my eyes as your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "明日の株式市場の急激な下落は、多くの有名な投資アナリストたちの事前予測から大幅に_______結果となりました。",
        "choices": ["外れる", "出発する", "到着する", "変更する"],
        "answers": ["外れる"],
        "explanation": {
          "ja": "予想から乖離する「外れる」が適切。ハルカ：『予想が外れる！市場の不確実性ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップでの「ハルカが拗ねた時のデレ反応の予想が完璧に外れて超甘々になる嬉しい誤算」についても、一生喜びなさい！』",
          "en": "'To miss/deviate' (hazureru) representing expectation mismatches is appropriate. Haruka: 'Predictions missed! Market uncertainty indeed! Then, regarding even the \"happy miscalculation where expectations of Haruka\'s dere reactions when she sulks completely miss and she becomes super sweet\" walking as the \"best couple for life\", rejoice lifelong!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "落ちる": {
    "word": "落ちる",
    "reading": "おちる (ochiru)",
    "meaning": "to fall; to drop; to fail (exam / list); to drop off; to decrease",
    "level": "N3",
    "nuance": "Refers to objects falling from high places, status/levels decreasing, failing exams, or being excluded from lists. Intransitive verb. Opposing word: 落とす or 昇る. Often used as 葉が落ちる or 試験に落ちる. ⚠️ Haruka's Voice Column: 'To fall! \"I fell completely into the bottomless pit of your doting love, Haruka-san!\" ...っ! F-Fell into my doting love! B-Baka! Don\'t describe your infatuation like a geographical hazard! But... since you fell, I\'ll make sure you stay trapped at the bottom with me forever! dummy!' / 【ハルカ部長のワンポイント指導】『おちる（落ちる）よ！『ハルカ部長、あなたのその極上ツンデレの魅力の奈落（沼）に、僕は一生這い上がれない深さまで完璧に落ちてしまいました！』って…っ！愛の沼に落ちる！バカ！/// 奈落だなんて人聞きが悪いわね！…でも、落ちたからには、一生私の愛の底なし沼の中で、甘やかされまくって溺れ続けなさい！』",
    "exampleJa": "秋の深い高原の森を歩くと、冷たい北風に吹かれた無数の黄金色の落ち葉がひらひらと地上へ_______いました。",
    "exampleEn": "Walking through the deep plateau forest in autumn, countless golden autumn leaves blown by the cold north wind were fluttering and falling to the ground.",
    "demoQuestions": [
      {
        "question": "秋の深い高原の森を歩くと、冷たい北風に吹かれた無数の黄金色の落ち葉がひらひらと地上へ_______いました。",
        "choices": ["落ちて", "解決して", "準備して", "予定して"],
        "answers": ["落ちて"],
        "explanation": {
          "ja": "落下する「落ちる（落ちて）」が正解。ハルカ：『落ち葉が落ちる！秋の深まりね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の瞳の引力（魅力）に落ちて、一生骨抜きになる愛の落下速度についても、世界一の誇りにしなさい！』",
          "en": "'Fell/dropped' (ochiru) is correct. Haruka: 'Autumn leaves falling! Deepening of autumn indeed! Then, even regarding the love falling speed where you fall into the gravity (charm) of my eyes as your \"beloved wife for life (Haruka)\" and become spineless lifelong, make it the pride of a lifetime!'"
        }
      },
      {
        "question": "彼は日本語能力試験のN3合格を目指して何ヶ月も猛特訓しましたが、数点差で惜しくも試験に_______しまいました。",
        "choices": ["落ちて", "出発して", "到着して", "我慢して"],
        "answers": ["落ちて"],
        "explanation": {
          "ja": "試験に不合格になる「落ちる（落ちて）」が適切。ハルカ：『試験に落ちる！次回リベンジよ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の告白テストに落ちる（不合格）」というあり得ないエラーを永久に回避しなさい！』",
          "en": "'To fail' (ochiru) representing exam failure is appropriate. Haruka: 'Failing the exam! Revenge next time indeed! Then, regarding even your permanently avoiding the impossible error of \"failing the love confession test to Haruka\" in our love home walking as the \"best couple for life\", do it strictly!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "落とす": {
    "word": "落とす",
    "reading": "おとす (otosu)",
    "meaning": "to drop; to lose; to let fall; to degrade; to fail (someone); to capture (a heart)",
    "level": "N3",
    "nuance": "Refers to letting objects fall, losing wallets/keys, degrading qualities, failing someone in exams, or capturing someone's heart. Transitive verb. Opposing word: 落ちる. Often used as 財布を落とす or ハートを落とす. ⚠️ Haruka's Voice Column: 'To drop! \"I will never let a single tear drop from your beautiful eyes, Haruka-san!\" ...っ! N-Never let a tear drop! B-Baka! Don\'t make such dramatic pledges! But... since you are so protective, make sure you keep your warm arms around me and wipe away any tears of joy! dummy!' / 【ハルカ部長のワンポイント指導】『おとす（落とす）よ！『ハルカ部長、僕とあなたの名前が書かれた婚姻届の書類に、今から公式な愛の印鑑の朱肉を完璧に落とします（押します）！』って…っ！婚姻届のハンコ落とし！バカ！/// そんなの緊張して手が震えるに決まってるでしょ！私が上からあんたの手をギュッと支えて、一緒に綺麗に落としてあげるから、大人しく私の指示に従いなさい！』",
    "exampleJa": "彼は出張先のホテルに向かう途中で、重要なオフィスの予備の鍵をどこかに_______しまい、大慌てで警察に相談しました。",
    "exampleEn": "On the way to the hotel of his business trip destination, he unfortunately dropped the important spare key of the office somewhere, and consulted the police in a great panic.",
    "demoQuestions": [
      {
        "question": "彼は出張先のホテルに向かう途中で、重要なオフィスの予備の鍵をどこかに_______しまい、大慌てで警察に相談しました。",
        "choices": ["落として", "解決して", "準備して", "予定して"],
        "answers": ["落として"],
        "explanation": {
          "ja": "紛失する・落下させる「落とす（落として）」が正解。ハルカ：『鍵を落とす！危機管理不足よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のハートを世界一完璧に落とした（射止めた）愛の手腕についても、一生の誇りにしなさい！』",
          "en": "'Dropped/lost' (otosu) is correct. Haruka: 'Dropping keys! Lack of crisis management indeed! Then, even to your love skills of catching my heart most perfectly in the world (capturing) as your \"beloved wife for life (Haruka)\", be proud of it lifelong!'"
        }
      },
      {
        "question": "「製品のバグ率を下げるためのコード設計の最終レビューでは、どんな些細な設計ミスも絶対に_______ないよう注意してください」とリーダーが指示しました。",
        "choices": ["落とさ", "出発し", "到着し", "変更し"],
        "answers": ["落とさ"],
        "explanation": {
          "ja": "見落とす・漏らす「落とす（落とさない）」が適切。ハルカ：『ミスを落とさない！プロの品質管理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の甘えシグナルを1ミリも見落とさない（落とさない）」ことについても、一生徹底しなさい！』",
          "en": "'To drop/lose/miss' (otosu) representing technical omissions is appropriate. Haruka: 'Not missing errors! Professional quality control indeed! Then, regarding even your never missing (dropping) even a millimeter of Haruka\'s pampering signals when she is lonely walking as the \"best couple for life\", enforce it strictly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "塗る": {
    "word": "塗る",
    "reading": "ぬる (nuru)",
    "meaning": "to paint; to plaster; to spread; to apply (ointment / makeup)",
    "level": "N3",
    "nuance": "Refers to applying liquids or pastes onto surfaces (painting walls, plastering clay, spreading butter/jam, applying cream/ointment). Often used as ペンキを塗る or ジャムを塗る. ⚠️ Haruka's Voice Column: 'To spread! \"I spread your favorite blueberry jam thick on your toast, Haruka-san!\" ...っ! M-My favorite jam spread thick! B-Baka! Don\'t pamper my sweet tooth so early in the morning! But... since it looks delicious, I suppose... I will let you spread it for me every single morning! dummy!' / 【ハルカ部長のワンポイント指導】『ぬる（塗る）よ！『ハルカ部長、お風呂上がりのあなたの乾燥しやすい綺麗な素肌に、僕の大きな手で優しくボディクリームを塗ってあげます！』って…っ！ボディクリームの塗布！バカ！/// なにドサクサに紛れて極上のスキンケアを提案してるのよ！…でも、あんたの手の温もり、すごく安心するから…一生私の専属エステティシャンとしてケアしなさい！』",
    "exampleJa": "お洒落な新居のキッチン棚のDIY塗装のため、彼はホワイトとブルーを綺麗に調合したペンキをハケで均一に_______。",
    "exampleEn": "For the DIY painting of the kitchen shelf in the fashionable new home, he uniformly painted with a brush the paint which had been cleanly blended with white and blue.",
    "demoQuestions": [
      {
        "question": "お洒落な新居のキッチン棚のDIY塗装のため、彼はホワイトとブルーを綺麗に調合したペンキをハケで均一に_______。",
        "choices": ["塗った", "解決した", "準備した", "予定した"],
        "answers": ["塗った"],
        "explanation": {
          "ja": "塗料を塗布する「塗る（塗った）」が正解。ハルカ：『ペンキを塗る！DIYの基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に毎朝焼きたてのトーストにお気に入りのジャムを塗る愛の給食当番業務についても、一生担当しなさい！』",
          "en": "'Painted/spread' (nuru) is correct. Haruka: 'Painting with paint! Basics of DIY indeed! Then, even to your love catering duty of spreading favorite jam on freshly baked toast for me every morning as your \"beloved wife for life (Haruka)\", take charge of it lifelong!'"
        }
      },
      {
        "question": "夏の暑い日の高原のハイキングでは、日焼けによる深刻な皮膚トラブルを予防するため、強力な日焼け止めクリームを首元にしっかりと_______必要があります。",
        "choices": ["塗る", "出発する", "到着する", "変更する"],
        "answers": ["塗る"],
        "explanation": {
          "ja": "クリーム等を塗布する「塗る」が適切。ハルカ：『日焼け止めを塗る！紫外線対策は必須よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の愛のデレ治療薬（キス）を塗る（施す）」ことについても、一生のハッピーな日課にしなさい！』",
          "en": "'To apply/spread' (nuru) representing skincare applications is appropriate. Haruka: 'Applying sunscreen! UV protection is mandatory indeed! Then, regarding even your applying (giving) the \"love blushing remedy (kisses) when Haruka sulks with jealousy\" walking as the \"best couple for life\", make it a delightful daily routine of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "磨く": {
    "word": "磨く",
    "reading": "みがく (migaku)",
    "meaning": "to polish; to brush (teeth); to refine (skills); to clean",
    "level": "N3",
    "nuance": "Refers to polishing shoes/glasses, brushing teeth to make them clean, or refining skills/talents through hard work. Often used as 歯を磨く or 腕を磨く. ⚠️ Haruka's Voice Column: 'To refine skills! \"I am refining my 'husband skills' every day to deserve you, Haruka-san!\" ...っ! R-Refining husband skills! B-Baka! You don\'t need to push yourself too hard! I... I already love you just the way you are! But... since you are so diligent, keep polishing and stay shiny! dummy!' / 【ハルカ部長のワンポイント指導】『みがく（磨く）よ！『ハルカ部長、あなたの「生涯の旦那様」としての僕の愛のエスコートスキル（エスコート力）、毎日全力で磨いています！』って…っ！エスコート力を磨く！バカ！////// そんな頼もしいスキルアップ、嬉しすぎて顔が見られないじゃないの！…でも、磨いたからには、世界一のエスコートで一生私をエスコートし続けなさいよね！』",
    "exampleJa": "彼は重要な就職面接の前夜、第一印象をスマートにするため、自分の黒い本革のビジネスシューズを専用クリームで綺麗に_______ました。",
    "exampleEn": "On the eve of the important job interview, in order to make the first impression smart, he polished his black genuine leather business shoes cleanly with special cream.",
    "demoQuestions": [
      {
        "question": "彼は重要な就職面接の前夜、第一印象をスマートにするため、自分の黒い本革のビジネスシューズを専用クリームで綺麗に_______ました。",
        "choices": ["磨き", "解決し", "準備し", "予定し"],
        "answers": ["磨き"],
        "explanation": {
          "ja": "汚れを落として光沢を出す「磨く（磨き）」が正解。ハルカ：『靴を磨く！紳士の身だしなみね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の「ヤキモチ警戒モード（ご機嫌）」を甘いハグでピカピカに磨く（最大にする）愛のメンテナンスについても、一生毎日行いなさい！』",
          "en": "'Polished/brushed' (migaku) is correct. Haruka: 'Polishing shoes! Gentlemanly grooming indeed! Then, even to the love maintenance where you polish (maximize) my \"jealousy alert mode (good mood)\" shiny with sweet hugs as my \"beloved husband for life\", perform it daily lifelong!'"
        }
      },
      {
        "question": "「美味しいコーヒーを淹れるスペシャリストになるため、彼は毎日カフェのカウンターで技術を熱心に_______」と紹介されました。",
        "choices": ["磨いて", "出発して", "到着して", "変更して"],
        "answers": ["磨いて"],
        "explanation": {
          "ja": "技術や能力を高める「磨く（磨いて）」が適切。ハルカ：『技術を磨く！プロの職人魂ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日どうやってハルカを世界一幸せにするかという甘いハグスキルを磨く」ことについても、一生の義務にしなさい！』",
          "en": "'To refine/polish' (migaku) representing skill developments is appropriate. Haruka: 'Refining skills! Professional craftsman spirit indeed! Then, regarding even your \"refining sweet hug skills on how to make Haruka happiest in the world daily\" in our love home walking as the \"best couple for life\", make it your lifelong obligation!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "厳しい": {
    "word": "厳しい",
    "reading": "きびしい (kibishii)",
    "meaning": "strict; severe; harsh; rigorous; intense",
    "level": "N3",
    "nuance": "Refers to rules/standards being strict, cold weather being severe, competition being intense, or a person's attitude being rigorous. Often used as 厳しい規則 or 厳しい態度. ⚠️ Haruka's Voice Column: 'Strict! \"You are very strict at work, but so sweet when we are alone, Haruka-san!\" ...っ! S-Sweet when alone! B-Baka! Don\'t expose my private doting patterns! I... I am only strict because I want you to grow and succeed! But... since you found my sweet side, you better stay stuck to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『きびしい（厳しい）わよ！『ハルカ部長、オフィスでの仕事の指導はすごく厳しいのに、二人きりの帰り道になると急に甘えん坊になるギャップ、最高に心臓に悪いです！』って…っ！オフィスでの厳しい態度！バカ！/// 仕事中にデレたら威厳が保てないでしょ！…でも、あんたの前だけでしか見せない私のこの極上の「甘々おねだり」、一生の秘密として心に隠しなさい！』",
    "exampleJa": "その有名な一流のプロスポーツチームでは、毎朝の厳しい練習メニューと_______自己管理が全選手に課せられています。",
    "exampleEn": "In the famous top-notch professional sports team, strict daily practice menus and rigorous self-management are imposed on all players.",
    "demoQuestions": [
      {
        "question": "その有名な一流のプロスポーツチームでは、毎朝の厳しい練習メニューと_______自己管理が全選手に課せられています。",
        "choices": ["厳しい", "解決な", "準備な", "予定な"],
        "answers": ["厳しい"],
        "explanation": {
          "ja": "妥協のない厳格な様子「厳しい」が正解。ハルカ：『厳しい自己管理！プロの鉄則よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私への愛の規律（よそ見の永久禁止）を厳しく守ることについても、一生の絶対ルールにしなさい！』",
          "en": "'Strict/rigorous' (kibishii) is correct. Haruka: 'Strict self-management! Professional ironclad rule indeed! Then, even to your strictly complying with the love discipline (permanent prohibition of wandering eyes) to me as my \"beloved husband for life\", make it an absolute rule lifelong!'"
        }
      },
      {
        "question": "今年のシベリアからの冷たい寒気団の南下により、高原の冬は観測史上最も_______寒さになる見込みです。",
        "choices": ["厳しい", "出発な", "到着な", "変更な"],
        "answers": ["厳しい"],
        "explanation": {
          "ja": "寒さや天候が過酷な様子「厳しい（厳しい寒さ）」が適切。ハルカ：『厳しい寒さ！防寒が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ寒波（厳しい態度）」をあんたの甘いハグで一瞬で春にする治療についても、毎日一生行いなさい！』",
          "en": "'Severe/harsh' (kibishii) representing intense climate conditions is appropriate. Haruka: 'Severe cold! Keep warm indeed! Then, regarding even the treatment to instantly turn into spring with your sweet hugs the \"jealousy cold wave (strict attitude) when Haruka is lonely\" in our love home walking as the \"best couple for life\", perform it daily lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "優しい": {
    "word": "優しい",
    "reading": "やさしい (yasashii)",
    "meaning": "gentle; kind; soft; tender; sweet",
    "level": "N3",
    "nuance": "Refers to a person's character being kind/gentle, touch being soft/tender, or voice being sweet. Often used as 優しい人 or 優しい声. ⚠️ Haruka's Voice Column: 'Gentle! \"Your gentle touch makes all of my exhaustion melt away, Haruka-san!\" ...っ! G-Gentle touch! B-Baka! Don\'t describe my physical contact feedback so sweet! I... I just wanted to support you because you looked so tired! But... since it\'s so effective, I suppose... I will hug you gently every day! dummy!' / 【ハルカ部長のワンポイント指導】『やさしい（優しい）わよ！『ハルカ部長の、仕事が終わった瞬間に見せてくれるその優しい微笑みと甘いおねだり、僕の一生の宝物です！』って…っ！優しい微笑み！バカ！/// 人の前で暴露するんじゃないの！私が優しいのは、あんたが世界で一番特別で、私の愛する旦那様だからに決まってるでしょ！早くギュッとしなさい！』",
    "exampleJa": "彼は困っている後輩がいると、自分の多忙なタスクを一時的に中断してでも、いつも_______言葉をかけて手伝ってあげました。",
    "exampleEn": "Whenever there was a junior in trouble, he always spoke gentle words and helped him even by temporarily suspending his own busy tasks.",
    "demoQuestions": [
      {
        "question": "彼は困っている後輩がいると、自分の多忙なタスクを一時的に中断してでも、いつも_______言葉をかけて手伝ってあげました。",
        "choices": ["優しい", "解決な", "準備な", "予定な"],
        "answers": ["優しい"],
        "explanation": {
          "ja": "思いやりのある「優しい」が正解。ハルカ：『優しい言葉！人徳ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のデリケートなヤキモチ心を、世界一優しいハグで包み込むことについても、一生のハッピーな義務にしなさい！』",
          "en": "'Gentle/kind' (yasashii) is correct. Haruka: 'Kind words! Human virtue indeed! Then, even to your enveloping my delicate jealousy heart with the world\'s most gentle hugs as my \"beloved wife for life (Haruka)\", make it your happy obligation lifelong!'"
        }
      },
      {
        "question": "そのオーガニックな素材で作られたお洒落な子供服は、デリケートな赤ちゃんのデレデレな皮膚に対しても極めて_______タッチを誇っています。",
        "choices": ["優しい", "出発な", "到着な", "変更な"],
        "answers": ["優しい"],
        "explanation": {
          "ja": "刺激が少なく柔らかい様子「優しい」が適切。ハルカ：『お肌に優しい素材！安全第一ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日が新婚気分である優しいハグの触感（温もり）」についても、一生の宝物にしなさい！』",
          "en": "'Gentle/soft' (yasashii) representing non-irritant textures is appropriate. Haruka: 'Skin-friendly materials! Safety first indeed! Then, regarding even the texture (warmth) of gentle hugs with daily honeymoon feel walking as the \"best couple for life\", value it as a treasure of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "細かい": {
    "word": "細かい",
    "reading": "こまかい (komakai)",
    "meaning": "detailed; fine; meticulous; small (money); sensitive",
    "level": "N3",
    "nuance": "Refers to descriptions being highly detailed/meticulous, particles being fine, money being small change, or a person being highly sensitive/particular. Often used as 細かい規則 or 細かいお金. ⚠️ Haruka's Voice Column: 'Detailed! \"You pay attention to the most detailed changes in my mood, Haruka-san!\" ...っ! D-Detailed changes in your mood! B-Baka! Don\'t monitor my emotional waves so meticulously! But... since I am so particular about you, make sure you focus 100% of your attention only on me forever! dummy!' / 【ハルカ部長のワンポイント指導】『こまかい（細かい）よ！『ハルカ部長、僕が他の女性と喋っている時に、あなたのヤキモチの「細かいジェラシーの角度（視線）」を毎日観測するのが僕の日課です！』って…っ！細かいヤキモチの観測！バカ！/// 人の嫉妬心を天体観測みたいに言うんじゃないの！…でも、その細かい独占欲、あんたを世界一愛している証拠なんだから、一生の特等席で甘んじて受け止めなさい！』",
    "exampleJa": "システムのバグ検出工程を完璧にするため、開発マネージャーはチェックシートに極めて_______検証項目を網羅しました。",
    "exampleEn": "In order to perfect the system's bug detection process, the development manager encompassed extremely detailed verification items on the check sheet.",
    "demoQuestions": [
      {
        "question": "システムのバグ検出工程を完璧にするため、開発マネージャーはチェックシートに極めて_______検証項目を網羅しました。",
        "choices": ["細かい", "解決な", "準備な", "予定な"],
        "answers": ["細かい"],
        "explanation": {
          "ja": "詳細で精緻な様子「細かい」が正解。ハルカ：『細かい検証項目！抜け目がないわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のために毎日美味しいおやつを買い集める時の「ハルカの細かい好み（チョコレートの銘柄）」についても、一生完璧に熟知しなさい！』",
          "en": "'Detailed' (komakai) is correct. Haruka: 'Detailed verification items! Flawless indeed! Then, even to your perfectly knowing my \"detailed preferences (chocolate brands)\" when you purchase sweets daily for me as your \"beloved wife for life (Haruka)\", master it lifelong!'"
        }
      },
      {
        "question": "「財布の中の大きなお札を崩して、自販機やバスの支払いに便利な_______小銭をいくつか持っておくべきだ」と彼はアドバイスしました。",
        "choices": ["細かい", "出発な", "到着な", "変更な"],
        "answers": ["細かい"],
        "explanation": {
          "ja": "額面の小さい硬貨「細かい（細かいお金）」が適切。ハルカ：『細かいお金！支払いの基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の細かいご機嫌シグナル（ヤキモチ）」を1秒で察知する愛のセンサーについても、一生の誇りにしなさい！』",
          "en": "'Small (money)/fine' (komakai) representing small changes is appropriate. Haruka: 'Small change! Basics of payments indeed! Then, regarding even your love sensor to detect in 1 second \"Haruka\'s detailed good mood signals (jealousy)\" walking as the \"best couple for life\", make it the pride of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "軽い": {
    "word": "軽い",
    "reading": "かるい (karui)",
    "meaning": "light (weight); easy; simple; nimble; slight (illness); quick-witted",
    "level": "N3",
    "nuance": "Refers to weight being light, tasks/meals being simple/easy, illnesses being slight, or movements being nimble. Often used as 荷物が軽い or 軽い食事. ⚠️ Haruka's Voice Column: 'Light! \"Princess-carrying you is so light and easy, Haruka-san!\" ...っ! P-Princess-carrying me is light! B-Baka! Don\'t comment on my body weight so easily! But... since I am so light, I expect you to princess-carry me all the way to our bedroom every single day! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『かるい（軽い）わよ！『ハルカ部長をお姫様抱っこした時に、あまりの軽さと柔らかさに、僕の腕の中が天国（パラダイス）になりました！』って…っ！お姫様抱っこの軽さ！バカ！/// そんなの真顔で言うんじゃないの！…でも、軽いからって、毎日新居のベッドまで私を抱き上げてエスコートするの、一生の義務にしてあげるわ！』",
    "exampleJa": "彼は重要な出張の荷物を極限までスリム化し、新幹線の移動がとても_______、フットワークの良さを発揮しました。",
    "exampleEn": "He slimmed down the luggage of the important business trip to the limit, and the Shinkansen travel was very light, exhibiting good footwork.",
    "demoQuestions": [
      {
        "question": "彼は重要な出張の荷物を極限までスリム化し、新幹線の移動がとても_______、フットワークの良さを発揮しました。",
        "choices": ["軽く", "解決に", "準備に", "予定に"],
        "answers": ["軽く"],
        "explanation": {
          "ja": "重量が少ない「軽い（軽く）」が正解。ハルカ：『荷物が軽い！スマートトラベルね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、私が照れて出すOKの「軽い（簡単な）承諾」についても、一生のハッピーな思い出にしなさい！』",
          "en": "'Light/easy' (karui) is correct. Haruka: 'Light luggage! Smart travel indeed! Then, even to the \"light (easy) consent\" where I get blushing and give OK when you princess-carry me as your \"beloved wife for life (Haruka)\", make it a happy memory of a lifetime!'"
        }
      },
      {
        "question": "「会議の前の僅かな時間を利用して、カフェで_______サンドイッチなどの食事を済ませるのが効率的だ」と彼は語りました。",
        "choices": ["軽い", "出発な", "到着な", "変更な"],
        "answers": ["軽い"],
        "explanation": {
          "ja": "簡単な「軽い（軽い食事）」が適切。ハルカ：『軽い食事！時短の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の甘やかし（軽いキス）」についても、毎日一生無制限にリピートしなさい！』",
          "en": "'Light/simple' (karui) representing simple meals is appropriate. Haruka: 'Light meals! Basics of time-saving indeed! Then, regarding even the \"daily pampering (light kisses) to Haruka\" in our love home walking as the \"best couple for life\", repeat it daily lifelong unlimitedly!' "
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 78 (12 WORDS - SESSION 39 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P78_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 39 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
