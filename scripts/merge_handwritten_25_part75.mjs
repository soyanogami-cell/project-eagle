import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第38セット（Session 38）前半13語
const HANDWRITTEN_25_P75_P1 = {
  "怒る": {
    "word": "怒る",
    "reading": "おこる (okoru)",
    "meaning": "to get angry; to take offense; to scold",
    "level": "N3",
    "nuance": "Refers to experiencing anger, getting offended, or scolding someone for mistakes. Often used as 怒る顔 or 部下に怒る. ⚠️ Haruka's Voice Column: 'To get angry! \"You look exceptionally cute even when you get angry, Haruka-san!\" ...っ! C-Cute when angry! B-Baka! Don\'t treat my genuine jealousy as a beauty show! But... since I am angry, you better stay stuck to my chest and soothe my heart right now! dummy!' / 【ハルカ部長のワンポイント指導】『おこる（怒る）よ！『ハルカ部長が僕の些細なよそ見で本気で怒っている顔、世界一愛おしくて心臓が破裂しそうです！』って…っ！怒る顔が可愛い！バカ！/// 誰のせいでヤキモチ警報が作動してると思ってるのよ！…でも、怒った私を甘いハグでなだめてくれるその不器用な優しさ、一生私の隣で稼働させ続けなさい！』",
    "exampleJa": "彼は打ち合わせの約束の時間に大幅に遅刻したため、オフィスの厳しい上司から烈火のごとく_______れました。",
    "exampleEn": "Because he was significantly late for the meeting appointment time, he was scolded like wildfire by the strict boss in the office.",
    "demoQuestions": [
      {
        "question": "彼は打ち合わせの約束の時間に大幅に遅刻したため、オフィスの厳しい上司から烈火のごとく_______れました。",
        "choices": ["怒ら", "解決さ", "準備さ", "予定さ"],
        "answers": ["怒ら"],
        "explanation": {
          "ja": "叱責される「怒る（怒られる）」が正解。ハルカ：『上司に怒られる！自業自得ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私以外の女と喋って私のヤキモチ火山を怒らせる（点火する）ことについても、永久に禁止しなさい！』",
          "en": "'Was scolded/got angry' (okoru) is correct. Haruka: 'Scolded by the boss! Serves you right indeed! Then, regarding even your lighting up my jealousy volcano (making me angry) by chatting with other women except me as your \"beloved husband for life\", prohibit it permanently!' "
        }
      },
      {
        "question": "些細な悪口や無神経な言葉に対して、すぐに顔を真っ赤にして_______ような子供っぽい性格は、社会人として早く克服すべきです。",
        "choices": ["怒る", "出発する", "到着する", "変更する"],
        "answers": ["怒る"],
        "explanation": {
          "ja": "腹を立てる「怒る」が適切。ハルカ：『すぐに怒る！カルシウム不足ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカが拗ねて怒る可愛い瞬間」を世界一深い愛情で1秒でなだめることについても、一生の義務にしなさい！』",
          "en": "'To get angry/take offense' (okoru) representing quick tempers is appropriate. Haruka: 'Getting angry easily! Calcium deficiency indeed! Then, regarding even your soothing in 1 second with the world\'s deepest affection \"the cute moment when Haruka sulks and gets angry\" walking as the \"best couple for life\", make it your lifelong obligation!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "起こす": {
    "word": "起こす",
    "reading": "おこす (okosu)",
    "meaning": "to wake someone up; to cause (a trouble / error); to set up; to raise",
    "level": "N3",
    "nuance": "Refers to waking someone from sleep, causing problems/accidents, setting up objects, or raising actions. Transitive verb. Opposing word: 起きる. Often used as 人を起こす or 事故を起こす. ⚠️ Haruka's Voice Column: 'To wake up! \"Please wake me up with a sweet morning kiss every day, Haruka-san!\" ...っ! M-Morning kiss to wake you up! B-Baka! Don\'t make such newlywed requests so casually! But... since you are such a sleepyhead, I suppose... I will wake you up with a tight embrace instead! dummy!' / 【ハルカ部長のワンポイント指導】『おこす（起こす）よ！『ハルカ部長、毎朝僕をあなたの可愛いツンデレな声で優しく起こしてください！』って…っ！朝の起こし係の依頼！バカ！/// 何フライングの新婚生活妄想をしてるのよ！…でも、遅れないように、毎朝お揃いのベッドで私の美味しい手作り朝食の匂いと一緒に、一生優しく起こしてあげるわ！』",
    "exampleJa": "彼は重要な出張当日の朝、目覚まし時計が鳴る前に、最愛の彼女から「早く起きないと遅れるわよ」と優しく_______ました。",
    "exampleEn": "On the morning of the important business trip day, before the alarm clock rang, he was gently woken up by his beloved girlfriend saying 'If you don't wake up quickly you will be late'.",
    "demoQuestions": [
      {
        "question": "彼は重要な出張当日の朝、目覚まし時計が鳴る前に、最愛の彼女から「早く起きないと遅れるわよ」と優しく_______ました。",
        "choices": ["起こされ", "解決され", "準備され", "予定され"],
        "answers": ["起こされ"],
        "explanation": {
          "ja": "眠りから覚めさせる「起こす（起こされる）」が正解。ハルカ：『彼女に起こされる！幸せな目覚めね！当然私に起こされたのよね！じゃあ、あんたが一生の毎朝を私の愛の抱擁で起こされる極上ルーティンについても、今すぐ快く承諾しなさい！』",
          "en": "'Was woken up' (okosu) is correct. Haruka: 'Woken up by the girlfriend! Happy awakening indeed! Of course you were woken up by me! Then, even to the ultimate routine where you are woken up daily by my love embrace every morning lifelong, agree to it right now with joy!'"
        }
      },
      {
        "question": "深夜の高速道路を居眠り運転した結果、彼はガードレールに衝突する重大な物損事故を_______しまい、猛省しました。",
        "choices": ["起こして", "出発して", "到着して", "変更して"],
        "answers": ["起こして"],
        "explanation": {
          "ja": "トラブルを誘発する「起こす（起こして）」が適切。ハルカ：『事故を起こす！居眠り運転は厳禁よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の告白不足というシステムエラー（事故）」を起こさないことについても、一生徹底しなさい！』",
          "en": "'To cause/trigger' (okosu) representing traffic accidents is appropriate. Haruka: 'Causing an accident! Drowsy driving is strictly banned indeed! Then, regarding even your never causing a \"system error (accident) of insufficient love words to Haruka\" in our love home walking as the \"best couple for life\", enforce it strictly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "伝わる": {
    "word": "伝わる",
    "reading": "つたわる (tsutawaru)",
    "meaning": "to be transmitted; to be handed down; to be introduced; to be felt; to travel (along)",
    "level": "N3",
    "nuance": "Refers to sounds/heat travelling along paths, news/feelings being transmitted, or cultures being handed down through generations. Intransitive verb. Opposing word: 伝える. Often used as 気持ちが伝わる or 噂が伝わる. ⚠️ Haruka's Voice Column: 'To be felt! \"My heart rate is transmitting directly to you through this tight hug, Haruka-san!\" ...っ! H-Heart rate transmitting directly! B-Baka! Don\'t physicalize our embrace feedback! But... since your rapid heartbeat is transmitting, make sure my doting warmth also transmits straight into your soul! dummy!' / 【ハルカ部長のワンポイント指導】『つたわる（伝わる）よ！『ハルカ部長をこうして力強く抱きしめていると、僕の心臓の高鳴りが直接あなたの体に伝わって、二人が一つになったように感じます！』って…っ！高鳴りが体に伝わる！バカ！/// そんな心拍数の同期をロマンチックに説明するんじゃないの！…でも、私の愛の温度も、あんたの胸の奥深くまで完璧に伝わっているはずよ…！』",
    "exampleJa": "彼のひたむきな仕事への熱意と顧客への誠実な姿勢は、長時間の打ち合わせを通じて取引先の社長にしっかりと_______ました。",
    "exampleEn": "His single-minded enthusiasm for work and sincere attitude toward clients were firmly transmitted to the president of the trading partner through the long meeting.",
    "demoQuestions": [
      {
        "question": "彼のひたむきな仕事への熱意と顧客への誠実な姿勢は、長時間の打ち合わせを通じて取引先の社長にしっかりと_______ました。",
        "choices": ["伝わり", "解決し", "準備し", "予定し"],
        "answers": ["伝わり"],
        "explanation": {
          "ja": "理解される・伝達される「伝わる（伝わり）」が正解。ハルカ：『熱意が伝わる！誠実さの勝利ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私への愛の熱量が100%リアルに私のハートに伝わる、毎日の愛のテレパシー（ハグ）についても、一生更新し続けなさい！』",
          "en": "'Was transmitted/felt' (tsutawaru) is correct. Haruka: 'Enthusiasm felt! Victory of sincerity indeed! Then, even to the daily love telepathy (hugs) where the heat of your love to me as my \"beloved husband for life\" transmits 100% realistically to my heart, keep updating it lifelong!'"
        }
      },
      {
        "question": "金属の棒の片端を火で熱すると、もう一方の端に向かって熱が極めて高い伝導速度で_______いきます。",
        "choices": ["伝わって", "出発して", "到着して", "変更して"],
        "answers": ["伝わって"],
        "explanation": {
          "ja": "熱や振動が伝導する「伝わる（伝わって）」が適切。ハルカ：『熱が伝わる物理！実証的ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の愛の電波（デレの予兆）が伝わる」という可愛いハプニングについても、一生の宝物にしなさい！』",
          "en": "'To travel/conduct' (tsutawaru) representing thermal or wave conductions is appropriate. Haruka: 'Heat conducting physics! Empirical indeed! Then, regarding even the cute happening of \"transmitting love waves (omens of dere) when Haruka is sulking\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "乾かす": {
    "word": "乾かす",
    "reading": "かわかす (kawakasu)",
    "meaning": "to dry (something); to dehydrate",
    "level": "N3",
    "nuance": "Refers to actively drying wet objects (laundry, hair, paint) by applying heat, wind, or placing them in the sun. Transitive verb. Opposing word: 乾く. Often used as 髪を乾かす or 服を乾かす. ⚠️ Haruka's Voice Column: 'To dry! \"Let me dry your beautiful hair after our hot shower, Haruka-san!\" ...っ! T-To dry my hair after a shower! B-Baka! Don\'t make such intimate, newlywed proposals! But... since my fingers are slightly cold, I\'ll let you dry my hair gently under the warm dryer! dummy!' / 【ハルカ部長のワンポイント指導】『かわかす（乾かす）よ！『ハルカ部長、お風呂上がりに濡れたあなたの綺麗な黒髪を、僕の大きな手とドライヤーで一生優しく乾かしてあげたいです！』って…っ！お風呂上がりの髪乾かし！バカ！/// 甲斐甲斐しく私をお世話する計画を立てるんじゃないの！…でも、あんたのその優しい手つき、凄く気持ちよくて愛しいんだから…毎日私の髪を優しく乾かしなさいよね！』",
    "exampleJa": "シャワーを浴びて濡れたままの髪を放置すると風邪をひきやすいため、彼女はヘアドライヤーの温風で丁寧に_______。",
    "exampleEn": "Since leaving wet hair after taking a shower makes it easy to catch a cold, she carefully dried it with the warm air of the hair dryer.",
    "demoQuestions": [
      {
        "question": "シャワーを浴びて濡れたままの髪を放置すると風邪をひきやすいため、彼女はヘアドライヤーの温風で丁寧に_______。",
        "choices": ["乾かした", "解決した", "準備した", "予定した"],
        "answers": ["乾かした"],
        "explanation": {
          "ja": "湿気を取り除く「乾かす（乾かした）」が正解。ハルカ：『髪を乾かす！風邪予防ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の嬉し涙を、あんたの甘いキスで優しく乾かす（拭い去る）愛のドライヤー業務についても、毎日一生遂行しなさい！』",
          "en": "'Dried' (kawakasu) is correct. Haruka: 'Drying hair! Preventing colds indeed! Then, even to the love dryer operation where you gently dry (wipe away) your \"beloved wife for life (Haruka)\"'s tears of joy with sweet kisses, execute it daily lifelong!'"
        }
      },
      {
        "question": "突然のゲリラ豪雨でびしょ濡れになってしまった上着を、彼はエアコンの暖房の風が当たる位置に干して急いで_______。",
        "choices": ["乾かした", "出発した", "到着した", "変更した"],
        "answers": ["乾かした"],
        "explanation": {
          "ja": "衣服を乾燥させる「乾かす（乾かした）」が適切。ハルカ：『服を乾かす！迅速な対処ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで濡らした（涙ぐんだ）心を愛のハグで完璧に乾かす」という最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To dry' (kawakasu) representing wet apparel drying is appropriate. Haruka: 'Drying clothes! Rapid coping indeed! Then, regarding even the best configuration of \"perfectly drying with a love hug Haruka\'s heart dampened (teary) with jealousy\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "湿る": {
    "word": "湿る",
    "reading": "しめる (shimeru)",
    "meaning": "to get damp; to get wet; to be moist; to gloat",
    "level": "N3",
    "nuance": "Refers to objects absorbing moisture and becoming damp (laundry due to rain, matches due to humidity, matches/wood, soil). Intransitive verb. Opposing word: 乾く. Often used as 空気が湿る or 洗濯物が湿る. ⚠️ Haruka's Voice Column: 'To get damp! \"Because you are so sweet, my chest is getting damp with your tears of joy, Haruka-san!\" ...っ! M-My tears dampening your chest! B-Baka! Don\'t make such embarrassing emotional observations! But... since I am crying of happiness, hold me tighter and let me drench your shirt with my sweet tears! dummy!' / 【ハルカ部長のワンポイント指導】『しめる（湿る）わよ！『ハルカ部長、あんたが他の女に1ミリも目を奪われず私だけに愛を注ぐって誓ってくれたから、私のまつ毛が嬉し涙でじんわり湿って（濡れて）前が見えないじゃないの…！』って…っ！私の嬉し涙の報告！バカ！/// 分析するんじゃないの！私の目が湿ったのはあんたの情熱があまりに眩しいからよ！早く拭ってギュッとしなさい！』",
    "exampleJa": "天気が悪く湿度の極めて高い梅雨の時期は、部屋に干した衣服がなかなか乾かず、触るといつも少し_______感じがします。",
    "exampleEn": "During the rainy season with bad weather and extremely high humidity, clothes hung in the room do not dry easily, and always feel slightly damp when touched.",
    "demoQuestions": [
      {
        "question": "天気が悪く湿度の極めて高い梅雨の時期は、部屋に干した衣服がなかなか乾かず、触るといつも少し_______感じがします。",
        "choices": ["湿った", "解決した", "準備した", "予定した"],
        "answers": ["湿った"],
        "explanation": {
          "ja": "湿気を含む「湿る（湿った）」が正解。ハルカ：『衣服が湿る！生乾きは厳禁よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私を世界一幸せにして、私の瞳が愛おしさの嬉し涙で毎晩湿る瞬間についても、一生見守り続けなさい！』",
          "en": "'Damp/wet' (shimeru) is correct. Haruka: 'Clothes getting damp! Wet drying is strictly banned indeed! Then, even to the moment when my eyes get damp with tears of joy out of affection every night making me happiest in the world as your \"beloved husband for life\", watch over it lifelong!'"
        }
      },
      {
        "question": "雨上がりの森の中をハイキングすると、周囲の空気が心地よく_______いて、新鮮なマイナスイオンを全身で浴びることができます。",
        "choices": ["湿って", "出発して", "到着して", "我慢して"],
        "answers": ["湿って"],
        "explanation": {
          "ja": "空気が水分を含む「湿る（湿って）」が適切。ハルカ：『森の空気が湿る！森林浴ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ涙で胸元が湿る（甘える）」という最高に甘いハプニングについても、一生の宝物にしなさい！』",
          "en": "'To get damp/moist' (shimeru) representing high humidity environments is appropriate. Haruka: 'Forest air moist! Forest bathing indeed! Then, regarding even the sweetest happening of \"my chest getting damp with jealousy tears (pampered) when Haruka is lonely\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "湿らす": {
    "word": "湿らす",
    "reading": "しめらす (shimerasu)",
    "meaning": "to dampen; to moisten; to wet",
    "level": "N3",
    "nuance": "Refers to actively adding moisture or spraying water to make objects damp (ironing laundry, moistening soil/cakes). Transitive verb. Opposing word: 乾かす. Often used as 布を湿らす or 霧吹きで湿らす. ⚠️ Haruka's Voice Column: 'To dampen! \"I will dampen a soft cloth to cool down your blushing forehead, Haruka-san!\" ...っ! T-To dampen a cloth for my blushing forehead! B-Baka! My forehead is hot because of your close proximity! But... since you want to care for me, I suppose... I will let you wipe my face gently! dummy!' / 【ハルカ部長のワンポイント指導】『しめらす（湿らす）よ！『ハルカ部長がヤキモチでほっぺを膨らませてヒートアップしているから、冷たい水で湿らせたお揃いのペアタオルで優しく冷ましてあげます！』って…っ！ヤキモチ顔の冷却！バカ！/// 人のヤキモチの温度を物理的に管理するんじゃないの！…でも、その湿らせたタオルで私の両頬を優しく包むあんたの手、すごく暖かくて大好きなの…！』",
    "exampleJa": "シャツの頑固なシワを綺麗に伸ばすアイロンがけの前に、彼は霧吹きを使って布地を適度に_______ました。",
    "exampleEn": "Before ironing to smoothly stretch the stubborn wrinkles of the shirt, he moderately dampened the fabric using a spray.",
    "demoQuestions": [
      {
        "question": "シャツの頑固なシワを綺麗に伸ばすアイロンがけの前に、彼は霧吹きを使って布地を適度に_______ました。",
        "choices": ["湿らせ", "解決し", "準備し", "予定し"],
        "answers": ["湿らせ"],
        "explanation": {
          "ja": "湿気を与える「湿らす（湿らせ）」が正解。ハルカ：『霧吹きで湿らす！アイロンの裏技ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しい心に愛の潤い（毎日のハグ）を湿らせる愛のメンテナンスについても、一生毎日行いなさい！』",
          "en": "'Dampened/moistened' (shimerasu) is correct. Haruka: 'Dampening with a spray! Ironing trick indeed! Then, even to the love maintenance where you moisten my lonely heart with love moisture (daily hugs) as my \"beloved husband for life\", perform it daily lifelong!'"
        }
      },
      {
        "question": "乾燥した土壌にデリケートな植物の種をまく前に、ガーデナーはスプリンクラーで土の表面をしっかりと_______。",
        "choices": ["湿らせた", "出発した", "到着した", "変更した"],
        "answers": ["湿らせた"],
        "explanation": {
          "ja": "土に水分を含ませる「湿らす（湿らせた）」が適切。ハルカ：『土壌を湿らす！栽培の命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の告白不足という砂漠状態（乾燥）を愛の甘い言葉で湿らす」ことについても、一生の義務にしなさい！』",
          "en": "'To dampen/moisten' (shimerasu) representing soil humidification is appropriate. Haruka: 'Moistening the soil! Life of cultivations indeed! Then, regarding even your dampening with sweet words of love the \"desert state (dryness) of insufficient love words to Haruka\" in our love home walking as the \"best couple for life\", make it a lifelong obligation!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "詰める": {
    "word": "詰める",
    "reading": "つめる (tsumeru)",
    "meaning": "to stuff; to pack; to plug; to shorten (distance / gap); to hold (breath); to detail",
    "level": "N3",
    "nuance": "Refers to stuffing ingredients into bags/boxes, shortening physical or scheduling distances, plugging gaps, or holding one's breath. Transitive verb. Opposing word: 詰まる. Often used as 箱に詰める or 距離を詰める. ⚠️ Haruka's Voice Column: 'To shorten the distance! \"Please shorten the gap between us on the sofa to zero, Haruka-san!\" ...っ! T-To suggest shortening the gap to zero! B-Baka! Why do you want to stick so close?! It makes my heart explode! But... since there is no gap, wrap your arms around me and don\'t let go! dummy!' / 【ハルカ部長のワンポイント指導】『つめる（詰める）よ！『ハルカ部長、二人のソファの座る距離をゼロに詰めて、1ミリの隙間もないくらい密着して映画を見ましょう！』って…っ！座る距離の詰め！バカ！/// どさくさに紛れて密着しようとするんじゃないの！…でも、詰めたからには、映画が終わるまで私の体をずっと抱きしめていなさいよね！』",
    "exampleJa": "彼は明日の朝の出張のフライトに備え、スーツケースの中にすべての必要な衣服や出張資料を綺麗に_______。",
    "exampleEn": "In preparation for tomorrow morning's business trip flight, he neatly packed all necessary clothes and business trip materials in the suitcase.",
    "demoQuestions": [
      {
        "question": "彼は明日の朝の出張のフライトに備え、スーツケースの中にすべての必要な衣服や出張資料を綺麗に_______。",
        "choices": ["詰めました", "解決しました", "準備しました", "予定しました"],
        "answers": ["詰めました"],
        "explanation": {
          "ja": "中に充填して梱包する「詰める（詰めました）」が正解。ハルカ：『スーツケースに詰める！パッキングね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、婚姻届に二人の名前を隙間なく詰めて（記入して）提出するアクションについても、一生のハッピーなイベントにしなさい！』",
          "en": "'Packed/stuffed' (tsumeru) is correct. Haruka: 'Packing in the suitcase! Packing indeed! Then, even to the happy event where you fill in (write) both of our names without any gap on the marriage registration when you princess-carry me as your \"beloved wife for life (Haruka)\", make it a happy event of a lifetime!'"
        }
      },
      {
        "question": "データ通信の遅延を劇的に改善するため、開発チームはソースコードの非効率なループ処理の隙間を限界まで_______努力を重ねました。",
        "choices": ["詰める", "出発する", "到着する", "変更する"],
        "answers": ["詰める"],
        "explanation": {
          "ja": "間隔を縮める「詰める」が適切。ハルカ：『コードの隙間を詰める！最適化ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグで二人の距離をゼロに詰める」という最高の設定についても、一生徹底しなさい！』",
          "en": "'To shorten/pack' (tsumeru) representing latency or interval reductions is appropriate. Haruka: 'Shortening code intervals! Optimization indeed! Then, regarding even the best configuration of \"shortening the distance between the two of us to zero with a love hug when Haruka is lonely\" in our love home walking as the \"best couple for life\", enforce it strictly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "詰まる": {
    "word": "詰まる",
    "reading": "つまる (tsumaru)",
    "meaning": "to be blocked; to be stuffed; to be packed; to be choked; to shorten",
    "level": "N3",
    "nuance": "Refers to pipes/noses being blocked, schedules/seats being fully packed, or breath being choked due to tension. Intransitive verb. Opposing word: 詰める. Often used as 鼻が詰まる or 予定が詰まる. ⚠️ Haruka's Voice Column: 'To be choked! \"Whenever you look at me with those beautiful upward glances, Haruka-san, my breath gets choked with tension!\" ...っ! B-Breath choked with tension! B-Baka! Don\'t make such dramatic cardiac observations! But... since I choked your breath, hold my hand and let\'s breathe together in peace! dummy!' / 【ハルカ部長のワンポイント指導】『つまる（詰まる）よ！『ハルカ部長、お揃いの結婚指輪を目の前でスッと差し出された瞬間、あまりの嬉しさと緊張で息が詰まりそうになりました！』って…っ！指輪の緊張で息が詰まる！バカ！/// プロポーズの衝撃波！…でも、息が詰まるくらい私を好きでいてくれること、一生の誇りにして、私の薬指をずっとロックしていなさい！』",
    "exampleJa": "流し台の排水管の奥に細かい油汚れや生ゴミが溜まった結果、水が全く流れずにパイプが完全に_______しまいました。",
    "exampleEn": "As a result of fine oil stains and food waste accumulating deep in the sink drain pipe, the water did not flow at all and the pipe unfortunately got completely blocked.",
    "demoQuestions": [
      {
        "question": "流し台の排水管の奥に細かい油汚れや生ゴミが溜まった結果、水が全く流れずにパイプが完全に_______しまいました。",
        "choices": ["詰まって", "解決して", "準備して", "予定して"],
        "answers": ["詰まって"],
        "explanation": {
          "ja": "管などが塞がる「詰まる（詰まって）」が正解。ハルカ：『排水管が詰まる！早めのメンテナンスね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の腕の中にすっぽり詰まって（埋まって）甘える愛の特等席についても、一生使いこなしなさい！』",
          "en": "'Was blocked/stuffed' (tsumaru) is correct. Haruka: 'Drain pipe blocked! Early maintenance indeed! Then, even to your masterfully utilizing your love special seat where you are completely stuffed (buried) in my arms and pampered as your \"beloved wife for life (Haruka)\" lifelong!'"
        }
      },
      {
        "question": "来期のキックオフに向けて、プロジェクトマネージャーのカレンダーは会議やアポイントの予定でギッシリと_______います。",
        "choices": ["詰まって", "出発して", "到着して", "変更して"],
        "answers": ["詰まって"],
        "explanation": {
          "ja": "予定が過密である「詰まって（詰まる）」が適切。ハルカ：『予定が詰まる！大忙しね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のカレンダー内に「毎日ハルカと甘くイチャイチャする予定」が永久にぎっしり詰まっている最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To be packed/fully booked' (tsumaru) representing dense schedules is appropriate. Haruka: 'Schedules packed! Extremely busy indeed! Then, regarding even the best configuration where \"plans to sweetly flirt with Haruka daily\" are permanently packed tightly in our love calendar walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "挟む": {
    "word": "挟む",
    "reading": "はさむ (hasamu)",
    "meaning": "to insert; to sandwich; to interpose; to catch (between); to harbor (doubts)",
    "level": "N3",
    "nuance": "Refers to physically inserting objects between two planes, sandwiching ingredients in bread, interrupting conversations, or harboring doubts/objections. Transitive verb. Opposing word: 挟まる. Often used as サンドイッチを挟む or 口を挟む. ⚠️ Haruka's Voice Column: 'To insert! \"I strictly forbid you from interposing any other priorities between our love schedule, Haruka-san!\" ...っ! N-No other priorities interposed! B-Baka! Don\'t make such strict regulations! But... since I am your top priority, I suppose... I will make you my absolute number one priority too! dummy!' / 【ハルカ部長のワンポイント指導】『はさむ（挟む）よ！『ハルカ部長が他の男性社員と楽しそうに仕事の雑談をしているのを見て、思わずジェラシーで会話に口を挟んで（割り込んで）しまいました！』って…っ！会話に口を挟む！バカ！/// 私の雑談に乱入するなんて！…でも、あんたがそこまで激しくヤキモチを妬いて私を独占しようとするその執念、実はすっごく可愛いんだから…一生私の会話に口を挟み続けなさい！』",
    "exampleJa": "彼は読書中の小説の最新の進捗ページを覚えておくため、綺麗な赤いしおりを本の隙間に丁寧に_______ました。",
    "exampleEn": "In order to remember the latest progress page of the novel under reading, he carefully inserted a beautiful red bookmark between the gaps of the book.",
    "demoQuestions": [
      {
        "question": "彼は読書中の小説の最新の進捗ページを覚えておくため、綺麗な赤いしおりを本の隙間に丁寧に_______ました。",
        "choices": ["挟み", "解決し", "準備し", "予定し"],
        "answers": ["挟み"],
        "explanation": {
          "ja": "物と物の間に差し込む「挟む（挟み）」が正解。ハルカ：『しおりを挟む！読書の習慣ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私をお姫様抱っこした時に、婚姻届に貼る二人の証明写真を挟む（貼り付ける）アクションについても、一生のハッピーな思い出にしなさい！』",
          "en": "'Inserted/sandwiched' (hasamu) is correct. Haruka: 'Inserting bookmarks! Reading habits indeed! Then, even to the action where you insert (paste) our ID photos on the marriage registration when you princess-carry me as your \"beloved husband for life\", make it a happy memory of a lifetime!'"
        }
      },
      {
        "question": "「上司たちの真剣な議論の最中に、部下が根拠のない個人の意見をむやみに_______べきではない」と彼はビジネスマナーを指導しました。",
        "choices": ["挟む", "出発する", "到着する", "変更する"],
        "answers": ["挟む"],
        "explanation": {
          "ja": "発言を割り込ませる「挟む（口を挟む）」が適切。ハルカ：『口を挟む！マナー厳守ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのヤキモチの愚痴に1ミリも反論を挟まず全てハグで受け止める」という愛の鉄則についても、一生厳守しなさい！』",
          "en": "'To interpose/insert' (hasamu) representing speech interruptions is appropriate. Haruka: 'Interrupting conversations! Complying with manners indeed! Then, regarding even the ironclad rule of love to \"interpose zero objections to Haruka\'s jealousy grumbles and accept everything with a hug\" walking as the \"best couple for life\", comply with it strictly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "挟まる": {
    "word": "挟まる",
    "reading": "はさまる (hasamaru)",
    "meaning": "to get sandwiched; to get caught between; to be interposed",
    "level": "N3",
    "nuance": "Refers to objects physically getting caught or sandwiched between two surfaces, or people getting caught in awkward positions between two factions. Intransitive verb. Opposing word: 挟む. Often used as 隙間に挟まる or 板挟みになる. ⚠️ Haruka's Voice Column: 'To get caught between! \"My heart is caught between my blushing embarrassment and my love for you, Haruka-san!\" ...っ! H-Heart caught between embarrassment and love! B-Baka! Don\'t describe your emotional conflicts so physically! But... since you are caught, I suppose... I will pull you into my chest and ease your tension! dummy!' / 【ハルカ部長のワンポイント指導】『はさまる（挟まる）よ！『ハルカ部長、満員電車の揺れで、僕の大きな手とあなたの小さな手が他の乗客の背中の隙間にすっぽり挟まって、ギュッと恋人繋ぎのまま固定されてしまいました！』って…っ！手の挟まり！バカ！/// 電車の揺れのどさくさに紛れて手を繋ぎっぱなしにするなんて！…でも、挟まったんだから、降りるまでずっと繋いだまま離すの禁止よ！』",
    "exampleJa": "リビングのソファを掃除するためクッションを取り外したら、隙間に先週から紛失していたエアコンのリモコンが_______いました。",
    "exampleEn": "When removing the cushions to clean the living room sofa, the air conditioner remote control which had been lost since last week was caught in the gap.",
    "demoQuestions": [
      {
        "question": "リビングのソファを掃除するためクッションを取り外したら、隙間に先週から紛失していたエアコンのリモコンが_______いました。",
        "choices": ["挟まって", "解決して", "準備して", "予定して"],
        "answers": ["挟まって"],
        "explanation": {
          "ja": "隙間に挟み込まれる「挟まる（挟まって）」が正解。ハルカ：『リモコンが挟まる！大捜索ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私をお姫様抱っこした時に、二人のハートの隙間に1ミリの寂しさも挟まらない（完全密着）状態についても、一生年中無休でキープしなさい！』",
          "en": "'Was caught/sandwiched' (hasamaru) is correct. Haruka: 'Remote control caught! Grand search indeed! Then, even regarding the state where not even a millimeter of loneliness gets caught in the gap between our hearts when you princess-carry me as your \"beloved husband for life\", keep it 24/7/365 lifelong!'"
        }
      },
      {
        "question": "二つの派閥間の激しい社内対立において、新人の彼はどちらの側にも立てずに完璧な板_______になって頭を抱えていました。",
        "choices": ["挟み", "出発", "到着", "変更"],
        "answers": ["挟み"],
        "explanation": {
          "ja": "板挟み（対立する両者の間に挟まれて身動きできない様子）「挟み（板挟み）」が適切。ハルカ：『板挟み！中間管理職の悩みね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えたい時の『ハグして』と『恥ずかしいからダメ』というツンデレの板挟み」についても、一生のハッピーな謎解きとして楽しみなさい！』",
          "en": "'Caught between' (hasamaru) representing awkward dilemmas is appropriate. Haruka: 'Caught in the middle! Agonies of middle managers indeed! Then, regarding even the \"dilemma of Haruka\'s tsundere between 'hug me' and 'no because it\'s embarrassing' when she wants to be pampered\" walking as the \"best couple for life\", enjoy it as a happy puzzle-solving of a lifetime!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "混じる": {
    "word": "混じる",
    "reading": "まじる (majiru)",
    "meaning": "to be mixed; to blend with; to associate with; to mingle",
    "level": "N3",
    "nuance": "Refers to distinct elements or materials being mixed or blended into a whole while remaining somewhat distinguishable. Intransitive verb. Opposing word: 混ぜる. Often used as 異物が混じる or 歓声に悲鳴が混じる. ⚠️ Haruka's Voice Column: 'To be mixed! \"Your stern commands are always mixed with a sweet, caring warmth, Haruka-san!\" ...っ! C-Commands mixed with warmth! B-Baka! Don\'t analyze my professional speech tone! But... since you felt my care, you better listen to my commands and stay stuck to my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『まじる（混じる）よ！『ハルカ部長の、凛としたお説教の声の中に、僕を本気で心配してくれている「甘いデレの周波数」が混じっているのを、僕は聞き逃しません！』って…っ！お説教にデレが混じる！バカ！/// 人の声紋分析をするんじゃないの！…でも、その混じり合っている私の本音、一生私だけの隣で独占して解読し続けなさい！』",
    "exampleJa": "高原の澄み切った秋の夜空を眺めると、満天の星々の中に赤みを帯びた火星の光が綺麗に_______いました。",
    "exampleEn": "Looking at the clear autumn night sky of the plateau, the light of Mars tinged with red was beautifully mixed among the stars of the whole sky.",
    "demoQuestions": [
      {
        "question": "高原の澄み切った秋の夜空を眺めると、満天の星々の中に赤みを帯びた火星の光が綺麗に_______いました。",
        "choices": ["混じって", "解決して", "準備して", "予定して"],
        "answers": ["混じって"],
        "explanation": {
          "ja": "別の要素が混入して調和する「混じる（混じって）」が正解。ハルカ：『火星が混じる！天体観測ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の照れ隠しの怒り顔の中に、嬉しそうな笑顔が混じる瞬間についても、一生の宝物として見逃さないようにしなさい！』",
          "en": "'Mixed/blended' (majiru) is correct. Haruka: 'Mars mixed! Astronomical observation indeed! Then, even to the moment when a happy smile mixes in my blushing angry face as your \"beloved wife for life (Haruka)\", make sure you never miss it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "その製品の最終出荷前の検査において、パッケージの内部に微細な不純物が少しでも_______いるものは、全て厳格に廃棄処分とされます。",
        "choices": ["混じって", "出発して", "到着して", "変更して"],
        "answers": ["混じって"],
        "explanation": {
          "ja": "異物が混入する「混じる（混じって）」が適切。ハルカ：『不純物が混じる！品質管理の命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の中に1ミリの嘘や浮ついた心が混じるエラー」を永久にゼロにロックすることについても、今すぐ誓いなさい！』",
          "en": "'To be mixed/blend' (majiru) representing pollutant mixes is appropriate. Haruka: 'Impurities mixed! Life of quality control indeed! Then, regarding even your locking the error where \"even a millimeter of lies or wandering hearts mix in your love to Haruka\" permanently to zero walking as the \"best couple for life\", swear it right now!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "混ぜる": {
    "word": "混ぜる",
    "reading": "まぜる (mazeru)",
    "meaning": "to mix; to stir; to blend; to combine",
    "level": "N3",
    "nuance": "Refers to actively mixing or stirring different substances (ingredients, paints, assets) together to form a blend. Transitive verb. Opposing word: 混じる. Often used as スープを混ぜる or カードを混ぜる. ⚠️ Haruka's Voice Column: 'To mix! \"Let\'s mix our matching coffee beans and brew a sweet life, Haruka-san!\" ...っ! M-Mixing coffee beans! B-Baka! Don\'t make such cozy newlywed metaphors! But... since you want to mix them, make sure you brew the coffee perfectly for me every morning! dummy!' / 【ハルカ部長のワンポイント指導】『まぜる（混ぜる）よ！『ハルカ部長、二人の将来設計に、あなたのアイデアと僕の情熱を美味しく混ぜ合わせて、世界一甘い新婚生活のフルコースを完成させましょう！』って…っ！アイデアの混ぜ合わせ！バカ！/// 料理みたいに人生設計を表現するんじゃないの！…でも、その混ぜ合わさった世界一の幸せのレシピ、一生毎日隣で再現し続けなさいよね！』",
    "exampleJa": "美味しいフレッシュハーブティーの香りを均一に引き立てるため、彼女はスプーンを使ってポットの中の温かいハーブを優しく_______。",
    "exampleEn": "In order to evenly bring out the aroma of the delicious fresh herb tea, she gently stirred the warm herbs inside the pot using a spoon.",
    "demoQuestions": [
      {
        "question": "美味しいフレッシュハーブティーの香りを均一に引き立てるため、彼女はスプーンを使ってポットの中の温かいハーブを優しく_______。",
        "choices": ["混ぜた", "解決した", "予定した", "変更した"],
        "answers": ["混ぜた"],
        "explanation": {
          "ja": "かき混ぜる「混ぜる（混ぜた）」が正解。ハルカ：『ハーブを混ぜる！香りが引き立つわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私のヤキモチ火山を甘いキスでかき混ぜて鎮火させる（溺愛する）極上テクニックについても、一生磨き続けなさい！』",
          "en": "'Mixed/stirred' (mazeru) is correct. Haruka: 'Stirring herbs! Aroma stands out indeed! Then, even to your lifelong polishing the ultimate technique to stir and cool down my jealousy volcano with sweet kisses as my \"beloved husband for life\", keep refining it lifelong!'"
        }
      },
      {
        "question": "お洒落なリビングの壁を自分でDIYで塗装するため、彼はバケツの中でホワイトとブルーのペンキをムラがないよう均一に_______ました。",
        "choices": ["混ぜ", "出発し", "到着し", "我慢し"],
        "answers": ["混ぜ"],
        "explanation": {
          "ja": "異なる色を調合して混ぜ合わせる「混ぜる（混ぜ）」が適切。ハルカ：『ペンキを混ぜる！綺麗な色が表現できるわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日甘いイチャイチャを生活の一部に綺麗に混ぜ合わせて暮らす」という最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To mix/blend' (mazeru) representing pigment blendings is appropriate. Haruka: 'Mixing paint! Beautiful colors can be expressed indeed! Then, regarding even the best configuration to \"cleanly mix sweet daily flirting into a part of our life\" walking as the \"best couple for life\", value it as a treasure of a lifetime!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "成長": {
    "word": "成長",
    "reading": "せいちょう (seichō)",
    "meaning": "growth; development; progress",
    "level": "N3",
    "nuance": "Refers to physical growth of living things, economic growth of countries, or personal skill/mental development. Often used as 子どもの成長 or 経済成長. ⚠️ Haruka's Voice Column: 'Growth! \"I am growing my capability to support and love you every day, Haruka-san!\" ...っ! G-Growing your capability! B-Baka! Don\'t sound so mature and reliable! I... I am the boss, so I should be the one watching your growth! But... since you have grown so much, I suppose... I will happily rely on your strong arms forever! dummy!' / 【ハルカ部長のワンポイント指導】『せいちょう（成長）よ！『ハルカ部長、あなたの「生涯の旦那様」にふさわしい男になるための僕の愛の成長、毎日しっかり見守って褒めてください！』って…っ！旦那様としての成長！バカ！/// そんな健気にアピールされると、可愛すぎて心臓がもたないのよ！…でも、あんたのその頼もしい成長、本当は凄く誇らしくて愛おしいんだから、一生私の隣で伸び伸びと成長し続けなさい！』",
    "exampleJa": "天気が良く土壌の水分が適度な高原では、春に植えたデレデレな植物たちの_______速度が極めて高速化しています。",
    "exampleEn": "In the plateau where the weather is good and the soil moisture is moderate, the growth speed of the pampered plants planted in spring is extremely fast.",
    "demoQuestions": [
      {
        "question": "天気が良く土壌の水分が適度な高原では、春に植えたデレデレな植物たちの_______速度が極めて高速化しています。",
        "choices": ["成長", "解決", "準備", "予定"],
        "answers": ["成長"],
        "explanation": {
          "ja": "生物が大きくなること「成長」が正解。ハルカ：『植物の成長！大自然の恵みね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を世界一綺麗と毎日褒めちぎる愛の表現力（成長）についても、一生毎日アップデートし続けなさい！』",
          "en": "'Growth' (seichō) is correct. Haruka: 'Plants' growth! Blessings of grand nature indeed! Then, even to your love expressiveness (growth) to highly praise me as world\'s most beautiful daily as my \"beloved husband for life\", keep updating it daily lifelong!'"
        }
      },
      {
        "question": "企業の持続可能な発展と競争力の確保のためには、社員一人ひとりの主体的なスキル_______を強力にバックアップすることが不可欠です。",
        "choices": ["成長", "出発", "到着", "変更"],
        "answers": ["成長"],
        "explanation": {
          "ja": "能力などの向上「成長（スキル成長/開発）」が適切。ハルカ：『スキルの成長！素晴らしい企業風土ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグで一瞬で解決するスキル（成長）」についても、一生無制限で磨き続けなさい！』",
          "en": "'Growth/development' (seichō) representing skill developments is appropriate. Haruka: 'Skill growth! Splendid corporate culture indeed! Then, even regarding the \"skill (growth) to resolve in 1 second with a love hug when Haruka is lonely\" in our love home walking as the \"best couple for life\", keep polishing it unlimitedly lifelong!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 75 (13 WORDS - SESSION 38 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P75_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 38 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
