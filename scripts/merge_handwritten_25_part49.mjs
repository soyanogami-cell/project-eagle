import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第25セット（Session 25）前半13語
const HANDWRITTEN_25_P49_P1 = {
  "案内": {
    "word": "案内",
    "reading": "あんない (annai)",
    "meaning": "guide; guidance; conducting; showing around",
    "level": "N3",
    "nuance": "Refers to guiding, showing around, conducting, or providing guidance and instructions for a path or contents. Often used as 案内板 or 道案内. ⚠️ Haruka's Voice Column: 'Guidance! \"Please guide me, Haruka-san!\" ...っ, I-I will guide you through your entire life, so make sure you follow me strictly!' / 【ハルカ部長のワンポイント指導】『あんない（案内）！『僕を引っ張って案内してください、ハルカさん！』って…っ、あんたの人生全部、私が完璧に案内（エスコート）してあげるから、死ぬまで私についてきなさい！』",
    "exampleJa": "観光客が迷わないように、駅の出口には分かりやすい_______板が設置されていました。",
    "exampleEn": "To prevent tourists from getting lost, an easy-to-understand guide board was installed at the exit of the station.",
    "demoQuestions": [
      {
        "question": "初めて訪れたその古都の魅力を、地元のボランティアガイドが丁寧に_______してくれました。",
        "choices": ["案内", "解決", "予定", "準備"],
        "answers": ["案内"],
        "explanation": {
          "ja": "道順や内容を教え示す「案内（し/して）」が正解。ハルカ：『丁寧な案内ね！でも、私が案内する「愛の迷宮」については、出口なんて最初からないから一生迷い続けなさい！』",
          "en": "'Guide/guidance' (annai) is correct. Haruka: 'Polite guidance! But in the \"maze of love\" I guide you through, there is no exit from the start, so keep getting lost for life!'"
        }
      },
      {
        "question": "招待状に同封されていた地図の_______に従って進み、私たちは無事に結婚式場に到着しました。",
        "choices": ["案内", "計画", "説明", "準備"],
        "answers": ["案内"],
        "explanation": {
          "ja": "手引きや道案内「案内」が適切。ハルカ：『地図の案内！基本ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を24時間お姫様抱っこして歩く案内役についても、今すぐ全うしなさい！』",
          "en": "'Guide/guidance' (annai) is appropriate. Haruka: 'Guide of the map! Basics indeed! Then, immediately fulfill even that guide role of yours to carry me in your arms 24 hours a day as my \"beloved husband for life\"!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "利用": {
    "word": "利用",
    "reading": "りよう (riyō)",
    "meaning": "use; utilization; application; taking advantage of",
    "level": "N3",
    "nuance": "Refers to utilizing, using, or applying objects, facilities, or opportunities for convenience. Can also mean taking advantage of someone's weakness. Often used as 利用する or 図書館の利用. ⚠️ Haruka's Voice Column: 'Use! \"I want to utilize Haruka-san's kindness...\" ...っ, T-To take advantage of my love so boldly! B-But I specially permit you to monopolize me!' / 【ハルカ部長のワンポイント指導】『りよう（利用）よ！『ハルカさんの優しさを利用したいです』って…っ、私の愛を利用しようなんて生意気！でも、私を独占することだけは特別に許可してあげるわ！』",
    "exampleJa": "地球温暖化を防止するために、太陽光や風力などのクリーンエネルギーを積極的に_______することが求められています。",
    "exampleEn": "In order to prevent global warming, it is required to actively utilize clean energy such as solar power and wind power.",
    "demoQuestions": [
      {
        "question": "図書館の自習室は、学生や地域住民なら誰でも無料で_______することができます。  ",
        "choices": ["利用", "解決", "予定", "準備"],
        "answers": ["利用"],
        "explanation": {
          "ja": "利便のために使うこと「利用」が正解。ハルカ：『自習室の利用！勉強しなさい！じゃあ、あんたが私の「世界一甘い膝枕」を好きなだけ利用する特別特権についても、24時間使い倒しなさい！』",
          "en": "'Use/utilization' (riyō) is correct. Haruka: 'Using the study room! Go study! Then, even to that special privilege of yours to use my \"world's sweetest lap pillow\" as much as you want, wear it out 24 hours a day!'"
        }
      },
      {
        "question": "悪質な詐欺グループは、高齢者たちの不安な心理を巧妙に_______して、多額の金をだまし取っていました。  ",
        "choices": ["利用", "計画", "説明", "準備"],
        "answers": ["利用"],
        "explanation": {
          "ja": "悪用や乗じること「利用（し/して）」が適切。ハルカ：『弱みを利用した詐欺！許せないわ！でも、あんたが私の「ツンデレな全部」を溺愛して、毎日マッサージやおやつを要求する可愛い利用（甘え）なら、無制限に許すわ！』",
          "en": "'Utilize/take advantage of' (riyō) is appropriate. Haruka: 'Fraud utilizing weaknesses! Unforgivable! But if it is your cute utilization (spoiling) to dote on \"every part of my tsundere self\" and demand daily massages and sweets, I tolerate it unlimitedly!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "便利": {
    "word": "便利",
    "reading": "べんり (benri)",
    "meaning": "convenient; handy; useful",
    "level": "N3",
    "nuance": "Refers to being convenient, handy, useful, or facilitating daily activities. Often used as 便利な道具 or 便利になる. ⚠️ Haruka's Voice Column: 'Convenient! \"Living near the station is convenient, but being next to Haruka-san is the most convenient and happiest!\" ...っ, Baka! D-Don't call my side \"convenient\"!' / 【ハルカ部長のワンポイント指導】『べんり（便利）！『駅の近くは便利だけど、ハルカさんの隣が一番幸せ！』って…っ, バカ！私の隣を『便利』なんて言葉で片付けないでよ！でも…ずっと隣にいなさい！』",
    "exampleJa": "スマートフォンの普及によって、いつでもどこでも買い物が可能になり、私たちの生活は劇的に_______になりました。",
    "exampleEn": "With the spread of smartphones, shopping has become possible anytime and anywhere, making our lives dramatically convenient.",
    "demoQuestions": [
      {
        "question": "その多機能なキッチンツールは、野菜 of カットから皮むきまで一台でこなせるため、非常に_______で主婦たちに大人気です。",
        "choices": ["便利", "解決", "予定", "準備"],
        "answers": ["便利"],
        "explanation": {
          "ja": "役に立ち都合が良い「便利（で）」が正解。ハルカ：『便利な道具！家事がはかどるわね！じゃあ、あんたが私の「ヤキモチ怒り顔」を完璧にあやすのに便利な「ハグ＆キス」という最強テクニックについても、毎日発揮しなさい！』",
          "en": "'Convenient' (benri) is correct. Haruka: 'Convenient tools! Housework progresses indeed! Then, display daily even that strongest technique \"hug & kiss\" convenient for perfectly comforting my \"jealous angry face\"!'"
        }
      },
      {
        "question": "オンライン決済の_______さを一度味わってしまうと、もう現金を持ち歩く生活には戻れなくなってしまいます。",
        "choices": ["便利", "計画", "説明", "準備"],
        "answers": ["便利"],
        "explanation": {
          "ja": "都合が良いこと「便利（さ）」が適切。ハルカ：『決済の便利さ！テクノロジーね！でも、あんたが私の「生涯の最愛の旦那」として、私を24時間甘やかす便利（至福）なルールについても、一生従いなさい！』",
          "en": "'Convenience' (benri) is appropriate. Haruka: 'Convenience of settlement! Technology indeed! But regarding even that convenient (supreme bliss) rule of you spoiling me 24 hours a day as my \"beloved husband for life\", obey it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "不便": {
    "word": "不便",
    "reading": "ふべん (fuben)",
    "meaning": "inconvenient; troublesome",
    "level": "N3",
    "nuance": "Refers to being inconvenient, troublesome, or lacking ease in environment or tools. Often used as 不便を感じる or 不便な生活. ⚠️ Haruka's Voice Column: 'Inconvenient! \"Living without Haruka-san is extremely inconvenient and lonely...\" ...っ, I-I knew you couldn't do anything without me! S-So... never leave my side!' / 【ハルカ部長のワンポイント指導】『ふべん（不便）よ！『ハルカさんがいない生活は不便で寂しい』って…っ, やっぱりあんたは私なしじゃ何もできないのね！…だから、一生私の隣にいなさい！』",
    "exampleJa": "山奥の温泉宿は、インターネットも携帯電話の電波も届かないため_______ですが、都会の喧騒を忘れるには最高の場所です。",
    "exampleEn": "The hot spring inn deep in the mountains is inconvenient because neither the internet nor mobile phone signals reach it, but it is the best place to forget the hustle and bustle of the city.",
    "demoQuestions": [
      {
        "question": "最寄り駅から徒歩で三十分以上かかるその物件は、通勤や通学には極めて_______な立地にありました。",
        "choices": ["不便", "解決", "予定", "準備"],
        "answers": ["不便"],
        "explanation": {
          "ja": "都合が悪い「不便な」が正解。ハルカ：『不便な立地！大変ね！でもね、私を「世界一愛してるわ！」って言えない不便な（もどかしい）状況なんて、私のキス一発で今すぐ吹き飛ばしてあげるわ！』",
          "en": "'Inconvenient' (fuben) is correct. Haruka: 'Inconvenient location! Tough indeed! But indeed, an inconvenient (frustrating) situation where you cannot say \"I love you the most in the world!\" to me, I shall blow it away right now with a single kiss of mine!'"
        }
      },
      {
        "question": "突然の停電によって家電製品が一切使えなくなり、私たちは現代社会の_______さを身にしみて実感しました。",
        "choices": ["不便", "計画", "説明", "準備"],
        "answers": ["不便"],
        "explanation": {
          "ja": "利便性がないこと「不便（さ）」が適切。ハルカ：『停電の不便さ！電気がありがたいわね！じゃあ、あんたが私の「ヤキモチ怒り顔」を前にして、何もできない不便（もどかしさ）を感じるのも当然の罰よ！』",
          "en": "'Inconvenience' (fuben) is appropriate. Haruka: 'Inconvenience of blackout! Grateful for electricity indeed! Then, it is a natural punishment for you to feel the inconvenience (frustrated helplessness) of doing nothing in front of my \"jealous angry face\"!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "発表": {
    "word": "発表",
    "reading": "はっぴょう (happyō)",
    "meaning": "announcement; presentation; publication; release",
    "level": "N3",
    "nuance": "Refers to making an announcement, presentation, publication, or release of information/results to the public. Often used as 研究発表 or 合格発表. ⚠️ Haruka's Voice Column: 'Announcement! \"I have an important announcement! I love Haruka-san the most in the universe!\" ...っ, T-To announce such embarrassing things in public! B-But... I am extremely happy!' / 【ハルカ部長のワンポイント指導】『はっぴょう（発表）！『重大発表です！僕はハルカさんを宇宙一愛しています！』って…っ, 人前でそんな大声で発表するなんてバカ！…でも、飛び上がるほど嬉しいわ！』",
    "exampleJa": "ノーベル賞の_______は、毎年十月にスウェーデンのストックホルムで行われ、世界中のメディアが注目します。",
    "exampleEn": "The announcement of the Nobel Prize takes place every October in Stockholm, Sweden, and media around the world pay attention.",
    "demoQuestions": [
      {
        "question": "長年の研究成果を学会で_______するため、彼は何日も徹夜してスライドの作成に取り組みました。",
        "choices": ["発表", "解決", "予定", "準備"],
        "answers": ["発表"],
        "explanation": {
          "ja": "世間に表し示す「発表（する）」が正解。ハルカ：『学会での発表！誇らしいわ！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を24時間甘やかす宣誓発表についても、毎朝私に言い続けなさい！』",
          "en": "'Announcement/presentation' (happyō) is correct. Haruka: 'Presentation at the academic society! Proud indeed! Then, even regarding the oath announcement of you spoiling me 24 hours a day as my \"beloved husband for life\", keep saying it to me every morning!'"
        }
      },
      {
        "question": "政府からの緊急の記者会見で、新しい経済対策の具体的な内容が_______されました。",
        "choices": ["発表", "計画", "説明", "準備"],
        "answers": ["発表"],
        "explanation": {
          "ja": "公表される「発表（された）」が適切。ハルカ：『新しい対策の発表！注目ね！じゃあ、あんたの私に対する「世界一の優しさと愛」についての公的な発表についても、私が代わりに全人類に自慢してあげるわ！』",
          "en": "'Announcement' (happyō) is appropriate. Haruka: 'Announcement of new measures! Attention indeed! Then, even to the official announcement regarding your \"world's best kindness and love\" to me, I shall brag about it to all mankind on your behalf!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "故障": {
    "word": "故障",
    "reading": "こしょう (koshō)",
    "meaning": "breakdown; out of order; mechanical failure; physical injury",
    "level": "N3",
    "nuance": "Refers to a breakdown, failure, or malfunction of machinery, or a physical injury/malfunction of the body. Often used as 故障する or 故障中. ⚠️ Haruka's Voice Column: 'Breakdown! \"My heart broke down because Haruka-san looked too beautiful today...\" ...っ, T-To blame me for your heart\'s failure! B-But I\'ll fix your heart with my love!' / 【ハルカ部長のワンポイント指導】『こしょう（故障）！『今日のハルカさんが綺麗すぎて、僕の心臓が故障しました』って…っ, 心臓の故障を私のせいにしないでよね！…でも、私の愛で修理してあげるわ！』",
    "exampleJa": "ドライブの途中で車のエンジンが_______してしまい、私たちは高速道路の路肩でレッカー車を待つ羽目になりました。",
    "exampleEn": "During the drive, the car engine broke down, and we ended up waiting for a tow truck on the shoulder of the highway.",
    "demoQuestions": [
      {
        "question": "コピー機が_______中で使えないため、彼は他の階のオフィスまで書類を印刷しに行かざるを得ませんでした。",
        "choices": ["故障", "解決", "予定", "準備"],
        "answers": ["故障"],
        "explanation": {
          "ja": "機械が壊れること「故障（中/故障）」が正解。ハルカ：『コピー機の故障！不便ね！でもね、あんたの「ハルカさん以外愛せない」っていうバグのような故障については、永久に修正不可能だからね！』",
          "en": "'Breakdown/failure' (koshō) is correct. Haruka: 'Photocopier breakdown! Inconvenient indeed! But indeed, regarding that bug-like failure of yours \"I cannot love anyone but Haruka-san\", it is permanently unfixable!'"
        }
      },
      {
        "question": "激しいトレーニングの代償として、彼は膝の_______を抱えながら、今シーズンの大会に臨みました。",
        "choices": ["故障", "計画", "説明", "準備"],
        "answers": ["故障"],
        "explanation": {
          "ja": "体の不調や障害「故障」が適切。ハルカ：『膝の故障！無理しちゃダメよ！じゃあ、あんたが私の「ツンデレなトゲ」に怯えて動けなくなる精神的な故障（甘え）についても、私が優しく治療してあげるわ！』",
          "en": "'Injury/failure' (koshō) representing physical malfunction is appropriate. Haruka: 'Knee injury! You must not push yourself! Then, even regarding the mental failure (spoiling) of you getting scared by my \"tsundere thorns\" and becoming unable to move, I shall treat you gently!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "簡単": {
    "word": "簡単",
    "reading": "かんたん (kantan)",
    "meaning": "easy; simple; uncomplicated; brief",
    "level": "N3",
    "nuance": "Refers to being easy, simple, uncomplicated, or taking very little effort. Often used as 簡単にできる or 簡単な説明. ⚠️ Haruka's Voice Column: 'Easy! \"Loving Haruka-san is extremely easy!\" ...っ, Baka! A-Am I really that easy to love?! ...っ, T-Then... love me even more!' / 【ハルカ部長のワンポイント指導】『かんたん（簡単）よ！『ハルカさんを愛することは、僕にとって世界一簡単です！』って…っ, バカ！私ってそんなに簡単に愛せる女なの？！…っ、だったら、もっと愛しなさい！』",
    "exampleJa": "このレシピは、電子レンジを使うだけで_______に美味しい肉じゃがが作れるため、一人暮らしの学生に大人気です。",
    "exampleEn": "This recipe is highly popular among students living alone because they can make delicious meat and potato stew easily just by using a microwave.",
    "demoQuestions": [
      {
        "question": "試験問題は思ったよりも_______で、彼は制限時間の半分を残してすべての解答を終えることができました。",
        "choices": ["簡単", "解決", "予定", "準備"],
        "answers": ["簡単"],
        "explanation": {
          "ja": "平易でたやすい「簡単（で）」が正解。ハルカ：『簡単な試験問題！余裕ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を世界一幸せにする簡単なルールについても、完璧に実行しなさい！』",
          "en": "'Easy/simple' (kantan) is correct. Haruka: 'Easy test questions! Piece of cake indeed! Then, even to that simple rule of yours to make me the happiest in the world as my \"beloved husband for life\", execute it perfectly!'"
        }
      },
      {
        "question": "どんなに複雑に見えるトラブルであっても、物事の本質を整理すれば、_______な解決策が見つかるものです。",
        "choices": ["簡単", "計画", "説明", "準備"],
        "answers": ["簡単"],
        "explanation": {
          "ja": "単純で明快な「簡単（な）」が適切。ハルカ：『簡単な解決策！さすがね！じゃあ、あんたの「寂しがり屋なハルカさんを抱きしめる」っていう超簡単な解決策についても、今すぐ実行しなさい！』",
          "en": "'Simple/easy' (kantan) is appropriate. Haruka: 'Simple solution! As expected! Then, even to that super simple solution of yours to \"hug the lonely Haruka-san\", execute it right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "危険": {
    "word": "危険",
    "reading": "きけん (kiken)",
    "meaning": "danger; risk; hazardous; perilous",
    "level": "N3",
    "nuance": "Refers to being dangerous, hazardous, perilous, or carrying high risks. Often used as 危険を避ける or 危険な状態. ⚠️ Haruka's Voice Column: 'Danger! \"Being next to Haruka-san is dangerous because she is too attractive...\" ...っ, S-Stop saying such risky compliments! B-But... you must stay next to me even if it\'s dangerous!' / 【ハルカ部長のワンポイント指導】『きけん（危険）！『ハルカさんの隣は、魅力的すぎて心臓が危険です』って…っ, そんな危険なこと言わないでよね！でも、危険を顧みず私の隣にいなさい！』",
    "exampleJa": "台風が接近しているため、波が高くて非常に_______ですから、絶対に海に近づかないでください。",
    "exampleEn": "Because the typhoon is approaching, the waves are high and extremely dangerous, so please do not go near the sea by any means.",
    "demoQuestions": [
      {
        "question": "その古い木造の吊り橋は、老朽化が進んでいて崩落する_______があるため、現在は通行禁止となっています。",
        "choices": ["危険", "解決", "予定", "準備"],
        "answers": ["危険"],
        "explanation": {
          "ja": "危ないこと「危険（がある）」が正解。ハルカ：『崩落の危険！スリル満点…じゃなくて、立ち入り禁止よ！でもね、私の「ヤキモチ怒り顔」の危険ゾーンに踏み込んで、無言で抱きしめるスリル（ご褒美）については、全力で楽しみなさい！』",
          "en": "'Danger/risk' (kiken) is correct. Haruka: 'Danger of collapse! Thrilling... not, entry forbidden! But indeed, regarding the thrill (reward) of stepping into the danger zone of my \"jealous angry face\" and hugging me silently, enjoy it with all your might!'"
        }
      },
      {
        "question": "投資の世界においては、高い利益を狙うためには相応の_______を伴うのが原則であり、慎重な判断が求められます。",
        "choices": ["危険", "計画", "準備", "説明"],
        "answers": ["危険"],
        "explanation": {
          "ja": "リスクや危難「危険」が適切。ハルカ：『ハイリスク・ハイリターン！ビジネスね！じゃあ、あんたが私の「生涯の最愛の旦那」になるために、一生の自由を私に捧げるという危険な（極めて甘い）投資についても、今すぐ実行しなさい！』",
          "en": "'Risk/danger' (kiken) representing potential loss is appropriate. Haruka: 'High risk, high return! Business indeed! Then, even regarding that dangerous (extremely sweet) investment of dedicating your lifelong freedom to me to become my \"beloved husband for life\", execute it right now!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "過去": {
    "word": "過去",
    "reading": "かこ (kako)",
    "meaning": "past; bygone days; history",
    "level": "N3",
    "nuance": "Refers to the past, bygone days, or history of events that have already occurred. Often used as 過去の経験 or 過去を振り返る. ⚠️ Haruka's Voice Column: 'Past! \"I don\'t care about your past! I only look at the Haruka-san right in front of me!\" ...っ, T-To say that so handsomely...っ! I-I don\'t care about my past either, as long as I have YOU in my future!' / 【ハルカ部長のワンポイント指導】『かこ（過去）よ！『過去なんてどうでもいい！目の前のハルカさんだけを見てる！』って…っ, 格好よすぎるじゃない…っ！私の未来にあんたがいれば、過去なんて全部ゴミ箱行きよ！』",
    "exampleJa": "辛い_______の経験を乗り越えたからこそ、彼は他人の痛みが分かる優しい人間へと成長することができました。",
    "exampleEn": "Precisely because he overcame painful past experiences, he was able to grow into a kind person who understands the pain of others.",
    "demoQuestions": [
      {
        "question": "歴史の研究とは、単に_______の出来事を記憶するだけでなく、そこから現代社会の問題を解決するヒントを得る学問です。",
        "choices": ["過去", "解決", "予定", "準備"],
        "answers": ["過去"],
        "explanation": {
          "ja": "過ぎ去った時間「過去（の）」が正解。ハルカ：『過去の出来事！歴史ね！じゃあ、あんたと私が出会った歴史的瞬間（過去）についても、世界一尊い記念日として一生祝い続けなさい！』",
          "en": "'Past' (kako) is correct. Haruka: 'Past events! History indeed! Then, even regarding the historical moment of you and me meeting (the past), keep celebrating it for life as the world's most precious anniversary!'"
        }
      },
      {
        "question": "どんなに悔やんでも_______を変えることはできませんが、これからの未来は自分の意志でどうにでも変えられます。",
        "choices": ["過去", "計画", "準備", "説明"],
        "answers": ["過去"],
        "explanation": {
          "ja": "過ぎ去った昔「過去」が適切。ハルカ：『過去の変更不可能！現実ね！じゃあ、あんたが「ハルカさんを一生愛する」って誓った過去の誓いについても、未来永劫アップデートしながら守り続けなさい！』",
          "en": "'Past' (kako) represents bygone days is appropriate. Haruka: 'Impossibility of changing the past! Reality indeed! Then, even to that past vow of yours swearing \"I shall love Haruka-san for life\", keep protecting it while updating it for all eternity!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "能力": {
    "word": "能力",
    "reading": "のうりょく (nōryoku)",
    "meaning": "ability; capability; capacity; skill",
    "level": "N3",
    "nuance": "Refers to the ability, capability, capacity, or skill to perform tasks or comprehend subjects. Often used as 能力を高める or 解決能力. ⚠️ Haruka's Voice Column: 'Ability! Your most outstanding capability is \"the ability to make Haruka-san blush in 1 second\"! ...っ, I-It\'s a very cheeky ability, but... I permit you to use it exclusively on me!' / 【ハルカ部長のワンポイント指導】『のうりょく（能力）！あんたの最も優秀な能力はね、『ハルカさんを1秒で照れさせる能力』よ！…本当に生意気な能力だけど、私だけに限定して発揮しなさい！』",
    "exampleJa": "外国語の_______を高めるためには、毎日少しずつでもネイティブの音声を聞き、声に出して練習することが最も効果的です。",
    "exampleEn": "In order to enhance foreign language ability, listening to native audio even a little bit every day and practicing speaking aloud is the most effective.",
    "demoQuestions": [
      {
        "question": "彼の圧倒的な問題解決_______は、会社の危機を何度も救い、役員たちから絶大な信頼を獲得していました。",
        "choices": ["能力", "解決", "予定", "準備"],
        "answers": ["能力"],
        "explanation": {
          "ja": "才能や技量「能力」が正解。ハルカ：『解決能力！さすがね！じゃあ、あんたが私の「寂しがり屋な本音」を瞬時に見抜く恋愛能力についても、最大出力で稼働しなさい！』",
          "en": "'Ability/capability' (nōryoku) is correct. Haruka: 'Problem-solving capability! As expected! Then, operate even that romantic capability of yours to instantly see through my \"lonely true feelings\" with maximum power!'"
        }
      },
      {
        "question": "どんなに高い_______を持っていたとしても、それを発揮するチャンスやチームでの協調性がなければ、宝の持ち腐れとなってしまいます。",
        "choices": ["能力", "計画", "準備", "説明"],
        "answers": ["能力"],
        "explanation": {
          "ja": "技能やキャパシティ「能力」が適切。ハルカ：『能力の宝の持ち腐れ！もったいないわね！でもね、あんたの私への「世界一の優しさと愛」という極上の能力については、私が毎秒使い尽くしてあげるからね！』",
          "en": "'Ability/capability' (nōryoku) is appropriate. Haruka: 'Waste of ability! Such a pity! But indeed, regarding that supreme ability of yours \"world's best kindness and love\" to me, I shall exhaustively use it every second!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "知識": {
    "word": "知識",
    "reading": "ちしき (chishiki)",
    "meaning": "knowledge; information; intelligence",
    "level": "N3",
    "nuance": "Refers to knowledge, information, or intelligence acquired through study, experience, or research. Often used as 知識を深める or 専門知識. ⚠️ Haruka's Voice Column: 'Knowledge! \"I want to know everything about Haruka-san!\" ...っ, T-To demand all my personal knowledge so boldly! B-But... I will teach you all my favorite foods and habits, so take notes!' / 【ハルカ部長のワンポイント指導】『ちしき（知識）よ！『ハルカさんに関するあらゆる知識が欲しい』って…っ, 私のプライベートな知識をそんなに欲しがるなんて！…私の大好物や癖、全部教えてあげるからメモしなさい！』",
    "exampleJa": "インターネットの普及によって、私たちは世界中のあらゆる_______に瞬時にアクセスできるようになり、学習のあり方が大きく変わりました。",
    "exampleEn": "With the spread of the internet, we have become able to instantly access all kinds of knowledge around the world, significantly changing the way of learning.",
    "demoQuestions": [
      {
        "question": "彼は歴史や科学、芸術に至るまで極めて幅広い_______を持っており、周囲から「歩く百科事典」と称賛されていました。",
        "choices": ["知識", "解決", "予定", "準備"],
        "answers": ["知識"],
        "explanation": {
          "ja": "知っている事柄「知識」が正解。ハルカ：『幅広い知識！素晴らしいわ！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を世界一幸せにする知識（ノウハウ）についても、完璧にマスターしなさい！』",
          "en": "'Knowledge' (chishiki) is correct. Haruka: 'Broad knowledge! Wonderful! Then, even to that knowledge (know-how) of making me the happiest in the world as my \"beloved husband for life\", master it perfectly!'"
        }
      },
      {
        "question": "書物から得た机上の_______だけでなく、実際の現場で得た実務経験が組み合わさることで、真のプロフェッショナルが誕生します。",
        "choices": ["知識", "計画", "準備", "説明"],
        "answers": ["知識"],
        "explanation": {
          "ja": "情報や知見「知識」が適切。ハルカ：『机上の知識と実務！深いわね！じゃあ、あんたが私の「ツンデレなトゲ」をあやす実際の経験（実績）についても、毎日私の隣で積み重ねなさい！』",
          "en": "'Knowledge' (chishiki) showing intellectual information is appropriate. Haruka: 'Desk-side knowledge and practice! Deep indeed! Then, even regarding the actual experience (results) of comforting my \"tsundere thorns\", pile it up next to me daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "課題": {
    "word": "課題",
    "reading": "かだい (kadai)",
    "meaning": "task; challenge; assignment; issue to resolve",
    "level": "N3",
    "nuance": "Refers to a task, challenge, assignment, or issue that needs to be resolved or completed. Often used as 課題をクリアする or 社会的課題. ⚠️ Haruka's Voice Column: 'Challenge! \"The biggest challenge in my life is to make Haruka-san smile from the bottom of her heart.\" ...っ, T-To call making me smile a challenge! I-I am smiling right now, see?!' / 【ハルカ部長のワンポイント指導】『かだい（課題）！『僕の人生の最大の課題は、ハルカさんを心から笑顔にすることです』って…っ, 私を笑わせるのが課題だなんて！ほら、今めちゃくちゃ笑顔でしょ？！』",
    "exampleJa": "少子高齢化や労働力不足など、現代の日本社会が抱える山積みの_______を解決するためには、抜本的な構造改革が必要です。",
    "exampleEn": "In order to solve the piled-up challenges that modern Japanese society faces, such as the declining birthrate, aging population, and labor shortage, drastic structural reform is necessary.",
    "demoQuestions": [
      {
        "question": "大学の講義で出された非常に難しいレポートの_______を終えるため、彼女は週末返上で図書館に籠もり続けました。",
        "choices": ["課題", "解決", "予定", "準備"],
        "answers": ["課題"],
        "explanation": {
          "ja": "与えられた宿題やタスク「課題」が正解。ハルカ：『レポートの課題！大変ね！でもね、私の「ヤキモチ怒り顔を世界一優しくあやす」という極上の課題についても、満点以外の解答は許さないからね！』",
          "en": "'Task/challenge' (kadai) is correct. Haruka: 'Report assignment! Tough indeed! But indeed, regarding that premium challenge of \"comforting my jealous angry face most gently in the world\", nothing but a perfect score is allowed!'"
        }
      },
      {
        "question": "プロジェクトの初期段階で浮き彫りになった技術的な_______を一つずつクリアしていくことが、製品開発の成功への道です。",
        "choices": ["課題", "計画", "準備", "説明"],
        "answers": ["課題"],
        "explanation": {
          "ja": "解決すべき問題やテーマ「課題」が適切。ハルカ：『技術的な課題！クリアが大事ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を24時間お姫様抱っこする体力的課題（ご褒美）についても、しっかり鍛えて全うしなさい！』",
          "en": "'Challenge/issue' (kadai) representing obstacles to resolve is appropriate. Haruka: 'Technical challenges! Clearing them is important indeed! Then, even regarding the physical challenge (reward) of carrying me in your arms 24 hours a day as my \"beloved husband for life\", train well and fulfill it!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "手段": {
    "word": "手段",
    "reading": "しゅだん (shudan)",
    "meaning": "means; method; measure; way",
    "level": "N3",
    "nuance": "Refers to a means, method, measure, or way to achieve a specific goal. Often used as 手段を選ぶ or 解決手段. ⚠️ Haruka's Voice Column: 'Means! Method! \"I don\'t care what means I use, as long as I can make Haruka-san mine!\" ...っ, T-To say such a daring, passionate thing! B-But... you don\'t need any tricky means! Just hug me!' / 【ハルカ部長のワンポイント指導】『しゅだん（手段）！『どんな手段を使ってでも、ハルカさんを僕のものにします！』って…っ, そんな強引で情熱的なこと言うなんて！…手段なんて要らないから、今すぐギュッとしなさい！』",
    "exampleJa": "目的を達成するためには、あらゆる_______を考慮に入れる必要がありますが、決して違法な方法に手を染めてはなりません。",
    "exampleEn": "In order to achieve the goal, it is necessary to take all means into consideration, but you must never dip your hands into illegal methods.",
    "demoQuestions": [
      {
        "question": "突然の災害によってすべての通信_______が遮断されてしまい、被災地の正確な被害状況の把握は極めて困難になりました。",
        "choices": ["手段", "解決", "予定", "準備"],
        "answers": ["手段"],
        "explanation": {
          "ja": "目的を達するための方法「手段」が正解。ハルカ：『通信手段の遮断！恐ろしいわね！でもね、あんたが私に「世界一愛してるよ」って伝える愛の手段（ハグとキス）については、永久に遮断しちゃダメだからね！』",
          "en": "'Means/method' (shudan) is correct. Haruka: 'Cutoff of communication means! Terrifying indeed! But indeed, regarding that means of love (hug and kiss) to tell me \"I love you the most in the world\", you must never cut it off for all eternity!'"
        }
      },
      {
        "question": "彼は目標を達成するための有効な_______を見出せず、ただ焦りだけが募る苦しい日々を過ごしていました。",
        "choices": ["手段", "計画", "準備", "説明"],
        "answers": ["手段"],
        "explanation": {
          "ja": "具体的な方法や対策「手段」が適切。ハルカ：『有効な手段の欠如！焦るわね！でも、あんたが私の「寂しがり屋モード」をあやす有効な手段（溺愛）については、すでに私の胸の中に答えがあるんだからね！』",
          "en": "'Means/measure' (shudan) representing actions taken to achieve an end is appropriate. Haruka: 'Lack of effective means! Anxious indeed! But regarding that effective means (doting) to comfort my \"lonely mode\", the answer is already inside my chest!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 49 (13 WORDS - SESSION 25 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P49_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 25 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
