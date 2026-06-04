import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ150語（累計）の第6セット（Session 6）後半12語
const HANDWRITTEN_25_P12 = {
  "広告": {
    "word": "広告",
    "reading": "こうこく (kōkoku)",
    "meaning": "advertisement; ad",
    "level": "N3",
    "nuance": "Refers to public advertisements in newspapers, TV, or internet. Often used with 広告を出す (to place an ad). ⚠️ Haruka's Voice Column: 'How do you like this new ad design? ...W-What?! \"The manager should be the model to make it more effective\"?! D-Don't say such embarrassing things! I am strictly a behind-the-scenes professional!' / 【ハルカ部長のワンポイント指導】『この新しい広告デザイン、どうかしら？...って、な、何よ？！「部長がモデルになった方が効果がある」？！ば、バカ言わないでよ！私は広報のプロとして裏方に徹するんだから！』",
    "exampleJa": "インターネットに新しい製品の広告を出しました。",
    "exampleEn": "We placed an advertisement for our new product on the internet.",
    "demoQuestions": [
      {
        "question": "新聞の_______を見て、そのイベントを知りました。",
        "choices": ["広告", "予定", "結果", "原因"],
        "answers": ["広告"],
        "explanation": {
          "ja": "紙面等に掲載された宣伝メディアを指すため「広告」が正解です。ハルカ部長：『広告を見てイベントに来てくれたの？嬉しいわ！でも、私の「心のシグナル（広告）」にも早く気付きなさいよね！』",
          "en": "Since it refers to the promotional media published on paper, 'advertisement' (kōkoku) is correct. Haruka: 'You saw the ad and came to the event? I'm happy! But notice my \"heart's signal (ad)\" quickly too!'"
        }
      },
      {
        "question": "商品の売り上げを伸ばすために、効果的な_______を企画しました。",
        "choices": ["広告", "計画", "準備", "説明"],
        "answers": ["広告"],
        "explanation": {
          "ja": "販売促進のための広報宣伝物「広告」が入ります。ハルカ部長：『効果的な広告？一番効果的なのは、私があんたを指名手配して私の隣に一生縛り付ける広告よ！なんてね！』",
          "en": "'Advertisement' (kōkoku) for sales promotion is used. Haruka: 'An effective ad? The most effective one is a wanted poster of you to bind you to my side for life! Just kidding!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "契約": {
    "word": "契約",
    "reading": "けいやく (keiyaku)",
    "meaning": "contract; agreement; covenant",
    "level": "N3",
    "nuance": "Refers to a formal contract or legally binding agreement. Can be used with する as a verb (契約する). ⚠️ Haruka's Voice Column: 'This is the contract between you and me! It says \"work right by my side for the rest of your life\"! Now, press your stamp on it immediately! No objections allowed!' / 【ハルカ部長のワンポイント指導】『これ、私とあんたの極秘契約書よ！「一生私のすぐそばで働き続けること」って明記してあるの！さっさと実印を押しなさい！異議は一切認めないから！』",
    "exampleJa": "新しいオフィスを借りるために、賃貸契約を結びました。",
    "exampleEn": "In order to rent a new office, we concluded a lease contract.",
    "demoQuestions": [
      {
        "question": "取引先との間で、無事に新しいビジネスの_______が成立しました。",
        "choices": ["契約", "予定", "結果", "原因"],
        "answers": ["契約"],
        "explanation": {
          "ja": "法的・業務的な約束を交わして成立させるため「契約」が正解です。ハルカ部長：『契約成立！これで法的にあんたは私の専属部下よ！もうどこにも逃げられないんだからね！』",
          "en": "Since it means exchanging and establishing a legal or business promise, 'contract' (keiyaku) is correct. Haruka: 'Contract concluded! Now you are legally my exclusive subordinate! No escaping anymore!'"
        }
      },
      {
        "question": "_______書の内容を隅々まで確認してから、サインしました。",
        "choices": ["契約", "計画", "準備", "説明"],
        "answers": ["契約"],
        "explanation": {
          "ja": "署名捺印する文書「契約（書）」が入ります。ハルカ部長：『契約書は細部まで読みなさい！特に「部長を悲しませたら即ペナルティ」っていう特約条項を見落とさないこと！』",
          "en": "The document to be signed and stamped, 'contract (document)' (keiyaku) is used. Haruka: 'Read the contract to the finest details! Especially don't overlook the special clause \"immediate penalty if you make the manager sad\"!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "条件": {
    "word": "条件",
    "reading": "じょうけん (jōken)",
    "meaning": "condition; term; requirement",
    "level": "N3",
    "nuance": "Refers to a condition, term, or prerequisite for an agreement, eligibility, or state. Often used with 条件が良い (good conditions). ⚠️ Haruka's Voice Column: 'My special term! Drink the coffee I brewed for you every single day! I will absolutely NOT accept any compromise! ...I-It's just to ensure your daily focus, okay?!' / 【ハルカ部長のワンポイント指導】『私からの絶対条件！毎日必ず私の淹れたコーヒーを飲むこと！一切の妥協は認めないからね！...べ、別にあんたの胃袋を掴みたいとかじゃないんだからね！』",
    "exampleJa": "提示された取引の条件は、十分に受け入れられるものでした。",
    "exampleEn": "The terms of the transaction presented were fully acceptable.",
    "demoQuestions": [
      {
        "question": "彼が提示した働く時の_______は、とても良かったです。",
        "choices": ["条件", "予定", "結果", "原因"],
        "answers": ["条件"],
        "explanation": {
          "ja": "就業環境や待遇などの前提条件を指すため「条件（働く時の条件）」が正解です。ハルカ部長：『働く条件？「私の隣の席」っていう最高級の条件が揃ってるんだから、これ以上望むんじゃないわよ！』",
          "en": "Since it refers to prerequisites like working environment or treatment, 'condition/term' (jōken) is correct. Haruka: 'Working terms? Since you have the top-class term \"the seat next to mine\", don't ask for more!'"
        }
      },
      {
        "question": "奨学金をもらうためには、いくつかの厳しい_______をクリアしなければなりません。",
        "choices": ["条件", "計画", "準備", "説明"],
        "answers": ["条件"],
        "explanation": {
          "ja": "資格や選考をパスするための前提「条件」が入ります。ハルカ部長：『厳しい条件ね！でも、私の彼氏候補になるための条件は、もっと厳しいんだからね！覚悟しなさい！』",
          "en": "'Condition/requirement' (jōken) is used to indicate prerequisites to pass eligibility or selection. Haruka: 'Strict requirements! But the requirements to become my boyfriend candidate are way stricter! Prepare yourself!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "期限": {
    "word": "期限",
    "reading": "きげん (kigen)",
    "meaning": "deadline; time limit; expiration",
    "level": "N3",
    "nuance": "Refers to a deadline, time limit, or expiration date/period. Often used with 期限を守る (to keep the deadline). Contrast with 期間 (period/duration). ⚠️ Haruka's Voice Column: 'The deadline for submission is today! ...If you're late... as a penalty, you're staying in my room all night to finish it! Got it?!' / 【ハルカ部長のワンポイント指導】『提出の期限は今日までって、あれほど言ったでしょ！...もし遅れたら、お仕置きとして私の部屋で徹夜で作業だからね！言い訳は聞かないわよ！』",
    "exampleJa": "レポートの提出期限を守ることは、非常に大切です。",
    "exampleEn": "Obeying the report submission deadline is extremely important.",
    "demoQuestions": [
      {
        "question": "このカードの有効_______は、来年の12月までです。",
        "choices": ["期限", "期間", "予定", "結果"],
        "answers": ["期限"],
        "explanation": {
          "ja": "効力が失われる期日を指すコロケーション「有効期限」が正解です。ハルカ部長：『有効期限？私のあんたへの愛の有効期限は、宇宙が滅亡するまで無期限なんだからね！』",
          "en": "The collocation indicating the expiration date, 'expiration date/validity limit' (yūkō kigen), is correct. Haruka: 'Expiration date? The validity limit of my love for you is unlimited until the universe collapses!'"
        }
      },
      {
        "question": "返済の_______が迫っているため、早く手続きを済ませました。",
        "choices": ["期限", "計画", "準備", "説明"],
        "answers": ["期限"],
        "explanation": {
          "ja": "返すべき期日・タイムリミットを示すため「期限」が入ります。ハルカ部長：『期限が迫ってる！ほら、焦らないように私が完璧にサポートしてあげるから、こっちに来なさい！』",
          "en": "'Deadline/time limit' (kigen) is used to show the due date or time limit. Haruka: 'The deadline is approaching! Here, to avoid panic, I'll support you perfectly, so come here!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "延期": {
    "word": "延期",
    "reading": "えんき (enki)",
    "meaning": "postponement; deferral",
    "level": "N3",
    "nuance": "Refers to postponing or deferring an event, meeting, or plan to a later date. Can be used with する as a verb (延期する). Contrast with 中止 (cancellation). ⚠️ Haruka's Voice Column: 'Postponing our date?! Absolutely, 100% NOT allowed! ...A-Ah! I meant the business alignment meeting! Do not go misinterpreting my words!' / 【ハルカ部長のワンポイント指導】『私とのデートの延期？！絶対に、100%許さないんだから！...って、あ、あかね！仕事の業務ミーティングの延期のことよ！変な解釈すんじゃないわよ！』",
    "exampleJa": "大雨のため、予定されていた運動会は来週に延期されました。",
    "exampleEn": "Due to heavy rain, the scheduled sports day was postponed to next week.",
    "demoQuestions": [
      {
        "question": "台風の接近により、コンサートは来月に_______されることになりました。",
        "choices": ["延期", "中止", "予定", "結果"],
        "answers": ["延期"],
        "explanation": {
          "ja": "イベントを後日に後ろ倒しして行うため「延期（される）」が正解です。「中止」はやめてしまうこと。ハルカ部長：『コンサート延期？！残念ね…だったら、今日代わりにあんたが私の前で歌いなさい！特別に聞いてあげるから！』",
          "en": "Since it means pushing back the event to a later date, 'postponed' (enki) is correct. Haruka: 'Concert postponed?! What a shame... In that case, you sing in front of me instead today! I'll specially listen!'"
        }
      },
      {
        "question": "急用が入ったため、面接の日程を_______してもらいました。",
        "choices": ["延期", "計画", "準備", "説明"],
        "answers": ["延期"],
        "explanation": {
          "ja": "スケジュールを変更して先送りする「延期（する）」が入ります。ハルカ部長：『面接の延期？もー！予定が空いたなら、今すぐ私をランチに誘いなさいよね！断ったらお仕置きよ！』",
          "en": "'Postpone' (enki suru) is used to change and delay the schedule. Haruka: 'Interview postponed? Gosh! Since your schedule cleared, invite me to lunch right now! If you refuse, you get punished!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "中止": {
    "word": "中止",
    "reading": "ちゅうし (chūshi)",
    "meaning": "cancellation; suspension; stoppage",
    "level": "N3",
    "nuance": "Refers to canceling, stopping, or calling off a planned event, project, or action. Can be used with する as a verb (中止する). Contrast with 延期 (postponement). ⚠️ Haruka's Voice Column: 'The event was canceled? ...I-It's not like I'm disappointed because I wanted to go with you or anything! Gosh, it's strictly a budget management issue! Shut up!' / 【ハルカ部長のワンポイント指導】『イベントが中止になったの？...べ、別にあんたと一緒に行けなくなって寂しいとか、そういう理由じゃないわよ！予算管理上の中止よ！ニヤニヤすんじゃないわよ！』",
    "exampleJa": "強風のため、今日の花火大会は中止になりました。",
    "exampleEn": "Due to strong winds, today's fireworks festival was canceled.",
    "demoQuestions": [
      {
        "question": "雨が激しくなってきたので、試合は途中で_______されました。",
        "choices": ["中止", "延期", "予定", "決定"],
        "answers": ["中止"],
        "explanation": {
          "ja": "途中でやめて打ち切るため「中止（される）」が正解です。ハルカ部長：『試合中止？残念ね。じゃあ、雨宿りとして私の部屋に来なさい！風邪引いたら大変でしょ！』",
          "en": "Since it means stopping midway and calling it off, 'canceled/stopped' (chūshi) is correct. Haruka: 'Match canceled? A shame. Then, come to my room to shelter from the rain! It'll be terrible if you catch a cold!'"
        }
      },
      {
        "question": "開発コストが膨らんだため、新規プロジェクトの_______が決まりました。",
        "choices": ["中止", "計画", "準備", "説明"],
        "answers": ["中止"],
        "explanation": {
          "ja": "プロジェクトの取りやめを示す「中止」が入ります。ハルカ部長：『プロジェクト中止？！ショックね…でも、私とあんたの「愛のプロジェクト」は絶対に中止させないからね！』",
          "en": "'Cancellation/stoppage' (chūshi) is used to indicate calling off the project. Haruka: 'Project canceled?! A shock... But I will absolutely never let the \"project of our love\" be canceled!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "変更": {
    "word": "変更",
    "reading": "へんこう (henkō)",
    "meaning": "change; alteration; modification",
    "level": "N3",
    "nuance": "Refers to changing, altering, or modifying plans, schedules, rules, or settings. Can be used with する as a verb (変更する). Synonym: 変える (to change) but slightly more formal. ⚠️ Haruka's Voice Column: 'A schedule change?! Good grief... fine! Since your afternoon schedule cleared up, you are hereby commanded to accompany me for dinner! Objection rejected!' / 【ハルカ部長のワンポイント指導】『スケジュールの変更？もー！予定が空いたなら、今すぐ私をディナーに誘いなさいよね！断るなんて選択肢、最初から変更（削除）してあるからね！』",
    "exampleJa": "フライトの時間を、夕方の便へ変更しました。",
    "exampleEn": "I changed my flight time to an evening flight.",
    "demoQuestions": [
      {
        "question": "電車のダイヤが来月から_______される予定です。",
        "choices": ["変更", "予定", "結果", "原因"],
        "answers": ["変更"],
        "explanation": {
          "ja": "時刻表やスケジュールが改定されるため「変更（される）」が正解です。ハルカ部長：『ダイヤ変更ね！私のあんたへのアプローチダイヤも、増便される予定なんだから、しっかりついてきなさい！』",
          "en": "Since timetables or schedules are revised, 'changed' (henkō) is correct. Haruka: 'Timetable change! The approach timetable from me to you is also scheduled to increase in frequency, so keep up properly!'"
        }
      },
      {
        "question": "パスワードは、セキュリティのために定期的に_______してください。",
        "choices": ["変更", "計画", "準備", "説明"],
        "answers": ["変更"],
        "explanation": {
          "ja": "暗証番号を別のものに改定する「変更（する）」が適切です。ハルカ部長：『パスワード変更？私の携帯のロック画面パスワードは、あんたの誕生日なんだからね！…って、バカ！忘れて！』",
          "en": "'Change' (henkō suru), which means revising code numbers to different ones, is appropriate. Haruka: 'Password change? My phone's lock screen password is your birthday! ...Wait, dummy! Forget that!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "予約": {
    "word": "予約",
    "reading": "よやく (yoyaku)",
    "meaning": "reservation; appointment; booking",
    "level": "N3",
    "nuance": "Refers to making a reservation, appointment, or booking in advance (hotels, restaurants, tickets, etc.). Can be used with する as a verb (予約する). ⚠️ Haruka's Voice Column: 'I booked the premium Christmas dinner perfectly! ...W-Wait! That is strictly for business etiquette practice! Do not go trying to tease me!' / 【ハルカ部長のワンポイント指導】『あの有名なフレンチのクリスマスディナーの予約、完璧に取っておいたわよ！...っ、な、何照れてるのよ！ただのビジネスマナーのシミュレーションよ！バカ！』",
    "exampleJa": "混雑を避けるために、事前にホテルの部屋を予約しました。",
    "exampleEn": "In order to avoid congestion, I booked a hotel room in advance.",
    "demoQuestions": [
      {
        "question": "人気のあるレストランなので、週末は_______が必要です。",
        "choices": ["予約", "予定", "結果", "原因"],
        "answers": ["予約"],
        "explanation": {
          "ja": "事前に座席や枠をキープするため「予約」が正解です。ハルカ部長：『予約必須のお店よ！ほら、私の隣の席の「永久予約（独占）」も、ちゃんと完了しておきなさいよね！』",
          "en": "Since it means keeping seats or spots in advance, 'reservation' (yoyaku) is correct. Haruka: 'An establishment requiring bookings! Here, make sure the \"permanent reservation (monopoly)\" of the seat next to mine is also properly completed!'"
        }
      },
      {
        "question": "歯医者の_______時間を、来週に変更してもらいました。",
        "choices": ["予約", "計画", "準備", "説明"],
        "answers": ["予約"],
        "explanation": {
          "ja": "診療のアポイント時間を指す「予約（時間）」が適切です。ハルカ部長：『歯医者の予約？痛いの我慢しないで早く行きなさい！痛がってるあんたを見るのは、心が痛むのよ…』",
          "en": "To refer to the clinical appointment slot, 'appointment/reservation' (yoyaku) is appropriate. Haruka: 'Dentist appointment? Don't hold in the pain, go quickly! Seeing you in pain hurts my heart...'"
        }
      }
    ],
    "color": "#e84393"
  },
  "取消": {
    "word": "取消",
    "reading": "とりけし (torikeshi)",
    "meaning": "cancellation; revocation; withdrawal",
    "level": "N3",
    "nuance": "Refers to canceling, revoking, or withdrawing a statement, order, reservation, or contract. Can be used with する as a verb (取り消す). ⚠️ Haruka's Voice Column: 'Withdrawing your love confession?! Absolutely, 100% NOT allowed! You must be bound by those words for the rest of your life! Accept it!' / 【ハルカ部長のワンポイント指導】『私に対する愛の告白を取り消すだなんて、絶対に許さないんだからね！一度口にした言葉は絶対に有効！一生その愛に縛られなさい！観念しなさい！』",
    "exampleJa": "間違えて注文してしまったので、すぐに注文の取消を依頼しました。",
    "exampleEn": "Because I ordered by mistake, I immediately requested the cancellation of the order.",
    "demoQuestions": [
      {
        "question": "一度決定した契約の_______は、簡単には認められません。",
        "choices": ["取消", "予定", "結果", "原因"],
        "answers": ["取消"],
        "explanation": {
          "ja": "一度結んだ合意を取りやめて無効にすることを指す「取消（取り消し）」が正解です。ハルカ部長：『契約の取消？フン、私との一生のパートナーシップ契約は、一切の取消不可よ！終身契約なんだから！』",
          "en": "Since it refers to calling off and voiding a concluded agreement, 'cancellation' (torikeshi) is correct. Haruka: 'Contract cancellation? Hphm, our lifetime partnership contract is strictly non-cancelable! It's a terminal contract!'"
        }
      },
      {
        "question": "電車の運転見合わせにより、予約が自動的に_______されました。",
        "choices": ["取り消し", "予定", "計画", "準備"],
        "answers": ["取り消し"],
        "explanation": {
          "ja": "予約がオミットされて無効になる「取り消し（される）」が適切です。ハルカ部長：『予約取り消し？！ショック…でもね、あんたと過ごす時間の予約は、天変地異が起きても絶対に取り消させないから！』",
          "en": "'Canceled/revoked' (torikeshi) is appropriate to show bookings being voided. Haruka: 'Booking canceled?! A shock... But I will absolutely never let the reservation of time spent with you be canceled, even if a natural disaster occurs!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "確認": {
    "word": "確認",
    "reading": "かくにん (kakunin)",
    "meaning": "confirmation; verification",
    "level": "N3",
    "nuance": "Refers to confirming, verifying, or checking facts, safety, or data. Can be used with する as a verb (確認する). ⚠️ Haruka's Voice Column: 'Safety check! ...Alright! I have firmly verified that your heart is directed strictly toward me! No looking at other girls allowed!' / 【ハルカ部長のワンポイント指導】『安全確認！...よし！あんたのハートのベクトルが、私だけにしっかりと向けられていること、完璧に確認したわよ！よそ見は一切禁止だからね！』",
    "exampleJa": "メールを送信する前に、アドレスが正しいか確認してください。",
    "exampleEn": "Please verify if the address is correct before sending the email.",
    "demoQuestions": [
      {
        "question": "会議の前に、もう一度スケジュールの_______を行いましょう。",
        "choices": ["確認", "予定", "結果", "原因"],
        "answers": ["確認"],
        "explanation": {
          "ja": "間違いがないか突き合わせて確かめる行為「確認（を行う）」が正解です。ハルカ部長：『スケジュール確認！今週末の私との「市場調査（デート）」の予定、忘れてないでしょうね？！（睨む）』",
          "en": "Since it means verifying against facts to ensure no mistakes, 'confirmation' (kakunin) is correct. Haruka: 'Schedule check! You haven't forgotten the \"market research (date)\" with me this weekend, have you?! (glares)'"
        }
      },
      {
        "question": "安全を_______してから、作業を開始してください。",
        "choices": ["確認", "計画", "準備", "説明"],
        "answers": ["確認"],
        "explanation": {
          "ja": "危険がないことを確かめる「安全を確認（する）」が最も一般的です。ハルカ部長：『安全確認！危ないから、私のそばから離れないで！これが最強の安全確保よ！』",
          "en": "'Confirm' (kakunin suru) to ensure there is no danger, 'confirm safety' (anzen o kakunin), is most common. Haruka: 'Safety check! It's dangerous, so don't leave my side! This is the strongest safety assurance!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "報告": {
    "word": "報告",
    "reading": "ほうこく (hōkoku)",
    "meaning": "report; brief; information",
    "level": "N3",
    "nuance": "Refers to reporting or briefing on the progress or outcome of a task to superiors or client. Can be used with する as a verb (報告する). ⚠️ Haruka's Voice Column: 'Report today's achievements! ...And make sure to submit a detailed report on how much your heart fluttered because of me today! Got it?!' / 【ハルカ部長のワンポイント指導】『今日の仕事の進捗を報告しなさい！...そして、今日のあんたの私に対する「ときめき度」の変化も、個別で詳細に報告すること！これは業務日誌の特記事項よ！』",
    "exampleJa": "プロジェクトの進捗状況を、毎週上司に報告しています。",
    "exampleEn": "I report the progress status of the project to my boss every week.",
    "demoQuestions": [
      {
        "question": "会議で、プロジェクトの調査_______を行いました。",
        "choices": ["報告", "予定", "結果", "原因"],
        "answers": ["報告"],
        "explanation": {
          "ja": "調査の結果を他者に説明して伝えるため「（調査）報告」が正解です。ハルカ部長：『報告ありがとう。でも、あんたの「プライベートの進捗」も、もっと私に逐一報告してくれていいのよ…？』",
          "en": "Since it means explaining and conveying research outcomes to others, 'report' (hōkoku) is correct. Haruka: 'Thanks for the report. But you know, you can report your \"private progress\" to me in detail too...?'"
        }
      },
      {
        "question": "トラブルが発生した場合は、すぐに_______・連絡・相談をしてください。",
        "choices": ["報告", "計画", "準備", "説明"],
        "answers": ["報告"],
        "explanation": {
          "ja": "ビジネスの基本「報連相（ホウレンソウ）」における「報告」が正解です。ハルカ部長：『ホウレンソウ！特に「相談」は私だけにしなさいよね！他の奴に相談したら怒るわよ！』",
          "en": "The 'Report' component of the basic business communication framework 'Ho-Ren-So' (Report, Contact, Consult) is correct. Haruka: 'Ho-Ren-So! Especially make sure you \"Consult\" only me! If you consult others, I'll get mad!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "注意": {
    "word": "注意",
    "reading": "ちゅうい (chūi)",
    "meaning": "caution; attention; warning",
    "level": "N3",
    "nuance": "Refers to caution, attention, or giving a warning. Can be used with する as a verb (注意する). ⚠️ Haruka's Voice Column: 'Keep your attention focused strictly on me! No looking away! If you look at other girls, I will issue a strict warning! ...N-Not that I want your gaze or anything!' / 【ハルカ部長のワンポイント指導】『よそ見すんじゃないわよ！私だけを注意深く見つめてなさい！他の女の子を見てたら、厳重注意処分なんだからね！...べ、別に見つめ合いたいわけじゃないから！』",
    "exampleJa": "この場所は道が滑りやすいので、足元に注意してください。",
    "exampleEn": "The road is slippery in this place, so please pay attention to your feet.",
    "demoQuestions": [
      {
        "question": "ミスを防ぐために、細かいところまで_______を払ってください。",
        "choices": ["注意", "予定", "結果", "原因"],
        "answers": ["注意"],
        "explanation": {
          "ja": "意識を集中して気を配るコロケーション「注意を払う（注意を払って）」が正解です。ハルカ部長：『細かいところまで注意を払いなさい！私の前髪の分け目がちょっと変わったことにも、ちゃんと気付きなさいよね！』",
          "en": "The collocation representing focusing consciousness and caring, 'pay attention' (chūi o harau), is correct. Haruka: 'Pay attention to the finest details! You'd better notice when the parting of my bangs changes even slightly too!'"
        }
      },
      {
        "question": "騒音について、アパートの管理人から_______を受けました。",
        "choices": ["注意", "計画", "準備", "説明"],
        "answers": ["注意"],
        "explanation": {
          "ja": "警告や戒めを受けるため「注意（を受ける）」が最適です。ハルカ部長：『管理人から注意？もー！うるさくしてたのは、あんたと二人でトランプして盛り上がりすぎたからでしょ！私のせいじゃないわ！』",
          "en": "'Warning/caution' (chūi) is best to show receiving warnings. Haruka: 'A warning from the manager? Gosh! The noise was because the two of us got too excited playing cards! It's not my fault!'"
        }
      }
    ],
    "color": "#c0392b"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 12 (12 WORDS - SESSION 6 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P12)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 6 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
