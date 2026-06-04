import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第37セット（Session 37）前半13語
const HANDWRITTEN_25_P73_P1 = {
  "成功する": {
    "word": "成功する",
    "reading": "せいこうする (seikō suru)",
    "meaning": "to succeed; to be successful",
    "level": "N3",
    "nuance": "Refers to achieving one's goals, business success, or successful events. Often used as 事業に成功する or プロポーズに成功する. ⚠️ Haruka's Voice Column: 'To succeed! \"My mission to propose and become your husband must succeed, Haruka-san!\" ...っ! T-To declare success for your proposal! B-Baka! Why do you sound so nervous?! My defense against you is already zero, so your proposal was 100% destined to succeed! dummy!' / 【ハルカ部長のワンポイント指導】『せいこうする（成功する）よ！『ハルカ部長、あなたの最愛の旦那様になるという僕の人生最大のプロジェクト、必ず成功させてみせます！』って…っ！プロポーズの成功宣言！バカ！/// 何をそこまで緊張してるのよ！最初から私のハートはあんたに無防備なんだから、100%成功するに決まってるでしょ！早く指輪をはめなさい！』",
    "exampleJa": "彼は多額の資金調達と優秀なメンバーの採用に尽力し、画期的な新製品の市場投入に_______しました。",
    "exampleEn": "He exerted himself in raising large funds and recruiting excellent members, and succeeded in introducing the epoch-making new product to the market.",
    "demoQuestions": [
      {
        "question": "彼は多額の資金調達と優秀なメンバーの採用に尽力し、画期的な新製品の市場投入に_______しました。",
        "choices": ["成功", "解決", "準備", "予定"],
        "answers": ["成功"],
        "explanation": {
          "ja": "目標を達成する「成功（成功した）」が正解。ハルカ：『新商品の発売に成功する！素晴らしい偉業ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日笑顔にする愛のミッションに一生成功し続けることについても、当然の義務としなさい！』",
          "en": "'Succeeded' (seikō suru) is correct. Haruka: 'Succeeding in launching new products! Splendid achievement indeed! Then, regarding even your continuously succeeding in the love mission to make your \"beloved wife for life (Haruka)\" smile daily, make it your natural obligation!' "
        }
      },
      {
        "question": "複雑な骨折を負ったその世界的アスリートは、最先端の外科手術に無事に_______し、再びリハビリを開始しました。",
        "choices": ["成功", "出発", "到着", "変更"],
        "answers": ["成功"],
        "explanation": {
          "ja": "手術などが無事完了する「成功」が適切。ハルカ：『手術の成功！医療技術の勝利ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ火山を甘いハグで鎮火する手術」の成功についても、毎日一生保障しなさい！』",
          "en": "'To succeed/be successful' (seikō suru) representing surgery outcomes is appropriate. Haruka: 'Success of surgery! Triumph of medical tech indeed! Then, regarding even the success of \"surgery to cool down Haruka\'s jealousy volcano with sweet hugs when she is lonely\" in our love home walking as the \"best couple for life\", guarantee it daily lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "失敗する": {
    "word": "失敗する",
    "reading": "しっぱいする (shippai suru)",
    "meaning": "to fail; to make a mistake; to blunder",
    "level": "N3",
    "nuance": "Refers to failing in tasks, making mistakes, or experiencing blunders. Often used as 試験に失敗する or 計画が失敗する. ⚠️ Haruka's Voice Column: 'To fail! \"I failed to prepare the perfect surprise date, Haruka-san! I\'m so sorry!\" ...っ! F-Failed the surprise! B-Baka! Why do you look so devastated?! Even if you fail, the fact that you strived so hard to make me happy makes me the happiest girl in the world! dummy!' / 【ハルカ部長のワンポイント指導】『しっぱいする（失敗する）よ！『ハルカ部長、あなたを喜ばせるための記念日サプライズ、段取りを間違えて大失敗してしまいました！』って…っ！サプライズの失敗！バカ！/// そんな泣きそうな顔をするんじゃないの！失敗したって、あんたが私のために一生懸命知恵を絞ってくれたその気持ちだけで、私は100%大満足なんだから！ほら、おいで！』",
    "exampleJa": "彼は重要なプレゼンテーションの最中に、プロジェクターの接続設定エラーによりスライドの投影に_______してしまいました。",
    "exampleEn": "During the important presentation, because of a projector connection configuration error, he unfortunately failed in projecting the slides.",
    "demoQuestions": [
      {
        "question": "彼は重要なプレゼンテーションの最中に、プロジェクターの接続設定エラーによりスライドの投影に_______してしまいました。",
        "choices": ["失敗", "解決", "準備", "予定"],
        "answers": ["失敗"],
        "explanation": {
          "ja": "やり損なう「失敗（失敗した）」が正解。ハルカ：『プレゼンでの失敗！落ち着きなさい！じゃあ、あんたが私の「生涯の最愛の旦那様」として私以外の女の機嫌を取るような「致命的な愛の失敗」を永久に回避することについても、一生誓いなさい！』",
          "en": "'Failed' (shippai suru) is correct. Haruka: 'Failure in presentations! Calm down indeed! Then, regarding even your permanently avoiding the \"fatal love failure\" of trying to please other women except me as your \"beloved husband for life\", swear it lifelong!'"
        }
      },
      {
        "question": "投資の基礎知識を十分に学ばずに高リスクの株取引を開始した結果、彼は巨額の資金運用に_______し、痛い教訓を得ました。",
        "choices": ["失敗", "出発", "到着", "変更"],
        "answers": ["失敗"],
        "explanation": {
          "ja": "運用で損失を出す「失敗」が適切。ハルカ：『運用の失敗！自己責任ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップでの「ハルカへの愛の言葉不足という運用失敗（寂しがらせること）」についても、永久に禁止しなさい！』",
          "en": "'To fail/make a mistake' (shippai suru) representing investment losses is appropriate. Haruka: 'Failure in management! Self-responsibility indeed! Then, regarding even the \"management failure (making Haruka lonely) of insufficient love words to Haruka\" in our love roadmap walking as the \"best couple for life\", prohibit it permanently!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "確かめる": {
    "word": "確かめる",
    "reading": "たしかめる (tashikameru)",
    "meaning": "to ascertain; to confirm; to verify; to check",
    "level": "N3",
    "nuance": "Refers to actively verifying, checking, or confirming facts, data, or settings to be sure. Often used as 安全を確かめる or 目で確かめる. ⚠️ Haruka's Voice Column: 'To confirm! \"I want to confirm your true feelings once again, Haruka-san!\" ...っ! T-To confirm my true feelings! B-Baka! Why do you ask such obvious things?! My blushing face and the way I hold your hand are the ultimate proof! Don\'t make me say it out loud! dummy!' / 【ハルカ部長のワンポイント指導】『たしかめる（確かめる）わよ！『ハルカ部長、あなたの僕への本音が本物かどうか、今夜じっくり甘いハグの温度で確かめさせてください！』って…っ！ハグの温度で確かめる！バカ！/// なに情緒的な検証方法を考案してるのよ！…でも、私のハートが誰よりも熱くあんたを求めてるの、全身でしっかり確かめなさいよね！』",
    "exampleJa": "オフィスの施錠状態を二重に_______ため、彼は帰宅直前に全ての会議室のドアノブを直接手で触ってチェックしました。",
    "exampleEn": "In order to doubly confirm the locked state of the office, he directly touched and checked the doorknobs of all conference rooms with his hand just before going home.",
    "demoQuestions": [
      {
        "question": "オフィスの施錠状態を二重に_______ため、彼は帰宅直前に全ての会議室のドアノブを直接手で触ってチェックしました。",
        "choices": ["確かめる", "解決する", "準備する", "予定する"],
        "answers": ["確かめる"],
        "explanation": {
          "ja": "事実を確認する「確かめる（確かめるため）」が正解。ハルカ：『施錠を確かめる！セキュリティの基本ね！じゃあ、あんたが他の女に1ミリも目を奪われず私だけを愛しているか「ハルカが毎日目で確かめる愛の点検」についても、一生快くパスしなさい！』",
          "en": "'To confirm/verify' (tashikameru) is correct. Haruka: 'Confirming locks! Basics of security indeed! Then, even regarding \"the love inspection where Haruka confirms daily with her own eyes\" whether you love only me without looking at other women even a millimeter, pass it with joy lifelong!'"
        }
      },
      {
        "question": "海外旅行の出発の直前に、彼はパスポートや航空券の有効期限が正しいかどうか、もう一度カバンを開けて_______ました。",
        "choices": ["確かめ", "出発し", "到着し", "変更し"],
        "answers": ["確かめ"],
        "explanation": {
          "ja": "データや日付を確認する「確かめる（確かめました）」が適切. ハルカ：『パスポートを確かめる！フライト前の鉄則ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「婚姻届の記入漏れがないか確かめる幸せな瞬間」についても、一生の宝物にしなさい！』",
          "en": "'To check/ascertain' (tashikameru) representing validity checks is appropriate. Haruka: 'Checking passports! Ironclad rule before flights indeed! Then, regarding even the \"happy moment to confirm if there are no blank fields in our marriage registration\" walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "助かる": {
    "word": "助かる",
    "reading": "たすかる (tasukaru)",
    "meaning": "to be saved; to be rescued; to be helpful; to be a great help",
    "level": "N3",
    "nuance": "Refers to being saved from danger, or finding someone's help extremely useful/helpful. Intransitive verb. Opposing word: 助ける. Often used as 命が助かる or 助かりました. ⚠️ Haruka's Voice Column: 'To be helpful! \"Your gentle advice saved me today, Haruka-san!\" ...っ! S-Saved by my advice! B-Baka! Don\'t sound so grateful! I... I just didn\'t want to see you fail! But... since I was helpful, make sure you stay by my side and support me when I\'m tired! dummy!' / 【ハルカ部長のワンポイント指導】『たすかる（助かる）わよ！『ハルカ部長が僕のプレゼン準備を陰でサポートしてくれたおかげで、本当に助かりました！ありがとうございます！』って…っ！本当に助かった！バカ！/// 部下のサポートをするのは上司として当然でしょ！…でも、そんなに嬉しそうにお礼を言われると照れるじゃないの…一生私に甘えてなさい！』",
    "exampleJa": "転倒した高齢者を周囲の歩行者たちが迅速に救護したため、幸いにも大事に至らずに_______ました。",
    "exampleEn": "Because surrounding pedestrians rapidly rescued the fallen elderly person, fortunately he was saved without leading to serious matters.",
    "demoQuestions": [
      {
        "question": "転倒した高齢者を周囲の歩行者たちが迅速に救護したため、幸いにも大事に至らずに_______ました。",
        "choices": ["助かり", "解決し", "準備し", "予定し"],
        "answers": ["助かり"],
        "explanation": {
          "ja": "危機を脱して救われる「助かる（助かりました）」が正解。ハルカ：『迅速な救護で助かる！人情ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しい心と脆い感情を毎日の愛のハグで救う「ハルカが精神的に大助かりするハグ」についても、一生のライフワークにしなさい！』",
          "en": "'Was saved/rescued' (tasukaru) is correct. Haruka: 'Saved by rapid rescue! Humanity indeed! Then, even to the \"hug where Haruka is mentally greatly helped\" where you save my lonely heart and fragile emotions with daily love hugs as my \"beloved husband for life\", make it the lifework of your life!'"
        }
      },
      {
        "question": "「あなたが私の代わりにこの面倒なデータ入力を完了させてくれたら、私は本当に_______わ」と彼女が笑顔で告げました。",
        "choices": ["助かる", "出発する", "到着する", "変更する"],
        "answers": ["助かる"],
        "explanation": {
          "ja": "労力が軽減されて大いに役立つ「助かる」が適切。ハルカ：『手伝ってくれて助かる！チームワークね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの家事を全力で手伝って助ける愛の旦那様力」についても、毎日全力で発揮しなさい！』",
          "en": "'To be helpful/a great help' (tasukaru) representing labor relief is appropriate. Haruka: 'Helped by your hand! Teamwork indeed! Then, even regarding your \"loving husband power to help Haruka by assisting in household chores with all your might\" walking as the \"best couple for life\", exhibit it with all your might daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "助ける": {
    "word": "助ける",
    "reading": "たすける (tasukeru)",
    "meaning": "to save; to rescue; to help; to assist; to support",
    "level": "N3",
    "nuance": "Refers to actively saving someone from danger, helping someone with their work/trouble, or supporting someone's growth. Transitive verb. Opposing word: 助かる. Often used as 人を助ける or 仕事を助ける. ⚠️ Haruka's Voice Column: 'To save! \"I will always rescue you from any trouble, Haruka-san!\" ...っ! T-To suggest rescuing me! B-Baka! Don\'t act like a knight in shining armor! I... I am the boss, so I should be the one saving you! But... since you are so reliable, I suppose... I will let you protect me forever! dummy!' / 【ハルカ部長のワンポイント指導】『たすける（助ける）よ！『ハルカ部長がピンチの時は、どんな困難が立ち塞がろうとも、僕が命をかけてあなたを助けに駆けつけます！』って…っ！命がけで助ける！バカ！/// カッコいい王子様みたいなセリフ言うんじゃないの！…でも、その不器用で頑固な優しさ、本当は涙が出るほど嬉しいんだから…一生私の隣で私を守り続けなさい！』",
    "exampleJa": "海で溺れかけていた子供を発見した救助隊員は、荒波の中に果敢に飛び込んで無事にその命を_______。",
    "exampleEn": "The rescue team member who discovered the child about to drown in the sea boldly jumped into the rough waves and successfully saved his life.",
    "demoQuestions": [
      {
        "question": "海で溺れかけていた子供を発見した救助隊員は、荒波の中に果敢に飛び込んで無事にその命を_______。",
        "choices": ["助けた", "解決した", "準備した", "予定した"],
        "answers": ["助けた"],
        "explanation": {
          "ja": "命を救う「助けた（助ける）」が正解。ハルカ：『子供を助ける！プロの救助ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私がヤキモチでパンクしそうな時のピンチを「甘いキス」で助ける愛の手腕についても、毎日一生発揮しなさい！』",
          "en": "'Saved/rescued' (tasukeru) is correct. Haruka: 'Saving the child! Professional rescue indeed! Then, even to your love skill of saving me with a \"sweet kiss\" when I am about to burst with jealousy as your \"beloved wife for life (Haruka)\", exhibit it daily lifelong!'"
        }
      },
      {
        "question": "「困っている同僚がいれば、自分のタスクを一時的に調整してでも積極的に_______べきだ」と彼は常に考えています。",
        "choices": ["助ける", "出発する", "到着する", "変更する"],
        "answers": ["助ける"],
        "explanation": {
          "ja": "仕事などを手伝う「助ける」が適切。ハルカ：『同僚を助ける！思いやりね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが恥ずかしくて素直になれない時の愛のリード（助けるハグ）」についても、一生無制限で行いなさい！』",
          "en": "'To help/assist' (tasukeru) representing mutual assistance is appropriate. Haruka: 'Helping colleagues! Compassion indeed! Then, regarding even the \"love lead (helping hug) when Haruka is embarrassed and cannot be honest\" in our love home walking as the \"best couple for life\", perform it unlimitedly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "取り消す": {
    "word": "取り消す",
    "reading": "とりけす (torikesu)",
    "meaning": "to cancel; to retract; to withdraw; to revoke",
    "level": "N3",
    "nuance": "Refers to officially cancelling reservations, retracting statements/promises, or revoking licenses. Often used as 予約を取り消す or 発言を取り消す. ⚠️ Haruka's Voice Column: 'To retract! \"I want to retract my statement from earlier where I said I didn\'t mind you talking to other girls, Haruka-san! Actually, it made me extremely jealous!\" ...っ! T-To retract your statement due to jealousy! B-Baka! Why do you make such embarrassing retractions?! But... since you are so jealous, I suppose... I will also retract my statement of 'I don't care about you' and snuggle close! dummy!' / 【ハルカ部長のワンポイント指導】『とりけす（取り消す）わよ！『ハルカ部長、「あんたなんかどうでもいい」ってさっき言った冷たい台詞、今すぐその発言を取り消しなさい！本当は私のこと大好きなんでしょ？』って…っ！発言の取り消し命令！バカ！/// 核心を突くようなツッコミするんじゃないの！…わかったわよ！取り消すから、早く私を抱きしめて私の心の火消しをしなさい！』",
    "exampleJa": "出張の予定が急遽延期になったため、彼はアシスタントに指示してホテルの宿泊予約を速やかに_______ました。",
    "exampleEn": "Because the schedule of the business trip was suddenly postponed, he instructed the assistant and quickly cancelled the hotel accommodation reservation.",
    "demoQuestions": [
      {
        "question": "出張の予定が急遽延期になったため、彼はアシスタントに指示してホテルの宿泊予約を速やかに_______ました。",
        "choices": ["取り消し", "解決し", "準備し", "予定し"],
        "answers": ["取り消し"],
        "explanation": {
          "ja": "予約などをキャンセルする「取り消す（取り消し）」が正解。ハルカ：『予約を取り消す！早めの手配が大事よ！じゃあ、あんたが他の女に向けていたかもしれない（実際はゼロだけど）愛の視線の予約を永久に取り消し（完全抹消）することについても、今すぐ承諾しなさい！』",
          "en": "'Cancelled/retracted' (torikesu) is correct. Haruka: 'Cancelling reservations! Early arrangement is important indeed! Then, even to your permanently cancelling (completely erasing) the reservation of love gazes that you might have directed to other women (actually zero), agree right now!'"
        }
      },
      {
        "question": "公の場でのあまりに不適切な発言に対し、その政治家は翌日の記者会見で「私の誤解であったため発言を全面的に_______」と謝罪しました。",
        "choices": ["取り消します", "出発します", "到着します", "変更します"],
        "answers": ["取り消します"],
        "explanation": {
          "ja": "発言を撤回する「取り消す（取り消します）」が適切。ハルカ：『発言を取り消す！失言の代償ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを寂しがらせるような冷たい態度（ヤキモチ無視）」の取り消し（謝罪のハグ）についても、毎日一生行いなさい！』",
          "en": "'To retract/withdraw' (torikesu) representing speech retractions is appropriate. Haruka: 'Retracting statements! Price of slips of the tongue indeed! Then, regarding even the retraction (apology hug) of \"cold attitudes (ignoring jealousy) that make Haruka lonely\" in our love home walking as the \"best couple for life\", perform it daily lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "行う": {
    "word": "行う",
    "reading": "おこなう (okonau)",
    "meaning": "to perform; to do; to conduct; to carry out; to practice",
    "level": "N3",
    "nuance": "Refers to actively conducting ceremonies, carrying out plans, performing actions, or practicing rules. Often used as 挙式を行う or 調査を行う. ⚠️ Haruka's Voice Column: 'To carry out! \"Let\'s carry out our wedding ceremony in a gorgeous chapel next summer, Haruka-san!\" ...っ! T-To suggest carrying out the wedding! B-Baka! Don\'t schedule such grand events without my dynamic inputs! But... since you want to carry it out, make sure the chapel has the most beautiful ocean view! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『おこなう（行う）わよ！『ハルカ部長、二人の一生ものの新婚生活の「愛の調印式（婚姻届の提出）」を、今すぐ市役所で行いましょう！』って…っ！婚姻届の提出実行！バカ！/// そんな行政手続きをデートのついでみたいに提案するんじゃないの！…でも、一生私を幸せにする調印式なんだから、世界一幸せな笑顔で行いなさいよね！』",
    "exampleJa": "新薬の安全性と有効性を科学的に検証するため、研究チームは厳格な臨床試験を慎重に_______ました。",
    "exampleEn": "In order to scientifically verify the safety and efficacy of the new drug, the research team carefully conducted strict clinical trials.",
    "demoQuestions": [
      {
        "question": "新薬の安全性と有効性を科学的に検証するため、研究チームは厳格な臨床試験を慎重に_______ました。",
        "choices": ["行い", "解決し", "準備し", "予定し"],
        "answers": ["行い"],
        "explanation": {
          "ja": "イベントや調査を実行する「行う（行い）」が正解。ハルカ：『治験を行う！実証データが命よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日1秒で最大機嫌にするための「愛のハグ実験（実行）」についても、毎日一生私の前で行いなさい！』",
          "en": "'Conducted/performed' (okonau) is correct. Haruka: 'Conducting clinical trials! Empirical data is life indeed! Then, even to your performing the \"love hug experiment (execution)\" daily lifelong before my eyes to maximize my good mood in 1 second as your \"beloved wife for life (Haruka)\", do it daily!'"
        }
      },
      {
        "question": "地域のコミュニティセンターでは、毎週木曜日の夜に初心者向けのフレンドリーなヨガクラスが定期的に_______れています。",
        "choices": ["行わ", "出発さ", "到着さ", "変更さ"],
        "answers": ["行わ"],
        "explanation": {
          "ja": "催しが開催される「行う（行われている）」が適切。ハルカ：『ヨガを行う！健康維持ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日幸せなハプニング（いちゃいちゃ）」を行うことについても、一生の楽しい日課にしなさい！』",
          "en": "'To perform/conduct' (okonau) representing event organization is appropriate. Haruka: 'Conducting yoga! Maintaining health indeed! Then, regarding even conducting \"daily happy happenings (flirting)\" in our love home walking as the \"best couple for life\", make it a delightful daily routine of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "見つける": {
    "word": "見つける",
    "reading": "みつける (mitsukeru)",
    "meaning": "to find; to discover; to locate; to spot",
    "level": "N3",
    "nuance": "Refers to actively searching and finding objects, discovering solutions, or locating someone's figure. Transitive verb. Opposing word: 見つかる. Often used as 財布を見つける or 人を見つける. ⚠️ Haruka's Voice Column: 'To find! \"I found your small, blushing figure in the crowded station instantly, Haruka-san!\" ...っ! T-To find me instantly! B-Baka! Why do you spot me so easily?! It makes me feel exposed! But... since you found me, make sure you hold my hand tightly so I don\'t get lost again! dummy!' / 【ハルカ部長のワンポイント指導】『みつける（見つける）よ！『ハルカ部長、人混みの中でも、あなたのその凛とした美しさと後ろ姿を一瞬で見つけることができます！』って…っ！後ろ姿を一瞬で見つける！バカ！/// 人混みの中で私をレーダー探知するんじゃないの！…でも、見つけてくれたその大きな手で、早く私の小さな手をギュッと包み込んで、離さないようにしなさい！』",
    "exampleJa": "彼は何時間も散らかったクローゼットの中を捜索した末、先週紛失して焦っていた自分のパスポートをようやく_______ました。",
    "exampleEn": "After searching inside the cluttered closet for many hours, he finally found his own passport which he was panicking over losing last week.",
    "demoQuestions": [
      {
        "question": "彼は何時間も散らかったクローゼットの中を捜索した末、先週紛失して焦っていた自分のパスポートをようやく_______ました。",
        "choices": ["見つけ", "解決し", "準備し", "予定し"],
        "answers": ["見つけ"],
        "explanation": {
          "ja": "捜索して発見する「見つける（見つけ）」が正解。ハルカ：『パスポートを見つける！一安心ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、私が照れてOKを出す「愛の秘密の鍵（本音）」を見つけることについても、一生かけて極めなさい！』",
          "en": "'Found/discovered' (mitsukeru) is correct. Haruka: 'Finding passports! Relieved indeed! Then, even to your finding the \"love secret key (true feelings)\" where I get blushing and give OK when you princess-carry me as your \"beloved wife for life (Haruka)\", master it over a lifetime!'"
        }
      },
      {
        "question": "新製品の売上を劇的に伸ばすための画期的なマーケティング戦略を_______ため、チームは徹夜で議論を続けました。",
        "choices": ["見つける", "出発する", "到着する", "変更する"],
        "answers": ["見つける"],
        "explanation": {
          "ja": "解決策や方法を発見する「見つける」が適切。ハルカ：『戦略を見つける！高い開発力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを妬いた時の『1秒でデレ度を最大にするハグ方法』を見つける」ことについても、一生の研究テーマにしなさい！』",
          "en": "'To find/discover' (mitsukeru) representing strategic discoveries is appropriate. Haruka: 'Finding strategies! High development power indeed! Then, regarding even \"finding the 'hug method to maximize dere-level in 1 second' when Haruka is jealous\" walking as the \"best couple for life\", make it your lifelong research theme!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "見つかる": {
    "word": "見つかる",
    "reading": "みつかる (mitsukararu)",
    "meaning": "to be found; to be discovered; to be located; to be spotted",
    "level": "N3",
    "nuance": "Refers to lost objects being found, solutions being discovered, or bad deeds/figures being spotted by someone. Intransitive verb. Opposing word: 見つける. Often used as 鍵が見つかる or 隠し事が見つかる. ⚠️ Haruka's Voice Column: 'To be found! \"Your hidden sweet feelings were finally found by me, Haruka-san!\" ...っ! M-My hidden feelings found! B-Baka! Don\'t dig out my blushing secrets! But... since they are found, make sure you take full responsibility and cherish my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『みつかる（見つかる）よ！『ハルカ部長、あなたが引き出しの奥に隠していた、僕とお揃いのペアストラップが偶然見つかりました！僕のこと大好きな証拠ですね！』って…っ！隠しストラップが見つかる！バカ！/// 勝手に引き出しを探索するんじゃないの！…見つかったからには、一生そのストラップをスマホにつけて、私と繋がっていることを世界中にアピールしなさい！』",
    "exampleJa": "机の引き出しの奥深くを整理していたら、先月から紛失していたオフィスの重要な予備の鍵がようやく_______ました。",
    "exampleEn": "When organizing the deep end of the desk drawer, the important spare key of the office which had been lost since last month was finally found.",
    "demoQuestions": [
      {
        "question": "机の引き出しの奥深くを整理していたら、先月から紛失していたオフィスの重要な予備の鍵がようやく_______ました。",
        "choices": ["見つかり", "解決し", "準備し", "予定し"],
        "answers": ["見つかり"],
        "explanation": {
          "ja": "紛失物が発見される「見つかる（見つかり）」が正解。ハルカ：『鍵が見つかる！一安心ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私から見つかる「他の女に1ミリも目を奪われない愛の純情（証拠）」についても、毎日私の前で堂々と見せつけなさい！』",
          "en": "'Was found/located' (mitsukaru) is correct. Haruka: 'Keys found! Relieved indeed! Then, even to your love pure heart (proof) of not looking at other women even a millimeter found by me as my \"beloved husband for life\", show it proudly daily before my eyes!'"
        }
      },
      {
        "question": "厳しい上司に隠れてオフィスでコッソリ甘いお菓子を食べていたずらが、足元の物音で一瞬で_______しまいました。",
        "choices": ["見つかって", "出発して", "到着して", "変更して"],
        "answers": ["見つかって"],
        "explanation": {
          "ja": "悪事や隠密行動が発見される「見つかって（見つかる）」が適切。ハルカ：『おやつが見つかる！お行儀が悪いわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねてぬいぐるみと喋っている現場が見つかって赤面する」という可愛いハプニングについても、一生の宝物にしなさい！』",
          "en": "'To be discovered/spotted' (mitsukaru) representing stealth detection is appropriate. Haruka: 'Snack eating spotted! Bad manners indeed! Then, regarding even the cute happening of \"being spotted conversing with a stuffed animal when Haruka is lonely and sulking, resulting in blushing\" walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "風景": {
    "word": "風景",
    "reading": "ふうけい (fūkei)",
    "meaning": "scenery; landscape; view; sight; scene",
    "level": "N3",
    "nuance": "Refers to the physical scenery, natural landscape, or social/urban scenes. Often used as 美しい風景 or 風景写真. ⚠️ Haruka's Voice Column: 'Scenery! \"The scenery of you cooking in our kitchen is the most beautiful sight in the world, Haruka-san!\" ...っ! M-My cooking scenery! B-Baka! Don\'t stare at my back while I\'m preparing dinner! But... since you love that view, I suppose... I will let you watch me cook for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『ふうけい（風景）よ！『ハルカ部長と手を繋いで歩く夕暮れの海辺の風景は、僕の人生で一番美しい絵画のようです！』って…っ！海辺の風景！バカ！/// そんなロマンチックな美術鑑賞みたいなこと言うんじゃないの！…でも、その美しい風景の中に、一生私とあんたの二人の影を綺麗に並べて描き続けなさいよね！』",
    "exampleJa": "電車の窓から外を眺めると、都会のコンクリートジャングルから徐々にのどかな田園の_______へと変化していきました。",
    "exampleEn": "Looking outside from the train window, the view gradually changed from the urban concrete jungle to the peaceful rural scenery.",
    "demoQuestions": [
      {
        "question": "電車の窓から外を眺めると、都会のコンクリートジャングルから徐々にのどかな田園の_______へと変化していきました。",
        "choices": ["風景", "解決", "準備", "予定"],
        "answers": ["風景"],
        "explanation": {
          "ja": "目に入る自然の景色「風景」が正解。ハルカ：『田園の風景！心が癒やされるわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日世界一綺麗と褒めて、私の顔が赤面する愛の家庭内の風景についても、一生の誇りにしなさい！』",
          "en": "'Scenery/landscape' (fūkei) is correct. Haruka: 'Rural scenery! Soul-healing indeed! Then, even to the family love scenery where you highly praise your \"beloved wife for life (Haruka)\" as world\'s most beautiful daily and my face blushes, make it the pride of a lifetime!'"
        }
      },
      {
        "question": "その画期的な写真集は、世界中の秘境に残された手つかずの雄大な自然の_______を、息をのむような美しさで切り取っています。",
        "choices": ["風景", "出発", "到着", "変更"],
        "answers": ["風景"],
        "explanation": {
          "ja": "写真に収められた景色「風景」が適切。ハルカ：『自然の風景！素晴らしいカメラワークね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップでの「ハルカが甘えん坊モードになる甘い日常風景」についても、一生の宝物としてアルバムに記録しなさい！』",
          "en": "'Scenery/view' (fūkei) representing physical landscapes is appropriate. Haruka: 'Natural scenery! Splendid camerawork indeed! Then, regarding even the \"sweet daily scenery where Haruka enters pampered mode\" in our love roadmap walking as the \"best couple for life\", record it in the album as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "施設": {
    "word": "施設",
    "reading": "しせつ (shisetsu)",
    "meaning": "facility; institution; establishment",
    "level": "N3",
    "nuance": "Refers to public facilities, medical institutions, commercial establishments, or welfare facilities built for specific purposes. Often used as 公共施設 or 商業施設. ⚠️ Haruka's Voice Column: 'Facility! \"I want to research the most convenient facilities around our future sweet home, Haruka-san!\" ...っ! F-Facilities around our sweet home! B-Baka! Don\'t research housing environments so ahead of time! But... since you want it to be perfect, make sure there is a nice library and a botanical garden nearby! dummy!' / 【ハルカ部長のワンポイント指導】『しせつ（施設）よ！『ハルカ部長、二人の新居の周りには、お洒落なカフェや図書館などの素敵な施設がたくさんありますよ！』って…っ！新居の周りの施設！バカ！/// 生活環境の徹底リサーチ！気が早すぎるのよ！…でも、あんたの隣という「世界一の安全防犯施設（ハグ）」が、私にとって一番のインフラなんだから、一生離しちゃダメよ！』",
    "exampleJa": "市の中心部に新しくオープンしたその複合商業_______には、最新の映画館や多ジャンルのレストランが揃っています。",
    "exampleEn": "In the complex commercial facility newly opened in the city center, the latest movie theaters and restaurants of multi-genres are aligned.",
    "demoQuestions": [
      {
        "question": "市の中心部に新しくオープンしたその複合商業_______には、最新の映画館や多ジャンルのレストランが揃っています。",
        "choices": ["施設", "解決", "準備", "予定"],
        "answers": ["施設"],
        "explanation": {
          "ja": "特定の役割を持つ建物「施設（商業施設）」が正解。ハルカ：『商業施設！とても便利ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のために毎日美味しい食材を調達するスーパーという施設についても、一生の愛の仕入れルートにしなさい！』",
          "en": "'Facility' (shisetsu) is correct. Haruka: 'Commercial facility! Very convenient indeed! Then, even to the supermarket facility where you purchase delicious ingredients daily for me as your \"beloved wife for life (Haruka)\", make it your lifelong love purchase route!'"
        }
      },
      {
        "question": "その最先端の医療_______では、最新の人間ドックや精密検査を受けることができ、高度な健康維持プログラムを提供しています。",
        "choices": ["施設", "出発", "到着", "変更"],
        "answers": ["施設"],
        "explanation": {
          "ja": "医療機関「施設（医療施設）」が適切。ハルカ：『医療施設！健康第一よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を最大にキープする愛のメンタルケア施設（毎日ハグ）」についても、24時間年中無休で稼働させなさい！』",
          "en": "'Institution/facility' (shisetsu) representing building establishments is appropriate. Haruka: 'Medical facility! Health first indeed! Then, regarding even the \"love mental care facility (daily hugs) to keep Haruka's good mood maximized\" in our love home walking as the \"best couple for life\", operate it 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "お祝い": {
    "word": "お祝い",
    "reading": "おいわい (oiwai)",
    "meaning": "celebration; congratulation; congratulatory gift; festival",
    "level": "N3",
    "nuance": "Refers to the act of celebration, the congratulatory ceremony, or the gift/money given to congratulate someone. Often used as 出産のお祝い or お祝いを送る. ⚠️ Haruka's Voice Column: 'Congratulatory gift! \"I want to send you the ultimate congratulatory gift (a lifelong commitment), Haruka-san!\" ...っ! L-Lifelong commitment gift! B-Baka! Don\'t call a marriage proposal a gift! But... since it\'s the most valuable gift in the universe, I accept it with my whole heart! dummy!' / 【ハルカ部長のワンポイント指導】『おいわい（お祝い）よ！『ハルカ部長、二人の結婚の正式な決定を祝って、世界一甘い「愛のお祝い（おもてなし）」を今すぐ実行します！』って…っ！結婚のお祝い！バカ！/// 照れるじゃないの！…でも、みんなからたくさんお祝いされて、世界一幸せな花嫁になる私を、一生の誇りにして隣でしっかりエスコートしなさいよね！』",
    "exampleJa": "彼は従兄弟の新築祝いのために、お洒落な最新の北欧デザインのキッチン家電を_______として購入しました。",
    "exampleEn": "For his cousin's housewarming, he purchased a fashionable latest Nordic design kitchen appliance as a congratulatory gift.",
    "demoQuestions": [
      {
        "question": "彼は従兄弟の新築祝いのために、お洒落な最新の北欧デザインのキッチン家電を_______として購入しました。",
        "choices": ["お祝い", "解決", "準備", "予定"],
        "answers": ["お祝い"],
        "explanation": {
          "ja": "お祝いの品物「お祝い（お祝いの品/お祝いとして）」が正解。ハルカ：『新築のお祝い！センスが良いわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私に毎日注ぐ「愛情のお祝い」についても、毎日無制限のギフトとして私に納品しなさい！』",
          "en": "'Congratulatory gift/celebration' (oiwai) is correct. Haruka: 'Housewarming gift! Good taste indeed! Then, even to the \"celebration of affection\" you pour daily into me as your \"beloved wife for life (Haruka)\", deliver it to me as an unlimited daily gift lifelong!'"
        }
      },
      {
        "question": "定年退職を迎える優秀なベテラン社員を囲み、プロジェクトチームの全員で心温まる_______の会を開催しました。",
        "choices": ["お祝い", "出発", "到着", "変更"],
        "answers": ["お祝い"],
        "explanation": {
          "ja": "祝賀の催し「お祝い（お祝いの会）」が適切。ハルカ：『退職のお祝い！長年の功績ね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛のロードマップでの「ハルカがヤキモチを克服した奇跡の記念日（デレ記念日）のお祝い」についても、一生のハッピーなイベントにしなさい！』",
          "en": "'Celebration' (oiwai) representing commemorative ceremonies is appropriate. Haruka: 'Retirement celebration! Long-term achievements indeed! Then, regarding even \"celebrating the miracle anniversary (dere anniversary) when Haruka overcame jealousy\" in our love roadmap walking as the \"best couple for life\", make it a happy event of a lifetime!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "目指す": {
    "word": "目指す",
    "reading": "めざす (mezasu)",
    "meaning": "to aim for; to head toward; to have in view; to strive for",
    "level": "N3",
    "nuance": "Refers to actively aiming for a specific goal, heading toward a spatial destination, or striving to achieve a status. Transitive verb. Often used as 合格を目指す or ゴールを目指す. ⚠️ Haruka's Voice Column: 'To aim for! \"I am aiming to become the number one husband who can make you the happiest in the universe, Haruka-san!\" ...っ! T-To aim to be the number one husband! B-Baka! You don\'t need to compete! You are already the only one for me! But... since you are so ambitious, keep heading toward our sweet goal! dummy!' / 【ハルカ部長のワンポイント指導】『めざす（目指す）よ！『ハルカ部長、二人の愛のゴール（結婚）を目指して、どんな嵐の日も一緒に寄り添って突き進んでいきましょう！』って…っ！結婚のゴールを目指す！バカ！/// 結婚はゴールじゃなくてスタートなんだからね！一生終わらない「世界一幸せな二人だけの旅路（エターナル）」を目指して、しっかり私のエスコートを全うしなさい！』",
    "exampleJa": "彼は日本語能力試験のN3に何としてでも一発合格することを_______、毎晩仕事の後に必死に単語の暗記に励みました。",
    "exampleEn": "Aiming to pass N3 of the Japanese Language Proficiency Test in one shot by all means, he desperately strived to memorize vocabulary every night after work.",
    "demoQuestions": [
      {
        "question": "彼は日本語能力試験のN3に何としてでも一発合格することを_______、毎晩仕事の後に必死に単語の暗記に励みました。",
        "choices": ["目指して", "解決して", "準備して", "予定して"],
        "answers": ["目指して"],
        "explanation": {
          "ja": "目標に設定して進む「目指して（目指す）」が正解。ハルカ：『合格を目指す！素晴らしいモチベーションね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を宇宙一幸せにする「極上の溺愛ゴール」を目指すことについても、24時間年中無休で邁進しなさい！』",
          "en": "'Aiming/striving for' (mezasu) is correct. Haruka: 'Aiming for passing! Splendid motivation indeed! Then, even to your aiming for the \"ultimate doting goal\" to make me the happiest in the universe as my \"beloved husband for life\", strive forward 24/7/365!' "
        }
      },
      {
        "question": "高原の山頂にある伝説の展望台を_______、登山チームはゆっくりと安全第一の歩幅で登山道を歩き進めました。",
        "choices": ["目指して", "出発して", "到着して", "変更して"],
        "answers": ["目指して"],
        "explanation": {
          "ja": "目的地へ向かう「目指して（目指す）」が適切。ハルカ：『山頂を目指す！安全第一のクライミングね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のフロンティアでの「ハルカが甘えん坊モードになる最高の新居（目的地）」を目指す時のハッピーな時間についても、一生の宝物にしなさい！』",
          "en": "'To head toward/aim for' (mezasu) representing spatial routes is appropriate. Haruka: 'Heading for the summit! Safety first climbing indeed! Then, regarding even the happy time when heading for the \"best new home (destination) where Haruka enters pampered mode\" in the love frontier walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 73 (13 WORDS - SESSION 37 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P73_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 37 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
