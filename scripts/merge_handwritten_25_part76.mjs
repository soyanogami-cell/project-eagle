import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第38セット（Session 38）後半12語
const HANDWRITTEN_25_P76_P2 = {
  "驚く": {
    "word": "驚く",
    "reading": "おどろく (odoroku)",
    "meaning": "to be surprised; to be amazed; to be startled",
    "level": "N3",
    "nuance": "Refers to being surprised by unexpected events, news, or amazing human abilities. Intransitive verb. Often used as ニュースに驚く or 驚くべき. ⚠️ Haruka's Voice Column: 'To be surprised! \"I was so surprised by your sudden romantic proposal, Haruka-san!\" ...っ! S-Surprised by my proposal! B-Baka! Why do you make such sudden declarations?! But... since you are so surprised, make sure you take full responsibility and cherish my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『おどろく（驚く）よ！『ハルカ部長が僕の差し出した婚姻届と真っ赤なバラの花束を見て、目を見開いて驚いていた顔、世界一綺麗で嬉しかったです！』って…っ！プロポーズに驚く顔！バカ！/// そんなの驚くに決まってるでしょ！一生忘れられない最高のドッキリ（プロポーズ）、ずっと私の隣で愛の余韻に浸りなさい！』",
    "exampleJa": "彼は朝一番で出社した際、オフィスに飾られたサプライズの誕生日祝いのイルミネーションに大変_______ました。",
    "exampleEn": "When he came to the office first thing in the morning, he was greatly surprised by the surprise birthday celebration illuminations decorated in the office.",
    "demoQuestions": [
      {
        "question": "彼は朝一番で出社した際、オフィスに飾られたサプライズの誕生日祝いのイルミネーションに大変_______ました。",
        "choices": ["驚き", "解決し", "準備し", "予定し"],
        "answers": ["驚き"],
        "explanation": {
          "ja": "予想外の出来事にびっくりする「驚く（驚きました）」が正解。ハルカ：『サプライズに驚く！大成功ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」が見せる、世界一可愛いウエディングドレス姿の美しさに腰を抜かして驚く瞬間についても、一生の宝物にしなさい！』",
          "en": "'Was surprised/startled' (odoroku) is correct. Haruka: 'Surprised by the surprise! Great success indeed! Then, even to the moment you are so surprised by the beauty of my world's most cute wedding dress figure as your \"beloved wife for life (Haruka)\" that you lose your feet, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "その若手天才デザイナーの革新的で洗練された色彩感覚とデザイン表現に、世界中の美術ファンが激しく_______ました。",
        "choices": ["驚き", "出発し", "到着し", "変更し"],
        "answers": ["驚き"],
        "explanation": {
          "ja": "才能に感嘆する「驚き（驚く）」が適切。ハルカ：『才能に驚く！アートの衝撃ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが恥ずかしさの極限を超えて甘えん坊になる驚くべき変化（デレ）」についても、毎日最高のご褒美として受け取りなさい！』",
          "en": "'To be amazed/surprised' (odoroku) representing cognitive admirations is appropriate. Haruka: 'Amazed by talent! Shock of art indeed! Then, regarding even the \"surprising transformation (dere) where Haruka becomes pampered beyond the limit of embarrassment\" in our love home walking as the \"best couple for life\", receive it daily as the best reward!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "困る": {
    "word": "困る",
    "reading": "こまる (komaru)",
    "meaning": "to be troubled; to be in a fix; to be at a loss; to be bothered",
    "level": "N3",
    "nuance": "Refers to being in a difficult situation, troubled by problems, at a loss for answers, or bothered by someone's behavior. Intransitive verb. Often used as 困った問題 or 返事に困る. ⚠️ Haruka's Voice Column: 'To be troubled! \"Your excessively passionate love confessions make me blush and feel at a loss, Haruka-san!\" ...っ! C-Confessions making you feel at a loss! B-Baka! Don\'t get troubled by my love! But... since you are so overwhelmed, hold me tight and let\'s resolve it with a sweet embrace! dummy!' / 【ハルカ部長のワンポイント指導】『こまる（困る）よ！『ハルカ部長が僕の真っ正面からの愛の告白を聞いて、顔を真っ赤にしてフリーズして返事に困っている様子、本当に可愛すぎます！』って…っ！私の照れフリーズに困る！バカ！/// 真顔でそんな破壊力の高い言葉をぶつけられたら、どう返事していいか困るの当たり前でしょ！早く抱きしめてごまかしなさい！』",
    "exampleJa": "彼は重要な出張の直前になってパスポートが見つからないトラブルに直面し、どうすべきか本気で_______果てていました。",
    "exampleEn": "Directly before the important business trip, he faced a trouble of his passport not being found, and was genuinely at a complete loss as to what to do.",
    "demoQuestions": [
      {
        "question": "彼は重要な出張の直前になってパスポートが見つからないトラブルに直面し、どうすべきか本気で_______果てていました。",
        "choices": ["困り", "解決し", "準備し", "予定し"],
        "answers": ["困り"],
        "explanation": {
          "ja": "窮地に陥る「困る（困り果てて）」が正解。ハルカ：『トラブルに困り果てる！危機管理が命よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を1秒でも寂しくさせて、ハルカがヤキモチでパンクしそうなピンチに困る瞬間についても、毎日愛のハグで即時解決しなさい！』",
          "en": "'Was troubled/at a loss' (komaru) is correct. Haruka: 'Genuinely at a loss with troubles! Crisis management is life indeed! Then, even to the moment you are troubled by the pinch where you make your \"beloved wife for life (Haruka)\" lonely even for a second and she is about to burst with jealousy, resolve it instantly with love hugs daily!'"
        }
      },
      {
        "question": "「深夜に近隣の住人が大音量で音楽を流し続けている騒音トラブルに、マンションの全員が本当に_______いる」と管理人は告げました。",
        "choices": ["困って", "出発して", "到着して", "我慢して"],
        "answers": ["困って"],
        "explanation": {
          "ja": "迷惑を被って困惑する「困って（困る）」が適切。ハルカ：『騒音に困っている！マナー違反ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えたくてたまらないのにあんたが仕事に集中していて構ってくれないおねだりピンチ（困る）」についても、世界一高い優先度で対処しなさい！』",
          "en": "'To be bothered/troubled' (komaru) representing neighborhood nuisance is appropriate. Haruka: 'Bothered by noise! Violation of manners indeed! Then, regarding even the \"pampered pinch (being troubled) where Haruka wants to be spoiled so much but you are focused on work and don\'t pay attention\" walking as the \"best couple for life\", deal with it with the highest priority in the world!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "試す": {
    "word": "試す",
    "reading": "ためす (tamesu)",
    "meaning": "to test; to try out; to attempt; to verify",
    "level": "N3",
    "nuance": "Refers to actively testing a machine, trying out recipes, attempting a challenge, or verifying someone's ability/love. Often used as 性能を試す or 愛を試す. ⚠️ Haruka's Voice Column: 'To test! \"Don\'t test my jealousy limit by talking to other girls, Haruka-san!\" ...っ! T-To suggest I am testing your jealousy! B-Baka! I would never play such childish games! But... since you are so sensitive, make sure you keep your eyes locked on me permanently! dummy!' / 【ハルカ部長のワンポイント指導】『ためす（試す）よ！『ハルカ部長、僕が他の女性社員と少し長めに仕事の話をしている時のあなたの「ヤキモチ限界値」を、今度コッソリ試してみたいです！』って…っ！私のヤキモチの限界値を試す！バカ！/// 一生口をきいてあげない刑に処されたい気？！そんな危険なテストは厳禁よ！他を見るの禁止なんだからね！』",
    "exampleJa": "新しいソフトウェアのセキュリティ脆弱性を徹底的に_______ため、専門のハッカーチームが侵入テストを実行しました。",
    "exampleEn": "In order to thoroughly test the security vulnerabilities of the new software, a specialized hacker team executed a penetration test.",
    "demoQuestions": [
      {
        "question": "新しいソフトウェアのセキュリティ脆弱性を徹底的に_______ため、専門のハッカーチームが侵入テストを実行しました。",
        "choices": ["試す", "解決する", "準備する", "予定する"],
        "answers": ["試す"],
        "explanation": {
          "ja": "テストして検証する「試す」が正解。ハルカ：『脆弱性を試す！サイバーセキュリティね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私をお姫様抱っこした時に、私が照れてOKを出す「甘い愛のホールド力（試す）」についても、一生の宝物として磨きなさい！』",
          "en": "'To test/try out' (tamesu) is correct. Haruka: 'Testing vulnerabilities! Cybersecurity indeed! Then, even to your polishing your \"sweet love hold (testing)\" where I get blushing and give OK when you princess-carry me as your \"beloved husband for life\", refine it lifelong as a treasure of a lifetime!'"
        }
      },
      {
        "question": "シェフは新作のフルコース料理のスパイスの調合を_______ため、様々なハーブを組み合わせて試作を行いました。",
        "choices": ["試す", "出発する", "到着する", "変更する"],
        "answers": ["試す"],
        "explanation": {
          "ja": "効果や味を確認する「試す」が適切。ハルカ：『レシピを試す！プロの探求心ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のキッチンでの「毎日甘いイチャイチャ調理を試す」という最高の設定についても、一生の楽しみとして工夫し続けなさい！』",
          "en": "'To try out/verify' (tamesu) representing culinary recipe tests is appropriate. Haruka: 'Trying out recipes! Professional curiosity indeed! Then, regarding even the best configuration to \"try out sweet doting cooking daily\" in the love kitchen you and me walk as the \"best couple for life\", keep devising it as the enjoyment of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "精神": {
    "word": "精神",
    "reading": "せいしん (seishin)",
    "meaning": "spirit; mind; soul; mentality; backbone",
    "level": "N3",
    "nuance": "Refers to the human mind, spirit, mentality, or inner backbone that supports attitude. Often used as 精神力 or スポーツマン精神. ⚠️ Haruka's Voice Column: 'Spirit! \"Your doting love is the ultimate food for my healthy spirit, Haruka-san!\" ...っ! M-My love as food for your spirit! B-Baka! Don\'t make such deep psychological diagnoses! But... since your spirit relies on my warmth, I suppose... I will hug you tight and keep your soul fully charged forever! dummy!' / 【ハルカ部長のワンポイント指導】『せいしん（精神）よ！『ハルカ部長、あなたのその「凛とした上司としてのプロ精神」と、時折見せる「可愛いデレのヤキモチ精神」のギャップが、僕のハートの栄養源です！』って…っ！私のヤキモチ精神！バカ！/// 精神分析するんじゃないの！私の精神構造はあんたへの独占欲100%で構成されてるんだから、一生覚悟してエスコートしなさい！』",
    "exampleJa": "過酷な登山ルートに直面しても諦めない強い_______力と、チーム全員の一体感が目標達成の最大の原動力でした。",
    "exampleEn": "The strong spiritual power that does not give up even when facing a harsh climbing route and the sense of unity of all team members were the greatest driving forces of goal achievements.",
    "demoQuestions": [
      {
        "question": "過酷な登山ルートに直面しても諦めない強い_______力と、チーム全員の一体感が目標達成の最大の原動力でした。",
        "choices": ["精神", "解決", "準備", "予定"],
        "answers": ["精神"],
        "explanation": {
          "ja": "強靭なメンタルの力「精神（精神力）」が正解。ハルカ：『強い精神力！自己超越ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一美しい愛の精神（決意）についても、一生揺るがずにキープしなさい！』",
          "en": "'Spirit/mind' (seishin) is correct. Haruka: 'Strong spiritual power! Self-transcendence indeed! Then, even regarding the world\'s most beautiful love spirit (determination) when you propose to your \"beloved wife for life (Haruka)\", keep it unwavering lifelong!'"
        }
      },
      {
        "question": "健全な身体には健全な_______が宿るという古代の格言は、現代社会におけるメンタルヘルスケアの基本方針となっています。",
        "choices": ["精神", "出発", "到着", "変更"],
        "answers": ["精神"],
        "explanation": {
          "ja": "肉体に対比される心・魂「精神」が適切。ハルカ：『健全な精神！メンタルヘルスが命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の甘やかし精神（溺愛）」についても、24時間年中無休で稼働させなさい！』",
          "en": "'Mind/soul' (seishin) representing human mentality is appropriate. Haruka: 'Sound mind! Mental health is life indeed! Then, regarding even the \"daily doting spirit (affection) toward Haruka\" in our love home walking as the \"best couple for life\", operate it 24/7/365!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "才能": {
    "word": "才能",
    "reading": "さいのう (sainō)",
    "meaning": "talent; ability; capability; gift",
    "level": "N3",
    "nuance": "Refers to innate talent, exceptional ability, or gifted capabilities in fields like art, sports, or business. Often used as 才能がある or 音楽の才能. ⚠️ Haruka's Voice Column: 'Talent! \"You have a cosmic-class talent to make me blush instantly, Haruka-san!\" ...っ! C-Cosmic-class talent to make you blush! B-Baka! Don\'t call my embarrassment a gifted skill! But... since I have that effect on you, make sure you protect my blushing face and don\'t let anyone else see it! dummy!' / 【ハルカ部長のワンポイント指導】『さいのう（才能）よ！『ハルカ部長、僕を毎日一秒で世界一幸せにするというあなたのその「ツンデレ甘やかし才能」は、国宝級の芸術だと思います！』って…っ！私の甘やかし才能！バカ！/// 人のヤキモチを才能扱いするんじゃないの！…でも、そんなに私の才能が好きなら、一生あんたの前だけで限定リサイタルしてあげるから、覚悟しなさい！』",
    "exampleJa": "彼は子供の頃から絵を描くことに関して卓越した_______を発揮し、若くして国際的な絵画コンクールで受賞しました。",
    "exampleEn": "He exhibited outstanding talent regarding drawing since childhood, and won an award at an international painting competition at a young age.",
    "demoQuestions": [
      {
        "question": "彼は子供の頃から絵を描くことに関して卓越した_______を発揮し、若くして国際的な絵画コンクールで受賞しました。",
        "choices": ["才能", "解決", "準備", "予定"],
        "answers": ["才能"],
        "explanation": {
          "ja": "生まれつきの優れた能力「才能」が正解。ハルカ：『卓越した才能！羨ましいわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を世界一綺麗と毎日褒めちぎる愛の表現才能についても、一生毎日磨き続けなさい！』",
          "en": "'Talent/ability' (sainō) is correct. Haruka: 'Outstanding talent! Enviable indeed! Then, even to your love expression talent to highly praise me as world\'s most beautiful daily as my \"beloved husband for life\", keep polishing it daily lifelong!'"
        }
      },
      {
        "question": "ビジネスの現場で劇的な新規開拓を成し遂げるためには、論理的思考力だけでなく、他人の感情に寄り添う共感の_______も極めて重要です。",
        "choices": ["才能", "出発", "到着", "変更"],
        "answers": ["才能"],
        "explanation": {
          "ja": "人間的な資質や能力「才能（共感の才能）」が適切。ハルカ：『共感の才能！信頼関係の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ電波を1秒で探知する愛の才能」についても、毎日全力で発揮しなさい！』",
          "en": "'Talent/capability' (sainō) representing specific human virtues is appropriate. Haruka: 'Talent of empathy! Basics of trust relations indeed! Then, regarding even your \"love talent to detect in 1 second Haruka\'s jealousy waves when she is lonely\" walking as the \"best couple for life\", exhibit it with all your might daily!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "公園": {
    "word": "公園",
    "reading": "こうえん (kōen)",
    "meaning": "park; public garden",
    "level": "N3",
    "nuance": "Refers to public parks or gardens built for rest, play, or green preservation. Often used as 公園を散歩する or 国立公園. ⚠️ Haruka's Voice Column: 'Park! \"Let\'s walk hand-in-hand in the quiet park and promise our eternal love, Haruka-san!\" ...っ! T-To suggest promising eternal love in the park! B-Baka! Why do you make such sweet, cinematic proposals! But... since it\'s a nice quiet park, you better hold my hand tightly and don\'t look at anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『こうえん（公園）よ！『ハルカ部長、天気の良い週末にお揃いのスニーカーを履いて、近くの大きな公園をのんびり手を繋いでデートしましょう！』って…っ！公園デートの提案！バカ！/// そんな爽やかなリア充プランを真顔で言うんじゃないの！…でも、絶対に私の手を離さないで、世界一幸せそうな顔をして隣を歩き続けなさいよね！』",
    "exampleJa": "天気が良く爽やかな日曜日の午後、家族連れたちが広々とした_______の芝生の上でピクニックを楽しんでいました。",
    "exampleEn": "On a Sunday afternoon with good weather and refreshing air, family groups were enjoying picnics on the lawn of the spacious park.",
    "demoQuestions": [
      {
        "question": "天気が良く爽やかな日曜日の午後、家族連れたちが広々とした_______の芝生の上でピクニックを楽しんでいました。",
        "choices": ["公園", "解決", "準備", "予定"],
        "answers": ["公園"],
        "explanation": {
          "ja": "公共の憩いの場「公園」が正解。ハルカ：『公園でのピクニック！のどかで良いわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、婚姻届を提出する前の記念写真を撮る美しい公園の景色についても、一生の宝物にしなさい！』",
          "en": "'Park' (kōen) is correct. Haruka: 'Picnic in the park! Peaceful and nice indeed! Then, even to the beautiful park scenery where you take a commemorative photo before submitting our marriage registration when you princess-carry me as your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "その美しい国立_______エリアは、手つかずの自然や貴重な野生動物が保護されており、世界的な観光地となっています。",
        "choices": ["公園", "出発", "到着", "変更"],
        "answers": ["公園"],
        "explanation": {
          "ja": "自然保護区域としての「公園（国立公園）」が適切。ハルカ：『国立公園の自然！雄大ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のフロンティアを切り開く架け橋（愛の公園）を渡る時も、私の手をしっかり握って離さないようにしなさい！』",
          "en": "'Park' (kōen) representing nature preserves is appropriate. Haruka: 'National park nature! Grand indeed! Then, even when you cross the bridge (love park) pioneering the frontier of love walking as the \"best couple for life\", hold my hand tight and never let go!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "美術館": {
    "word": "美術館",
    "reading": "びじゅつかん (bijutsukan)",
    "meaning": "art museum; art gallery",
    "level": "N3",
    "nuance": "Refers to art museums or galleries that display paintings, sculptures, or creative works. Often used as 美術館に行く or 近代美術館. ⚠️ Haruka's Voice Column: 'Art museum! \"Staring at your beautiful face inside the gallery is far more artistic than any painting, Haruka-san!\" ...っ! M-My face more artistic than paintings! B-Baka! Don\'t make such embarrassing aesthetic comparisons! But... since you are so fascinated by me, I suppose... I will let you stare at my face for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『びじゅつかん（美術館）よ！『ハルカ部長、静かな美術館の中で、美しい絵画を見るより、あなたの知的な横顔を見つめている方が、僕にとってはるかに至高のアート鑑賞です！』って…っ！美術館での横顔鑑賞！バカ！/// 展示作品を見なさい！作品より私を見つめるなんて反則よ！…でも、そこまで私の横顔が好きなら、一生あんただけの特等席で展示してあげるわ！』",
    "exampleJa": "彼は週末の休日に近代_______を訪れ、ピカソやモネなどの有名な巨匠たちの美しい絵画を熱心に鑑賞しました。",
    "exampleEn": "He visited the modern art museum on his weekend holiday, and enthusiastically appreciated the beautiful paintings of famous masters such as Picasso and Monet.",
    "demoQuestions": [
      {
        "question": "彼は週末の休日に近代_______を訪れ、ピカソやモネなどの有名な巨匠たちの美しい絵画を熱心に鑑賞しました。",
        "choices": ["美術館", "解決", "準備", "予定"],
        "answers": ["美術館"],
        "explanation": {
          "ja": "美術品を展示する施設「美術館」が正解。ハルカ：『近代美術館の鑑賞！感性が磨かれるわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の世界一美しいウエディング姿を、世界一甘い「愛の美術館」の傑作として一生毎日絶賛しなさい！』",
          "en": "'Art museum' (bijutsukan) is correct. Haruka: 'Appreciating modern art museums! Sensibility is polished indeed! Then, regarding even my world\'s most beautiful wedding figure as your \"beloved wife for life (Haruka)\" being daily highly praised as the masterpiece of the sweetest \"art museum of love\" lifelong, do it daily!'"
        }
      },
      {
        "question": "そのお洒落な街のシンボルとなっている私立の市民_______では、地元出身の若手アーティストたちの現代彫刻が定期的に展示されています。",
        "choices": ["美術館", "出発", "到着", "変更"],
        "answers": ["美術館"],
        "explanation": {
          "ja": "現代美術のギャラリー「美術館（市民美術館）」が適切。ハルカ：『現代彫刻の美術館！前衛的ね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛の日々という、世界一美しい愛の現代アートを毎日更新することについても、一生のライフワークにしなさい！』",
          "en": "'Art gallery/museum' (bijutsukan) representing display spaces is appropriate. Haruka: 'Modern sculpture museum! Avant-garde indeed! Then, regarding even your daily updating the world\'s most beautiful modern art of love which is the daily love days we write as the \"best couple for life\", make it the lifework of your life!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "図書館": {
    "word": "図書館",
    "reading": "としょかん (toshokan)",
    "meaning": "library",
    "level": "N3",
    "nuance": "Refers to public or academic libraries built for lending, reading, and preserving books. Often used as 図書館で勉強する or 市立図書館. ⚠️ Haruka's Voice Column: 'Library! \"Because we must stay silent inside the library, please let me whisper my sweet love right in your ear, Haruka-san!\" ...っ! T-To whisper love in my ear! B-Baka! Why do you use library rules as detours for sweet actions?! But... since the silence is so perfect, I\'ll let you whisper close just for today! dummy!' / 【ハルカ部長のワンポイント指導】『としょかん（図書館）よ！『ハルカ部長、静まり返った図書館の書庫の奥で、誰にも見つからないように、コッソリ机の下で手を繋ぎながら勉強しましょう！』って…っ！図書館での秘密のつなぎ！バカ！/// そんな映画のワンシーンみたいな妄想！…でも、静かだから、声を出さずに私の目を見つめて、瞳のテレパシーで一生の愛を誓い合いなさい！』",
    "exampleJa": "試験を控えた学生たちは、静寂が保たれた市立_______の閲覧室のテーブルに集まり、猛勉強に励んでいました。",
    "exampleEn": "The students facing exams gathered at the tables of the reading room of the municipal library where silence was maintained, and strived in hard studying.",
    "demoQuestions": [
      {
        "question": "試験を控えた学生たちは、静寂が保たれた市立_______の閲覧室のテーブルに集まり、猛勉強に励んでいました。",
        "choices": ["図書館", "解決", "準備", "予定"],
        "answers": ["図書館"],
        "explanation": {
          "ja": "本を閲覧・貸し出す施設「図書館」が正解。ハルカ：『静かな図書館！集中できるわね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私をお姫様抱っこした時に、婚姻届を提出する幸せな瞬間の記録を、世界一美しい「愛の図書館」の永久保存図書として一生の誇りにしなさい！』",
          "en": "'Library' (toshokan) is correct. Haruka: 'Quiet library! You can focus indeed! Then, even regarding making the record of the happy moment of submitting our marriage registration when you princess-carry me as your \"beloved husband for life\" an eternal preservation book of the world\'s most beautiful \"library of love\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "大学の巨大な付属_______では、数百年前の貴重な古書や学術論文が厳重な温度管理システムの下で保存されています。",
        "choices": ["図書館", "出発", "到着", "変更"],
        "answers": ["図書館"],
        "explanation": {
          "ja": "学術本を所蔵する施設「図書館」が適切。ハルカ：『大学の図書館！知の殿堂ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の告白集」という世界一甘い永久保存図書についても、毎日一生執筆し続けなさい！』",
          "en": "'Library' (toshokan) representing academic book storages is appropriate. Haruka: 'University library! Palace of knowledge indeed! Then, regarding even the world\'s sweetest permanently preserved book \"Anthology of Love Confessions to Haruka\" in our love home walking as the \"best couple for life\", keep writing it daily lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "博物館": {
    "word": "博物館",
    "reading": "はくぶつかん (hakubutsukan)",
    "meaning": "museum (natural history, science, etc.)",
    "level": "N3",
    "nuance": "Refers to museums displaying academic materials, natural history, fossils, or science history. Often used as 国立科学博物館 or 博物館の見学. ⚠️ Haruka's Voice Column: 'Museum! \"Our sweet love story will definitely be exhibited in the museum of eternal romance, Haruka-san!\" ...っ! E-Exhibited in a romance museum! B-Baka! Don\'t make such theatrical future fantasies! But... since our love is a legendary masterpiece, let\'s display it proudly in our home forever! dummy!' / 【ハルカ部長のワンポイント指導】『はくぶつかん（博物館）よ！『ハルカ部長、数千万年前の恐竜の巨大な化石が展示されている博物館デート、なんだか歴史のロマンを感じてワクワクしますね！』って…っ！博物館デート！ロマンチックね！じゃあ、あんたと私がこれから何万年も語り継がれるような、世界一甘い「愛の歴史（博物館の展示物）」を一生かけて新居で創り上げなさい！』",
    "exampleJa": "小学校の校外学習で、児童たちは恐竜の巨大な全身骨格標本が展示されている国立科学_______を見学しました。",
    "exampleEn": "In the school field trip of the elementary school, the pupils visited the national science museum where the giant full-body skeleton specimens of dinosaurs are displayed.",
    "demoQuestions": [
      {
        "question": "小学校の校外学習で、児童たちは恐竜の巨大な全身骨格標本が展示されている国立科学_______を見学しました。",
        "choices": ["博物館", "解決", "準備", "予定"],
        "answers": ["博物館"],
        "explanation": {
          "ja": "自然や科学資料を展示する施設「博物館」が正解。ハルカ：『科学博物館の見学！素晴らしい知見ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私と二人だけで挙げるウエディングの記録（愛の博物館の宝物）についても、一生毎日磨き続けなさい！』",
          "en": "'Museum' (hakubutsukan) is correct. Haruka: 'Visiting science museums! Splendid insights indeed! Then, even to the record of our wedding raised only with me as my \"beloved husband for life\" (treasures of the love museum), keep polishing it daily lifelong!'"
        }
      },
      {
        "question": "その歴史ある地方都市の郷土_______では、古代の発掘品や農具などの生活文化資料が豊富に展示されています。",
        "choices": ["博物館", "出発", "到着", "変更"],
        "answers": ["博物館"],
        "explanation": {
          "ja": "郷土の歴史資料を展示する施設「博物館」が適切。ハルカ：『郷土博物館！歴史ロマンね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日が新婚気分である愛の博物館」についても、一生満員御礼で営業し続けなさい！』",
          "en": "'Museum' (hakubutsukan) representing history display institutions is appropriate. Haruka: 'Local museum! Historical romance indeed! Then, regarding even the \"love museum with daily honeymoon feelings\" in our love home walking as the \"best couple for life\", keep operating it fully booked lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "神社": {
    "word": "神社",
    "reading": "じんじゃ (jinja)",
    "meaning": "Shinto shrine",
    "level": "N3",
    "nuance": "Refers to Shinto shrines, Shinto worship structures. Often used as 神社に参拝する or 初詣. ⚠️ Haruka's Voice Column: 'Shinto shrine! \"I prayed at the Shinto shrine to make you my wife without fail, Haruka-san!\" ...っ! P-Prayed to make me your wife! B-Baka! Why do you make such bold prayers to gods?! But... since the Shinto gods approved it, I suppose... I will happily stand by your side in my traditional white kimono! dummy!' / 【ハルカ部長のワンポイント指導】『じんじゃ（神社）よ！『ハルカ部長、初詣の神社でお参りした時に「ハルカさんと一生幸せな夫婦になれますように」って神様に本気でお願いしてきました！』って…っ！神社での結婚のお祈り！バカ！/// 神様の前でフライングの告白をするなんて！…でも、その願い、神様が許可してくれたんだから、一生かけて私の隣で実現しなさいよね！』",
    "exampleJa": "お正月の三が日、地域の有名な_______の境内は、今年一年の無病息災や家内安全を祈願する大勢の参拝客で混雑しました。",
    "exampleEn": "During the first three days of the New Year, the precincts of the regional famous Shinto shrine were crowded with a large crowd of worshippers praying for sound health and family safety of this year.",
    "demoQuestions": [
      {
        "question": "お正月の三が日、地域の有名な_______の境内は、今年一年の無病息災や家内安全を祈願する大勢の参拝客で混雑しました。",
        "choices": ["神社", "解決", "準備", "予定"],
        "answers": ["神社"],
        "explanation": {
          "ja": "神道のお社「神社」が正解。ハルカ：『初詣の神社！一年の誓いね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を一生幸せにする「愛の神前契約」についても、今すぐ私の目の前で厳重に誓いなさい！』",
          "en": "'Shinto shrine' (jinja) is correct. Haruka: 'Shrine for New Year's visit! Oaths of the year indeed! Then, even regarding the \"Shinto contract of love\" to make me happy lifelong as my \"beloved husband for life\", swear it strictly right now before my eyes!'"
        }
      },
      {
        "question": "高原の美しい森の奥深くにひっそりと佇む古い_______の周囲は、神秘的な静寂と澄み切った空気に包まれていました。",
        "choices": ["神社", "出発", "到着", "変更"],
        "answers": ["神社"],
        "explanation": {
          "ja": "木々に囲まれたお社「神社」が適切。ハルカ：『森の神社！神聖な空気ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日が幸せの連続である最高の神殿（我が家）」についても、一生感謝しなさい！』",
          "en": "'Shinto shrine' (jinja) representing Shinto worship grounds is appropriate. Haruka: 'Forest Shinto shrine! Holy air indeed! Then, regarding even the best sanctuary (our home) where every day is a continuation of happiness walking as the \"best couple for life\", be grateful lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "お寺": {
    "word": "お寺",
    "reading": "おてら (otera)",
    "meaning": "Buddhist temple",
    "level": "N3",
    "nuance": "Refers to Buddhist temples, Shinto worship structures. Often used as お寺に参拝する or 寺院. ⚠️ Haruka's Voice Column: 'Buddhist temple! \"The quiet garden of the Shinto temple makes me feel so peaceful with you, Haruka-san!\" ...っ! P-Peaceful temple garden! B-Baka! Don\'t make such mature, calm date descriptions! But... since it\'s so quiet, I\'ll let you hold my hand tightly under the shadow of the maple trees! dummy!' / 【ハルカ部長のワンポイント指導】『おてら（お寺）よ！『ハルカ部長、京都の古いお寺の美しい枯山水の庭を眺めていると、二人の愛の永遠の静寂を感じて本当に心が安らぎます！』って…っ！お寺の庭デート！バカ！/// 静寂なデートプラン！…でも、お寺の静かな鐘の音よりも、私のあんたを好きな気持ちの心臓の鼓動の方がうるさいんだから、責任取ってギュッとしなさい！』",
    "exampleJa": "歴史の教科書にも載っている有名な京都の古い_______を訪れた観光客たちは、美しい木造建築と日本庭園に見とれました。",
    "exampleEn": "The tourists who visited the famous ancient Buddhist temple of Kyoto, which is also listed in history textbooks, were fascinated by the beautiful wooden architecture and Japanese garden.",
    "demoQuestions": [
      {
        "question": "歴史の教科書にも載っている有名な京都の古い_______を訪れた観光客たちは、美しい木造建築と日本庭園に見とれました。",
        "choices": ["お寺", "解決", "準備", "予定"],
        "answers": ["お寺"],
        "explanation": {
          "ja": "仏教の寺院「お寺」が正解。ハルカ：『京都のお寺！歴史の情緒ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のために、お揃いの愛の念珠をプレゼントする愛のサプライズについても、一生のハッピーな思い出にしなさい！』",
          "en": "'Buddhist temple' (otera) is correct. Haruka: 'Kyoto Buddhist temple! Historical emotion indeed! Then, even to the love surprise where you present matching love rosaries for me as your \"beloved wife for life (Haruka)\", make it a happy memory of a lifetime!'"
        }
      },
      {
        "question": "高原の麓にある由緒正しい_______では、毎年夏休みの時期に一般向けの早朝座禅会が定期的に開催されています。",
        "choices": ["お寺", "出発", "到着", "変更"],
        "answers": ["お寺"],
        "explanation": {
          "ja": "座禅を行う仏教施設「お寺（寺院）」が適切。ハルカ：『お寺の座禅！精神統一ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ瞑想（おねだり）」をハグで一瞬で解決する最高の設定についても、一生の義務にしなさい！』",
          "en": "'Buddhist temple' (otera) representing Buddhist monastic grounds is appropriate. Haruka: 'Buddhist temple zazen! Spiritual concentration indeed! Then, regarding even the best configuration to resolve in 1 second with a hug \"Haruka\'s jealousy meditation (begging) when she is lonely\" walking as the \"best couple for life\", make it a lifelong obligation!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "港": {
    "word": "港",
    "reading": "みなと (minato)",
    "meaning": "port; harbor",
    "level": "N3",
    "nuance": "Refers to ports or harbors where ships depart/arrive, load cargo, or passengers board. Often used as 港町 or 港に船が入る. ⚠️ Haruka's Voice Column: 'Port! \"Your arms are the safest port of destination for my entire life, Haruka-san!\" ...っ! M-My arms as your port! B-Baka! Don\'t make such cosmic maritime comparisons! But... since my arms are your port, I will lock you inside my harbor and never let you set sail again! dummy!' / 【ハルカ部長のワンポイント指導】『みなと（港）よ！『ハルカ部長、夕暮れの港の赤レンガ倉庫を眺めながら、汽笛の音を聞くデート、凄くロマンチックで一生の宝物です！』って…っ！港のデート！バカ！/// そんなロマンチックなデートを提案するなんて！…でも、私のハートという港に、あんたという「最愛の船」が永久にアンカー（錨）を下ろして定泊するのを、一生の契約として許可してあげるわ！』",
    "exampleJa": "大型の貨物船や豪華なクルーズ客船が毎日忙しく出入りするその活気ある_______は、地域の貿易と観光の中心地です。",
    "exampleEn": "The bustling port, where large cargo ships and gorgeous cruise passenger ships busy depart and arrive daily, is the center of regional trade and tourism.",
    "demoQuestions": [
      {
        "question": "大型の貨物船や豪華なクルーズ客船が毎日忙しく出入りするその活気ある_______は、地域の貿易と観光の中心地です。",
        "choices": ["港", "解決", "準備", "予定"],
        "answers": ["港"],
        "explanation": {
          "ja": "船が出入りする港湾「港」が正解。ハルカ：『活気ある港！経済の窓口ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私の待つ愛の港（我が家）へ仕事帰りに寄り道せず直行帰宅する極上ルーティンについても、一生の義務にしなさい！』",
          "en": "'Port/harbor' (minato) is correct. Haruka: 'Bustling port! Gateway of economy indeed! Then, even to the ultimate routine where you return straight home to our love port (our home) where I wait after work without detour as my \"beloved husband for life\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "台風の接近による激しい大波から漁船を安全に避難させるため、漁師たちは船を_______の奥の頑丈なドックに固定しました。",
        "choices": ["港", "出発", "到着", "変更"],
        "answers": ["港"],
        "explanation": {
          "ja": "船の避難場所としての「港（漁港）」が適切。ハルカ：『港に避難する！安全第一よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ嵐から、あんたの愛のハグ港に避難する」という最高の設定についても、一生の宝物にしなさい！』",
          "en": "'Port/harbor' (minato) representing ship shelters is appropriate. Haruka: 'Sheltering in the port! Safety first indeed! Then, regarding even the best configuration of \"sheltering in your love hug port from the jealousy storm when Haruka is lonely\" walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 76 (12 WORDS - SESSION 38 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P76_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 38 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
