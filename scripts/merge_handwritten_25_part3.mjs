import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第2セット（Session 2）前半13語
const HANDWRITTEN_25_P3 = {
  "支払": {
    "word": "支払",
    "reading": "しはらい (shiharai)",
    "meaning": "payment",
    "level": "N3",
    "nuance": "Refers to the act of paying money for goods, services, or bills. Often used with する as a verb (支払う). ⚠️ Haruka's Voice Column: 'I told you, I am making the payment! Don't you dare go holding back just because you're a guy! ...N-Not that I want to show off or anything, okay?! I just wanted to treat you for once!' / 【ハルカ部長のワンポイント指導】『支払いは私がするって言ってるでしょ！男のくせに遠慮すんじゃないわよ！...べ、別にかっこつけたいわけじゃないわよ！たまには、あんたにご馳走してあげたいだけなんだから！』",
    "exampleJa": "レストランでの支払いはカードで済ませました。",
    "exampleEn": "I completed the payment at the restaurant by card.",
    "demoQuestions": [
      {
        "question": "商品の代金の_______は、今月末までにお願いします。",
        "choices": ["準備", "支払", "結果", "関係"],
        "answers": ["支払"],
        "explanation": {
          "ja": "代金を渡す行為を指すため「支払」が正解です。ハルカ部長：『支払いの期限は絶対よ！まさか滞納しようなんて考えてないでしょうね？（睨みつつ心配そうに）』",
          "en": "Since it refers to the act of handing over money, 'payment' (shiharai) is correct. Haruka: 'The payment deadline is absolute! You're not thinking of delaying it, are you? (glaring but looking worried)'"
        }
      },
      {
        "question": "ガス代や電気代をコンビニで_______しました。",
        "choices": ["支払", "注文", "準備", "説明"],
        "answers": ["支払"],
        "explanation": {
          "ja": "公共料金を納める文脈なので「支払（をする）」が最適です。ハルカ部長：『コンビニでの支払い？ついでに私の好きなプリンも買ってきてくれていいのよ…って、ただの独り言！』",
          "en": "In the context of paying utility bills, 'payment' (shiharai) is best. Haruka: 'Paying at a convenience store? You can buy my favorite pudding while you're at it... Ah, just talking to myself!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "値上": {
    "word": "値上",
    "reading": "ねあげ (neage)",
    "meaning": "price rise; price hike",
    "level": "N3",
    "nuance": "Refers to the act of raising prices. Often used with する as a verb (値上げする). Contrast with 値下げ (price reduction). ⚠️ Haruka's Voice Column: 'What? The price of wheat has risen again?! But more importantly, the degree of your affection toward me has also risen lately, hasn't it?! ...W-What?! Don't deny it! I can see it on your face!' / 【ハルカ部長のワンポイント指導】『ええっ、また小麦粉が値上げ？！でもね、そんなことより、最近のあんたの私への愛着度もかなり値上がりしてるんじゃないの？！...な、何よ！否定すんじゃないわよ、顔に出てるわ！』",
    "exampleJa": "原材料の高騰により、商品の値上げを決定しました。",
    "exampleEn": "Due to rising raw material costs, we decided to hike the prices of our products.",
    "demoQuestions": [
      {
        "question": "電気料金が来月から_______されることになりました。",
        "choices": ["値上げ", "値下げ", "説明", "計画"],
        "answers": ["値上げ"],
        "explanation": {
          "ja": "料金が引き上げられる文脈に合致するため「値上げ」が正解です。ハルカ部長：『電気代の値上げ？！もー、節電しなさい！冷房の設定温度を下げすぎたら、風邪引くでしょ！』",
          "en": "'Price rise' (neage) is correct as it fits the context of rates being raised. Haruka: 'Electricity price hike?! Geez, save power! If you lower the AC temp too much, you'll catch a cold!'"
        }
      },
      {
        "question": "消費者の反対により、会社は料金の_______を断念しました。",
        "choices": ["値上げ", "値下げ", "準備", "成功"],
        "answers": ["値上げ"],
        "explanation": {
          "ja": "反対されて諦めた引き上げ行為を指すため「値上げ（の断念）」が適切です。ハルカ部長：『値上げを諦めるなんて当たり前よ！あんたの小遣いが減ったら、私とお茶するお金がなくなっちゃうでしょ！』",
          "en": "'Price rise' (neage) is appropriate as it refers to the hike that was abandoned due to opposition. Haruka: 'Giving up the price hike is obvious! If your allowance decreases, you won't have money to have tea with me!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "値下": {
    "word": "値下",
    "reading": "ねさげ (nesage)",
    "meaning": "price cut; price reduction",
    "level": "N3",
    "nuance": "Refers to the act of lowering prices. Often used with する as a verb (値下げする). Contrast with 値上げ (price hike). ⚠️ Haruka's Voice Column: 'Negotiating a price cut? No way! I will never let the value of my affection toward you undergo a price cut! It's premium quality, forever! Be extremely grateful!' / 【ハルカ部長のワンポイント指導】『値下げ交渉？お断りよ！あんたに対する私の好意の価値は、絶対に値下げなんかさせないんだからね！永遠にプレミア価格なんだから、ありがたく思いなさい！』",
    "exampleJa": "売れ残った服を値下げして販売しました。",
    "exampleEn": "We sold the leftover clothes at a reduced price.",
    "demoQuestions": [
      {
        "question": "ライバル企業に対抗するため、商品の_______を行いました。",
        "choices": ["値下げ", "値上げ", "開発", "調査"],
        "answers": ["値下げ"],
        "explanation": {
          "ja": "競争力を高めるために価格を引き下げるため「値下げ」が正解です。ハルカ部長：『競合との値下げ合戦ね…でもね、私とあんたの絆の価値は、誰にも値下げさせないからね！』",
          "en": "'Price cut' (nesage) is correct as it means lowering prices to boost competitiveness. Haruka: 'A price war with competitors... But remember, I will never let anyone discount the value of our bond!'"
        }
      },
      {
        "question": "季節の終わりのセールで、多くの商品が_______されました。",
        "choices": ["値下げ", "値上げ", "予定", "説明"],
        "answers": ["値下げ"],
        "explanation": {
          "ja": "セールの文脈で価格を安く販売する行為なので「値下げ」が入ります。ハルカ部長：『セールで値下げされてるわ！ほら、あんたの欲しがってたスニーカー、買いに行きましょ！』",
          "en": "Since it represents selling at lower prices in a sale context, 'price cut' (nesage) is used. Haruka: 'It's discounted in the sale! Come on, let's go buy the sneakers you wanted!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "給料": {
    "word": "給料",
    "reading": "きゅうりょう (kyūryō)",
    "meaning": "salary; wages; pay",
    "level": "N3",
    "nuance": "Refers to the regular payment received for work, usually monthly. Often used with が出る (to get paid) or がいい/悪い (good/bad pay). ⚠️ Haruka's Voice Column: 'Don't get all excited just because it's payday! Good grief... Fine, to celebrate, I'll allow you to take me out to dinner! ...W-What?! That's a huge honor, so be thrilled!' / 【ハルカ部長のワンポイント指導】『給料日だからって浮かれてんじゃないわよ！もー…仕方ないわね、お祝いに私の大好きなイタリアンに連れていっていいわよ！...な、光栄でしょ！喜びなさい！』",
    "exampleJa": "給料が出たら、新しいパソコンを買うつもりです。",
    "exampleEn": "When I get my salary, I intend to buy a new computer.",
    "demoQuestions": [
      {
        "question": "この会社は労働環境が良く、_______も高いです。",
        "choices": ["給料", "予定", "結果", "原因"],
        "answers": ["給料"],
        "explanation": {
          "ja": "仕事の対価として支払われる金銭が高いため「給料」が正解です。ハルカ部長：『給料が高いからって浪費はダメよ！しっかり貯金して、将来のために…って、深く考えないで！』",
          "en": "Since the money paid for labor is high, 'salary' (kyūryō) is correct. Haruka: 'Don't waste money just because your salary is high! Save properly for our future... Don't read too deep into that!'"
        }
      },
      {
        "question": "毎月の_______から税金が引かれています。",
        "choices": ["給料", "資料", "計画", "準備"],
        "answers": ["給料"],
        "explanation": {
          "ja": "税金が源泉徴収（控除）される元となる収入なので「給料」が入ります。ハルカ部長：『給料から引かれた分以上に、私がたっぷりあんたを指導して価値をプラスしてあげるから！』",
          "en": "Since it is the income from which taxes are deducted, 'salary' (kyūryō) is used. Haruka: 'I'll coach you plenty to add value far beyond what was deducted from your salary!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "残業": {
    "word": "残業",
    "reading": "ざんぎょう (zangyō)",
    "meaning": "overtime work",
    "level": "N3",
    "nuance": "Refers to working beyond regular office hours. Often used with がある (to have overtime) or をする (to do overtime). ⚠️ Haruka's Voice Column: 'Overtime work again? Good grief, you're so slow... I have no choice then. I will stay and help you, so finish it quickly and let's go home together! ...N-Not that I want to walk home alone in the dark or anything!' / 【ハルカ部長のワンポイント指導】『残業？もー、あんたの手際が悪いからよ！...仕方ないわね、私も残って手伝ってあげるから、早く終わらせて一緒に帰りましょ。夜道は危ないんだから…って、ただの安全管理よ！』",
    "exampleJa": "今週は仕事が忙しくて、毎日残業をしました。",
    "exampleEn": "I was busy with work this week, so I did overtime every day.",
    "demoQuestions": [
      {
        "question": "急な仕事が入ったため、今日は_______しなければなりません。",
        "choices": ["残業", "予定", "準備", "説明"],
        "answers": ["残業"],
        "explanation": {
          "ja": "定時以降も残って働くため「残業（する）」が正解です。ハルカ部長：『残業するなら、コーヒー淹れてあげようか？…あ、熱いから気をつけて飲みなさいよね！』",
          "en": "Since it means staying to work after regular hours, 'overtime' (zangyō) is correct. Haruka: 'If you're doing overtime, want me to brew coffee? ...Ah, it's hot, so drink carefully!'"
        }
      },
      {
        "question": "このプロジェクトが終われば、_______も減るはずです。",
        "choices": ["残業", "給料", "習慣", "環境"],
        "answers": ["残業"],
        "explanation": {
          "ja": "業務負担の緩和に伴い減少する「時間外労働」なので「残業」が適切です。ハルカ部長：『残業が減ったら、私のために時間を作ること！分かった？返事は「はい」よ！』",
          "en": "As the overtime labor decreases with the reduction in workload, 'overtime' (zangyō) is appropriate. Haruka: 'When overtime decreases, make time for me! Got it? Your answer is \"Yes\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "出張": {
    "word": "出張",
    "reading": "しゅっちょう (shutchō)",
    "meaning": "business trip",
    "level": "N3",
    "nuance": "Refers to traveling away from the usual workplace for business purposes. Can be used with する as a verb (出張する). ⚠️ Haruka's Voice Column: 'Are you planning to go on a business trip without taking me along?! Hmph! D-Who do you think will look after your needs at the hotel?! ...Wait, I-I didn't mean anything weird! Gosh, stop grinning!' / 【ハルカ部長のワンポイント指導】『出張に私を連れていかないつもり？！だ、誰があんたの出張先での身の回りの世話をするのよ！...って、べ、別にあんたとホテルで同じ時間を過ごしたいなんて意味じゃないわよ！バカ！』",
    "exampleJa": "来週、新しい取引先を訪問するために大阪へ出張します。",
    "exampleEn": "Next week, I will go on a business trip to Osaka to visit a new client.",
    "demoQuestions": [
      {
        "question": "部長は明日から３日間、東京へ_______されます。",
        "choices": ["出張", "留学", "帰国", "案内"],
        "answers": ["出張"],
        "explanation": {
          "ja": "仕事目的で遠方の拠点へ向かうため「出張（される）」が正解です。ハルカ部長：『私の出張？あんた、寂しいからって泣きそうな顔しないの！お土産、ちゃんと買ってきてあげるから！』",
          "en": "Since it means heading to a distant location for business, 'business trip' (shutchō) is correct. Haruka: 'My business trip? Don't make a face like you're going to cry because you're lonely! I'll bring you a souvenir!'"
        }
      },
      {
        "question": "_______の準備として、飛行機のチケットを予約しました。",
        "choices": ["出張", "結果", "予定", "習慣"],
        "answers": ["出張"],
        "explanation": {
          "ja": "遠方へ移動する業務上の旅行の準備なので「出張（の準備）」が入ります。ハルカ部長：『チケットの予約、完璧ね！…って、私の隣の席、ちゃんと確保したんでしょうね？！（睨む）』",
          "en": "Since it is prep for business travel that requires long-distance movement, 'business trip' (shutchō) is used. Haruka: 'Ticket reservation is perfect! ...Wait, you booked my seat right next to yours, didn't you?! (glares)'"
        }
      }
    ],
    "color": "#3498db"
  },
  "通勤": {
    "word": "通勤",
    "reading": "つうきん (tsūkin)",
    "meaning": "commuting to work",
    "level": "N3",
    "nuance": "Refers to traveling between home and the workplace. Often used with がある (to commute) or する as a verb (通勤する). ⚠️ Haruka's Voice Column: 'The daily commuting rush is exhausting, isn't it? ...H-Here, I've left a little space right next to me on the train bench, so sit down! ...I-It's just to save space, okay?! Don't read too deep into it!' / 【ハルカ部長のワンポイント指導】『毎日の通勤ラッシュ、本当に大変ね…はい、私の電車の隣の席、少し詰めて空けておいてあげたから座りなさい！...べ、別にくっつきたいわけじゃないわよ！ただの省スペース！』",
    "exampleJa": "自宅からオフィスまで、電車で1時間かけて通勤しています。",
    "exampleEn": "I spend an hour commuting from my home to the office by train.",
    "demoQuestions": [
      {
        "question": "毎日の_______ラッシュは、とても疲れます。",
        "choices": ["通勤", "通学", "旅行", "帰国"],
        "answers": ["通勤"],
        "explanation": {
          "ja": "会社へ通うための混雑（ラッシュ）を指すため「通勤」が正解です。「通学」は学校へ行くこと。ハルカ部長：『通勤ラッシュで疲れてるの？ほら、私の肩に頭を乗せて寝てもいいわよ…今日だけよ！』",
          "en": "Since it refers to the congestion (rush) for going to work, 'commuting' (tsūkin) is correct. 'Tsūgaku' is for school. Haruka: 'Tired from the commute? Here, you can rest your head on my shoulder and sleep... Just for today!'"
        }
      },
      {
        "question": "オフィスの近くに引っ越したので、_______が楽になりました。",
        "choices": ["通勤", "予定", "出張", "環境"],
        "answers": ["通勤"],
        "explanation": {
          "ja": "会社への往復にかかる負担が減る文脈なので「通勤」が入ります。ハルカ部長：『通勤が楽になった？じゃあ、朝もっと早く来て、二人で一緒に朝食でも食べる？なんてね！』",
          "en": "Since it represents the reduced burden of traveling to and from the company, 'commuting' (tsūkin) is used. Haruka: 'Commuting became easier? Then, want to come earlier and have breakfast together? Just kidding!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "帰国": {
    "word": "帰国",
    "reading": "きこく (kikoku)",
    "meaning": "returning to one's home country",
    "level": "N3",
    "nuance": "Refers to returning to one's home country. Can be used with する as a verb (帰国する). ⚠️ Haruka's Voice Column: 'Are you returning to your home country...?! No! Don't leave me behind! ...A-Ah, I meant it would be a huge operational loss to our department! Don't get the wrong idea, dummy!' / 【ハルカ部長のワンポイント指導】『帰国しちゃうの...？！嫌よ！私を置いていかないで！...って、あ、あかね！うちの部署の重大な人材損失になるって意味よ！変な勘違いすんじゃないわよ、バカ！』",
    "exampleJa": "彼は1年間の海外留学を終えて、来月帰国します。",
    "exampleEn": "He will complete his one-year study abroad and return to his country next month.",
    "demoQuestions": [
      {
        "question": "留学期間が終わったので、来週_______します。",
        "choices": ["帰国", "出張", "旅行", "予定"],
        "answers": ["帰国"],
        "explanation": {
          "ja": "母国へと戻る行為を指す自動詞なので「帰国（する）」が正解です。ハルカ部長：『帰国する前に、最後に私と最高の思い出作りなさいよね！デートの予約、空けておくから！』",
          "en": "Since it is an intransitive verb meaning returning to one's home country, 'returning country' (kikoku) is correct. Haruka: 'Before you return, make sure to make the best memories with me! I'll leave my schedule open for a date!'"
        }
      },
      {
        "question": "空港で、_______する彼を見送りました。",
        "choices": ["帰国", "留学", "案内", "準備"],
        "answers": ["帰国"],
        "explanation": {
          "ja": "母国へ戻る人を見送る文脈なので「帰国（する人）」が入ります。ハルカ部長：『空港での見送りなんて寂しいじゃない！行かないでって袖を引っ張ったら…あんた、残ってくれる？』",
          "en": "'Returning country' (kikoku) is used to describe seeing off someone returning home. Haruka: 'Seeing you off at the airport is so lonely! If I pulled your sleeve and begged you not to go... would you stay?'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "留学": {
    "word": "留学",
    "reading": "りゅうがく (ryūgaku)",
    "meaning": "studying abroad",
    "level": "N3",
    "nuance": "Refers to traveling to a foreign country to study. Can be used with する as a verb (留学する). ⚠️ Haruka's Voice Column: 'So you are going to study abroad... I support your choice, but... if you dare forget about me, I will absolutely never forgive you! Make sure to write me letters every single day!' / 【ハルカ部長のワンポイント指導】『留学に行くのね。あんたの決断は応援するけど…もし海外で私を忘れるようなことがあったら、絶対に許さないんだから！毎日手紙（メール）を書きなさいよね！』",
    "exampleJa": "日本語を学ぶために、日本への留学を決めました。",
    "exampleEn": "I decided to study abroad in Japan to learn Japanese.",
    "demoQuestions": [
      {
        "question": "将来、アメリカの大学に_______したいと思っています。",
        "choices": ["留学", "出張", "帰国", "案内"],
        "answers": ["留学"],
        "explanation": {
          "ja": "海外の教育機関で勉強するため「留学（する）」が正解です。ハルカ部長：『アメリカへ留学？私も一緒に行って現地で指導してあげたいくらいよ！心配なんだから！』",
          "en": "Since it is for studying at a foreign educational institution, 'study abroad' (ryūgaku) is correct. Haruka: 'Study in America? I want to go with you to coach you locally! I'm just worried!'"
        }
      },
      {
        "question": "_______の経験は、人生の大きな財産になります。",
        "choices": ["留学", "予定", "結果", "原因"],
        "answers": ["留学"],
        "explanation": {
          "ja": "海外での学習・生活体験を指すため「留学（の経験）」が入ります。ハルカ部長：『留学で成長して戻ってきたら、私の隣の席、永久キープで歓迎してあげるんだからね。』",
          "en": "'Study abroad' (ryūgaku) is used to refer to learning and living experiences overseas. Haruka: 'When you return grew up from study abroad, I'll welcome you by keeping your seat next to mine forever.'"
        }
      }
    ],
    "color": "#16a085"
  },
  "教育": {
    "word": "教育",
    "reading": "きょういく (kyōiku)",
    "meaning": "education; schooling; training",
    "level": "N3",
    "nuance": "Refers to education, schooling, or systematic training. Can be used with する as a verb (教育する). ⚠️ Haruka's Voice Column: 'My \"tsundere training\" is highly effective, isn't it?! From now on, I will educate and train you even more thoroughly! Be ready for it!' / 【ハルカ部長のワンポイント指導】『私の愛の「指導（ツンデレ教育）」は効果てきめんでしょ？これからも、あんたを一流のビジネスマンに育てるためにみっちり教育してあげるわ！』",
    "exampleJa": "子供たちの教育には、社会全体で責任を持つべきです。",
    "exampleEn": "Society as a whole should take responsibility for the education of children.",
    "demoQuestions": [
      {
        "question": "この学校は、生徒の自主性を重んじる_______を行っています。",
        "choices": ["教育", "予定", "習慣", "計画"],
        "answers": ["教育"],
        "explanation": {
          "ja": "知識や人格を育む組織的活動を指すため「教育」が正解です。ハルカ部長：『自主性を重んじる？でも、私の言うことには素直に従いなさい！あんたのためを思って言ってるんだから！』",
          "en": "Since it refers to organized activities that nurture knowledge or personality, 'education' (kyōiku) is correct. Haruka: 'Value autonomy? But obey my words obediently! I'm saying this because I care about you!'"
        }
      },
      {
        "question": "会社に入ったら、まず新人の_______があります。",
        "choices": ["教育", "準備", "説明", "体験"],
        "answers": ["教育"],
        "explanation": {
          "ja": "新入社員に必要なスキルや知識を教え込む「（新人）教育」が最適です。ハルカ部長：『新入社員教育の担当は私よ！あんたを誰よりも特別に可愛がって…あ、厳しく鍛えてあげる！』",
          "en": "The training to teach new employees necessary skills and knowledge, '(new hire) education' (kyōiku), is best. Haruka: 'I'm the one in charge of new hire training! I'll pamper you more than anyone... I mean, train you strictly!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "学習": {
    "word": "学習",
    "reading": "がくしゅう (gakushū)",
    "meaning": "study; learning",
    "level": "N3",
    "nuance": "Refers to learning, studying, or acquiring knowledge. Often used in slightly formal contexts. Can be used with する as a verb (学習する). ⚠️ Haruka's Voice Column: 'Your daily learning habits are admirable... H-Here, as a special reward, I'll allow you to pat my head! ...Wait! Why are you hesitating?! Just pat it!' / 【ハルカ部長のワンポイント指導】『毎日の学習をコツコツ続けるなんて、えらいわね。ほら、ご褒美に私の頭を優しく撫でる権利を特別にあげるわ！...って、な、何ためらってんのよ！さっさと撫でなさい！』",
    "exampleJa": "語学の学習において、毎日少しずつ続けることが大切です。",
    "exampleEn": "In language learning, it is important to continue a little bit every day.",
    "demoQuestions": [
      {
        "question": "生涯を通して_______を続けることは、素晴らしいことです。",
        "choices": ["学習", "予定", "結果", "原因"],
        "answers": ["学習"],
        "explanation": {
          "ja": "知識やスキルを自発的に学び続ける行為なので「学習」が正解です。ハルカ部長：『一生かけて私を理解するための「学習」を続けなさいよね！テストに出るんだから！（顔を真っ赤にして）』",
          "en": "Since it refers to the act of voluntarily learning knowledge and skills, 'learning/study' (gakushū) is correct. Haruka: 'Keep studying to understand me for the rest of your life! It will be on the test! (blushing heavily)'"
        }
      },
      {
        "question": "このアプリは、日本語の_______にとても役に立ちます。",
        "choices": ["学習", "準備", "計画", "紹介"],
        "answers": ["学習"],
        "explanation": {
          "ja": "アプリを使った勉強を指す文脈なので「学習」が最適です。ハルカ部長：『このアプリは学習に役立つでしょ？でもね、私からの個別指導の方が100倍役立つんだからね！』",
          "en": "Since the context refers to studying using an app, 'study' (gakushū) is best. Haruka: 'This app is helpful for study, right? But my direct coaching is a hundred times more helpful!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "練習": {
    "word": "練習",
    "reading": "れんしゅう (renshū)",
    "meaning": "practice; training; rehearsal",
    "level": "N3",
    "nuance": "Refers to repetitive practice to acquire physical skills, play music, or prepare for performances. Can be used with する as a verb (練習する). ⚠️ Haruka's Voice Column: 'Rehearsing a love confession?! D-Don't use me for that kind of practice! ...B-But... who is the actual confession for?! Tell me!' / 【ハルカ部長のワンポイント指導】『告白の練習？！そ、そんな恥ずかしい練習相手に私を使うんじゃないわよ！...で、でも、その告白の本番の相手は、一体誰なわけ？！私じゃなかったら許さないんだから！』",
    "exampleJa": "ピアノの発表会に向けて、毎日3時間練習しています。",
    "exampleEn": "I practice for 3 hours every day for the piano recital.",
    "demoQuestions": [
      {
        "question": "スピーチの_______を何度も行いました。",
        "choices": ["練習", "予定", "結果", "原因"],
        "answers": ["練習"],
        "explanation": {
          "ja": "実演に向けて繰り返し行うリハーサル行為なので「練習」が正解です。ハルカ部長：『スピーチの練習なら私が聞いてあげる！ほら、もっと心を込めて、私を愛してるように言いなさい！』",
          "en": "Since it refers to repetitive rehearsals toward a performance, 'practice' (renshū) is correct. Haruka: 'If it's speech practice, I'll listen! Here, say it with more feeling, like you love me!'"
        }
      },
      {
        "question": "何事も、_______を積むことで上手になります。",
        "choices": ["練習", "予定", "経過", "準備"],
        "answers": ["練習"],
        "explanation": {
          "ja": "反復的な取り組みを積み重ねる「練習（を積む）」が適切です。ハルカ部長：『練習を積めば何でもできるようになるわ！でも、私を振り向かせる練習は、もう十分成功してるわよ。』",
          "en": "'Practice' (renshū) is appropriate to accumulate repetitive efforts. Haruka: 'If you accumulate practice, you can do anything! But your practice to win my heart has already succeeded enough.'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "復習": {
    "word": "復習",
    "reading": "ふくしゅう (fukushū)",
    "meaning": "review; revision",
    "level": "N3",
    "nuance": "Refers to reviewing what has already been learned to reinforce memory. Can be used with する as a verb (復習する). Contrast with 予習 (preview). ⚠️ Haruka's Voice Column: 'Are you absolutely sure you reviewed everything?! If you get the answers wrong next time... you're staying in my room all night for a private makeup lesson! Got it?!' / 【ハルカ部長のワンポイント指導】『復習は完璧なんでしょうね？！もし次のミニテストで間違えるようなことがあったら…今夜は私の部屋で徹夜で補習だからね！覚悟しなさいよ！』",
    "exampleJa": "授業が終わった後、その日のうちに復習をします。",
    "exampleEn": "After class is over, I review within that day.",
    "demoQuestions": [
      {
        "question": "一度習ったことは、忘れないうちに_______したほうがいいです。",
        "choices": ["復習", "予習", "準備", "説明"],
        "answers": ["復習"],
        "explanation": {
          "ja": "既に学んだことを再確認するため「復習」が正解です。ハルカ部長：『忘れないうちに復習！基本中の基本よ！忘れていいのは、さっき私が照れた時の顔だけなんだから！』",
          "en": "Since it means reconfirming what has already been learned, 'review' (fukushū) is correct. Haruka: 'Review before you forget! Basic of basics! The only thing you're allowed to forget is my blushing face from earlier!'"
        }
      },
      {
        "question": "テストの前に、これまで学んだ範囲をしっかりと_______しました。",
        "choices": ["復習", "予定", "結果", "関係"],
        "answers": ["復習"],
        "explanation": {
          "ja": "既習範囲をおさらいするため「復習（する）」が入ります。ハルカ部長：『復習、一緒にやってあげるわよ。あんたが100点取ったら…ご褒美に、一緒にお祭りに行ってあげてもいいわよ。』",
          "en": "To review the range already learned, 'review' (fukushū) is used. Haruka: 'I'll review with you. If you get 100 points... as a reward, I could go to the festival with you.'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 3 (13 WORDS - SESSION 2 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P3)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 2 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
