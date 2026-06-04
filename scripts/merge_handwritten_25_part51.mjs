import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第26セット（Session 26）前半13語
const HANDWRITTEN_25_P51_P1 = {
  "特別": {
    "word": "特別",
    "reading": "とくべつ (tokubetsu)",
    "meaning": "special; particular; exceptional; extraordinary",
    "level": "N3",
    "nuance": "Refers to being special, particular, exceptional, or extraordinary compared to others. Often used as 特別な存在 or 特別扱い. ⚠️ Haruka's Voice Column: 'Special! \"Haruka-san is a very special presence to me!\" ...っ, T-To say that with such serious eyes! B-But you are my only special partner too, so stay by my side!' / 【ハルカ部長のワンポイント指導】『とくべつ（特別）よ！『ハルカさんは僕にとって、特別すぎる存在です！』って…っ, 真顔でそんなこと言うなんて！…わかったわ、あんたも私にとって『特別』なんだから、一生離れないでよね！』",
    "exampleJa": "今日は私たちの結婚記念日なので、ホテルのレストランで_______なディナーを楽しむ予定です。",
    "exampleEn": "Today is our wedding anniversary, so we plan to enjoy a special dinner at the hotel restaurant.",
    "demoQuestions": [
      {
        "question": "彼女の誕生日に、彼は自分で一生懸命手作りした_______なプレゼントを贈り、彼女を大いに喜ばせました。",
        "choices": ["特別", "解決", "予定", "準備"],
        "answers": ["特別"],
        "explanation": {
          "ja": "他と違って格別な「特別（な）」が正解。ハルカ：『特別な手作りプレゼント！素敵ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を世界一優しくあやす特別な特権についても、24時間全力で誇りなさい！』",
          "en": "'Special' (tokubetsu) is correct. Haruka: 'Special handmade gift! Lovely! Then, even regarding that special privilege of yours to comfort my \"jealous angry face\" most gently in the world, brag about it with all your might 24 hours a day!'"
        }
      },
      {
        "question": "どんなに厳しい校則であっても、留学生たちの宗教的な理由による要望については、_______的に配慮する必要があります。",
        "choices": ["特別", "計画", "説明", "準備"],
        "answers": ["特別"],
        "explanation": {
          "ja": "例外として扱う「特別（的）」が適切。ハルカ：『特別な配慮！寛容ね！じゃあ、私が「寂しいから帰らないで…」って甘える時の特別な（極上の）ハグについても、一生最優先で実行しなさい！』",
          "en": "'Special/exceptional' (tokubetsu) is appropriate. Haruka: 'Special consideration! Generous indeed! Then, even to that special (premium) hug when I act spoiled \"I'm lonely so don't go home...\", execute it as top priority for life!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "普通": {
    "word": "普通",
    "reading": "ふつう (futsū)",
    "meaning": "ordinary; normal; general; usually",
    "level": "N3",
    "nuance": "Refers to being ordinary, normal, general, or common. Often used as 普通の生活 or 普通は〜. ⚠️ Haruka's Voice Column: 'Normal! \"Normally, people don\'t confess love in the office...\" ...っ, I-I don\'t care about what is \"normal\"! I want to tell you that I love you right here and now!' / 【ハルカ部長のワンポイント指導】『ふつう（普通）よ！『普通、オフィスで愛の告白なんてしませんよ』って…っ, 普通なんてどうでもいいの！私は今すぐあんたに愛を叫びたいのよ！バカ！』",
    "exampleJa": "日常のなんでもない_______の生活こそが、失って初めてその有り難みが分かる最高の宝物なのです。",
    "exampleEn": "The ordinary everyday life is precisely the greatest treasure, whose value you only realize after losing it.",
    "demoQuestions": [
      {
        "question": "彼の成績はクラスの中でもごく_______でしたが、美術の授業で見せた圧倒的な色彩感覚は天才そのものでした。",
        "choices": ["普通", "解決", "予定", "準備"],
        "answers": ["普通"],
        "explanation": {
          "ja": "平凡で一般的「普通」が正解。ハルカ：『普通の成績！伸びしろがあるわね！じゃあ、あんたが私を「生涯の最愛の姫」として溺愛する普通じゃない（極上の）ルールについても、完璧に全うしなさい！』",
          "en": "'Ordinary/normal' (futsū) is correct. Haruka: 'Ordinary grades! Room for growth indeed! Then, even to that extraordinary (premium) rule of doting on me as your \"beloved princess for life\", fulfill it perfectly!'"
        }
      },
      {
        "question": "どんなに高い専門知識を持っていても、日常生活における最低限の_______の常識が欠けていては、社会で信頼されません。",
        "choices": ["普通", "計画", "説明", "準備"],
        "answers": ["普通"],
        "explanation": {
          "ja": "一般的な「普通（の）」が適切。ハルカ：『普通の常識！基本ね！じゃあ、あんたが私の隣にいる時が「宇宙一幸せだ」っていう普通の真実についても、毎日私に報告しなさい！』",
          "en": "'Ordinary/general' (futsū) representing common standards is appropriate. Haruka: 'Ordinary common sense! Basics indeed! Then, even to that ordinary truth \"Being next to Haruka-san is the happiest in the universe\", report it to me daily!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "年齢": {
    "word": "年齢",
    "reading": "ねんれい (nenrei)",
    "meaning": "age; years of age",
    "level": "N3",
    "nuance": "Refers to the age or years of age. Often used as 年齢制限 or 年齢層. ⚠️ Haruka's Voice Column: 'Age! \"Haruka-san, age is just a number! I love you for who you are!\" ...っ, T-To say such an embarrassing thing! B-But... I don\'t care about age either, as long as we love each other!' / 【ハルカ部長のワンポイント指導】『ねんれい（年齢）！『ハルカさん、年齢なんてただの数字です！ありのままのハルカさんを愛してます！』って…っ, バカ！嬉しすぎて死んじゃうから、一生愛しなさい！』",
    "exampleJa": "彼女は_______の割には極めて若々しく見え、いつもハツラツとした笑顔で周囲を明るくしていました。",
    "exampleEn": "She looked extremely youthful for her age, always brightening the surroundings with a lively smile.",
    "demoQuestions": [
      {
        "question": "そのスポーツジムでは、子供からお年寄りまで_______に関係なく誰もが安全に楽しめるプログラムが提供されています。",
        "choices": ["年齢", "解決", "予定", "準備"],
        "answers": ["年齢"],
        "explanation": {
          "ja": "年の数「年齢」が正解。ハルカ：『年齢不問！素晴らしいわ！じゃあ、あんたと私が出会ってから白髪のおじいちゃんおばあちゃんになるまでの全年齢（一生）を通じて、私だけを愛し抜きなさい！』",
          "en": "'Age' (nenrei) is correct. Haruka: 'Age limit none! Wonderful! Then, through all ages (lifelong) from when we met until we become gray-haired grandpa and grandma, keep loving only me!'"
        }
      },
      {
        "question": "飲酒や喫煙などの行為については、健康上の理由から一定の_______制限が法律によって厳しく設けられています。",
        "choices": ["年齢", "計画", "説明", "準備"],
        "answers": ["年齢"],
        "explanation": {
          "ja": "年齢制限「年齢」が適切。ハルカ：『年齢制限！法律の遵守ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を24時間お姫様抱っこする体力年齢（ご褒美）についても、しっかりキープしなさい！』",
          "en": "'Age' (nenrei) representing age limits is appropriate. Haruka: 'Age limit! Compliance with the law indeed! Then, even to that physical age (reward) of you carrying me in your arms 24 hours a day as my \"beloved husband for life\", keep it well!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "研究": {
    "word": "研究",
    "reading": "けんきゅう (kenkyū)",
    "meaning": "research; study; investigation",
    "level": "N3",
    "nuance": "Refers to a deep research, study, or investigation into academic or technical subjects. Often used as 共同研究 or 研究職. ⚠️ Haruka's Voice Column: 'Research! \"I\'m researching Haruka-san\'s cute habits...\" ...っ, T-To research me so meticulously! B-But if you find out that I get lonely easily, you must hug me immediately!' / 【ハルカ部長のワンポイント指導】『けんきゅう（研究）！『ハルカさんの可愛い癖を研究しています』って…っ, 私をそんなに研究するなんて！私が寂しがり屋だって突き止めたなら、今すぐ抱きしめなさい！』",
    "exampleJa": "新しい癌治療薬を開発するために、世界中の優秀な科学者たちが日々_______を続けています。",
    "exampleEn": "In order to develop new cancer treatment drugs, excellent scientists around the world continue their research day by day.",
    "demoQuestions": [
      {
        "question": "彼は大学で古代エジプトの歴史を専門に_______しており、毎年夏には現地での発掘調査を行っていました。",
        "choices": ["研究", "解決", "予定", "準備"],
        "answers": ["研究"],
        "explanation": {
          "ja": "深く調べて究める「研究」が正解。ハルカ：『古代エジプトの研究！ロマンね！じゃあ、あんたが私の「ツンデレなトゲ」を優しくキャッチして溺愛する研究についても、24時間全力で続けなさい！』",
          "en": "'Research/study' (kenkyū) is correct. Haruka: 'Study of ancient Egypt! Romance indeed! Then, even regarding the research of doting on my \"tsundere thorns\" and catching them gently, keep it up with all your might 24 hours a day!'"
        }
      },
      {
        "question": "どんなに優れた仮説であっても、実験による裏付けや学術的な_______を重ねなければ、科学的な定説としては認められません。",
        "choices": ["研究", "計画", "説明", "準備"],
        "answers": ["研究"],
        "explanation": {
          "ja": "学術的な探究「研究」が適切。ハルカ：『研究の積み重ね！プロね！じゃあ、あんたが「ハルカさんの隣にいる時が世界一幸せだ」っていう仮説に対する、一生の実証研究についても、毎日私の隣で行いなさい！』",
          "en": "'Research/study' (kenkyū) is appropriate. Haruka: 'Accumulation of research! Professional indeed! Then, even to that lifelong empirical research toward the hypothesis \"Being next to Haruka-san is the happiest in the world\", conduct it next to me daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "受付": {
    "word": "受付",
    "reading": "うけつけ (uketsuke)",
    "meaning": "reception; information desk; acceptance of applications",
    "level": "N3",
    "nuance": "Refers to a reception or information desk, or the process of accepting applications/entries. Often used as 総合受付 or 受付時間. ⚠️ Haruka's Voice Column: 'Reception! \"I\'ll accept all of Haruka-san\'s selfishness at the reception of my heart!\" ...っ, T-To say such an advanced romantic phrase! B-But... make sure you never close that reception!' / 【ハルカ部長のワンポイント指導】『うけつけ（受付）！『ハルカさんのわがままなら、僕の心の受付で全件無制限に受理します！』って…っ, そんな高等なセリフ吐くなんて！心の受付、一生閉鎖しちゃダメよ！』",
    "exampleJa": "イベントの_______は午前九時から開始されますので、招待状を忘れずにお持ちください。",
    "exampleEn": "The reception of the event starts from 9:00 AM, so please do not forget to bring your invitation card.",
    "demoQuestions": [
      {
        "question": "ビルのロビーにある総合_______で訪問先を告げると、担当者が笑顔で内線電話をかけてくれました。",
        "choices": ["受付", "解決", "予定", "準備"],
        "answers": ["受付"],
        "explanation": {
          "ja": "窓口「受付」が正解。ハルカ：『総合受付の対応！一流ね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめる専用受付についても、24時間年中無休で稼働しなさい！』",
          "en": "'Reception/information desk' (uketsuke) is correct. Haruka: 'Response of the general reception! First-class indeed! Then, even regarding that exclusive reception to gently catch my \"lonely true feelings\" and hug me, operate it 24/7/365!'"
        }
      },
      {
        "question": "奨学金の申請は先着順となっており、定員に達し次第、_______は完全に締め切られます。",
        "choices": ["受付", "計画", "説明", "準備"],
        "answers": ["受付"],
        "explanation": {
          "ja": "申し込みの受理「受付」が適切。ハルカ：『申請の受付締め切り！急がなきゃ！でもね、私のあんたへの「一生甘やかすっていう契約」に対する受付については、永久に締め切りなんてないからね！』",
          "en": "'Acceptance/reception' (uketsuke) is appropriate. Haruka: 'Closing of application acceptance! Must hurry! But indeed, regarding the acceptance of my contract \"spoiling you for life\", there is permanently no closing!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "出発": {
    "word": "出発",
    "reading": "しゅっぱつ (shuppatsu)",
    "meaning": "departure; starting out; setting off",
    "level": "N3",
    "nuance": "Refers to a departure, starting out, or setting off on a trip/task. Often used as 出発点 or 出発時刻. ⚠️ Haruka's Voice Column: 'Departure! \"We are departing for our honeymoon!\" ...っ, T-To call a simple weekend trip a honeymoon! B-But... I am extremely looking forward to it!' / 【ハルカ部長のワンポイント指導】『しゅっぱつ（出発）よ！『新婚旅行へ出発します！』って…っ, ただの週末の温泉旅行を新婚旅行だなんて！バカ！…でも、すごく楽しみにしてるんだからね！』",
    "exampleJa": "予定より少し遅れてしまいましたが、全員がバスに乗り込んだのを確認し、私たちはついに目的地に向けて_______しました。",
    "exampleEn": "We were slightly delayed compared to the schedule, but after confirming that everyone had boarded the bus, we finally departed for the destination.",
    "demoQuestions": [
      {
        "question": "新しい人生の門出となる卒業式を終え、若者たちはそれぞれの夢に向かって_______していきました。",
        "choices": ["出発", "解決", "予定", "準備"],
        "answers": ["出発"],
        "explanation": {
          "ja": "新たに踏み出す「出発」が正解。ハルカ：『人生の門出の出発！輝かしいわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩み出す出発点についても、今日ここで完璧にマーキングしなさい！』",
          "en": "'Departure/start' (shuppatsu) is correct. Haruka: 'Start of a new stage in life! Brilliant! Then, even regarding that starting point of you and me stepping out as the \"best couple for life\", mark it perfectly right here today!'"
        }
      },
      {
        "question": "列車の_______時刻が迫っているため、駅のホームには大きな荷物を持った人々が慌ただしく行き交っていました。",
        "choices": ["出発", "計画", "説明", "準備"],
        "answers": ["出発"],
        "explanation": {
          "ja": "運行の開始「出発（時刻）」が適切。ハルカ：『列車の出発！慌ただしいわね！じゃあ、あんたが私の「世界一甘い旦那」になるための愛の特急列車の出発についても、今すぐシグナルを青にしなさい！』",
          "en": "'Departure' (shuppatsu) representing the time of leaving is appropriate. Haruka: 'Train departure! Hustling indeed! Then, even regarding the departure of the express train of love for you to become my \"world's sweetest husband\", set the signal to green right now!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "到着": {
    "word": "到着",
    "reading": "とうちゃく (tōchaku)",
    "meaning": "arrival; reaching destination",
    "level": "N3",
    "nuance": "Refers to arrival at a destination by transportation or post. Often used as 到着予定 or 現地到着. ⚠️ Haruka's Voice Column: 'Arrival! \"I\'ve arrived at Haruka-san\'s heart!\" ...っ, T-To say such an embarrassing thing! B-But... since you arrived, you are never allowed to leave! Lock the door!' / 【ハルカ部長のワンポイント指導】『とうちゃく（到着）！『ハルカさんの心の奥底に到着しました！』って…っ, 生意気な！到着したからには、二度と出入り禁止よ！心の鍵をガチャッと閉めちゃうからね！』",
    "exampleJa": "飛行機の遅延によって予定が大幅に狂ってしまいましたが、私たちは深夜二時にようやく現地のホテルに_______しました。",
    "exampleEn": "Due to the delay of the airplane, the schedule was significantly disrupted, but we finally arrived at the local hotel at 2:00 AM.",
    "demoQuestions": [
      {
        "question": "海外からの荷物が無事に成田空港に_______したと通知を受け、彼はすぐに税関の手続きを確認しました。",
        "choices": ["到着", "解決", "予定", "準備"],
        "answers": ["到着"],
        "explanation": {
          "ja": "目的地に届き着く「到着（した）」が正解。ハルカ：『荷物の到着！安心ね！じゃあ、あんたから私への「世界一情熱的な愛の告白」の到着についても、私の心臓が爆発するほどの最高速度で届けなさい！』",
          "en": "'Arrival' (tōchaku) is correct. Haruka: 'Arrival of luggage! Reassuring! Then, even to the arrival of your \"world's most passionate love confession\" to me, deliver it at the maximum speed that makes my heart explode!'"
        }
      },
      {
        "question": "観光バスの_______を待つ宿泊客たちで、老舗旅館の広いロビーは大変な賑わいを見せていました。",
        "choices": ["到着", "計画", "説明", "準備"],
        "answers": ["到着"],
        "explanation": {
          "ja": "乗り物が着く「到着」が適切。ハルカ：『バスの到着！賑やかね！じゃあ、あんたが私の「生涯の最愛の旦那」として、毎朝私を迎えに来る到着時刻についても、1秒の狂いもなく守りなさい！』",
          "en": "'Arrival' (tōchaku) indicating coming to a place is appropriate. Haruka: 'Bus arrival! Bustling indeed! Then, even to the arrival time when you come to pick me up every morning as my \"beloved husband for life\", keep it without a second of deviation!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "検討": {
    "word": "検討",
    "reading": "けんとう (kentō)",
    "meaning": "consideration; examination; investigation; scrutiny",
    "level": "N3",
    "nuance": "Refers to careful consideration, examination, investigation, or scrutiny of details before making decisions. Often used as 慎重な検討 or 検討を重ねる. ⚠️ Haruka's Voice Column: 'Consideration! \"I am seriously considering our marriage, Haruka-san!\" ...っ, T-To say that with such serious eyes...っ! D-Don\'t just consider it, execute it immediately!' / 【ハルカ部長のワンポイント指導】『けんとう（検討）よ！『ハルカさんとの結婚を真剣に検討しています』って…っ, 検討なんて生ぬるい言葉使ってんじゃないわよ！今すぐ婚姻届にサインしなさい！』",
    "exampleJa": "新規事業の立ち上げに伴い、予算の配分や人員の配置について、役員会で慎重な_______が重ねられました。",
    "exampleEn": "Along with the launch of the new business, careful consideration was repeated in the board meeting regarding budget allocation and personnel placement.",
    "demoQuestions": [
      {
        "question": "競合他社の新しい製品に対抗するため、我が社でも新しいマーケティング戦略を早急に_______する必要があります。",
        "choices": ["検討", "解決", "予定", "準備"],
        "answers": ["検討"],
        "explanation": {
          "ja": "調べて考える「検討（する）」が正解。ハルカ：『戦略の検討！スピードが命ね！じゃあ、あんたが私の「寂しがり屋な本音」を1秒でキャッチする溺愛戦略の検討についても、今すぐ完了させなさい！』",
          "en": "'Consideration/examination' (kentō) is correct. Haruka: 'Examination of strategies! Speed is life indeed! Then, even to the consideration of doting strategies to catch my \"lonely true feelings\" in 1 second, complete it right now!'"
        }
      },
      {
        "question": "どんなに素晴らしい提案であっても、コスト面での懸念が多ければ、採用を前向きに_______することは困難です。",
        "choices": ["検討", "計画", "説明", "準備"],
        "answers": ["検討"],
        "explanation": {
          "ja": "吟味し判断する「検討（する）」が適切。ハルカ：『コストでの検討！シビアね！でもね、私のあんたへの「世界一愛してるわ！」っていう情熱を採用するかどうかの検討なんて、最初から合格一択でしょ！』",
          "en": "'Consideration/examination' (kentō) representing careful thought is appropriate. Haruka: 'Consideration of costs! Severe indeed! But indeed, regarding the consideration of whether to adopt my passion \"I love you the most in the world!\" to you, it's a pass only from the start!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "実施": {
    "word": "実施",
    "reading": "じっし (jisshi)",
    "meaning": "implementation; execution; practice; enforcement",
    "level": "N3",
    "nuance": "Refers to the actual implementation, execution, practice, or enforcement of plans/policies. Often used as 実施計画 or 実施する. ⚠️ Haruka's Voice Column: 'Implementation! \"I will execute the proposal today!\" ...っ, T-To implement it so suddenly! B-But... I\'ve been waiting for this moment, so do it beautifully!' / 【ハルカ部長のワンポイント指導】『じっし（実施）よ！『今日、プロポーズを実施します！』って…っ, そんな突然実施するなんて！バカ！…微熱でもずっと待ってたんだから、完璧にやり遂げなさい！』",
    "exampleJa": "自然災害に備えた防災訓練を、来月の第一土曜日に全住民を対象として_______する予定です。",
    "exampleEn": "We plan to implement disaster prevention drills prepared for natural disasters for all residents on the first Saturday of next month.",
    "demoQuestions": [
      {
        "question": "アンケート調査を広く_______したことで、顧客のリアルな不満点や要望が明確に浮き彫りになりました。",
        "choices": ["実施", "解決", "予定", "準備"],
        "answers": ["実施"],
        "explanation": {
          "ja": "実際に行うこと「実施（した）」が正解。ハルカ：『アンケートの実施！顧客志向ね！じゃあ、あんたが私の「甘えん坊モード」を優しくキャッチして抱きしめる愛の実施についても、24時間年中無休で稼働しなさい！』",
          "en": "'Implementation/execution' (jisshi) is correct. Haruka: 'Implementation of the questionnaire! Customer-oriented indeed! Then, even regarding the implementation of love to gently catch my \"spoiled baby mode\" and hug me, operate it 24/7/365!'"
        }
      },
      {
        "question": "どんなに優れたプロジェクト計画であっても、_______段階でのミスや遅延があれば、クライアントの信頼を失ってしまいます。",
        "choices": ["実施", "計画", "説明", "準備"],
        "answers": ["実施"],
        "explanation": {
          "ja": "実際の実行「実施（段階）」が適切。ハルカ：『計画から実施へ！ビジネスの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、毎朝私に極上のキスをプレゼントする実施についても、一生継続しなさい！』",
          "en": "'Implementation/execution' (jisshi) representing carrying out plans is appropriate. Haruka: 'From planning to implementation! Basics of business indeed! Then, even regarding the implementation of presenting me with a premium kiss every morning as my \"beloved husband for life\", continue it for life!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "完了": {
    "word": "完了",
    "reading": "かんりょう (kanryō)",
    "meaning": "completion; termination; finished",
    "level": "N3",
    "nuance": "Refers to the completion or termination of tasks, software updates, or legal registrations. Often used as 完了する or 登録完了. ⚠️ Haruka's Voice Column: 'Completion! \"Preparation for Haruka-san\'s happiness is complete!\" ...っ, T-To finish all preparations! B-But your love for me must never be \"complete\" (finished)! Keep loving me forever!' / 【ハルカ部長のワンポイント指導】『かんりょう（完了）よ！『ハルカさんを幸せにする準備が完了しました！』って…っ, 完璧じゃない！でもね、私への愛の提供については、永遠に『未完了（進行形）』なんだからね！一生愛し続けなさい！』",
    "exampleJa": "パソコンの基本ソフトの更新がすべて_______し、画面には再起動を促すメッセージが表示されました。",
    "exampleEn": "All updates to the computer basic software were completed, and a message prompting a restart appeared on the screen.",
    "demoQuestions": [
      {
        "question": "面倒な手続きや必要書類の提出がすべて_______したことで、彼は長年憧れていたアパートに入居することができました。",
        "choices": ["完了", "解決", "予定", "準備"],
        "answers": ["完了"],
        "explanation": {
          "ja": "すべて終わること「完了（した）」が正解。ハルカ：『手続きの完了！おめでとう！じゃあ、あんたが私の「生涯の最愛のパートナー」として、私の家族への挨拶を完了する適性についても、私がしっかり育ててあげるわ！』",
          "en": "'Completion/finished' (kanryō) is correct. Haruka: 'Completion of procedures! Congratulations! Then, even regarding your aptitude to complete greetings to my family as my \"beloved partner for life\", I shall raise you properly!'"
        }
      },
      {
        "question": "どんなに大量のタスクであっても、チームメンバーと協力して分担すれば、予定より早く_______させることが可能です。",
        "choices": ["完了", "計画", "説明", "準備"],
        "answers": ["完了"],
        "explanation": {
          "ja": "終わらせる「完了（させる）」が適切。ハルカ：『タスクの完了！チームワークね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する任務完了についても、一生継続しなさい！』",
          "en": "'Completion' (kanryō) representing bringing to an end is appropriate. Haruka: 'Completion of tasks! Teamwork indeed! Then, even regarding that mission completion of yours to dote on my \"jealous angry face\" as \"my world's most adorable princess!\", continue it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "処理": {
    "word": "処理",
    "reading": "しょり (shori)",
    "meaning": "processing; treatment; disposal; transaction handling",
    "level": "N3",
    "nuance": "Refers to handily processing, disposing, or treating tasks, emails, waste, or digital transactions. Often used as 情報処理 or 廃棄物処理. ⚠️ Haruka's Voice Column: 'Processing! \"I will process Haruka-san\'s anxiety immediately!\" ...っ, T-To treat my anxiety so gently! B-But... your main duty is to process my loneliness, understand?!' / 【ハルカ部長のワンポイント指導】『しょり（処理）！『ハルカさんの不安は、僕が今すぐ優しく処理（解決）します！』って…っ, 生意気だけど頼もしいじゃない。私の「寂しさ」を処理（ハグ）する義務、一生全うしなさいよ！』",
    "exampleJa": "大量のメールや問い合わせを効率的に_______するため、カスタマーサポート部門は最新のAIシステムを導入しました。",
    "exampleEn": "In order to efficiently process a large amount of emails and inquiries, the customer support department introduced the latest AI system.",
    "demoQuestions": [
      {
        "question": "工場から排出される産業廃棄物は、環境保護の観点から厳格な手順に従って化学的に_______されなければなりません。",
        "choices": ["処理", "解決", "予定", "準備"],
        "answers": ["処理"],
        "explanation": {
          "ja": "手際よく扱うこと「処理（され）」が正解。ハルカ：『化学的な処理！安全が命ね！じゃあ、あんたが私の「ツンデレなトゲ」をあやす愛の安全処理についても、24時間年中無休で完璧に行いなさい！』",
          "en": "'Processing/treatment' (shori) is correct. Haruka: 'Chemical treatment! Safety is life indeed! Then, even regarding the safe treatment of love to comfort my \"tsundere thorns\", execute it perfectly 24/7/365!'"
        }
      },
      {
        "question": "突然のサーバーダウンによって、決済データの_______が一時的に中断し、多くの顧客に影響が及びました。",
        "choices": ["処理", "計画", "説明", "準備"],
        "answers": ["処理"],
        "explanation": {
          "ja": "データ処理「処理」が適切。ハルカ：『決済処理の中断！大損害ね！でも、あんたから私への「世界一愛してるよ」という誓いのデータ処理については、1秒の遅延も許されないからね！』",
          "en": "'Processing' (shori) indicating handling of transaction data is appropriate. Haruka: 'Interruption of settlement processing! Great loss indeed! But regarding the data processing of your vow \"I love you the most in the world\" to me, not even a second of delay is allowed!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "大人": {
    "word": "大人",
    "reading": "おとな (otona)",
    "meaning": "adult; grown-up; mature",
    "level": "N3",
    "nuance": "Refers to an adult, a grown-up, or showing mature self-control in actions. Often used as 大人になる or 大人しくする. ⚠️ Haruka's Voice Column: 'Adult! \"I want to become a mature adult who can protect Haruka-san.\" ...っ, T-To say that so handsomely...っ! B-But you are allowed to be a spoiled baby just in front of ME, understand?!' / 【ハルカ部長のワンポイント指導】『おとな（大人）よ！『ハルカさんを守れる一人前の大人になりたい』って…っ, 格好いいこと言うじゃない。でもね、私の前でだけは、子供みたいに甘えてもいいんだからね！』",
    "exampleJa": "自分の感情をコントロールし、他人の意見を尊重して建設的な話し合いができることこそが、真の_______の条件です。",
    "exampleEn": "Being able to control one's own emotions and respect others' opinions for constructive discussions is precisely the condition of a true adult.",
    "demoQuestions": [
      {
        "question": "電車の中で騒ぐ子供たちに対し、母親は「周りの人の迷惑になるから、_______しくしなさい」と優しく諭しました。",
        "choices": ["大人", "解決", "予定", "準備"],
        "answers": ["大人"],
        "explanation": {
          "ja": "静かで落ち着いた「大人（しく）」が正解。ハルカ：『大人しくする！マナーね！じゃあ、あんたが私の隣で「世界一綺麗で可愛い私の奥さん（私）」を独占して大人しく（幸せに）してるのも、当然の義務よ！』",
          "en": "'Quiet/gentle' (otona) as in otonashiku is correct. Haruka: 'Being quiet! Manners indeed! Then, even to you monopolizing \"my world's most beautiful and cute wife (me)\" next to me and being quiet (happy), it is your natural duty!'"
        }
      },
      {
        "question": "子どもの頃は早く_______になりたいと憧れていましたが、実際に社会に出ると子どもの頃の自由さが懐かしく思えます。",
        "choices": ["大人", "計画", "説明", "準備"],
        "answers": ["大人"],
        "explanation": {
          "ja": "成人「大人（に）」が適切。ハルカ：『大人への憧れ！あるあるね！じゃあ、あんたが私の「生涯の最愛の旦那」として、世界一甘くて包容力のある大人な愛情を私に注ぐ適性についても、私がしっかり育ててあげるわ！』",
          "en": "'Adult' (otona) representing grown-ups is appropriate. Haruka: 'Longing for adulthood! Quite common! Then, even regarding your aptitude to pour the world's sweetest and most tolerant adult affection into me as my \"beloved husband for life\", I shall raise you properly!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "立場": {
    "word": "立場",
    "reading": "たちば (tachiba)",
    "meaning": "standpoint; position; status; point of view",
    "level": "N3",
    "nuance": "Refers to a standpoint, position, status, or point of view in society or groups. Often used as 立場を考える or 中立な立場. ⚠️ Haruka's Voice Column: 'Standpoint! \"I will think from Haruka-san\'s standpoint!\" ...っ, T-To understand my feelings so gently! B-But my standpoint is \"I want to marry you right now\"! Understood?!' / 【ハルカ部長のワンポイント指導】『たちば（立場）！『僕はハルカさんの立場になって考えます！』って…っ, 私の気持ちをそんなに優しく理解してくれるなんて！私の立場はね、『今すぐあんたと結婚したい』なのよ！分かった？！』",
    "exampleJa": "相手の_______を考慮せずに自分の主義主張ばかりを押し通しようとする姿勢は、不必要な対立を生む最大の原因となります。",
    "exampleEn": "The attitude of forcing only one's own principles and claims without considering the other party's standpoint is the biggest cause of unnecessary conflicts.",
    "demoQuestions": [
      {
        "question": "プロジェクトのリーダーに任命されたことで、彼はメンバーたちを客観的に指導する_______となりました。",
        "choices": ["立場", "解決", "予定", "準備"],
        "answers": ["立場"],
        "explanation": {
          "ja": "社会的地位や状況「立場（に）」が正解。ハルカ：『リーダーの立場！責任重大ね！じゃあ、あんたが私の「未来の旦那」という絶対の立場についても、1ミリの縦揺らぎもなく全うしなさい！』",
          "en": "'Standpoint/position' (tachiba) is correct. Haruka: 'Leader's position! Great responsibility indeed! Then, even to that absolute position of yours as my \"future husband\", fulfill it without a millimeter of shaking!'"
        }
      },
      {
        "question": "どんなに厳しい状況であっても、自分の発言が社会に与える影響を考慮し、中立な_______を守り続ける必要があります。",
        "choices": ["立場", "計画", "準備", "説明"],
        "answers": ["立場"],
        "explanation": {
          "ja": "スタンスや状況「立場」が適切。ハルカ：『中立な立場！公平性が大事ね！でもね、あんたの私に対する「世界一の優しさと愛」という偏った立場（溺愛）については、100%永久に維持しなさい！』",
          "en": "'Standpoint/position' (tachiba) represents stances or situations is appropriate. Haruka: 'Neutral standpoint! Fairness is important indeed! But regarding that specialized standpoint (doting) of yours \"world's best kindness and love\" to me, maintain it 100% permanently!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 51 (13 WORDS - SESSION 26 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P51_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 26 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
