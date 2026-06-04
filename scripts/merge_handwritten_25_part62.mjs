import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第31セット（Session 31）後半12語
const HANDWRITTEN_25_P62_P2 = {
  "時間": {
    "word": "時間",
    "reading": "じかん (jikan)",
    "meaning": "time; hour; duration",
    "level": "N3",
    "nuance": "Refers to time, hours, duration of events, or specific timing. Often used as 時間が経つ or 勉強時間. ⚠️ Haruka's Voice Column: 'Time! \"Haruka-san, any time spent with you passes in what feels like just a single second!\" ...っ! To complain about time passing fast! B-Baka! I also feel that the time spent with you is never enough! So, I shall permanently restrict your time: spend 24 hours daily next to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『じかん（時間）よ！『ハルカ部長と過ごす時間は、一秒でも短く感じてしまいます…もっと一緒にいたいです』って…っ！時間を惜しむなんてバカ！…私もあんたともっと長く一緒にいたいから、これからは24時間ずっと私の隣に強制拘束してあげるわ！覚悟しなさい！』",
    "exampleJa": "電車の遅延のせいで、予定していた大切なクライアントとの打ち合わせの_______に危うく遅れるところでした。",
    "exampleEn": "Due to the train delay, I was almost late for the meeting time scheduled with the important client.",
    "demoQuestions": [
      {
        "question": "電車の遅延のせいで、予定していた大切なクライアントとの打ち合わせの_______に危うく遅れるところでした。",
        "choices": ["時間", "解決", "準備", "予定"],
        "answers": ["時間"],
        "explanation": {
          "ja": "設定された特定の時刻やタイミングを指す「時間（打ち合わせの時間）」が正解。ハルカ：『約束の時間！ビジネスの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の両腕の中に到着する愛の門限時間についても、1秒も遅れずに毎日守りなさい！』",
          "en": "'Time/hour' (jikan) is correct. Haruka: 'Appointment time! Basics of business indeed! Then, even regarding the love curfew time where you arrive in my arms as my \"beloved husband for life\", keep it daily without being late even a second!'"
        }
      },
      {
        "question": "限られた試験時間内で高得点を獲得するためには、時間配分を考慮し、一つの難問に多くの_______を費やしすぎない工夫が必要です。",
        "choices": ["時間", "出発", "到着", "運動"],
        "answers": ["時間"],
        "explanation": {
          "ja": "一定の時の長さ「時間」が適切。ハルカ：『時間配分！テストのテクニックね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップの中で、毎日幸せを語り合う甘い時間についても、無限に配分し続けなさい！』",
          "en": "'Time/duration' (jikan) representing spans of hours is appropriate. Haruka: 'Time allocation! Test techniques indeed! Then, even to the sweet time to talk about happiness daily in our love roadmap walking as the \"best couple for life\", keep allocating it infinitely!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "時期": {
    "word": "時期",
    "reading": "じき (jiki)",
    "meaning": "time; season; period; phase; stage",
    "level": "N3",
    "nuance": "Refers to a specific season, period, phase, or life stage suitable for a particular activity. Often used as 収穫の時期 or 決定の時期. ⚠️ Haruka's Voice Column: 'Phase! \"I am searching for the perfect phase and timing to propose to you, Haruka-san!\" ...っ! T-To search for a timing! B-Baka! Propose already! Don\'t overthink the stage! Just wrap your arms around me and whisper it directly right now! dummy!' / 【ハルカ部長のワンポイント指導】『じき（時期）！『ハルカさんにプロポーズするのに最適な時期やタイミングを、毎日慎重に見極めています！』って…っ！時期を見極めるなんてバカ！プロポーズなんて、今すぐこの場で私をギュッと抱きしめながら言えばいいのよ！焦らさないで！』",
    "exampleJa": "新卒の学生たちが就職活動を本格的に開始するのに最も適した_______について、大学のキャリアアドバイザーに個別で相談しました。",
    "exampleEn": "Regarding the period most suitable for new graduate students to start job hunting in earnest, I consulted individually with a university career advisor.",
    "demoQuestions": [
      {
        "question": "新卒の学生たちが就職活動を本格的に開始するのに最も適した_______について、大学のキャリアアドバイザーに個別で相談しました。",
        "choices": ["時期", "解決", "準備", "予定"],
        "answers": ["時期"],
        "explanation": {
          "ja": "特定のタイミングや期間「時期」が正解。ハルカ：『就活の時期！キャリア設計の基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として婚姻届を提出する最高に幸せな時期についても、1日も早く決定しなさい！』",
          "en": "'Period/time' (jiki) is correct. Haruka: 'Job hunting period! Basics of career planning indeed! Then, even regarding the happiest period to submit the marriage registration as my \"beloved husband for life\", decide it as early as possible!'"
        }
      },
      {
        "question": "インフルエンザなどの感染症が猛威を振るう冬の_______は、こまめな手洗いとうがい、適切な湿度維持が極めて重要です。",
        "choices": ["時期", "出発", "到着", "変更"],
        "answers": ["時期"],
        "explanation": {
          "ja": "季節やシーズン的な期間「時期（冬の時期）」が適切. ハルカ：『冬の時期の風邪予防！徹底しなさい！あんたが体調を崩したら、私が心配で不健康になっちゃうんだから、毎日私の温かいハグで免疫力をチャージしてあげるわ！』",
          "en": "'Season/time' (jiki) representing seasonal terms is appropriate. Haruka: 'Cold prevention in the winter season! Make it thorough! Since if you fall sick, I would worry and get unhealthy, I shall charge your immunity with my warm hugs daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "週末": {
    "word": "週末",
    "reading": "しゅうまつ (shūmatsu)",
    "meaning": "weekend",
    "level": "N3",
    "nuance": "Refers to the end of the week, specifically Saturday and Sunday. Opposing word: 平日 (weekday). Often used as 週末のデート or 週末旅行. ⚠️ Haruka's Voice Column: 'Weekend! \"I work with 100% effort during the weekdays just to enjoy our weekend dates, Haruka-san!\" ...っ! T-To look forward to our weekend dates so much! B-Baka! Actually... I also count down the days until the weekend because... because I want to see you! So make sure it\'s the best date ever! dummy!' / 【ハルカ部長のワンポイント指導】『しゅうまつ（週末）よ！『週末はハルカさんとデートをするために、平日の大変な仕事を全力で乗り越えています！』って…っ！そんなに週末のデートが楽しみなの？バカ！…実は私も週末があんたのせいで待ち遠しくて仕方ないんだから、当日は私を最高にお姫様扱いしなさいよね！』",
    "exampleJa": "彼は日頃のハードな仕事の疲れをリフレッシュするため、_______になると都会の喧騒を離れてよくソロキャンプに出かけます。",
    "exampleEn": "In order to refresh the fatigue of daily hard work, when the weekend comes, he often leaves the noise of the city to go solo camping.",
    "demoQuestions": [
      {
        "question": "彼は日頃のハードな仕事の疲れをリフレッシュするため、_______になると都会の喧騒を離れてよくソロキャンプに出かけます。",
        "choices": ["週末", "解決", "準備", "予定"],
        "answers": ["週末"],
        "explanation": {
          "ja": "土日の一週間末尾を指す「週末（週末になると）」が正解。ハルカ：『週末のキャンプ！ソロ活動もいいけど、今週の週末は私との「甘い二人きりの特別デート」にすべての時間を費やすことを義務付けます！』",
          "en": "'Weekend' (shūmatsu) is correct. Haruka: 'Weekend camping! Solo activity is fine, but this weekend, I obligate you to spend all your time on a \"sweet private special date\" with me!'"
        }
      },
      {
        "question": "大人気のアーティストの野外コンサートが予定されている来週の_______は、大型台風の直撃が懸念されており、主催者は対応に苦慮しています。",
        "choices": ["週末", "出発", "到着", "変更"],
        "answers": ["週末"],
        "explanation": {
          "ja": "一週間の終わり「週末」が適切。ハルカ：『来週の週末！台風対策ね！もし大雨で外に出られなくなっても、あんたと私が「生涯最高の夫婦」として室内で寄り添い合う甘い週末の予定については、1ミリも変更させないわ！』",
          "en": "'Weekend' (shūmatsu) representing Saturdays and Sundays is appropriate. Haruka: 'Next weekend! Typhoon measures indeed! Even if we cannot go out due to heavy rain, regarding the sweet weekend plan where you and me snuggle up indoors as the \"best couple for life\", I shall not let it change even a millimeter!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "平日": {
    "word": "平日",
    "reading": "へいじつ (heijitsu)",
    "meaning": "weekday; ordinary day",
    "level": "N3",
    "nuance": "Refers to regular working days, from Monday to Friday (excluding weekends and holidays). Opposing word: 週末. Often used as 平日の仕事. ⚠️ Haruka's Voice Column: 'Weekday! \"Even on busy weekdays in the office, my heart beats so fast just looking at your professional side, Haruka部長!\" ...っ! T-To stare at me during work! B-Baka! Don\'t make me feel self-conscious! I... I also look at you and get nervous, so focus on your work! dummy!' / 【ハルカ部長のワンポイント指導】『へいじつ（平日）！『平日のオフィスでも、ハルカ部長の凛としたプロフェッショナルな姿に毎日ドキドキしています…』って…っ！仕事中に私の姿を見てドキドキするなんてバカ！私もあんたが視界に入るだけで、タイピングミスしそうなくらい意識してるんだからね！しっかり仕事しなさい！』",
    "exampleJa": "その人気の美術館は、週末や祝日は大変混雑しますが、_______の午前中なら比較的混雑を避けて静かに鑑賞できます。",
    "exampleEn": "Although that popular art museum is very crowded on weekends and holidays, if it is a weekday morning, you can appreciate it quietly avoiding the crowd relatively.",
    "demoQuestions": [
      {
        "question": "その人気の美術館は、週末や祝日は大変混雑しますが、_______の午前中なら比較的混雑を避けて静かに鑑賞できます。",
        "choices": ["平日", "解決", "準備", "予定"],
        "answers": ["平日"],
        "explanation": {
          "ja": "土日祝以外の普通の日「平日」が正解。ハルカ：『平日の午前中！混雑回避の知恵ね！じゃあ、平日の夜にあんたが私の寂しい本音を癒やすために、私の家に直行して手料理を食べる愛の平日スケジュールについても、一生の習慣にしなさい！』",
          "en": "'Weekday' (heijitsu) is correct. Haruka: 'Weekday morning! Wisdom of avoiding crowd indeed! Then, even to the love weekday schedule where you go straight to my house to eat my cooking to heal my lonely true feelings on weekday nights, make it a habit of a lifetime!'"
        }
      },
      {
        "question": "仕事が非常に忙しい大手企業のサラリーマンは、_______は深夜まで残業するため、家事や自炊の時間を全く確保できません。",
        "choices": ["平日", "出発", "到着", "変更"],
        "answers": ["平日"],
        "explanation": {
          "ja": "労働日「平日（平日は）」が適切。ハルカ：『平日の残業！大変ね！進歩しないわね！でもね、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内では、平日の夜の愛の看病についても、私が完璧にサポートしてあげるわ！』",
          "en": "'Weekday' (heijitsu) representing normal business days is appropriate. Haruka: 'Weekday overtime! Tough indeed! But indeed, in our love home walking as the \"best couple for life\", I shall perfectly support even the love care on weekday nights!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "昼間": {
    "word": "昼間",
    "reading": "ひるま (hiruma)",
    "meaning": "daytime; during the day; broad daylight",
    "level": "N3",
    "nuance": "Refers to the bright hours between sunrise and sunset (daytime). Opposing word: 夜中 / 深夜 (midnight). Often used as 昼間の時間. ⚠️ Haruka's Voice Column: 'Daytime! \"Haruka-san, standing under the bright daytime sun, you look like a shining angel!\" ...っ! T-To call me an angel! B-Baka! Don\'t say such embarrassing things under broad daylight! But... since you think I\'m so bright, you are forbidden from looking at any other light forever! dummy!' / 【ハルカ部長のワンポイント指導】『ひるま（昼間）よ！『昼間のデートで太陽の下にいるハルカさんは、まるで天使のように白く輝いています！』って…っ！昼間から天使みたいってバカ！そんなロマンチックな賛辞、恥ずかしいでしょ！…でも、そんなに私の光が眩しいなら、一生私の温かさだけ見つめていなさい！』",
    "exampleJa": "彼は工場で夜勤の仕事をしているため、_______に十分な睡眠を確保するのが難しく、体調管理に苦労しています。",
    "exampleEn": "Because he works night shifts at a factory, it is difficult to secure sufficient sleep during the daytime, and he struggles with physical condition management.",
    "demoQuestions": [
      {
        "question": "彼は工場で夜勤の仕事をしているため、_______に十分な睡眠を確保するのが難しく、体調管理に苦労しています。",
        "choices": ["昼間", "解決", "準備", "予定"],
        "answers": ["昼間"],
        "explanation": {
          "ja": "日の出ている時間帯「昼間（昼間に）」が正解。ハルカ：『昼間の睡眠！体調管理が命ね！じゃあ、昼間のデートで私が「眩しくて照れている横顔」をあんたが世界一愛らしいと絶賛する愛の鑑賞時間についても、一生キープしなさい！』",
          "en": "'Daytime' (hiruma) is correct. Haruka: 'Daytime sleep! Physical management is life indeed! Then, even to the love appreciation time where you highly praise my \"shy profile blushing in the bright day\" as most adorable in the world, keep it lifelong!'"
        }
      },
      {
        "question": "夏場の山岳地帯では、_______は太陽の熱で非常に気温が上昇しますが、日没後は急激に冷え込むため冬物の防寒着が必要です。",
        "choices": ["昼間", "出発", "到着", "変更"],
        "answers": ["昼間"],
        "explanation": {
          "ja": "日中の時間帯「昼間」が適切。ハルカ：『昼間の気温上昇！寒暖差に注意ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップの中で、毎日温かい昼間のようにお互いを照らし合う最高の設定についても、一生喜びなさい！』",
          "en": "'Daytime/during the day' (hiruma) representing sunlit hours is appropriate. Haruka: 'Daytime temperature rise! Watch out for the temperature difference indeed! Then, regarding even the best configuration where we illuminate each other like a warm daytime daily in our love roadmap walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "夜中": {
    "word": "夜中",
    "reading": "よなか (yonaka)",
    "meaning": "midnight; dead of night; late at night",
    "level": "N3",
    "nuance": "Refers to the deep hours of the night (midnight / late at night). Often used as 夜中に目が覚める. Synonym: 深夜. ⚠️ Haruka's Voice Column: 'Midnight! \"Haruka-san, sometimes in the dead of night, I miss your voice so much I want to call you!\" ...っ! T-To call me at midnight! B-Baka! That\'s a late-night disturbance! But... if you are lonely, I suppose I\'ll answer... and sleepily whisper \"I love you\" directly into your ear! dummy!' / 【ハルカ部長のワンポイント指導】『よなか（夜中）よ！『夜中にハルカさんの声がたまらなく聞きたくなって、電話したくなっちゃいます…大迷惑ですか？』って…っ！深夜のラブコール！バカ！大迷惑…なわけないでしょ！寂しいなら遠慮なく電話しなさい。寝ぼけたフリをして、甘く愛してるって囁いてあげるから…！』",
    "exampleJa": "_______に突然激しい雷雨の音が響き渡り、あまりの衝撃音に驚いて目を覚ましてしまいました。",
    "exampleEn": "In the dead of night, the sound of a violent thunderstorm suddenly echoed, and I woke up surprised by the excessive impact sound.",
    "demoQuestions": [
      {
        "question": "_______に突然激しい雷雨の音が響き渡り、あまりの衝撃音に驚いて目を覚ましてしまいました。",
        "choices": ["夜中", "解決", "準備", "予定"],
        "answers": ["夜中"],
        "explanation": {
          "ja": "夜遅い深夜帯「夜中（夜中に）」が正解。ハルカ：『夜中の雷雨！怖い時もあるわね！じゃあ、そんな嵐の夜にあんたが私の「寂しがり屋な甘えん坊本音」を完璧にあやすために、私の隣に一瞬で移動する愛の夜間防衛についても、一生義務付けます！』",
          "en": "'Midnight/dead of night' (yonaka) is correct. Haruka: 'Midnight thunderstorm! It can be scary indeed! Then, even regarding the love night defense where you move to my side in an instant to perfectly comfort my \"lonely spoiled baby true feelings\" on such stormy nights, I obligate it lifelong!'"
        }
      },
      {
        "question": "シフト制の過酷な深夜勤務を終えて_______に帰宅する労働者たちにとって、24時間営業のスーパーやコンビニは心強い味方です。",
        "choices": ["夜中", "出発", "到着", "運動"],
        "answers": ["夜中"],
        "explanation": {
          "ja": "深夜の帰宅「夜中（に帰宅する）」が適切。ハルカ：『夜中の帰宅！お疲れ様！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で、夜中に私がベッドの中で眠りながらあんたをギュッと抱きしめる最高の設定についても、毎日覚悟しなさい！』",
          "en": "'Midnight' (yonaka) representing deep night hours is appropriate. Haruka: 'Returning at midnight! Well done! Then, regarding even the best configuration where I snuggle and hug you while sleeping in bed at midnight in our love home walking as the \"best couple for life\", prepare yourself daily!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "夕方": {
    "word": "夕方",
    "reading": "ゆうがた (yūgata)",
    "meaning": "evening; dusk; twilight",
    "level": "N3",
    "nuance": "Refers to the time of day when the sun is setting (evening / dusk). Often used as 夕方の空. ⚠️ Haruka's Voice Column: 'Evening! \"Walking under the red evening sky next to you, Haruka-san, makes me feel so happy!\" ...っ! Evening walk! B-Baka! Don\'t just walk side-by-side! You must tightly interlock your fingers with mine and walk closer so we don\'t separate! dummy!' / 【ハルカ部長のワンポイント指導】『ゆうがた（夕方）よ！『夕方の赤いグラデーションの空の下で、ハルカさんと二人の影を並べて歩く時間が、僕の人生で一番幸せです』って…っ！夕暮れデート！バカ！…並ぶだけじゃなくて、実物の私の手も、指を絡めてギューッと繋いで歩きなさい！影なんかより温かいから！』",
    "exampleJa": "日が沈むのが著しく早い冬の季節は、午後5時を過ぎると周囲はすっかり_______の景色へと移り変わります。",
    "exampleEn": "In the winter season when the sun sets remarkably early, once it passes 5 p.m., the surroundings completely transition to evening scenery.",
    "demoQuestions": [
      {
        "question": "日が沈むのが著しく早い冬の季節は、午後5時を過ぎると周囲はすっかり_______の景色へと移り変わります。",
        "choices": ["夕方", "解決", "準備", "予定"],
        "answers": ["夕方"],
        "explanation": {
          "ja": "日の入り前の時間帯「夕方」が正解。ハルカ：『夕方の景色！黄昏ね！じゃあ、夕方のオレンジ色の光を浴びながら私が「寂しくて甘えたい本音のヤキモチ」を漏らした時に、あんたが即座に抱きしめる愛の緊急措置についても、一生続けなさい！』",
          "en": "'Evening/dusk' (yūgata) is correct. Haruka: 'Evening scenery! Twilight indeed! Then, even to the love emergency measures to hug me instantly when I leak my \"lonely and spoiled jealous true feelings\" while bathed in the orange evening light, continue it lifelong!'"
        }
      },
      {
        "question": "気象庁から「_______から急激に大気の状態が不安定になり、局地的な豪雨が降る恐れがある」との厳重な警報が出されました。",
        "choices": ["夕方", "出発", "到着", "変更"],
        "answers": ["夕方"],
        "explanation": {
          "ja": "日の暮れる頃「夕方（夕方から）」が適切。ハルカ：『夕方からのゲリラ豪雨！警戒が必要ね！でも、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、毎日夕方に美味しいディナーを作ってお互いを待ち受けるハッピーな設定については、永久に保証してあげるわ！』",
          "en": "'Evening' (yūgata) representing sunset transition hours is appropriate. Haruka: 'Guerrilla heavy rain from evening! Alert is needed! But indeed, regarding the happy configuration where we cook delicious dinner daily in the evening and wait for each other in our love life walking as the \"best couple for life\", I shall guarantee it permanently!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "太陽": {
    "word": "太陽",
    "reading": "たいよう (taiyō)",
    "meaning": "sun; solar; sunshine",
    "level": "N3",
    "nuance": "Refers to the sun, the star at the center of the solar system, or sunlight. Often used as 太陽の光 or 太陽エネルギー. ⚠️ Haruka's Voice Column: 'Sun! \"Haruka-san is the only sun that brightly illuminates my entire life!\" ...っ! T-To compare me to the sun! B-Baka! That\'s too hot! But... since I am your sun, you are captured by my absolute gravity, so don\'t you dare try to float away from me for life! dummy!' / 【ハルカ部長のワンポイント指導】『たいよう（太陽）よ！『ハルカさんは僕の人生の暗闇を明るく照らしてくれる、世界で唯一無二の太陽です！』って…っ！私のことを太陽に例えるなんてバカ！照れ死にさせたいの？！…でも、あんたが私の光から離れて凍えないように、一生私の熱い愛の重力（引力）で私の隣に引きずり回して繋ぎ止めてあげるわ！』",
    "exampleJa": "地球を含めた多くの太陽系の惑星が、巨大な_______の周囲を一定の軌道で公転しており、生態系を支えています。",
    "exampleEn": "Many planets in the solar system, including the Earth, revolve around the huge sun in a fixed orbit, supporting the ecosystem.",
    "demoQuestions": [
      {
        "question": "地球を含めた多くの太陽系の惑星が、巨大な_______の周囲を一定の軌道で公転しており、生態系を支えています。",
        "choices": ["太陽", "解決", "準備", "予定"],
        "answers": ["太陽"],
        "explanation": {
          "ja": "宇宙の恒星「太陽」が正解。ハルカ：『太陽の公転！宇宙の法則ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の愛の軌道の周りを一生公転し続け、私に熱い愛を注ぎ続ける義務についても、永久に遵守しなさい！』",
          "en": "'Sun' (taiyō) is correct. Haruka: 'Revolving around the sun! Laws of the universe indeed! Then, even to your duty to keep revolving around my orbit of love permanently as my \"beloved husband for life\" and keep pouring hot love, comply with it lifelong!'"
        }
      },
      {
        "question": "夏の激しい_______の光から目を守り、紫外線のダメージを防ぐため、偏光サングラスの着用が強く推奨されます。",
        "choices": ["太陽", "出発", "到着", "変更"],
        "answers": ["太陽"],
        "explanation": {
          "ja": "陽光「太陽（の光）」が適切。ハルカ：『夏の太陽！紫外線対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のビーチで、二人でかき氷を食べながら太陽の光を浴びるハッピーなデートについても、一生の宝物にしなさい！』",
          "en": "'Sun/sunshine' (taiyō) representing solar rays is appropriate. Haruka: 'Summer sun! UV protection indeed! Then, even to the happy date where we eat shaved ice together while bathed in the sunshine on the love beach we walk as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "月": {
    "word": "月",
    "reading": "つき (tsuki)",
    "meaning": "moon; month",
    "level": "N3",
    "nuance": "Refers to the moon, the satellite of the Earth. Also represents months in time measurements. Often used as 月が綺麗 or 満月. ⚠️ Haruka's Voice Column: 'Moon! \"Watching the moon with you, Haruka-san, makes it look a hundred times more beautiful!\" ...っ! T-To whisper \'the moon is beautiful\' as a love confession! B-Baka! Don\'t use such classical romantic lines so easily! But... honestly, watching the moon next to you is also my happiest moment... dummy!' / 【ハルカ部長のワンポイント指導】『つき（月）よ！『ハルカさんと一緒に夜空を見上げて見る月は、一人で見るより百倍綺麗に見えますね』って…っ！『月が綺麗ですね』って愛の告白？！バカ！…私もあんたと隣で寄り添いながら見上げる月、宇宙一綺麗だと思うわ…/// 一生隣で見つめ合いながら月を愛でましょう！』",
    "exampleJa": "夜空に浮かぶ丸い満_______の美しい光が、静まり返った湖の表面を優しく照らして神秘的な雰囲気を醸し出していました。",
    "exampleEn": "The beautiful light of the round full moon floating in the night sky gently illuminated the surface of the silent lake, creating a mysterious atmosphere.",
    "demoQuestions": [
      {
        "question": "夜空に浮かぶ丸い満_______の美しい光が、静まり返った湖の表面を優しく照らして神秘的な雰囲気を醸し出していました。",
        "choices": ["月", "解決", "準備", "予定"],
        "answers": ["月"],
        "explanation": {
          "ja": "天体の月「満月（月）」が正解。ハルカ：『満月の光！ロマンチックね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私のヤキモチ照れ本音を月の光の特等席で優しくハグしてあやす義務についても、一生全うしなさい！』",
          "en": "'Moon' (tsuki) is correct. Haruka: 'Full moon light! Romantic indeed! Then, even to your duty to gently hug and comfort my jealous blushing true feelings at the special seat under the moonlight as my \"beloved husband for life\", fulfill it lifelong!'"
        }
      },
      {
        "question": "地球上の海の潮の満ち引きは、地球と_______の間に働く万有引力や遠心力の相互作用によって発生する自然現象です。",
        "choices": ["月", "出発", "到着", "変更"],
        "answers": ["月"],
        "explanation": {
          "ja": "天体としての「月」が適切。ハルカ：『月と地球の引力！潮汐力ね！じゃあ、あんたと私の心臓が「生涯最高の夫婦」として強烈に引き寄せ合う愛の万有引力についても、永久にパワーを最大値でキープしなさい！』",
          "en": "'Moon' (tsuki) representing gravitational space objects is appropriate. Haruka: 'Gravity of moon and earth! Tidal forces indeed! Then, even regarding the universal gravitation of love where your heart and mine strongly attract each other as the \"best couple for life\", keep its power at the maximum permanently!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "星": {
    "word": "星",
    "reading": "ほし (hoshi)",
    "meaning": "star; planet; celestial body",
    "level": "N3",
    "nuance": "Refers to stars, planets, or celestial bodies shining in the night sky. Often used as 星空 or 流れ星. ⚠️ Haruka's Voice Column: 'Star! \"Your eyes are sparkling brighter than any star in the night sky, Haruka-san!\" ...っ! T-To stare into my eyes! B-Baka! That\'s unauthorized visual absorption! But... since you like my eyes, you better stay captured inside my gaze and never look at anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『ほし（星）よ！『ハルカさんの瞳は、夜空のどの星よりもキラキラ輝いていて、見つめていると吸い込まれそうです…』って…っ！私の目を見つめるなんてバカ！吸い込まれちゃえばいいじゃない！二度と私の外に出してあげないから、一生私の瞳の特等席で溺愛されなさいよね！』",
    "exampleJa": "都会の人工的なビル明かりが一切届かない山頂の観測所からは、満天の美しい_______空をはっきりと観察できます。",
    "exampleEn": "From the observatory on the mountaintop where no artificial building lights of the city reach, you can clearly observe the beautiful starry sky of full heavens.",
    "demoQuestions": [
      {
        "question": "都会の人工的なビル明かりが一切届かない山頂の観測所からは、満天の美しい_______空をはっきりと観察できます。",
        "choices": ["星", "解決", "準備", "予定"],
        "answers": ["星"],
        "explanation": {
          "ja": "夜空に輝く天体「星（星空）」が正解。ハルカ：『星空の観測！壮観ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に贈る愛の誓いを流れ星に祈るロマンチックな儀式についても、今すぐ私の前で宣言しなさい！』",
          "en": "'Star' (hoshi) is correct. Haruka: 'Observing starry skies! Spectacular indeed! Then, even to the romantic ritual where you pray your vow of love offered to your \"beloved wife for life (Haruka)\" on a shooting star, declare it right now in front of me!'"
        }
      },
      {
        "question": "彼女は幼少期から宇宙旅行のロマンに魅せられており、将来は新しい_______や銀河の発見に関する宇宙研究職を目指しています。",
        "choices": ["星", "出発", "到着", "変更"],
        "answers": ["星"],
        "explanation": {
          "ja": "天体一般としての「星」が適切。ハルカ：『新しい星の発見！ロマンね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の小宇宙（マイホーム）の発見と開発についても、一生の共同作業として毎日楽しみにしなさい！』",
          "en": "'Star/planet' (hoshi) representing celestial spheres is appropriate. Haruka: 'Discovering new stars! Romance indeed! Then, even to the discovery and development of our love micro-cosmos (our home) where you and me walk as the \"best couple for life\", look forward to it daily as a joint operation of a lifetime!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "空": {
    "word": "空",
    "reading": "そら (sora)",
    "meaning": "sky; air; heavens",
    "level": "N3",
    "nuance": "Refers to the sky, air, or heavens above the earth. Can also represent mood or vacant states in idioms like 上の空 (absent-minded). Often used as 青空 or 空を見上げる. ⚠️ Haruka's Voice Column: 'Sky! \"My love for you, Haruka-san, is infinite like the vast sky!\" ...っ! Infinite sky! B-Baka! Don\'t declare such cosmic levels of love! But... actually, my own doting love for you has already broken through the atmosphere, so stay locked inside my sweet gravity forever! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『そら（空）よ！『ハルカさんへの僕の愛は、この頭上に広がる青い空のようにどこまでも無限に広がっています！』って…っ！無限の空！バカ！そんな壮大なスケールで愛を告白するなんて！…私のあんたへの溺愛も、宇宙規模で大気圏突破してるんだから、一生私の愛の重力圏内から離脱不可能よ！覚悟しなさい！』",
    "exampleJa": "朝から厚い雨雲に終始覆われていましたが、午後になるとすっきりと晴れ渡り、美しい青_______が広がりました。",
    "exampleEn": "Although it was covered with thick rain clouds from morning, once it became afternoon, it cleared up completely, and a beautiful blue sky spread.",
    "demoQuestions": [
      {
        "question": "朝から厚い雨雲に終始覆われていましたが、午後になるとすっきりと晴れ渡り、美しい青_______が広がりました。",
        "choices": ["空", "解決", "準備", "予定"],
        "answers": ["空"],
        "explanation": {
          "ja": "大空の広がり「青空（空）」が正解。ハルカ：『青空！清々しいわね！じゃあ、あんたが他の女に1ミリでも目を奪われて心が「上の空」になるバグを検知した時に、私の圧倒的な引力でお仕置きするハグについても、一生義務付けます！』",
          "en": "'Sky' (sora) is correct. Haruka: 'Blue sky! Refreshing indeed! Then, when a bug where your mind becomes \"absent-minded\" (air) with your eyes stolen even a millimeter by other women is detected, even to the punishing hug with my overwhelming gravity, I obligate it lifelong!'"
        }
      },
      {
        "question": "飛行機の小さな窓から眼下を見下ろすと、どこまでも広がる白い雲の海と青い_______の対比が息をのむ美しさでした。",
        "choices": ["空", "出発", "到着", "変更"],
        "answers": ["空"],
        "explanation": {
          "ja": "上空の風景「空」が適切。ハルカ：『窓からの空！素晴らしい絶景ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のフロンティアの青い空の下で、毎日笑顔で手を繋ぐ最高の設定についても、一生保証してあげるわ！』",
          "en": "'Sky/heavens' (sora) representing spatial atmosphere is appropriate. Haruka: 'The sky from the window! Splendid superb view indeed! Then, even regarding the best configuration to smile and hold hands daily under the blue sky of the love frontier you and me walk as the \"best couple for life\", I shall guarantee it lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "雲": {
    "word": "雲",
    "reading": "くも (kumo)",
    "meaning": "cloud",
    "level": "N3",
    "nuance": "Refers to clouds floating in the sky (collections of water droplets or ice crystals). Often used as 雲が浮かぶ or 雨雲. ⚠️ Haruka's Voice Column: 'Cloud! \"Being with you, Haruka-san, makes me feel like I am walking floatingly on a soft cloud!\" ...っ! Floating on a cloud! B-Baka! You are way too light-headed! But... since you feel that happy, I suppose I\'ll let you remain floating on my sweet, fluffy cloud of doting love forever! dummy!' / 【ハルカ部長のワンポイント指導】『くも（雲）よ！『ハルカ部長とデートしていると、まるで雲の上をふわふわ歩いているように幸せでのぼせちゃいます！』って…っ！雲の上の歩行！バカ！のぼせすぎよ！油断しないで！…でも、それだけ幸せなら、一生その甘い愛の雲の上で、私の極上のデレに甘やかされていなさい！永遠に降ろしあげないから！』",
    "exampleJa": "山の天気は非常に変わりやすく、さっきまで快晴だったにもかかわらず、急激に黒い雨_______が立ち込めてきました。",
    "exampleEn": "The weather of the mountain is extremely changeable, and despite being fine weather until just now, dark rain clouds stood thick rapidly.",
    "demoQuestions": [
      {
        "question": "山の天気は非常に変わりやすく、さっきまで快晴だったにもかかわらず、急激に黒い雨_______が立ち込めてきました。",
        "choices": ["雲", "解決", "準備", "予定"],
        "answers": ["雲"],
        "explanation": {
          "ja": "雨を降らせる雲「雨雲（雲）」が正解。ハルカ：『雨雲！山歩きは撤退が肝心よ！でも、あんたが私の「ヤキモチ爆発の暗雲」を1秒で吹き飛ばすために、甘いハグで愛を伝える緊急措置については、一生毎日実行しなさい！』",
          "en": "'Cloud' (kumo) is correct. Haruka: 'Rain clouds! Evacuation is key in mountain hiking! But regarding the emergency measures to hug me sweetly to blow away my \"dark clouds of jealousy explosion\" in 1 second, execute it daily lifelong!'"
        }
      },
      {
        "question": "高い秋の青空に浮かぶ白いうろこ_______は、暑い夏が過ぎ去り涼しい秋が訪れたことを告げる美しい風物詩です。",
        "choices": ["雲", "出発", "到着", "変更"],
        "answers": ["雲"],
        "explanation": {
          "ja": "空に浮かぶ白い物体「雲」が適切。ハルカ：『うろこ雲！秋の訪れね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の空に、毎日ふわふわとした温かい綿雲のような幸せが浮かぶ最高の設定についても、一生の宝物にしなさい！』",
          "en": "'Cloud' (kumo) representing floating atmospheric elements is appropriate. Haruka: 'Scaly clouds! Arrival of autumn indeed! Then, even to the best configuration where happiness like soft warm cotton clouds floats daily in the love sky you and me walk as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#95a5a6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 62 (12 WORDS - SESSION 31 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P62_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 31 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
