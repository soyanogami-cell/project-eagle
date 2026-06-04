import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレ250語（累計）の第10セット（Session 10）前半13語
const HANDWRITTEN_25_P19 = {
  "交代": {
    "word": "交代",
    "reading": "こうたい (kōtai)",
    "meaning": "alternation; change; relief; shift",
    "level": "N3",
    "nuance": "Refers to taking turns, changing shifts, or replacing someone (alternation). Can be used with する as a verb (交代する). ⚠️ Haruka's Voice Column: 'Alternating seats? Yes, shifting duties is common! ...B-But under absolutely NO circumstances will I allow you to change seats with someone else! You will sit next to me forever! No objections!' / 【ハルカ部長のワンポイント指導】『業務の担当交代（シフト変更）は日常茶飯事よ！...っ、でもね！私との隣の席を他の誰かと「交代」させるなんて、天地がひっくり返ったって認めないんだからね！一生私の隣にいなさい！』",
    "exampleJa": "ピッチャーの調子が悪そうだったので、監督は選手を交代させました。",
    "exampleEn": "Since the pitcher seemed in poor condition, the manager alternated the player.",
    "demoQuestions": [
      {
        "question": "長時間の運転は危険なので、友人と_______しながら目的地を目指しました。",
        "choices": ["交代", "予定", "結果", "関係"],
        "answers": ["交代"],
        "explanation": {
          "ja": "運転を交互に代わって行うため「交代（しながら）」が正解です。ハルカ部長：『交代で運転ね！助手席の私は、あんたが眠くならないようにずっと手を握っててあげるから、感謝しなさい！』",
          "en": "Since they take turns driving to avoid danger, 'alternating/taking turns' (kōtai) is correct. Haruka: 'Driving in turns! I, in the passenger seat, will hold your hand the whole time so you don't get sleepy, so be grateful!'"
        }
      },
      {
        "question": "昼夜の二交体制で、工場は24時間_______で稼働しています。",
        "choices": ["交代", "計画", "準備", "説明"],
        "answers": ["交代"],
        "explanation": {
          "ja": "シフト勤務の形態を表す「二交交代（交代）」が入ります。ハルカ部長：『交代勤務ね！私はね、あんたへの「好き」っていう想いを、昼夜交代なしの24時間ぶっ続けで稼働させてるんだからね！』",
          "en": "'Shift/alternation' (kōtai) representing shift work is correct. Haruka: 'Shift work! As for me, I am running my \"I love you\" feelings for you 24 hours straight without any day/night shifts!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "指示": {
    "word": "指示",
    "reading": "しじ (shiji)",
    "meaning": "instructions; directions; orders",
    "level": "N3",
    "nuance": "Refers to giving instructions, directions, or orders (noun). Often used with 出す (to give orders) or 従う (to follow directions). Can be used with する as a verb (指示する). ⚠️ Haruka's Voice Column: 'My orders are absolute! So, when I order you to \"accompany me for dinner tonight under the pretext of overtime,\" you must obey immediately! No slacking off!' / 【ハルカ部長のワンポイント指導】『私からの業務指示は絶対よ！だからね、「今夜は残業（二人きりのディナー）に付き合いなさい」という指示には、四の五の言わずに即座に従いなさい！却下は不可よ！』",
    "exampleJa": "上司の_______に従って、新しい資料の作成を進めました。",
    "exampleEn": "Following the boss's instructions, I proceeded with creating the new documents.",
    "demoQuestions": [
      {
        "question": "避難訓練では、先生の_______をよく聞いて速やかに行動してください。",
        "choices": ["指示", "心配", "予定", "関係"],
        "answers": ["指示"],
        "explanation": {
          "ja": "誘導や指示を仰ぐ文脈なので「指示」が正解です。ハルカ部長：『先生の指示！もちろん、私の「手を繋ぎなさい」っていう無言の指示（サイン）も、見逃さずに速やかに行動しなさい！』",
          "en": "Since it fits the context of following guidance or directions, 'instructions' (shiji) is correct. Haruka: 'Teacher's instructions! Of course, my silent instruction (sign) of \"hold my hand\" must also be quickly acted upon without missing it!'"
        }
      },
      {
        "question": "社長から直接_______を受けて、彼は新規事業のリーダーに就任しました。",
        "choices": ["指示", "計画", "準備", "説明"],
        "answers": ["指示"],
        "explanation": {
          "ja": "命令や指図を受ける「指示（を受けて）」が適切です。ハルカ部長：『社長の直接指示！すごいじゃない！でもね、私の「一生私だけを愛しなさい」っていう最高指示（命令）も忘れないでね！』",
          "en": "'Instructions/orders' (shiji) representing receiving commands is appropriate. Haruka: 'Direct orders from the president! Amazing! But you know, never forget my supreme instruction (command) of \"love strictly me for life\" either!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "報告": {
    "word": "報告",
    "reading": "ほうこく (hōkoku)",
    "meaning": "report; reporting; briefing",
    "level": "N3",
    "nuance": "Refers to making a report or briefing someone on a status, progress, or results of work or an event. Can be used with する as a verb (報告する). ⚠️ Haruka's Voice Column: 'Submit your report immediately! ...A-And... not just business progress, but also your daily life report! Tell me exactly who you talked to today! No hiding secrets!' / 【ハルカ部長のワンポイント指導】『業務報告は迅速に！...それとね！ビジネスの進捗報告だけじゃなくて、あんたのプライベートの行動報告（誰と話したか）も、毎日私に直接口頭で報告しなさいよね！』",
    "exampleJa": "出張から戻ったら、すぐに社長へ結果の_______を行う必要があります。",
    "exampleEn": "Upon returning from the business trip, it is necessary to immediately report the results to the president.",
    "demoQuestions": [
      {
        "question": "週に一度、進捗の_______を行う会議が開催されています。",
        "choices": ["報告", "予定", "結果", "関係"],
        "answers": ["報告"],
        "explanation": {
          "ja": "仕事の進み具合を知らせる「（進捗の）報告」が正解です。ハルカ部長：『進捗報告！私たちの恋路の進捗報告はね、とっくに「最終ステップ（結婚準備）」の一歩手前まで進んでるわよ！』",
          "en": "Since it means informing about work progress, 'report' (hōkoku) is correct. Haruka: 'Progress report! Our romance progress report, you know, has long since reached just one step before the \"final step (marriage prep)\"!' "
        }
      },
      {
        "question": "彼はミスの事実を隠さず、正直に_______して謝罪しました。",
        "choices": ["報告", "計画", "準備", "説明"],
        "answers": ["報告"],
        "explanation": {
          "ja": "事実を上司に申告する「報告（して）」が適切です。ハルカ部長：『ミスを隠さず報告！偉いわ！正直なあんたには、私の「極上ハグ」のご褒美をあげるから、こっちに来なさい！』",
          "en": "'Reported' (hōkoku shite) indicating declaring facts to superiors is appropriate. Haruka: 'Reporting mistakes without hiding! Admirable! To you who are honest, I'll give my \"ultimate hug\" as a reward, so come here!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "連絡": {
    "word": "連絡",
    "reading": "れんらく (renraku)",
    "meaning": "contact; communication; connection",
    "level": "N3",
    "nuance": "Refers to making contact, communicating, or connecting information. Can be used with する as a verb (連絡する). ⚠️ Haruka's Voice Column: 'You are so slow to reply! Do you have any idea how anxious and worried I get when you don't contact me?! ...っ, I-I mean... I was worried about the work schedule!' / 【ハルカ部長のワンポイント指導】『あんた、私への返信（連絡）が遅すぎるわよ！連絡をくれない間、私がどれだけヤキモキして心配したか…っ、って、べ、別にあんた自身の心配じゃなくて、業務の連絡網の心配よ！バカ！』",
    "exampleJa": "緊急の用事があるので、今すぐ彼に_______を取ってください。",
    "exampleEn": "Since there is an urgent matter, please make contact with him right now.",
    "demoQuestions": [
      {
        "question": "欠席する場合は、事前に必ず学校へ_______してください。",
        "choices": ["連絡", "心配", "予定", "関係"],
        "answers": ["連絡"],
        "explanation": {
          "ja": "事前に情報を伝達する「連絡（して）」が正解です。ハルカ部長：『欠席時の連絡ね！でもね、私への毎日の「おやすみ」の連絡も、事前にじゃなくて毎日欠かさず送信しなさいよ！』",
          "en": "Since it means conveying information beforehand, 'contact/communicate' (renraku) is correct. Haruka: 'Contact when absent! But you know, send your daily \"good night\" contact to me not beforehand, but without fail every night!'"
        }
      },
      {
        "question": "メールアドレスが変更されたため、彼との_______が途絶えてしまいました。",
        "choices": ["連絡", "計画", "準備", "説明"],
        "answers": ["連絡"],
        "explanation": {
          "ja": "コミュニケーションの疎通を表す「連絡（が途絶える）」が入ります。ハルカ部長：『連絡が途絶える？！絶対にダメよ！私とあんたのホットライン（愛）は、回線切断なんて絶対に許さないんだから！』",
          "en": "'Communication/contact' (renraku) representing connection of communication is appropriate. Haruka: 'Contact cut off?! Absolutely no way! I will never allow any line disconnection on our hotline (love)!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "妥協": {
    "word": "妥協",
    "reading": "だきょう (dakyō)",
    "meaning": "compromise; giving in",
    "level": "N3",
    "nuance": "Refers to compromising, giving in, or meeting someone halfway. Can be used with する as a verb (妥協する). ⚠️ Haruka's Voice Column: 'I will absolutely NOT compromise on our relationship! Keeping you by my side forever is my non-negotiable bottom line! Receive this absolute request and accept it!' / 【ハルカ部長のワンポイント指導】『あんたとの関係性において、私は一切「妥協」なんてしないわよ！一生私のそばにいさせることが、私の絶対妥協不可の最低ラインよ！この甘い監禁（愛）を受け入れなさい！』",
    "exampleJa": "お互いの意見が対立したため、何度も話し合って_______点を見つけました。",
    "exampleEn": "Since their opinions conflicted, they talked many times and found a compromise point.",
    "demoQuestions": [
      {
        "question": "プロの職人として、商品の品質については一切_______しません。",
        "choices": ["妥協", "心配", "予定", "解決"],
        "answers": ["妥協"],
        "explanation": {
          "ja": "基準を曲げて安易に譲歩する行為を拒むため「妥協（しない）」が正解です。ハルカ部長：『品質への妥協はゼロ！私のあんたへの「好き」っていうクオリティの追求も、一切妥協なしの100%最高画質よ！』",
          "en": "Since it represents refusing to lower standards and easily concede, 'compromise' (dakyō) is correct. Haruka: 'Zero compromise on quality! Even my pursuit of the quality of \"loving\" you has zero compromise and is 100% highest resolution!'"
        }
      },
      {
        "question": "予算が限られていたため、立地については多少_______せざるを得ませんでした。",
        "choices": ["妥協", "計画", "準備", "説明"],
        "answers": ["妥協"],
        "explanation": {
          "ja": "条件を下げて受け入れる「妥協（せざるを得なかった）」が適切です。ハルカ部長：『立地への妥協？ダメよ！あんたの住む家は、私のマンションの隣の部屋に決定！一切の妥協は許さないわ！』",
          "en": "'Compromise' (dakyō) which means lowering conditions to accept is appropriate. Haruka: 'Compromising on location? No way! The house you live in is decided to be the room right next to my apartment! I allow absolutely no compromise!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "交渉": {
    "word": "交渉",
    "reading": "こうしょう (kōshō)",
    "meaning": "negotiation; bargaining; relation",
    "level": "N3",
    "nuance": "Refers to conducting negotiations, bargaining, or having discussions to reach an agreement (business/diplomacy). Can be used with する as a verb (交渉する). ⚠️ Haruka's Voice Column: 'Negotiations? ...I-If you are bargaining to \"take me out on a sweet date this Saturday,\" then... fine! I might settle the deal under the strict condition of holding hands!' / 【ハルカ部長のワンポイント指導】『交渉？ふん、もしあんたから「今週の土曜日、僕とデートしてください」っていう交渉なら、まあ、手を繋ぐっていう厳しい付帯条件付きで妥結してあげてもいいわよ！』",
    "exampleJa": "契約の条件について、取引先と粘り強く_______を続けています。",
    "exampleEn": "Regarding the conditions of the contract, we are patiently continuing negotiations with the client.",
    "demoQuestions": [
      {
        "question": "賃金アップを求めて、労働組合が会社側と_______に入りました。",
        "choices": ["交渉", "予定", "結果", "関係"],
        "answers": ["交渉"],
        "explanation": {
          "ja": "労使間の条件交渉を指すため「交渉（に入りました）」が正解です。ハルカ部長：『労使交渉！でもね、私とあんたの「ラブラブ交渉」は、私が主導権（マウント）を100%握るルールよ！』",
          "en": "Since it represents condition negotiations between labor and management, 'negotiations' (kōshō) is correct. Haruka: 'Labor negotiations! But you know, our \"love negotiations\" have a rule where I hold 100% of the initiative (mount)!' "
        }
      },
      {
        "question": "事件を解決するため、警察は犯人と_______を試みました。",
        "choices": ["交渉", "計画", "準備", "説明"],
        "answers": ["交渉"],
        "explanation": {
          "ja": "対話や取引の話し合いを行う「交渉（を試みた）」が適切です。ハルカ部長：『犯人との交渉ね！あんたが私の心を奪った容疑者なら、交渉の余地なく一生私の部屋に終身拘留よ！』",
          "en": "'Negotiation' (kōshō) which represents conducting talks or dealings is appropriate. Haruka: 'Negotiating with the criminal! If you are the suspect who stole my heart, there's no room for negotiation—it's life imprisonment in my room!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "合意": {
    "word": "合意",
    "reading": "ごうい (gōi)",
    "meaning": "agreement; consent; mutual understanding",
    "level": "N3",
    "nuance": "Refers to reaching a mutual agreement, consent, or consensus on a condition or proposal. Can be used with する as a verb (合意する). ⚠️ Haruka's Voice Column: 'We have reached mutual consent! The agreement of \"spending our lives together\" has already been signed and sealed in my heart! No cancellation allowed!' / 【ハルカ部長のワンポイント指導】『お互いに合意ね！「将来ずっと一緒にいる」っていう契約に対する合意は、すでに私の心の中で完璧に成立してるんだからね！一方的な破棄は絶対に認めないわ！』",
    "exampleJa": "両国は、新しい貿易協定の内容について正式に_______しました。",
    "exampleEn": "The two countries formally agreed on the contents of the new trade agreement.",
    "demoQuestions": [
      {
        "question": "離婚の条件について、夫婦間で_______に達することができました。",
        "choices": ["合意", "心配", "予定", "解決"],
        "answers": ["合意"],
        "explanation": {
          "ja": "双方の意思が一致する「合意（に達する）」が正解です。ハルカ部長：『合意に達する！でも、私との「離婚の合意」なんて絶対に生涯かけて達することはあり得ないからね！一生添い遂げなさい！』",
          "en": "Since it represents the alignment of both sides' intentions, 'agreement/consent' (gōi) is correct. Haruka: 'Reaching agreement! But you know, reaching any \"agreement to divorce\" with me is something that can absolutely never happen in your lifetime! Accompany me forever!'"
        }
      },
      {
        "question": "双方の_______の上で、契約書にサインと印鑑を押しました。",
        "choices": ["合意", "計画", "準備", "説明"],
        "answers": ["合意"],
        "explanation": {
          "ja": "合意に基づいた契約を示す「（双方の）合意（の上で）」が適切です。ハルカ部長：『合意の上でのサイン！よし、じゃあこの「ハルカへの永久忠誠誓約書」にも、合意の上で今すぐ印鑑を押しなさい！』",
          "en": "'Agreement/consent' (gōi) representing contracts based on consensus is appropriate. Haruka: 'Signing based on mutual consent! Good, then press your stamp on this \"Oath of Permanent Loyalty to Haruka\" with full consent right now too!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "配属": {
    "word": "配属",
    "reading": "はいぞく (haizoku)",
    "meaning": "assignment (to a department); posting; placement",
    "level": "N3",
    "nuance": "Refers to being assigned or posted to a specific department, section, or post in a company. Can be used with する as a verb (配属する). ⚠️ Haruka's Voice Column: 'Being posted to my department is the single greatest fortune of your entire life! Be eternally grateful to the HR department! ...っ, N-Not because I wanted you here!' / 【ハルカ部長のワンポイント指導】『我が企画部に配属されたこと、あんたの人生最大最高の幸運だと思いなさいよね！人事部の人たちに一生感謝するのよ！...っ、べ、別にあんたが来てくれて嬉しいわけじゃないんだから！』",
    "exampleJa": "厳しい研修を終え、新入社員たちはそれぞれの部署へ_______されました。",
    "exampleEn": "Having completed the strict training, the new employees were assigned to their respective departments.",
    "demoQuestions": [
      {
        "question": "彼は念願だった海外事業部に_______になり、とても喜んでいました。",
        "choices": ["配属", "予定", "結果", "関係"],
        "answers": ["配属"],
        "explanation": {
          "ja": "特定の部署に人員が割り当てられる「配属（になり）」が正解です。ハルカ部長：『海外事業部への配属？ダメよ！あんたの生涯の配属先は、私の直轄部隊「ハルカ付き」のみだからね！』",
          "en": "Since it represents personnel being allocated to a specific department, 'assignment' (haizoku) is correct. Haruka: 'Assignment to the overseas division? No way! Your lifelong assignment is strictly my direct unit, \"attached to Haruka\"!'"
        }
      },
      {
        "question": "新しい部署への_______が決まり、引っ越しの準備を始めました。",
        "choices": ["配属", "計画", "準備", "説明"],
        "answers": ["配属"],
        "explanation": {
          "ja": "勤務地や部署の決定を指す「配属（が決まり）」が適切です。ハルカ部長：『新しい配属先！大丈夫、私が人事権を使って、あんたを一生私の目の届く場所に配属し続けるから、安心していいわよ！』",
          "en": "'Assignment/posting' (haizoku) representing the determination of work location or department is appropriate. Haruka: 'New assignment! Don't worry, using my personnel rights, I will keep assigning you strictly to a place within my sight for life, so you can feel safe!' "
        }
      }
    ],
    "color": "#d35400"
  },
  "出勤": {
    "word": "出勤",
    "reading": "しゅっきん (shukkin)",
    "meaning": "attendance at work; going to work",
    "level": "N3",
    "nuance": "Refers to going to work, attending the office, or starting one's shift. Can be used with する as a verb (出勤する). Contrast with 欠勤 (absence) or 退勤 (leaving work). ⚠️ Haruka's Voice Column: 'Arriving early at the office to see my face is the most basic etiquette for a subordinate! Make sure you are always at your desk before me! ...っ, I-It's just to check the morning schedule!' / 【ハルカ部長のワンポイント指導】『毎朝一番に出勤して私の顔を見る！それが私の優秀な部下としての基本マナーよ！私より遅れて出勤するなんて100年早いわ！...っ、ただの業務開始の規律よ！』",
    "exampleJa": "台風の影響で電車が遅れたため、多くの社員が_______できませんでした。",
    "exampleEn": "Because the train was delayed due to the typhoon, many employees could not go to work.",
    "demoQuestions": [
      {
        "question": "彼は毎朝満員電車に乗って、8時半にはオフィスに_______しています。",
        "choices": ["出勤", "予定", "結果", "関係"],
        "answers": ["出勤"],
        "explanation": {
          "ja": "仕事のために会社に行く行為「出勤（しています）」が正解です。ハルカ部長：『毎朝出勤！えらいわ！出勤したら、朝一番に「部長、今日も美しいですね」って私に挨拶しなさいよね！』",
          "en": "Since it means going to the office for work, 'going to work' (shukkin) is correct. Haruka: 'Going to work every morning! Admirable! Once you arrive at work, greet me first thing in the morning by saying \"Manager, you look beautiful today too\", okay?!'"
        }
      },
      {
        "question": "今月の_______日数を計算し、給与明細を確認しました。",
        "choices": ["出勤", "計画", "準備", "説明"],
        "answers": ["出勤"],
        "explanation": {
          "ja": "会社で働いた稼働日数を示す「出勤（日数）」が適切です。ハルカ部長：『出勤日数！あんたが有給で休んだ日は、私の「胸の切なさ（寂しさ）」が激増するから、極力皆勤賞を目指しなさい！』",
          "en": "'Attendance' (shukkin) representing the active working days at the company is appropriate. Haruka: 'Attendance days! On the days you are absent on paid leave, my \"chest's sadness (loneliness)\" increases drastically, so strive for perfect attendance as much as possible!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "退勤": {
    "word": "退勤",
    "reading": "たいきん (taikin)",
    "meaning": "leaving work; clocking out",
    "level": "N3",
    "nuance": "Refers to leaving the office, finishing one's shift, or clocking out of work. Can be used with する as a verb (退勤する). Contrast with 出勤 (going to work). ⚠️ Haruka's Voice Column: 'Clocking out already? ...っ, D-Don't go thinking I timed my departure just to walk home with you! Our schedules just happened to align perfectly! Don't look at me like that!' / 【ハルカ部長のワンポイント指導】『もう退勤時間ね！...っ、べ、別にあんたと一緒に帰りたいからって、わざわざ退勤時間を合わせて待ってたわけじゃないんだからね！たまたまぴったり重なっただけよ！』",
    "exampleJa": "定時になったので、タイムカードを押して_______しました。",
    "exampleEn": "Since it reached the regular time, I punched the time card and left work.",
    "demoQuestions": [
      {
        "question": "残業がない日は、18時きっかりに_______するようにしています。",
        "choices": ["退勤", "心配", "予定", "関係"],
        "answers": ["退勤"],
        "explanation": {
          "ja": "業務を終えて会社を出る行為「退勤（する）」が正解です。ハルカ部長：『定時退勤！完璧ね！じゃあ、そのまま私の「プライベートの残業（おうちデート）」へ直行出勤よ！』",
          "en": "Since it refers to exiting the office after finishing work, 'leaving work/clocking out' (taikin) is correct. Haruka: 'Leaving work on time! Perfect! In that case, go straight to report for duty at my \"private overtime (home date)\"!'"
        }
      },
      {
        "question": "システムにログインして、毎日の出退勤の_______を入力しています。",
        "choices": ["時間", "計画", "準備", "説明"],
        "answers": ["時間"],
        "explanation": {
          "ja": "出勤・退勤の時刻を指す「出退勤の時間（時刻）」が適切です。ハルカ部長：『出退勤時間！あんたが私とバイバイして退勤した時間から、私の「あんた不足」の禁断症状が始まるんだからね…』",
          "en": "'Time' (jikan) indicating the hours of starting and leaving work is appropriate. Haruka: 'Attendance time! From the exact time you say bye-bye to me and clock out, my withdrawal symptom of \"you-insufficiency\" triggers, you know...'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "休暇": {
    "word": "休暇",
    "reading": "きゅうか (kyūka)",
    "meaning": "holiday; vacation; day off; leave",
    "level": "N3",
    "nuance": "Refers to a planned holiday, vacation, day off, or leave from work/school. Often used as 有給休暇 (paid leave) or 休暇を取る (to take a vacation). ⚠️ Haruka's Voice Column: 'Taking a paid leave? ...If you are going to take a vacation, you must spend it entirely on a special date with me! No spending it slacking off at home alone!' / 【ハルカ部長のワンポイント指導】『有給休暇の取得ね！でもね、もし休暇を取るなら、当然その貴重な丸一日を私との特別デート（強制）に充てなさいよね！家で一人でダラダラ過ごすなんて許さないわよ！』",
    "exampleJa": "夏の長期_______を利用して、家族で北海道旅行に行きました。",
    "exampleEn": "Utilizing the long summer vacation, I went on a trip to Hokkaido with my family.",
    "demoQuestions": [
      {
        "question": "リフレッシュするために、来週の金曜日に有給_______を取得しました。",
        "choices": ["休暇", "予定", "結果", "関係"],
        "answers": ["休暇"],
        "explanation": {
          "ja": "仕事を休んでリフレッシュする制度「有給休暇（休暇）」が正解です。ハルカ部長：『有給休暇！よし、私もその日に合わせて有給休暇を取得したから、朝8時に私のマンションの下に集合ね！』",
          "en": "Since it represents the system of taking days off from work to refresh, 'vacation/leave' (kyūka) is correct. Haruka: 'Paid leave! Excellent, I also took my paid leave to match your day, so meet up under my apartment at 8:00 AM!'"
        }
      },
      {
        "question": "彼は年末年始の_______を楽しみに、過酷な仕事を乗り切っています。",
        "choices": ["休暇", "計画", "準備", "説明"],
        "answers": ["休暇"],
        "explanation": {
          "ja": "一定期間の連続した休み「（年末年始の）休暇」が入ります。ハルカ部長：『年末年始の休暇！そうね、お正月の三が日は私の実家に挨拶に来て、私の「公認のフィアンセ」として過ごしなさい！』",
          "en": "'Holiday/vacation' (kyūka) which means consecutive days off during specific seasons is used. Haruka: 'New Year's holiday! Exactly, during the first three days of the New Year, come greet my parents at my family home and spend it as my \"officially recognized fiance\"!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "面接": {
    "word": "面接",
    "reading": "めんせつ (mensetsu)",
    "meaning": "interview (job/school)",
    "level": "N3",
    "nuance": "Refers to a face-to-face interview for employment, school admission, or exams. Often used as 面接試験 (interview exam) or 面接を受ける (to undergo an interview). ⚠️ Haruka's Voice Column: 'This is my private face-to-face interview with you! \"How deeply do you love Haruka-bucho?\" Answer this question instantly with 100% honesty! No rehearsed answers allowed!' / 【ハルカ部長のワンポイント指導】『私との特別個別面接よ！「あんたはハルカ部長のことをどれくらい愛していますか？」嘘偽りなく、この面接で真っ直ぐ私の目を見て答えなさい！定型文の回答なんて不合格よ！』",
    "exampleJa": "来週の月曜日、志望している会社の就職_______を受けることになっています。",
    "exampleEn": "Next Monday, I am scheduled to undergo a job interview for the company I am aiming for.",
    "demoQuestions": [
      {
        "question": "_______官の鋭い質問に対して、緊張しながらもハキハキと答えました。",
        "choices": ["面接", "心配", "予定", "解決"],
        "answers": ["面接"],
        "explanation": {
          "ja": "対面で試験や選考を行う立場の人「面接（官）」が正解です。ハルカ部長：『面接官！私が主面接官よ！私の「これからもずっと私の側にいる？」っていう質問に、大きな声で「はい！」と答えなさい！』",
          "en": "Since it represents the person conducting face-to-face examination and selection, 'interviewer' (mensetsu-kan) is correct. Haruka: 'Interviewer! I am the chief interviewer! Answer \"Yes!\" in a loud voice to my question: \"Will you continue staying by my side forever?\"!'"
        }
      },
      {
        "question": "書類選考を通過した人だけが、次の_______に進むことができます。",
        "choices": ["面接", "計画", "準備", "説明"],
        "answers": ["面接"],
        "explanation": {
          "ja": "次の選考ステップである対話「面接（に進む）」が入ります。ハルカ部長：『面接ステップね！あんたは書類選考（私の直感）で即時一発合格だったから、早く私のプライベート面接室（ハート）に来なさい！』",
          "en": "'Interview' (mensetsu) which represents the next face-to-face selection step is appropriate. Haruka: 'Interview step! Since you instantly passed the document screening (my intuition) on the spot, come to my private interview room (heart) quickly!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "研修": {
    "word": "研修",
    "reading": "けんしゅう (kenshū)",
    "meaning": "training; study; in-service training",
    "level": "N3",
    "nuance": "Refers to training, in-service training, or educational study programs for employees or professionals. Often used as 社員研修 (employee training) or 研修を受ける (to undergo training). ⚠️ Haruka's Voice Column: 'My ultimate tsundere training program is starting! Put your whole heart and soul into studying, and become my absolute perfect ideal man! No sleeping during my lectures!' / 【ハルカ部長のワンポイント指導】『私による極上ツンデレ研修プログラムの開始よ！全身全霊で学んで、早く私の自慢の「理想の男性（部下）」になりなさい！研修中のよそ見や居眠りは絶対処罰だからね！』",
    "exampleJa": "入社したばかりの新入社員は、ビジネスマナーの_______を受ける必要があります。",
    "exampleEn": "New employees who have just joined the company need to undergo training in business etiquette.",
    "demoQuestions": [
      {
        "question": "来月から始まる管理職_______のカリキュラムを現在作成しています。",
        "choices": ["研修", "予定", "結果", "関係"],
        "answers": ["研修"],
        "explanation": {
          "ja": "職務能力向上のための実務講習「（管理職）研修」が正解です。ハルカ部長：『管理職研修！将来あんたが私の旦那（管理職）になったときのために、今から夫としてのマナー研修も並行して実施よ！』",
          "en": "Since it represents practical training to improve occupational abilities, 'training' (kenshū) is correct. Haruka: 'Manager training! For when you become my husband (manager) in the future, let's execute husband etiquette training in parallel starting right now!' "
        }
      },
      {
        "question": "このセミナーでは、実践的なマーケティングの技術を_______できます。",
        "choices": ["研修", "計画", "準備", "説明"],
        "answers": ["説明"],
        "explanation": {
          "ja": "セミナーの講師が仕組みを解説・講義する文脈のため「説明」が入ります。ハルカ部長：『技術の説明！でもね、私のあんたへの溢れんばかりの恋心の仕組みについては、説明不要でハートで感じなさい！』",
          "en": "'Explain' (setsumei) is appropriate since the seminar lecturer instructs or details the mechanism. Haruka: 'Explaining technology! But you know, regarding the mechanism of my overflowing romantic feelings for you, explanation is unnecessary—feel it with your heart!' "
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 19 (13 WORDS - SESSION 10 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P19)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 10 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
