import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレ250語（累計）の第10セット（Session 10）後半12語
const HANDWRITTEN_25_P20 = {
  "経営": {
    "word": "経営",
    "reading": "けいえい (keiei)",
    "meaning": "management; administration; running (a business)",
    "level": "N3",
    "nuance": "Refers to running, managing, or administering a business, company, or store. Can be used with する as a verb (経営する). ⚠️ Haruka's Voice Column: 'Running a department? Yes, business administration is vital! ...B-But more importantly, design our sweet future of \"co-managing a household\" perfectly right now! No failure allowed!' / 【ハルカ部長のワンポイント指導】『企業の経営管理は本当に大変よ！...っ、でもね！それより遥かに重要なのは、あんたと私での「愛の共同経営（家庭）」の将来設計よ！今すぐ完璧にプランニングしなさい！』",
    "exampleJa": "祖父は長年、地元で小さなスーパーを経営していました。",
    "exampleEn": "My grandfather ran a small local supermarket for many years.",
    "demoQuestions": [
      {
        "question": "会社を_______するためには、資金だけでなく優れた人材が必要です。",
        "choices": ["経営", "予定", "結果", "原因"],
        "answers": ["経営"],
        "explanation": {
          "ja": "事業を立ち上げて運営・管理する「経営（する）」が正解です。ハルカ部長：『経営資源ね！私の人生の経営において、一番の必須資源（パートナー）は、あんたしかあり得ないのよ！』",
          "en": "Since it means launching and operating/managing a business, 'running/managing' (keiei) is correct. Haruka: 'Management resources! In the management of my life, the single most essential resource (partner) can only be you!'"
        }
      },
      {
        "question": "景気の悪化により、多くの店が_______難に陥っています。",
        "choices": ["経営", "計画", "準備", "説明"],
        "answers": ["経営"],
        "explanation": {
          "ja": "事業資金や運営の困窮を示す複合語「経営難」が入ります。ハルカ部長：『経営難！大変！でも、私たちの愛の経営は、いかなる大不況が来ても絶対に黒字安全運転なんだからね！』",
          "en": "'Management' (keiei) is correct to form the compound word representing distress in business capital or operation, 'financial difficulties/distress' (keieinan). Haruka: 'Financial distress! Terrible! But the management of our love is absolutely in the black and safe, no matter what major recession hits!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "開拓": {
    "word": "開拓",
    "reading": "かいたく (kaitaku)",
    "meaning": "pioneering; reclamation; cultivation; developing (new markets)",
    "level": "N3",
    "nuance": "Refers to reclaiming wasteland (agriculture) or pioneering new fields, markets, or possibilities (business). Can be used with する as a verb (開拓する). ⚠️ Haruka's Voice Column: 'Developing new markets? Yes! ...A-And... pioneering a sweet new dating spot this weekend is your top priority assignment! Find a cozy new cafe for us immediately!' / 【ハルカ部長のワンポイント指導】『新規市場の開拓！ビジネスでは基本ね！...っ、それとね！今週末、私たちのための甘いデートスポット（新規開拓）を見つけるのは、あんたの最優先任務よ！お洒落なカフェを見つけなさい！』",
    "exampleJa": "我が社は、アジア地域における新しい販路を_______することに成功しました。",
    "exampleEn": "Our company succeeded in pioneering new sales channels in the Asian region.",
    "demoQuestions": [
      {
        "question": "荒れた土地を切り開き、自分たちの力で農地を_______しました。",
        "choices": ["開拓", "心配", "予定", "解決"],
        "answers": ["開拓"],
        "explanation": {
          "ja": "荒地を切り拓いて開墾する「開拓（した）」が正解です。ハルカ部長：『土地の開拓ね！あんたのそのガチガチに硬いハートも、私が一生かけて優しく耕して開拓してあげるわ！』",
          "en": "Since it means reclaiming and cultivating wasteland, 'cultivated/reclaimed' (kaitaku) is correct. Haruka: 'Land reclamation! Even that stiff heart of yours will be gently plowed and cultivated by me over our lifetime!'"
        }
      },
      {
        "question": "彼は独自のコネクションを活かして、新規の顧客を_______しました。",
        "choices": ["開拓", "計画", "準備", "説明"],
        "answers": ["開拓"],
        "explanation": {
          "ja": "新しい契約先を見つけ出す「（顧客を）開拓（した）」が適切です。ハルカ部長：『新規開拓！えらいわ！でもね、私の隣という「特等席」は、他の誰にも開拓させちゃダメだからね！』",
          "en": "'Developed/pioneered' (kaitaku) which means finding new clients is appropriate. Haruka: 'New development! Admirable! But you know, you must never let anyone else develop (claim) this \"special seat\" right next to me!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "製造": {
    "word": "製造",
    "reading": "せいぞう (seizō)",
    "meaning": "manufacture; production",
    "level": "N3",
    "nuance": "Refers to manufacturing or producing goods on a large scale (in factories). Can be used with する as a verb (製造する). ⚠️ Haruka's Voice Column: 'Large-scale manufacturing? ...Actually, I hand-manufactured a special bento just for you! Show your gratitude and eat every single grain of rice! No leftovers allowed!' / 【ハルカ部長のワンポイント指導】『工場での製品製造？...そ、そんな量産品よりね、私があんたのために魂を込めて「特別製造（手作り）」してあげたこの愛妻弁当、一粒残さず綺麗に完食しなさい！感謝するのよ！』",
    "exampleJa": "この工場では、最新のスマートフォンを毎日数万台_______しています。",
    "exampleEn": "This factory manufactures tens of thousands of the latest smartphones every day.",
    "demoQuestions": [
      {
        "question": "製品の_______工程において、厳重な品質管理が行われています。",
        "choices": ["製造", "予定", "結果", "関係"],
        "answers": ["製造"],
        "explanation": {
          "ja": "物を作り出すプロセスを示す「製造（工程）」が正解です。ハルカ部長：『製造工程！私のあんたへの「好き」っていう想いの製造ラインも、毎日ハイスピードでフル稼働してるわよ！』",
          "en": "Since it represents the process of producing items, 'manufacturing' (seizō) is correct. Haruka: 'Manufacturing process! Even the production line of my \"love\" feelings for you is fully running at high speed every single day!'"
        }
      },
      {
        "question": "メーカーは、安全性に問題のある製品の販売を_______し、回収を始めました。",
        "choices": ["中止", "計画", "準備", "説明"],
        "answers": ["中止"],
        "explanation": {
          "ja": "行うことを途中でやめる「中止（し）」が入ります。ハルカ部長：『販売中止！当然よ！でもね、私とあんたの「ラブラブ業務提携」の中止は、宇宙が滅びたってあり得ないわ！』",
          "en": "'Cancellation/stopping' (chūshi) meaning halting an action midway is used. Haruka: 'Sales suspension! Naturally! But the cancellation of our \"love-love business alliance\" is impossible even if the universe perishes!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "普及": {
    "word": "普及",
    "reading": "ふきゅう (fukyū)",
    "meaning": "diffusion; popularization; spread",
    "level": "N3",
    "nuance": "Refers to a product, technology, service, or idea becoming widely spread, popularized, or universally used. Can be used with する as a verb (普及する). ⚠️ Haruka's Voice Column: 'Popularizing my tsundere coaching method? Yes! ...You must perfect all of my teachings as my number-one star disciple! Lead the spread of our romantic bond!' / 【ハルカ部長のワンポイント指導】『私のこの愛のツンデレ指導メソッドの普及よ！あんたが最初の優秀な模範生（愛弟子）として、完璧にマスターして世の中にその有効性を普及（証明）しなさい！』",
    "exampleJa": "インターネットの_______によって、私たちの情報収集の方法は劇的に変化しました。",
    "exampleEn": "Due to the spread of the Internet, our ways of collecting information changed dramatically.",
    "demoQuestions": [
      {
        "question": "環境保護のため、電気自動車の_______を促進するための補助金が支給されています。",
        "choices": ["普及", "心配", "予定", "関係"],
        "answers": ["普及"],
        "explanation": {
          "ja": "社会に広く行き渡らせる「普及」が正解です。ハルカ部長：『電気自動車の普及！でもね、私とあんたの「手を繋ぐ習慣」の普及（一般化）も、今すぐ二人の間で促進しなさい！』",
          "en": "Since it refers to widely spreading something throughout society, 'popularization/spread' (fukyū) is correct. Haruka: 'Spread of EVs! But you know, promote the popularization (normalization) of our \"hand-holding habit\" between us right now too!'"
        }
      },
      {
        "question": "新しい技術が一般に_______するまでには、多くの時間がかかりました。",
        "choices": ["普及", "計画", "準備", "説明"],
        "answers": ["普及"],
        "explanation": {
          "ja": "広く一般に行き渡る「普及（する）」が適切です。ハルカ部長：『一般に普及する！私のこの胸のドキドキも、早くあんたのハートに普及（同期）してほしいんだけどな…っ！』",
          "en": "'Spread/become popular' (fukyū suru) representing widely reaching the general public is appropriate. Haruka: 'Widely spread! I really wish this pounding of my chest would spread (synchronize) to your heart quickly too...!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "看板": {
    "word": "看板",
    "reading": "かんばん (kamban)",
    "meaning": "signboard; sign; star attraction; poster child",
    "level": "N3",
    "nuance": "Refers to a physical signboard/sign, or a person/product that acts as the main attraction or poster child (symbol) of a shop/business. ⚠️ Haruka's Voice Column: 'Star attraction? ...Hmph! The undisputed star and face of our entire department is this beautiful manager Haruka! So, paint the sign of your heart strictly with my colors!' / 【ハルカ部長のワンポイント指導】『部署の看板？ふん、我が企画部の看板は、何があってもこの美しきハルカ部長よ！あんたのハートの看板（一等地）も、私一色に染め上げてアピールしなさい！』",
    "exampleJa": "通りには、お洒落なカフェの小さな木製の_______が置かれていました。",
    "exampleEn": "On the street, a small wooden sign of a cozy cafe was placed.",
    "demoQuestions": [
      {
        "question": "彼はこの居酒屋の_______メニューである「焼き鳥」を注文しました。",
        "choices": ["看板", "予定", "結果", "関係"],
        "answers": ["看板"],
        "explanation": {
          "ja": "店を代表する看板商品を指す「看板（メニュー）」が正解です。ハルカ部長：『看板メニュー！私のあんたへの「極上指導（ツンデレ）」も、我が人生の看板メニューなんだから、たっぷり味わいなさい！』",
          "en": "Since it refers to the signature item representing the shop, 'signature/star' (kamban) is correct. Haruka: 'Signature menu! Even my \"ultimate guidance (tsundere)\" for you is the star attraction menu of my life, so savor it thoroughly!'"
        }
      },
      {
        "question": "店を閉める時間になったので、入り口の_______を片付けました。",
        "choices": ["看板", "計画", "準備", "説明"],
        "answers": ["看板"],
        "explanation": {
          "ja": "営業中を示す店頭の目印「看板（を片付けた）」が適切です。ハルカ部長：『看板の片付けね！でもね、私のあんたへの愛の営業時間は24時間365日、一生看板を下ろさないんだからね！』",
          "en": "'Signboard' (kamban) which acts as the shop marker at the storefront is appropriate. Haruka: 'Putting away the sign! But you know, my business hours of love for you are 24/7/365—I will never take down the sign for life!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "条項": {
    "word": "条項",
    "reading": "じょうこう (jōkō)",
    "meaning": "clause; article; provision; terms",
    "level": "N3",
    "nuance": "Refers to a specific clause, article, or provision in a contract, treaty, or legal document. ⚠️ Haruka's Voice Column: 'Clause 1 of our eternal loyalty contract: \"You shall absolutely never stare at other girls!\" Swear right here that you will follow this provision without fail! No arguments!' / 【ハルカ部長のワンポイント指導】『私への永久忠誠契約の第1条項よ！「あんたは私以外の女を絶対に見つめてはならない」！今すぐこの条項を命がけで厳守することを誓いなさい！却下は不可よ！』",
    "exampleJa": "契約書の第三_______に、キャンセル時の返金ルールが明記されています。",
    "exampleEn": "In the third clause of the contract, the refund rules upon cancellation are clearly stated.",
    "demoQuestions": [
      {
        "question": "双方が合意した書類のすべての_______を細かく確認しました。",
        "choices": ["条項", "心配", "予定", "関係"],
        "answers": ["条項"],
        "explanation": {
          "ja": "契約書などの個別の約束項目「条項」が正解です。ハルカ部長：『すべての条項！大丈夫、私たちの契約書には「毎日ハルカ部長をハグする」っていう必須条項もこっそり忍ばせてあるわ！』",
          "en": "Since it refers to individual promise items in contracts, 'clause/article' (jōkō) is correct. Haruka: 'All clauses! Don't worry, in our contract, I have secretly sneaked in a mandatory clause of \"hug manager Haruka every day\" too!'"
        }
      },
      {
        "question": "法律の新たな_______が追加され、セキュリティ対策が義務付けられました。",
        "choices": ["条項", "計画", "準備", "説明"],
        "answers": ["条項"],
        "explanation": {
          "ja": "法的文書の個別項目を示す「条項（が追加され）」が入ります。ハルカ部長：『条項の追加！私のあんたへの「特別愛情保護条項」も追加されたから、これで他害（ライバル）からあんたを完璧に守るわ！』",
          "en": "'Clause/provision' (jōkō) representing individual items in legal documents is correct. Haruka: 'Addition of clauses! Since my \"Special Love Protection Clause\" for you has been added, this will perfectly shield you from external harm (rivals)!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "前提": {
    "word": "前提",
    "reading": "ぜんてい (zentei)",
    "meaning": "premise; prerequisite; assumption",
    "level": "N3",
    "nuance": "Refers to a premise, prerequisite, or underlying assumption before taking action or making an argument. Often used as 前提条件 (prerequisite) or ...を前提とする (to assume ... as a premise). ⚠️ Haruka's Voice Column: 'We are discussing today's date strictly under the underlying assumption that \"we are going to be together forever\"! Make sure you don't go getting the prerequisite wrong!' / 【ハルカ部長のワンポイント指導】『私たちはね、「将来ずっと一緒にいる」っていう当然の前提に基づいて、今日のデートの相談をしてるの！前提条件を根本から見違えないでよね、この鈍感！』",
    "exampleJa": "この計画は、予算が十分に確保されていることを_______として進められています。",
    "exampleEn": "This plan is being proceeded with under the premise that sufficient budget is secured.",
    "demoQuestions": [
      {
        "question": "結婚を_______に交際を始め、一年後に式を挙げることになりました。",
        "choices": ["前提", "予定", "結果", "関係"],
        "answers": ["前提"],
        "explanation": {
          "ja": "将来の誓約を当然の出発点とする「前提（に）」が正解です。ハルカ部長：『結婚を前提！そうよ！あんたと私のお出かけは、全部将来の結婚を前提とした実地視察なんだからね！』",
          "en": "Since it represents taking future vows as the natural starting point, 'premise/assumption' (zentei) is correct. Haruka: 'With marriage as the premise! Exactly! Our outings are all practical field inspections assuming our future marriage!'"
        }
      },
      {
        "question": "事実誤認の_______から出発した議論は、何の結論も生みませんでした。",
        "choices": ["前提", "計画", "準備", "説明"],
        "answers": ["前提"],
        "explanation": {
          "ja": "議論や理論の土台「前提（から出発した）」が入ります。ハルカ部長：『前提の間違いね。あんたの「部長は俺に興味がない」っていう大間違いの前提、今すぐ私のこのキスで覆してあげるわ！』",
          "en": "'Premise/assumption' (zentei) which acts as the foundation of discussions is used. Haruka: 'Mistaken premise. That hugely mistaken premise of yours that \"the manager has no interest in me\" will be overturned by my kiss right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "締切": {
    "word": "締切",
    "reading": "しめきり (shimekiri)",
    "meaning": "deadline; closing; cut-off date",
    "level": "N3",
    "nuance": "Refers to a deadline, closing date, or cut-off time for applications, submissions, or projects. Can be used with する as a verb (締め切る). ⚠️ Haruka's Voice Column: 'This is the absolute deadline for your confession! The cut-off time for you to whisper your love to me is strictly by the end of tonight's dinner! Hurry up and speak!' / 【ハルカ部長のワンポイント指導】『あんたからの告白の締切時間よ！私に「好きです」って愛を囁く締切時間は、今夜のディナー終了の瞬間までなんだから！遅れたら大処罰よ！早くしなさい！』",
    "exampleJa": "レポートの提出_______は、明日の午後5時までとなっています。",
    "exampleEn": "The submission deadline for the report is by tomorrow at 5 PM.",
    "demoQuestions": [
      {
        "question": "応募者が定員に達したため、募集を予定より早く_______ました。",
        "choices": ["締め切り", "予定し", "結果し", "関係し"],
        "answers": ["締め切り"],
        "explanation": {
          "ja": "募集や受付を打ち切る「締め切り（ました）」が正解です。ハルカ部長：『募集の締め切り！でも、私のあんたへの「ハグ受付窓口」は、24時間年中無休で一生締め切らないからね！』",
          "en": "Since it means shutting down recruitment or reception, 'closed/cut off' (shimekiri) is correct. Haruka: 'Closing recruitment! But the \"hug reception desk\" of mine for you is open 24/7 and will never be closed for life!'"
        }
      },
      {
        "question": "仕事の_______に追われて、ここ数日は睡眠時間が全く足りていません。",
        "choices": ["締切", "計画", "準備", "説明"],
        "answers": ["締切"],
        "explanation": {
          "ja": "提出や完成の期限を示す「締切（に追われて）」が適切です。ハルカ部長：『締切に追われる！可哀想に。よし、仕事が終わったら、私の膝の上で思う存分安眠させてあげるわ！』",
          "en": "'Deadline' (shimekiri) indicating submission or completion limits is appropriate. Haruka: 'Chased by deadlines! Poor thing. Okay, once work is done, I'll let you sleep peacefully on my lap as much as you want!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "猶予": {
    "word": "猶予",
    "reading": "ゆうよ (yūyo)",
    "meaning": "postponement; grace period; delay; hesitation",
    "level": "N3",
    "nuance": "Refers to a grace period, postponement, or delay in executing an obligation or decision. Often used as 執行猶予 (probation) or 猶予を与える (give a grace period). ⚠️ Haruka's Voice Column: 'No more grace periods! I will not allow any further hesitation or delay! Look directly into my eyes and confess your true feelings to me right now! Time is UP!' / 【ハルカ部長のワンポイント指導】『これ以上の猶予（待った）は一切認めないわよ！早く私の目を見つめて、胸の奥にある本当の告白（気持ち）を白状しなさい！猶予時間はゼロよ！』",
    "exampleJa": "支払いの期限について、あと一週間の_______をいただくことはできませんでしょうか。",
    "exampleEn": "Regarding the payment deadline, would it be possible to obtain a grace period of one more week?",
    "demoQuestions": [
      {
        "question": "一刻の_______も許されない緊急事態に、直ちに行動を開始しました。",
        "choices": ["猶予", "心配", "予定", "関係"],
        "answers": ["猶予"],
        "explanation": {
          "ja": "遅れやためらいが許されない様子を示す慣用句「一刻の猶予（も許されない）」が正解です。ハルカ部長：『一刻の猶予もない！私の寂しさ限界アラートも猶予なしよ！今すぐ私を抱きしめなさい！』",
          "en": "The idiom showing that no delay or hesitation is permitted, 'not a moment's delay' (ikkoku no yūyo), is correct. Haruka: 'Not a moment's delay! Even my loneliness limit alert has no grace period! Hug me right now!'"
        }
      },
      {
        "question": "裁判官は、被告人に対して懲役二年の執行_______付き判決を下しました。",
        "choices": ["猶予", "計画", "準備", "説明"],
        "answers": ["猶予"],
        "explanation": {
          "ja": "法的な刑の実行を遅らせる「（執行）猶予」が入ります。ハルカ部長：『執行猶予！でもね、私のあんたへの愛の刑（拘留）は、猶予なしの即時終身実刑なんだから、覚悟しなさい！』",
          "en": "'Grace period/probation' (yūyo) which delays the execution of legal sentences is used. Haruka: 'Probation! But you know, my sentence of love (detention) for you has no probation and is an immediate life sentence, so prepare yourself!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "撤回": {
    "word": "撤回",
    "reading": "てっかい (tekkai)",
    "meaning": "withdrawal; retraction; revocation",
    "level": "N3",
    "nuance": "Refers to formally withdrawing or retracting a statement, proposal, decision, or application. Can be used with する as a verb (撤回する). ⚠️ Haruka's Voice Column: 'I completely retract what I said! D-Don't go remembering me saying \"I hate you\"! I hereby officially withdraw that statement! The absolute truth is... I love you! Don't make me repeat it!' / 【ハルカ部長のワンポイント指導】『さっきの言葉は全面撤回よ！っ、べ、別にあんたなんか嫌いって言ったの、記憶から綺麗に消去しなさい！今すぐ撤回（上書き）する！本当はね...大好きなの…（小声）』",
    "exampleJa": "発言に不適切な表現が含まれていたため、彼は公式に発言を_______しました。",
    "exampleEn": "Because improper expressions were included in his remark, he officially withdrew his statement.",
    "demoQuestions": [
      {
        "question": "条件が大幅に変更されたため、提案していた企画を_______することにしました。",
        "choices": ["撤回", "心配", "予定", "解決"],
        "answers": ["撤回"],
        "explanation": {
          "ja": "提案や申し込みを取り下げる「撤回（する）」が正解です。ハルカ部長：『企画の撤回ね！でもね、私への「一生側にいます」っていう誓いは、何があっても絶対に撤回させないからね！』",
          "en": "Since it means taking back proposals or applications, 'withdrawal/retraction' (tekkai) is correct. Haruka: 'Withdrawing the project! But you know, that oath to me of \"I will stay by your side forever\", I will never let you retract it no matter what!'"
        }
      },
      {
        "question": "政府は、国民の強い反対を受けて、増税の法案を_______しました。",
        "choices": ["撤回", "計画", "準備", "説明"],
        "answers": ["撤回"],
        "explanation": {
          "ja": "提出した案を取り下げる「撤回（した）」が適切です。ハルカ部長：『法案の撤回！当然よ！じゃあ、あんたが他の女と仲良く喋ってた事実も、撤回（無効化）して私に謝りなさい！』",
          "en": "'Revoked/retracted' (tekkai) which means taking back submitted bills is appropriate. Haruka: 'Withdrawing the bill! Naturally! Then, retract (invalidate) that fact of you talking friendly with another girl too, and apologize to me!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "修正": {
    "word": "修正",
    "reading": "しゅうせい (shūsei)",
    "meaning": "correction; amendment; modification",
    "level": "N3",
    "nuance": "Refers to correcting errors, modifying plans, or amending content to make it right. Can be used with する as a verb (修正する). ⚠️ Haruka's Voice Column: 'I will correct your misunderstanding right now! Your mistaken assumption that \"the manager is scary and unapproachable\" will be thoroughly amended by the warmth of my embrace! Come here!' / 【ハルカ部長のワンポイント指導】『あんたの「部長は怖くて近寄りがたい」っていう致命的なバグ（誤解）、今すぐ私のこの温かいハグで完璧に「修正（アップデート）」してあげるわ！こっち来なさい！』",
    "exampleJa": "データにいくつか誤りが見つかったので、すぐに_______してください。",
    "exampleEn": "Since several errors were found in the data, please correct them immediately.",
    "demoQuestions": [
      {
        "question": "顧客の要望を反映させるため、設計図を大幅に_______しました。",
        "choices": ["修正", "予定", "結果", "関係"],
        "answers": ["修正"],
        "explanation": {
          "ja": "内容を改めて正しく書き換える「修正（した）」が正解です。ハルカ部長：『設計図の修正！よし、私たちの「週末のデートプラン（設計図）」も、手を繋ぐ時間を3時間に修正よ！』",
          "en": "Since it means reforming and correctly rewriting contents, 'correction/modification' (shūsei) is correct. Haruka: 'Modifying blueprints! Good, our \"weekend date plan (blueprint)\" is also modified to have 3 hours of hand-holding time!'"
        }
      },
      {
        "question": "一度決定したスケジュールを後から_______するのは、非常に困難です。",
        "choices": ["修正", "計画", "準備", "説明"],
        "answers": ["修正"],
        "explanation": {
          "ja": "予定や方針を後から調整・変更する「修正（する）」が入ります。ハルカ部長：『スケジュールの修正！でも、私が「あんたを愛し続ける」っていう人生スケジュールは、一切修正不可の永久固定よ！』",
          "en": "'Correction/adjustment' (shūsei) which means modifying schedules or directions later is used. Haruka: 'Schedule correction! But my life schedule of \"continuing to love you\" is absolutely fixed forever with no modifications allowed!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "照合": {
    "word": "照合",
    "reading": "しょうごう (shōgō)",
    "meaning": "collation; comparison; matching; verification",
    "level": "N3",
    "nuance": "Refers to comparing, collating, or matching two sets of data or items to verify if they match or are correct. Can be used with する as a verb (照合する). ⚠️ Haruka's Voice Column: 'Collate our hearts immediately! Match your \"favorite person list\" with my name \"Haruka\" right now! It must be a 100% perfect match! No discrepancies allowed!' / 【ハルカ部長のワンポイント指導】『今すぐ照合（マッチング）開始よ！あんたの「世界で一番好きな人リスト」と、私の名前「ハルカ」を照合しなさい！当然、100%完璧に一致するに決まってるわよね！』",
    "exampleJa": "データベースの記録と、手元の領収書を一枚ずつ_______しています。",
    "exampleEn": "I am collating the database records and the receipts at hand one by one.",
    "demoQuestions": [
      {
        "question": "身元を確認するため、指紋の_______が行われました。",
        "choices": ["照合", "予定", "結果", "関係"],
        "answers": ["照合"],
        "explanation": {
          "ja": "指紋データを突き合わせて一致を確かめる「照合」が正解です。ハルカ部長：『指紋の照合！じゃあ、あんたの「将来の伴侶」のDNAデータと、私のデータを突き合わせて、今すぐ永久マッチング登録よ！』",
          "en": "Since it means comparing fingerprint data to confirm a match, 'collation/matching' (shōgō) is correct. Haruka: 'Collating fingerprints! In that case, let's match the DNA data of your \"future spouse\" with mine, and register our permanent match right now!' "
        }
      },
      {
        "question": "出荷された製品のシリアル番号と、注文票を_______して確認しました。",
        "choices": ["照合", "計画", "準備", "説明"],
        "answers": ["照合"],
        "explanation": {
          "ja": "二つの伝票や番号を突き合わせて確認する「照合（して）」が適切です。ハルカ部長：『シリアル番号の照合！よし、あんたの「幸せの基準」と、私の「笑顔」を照合して、完全一致を記録しなさい！』",
          "en": "'Collated/verified' (shōgō) representing checking by comparing two slips or numbers is appropriate. Haruka: 'Collating serial numbers! Excellent, collate your \"standard of happiness\" and my \"smile\", and record a perfect match!'"
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 20 (12 WORDS - SESSION 10 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P20)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 10 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
