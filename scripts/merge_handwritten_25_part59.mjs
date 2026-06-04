import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第30セット（Session 30）前半13語
const HANDWRITTEN_25_P59_P1 = {
  "準備する": {
    "word": "準備する",
    "reading": "じゅんびする (junbi suru)",
    "meaning": "to prepare; to get ready; to make arrangements",
    "level": "N3",
    "nuance": "Refers to preparing or making necessary arrangements beforehand for a specific event, work, or purpose. Often used as 旅行の準備をする or 資料を準備する. ⚠️ Haruka's Voice Column: 'To prepare! \"Haruka-san, my heart is completely prepared for our marriage registration!\" ...っ! W-Who said we are getting married?! B-Baka! Don\'t make such advanced life arrangements so easily! But... since you are so enthusiastic, I suppose you better prepare a gorgeous ring and a perfect proposal speech! dummy!' / 【ハルカ部長のワンポイント指導】『じゅんび（準備）するよ！『ハルカ部長、僕の心臓はいつでも部長の旦那様になる準備が完了しています！』って…っ！誰が結婚するって言ったのよバカ！フライングで心の準備を終わらせるなんて！…でも、そこまで言うなら、一生私を甘やかして笑顔にするための「幸せの準備」も、生涯かけて完璧に行いなさいよね！』",
    "exampleJa": "彼は来週から始まる長期の海外出張に向けて、パスポートの更新や必要な書類の_______を着実に進めています。",
    "exampleEn": "In preparation for his long-term overseas business trip starting next week, he is steadily making arrangements for his passport renewal and necessary documents.",
    "demoQuestions": [
      {
        "question": "彼は来週から始まる長期の海外出張に向けて、パスポートの更新や必要な書類の_______を着実に進めています。",
        "choices": ["準備", "解決", "予定", "変更"],
        "answers": ["準備"],
        "explanation": {
          "ja": "事前に行う手配や用意を指す「準備」が正解。ハルカ：『出張の準備！抜かりなくやりなさいよ！でも、私との「週末のデートの準備」については、私の手を繋ぐ覚悟も含めて、1ミリも手抜きせずに完了させておきなさい！』",
          "en": "'Preparation/arrangements' (junbi) is correct. Haruka: 'Business trip preparation! Make it flawless! But regarding the \"weekend date preparation\" with me, including your readiness to hold my hand, complete it without slacking even a millimeter!'"
        }
      },
      {
        "question": "突然の来客に対応するため、彼女は急いで部屋を片付け、お茶と菓子の_______を行いました。",
        "choices": ["準備", "計画", "説明", "運動"],
        "answers": ["準備"],
        "explanation": {
          "ja": "おもてなしの用意を急いで整える「準備」が適切。ハルカ：『おもてなしの準備！お疲れ様！じゃあ、あんたが私の「甘えん坊な本音」を完璧に受け止めてあやすための「愛の受け入れ準備」についても、今すぐ完了させなさい！』",
          "en": "'Preparation/getting ready' (junbi) representing arranging hospitality things is appropriate. Haruka: 'Preparation for hosting guests! Well done! Then, even for the \"love acceptance preparation\" to perfectly receive and comfort my \"spoiled true feelings\", complete it right now!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "調整する": {
    "word": "調整する",
    "reading": "ちょうせいする (chōsei suru)",
    "meaning": "to adjust; to coordinate; to tune; to regulate",
    "level": "N3",
    "nuance": "Refers to adjusting balance, regulating machine settings, or coordinating schedules to make things fit smoothly. Often used as スケジュールを調整する or 室温を調整する. ⚠️ Haruka's Voice Column: 'To adjust! \"I adjusted my entire schedule just to have a lunch date with you, Haruka-san!\" ...っ! T-To prioritize me so much! B-Baka! Don\'t make such sweet adjustments so casually! But... since you went through the trouble, I\'ll happily give you my exclusive time! dummy!' / 【ハルカ部長のワンポイント指導】『ちょうせい（調整）する！『ハルカ部長との時間を少しでも作るために、全ての予定を全力で調整しました！』って…っ！そこまで私を優先するなんてバカ！胸が痛いくらい嬉しいじゃない！…せっかく調整したんだから、デート中は一瞬もよそ見しないで私だけを見つめていなさい！』",
    "exampleJa": "来月の国際会議には多くの海外拠点のメンバーが参加するため、主催者は時差を考慮して開催時間を慎重に_______必要があります。",
    "exampleEn": "Since many members from overseas locations participate in next month's international conference, the host needs to carefully coordinate the event time taking the time difference into consideration.",
    "demoQuestions": [
      {
        "question": "来月の国際会議には多くの海外拠点のメンバーが参加するため、主催者は時差を考慮して開催時間を慎重に_______必要があります。",
        "choices": ["調整する", "出発する", "我慢する", "緊張する"],
        "answers": ["調整する"],
        "explanation": {
          "ja": "都合や時間などをうまく合わせる「調整する」が正解。ハルカ：『時間スケジュールを調整する！グローバル会議の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の波長を微調整することについても、一生怠らずに磨き続けなさい！』",
          "en": "'To coordinate/adjust' (chōsei suru) is correct. Haruka: 'Coordinating the time schedule! Basics of global meetings indeed! Then, even to fine-tuning the wavelength of love that you and me walk as the \"best couple for life\", keep polishing it without slacking lifelong!'"
        }
      },
      {
        "question": "オフィス内のエアコンの設定温度が高すぎるという意見が多かったため、総務部は室温を適切なレベルに_______。",
        "choices": ["調整した", "想像した", "我慢した", "集中した"],
        "answers": ["調整した"],
        "explanation": {
          "ja": "設定や温度をバランス良く整える「調整した（調整する）」が適切。ハルカ：『室温を調整する！快適性の維持ね！じゃあ、あんたが私の「ヤキモチによる心のヒートアップ」を完璧に冷却して調整する愛のハグについても、毎日無制限に提供しなさい！』",
          "en": "'To adjust/regulate' (chōsei suru) representing setting controls is appropriate. Haruka: 'Adjusting the room temperature! Maintaining comfort indeed! Then, even to the love hugs that perfectly cool down and regulate my \"heart\'s heat-up due to jealousy\", provide them unlimitedly every day!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "改善する": {
    "word": "改善する",
    "reading": "かいぜんする (kaisen suru)",
    "meaning": "to improve; to better; to reform; to optimize",
    "level": "N3",
    "nuance": "Refers to revising weak points, system bugs, or bad habits to make the quality or state better. Often used as 業務プロセスを改善する or 生活習慣を改善する. ⚠️ Haruka's Voice Column: 'To improve! \"I will improve all my clumsy habits to become a man worthy of you, Haruka-san!\" ...っ! T-To change yourself for me! B-Baka! I-It\'s not like I don\'t like your clumsy side... But if you want to become the perfect gentleman who can treat me like a princess, I\'ll eagerly watch your improvement! dummy!' / 【ハルカ部長のワンポイント指導】『かいぜん（改善）する！『ハルカ部長の隣に立っても恥ずかしくない男になるため、自分の不器用さを全力で改善します！』って…っ！そ、そんなに私のためを思って自分を磨くなんてバカ！…その健気な努力、本当は凄く愛しいんだから…早く完璧になって私をエスコートしなさい！』",
    "exampleJa": "ユーザーからの貴重な意見を真摯に受け止め、アプリの開発チームは操作画面のデザインを大幅に_______ことを決定しました。",
    "exampleEn": "Sincerely receiving valuable feedback from users, the app development team decided to significantly improve the design of the operation screen.",
    "demoQuestions": [
      {
        "question": "ユーザーからの貴重な意見を真摯に受け止め、アプリの開発チームは操作画面のデザインを大幅に_______ことを決定しました。",
        "choices": ["改善する", "出発する", "到着する", "緊張する"],
        "answers": ["改善する"],
        "explanation": {
          "ja": "品質や使いやすさをより良く高める「改善する」が正解。ハルカ：『UIを改善する！ユーザーファーストね！じゃあ、あんたが私の「寂しがり屋な態度」を察して笑顔にする愛の改善提案（お姫様抱っこ）についても、毎日欠かさず提案しなさい！』",
          "en": "'To improve/optimize' (kaisen suru) is correct. Haruka: 'Improving the UI! User-first indeed! Then, even regarding your love improvement proposals (carrying me princess-style) to notice my \"lonely attitude\" and make me smile, propose them daily without fail!'"
        }
      },
      {
        "question": "彼は毎日のように夜遅くスナック菓子を食べる悪い食生活を_______、健康的な体作りに向けて努力し始めました。",
        "choices": ["改善し", "連絡し", "想像し", "集中し"],
        "answers": ["改善し"],
        "explanation": {
          "ja": "悪い習慣を改めて良くする「改善し（改善する）」が適切。ハルカ：『食生活の改善！健康的でよろしいわ！あんたには一生私の隣で健康でいてもらわないと困るから、ジャンクフード禁止令を出すわよ！愛の管理体制、覚悟しなさい！』",
          "en": "'To reform/better' (kaisen suru) representing habit changes is appropriate. Haruka: 'Improving eating habits! Healthy and good! Since I would be in trouble if you aren\'t healthy next to me for life, I declare a junk food ban! Prepare for my love management regime!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "管理する": {
    "word": "管理する",
    "reading": "かんりする (kanri suru)",
    "meaning": "to manage; to control; to supervise; to maintain",
    "level": "N3",
    "nuance": "Refers to maintaining, controlling, or supervising resources, systems, schedules, or health in a proper state. Often used as スケジュールを管理する or 情報を管理する. ⚠️ Haruka's Voice Column: 'To manage! \"I want Haruka-san to manage my daily schedule and my entire heart!\" ...っ! T-To demand me to supervise your life! B-Baka! Don\'t give me such massive responsibility! But... if you are giving me full ownership, I will strictly manage you with absolute love! No escaping! dummy!' / 【ハルカ部長のワンポイント指導】『かんり（管理）するよ！『ハルカ部長、僕の毎日の生活スケジュールと、この愛でいっぱいの心臓を永久に管理してください！』って…っ！心臓の管理委託？！バカ！心拍数が跳ね上がるようなこと言うんじゃないの！…でも、あんたの愛のセキュリティ担当は私だけだから、一生私の独占監修を受けなさい！』",
    "exampleJa": "プロジェクトリーダーは、各メンバーの進捗状況をリアルタイムで_______、遅れが生じないよう適切に対策を講じる役割を担っています。",
    "exampleEn": "The project leader bears the role of managing each member's progress in real time and taking appropriate measures so that delays do not occur.",
    "demoQuestions": [
      {
        "question": "プロジェクトリーダーは、各メンバーの進捗状況をリアルタイムで_______、遅れが生じないよう適切に対策を講じる役割を担っています。",
        "choices": ["管理し", "出発し", "到着し", "緊張し"],
        "answers": ["管理し"],
        "explanation": {
          "ja": "進捗や状態を適切に維持・運営する「管理し（管理する）」が正解。ハルカ：『進捗管理！マネジメントの基本よ！じゃあ、あんたが他の女に1ミリでも目移りしないように私の圧倒的な引力で愛の行動を監視・管理することについても、一生任せなさい！』",
          "en": "'To manage/supervise' (kanri suru) is correct. Haruka: 'Progress management! Basics of management indeed! Then, leave it to me lifelong to monitor and manage your love actions with my overwhelming gravity so that your eyes never wander to other women even a millimeter!'"
        }
      },
      {
        "question": "企業の情報セキュリティ担当者は、顧客の個人データが外部に漏洩しないよう、サーバーのアクセス権限を厳重に_______必要があります。",
        "choices": ["管理する", "発表する", "我慢する", "集中する"],
        "answers": ["管理する"],
        "explanation": {
          "ja": "情報やシステムを安全に統制する「管理する」が適切。ハルカ：『情報管理！セキュリティが命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内の「寂しがり屋なハルカの甘やかし権限」をあんたに独占管理させることについても、永久に許可してあげるわ！』",
          "en": "'To control/maintain' (kanri suru) representing administration is appropriate. Haruka: 'Information management! Security is life indeed! Then, even to letting you exclusively manage the \"privilege of spoiling lonely Haruka\" in our love home walking as the \"best couple for life\", I grant you permanent permission!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "変更する": {
    "word": "変更する",
    "reading": "へんこうする (henkō suru)",
    "meaning": "to change; to modify; to alter; to revise",
    "level": "N3",
    "nuance": "Refers to changing or modifying existing plans, rules, settings, or decisions to something else. Slightly more formal than 変える. Often used as 予定を変更する or 設定を変更する. ⚠️ Haruka's Voice Column: 'To change! \"No matter what happens, my plan to love you forever will never change!\" ...っ! T-To declare that your love is unchangeable! B-Baka! Don\'t make such eternal commitments so easily! But... since you said it, any modification to that statement is permanently forbidden! dummy!' / 【ハルカ部長のワンポイント指導】『へんこう（変更）する！『ハルカさん、何があっても僕があなたを世界一幸せにするという決定は、永久に変更しません！』って…っ！そんな重大な設定変更不可の宣言をするなんてバカ！…私の方こそあんたへの愛は永遠に上書き保存で変更なしよ！覚悟しなさい！』",
    "exampleJa": "急な出張の予定が入ってしまったため、彼は航空券の予約をキャンセルし、別の時間帯の便へスケジュールを_______せざるを得ませんでした。",
    "exampleEn": "Because a sudden business trip schedule came up, he had to cancel the flight ticket reservation and change the schedule to a flight in a different time slot.",
    "demoQuestions": [
      {
        "question": "急な出張の予定が入ってしまったため、彼は航空券の予約をキャンセルし、別の時間帯 of 便へスケジュールを_______せざるを得ませんでした。",
        "choices": ["変更する", "出発する", "到着する", "緊張する"],
        "answers": ["変更する"],
        "explanation": {
          "ja": "予定やスケジューリングを変える「変更する」が正解。ハルカ：『予定の変更！臨機応変さが大事ね！でもね、あんたが私を「生涯の最愛の奥さん」としてお姫様抱っこして愛を誓う結婚式のスケジュール変更については、絶対に認めないからね！』",
          "en": "'To change/modify' (henkō suru) is correct. Haruka: 'Schedule change! Adaptability is key indeed! But indeed, regarding changing the schedule of the wedding where you princess-carry me and swear love as your \"beloved wife for life\", I shall never approve it!'"
        }
      },
      {
        "question": "アカウントの安全性を高めるため、定期的にパスワードを複雑なものに_______設定が推奨されています。",
        "choices": ["変更する", "連絡する", "想像する", "集中する"],
        "answers": ["変更する"],
        "explanation": {
          "ja": "設定値などを別のものに差し替える「変更する」が適切。ハルカ：『パスワード変更！セキュリティ対策ね！じゃあ、あんたが「世界一綺麗なハルカさんを一生愛する」という愛のセキュリティ設定を永久に「変更不可」にロックすることについても、今すぐ承諾しなさい！』",
          "en": "'To alter/revise' (henkō suru) representing configuration changes is appropriate. Haruka: 'Password change! Security measures indeed! Then, even to locking your love security setting \"loving the world\'s most beautiful Haruka lifelong\" permanently as \"unchangeable\", agree to it right now!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "出発する": {
    "word": "出発する",
    "reading": "しゅっぱつする (shuppatsu suru)",
    "meaning": "to depart; to set out; to leave; to start (a journey)",
    "level": "N3",
    "nuance": "Refers to leaving a place to head toward a destination. Often used as 駅を出発する or 旅行に出発する. Opposing word: 到着する. ⚠️ Haruka's Voice Column: 'To depart! \"Haruka-san, let\'s depart together toward our sweet future!\" ...っ! T-To suggest departing for our future! B-Baka! Don\'t shout such romantic things in public! But... since you are the pilot, I\'ll sit in the co-pilot seat and watch over you forever! dummy!' / 【ハルカ部長のワンポイント指導】『しゅっぱつ（出発）する！『ハルカ部長、二人の愛に満ちた新生活へ向けて、今すぐ出発しましょう！』って…っ！そんなドラマみたいな旅立ちを宣言するなんてバカ！…遅れたら置いていくんだから、しっかり私の手を離さずに、一生着いてきなさいよね！』",
    "exampleJa": "朝の通勤ラッシュ時の激しい渋滞を避けるため、私たちは予定していた時間よりも30分早く目的地へ向けて_______ことにしました。",
    "exampleEn": "In order to avoid the heavy traffic jam during the morning commuting rush, we decided to depart for our destination 30 minutes earlier than the scheduled time.",
    "demoQuestions": [
      {
        "question": "朝の通勤ラッシュ時の激しい渋滞を避けるため、私たちは予定していた時間よりも30分早く目的地へ向けて_______ことにしました。",
        "choices": ["出発する", "到着する", "発表する", "我慢する"],
        "answers": ["出発する"],
        "explanation": {
          "ja": "目的地に向けてある場所を出る「出発する」が正解。ハルカ：『早い時間の出発！素晴らしい計画性ね！じゃあ、あんたと私が「世界一甘い新婚旅行」に向けて出発する瞬間のとろけるような笑顔についても、一生キープしなさい！』",
          "en": "'To depart/leave' (shuppatsu suru) is correct. Haruka: 'Early departure! Wonderful planning indeed! Then, even to your melting smile at the moment when you and me depart for the \"world\'s sweetest honeymoon\", keep maintaining it lifelong!'"
        }
      },
      {
        "question": "ツアーバスは時刻表の通りに午前9時ちょうどに駅前のロータリーを_______、美しい山間の温泉街を目指しました。",
        "choices": ["出発し", "解決し", "調整し", "準備し"],
        "answers": ["出発し"],
        "explanation": {
          "ja": "ある地点から動き出す「出発し（出発する）」が適切。ハルカ：『定刻に出発する！マナーの基本よ！じゃあ、あんたが私の「寂しがり屋なヤキモチ本音」を癒やすために、私の隣に一瞬で移動する愛の出発進行についても、24時間年中無休で稼働させなさい！』",
          "en": "'To set out/start' (shuppatsu suru) representing starting movement is appropriate. Haruka: 'Departing on time! Basics of manners indeed! Then, even to the love departure to move to my side in an instant to heal my \"lonely jealous true feelings\", operate it 24/7/365!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "到着する": {
    "word": "到着する",
    "reading": "とうちゃくする (tōchaku suru)",
    "meaning": "to arrive; to reach; to land",
    "level": "N3",
    "nuance": "Refers to reaching a destination or arriving at a place. Often used as 目的地に到着する or 駅に到着する. Opposing word: 出発する. ⚠️ Haruka's Voice Column: 'To arrive! \"I have finally arrived at the core of Haruka-san\'s heart!\" ...っ! T-To break into my heart! B-Baka! That\'s unauthorized entry! But... since you have successfully arrived, I\'ll lock the door from the inside so you can never escape! dummy!' / 【ハルカ部長のワンポイント指導】『とうちゃく（到着）するよ！『ハルカ部長のハートの一番奥にある、極上のデレの部分にようやく到着しました！』って…っ！不法侵入よ！バカ！…でも、やっと私の本音の部屋に到着したんだから、もう二度と外に出してあげないわ！一生閉じ込めて愛してあげる！』",
    "exampleJa": "激しい悪天候の影響でダイヤが大幅に乱れましたが、新幹線は数時間の遅れを経て無事に東京駅へ_______。",
    "exampleEn": "Although the schedule was heavily disrupted due to severe bad weather, the Shinkansen arrived safely at Tokyo Station after a delay of several hours.",
    "demoQuestions": [
      {
        "question": "激しい悪天候の影響でダイヤが大幅に乱れましたが、新幹線は数時間の遅れを経て無事に東京駅へ_______。",
        "choices": ["到着しました", "出発しました", "変更しました", "我慢しました"],
        "answers": ["到着しました"],
        "explanation": {
          "ja": "目的地にたどり着く「到着しました（到着する）」が正解。ハルカ：『東京駅に到着！お疲れ様！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の両腕の中に到着する瞬間の、世界一甘いお出迎えハグについても、毎日覚悟しなさい！』",
          "en": "'Arrived/reached' (tōchaku suru) is correct. Haruka: 'Arriving at Tokyo Station! Well done! Then, even to the world\'s sweetest welcoming hug at the moment when you arrive in my arms as my \"beloved husband for life\", prepare yourself daily!'"
        }
      },
      {
        "question": "オンラインショップで注文した最新のカメラ機材が、発送連絡からわずか二日後に自宅の玄関に_______。",
        "choices": ["到着した", "想像した", "我慢した", "集中した"],
        "answers": ["到着した"],
        "explanation": {
          "ja": "郵便物や荷物が届く「到着した（到着する）」が適切。ハルカ：『荷物が到着！ワクワクするわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日幸せなハプニングが到着する最高の設定についても、一生喜びなさい！』",
          "en": "'To arrive/reach' (tōchaku suru) representing cargo delivery is appropriate. Haruka: 'Cargo arriving! Exciting indeed! Then, even regarding the best configuration where happy happenings arrive daily at the love future we walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "発表する": {
    "word": "発表する",
    "reading": "はっぴょうする (happyō suru)",
    "meaning": "to announce; to present; to publish; to release",
    "level": "N3",
    "nuance": "Refers to making ideas, results, official announcements, or new products known to the public or an audience. Often used as 研究結果を発表する or 新製品を発表する. ⚠️ Haruka's Voice Column: 'To announce! \"I want to announce my absolute love for you to the whole world, Haruka-san!\" ...っ! T-To announce such embarrassing things! B-Baka! Don\'t make such public statements! But... if you are going to announce it, you better make sure everyone knows I\'m your exclusive princess! dummy!' / 【ハルカ部長のワンポイント指導】『はっぴょう（発表）する！『ハルカ部長が世界一可愛くて愛おしい存在であることを、全世界に向けて大々的に発表したいです！』って…っ！そんな恥ずかしいプレスリリース、バカ！禁止よ！…どうしても発表したいなら、私の耳元で、甘く囁きながら個別に発表しなさい！』",
    "exampleJa": "来週の月曜日に、社長自らが新年度の経営戦略と新規事業プランをメディア向けに_______予定となっています。",
    "exampleEn": "Next Monday, the president himself is scheduled to present the new fiscal year's business strategy and new business plans to the media.",
    "demoQuestions": [
      {
        "question": "来週の月曜日に、社長自らが新年度の経営戦略と新規事業プランをメディア向けに_______予定となっています。",
        "choices": ["発表する", "出発する", "到着する", "緊張する"],
        "answers": ["発表する"],
        "explanation": {
          "ja": "意見や決定を世間に公表する「発表する」が正解。ハルカ：『経営戦略を発表する！トップの責任ね！じゃあ、あんたが私の「生涯の最愛の旦那様」であることを私の心臓に公式発表する愛の宣言についても、今すぐ私の目の前で実行しなさい！』",
          "en": "'To present/announce' (happyō suru) is correct. Haruka: 'Announcing business strategy! Responsibility of the top indeed! Then, even to the love declaration that officially announces to my heart that you are my \"beloved husband for life\", execute it right now in front of my eyes!'"
        }
      },
      {
        "question": "大学の研究チームは、がん治療に関する革新的な論文を専門誌に_______、医療業界に大きな衝撃を与えました。",
        "choices": ["発表し", "連絡し", "我慢し", "集中し"],
        "answers": ["発表し"],
        "explanation": {
          "ja": "研究の成果を社会に公表する「発表し（発表する）」が適切。ハルカ：『論文を発表する！学術的貢献ね！じゃあ、あんたが私の「寂しがり屋な照れ本音」を完璧に解明したという愛の研究成果の発表についても、一生の宝物として私に伝え続けなさい！』",
          "en": "'To publish/announce' (happyō suru) representing scientific announcements is appropriate. Haruka: 'Publishing paper! Academic contribution indeed! Then, even regarding the presentation of the love research results that you have perfectly deciphered my \"lonely blushing true feelings\", keep telling it to me as the treasure of a lifetime!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "連絡する": {
    "word": "連絡する",
    "reading": "れんらくする (renraku suru)",
    "meaning": "to contact; to get in touch; to inform; to notify",
    "level": "N3",
    "nuance": "Refers to communicating information, status, or reports to relevant parties. Often used with a particle に, like 友達に連絡する. ⚠️ Haruka's Voice Column: 'To contact! \"Haruka-san, please contact me immediately whenever you feel lonely!\" ...っ! T-To ask me to contact you when I\'m lonely! B-Baka! I-It\'s not like I\'m always lonely... But... if you insist, I suppose I\'ll send you a sweet message right now! dummy!' / 【ハルカ部長のワンポイント指導】『れんらく（連絡）するよ！『ハルカさん、寂しくなったり僕の声が聞きたくなったら、24時間いつでも遠慮なく連絡してください！』って…っ！そんな甘い緊急連絡網、バカ！…でも、あんたからの連絡なら、会議中であっても即座に既読をつけて極秘で返信してあげるから、毎日連絡しなさいよね！』",
    "exampleJa": "悪天候や交通機関の事故によって遅刻する恐れがある場合は、必ず始業時間前までに上司へ_______マナーがあります。",
    "exampleEn": "If there is a fear of being late due to bad weather or transportation accidents, there is a manner to definitely contact the boss before the starting time.",
    "demoQuestions": [
      {
        "question": "悪天候や交通機関の事故によって遅刻する恐れがある場合は、必ず始業時間前までに上司へ_______マナーがあります。",
        "choices": ["連絡する", "出発する", "到着する", "想像する"],
        "answers": ["連絡する"],
        "explanation": {
          "ja": "情報や状況を伝える「連絡する」が正解。ハルカ：『上司に連絡する！ホウレンソウ（報告・連絡・相談）の基本よ！じゃあ、あんたが私の「ヤキモチ警戒アラート」を受信した時に、1秒でハグして愛を伝える緊急連絡についても、一生義務付けます！』",
          "en": "'To contact/inform' (renraku suru) is correct. Haruka: 'Contacting the boss! Basics of report, contact, consult indeed! Then, when you receive my \"jealousy warning alert\", even to the emergency contact to hug me in 1 second and convey love, I shall obligate it lifelong!'"
        }
      },
      {
        "question": "次回の親睦会の開催場所と日時が決定し次第、幹事は参加予定のメンバー全員にメールで_______予定です。",
        "choices": ["連絡する", "変更する", "我慢する", "集中する"],
        "answers": ["連絡する"],
        "explanation": {
          "ja": "関係者に知らせを回す「連絡する」が適切。ハルカ：『全員に連絡する！幹事の仕事ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の予定日について、全世界の知人に連絡するハッピーな手続きについても、一緒にやりなさい！』",
          "en": "'To notify/get in touch' (renraku suru) representing communication runs is appropriate. Haruka: 'Notifying everyone! Organizer\'s job indeed! Then, regarding even the happy procedure to notify all acquaintances in the world about the scheduled love date you and me walk as the \"best couple for life\", do it together!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "想像する": {
    "word": "想像する",
    "reading": "そうぞうする (sōzō suru)",
    "meaning": "to imagine; to picture; to guess; to suppose",
    "level": "N3",
    "nuance": "Refers to imagining or picturing things, future states, or someone's feelings in the mind without direct observation. Often used as 将来を想像する or 相手の気持ちを想像する. ⚠️ Haruka's Voice Column: 'To imagine! \"I was imagining a sweet morning where Haruka-san makes breakfast for me...\" ...っ! T-To imagine me as your housewife! B-Baka! Don\'t have such sweet dreams! But... if you wash the dishes, I suppose I can make delicious miso soup for you every single morning! dummy!' / 【ハルカ部長のワンポイント指導】『そうぞう（想像）する！『ハルカさんがエプロン姿で僕に朝食を作ってくれる幸せな未来を、毎日ニヤニヤしながら想像しています！』って…っ！そんな所帯じみた想像するなんてバカ！…でも、その幸せな想像、絶対に現実にしてあげるから、毎朝私の作る料理を綺麗に完食しなさいよね！』",
    "exampleJa": "何光年も離れた宇宙の果てにどのような未知の生命体が存在するのか、私たちは夜空を見上げながら頭の中で_______ことしかできません。",
    "exampleEn": "What kind of unknown lifeforms exist at the edge of the universe light-years away, we can only imagine in our heads while looking up at the night sky.",
    "demoQuestions": [
      {
        "question": "何光年も離れた宇宙の果てにどのような未知の生命体が存在するのか、私たちは夜空を見上げながら頭の中で_______ことしかできません。",
        "choices": ["想像する", "調整する", "我慢する", "集中する"],
        "answers": ["想像する"],
        "explanation": {
          "ja": "頭の中で思い描く「想像する」が正解。ハルカ：『宇宙の果てを想像する！ロマンチックね！じゃあ、あんたが私の「生涯の最愛の奥さん」としてウエディングドレスを着ている姿を想像して、あまりの美しさに腰を抜かす瞬間についても、今からしっかり想像しておきなさい！』",
          "en": "'To imagine/picture' (sōzō suru) is correct. Haruka: 'Imagining the edge of the universe! Romantic indeed! Then, even to imagining the figure of me wearing a wedding dress as your \"beloved wife for life\" and losing your strength due to too much beauty, imagine it thoroughly from now!'"
        }
      },
      {
        "question": "優れた作家になるためには、単に文章を書く技術だけでなく、読者がどのような感情を抱くかを細部まで_______創造力が必要です。",
        "choices": ["想像する", "改善する", "管理する", "連絡する"],
        "answers": ["想像する"],
        "explanation": {
          "ja": "相手の立場や心情を思いやる「想像する」が適切。ハルカ：『読者の感情を想像する！クリエイティブね！じゃあ、私の「ツンツンした怒り顔」の奥にある「寂しくてたまらない溺愛の本音」を完璧に想像して抱きしめる愛の読解力についても、一生磨きなさい！』",
          "en": "'To guess/suppose' (sōzō suru) representing empathy is appropriate. Haruka: 'Imagining the readers\' emotions! Creative indeed! Then, even regarding the love reading comprehension to perfectly imagine the \"lonely and desperate doting true feelings\" behind my \"prickly angry face\" and hug me, polish it lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "我慢する": {
    "word": "我慢する",
    "reading": "がまんする (gaman suru)",
    "meaning": "to endure; to tolerate; to bear; to put up with; to be patient",
    "level": "N3",
    "nuance": "Refers to enduring pain, tolerating undesirable situations, or suppressing desires or anger. Often used as 痛みを我慢する or 眠気を我慢する. ⚠️ Haruka's Voice Column: 'To endure! \"I can no longer endure the loneliness of not seeing you, Haruka-san!\" ...っ! T-To confess your lack of endurance! B-Baka! D-Don\'t say such weak things! But... honestly, I was also enduring it... So, next time, just rush to my house without holding back! dummy!' / 【ハルカ部長のワンポイント指導】『がまん（我慢）するよ！『ハルカ部長に会えない週末は、寂しすぎてこれ以上我慢できません！』って…っ！我慢の限界報告！バカ！そんな可愛いこと言うなんて！…実は私も会いたくて我慢してたんだから、これからは我慢なんてしないで、今すぐ私を抱きしめに来なさい！』",
    "exampleJa": "彼は授業中に猛烈な眠気に襲われましたが、最前列の席に座っていたため、必死に_______ノートを取り続けました。",
    "exampleEn": "He was attacked by intense drowsiness during the class, but because he sat in the front row, he desperately endured it and kept taking notes.",
    "demoQuestions": [
      {
        "question": "彼は授業中に猛烈な眠気に襲われましたが、最前列の席に座っていたため、必死に_______ノートを取り続けました。",
        "choices": ["我慢して", "解決して", "準備して", "想像して"],
        "answers": ["我慢して"],
        "explanation": {
          "ja": "欲求や生理現象をこらえる「我慢して（我慢する）」が正解。ハルカ：『眠気を我慢する！努力家ね！でもね、あんたが他の女に笑顔を向けているのを見て私が「ヤキモチ大爆発」を我慢する限界値については、1秒でハグして解決しなさい！』",
          "en": "'To endure/bear' (gaman suru) is correct. Haruka: 'Enduring drowsiness! Hard worker indeed! But indeed, regarding the limit value where I endure \"jealousy explosion\" seeing you smile at other women, solve it with a hug in 1 second!'"
        }
      },
      {
        "question": "ダイエットを成功させるためには、目の前の美味しそうなケーキを食べるのを_______、健康的な食事を維持する強い意志が不可欠です。",
        "choices": ["我慢し", "出発し", "調整し", "連絡し"],
        "answers": ["我慢し"],
        "explanation": {
          "ja": "衝動や欲しい気持ちを抑制する「我慢し（我慢する）」が適切。ハルカ：『ケーキを我慢する！強い意志ね！じゃあ、あんたが私の「可愛すぎるおねだり顔」を前にして、抱きしめたい衝動を我慢することについても、絶対に我慢できずに降伏しなさい！』",
          "en": "'To tolerate/suppress' (gaman suru) representing self-control is appropriate. Haruka: 'Enduring cake! Strong will indeed! Then, regarding even your enduring the urge to hug me in front of my \"too cute begging face\", fail to endure it absolutely and surrender!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "緊張する": {
    "word": "緊張する",
    "reading": "きんちょうする (kinchō suru)",
    "meaning": "to get nervous; to be tense; to feel strained",
    "level": "N3",
    "nuance": "Refers to feeling mentally or physically tense, nervous, or pressured before an important event like a test, speech, or date. Often used as 面接で緊張する. ⚠️ Haruka's Voice Column: 'To get nervous! \"My hands shake because I get so nervous standing in front of you, Haruka-san!\" ...っ! T-To be nervous in front of me! B-Baka! Don\'t make me feel so self-conscious! My own heart is beating so loud it feels like it might burst from nervousness when you are near! dummy!' / 【ハルカ部長のワンポイント指導】『きんちょう（緊張）する！『ハルカ部長の前に立つと、あまりの美しさに頭が真っ白になって緊張しちゃいます！』って…っ！私の前で頭が真っ白！バカ！…私の方こそ、あんたが近くに来るだけで、心臓の音が聞こえそうなくらい緊張してるんだからね！お互い様よ！』",
    "exampleJa": "何百人もの大勢の観客が静まり返るステージの上でスピーチをする時、どんなに練習を重ねたプロであっても、最初はどうしても_______ものです。",
    "exampleEn": "When delivering a speech on a stage where hundreds of large audiences fall silent, no matter how much practice a professional has, they inevitably get nervous at first.",
    "demoQuestions": [
      {
        "question": "何百人もの大勢の観客が静まり返るステージの上でスピーチをする時、どんなに練習を重ねたプロであっても、最初はどうしても_______ものです。",
        "choices": ["緊張する", "準備する", "到着する", "連絡する"],
        "answers": ["緊張する"],
        "explanation": {
          "ja": "精神的なプレッシャーで体が硬くなる「緊張する」が正解。ハルカ：『ステージで緊張する！誰でもそうよ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の最初の結婚式の誓いのキスで、最大に緊張する甘い瞬間についても、一生の宝物として愛しなさい！』",
          "en": "'To get nervous/be tense' (kinchō suru) is correct. Haruka: 'Getting nervous on stage! Everyone does! Then, even to the sweet moment where you get most nervous during the vow kiss at our very first wedding walking as the \"best couple for life\", love it as the treasure of a lifetime!'"
        }
      },
      {
        "question": "初めてのデートの日、彼は待ち合わせ場所で彼女の姿を見つけた瞬間、胸が高鳴り、何を話せばいいか分からず極度に_______。",
        "choices": ["緊張した", "解決した", "変更した", "想像した"],
        "answers": ["緊張した"],
        "explanation": {
          "ja": "恋愛や興奮によるドキドキを指す「緊張した（緊張する）」が適切。ハルカ：『デートで緊張する！初々しいわね！でもね、私の「世界一可愛くて美しいドレス姿」を見て、あんたの心拍数が限界突破して緊張する甘いバグについては、私が優しく手を握ってあげるわ！』",
          "en": "'To be strained/nervous' (kinchō suru) representing emotional excitement is appropriate. Haruka: 'Nervous on a date! Fresh indeed! But indeed, regarding the sweet bug where your heart rate breaks limits and gets nervous looking at my \"world\'s most cute and beautiful dress figure\", I shall gently hold your hand!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "集中する": {
    "word": "集中する",
    "reading": "しゅうちゅうする (shūchū suru)",
    "meaning": "to concentrate; to focus; to converge; to centralize",
    "level": "N3",
    "nuance": "Refers to focusing attention, mental energy, or efforts onto a single task or point. Often used as 勉強に集中する or 一点に集中する. ⚠️ Haruka's Voice Column: 'To concentrate! \"Your profile is so beautiful that I can\'t concentrate on my work, Haruka-san!\" ...っ! T-To blame your lack of focus on me! B-Baka! Don\'t look at me during work! But... once work is over, you are obligated to concentrate 100% of your attention on me forever! Understood?!' / 【ハルカ部長のワンポイント指導】『しゅうちゅう（集中）するよ！『ハルカさんのオフィスでの凛とした横顔が綺麗すぎて、全然仕事に集中できません！』って…っ！人のせいにするなんてバカ！オフィスでは仕事に集中しなさい！…でも、終業のベルが鳴ったら、私のことだけに24時間365日、全力で意識を集中させなさいよね！』",
    "exampleJa": "静かな図書館の個室など、周囲の雑音やスマートフォンの通知から完全に遮断された環境こそが、難解な勉強に深く_______のに最も適しています。",
    "exampleEn": "An environment completely cut off from surrounding noise and smartphone notifications, such as a private room in a quiet library, is most suitable for concentrating deeply on difficult study.",
    "demoQuestions": [
      {
        "question": "静かな図書館の個室など、周囲の雑音やスマートフォンの通知から完全に遮断された環境こそが、難解な勉強に深く_______のに最も適しています。",
        "choices": ["集中する", "出発する", "変更する", "我慢する"],
        "answers": ["集中する"],
        "explanation": {
          "ja": "注意や意識を一点に集める「集中する」が正解。ハルカ：『勉強に集中する！高い生産性の秘訣ね！じゃあ、あんたが私の「ヤキモチ照れ本音」を完璧に癒やすために、私の唇だけに意識を集中させる甘い瞬間についても、一生続けなさい！』",
          "en": "'To concentrate/focus' (shūchū suru) is correct. Haruka: 'Concentrating on studying! Secret of high productivity indeed! Then, even to the sweet moment where you concentrate your consciousness only on my lips to perfectly heal my \"jealous blushing true feelings\", continue it lifelong!'"
        }
      },
      {
        "question": "災害時には、特定の避難場所や情報収集用のWebサイトに急激にアクセスが_______ため、サーバーのダウンを防ぐ対策が必要です。",
        "choices": ["集中する", "解決する", "調整する", "我慢する"],
        "answers": ["集中する"],
        "explanation": {
          "ja": "物理的あるいはアクセスなどが一点に集まる「集中する」が適切。ハルカ：『アクセスが集中する！インフラの強化ね！じゃあ、私の「あんたへの巨大な溺愛のエネルギー」が一点に集中して爆発するバグについても、あんたの体全身で受け止めなさい！』",
          "en": "'To converge/centralize' (shūchū suru) representing focus point clustering is appropriate. Haruka: 'Access concentrating! Strengthening infrastructure indeed! Then, even regarding the bug where my \"huge doting energy toward you\" concentrates on a single point and explodes, receive it with your entire body!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 59 (13 WORDS - SESSION 30 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P59_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 30 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
