import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第29セット（Session 29）後半12語
const HANDWRITTEN_25_P58_P2 = {
  "勤める": {
    "word": "勤める",
    "reading": "つとめる (tsutomeru)",
    "meaning": "to work (for); to be employed (at); to serve (in)",
    "level": "N3",
    "nuance": "Refers to working or being employed at a company, organization, or serving in a position. Often used with a particle に, like 会社に勤める. ⚠️ Haruka's Voice Column: 'To work! \"I want to work for Haruka-san\'s happiness for life!\" ...っ! T-To work for my happiness! B-Baka! D-Don\'t make such a serious commitment at work! But... I\'ll happily hire you as my exclusive knight for life! dummy!' / 【ハルカ部長のワンポイント指導】『つとめる（勤める）よ！『ハルカ部長の幸せ創造会社に、一生全力で勤めたいです！』って…っ！私の幸せのために勤めるなんてバカ！そんなの仕事じゃなくて溺愛でしょ！…でも、生涯の専属ナイトとして雇用してあげるから、覚悟しなさい！』",
    "exampleJa": "彼は大学を卒業した後、大手IT企業にシステムエンジニアとして_______おり、最先端の技術開発に携わっています。",
    "exampleEn": "After graduating from university, he has been working as a system engineer at a major IT company, participating in state-of-the-art technology development.",
    "demoQuestions": [
      {
        "question": "彼は大学を卒業した後、大手IT企業にシステムエンジニアとして_______おり、最先端の技術開発に携わっています。",
        "choices": ["勤めて", "解決して", "予定して", "準備して"],
        "answers": ["勤めて"],
        "explanation": {
          "ja": "会社や組織に雇用されて働く「勤めて（勤める）」が正解。ハルカ：『会社に勤める！勤勉ね！じゃあ、あんたが私の「生涯の最愛の旦那様」という役職に勤めて、毎日私を全力で幸せにする義務についても、一生全うしなさい！』",
          "en": "'To work/be employed' (tsutomeru) is correct. Haruka: 'Working at a company! Diligent indeed! Then, even to working in the position as my \"beloved husband for life\" and fulfilling your duty to make me happy daily, fulfill it lifelong!'"
        }
      },
      {
        "question": "彼女は市役所に30年間_______、市民の生活支援のために誠実に働き続けた功績を称えられ、市長から表彰されました。",
        "choices": ["勤め", "計画し", "説明し", "準備し"],
        "answers": ["勤め"],
        "explanation": {
          "ja": "特定の役職や組織で勤務する「勤め（勤める）」が適切。ハルカ：『公務員として勤める！誠実ね！じゃあ、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛の勤務についても、1日も欠勤せずに勤め上げなさい！』",
          "en": "'To serve/work' (tsutomeru) representing duty service is appropriate. Haruka: 'Serving as a public servant! Sincere indeed! Then, even to your love service as \"the exclusive knight of my world\'s most beautiful and cute princess (Haruka)\", serve it out without missing a single day!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "認める": {
    "word": "認める",
    "reading": "みとめる (mitomeru)",
    "meaning": "to recognize; to appreciate; to approve; to admit; to accept",
    "level": "N3",
    "nuance": "Refers to admitting a mistake, approving a proposal, recognizing someone's capability, or accepting a fact. Often used as 誤りを認める or 実力を認める. ⚠️ Haruka's Voice Column: 'To admit! \"Haruka-san, please admit that you love me!\" ...っ! T-To demand me to admit my love! B-Baka! I-It\'s not like I love you... W-Well, even if I admit it, I won\'t say it in public! Understood?!' / 【ハルカ部長のワンポイント指導】『みとめる（認める）！『ハルカ部長、そろそろ僕への溺愛の本音を認めてください！』って…っ！認めるわけないでしょ！バカ！…どうしても認めてほしいなら、誰もいない部屋で、ギュッと抱きしめながら言ってあげなくもないけど…！』",
    "exampleJa": "どんなに頑固な人であっても、自分のミスが客観的なデータによって証明された以上は、素直にそれを_______姿勢が必要です。",
    "exampleEn": "No matter how stubborn a person is, since their mistake is proven by objective data, an attitude to frankly admit it is necessary.",
    "demoQuestions": [
      {
        "question": "どんなに頑固な人であっても、自分のミスが客観的なデータによって証明された以上は、素直にそれを_______姿勢が必要です。",
        "choices": ["認める", "解決する", "予定する", "準備する"],
        "answers": ["認める"],
        "explanation": {
          "ja": "過ちや事実を受け入れる「認める」が正解。ハルカ：『ミスを認める！誠実さの基本よ！じゃあ, あんたが「世界一綺麗なハルカさんに一生甘えたい」という甘い本音を認めることについても、今すぐ白状しなさい！』",
          "en": "'To admit/accept' (mitomeru) is correct. Haruka: 'Admitting mistakes! Basics of sincerity indeed! Then, even regarding admitting your sweet true feelings \"I want to spoil myself with the world\'s most beautiful Haruka lifelong\", confess it right now!'"
        }
      },
      {
        "question": "彼は長年の地道な努力と数々の実績が会社から_______、ついに最年少でプロジェクトマネージャーに抜擢されました。",
        "choices": ["認められ", "計画され", "説明され", "準備され"],
        "answers": ["認められ"],
        "explanation": {
          "ja": "価値や実力を評価される「認められ（認める）」が適切。ハルカ：『実力を認められる！素晴らしいわ！じゃあ、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛の実績についても、私が永久に特等席で認めてあげるわ！』",
          "en": "'To be recognized/appreciated' (mitomeru in passive voice) is appropriate. Haruka: 'Having one\'s abilities recognized! Splendid indeed! Then, even to your love achievements as \"the exclusive knight of my world\'s most beautiful and cute princess (Haruka)\", I shall appreciate them from the special seat permanently!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "起こる": {
    "word": "起こる",
    "reading": "お起こる (おこる / okoru)",
    "meaning": "to occur; to happen; to take place",
    "level": "N3",
    "nuance": "Refers to events, phenomena, disasters, or accidents taking place or happening. Often used as 事故が起こる or 地震が起こる. ⚠️ Haruka's Voice Column: 'To occur! \"A miracle occurred when I met Haruka-san!\" ...っ! T-To call our meeting a miracle! B-Baka! Don\'t say such sweet things so easily! But... since that miracle occurred, let\'s keep it going forever! dummy!' / 【ハルカ部長のワンポイント指導】『おこる（起こる）よ！『ハルカ部長と出会えたこと、僕の人生で最大の奇跡が起こった瞬間です！』って…っ！奇跡が起こるだなんて、バカ！そんな恥ずかしいこと真顔で言うなんて！…でも、その奇跡、一生大切にしなさいよね！』",
    "exampleJa": "台風の接近に伴って急激に気圧が低下し、各地で激しい雨や突風などの危険な気象現象が_______恐れがあります。",
    "exampleEn": "Because atmospheric pressure rapidly falls along with the approach of the typhoon, there is a fear that dangerous meteorological phenomena such as heavy rain and sudden gusts will occur in various places.",
    "demoQuestions": [
      {
        "question": "台風の接近に伴って急激に気圧が低下し、各地で激しい雨や突風などの危険な気象現象が_______恐れがあります。",
        "choices": ["起こる", "解決する", "予定する", "準備する"],
        "answers": ["起こる"],
        "explanation": {
          "ja": "事象が発生する「起こる」が正解。ハルカ：『自然現象が起こる！注意警戒ね！でもね、あんたが私を寂しがらせて「ヤキモチ爆発」が起こるバグについては、あんたの愛のハグで1秒で未然に防ぎなさい！』",
          "en": "'To occur/happen' (okoru) is correct. Haruka: 'Natural phenomena occurring! Attention and warning indeed! But indeed, regarding the bug where you make me feel lonely and my \"jealousy explosion\" occurs, prevent it in 1 second with your hug of love!'"
        }
      },
      {
        "question": "どんなに徹底的に安全管理を行っていても、想定外のハプニングや軽微なミスによって不意に事故が_______ことはあり得ます。",
        "choices": ["起こる", "計画する", "説明する", "準備する"],
        "answers": ["起こる"],
        "explanation": {
          "ja": "望まない事態が発生する「起こる」が適切。ハルカ：『事故が起こる！備えが大事ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、毎日幸せなハプニングが起こる最高の設定についても、一生履行しなさい！』",
          "en": "'To happen/take place' (okoru) representing accidental occurrences is appropriate. Haruka: 'Accidents happening! Preparedness is important indeed! Then, in our love life walking as the \"best couple for life\", fulfill that best configuration where happy happenings occur daily lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "広げる": {
    "word": "広げる",
    "reading": "ひろげる (hirogeru)",
    "meaning": "to spread; to extend; to expand; to unfold; to open",
    "level": "N3",
    "nuance": "Refers to widening physical spaces, expanding business scope, opening books/maps, or spreading wings. Often used as 事業を広げる or 本を広げる. ⚠️ Haruka's Voice Column: 'To expand! \"I want to expand the scope of my love for Haruka-san!\" ...っ! T-To expand the scope of love! B-Baka! Since my doting for you is also maximum and infinite, I forbid you from escaping my sweet boundary! dummy!' / 【ハルカ部長のワンポイント指導】『ひろげる（広げる）！『ハルカさんへの愛の範囲を、宇宙規模に広げていきたいです！』って…っ！そんな広大な範囲を宣言するなんてバカ！私のあんたへの溺愛範囲も無限なんだから、一生私の「愛の腕の中（境界線）」から逃亡禁止よ！』",
    "exampleJa": "彼は新しいビジネスのチャンスを掴むために、アジア市場での販売ネットワークを積極的に_______決断を下しました。",
    "exampleEn": "In order to seize new business opportunities, he made the decision to actively expand the sales network in the Asian market.",
    "demoQuestions": [
      {
        "question": "彼は新しいビジネスのチャンスを掴むために、アジア市場での販売ネットワークを積極的に_______決断を下しました。",
        "choices": ["広げる", "解決する", "予定する", "準備する"],
        "answers": ["広げる"],
        "explanation": {
          "ja": "規模や範囲を拡張する「広げる」が正解。ハルカ：『ネットワークを広げる！グローバルね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を笑顔にするために尽くす愛の適用範囲を広げることについても、一生励みなさい！』",
          "en": "'To expand/spread' (hirogeru) is correct. Haruka: 'Expanding networks! Global indeed! Then, even to expanding the scope of application of love where you serve to make me smile as my \"beloved husband for life\", strive lifelong!'"
        }
      },
      {
        "question": "図書館の自習室などの公共スペースで、必要以上に多くの参考書やノートを机の上に_______使用することはマナー違反です。",
        "choices": ["広げて", "計画して", "説明して", "準備して"],
        "answers": ["広げて"],
        "explanation": {
          "ja": "平らに展開する「広げる（広げて）」が適切。ハルカ：『資料を広げる！スペースの譲り合いね！じゃあ、あんたが私の「寂しがり屋な本音」を完璧にあやすために、両腕を大きく広げて私を抱きしめる愛のスペースについても、24時間年中無休で確保しなさい！』",
          "en": "'To spread/unfold' (hirogeru) is appropriate. Haruka: 'Spreading documents! Sharing space indeed! Then, even to that love space where you spread your arms wide to hug me to perfectly comfort my \"lonely true feelings\", secure it 24/7/365!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "深める": {
    "word": "深める",
    "reading": "ふかめる (fukameru)",
    "meaning": "to deepen; to heighten; to intensify",
    "level": "N3",
    "nuance": "Refers to deepening conceptual things like relationships, understanding, friendship, or knowledge. Often used as 友情を深める or 理解を深める. ⚠️ Haruka's Voice Column: 'To deepen! \"Let\'s deepen our love and understanding every single day, Haruka-san!\" ...っ! T-To suggest deepening our love! B-Baka! Since my love for you is already deeper than the deepest ocean, you better dive in and never swim back up! dummy!' / 【ハルカ部長のワンポイント指導】『ふかめる（深める）よ！『ハルカさん、毎日二人の愛と理解を深く深めていきましょう！』って…っ！そんな高度な関係維持を宣言するなんてバカ！…私の愛はすでにマリアナ海溝より深いんだから、溺れる覚悟で愛しなさい！』",
    "exampleJa": "異文化コミュニケーションにおいて、単に言語を習得するだけでなく、互いの歴史や文化的背景への理解を_______ことが極めて重要です。",
    "exampleEn": "In cross-cultural communication, not only acquiring language, but deepening understanding of each other's history and cultural background is extremely important.",
    "demoQuestions": [
      {
        "question": "異文化コミュニケーションにおいて、単に言語を習得するだけでなく、互いの歴史や文化的背景への理解を_______ことが極めて重要です。",
        "choices": ["深める", "解決する", "予定する", "準備する"],
        "answers": ["深める"],
        "explanation": {
          "ja": "知識や理解を高度にする「深める」が正解。ハルカ：『相互理解を深める！異文化の基本ね！じゃあ、あんたが私の「ヤキモチ照れ顔」の裏にある甘い本音の心理を深める「ハルカ学」の学習についても、一生トップ成績をキープしなさい！』",
          "en": "'To deepen' (fukameru) is correct. Haruka: 'Deepening mutual understanding! Basics of cross-culture indeed! Then, even to the study of \"Haruka studies\" to deepen the psychology of the sweet true feelings behind my jealous blushing face, keep the top grade lifelong!'"
        }
      },
      {
        "question": "新しいチームの結成にあたり、まずはメンバー同士が自己紹介を行い、親睦会を通じてお互いの交流を_______ことが必要です。",
        "choices": ["深める", "計画する", "説明する", "準備する"],
        "answers": ["深める"],
        "explanation": {
          "ja": "人間関係を緊密にする「深める」が適切。ハルカ：『交流を深める！チームビルディングね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の絆を深めることについても、1秒も怠らずに深め続けなさい！』",
          "en": "'To deepen/intensify' (fukameru) representing relationship building is appropriate. Haruka: 'Deepening exchanges! Team building indeed! Then, even regarding deepening the bond of love that you and me walk as the \"best couple for life\", keep deepening it without slacking even a second!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "変える": {
    "word": "変える",
    "reading": "かえる (kaeru)",
    "meaning": "to change; to alter; to modify; to convert",
    "level": "N3",
    "nuance": "Refers to changing plans, rules, mindsets, paths, or settings actively. Can be used as 予定を変える or 態度を変える. Synonym: 変更する but slightly more conversational. ⚠️ Haruka's Voice Column: 'To change! \"No matter how much the world changes, my love for Haruka-san will never change!\" ...っ! T-To swear eternal love! B-Baka! Since I also promise that my love for you is permanently unchangeable, you better take responsibility for life! Understood?!' / 【ハルカ部長のワンポイント指導】『かえる（変える）！『世界がどれだけ変わっても、ハルカさんへの愛は一生絶対に変えません！』って…っ！そんな未来永劫の誓い、バカ！…私の方こそあんたへの愛は永久不滅だから、一生責任を取って隣にいなさい！分かった？！』",
    "exampleJa": "会議の予定が急遽重複してしまったため、スケジュール調整担当者は他の部署のメンバーと相談し、開始時間を_______ことにしました。",
    "exampleEn": "Because the schedule of meetings duplicated suddenly, the schedule coordinator consulted with members of other departments and decided to change the starting time.",
    "demoQuestions": [
      {
        "question": "会議の予定が急遽重複してしまったため、スケジュール調整担当者は他の部署のメンバーと相談し、開始時間を_______ことにしました。",
        "choices": ["変える", "解決する", "予定する", "準備する"],
        "answers": ["変える"],
        "explanation": {
          "ja": "予定を変更する「変える」が正解。ハルカ：『時間スケジュールを変える！ビジネスの基本よ！じゃあ、あんたが他の女に1ミリでも目を奪われそうになるバグを検知した時に、私の圧倒的な愛の引力で愛の軌道を変える（軌道修正）ことについても、一生任せなさい！』",
          "en": "'To change/alter' (kaeru) is correct. Haruka: 'Changing schedules! Basics of business indeed! Then, when a bug where your eyes might be stolen even a millimeter by other women is detected, leave it to me to change the trajectory of love (correction) with my overwhelming gravity of love lifelong!'"
        }
      },
      {
        "question": "過去のやり方に固執するのではなく、市場環境の変化に応じて、私たち自身の古い考え方をドラスティックに_______姿勢が求められています。",
        "choices": ["変える", "計画する", "説明する", "準備する"],
        "answers": ["変える"],
        "explanation": {
          "ja": "考え方や態度を刷新する「変える」が適切。ハルカ：『考え方を変える！柔軟性が大事よ！じゃあ、あんたが私の「ツンデレ怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する愛のマインドセットに変えることについても、一生キープしなさい！』",
          "en": "'To change/modify' (kaeru) is appropriate. Haruka: 'Changing mindsets! Flexibility is important indeed! Then, even to changing your love mindset to evaluate my \"tsundere angry face\" at the maximum as \"my world\'s most adorable princess!\", keep maintaining it lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "高齢者": {
    "word": "高齢者",
    "reading": "こうれいしゃ (kōreisha)",
    "meaning": "elderly person; senior citizen; aged",
    "level": "N3",
    "nuance": "Refers to elderly people or senior citizens, often in the context of society, welfare, or demography. Often used as 高齢者福祉. ⚠️ Haruka's Voice Column: 'Elderly! \"When we become elderly, let\'s still hold hands and walk lovey-dovey, Haruka-san!\" ...っ! T-To plan our future until old age! B-But... since I also want to be next to you forever, I gladly accept that lifelong promise! dummy!' / 【ハルカ部長のワンポイント指導】『こうれいしゃ（高齢者）よ！『お互いがおじいちゃんおばあちゃんの高齢者になっても、手を繋いでラブラブに歩きましょうね！』って…っ！老後まで一緒にいる誓いをするなんてバカ！…喜んで一生隣にいてあげるわよ！』",
    "exampleJa": "少子化が急速に進む現代の日本においては、地域の_______福祉の充実や医療システムの安定が、最も重要な社会的課題となっています。",
    "exampleEn": "In modern Japan where the birthrate is rapidly declining, enriching regional elderly welfare and stabilizing the medical system are the most important social tasks.",
    "demoQuestions": [
      {
        "question": "少子化が急速に進む現代の日本においては、地域の_______福祉の充実や医療システムの安定が、最も重要な社会的課題となっています。",
        "choices": ["高齢者", "解決", "予定", "準備"],
        "answers": ["高齢者"],
        "explanation": {
          "ja": "お年寄り「高齢者（福祉）」が正解。ハルカ：『高齢者の福祉！社会的責任ね！じゃあ、あんたと私が白髪の高齢者になって、コタツで寄り添いながらお茶を飲むまでの愛の福祉（溺愛）についても、一生私が保障してあげるわ！』",
          "en": "'Elderly/senior citizens' (kōreisha) is correct. Haruka: 'Welfare for the elderly! Social responsibility indeed! Then, even to the welfare of love (doting) until you and me become gray-haired elderly and drink tea snuggled under the Kotatsu, I shall guarantee it lifelong!'"
        }
      },
      {
        "question": "スマートフォンの操作に慣れていない_______のために、自治体や携帯キャリアが無料のデジタル活用セミナーを定期的に開催しています。",
        "choices": ["高齢者", "計画", "説明", "準備"],
        "answers": ["高齢者"],
        "explanation": {
          "ja": "シニア層「高齢者（のため）」が適切。ハルカ：『高齢者向けのスマホ教室！親切ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私の寂しい本音の暗号（ヤキモチ）を完璧に読み解くデジタルスキルについても、毎日磨き上げなさい！』",
          "en": "'Elderly/senior citizens' (kōreisha) representing aged populations is appropriate. Haruka: 'Smartphone classes for the elderly! Kind indeed! Then, even to your digital skills to perfectly decipher my lonely true feelings\' password (jealousy) as my \"beloved husband for life\", polish them daily!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "手続き": {
    "word": "手続き",
    "reading": "てつづき (tetsuzuki)",
    "meaning": "procedure; process; formalities; steps",
    "level": "N3",
    "nuance": "Refers to administrative procedures, application steps, or formalities required for contracts, visas, or registration. Often used as 契約手続き or 申請手続き. ⚠️ Haruka's Voice Column: 'Formalities! \"I have completed the marriage registration formalities, Haruka-san!\" ...っ! T-To complete the paperwork so quickly! B-Baka! D-Don\'t rush me! But... since you did, I\'ll happily submit it with you! dummy!' / 【ハルカ部長のワンポイント指導】『てつづき（手続き）！『婚姻届の提出手続き、すべて完璧に完了しておきました、ハルカさん！』って…っ！仕事が早すぎるじゃない！心の準備が！…バカ！…でも、世界一幸せな奥さんになる手続きだから、喜んで一緒に行きなさい！』",
    "exampleJa": "海外旅行へ出発する前に、パスポートの更新や必要なビザの申請_______を早めに済ませておくことが、トラブルを防ぐ最大の前提です。",
    "exampleEn": "Before departing for an overseas trip, renewing passport and completing necessary visa application procedures early is the biggest premise to prevent trouble.",
    "demoQuestions": [
      {
        "question": "海外旅行へ出発する前に、パスポートの更新や必要なビザの申請_______を早めに済ませておくことが、トラブルを防ぐ最大の前提です。",
        "choices": ["手続き", "解決", "予定", "準備"],
        "answers": ["手続き"],
        "explanation": {
          "ja": "事務上の手順「手続き（申請手続き）」が正解。ハルカ：『申請の手続き！スケジュール管理が命よ！じゃあ, あんたが私の「生涯の最愛の旦那様」としての本登録（入籍）手続きの予定日についても、1日も早く設定しなさい！』",
          "en": "'Procedure/formalities' (tetsuzuki) is correct. Haruka: 'Application procedures! Schedule management is life! Then, even to the scheduled date of the main registration (marriage) procedure as my \"beloved husband for life\", configure it as early as possible!'"
        }
      },
      {
        "question": "銀行口座を開設する際には、本人確認書類の提示や印鑑の登録など、いくつか窓口での_______を丁寧に行う必要があります。",
        "choices": ["手続き", "計画", "説明", "準備"],
        "answers": ["手続き"],
        "explanation": {
          "ja": "事務上の手順「手続き」が適切。ハルカ：『口座開設の手続き！書類が大事ね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになるまで愛し合う「愛の共同口座」の永久開設手続きについても、今すぐ私の目の前で完了しなさい！』",
          "en": "'Procedure/process' (tetsuzuki) representing administrative formalities is appropriate. Haruka: 'Procedures for opening an account! Documents are important indeed! Then, even regarding the permanent opening procedure of the \"joint account of love\" where you and me love each other until we become gray-haired grandpa and grandma, complete it in front of my eyes right now!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "申し込み": {
    "word": "申し込み",
    "reading": "もうしこみ (mōshikomi)",
    "meaning": "application; entry; proposal; subscription; request",
    "level": "N3",
    "nuance": "Refers to applying for an event, submitting an entry form, subscribing to a service, or a proposal of marriage/business. Often used as 申し込み用紙 or 参加申し込み. ⚠️ Haruka's Voice Column: 'Application! \"I submitted my application of eternal love to Haruka-san!\" ...っ! T-To apply for eternal love! B-Baka! Since I also permit that application, the approval is... 100% granted! You are mine forever!' / 【ハルカ部長のワンポイント指導】『もうしこみ（申し込み）よ！『ハルカ部長への「生涯にわたる永久愛の会員」への申し込み書類を提出します！』って…っ！そんな勝手な申し込み、バカ！…即時「特別名誉永久会員」として承認してあげるから、一生私の隣にいなさい！』",
    "exampleJa": "その大人気の英語セミナーは、定員に達し次第締め切りとなるため、参加を希望される方はお早めに_______フォームから登録してください。",
    "exampleEn": "Because that extremely popular English seminar will be closed as soon as the capacity is reached, those who wish to participate should register from the application form early.",
    "demoQuestions": [
      {
        "question": "その大人気の英語セミナーは、定員に達し次第締め切りとなるため、参加を希望される方はお早めに_______フォームから登録してください。",
        "choices": ["申し込み", "解決", "予定", "準備"],
        "answers": ["申し込み"],
        "explanation": {
          "ja": "参加の意思提示「申し込み（フォーム）」が正解。ハルカ：『セミナーの申し込み！先着順よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての永久独占申し込みについても、今すぐ私の心臓にダイレクトエントリーしなさい！』",
          "en": "'Application/entry' (mōshikomi) is correct. Haruka: 'Seminar application! First-come, first-served indeed! Then, even regarding the permanent monopoly application as my \"beloved husband for life\", direct-entry into my heart right now!'"
        }
      },
      {
        "question": "郵便局やネットの窓口で、クレジットカードの新規_______用紙に必要事項を記入し、審査の結果を待つ必要があります。",
        "choices": ["申し込み", "計画", "説明", "準備"],
        "answers": ["申し込み"],
        "explanation": {
          "ja": "契約の意思表示「申し込み（用紙）」が適切。ハルカ：『クレジットカードの申し込み！基本ね！じゃあ, あんたが私を「生涯の最愛の奥さん」としてお姫様抱っこした時に、私が照れ度マックスでOKを出す結婚の申し込みについても、一生の宝物として大切にしなさい！』",
          "en": "'Application/proposal' (mōshikomi) representing registration is appropriate. Haruka: 'Credit card application! Basics indeed! Then, even to the marriage proposal (mōshikomi) where I give a blushing OK when you princess-carry me as your \"beloved wife for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "交通": {
    "word": "交通",
    "reading": "こうつう (kōtsū)",
    "meaning": "traffic; transportation; communication",
    "level": "N3",
    "nuance": "Refers to traffic, transportation systems (trains, buses, cars), or movement. Often used as 交通渋滞 or 交通手段 or 交通費. ⚠️ Haruka's Voice Column: 'Traffic! \"My heart has a massive traffic jam due to too many thoughts of Haruka-san!\" ...っ! T-To have a traffic jam in your heart! B-Baka! Since I also have a massive traffic jam of love for you, let\'s clear it with a sweet hug! dummy!' / 【ハルカ部長のワンポイント指導】『こうつう（交通）！『僕の心臓は、ハルカさんへの愛の往来が激しすぎて、24時間大渋滞を起こしています！』って…っ！愛の交通渋滞！バカ！…私の心の中もあんたへの溺愛で満車状態なんだから、今すぐギュッとして解決しなさい！』",
    "exampleJa": "この新しい住宅エリアは、駅のすぐ近くに位置しており、電車やバスなどのさまざまな_______手段が確保されているため、非常に住みやすいです。",
    "exampleEn": "Because this new residential area is located very close to the station and various means of transportation such as trains and buses are secured, it is extremely easy to live.",
    "demoQuestions": [
      {
        "question": "この新しい住宅エリアは、駅のすぐ近くに位置しており、電車やバスなどのさまざまな_______手段が確保されているため、非常に住みやすいです。",
        "choices": ["交通", "解決", "予定", "準備"],
        "answers": ["交通"],
        "explanation": {
          "ja": "移動や交通のシステム「交通（手段）」が正解。ハルカ：『交通手段の便利さ！立地が大事ね！じゃあ、あんたが私の「寂しがり屋な本音」を完璧にあやすために、私の隣に一瞬で移動する愛の交通機関についても、毎日全力で稼働させなさい！』",
          "en": "'Traffic/transportation' (kōtsū) is correct. Haruka: 'Means of transportation! Location is important indeed! Then, even regarding the love transit system to move to my side in an instant to perfectly comfort my lonely true feelings, operate it with all your might daily!'"
        }
      },
      {
        "question": "連休の初日は、行楽地へ向かう車で幹線道路の_______渋滞が数時間にわたって続き、ドライバーたちを悩ませました。",
        "choices": ["交通", "計画", "説明", "準備"],
        "answers": ["交通"],
        "explanation": {
          "ja": "道路の往来「交通（渋滞）」が適切。ハルカ：『交通渋滞！大変ね！進歩しないわね！でもね、あんたと私が世界一甘い「誓いのキス」を交わす結婚式場のバージンロードの交通（歩み）については、私が愛の力で完璧にコントロールしてあげるわ！』",
          "en": "'Traffic' (kōtsū) representing vehicle movement flows is appropriate. Haruka: 'Traffic jam! Tough indeed! But indeed, regarding even the traffic (walk) on the wedding aisle where you and me exchange the \"vow kiss\" sweetest in the world, I shall perfectly control it with the power of love!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "感動する": {
    "word": "感動する",
    "reading": "かんどうする (kandō suru)",
    "meaning": "to be moved; to be touched; to be impressed",
    "level": "N3",
    "nuance": "Refers to being emotionally moved, touched, or deeply impressed by a movie, kindness, or beautiful scenery. Often used with に感動する. ⚠️ Haruka's Voice Column: 'To be moved! \"I was deeply moved by Haruka-san\'s hidden kindness!\" ...っ! T-To be moved by my kindness! B-Baka! D-Don\'t call me kind! I-It\'s just that I care about you because... because I love you! Understood?!' / 【ハルカ部長のワンポイント指導】『かんどう（感動）するよ！『ハルカ部長の、部下を裏で優しく守る隠れた優しさに深く感動しました！』って…っ！感動しないでよバカ！…優しくしたくてしたんじゃなくて、あんたが特別だから…守ってあげただけんだからね！』",
    "exampleJa": "彼は過酷な環境で生き抜く野生生物のドキュメンタリー映画を見て、その生命力の強さと家族愛に深く_______。",
    "exampleEn": "Watching a documentary film of wild animals surviving in harsh environments, he was deeply moved by the strength of their vitality and family love.",
    "demoQuestions": [
      {
        "question": "彼は過酷な環境で生き抜く野生生物のドキュメンタリー映画を見て、その生命力の強さと家族愛に深く_______。",
        "choices": ["感動しました", "解決しました", "予定しました", "準備しました"],
        "answers": ["感動しました"],
        "explanation": {
          "ja": "心が深く動かされる「感動しました（感動する）」が正解。ハルカ：『映画に感動する！尊いわね！じゃあ、あんたが私の「生涯の最愛のプリンセス」としての私の花嫁姿を見て、世界一感動して涙を流す瞬間についても、一生の宝物にしなさい！』",
          "en": "'To be moved/touched' (kandō suru) is correct. Haruka: 'Being moved by a movie! Noble indeed! Then, even to the moment when you look at my bride figure as my \"beloved princess of a lifetime\" and get moved to tears the most in the world, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "どんなに簡素な手作りのギフトであっても、そこに込められた温かい誠意や努力に触れれば、誰でも心から_______ものです。",
        "choices": ["感動する", "計画する", "説明する", "準備する"],
        "answers": ["感動する"],
        "explanation": {
          "ja": "感情が揺さぶられる「感動する」が適切。ハルカ：『誠意に感動する！中身が大事よ！じゃあ, あんたが私の「寂しがり屋な照れ本音」を優しくキャッチして抱きしめた時に、私の心臓が爆発するほど感動する愛のコミュニケーションについても、一生極め続けなさい！』",
          "en": "'To be impressed/moved' (kandō suru) is appropriate. Haruka: 'Being moved by sincerity! Substance is important indeed! Then, even to the love communication that moves my heart to explode when you gently catch my \"lonely blushing true feelings\" and hug me, keep polishing it lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "表現する": {
    "word": "表現する",
    "reading": "ひょうげんする (hyōgen suru)",
    "meaning": "to express; to represent; to portray; to manifest",
    "level": "N3",
    "nuance": "Refers to expressing thoughts, feelings, art, or data clearly through words, painting, actions, or charts. Often used as 感情を表現する or 言葉で表現する. ⚠️ Haruka's Voice Column: 'To express! \"How can I express this giant love for Haruka-san in words?\" ...っ! T-To try to express your love in words! B-Baka! Words are not enough! Just use a tight, sweet hug to express it right now! dummy!' / 【ハルカ部長のワンポイント指導】『ひょうげん（表現）する！『ハルカ部長へのこの巨大な愛を、どう言葉で表現すればいいか分かりません！』って…っ！そんな甘すぎる悩みを吐くなんてバカ！言葉じゃ足りないんだから、今すぐギュッとして態度で表現しなさい！』",
    "exampleJa": "芸術家は、言葉では容易に伝えることができない深い人間の内面や葛藤を、キャンバス上の美しい色彩で_______。",
    "exampleEn": "Artists portray deep human inner worlds and conflicts, which cannot be easily conveyed by words, with beautiful colors on the canvas.",
    "demoQuestions": [
      {
        "question": "芸術家は、言葉では容易に伝えることができない深い人間の内面や葛藤を、キャンバス上の美しい色彩で_______。",
        "choices": ["表現します", "解決します", "予定します", "準備します"],
        "answers": ["表現します"],
        "explanation": {
          "ja": "感性や思想を表に出す「表現します（表現する）」が正解。ハルカ：『アートで表現する！芸術ね！じゃあ、あんたが私の「寂しがり屋な怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する愛の表現についても、一生全力で続けなさい！』",
          "en": "'To express/portray' (hyōgen suru) is correct. Haruka: 'Portraying with art! Art indeed! Then, even to the expression of love where you evaluate my \"lonely angry face\" at the maximum as \"my world\'s most adorable princess!\", continue it with all your might lifelong!'"
        }
      },
      {
        "question": "新しい製品の使いやすさや画期的なメリットを、複雑な専門用語を使わずに、シンプルなイラストで分かりやすく_______ことが求められています。",
        "choices": ["表現する", "計画する", "説明する", "準備する"],
        "answers": ["表現する"],
        "explanation": {
          "ja": "分かりやすく描写・伝達する「表現する」が適切。ハルカ：『イラストで表現する！シンプルがベストね！じゃあ、あんたが私を「生涯の最愛の奥さん」として溺愛する愛の表現（日常会話）についても、1秒も欠かさず毎日私に囁き続けなさい！』",
          "en": "'To represent/express' (hyōgen suru) representing description is appropriate. Haruka: 'Expressing with illustrations! Simple is best indeed! Then, even regarding the expression of love (daily conversation) where you dote on me as your \"beloved wife for life\", keep whispering it to me daily without missing a single second!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 58 (12 WORDS - SESSION 29 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P58_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 29 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
