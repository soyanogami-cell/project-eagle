import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第48セット（Session 48）後半12語
const HANDWRITTEN_25_P96_P2 = {
  "理解する": {
    "word": "理解する",
    "reading": "りかいする (rikai suru)",
    "meaning": "to understand; to comprehend; to grasp; to make out",
    "level": "N3",
    "nuance": "Refers to understanding logical information, comprehending a business request, grasping human feelings, or making out a complex system architecture. Transitive verb. Often used as 仕組みを理解する or 相手を理解する. ⚠️ Haruka's Voice Column: 'To understand/comprehend! \"I understand your sweet true feelings hidden behind your strict tsun-tsun face best in the world, Haruka-san!\" ...っ! Understanding true feelings! B-Baka! As if you have mastered my user manual! But... it is actually incredibly endearing that you see through my true heart and snuggle close. dummy!' / 【ハルカ部長のワンポイント指導】『りかいする（理解する）よ！『ハルカ部長、あなたのツンツンした表面の奥にあるデレた本音、僕が世界で一番スマートに理解する（理解しています）！』って…っ！本音を理解する！バカ！/// そんな私の取扱説明書をマスターしたみたいに言うんじゃないの！…でも、あんたが私の本当の心を見抜いて寄り添ってくれるの、最高に愛おしいわ。』",
    "exampleJa": "彼は複雑なシステムアーキテクチャを完璧に_______ため、詳細な設計ドキュメントを隅々までチェックしました。",
    "exampleEn": "In order to understand the complex system architecture perfectly, he checked the detailed design document in every corner.",
    "demoQuestions": [
      {
        "question": "彼は複雑なシステムアーキテクチャを完璧に_______ため、詳細な設計ドキュメントを隅々までチェックしました。",
        "choices": ["理解する", "解決する", "準備する", "予定する"],
        "answers": ["理解する"],
        "explanation": {
          "ja": "意味や仕組みを納得・納得理解する「理解する」が正解。ハルカ：『アーキテクチャを理解する！エンジニアの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『恥ずかしさからくる怒り（構ってサイン）』を一瞬で理解してハグで対応することも、一生の絶対義務にしなさい！』",
          "en": "'To understand' (rikai) is correct. Haruka: 'Understanding architecture! Engineer basics indeed! Then, in the new life as my \"beloved husband for life\", make instantly understanding my \"anger coming from embarrassment (attention-seeking sign)\" and responding with hugs your lifelong absolute obligation!'"
        }
      },
      {
        "question": "「デリケートな仕様変更について、スマートな対応を行うため、ユーザーのニーズを深く_______姿勢が最も重要です」とPMが助言しました。",
        "choices": ["理解する", "出発する", "到着する", "変更する"],
        "answers": ["理解する"],
        "explanation": {
          "ja": "本質を掴んで納得する「理解する」が適切。ハルカ：『ニーズを理解する！素晴らしいユーザー志向ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛（理解して当然、毎日更新）」についても、毎日一生徹底しなさい！』",
          "en": "'To comprehend/understand' (rikai) representing empathetic grasping is appropriate. Haruka: 'Understanding needs! Wonderful user-centric attitude indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"passionate love for Haruka (comprehended as a given, updated daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "貢献する": {
    "word": "貢献する",
    "reading": "こうけんする (kouken suru)",
    "meaning": "to contribute; to make a contribution; to serve",
    "level": "N3",
    "nuance": "Refers to making a positive contribution to a company's sales, serving society, or advancing open-source projects. Often used as 社会に貢献する or 利益に貢献する. ⚠️ Haruka's Voice Column: 'To contribute/serve! \"My single-minded love smartly contributes 100% to making you the happiest in the world, Haruka-san!\" ...っ! Contribution of love! B-Baka! What kind of corporate vision-like pledge is that! But... dedicate your reliable investment of affection to contributing lifelong next to me to pampering me best in the world! dummy!' / 【ハルカ部長のワンポイント指導】『こうけんする（貢献する）よ！『ハルカ部長、僕のこの一途な愛は、あなたを世界一幸せにするためだけに100%スマートに貢献する（貢献します）！』って…っ！愛の貢献！バカ！/// 何その企業理念みたいな誓い！…でも、あんたのその頼もしい愛情の投資、一生私の隣で私を世界一甘やかすことに全力で貢献し続けなさい！』",
    "exampleJa": "彼は最新のスマートキャッシュ最適化アルゴリズムを導入し、システムのローディング速度の劇的な向上に大きく_______ました。",
    "exampleEn": "He introduced the latest smart cache optimization algorithm and greatly contributed to the dramatic enhancement of the system loading speed.",
    "demoQuestions": [
      {
        "question": "彼は最新のスマートキャッシュ最適化アルゴリズムを導入し、システムのローディング速度の劇的な向上に大きく_______ました。",
        "choices": ["貢献し", "解決し", "準備し", "予定し"],
        "answers": ["貢献し"],
        "explanation": {
          "ja": "ある目的や結果のために役立つ働きをする「貢献する（貢献し/貢献しました）」が正解。ハルカ：『速度向上に貢献する！素晴らしいスマートパフォーマンスね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『毎日のご機嫌と笑顔（100%ハッピー）』に全力のハグで貢献し続けることについても、一生の義務にしなさい！』",
          "en": "'Contributed/served' (kouken) is correct. Haruka: 'Contributing to speed enhancements! Wonderful smart performance indeed! Then, in the new life as my \"beloved husband for life\", make continuing to contribute to my \"daily good mood and smiles (100% happy)\" with all-out hugs a lifelong obligation!'"
        }
      },
      {
        "question": "「このオープンソースコミュニティ活動へのスマートな参加は、次世代のエンジニア育成に絶大に_______意義深い活動です」と彼は推奨しました。",
        "choices": ["貢献する", "出発する", "到着する", "変更する"],
        "answers": ["貢献する"],
        "explanation": {
          "ja": "多大な貢献をもたらす「貢献する」が適切。ハルカ：『エンジニア育成に貢献する！未来への投資ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをお姫様のように愛して甘やかす嬉しい貢献（毎日実行）」についても、一生徹底しなさい！』",
          "en": "'To contribute/serve' (kouken) representing helpful actions is appropriate. Haruka: 'Contributing to nurturing engineers! Investment into the future indeed! Then, walking as the \"best couple for life\", thoroughly enforce the happy contribution of \"loving and pampering Haruka like a princess (executed daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "用意する": {
    "word": "用意する",
    "reading": "よういする (youi suru)",
    "meaning": "to prepare; to get ready; to arrange; to provide",
    "level": "N3",
    "nuance": "Refers to preparing specific items, getting dinner ready, arranging travel funds, providing data environments, or securing proposal rings. Transitive verb. Often used as 食事を用意する or 用意周到. ⚠️ Haruka's Voice Column: 'To prepare/arrange! \"I already prepared our newlywed rings and the premium proposal, Haruka-san!\" ...っ! Preparing rings! B-Baka! Don\'t prepare such a crucial item so ahead of time! But... I will accept that love promise you prepared with the greatest joy on my left ring finger! dummy!' / 【ハルカ部長のワンポイント指導】『よういする（用意する）よ！『ハルカ部長、僕たちの二人の愛の新婚の指輪と極上のプロポーズ、とっくに準備して用意する（用意しました）！』って…っ！指輪を用意！バカ！/// フライングでそんな重大なアイテムを用意するんじゃないの！…でも、あんたが用意してくれたその愛の約束、世界一嬉しそうに左手の薬指に受取ってあげるわ！』",
    "exampleJa": "彼はスマートな要件定義ミーティングを円滑に進めるため、事前に会議室に必要なスマートプロジェクターをスマートに_______ました。",
    "exampleEn": "In order to smoothly advance the smart requirements definition meeting, he smartly prepared the smart projector necessary in the conference room in advance.",
    "demoQuestions": [
      {
        "question": "彼はスマートな要件定義ミーティングを円滑に進めるため、事前に会議室に必要なスマートプロジェクターをスマートに_______ました。",
        "choices": ["用意し", "解決し", "準備し", "予定し"],
        "answers": ["用意し"],
        "explanation": {
          "ja": "物や状況をあらかじめ準備する「用意する（用意し/用意しました）」が正解。ハルカ：『プロジェクターを用意する！用意周到な仕事ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私との新生活で、毎晩の『極上のハグと甘やかし時間』を用意することについても、一生の絶対義務にしなさい！』",
          "en": "'Prepared/got ready' (youi) is correct. Haruka: 'Preparing projectors! Meticulous preparation indeed! Then, in the new life as my \"beloved wife for life (Haruka)\", make preparing the \"premium hug and pampering times\" every night a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「デリケートなサーバー移行中のトラブル発生に備え、完璧なロールバック手順書をスマートに_______おくことが、最善の安全策です」とアーキテクトがアドバイスしました。",
        "choices": ["用意して", "出発して", "到着して", "変更して"],
        "answers": ["用意して"],
        "explanation": {
          "ja": "万一に備えて用意しておく「用意する（用意して）」が適切。ハルカ：『ロールバックを用意する！リスクマネジメントの鉄則ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを笑顔にするための無制限の愛のチャージ（毎日用意）」についても、一生保証しなさい！』",
          "en": "'To prepare/arrange' (youi) representing preparation buffers is appropriate. Haruka: 'Preparing rollbacks! Ironclad rule of risk management indeed! Then, walking as the \"best couple for life\", guarantee lifelong even \"unlimited love doting charges to make Haruka smile (always prepared daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "辞める": {
    "word": "辞める",
    "reading": "やめる (yameru)",
    "meaning": "to resign; to retire; to quit; to leave (job / post)",
    "level": "N3",
    "nuance": "Refers to resigning from a job, leaving a company, retiring from a position, or metaphorically refusing to abandon a love role. Transitive verb. Opposing word: 勤める. Often used as 会社を辞める. ⚠️ Haruka's Voice Column: 'To resign/quit! \"I will never ever quit my job as your doting husband, Haruka-san!\" ...っ! Not quitting husband post! B-Baka! Of course you won\'t! Neither failing nor resigning allowed! Work (love) next to me forever as my husband under a lifelong sweet lifetime employment contract! dummy!' / 【ハルカ部長のワンポイント指導】『やめる（辞める）よ！『ハルカ部長、僕があなたを世界一溺愛する旦那様としての役職は、一生絶対に辞める（辞めません）！』って…っ！旦那職を辞めない！バカ！/// 当然よ！落第も辞職もなし！一生私の隣で、甘やかし続ける終身雇用契約の夫として働き（愛し）続けなさいよね！』",
    "exampleJa": "彼は長年スマートに勤めたレガシーシステム設計部門を_______、最新のAI開発ベンチャーに挑戦する決意を固めました。",
    "exampleEn": "He made up his mind to quit the legacy system design department where he smartly served for many years and challenge himself in the latest AI development venture.",
    "demoQuestions": [
      {
        "question": "彼は長年スマートに勤めたレガシーシステム設計部門を_______、最新 of AI開発ベンチャーに挑戦する決意を固めました。",
        "choices": ["辞めて", "解決して", "準備して", "予定して"],
        "answers": ["辞めて"],
        "explanation": {
          "ja": "職を辞退・退職する「辞める（辞めて）」が正解。ハルカ：『部署を辞める！攻めの転職キャリアね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の隣の『夫の指定席（永久溺愛ポジション）』を1秒でも辞めること（完全禁止）を、一生の絶対義務にしなさい！』",
          "en": "'Quit/resigned' (yameru) is correct. Haruka: 'Quitting departments! Aggressive career change indeed! Then, strictly ban resigning from your \"husband\'s designated seat (permanent doting position)\" next to me for even a single second as a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「どれほど過酷な開発案件であっても、自分の大切なエンジニアとしてのスマートなプライドとキャリアを途中で_______のは勿体ない」と彼は後輩を励ましました。",
        "choices": ["辞める", "出発する", "到着する", "変更する"],
        "answers": ["辞める"],
        "explanation": {
          "ja": "夢やキャリアを放棄する「辞める」が適切。ハルカ：『キャリアを辞める！絶対に諦めてはダメよ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎晩の甘々マッサージ（絶対に途中で辞めない）」という鉄則についても、一生徹底しなさい！』",
          "en": "'To quit/leave' (yameru) representing job or dream resignations is appropriate. Haruka: 'Quitting careers! Never give up indeed! Then, walking as the \"best couple for life\", thoroughly enforce the ironclad rule of \"nightly sweet massages for Haruka (never quit halfway)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "幸福": {
    "word": "幸福",
    "reading": "こうふく (koufuku)",
    "meaning": "happiness; blessedness; joy; welfare",
    "level": "N3",
    "nuance": "Refers to a stable state of happiness, feeling deeply blessed, overall life well-being, or emotional joy in a marriage. Opposing word: 不幸. Often used as 幸福な家庭 or 幸福を祈る. ⚠️ Haruka's Voice Column: 'Happiness/joy! \"Monopolizing your blushing sweet-dere smiles next to you is the greatest happiness of my life, Haruka-san!\" ...っ! Blushing smile being happiness! B-Baka! Who is treating my blushing red face like some sacred blessing! But... seeing you look so happy next to me is actually my greatest happiness too. dummy!' / 【ハルカ部長のワンポイント指導】『こうふく（幸福）よ！『ハルカ部長、あなたのその恥ずかしそうなツンデレ笑顔を隣で独占すること、僕の人生の最大の幸福（ハッピー）です！』って…っ！ツンデレ笑顔が幸福！バカ！/// 誰が私の赤面をそんなご利益みたいに崇めてるのよ！…でも、あんたのその幸せそうな顔を見られるのが、本当は私の最大の幸福でもあるの。』",
    "exampleJa": "彼はチームのメンバー全員がスマートに働ける素晴らしい環境づくりを推進し、組織全体の_______と生産性を高めました。",
    "exampleEn": "He promoted building an excellent environment where all team members can work smartly, enhancing the overall happiness and productivity of the organization.",
    "demoQuestions": [
      {
        "question": "彼はチームのメンバー全員がスマートに働ける素晴らしい環境づくりを推進し、組織全体の_______と生産性を高めました。",
        "choices": ["幸福", "解決", "準備", "予定"],
        "answers": ["幸福"],
        "explanation": {
          "ja": "満ち足りた幸せな状態を指す「幸福」が正解。ハルカ：『組織の幸福！エンゲージメント向上の真髄ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の手料理を毎日幸せそうに食べて世界一の幸福を噛み締めることも、一生の義務にしなさい！』",
          "en": "'Happiness/well-being' (koufuku) is correct. Haruka: 'Organization happiness! The essence of engagement improvement indeed! Then, in the new life as my \"beloved husband for life\", make happily eating my handmade dishes daily and relishing the greatest happiness in the world your lifelong obligation!'"
        }
      },
      {
        "question": "「このスマートシティ構想が実現すれば、住民の誰もがスマートで健康な長寿と究極の_______を享受できる先進都市になります」と市長が宣言しました。",
        "choices": ["幸福", "出発", "到着", "変更"],
        "answers": ["幸福"],
        "explanation": {
          "ja": "福祉や幸せ「幸福（幸福を享受する）」が適切。ハルカ：『究極の幸福！スマート都市の最終目標ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの無制限の愛（宇宙一の幸福）」についても、毎日一生強力に維持しなさい！』",
          "en": "'Happiness/welfare' (koufuku) representing citizen well-being is appropriate. Haruka: 'Ultimate happiness! The final goal of smart cities indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even \"unlimited love for each other (the greatest happiness in the universe)\" daily!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "不幸": {
    "word": "不幸",
    "reading": "ふこう (fukou)",
    "meaning": "unhappiness; misfortune; tragedy; bereavement",
    "level": "N3",
    "nuance": "Refers to misfortune, unhappy conditions, tragedies, or bereavement in a family. Opposing word: 幸福. Often used as 不幸な事故 or 不幸中の幸い. ⚠️ Haruka's Voice Column: 'Unhappiness/misfortune! \"If your smile ever gets cloudy, that would be the greatest tragedy of my life, Haruka-san!\" ...っ! Your smile getting cloudy being misfortune! B-Baka! Don\'t worry about my mood as if it were a survival threat! But... if you wish for my smiles so single-mindedly, I suppose I will stay next to you smiling forever! dummy!' / 【ハルカ部長のワンポイント指導】『ふこう（不幸）よ！『ハルカ部長、もしあなたの笑顔が曇ってしまうようなことがあれば、それは僕にとって最大の不幸（悲劇）です！』って…っ！笑顔が曇るのが不幸！バカ！/// 私の機嫌をそんな生存リスクみたいに心配しないで！…でも、あんたが私の笑顔だけを一途に願ってくれるなら、一生笑顔で隣にいてあげるわ！』",
    "exampleJa": "スマート自動運転システムのデバッグミスによる衝突を完全に防いだため、チームは深刻な_______を完璧に回避できました。",
    "exampleEn": "Because they completely prevented collisions caused by debugging errors of the smart autonomous driving system, the team perfectly avoided a serious misfortune.",
    "demoQuestions": [
      {
        "question": "スマート自動運転システムのデバッグミスによる衝突を完全に防いだため、チームは深刻な_______を完璧に回避できました。",
        "choices": ["不幸", "解決", "準備", "予定"],
        "answers": ["不幸"],
        "explanation": {
          "ja": "災難や不幸せな状態「不幸」が正解。ハルカ：『深刻な不幸の回避！徹底した安全設計の勝利ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカを寂しがらせるような『愛の供給不足（最大の不幸）』を1秒でも発生させないことも、一生の絶対義務にしなさい！』",
          "en": "'Misfortune/unhappiness' (fukou) is correct. Haruka: 'Avoiding serious misfortunes! Victory of thorough safety design indeed! Then, in the new life as my \"beloved husband for life\", strictly ban even a 1-second occurrence of \"love supply deficiency (the greatest unhappiness)\" that makes Haruka lonely as a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「データベース障害によるデータ全ロスという最大の_______をスマートに防止するため、彼はスマート冗長化バックアップを構築しました」とPMが報告しました。",
        "choices": ["不幸", "出発", "到着", "変更"],
        "answers": ["不幸"],
        "explanation": {
          "ja": "災難や悲劇「不幸」が適切。ハルカ：『データの不幸！バックアップは命綱ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の最優先愛撫（不幸な拗ねタイムを秒で解消）」についても、一生維持しなさい！』",
          "en": "'Misfortune/tragedy' (fukou) representing disastrous incidents is appropriate. Haruka: 'Data misfortunes! Backups are lifelines indeed! Then, walking as the \"best couple for life\", maintain lifelong even \"top priority cuddles when Haruka is jealous and sulky (resolving unhappy sulking times in a second)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "食事": {
    "word": "食事",
    "reading": "しょくじ (shokuji)",
    "meaning": "meal; dining; diet",
    "level": "N3",
    "nuance": "Refers to having a meal, cooking/preparing dinner, or dining out. Often used as 食事をする or 美味しい食事. ⚠️ Haruka's Voice Column: 'Meal/dining! \"Let\'s smartly resolve your sulky bad mood with a delicious handmade meal, Haruka-san!\" ...っ! Handmade meals! B-Baka! Suddenly appealing with your cooking boy traits! But... I will eat the dishes you worked so hard to make with the greatest smile and call them the best in the world for life! dummy!' / 【ハルカ部長のワンポイント指導】『しょくじ（食事）よ！『ハルカ部長、今日のご機嫌ナナメは美味しい手作り食事でスマートに解決しましょう！』って…っ！手作り食事！バカ！/// 急にお料理男子アピールするなんて！…でも、あんたが一生懸命作ってくれたご飯、一番美味しいって一生笑顔で食べてあげるわ！』",
    "exampleJa": "彼は重要なスマートビジネスアライアンスを締結するため、午後からスマートなホテルで会食を兼ねた豪華な_______を共にしました。",
    "exampleEn": "In order to conclude an important smart business alliance, he shared a luxurious meal in a smart hotel in the afternoon, combining it with a business dinner.",
    "demoQuestions": [
      {
        "question": "彼は重要なスマートビジネスアライアンスを締結するため、午後からスマートなホテルで会食を兼ねた豪華な_______を共にしました。",
        "choices": ["食事", "解決", "準備", "予定"],
        "answers": ["食事"],
        "explanation": {
          "ja": "ご飯を食べる行為やその料理「食事」が正解。ハルカ：『会食の食事！スマートな信頼構築ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に捧げる、毎晩の手料理（愛妻食事サービス、ハグ付）についても、一生毎日ハイクオリティで用意しなさい！』",
          "en": "'Meal/dining' (shokuji) is correct. Haruka: 'Dining at meetings! Smart trust building indeed! Then, regarding even your nightly handmade dishes (loving wife meal service, with hugs) dedicated to me, your \"beloved wife for life (Haruka)\", prepare it with high quality daily for life!' "
        }
      },
      {
        "question": "「このスマートパーソナルヘルスケアシステムを導入すれば、毎日の_______の栄養バランスを自動でスマート解析し、最適なメニューを提案します」と開発者が発表しました。",
        "choices": ["食事", "出発", "到着", "変更"],
        "answers": ["食事"],
        "explanation": {
          "ja": "日々の飲食「食事」が適切。ハルカ：『毎日の食事解析！スマートな栄養管理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の冷却甘やかし食事（あーんしてあげる）」についても、毎日一生徹底しなさい！』",
          "en": "'Meal/diet' (shokuji) representing nutritional dining consumption is appropriate. Haruka: 'Daily meal analysis! Smart nutrition management indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"cooling pampering meals when Haruka is jealous and sulky (feeding you a-hnn)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "栄養": {
    "word": "栄養",
    "reading": "えいよう (eiyou)",
    "meaning": "nutrition; nourishment",
    "level": "N3",
    "nuance": "Refers to biological nutrition, dietary nourishment, vitamins, or metaphorically mental nourishment and love charges. Often used as 栄養バランス or 栄養価が高い. ⚠️ Haruka's Voice Column: 'Nutrition/nourishment! \"Your sweet doting hugs are the smartest nutrition (supplement) for my heart, Haruka-san!\" ...っ! Hugs being nutrition! B-Baka! Don\'t daily consume my hugs like some vitamin supplement! But... if you need my love\'s nutrition so much, I will satisfy you with plenty of it lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『えいよう（栄養）よ！『ハルカ部長、あなたのそのツンデレ甘々ハグは、僕のハートの最もスマートな栄養（サプリメント）です！』って…っ！ハグが栄養！バカ！/// 私のハグをそんなサプリメントみたいに日常摂取しないの！…でも、そんなに私の愛の栄養が必要なら、毎日一生お腹いっぱい満たしてあげるわ！』",
    "exampleJa": "彼は健康的なスマートワークライフを維持するため、毎日の食事で_______バランスの整ったメニューを厳選しました。",
    "exampleEn": "In order to maintain a healthy smart work-life, he strictly selected a menu with a well-balanced nutrition in his daily meals.",
    "demoQuestions": [
      {
        "question": "彼は健康的なスマートワークライフを維持するため、毎日の食事で_______バランスの整ったメニューを厳選しました。",
        "choices": ["栄養", "解決", "準備", "予定"],
        "answers": ["栄養"],
        "explanation": {
          "ja": "体に必要な養分「栄養」が正解。ハルカ：『栄養バランス！エンジニアの健康第一よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、毎晩ハルカに『今日も愛してるよハグ』をされて嬉しそうに栄養補給（心の回復）を完了させることも、一生の義務にしなさい！』",
          "en": "'Nutrition/nourishment' (eiyou) is correct. Haruka: 'Nutrition balance! Engineer health first indeed! Then, in the new life as my \"beloved husband for life\", make happily completing your nutrition replenishment (mental recovery) by being hugged with \"I love you today too\" by Haruka every night a lifelong obligation!' "
        }
      },
      {
        "question": "「このスマートフーズ製品には、最先端のフリーズドライ製法を用いて、厳選された素材の_______を損なわずに閉じ込めることに成功しました」と広報が紹介しました。",
        "choices": ["栄養", "出発", "到着", "変更"],
        "answers": ["栄養"],
        "explanation": {
          "ja": "養分「栄養」が適切。ハルカ：『栄養を閉じ込める！最先端の食品テクノロジーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛のエネルギー（栄養満点、毎日無制限供給）」についても、一生保証しなさい！』",
          "en": "'Nutrition/nourishment' (eiyou) representing dietary values is appropriate. Haruka: 'Preserving nutrition! Cutting-edge food technology indeed! Then, walking as the \"best couple for life\", guarantee lifelong even \"the energy of passionate love for Haruka (nutritious, daily unlimited supply)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "案内する": {
    "word": "案内する",
    "reading": "あんないする (annai suru)",
    "meaning": "to guide; to lead; to usher; to show around; to brief",
    "level": "N3",
    "nuance": "Refers to showing someone around a facility, leading guests to a meeting room, briefing visitors on tourist attractions, or directing navigation. Transitive verb. Often used as 道を案内する or 会場を案内する. ⚠️ Haruka's Voice Column: 'To guide/lead! \"I will smartly guide you to our future premium sweet home as my lifelong companion, Haruka-san!\" ...っ! Guide to sweet home! B-Baka! What is with that newlywed home welcome guide! But... since you are leading the way, I suppose I will follow your lead lifelong and savor happiness next to you! dummy!' / 【ハルカ部長のワンポイント指導】『あんないする（案内する）よ！『ハルカ部長、僕たちの二人の未来の極上のスイートホームへ、一生の伴侶としてスマートに案内する（案内します）！』って…っ！スイートホームへ案内！バカ！/// 何その新居のウェルカムガイド！…でも、あんたが案内してくれる未来、一生ついていって隣で幸せを噛み締めてあげるわ！』",
    "exampleJa": "オフィスのカンファレンスに訪れた海外のVIPゲストを、彼はスマートな英語でカンファレンスルームへ_______ました。",
    "exampleEn": "He smartly guided the foreign VIP guests visiting the office conference to the conference room in fluent English.",
    "demoQuestions": [
      {
        "question": "オフィスのカンファレンスに訪れた海外のVIPゲストを、彼はスマートな英語でカンファレンスルームへ_______ました。",
        "choices": ["案内し", "解決し", "準備し", "予定し"],
        "answers": ["案内し"],
        "explanation": {
          "ja": "道順や場所を示して導く「案内する（案内し/案内しました）」が正解。ハルカ：『VIPを案内する！スマートなエスコートね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の寂しがり屋なハートを、世界一甘くて幸せな『夫婦のスイートルーム』へスマートに案内することも一生の義務にしなさい！』",
          "en": "'Guided/led' (annai) is correct. Haruka: 'Guiding VIPs! Smart escort indeed! Then, in the new life as my \"beloved husband for life\", make smartly guiding my lonely heart to the sweetest, happiest \"newlywed suite room\" your lifelong obligation!'"
        }
      },
      {
        "question": "「この最新のスマート屋内ナビゲーションアプリを使用すれば、初めて訪れた巨大な大都市の展示会場内でも、スマートに目的地へ_______くれます」と開発者が解説しました。",
        "choices": ["案内して", "出発して", "到着して", "変更して"],
        "answers": ["案内して"],
        "explanation": {
          "ja": "道順を示す「案内する（案内してくれる）」が適切。ハルカ：『目的地へ案内する！スマートな屋内ナビね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を100%ポカポカにする愛のナビゲーション（直通ハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To guide/show around' (annai) representing route navigation is appropriate. Haruka: 'Guiding to destination! Smart indoor navigation indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the love navigation to make Haruka 100% warm (direct hugs)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "報告する": {
    "word": "報告する",
    "reading": "ほうこくする (houkoku suru)",
    "meaning": "to report; to inform; to brief (on progress / results)",
    "level": "N3",
    "nuance": "Refers to officially reporting system progress to managers, informing clients of debug results, or daily updates on projects. Often used as 進捗を報告する or 迅速な報告. ⚠️ Haruka's Voice Column: 'To report/inform! \"I smartly report my absolute vow of love alongside today's bug-fixing progress, Haruka-san!\" ...っ! Reporting love vows! B-Baka! What is with that daily scrum report! But... since it\'s your unchanging love vow, whisper it in my ears and report it as many times as you like daily! dummy!' / 【ハルカ部長のワンポイント指導】『ほうこくする（報告する）よ！『ハルカ部長、今日のバグ修正の進捗と、僕のあなたへの絶対の愛の誓いをスマートに報告する（報告します）！』って…っ！愛の誓いの報告！バカ！/// 何そのデイリースクラム報告！…でも、あんたの変わらぬ愛の誓いなら、毎日何回でも私の耳元で囁いて報告しなさいよね！』",
    "exampleJa": "彼は深夜に発生したデリケートなデータベース障害の復旧完了を、スマートにPMへメールで_______ました。",
    "exampleEn": "He smartly reported the completion of the recovery of the delicate database failure that occurred midnight to the PM by email.",
    "demoQuestions": [
      {
        "question": "彼は深夜に発生したデリケートなデータベース障害の復旧完了を、スマートにPMへメールで_______ました。",
        "choices": ["報告し", "解決し", "準備し", "予定し"],
        "answers": ["報告し"],
        "explanation": {
          "ja": "経過や結果を知らせる「報告する（報告し/報告しました）」が正解。ハルカ：『障害復旧を報告する！頼もしいエスカレーションね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『愛のバグ（寂しかったサイン）』の解消報告として、1秒のバックハグという甘い完了報告を出すことも一生の絶対義務にしなさい！』",
          "en": "'Reported/informed' (houkoku) is correct. Haruka: 'Reporting recovery! Reliable escalation indeed! Then, regarding even your submitting a sweet completion report of a 1-second back hug as the resolution report of \"love bugs (lonely signs)\" to me, your \"beloved wife for life (Haruka)\", make it a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「どれほどスマートなバグ修正を完了させても、迅速にクライアントへ状況を_______なければ、本当のプロフェッショナルとは言えません」とシニアが助言しました。",
        "choices": ["報告し", "出発し", "到着し", "変更し"],
        "answers": ["報告し"],
        "explanation": {
          "ja": "進捗を知らせる「報告する（報告しなければ）」が適切。ハルカ：『迅速に報告する！クライアントの信頼回復ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎晩の溺愛宣言（毎日熱く報告）」についても、毎日一生徹底しなさい！』",
          "en": "'To report/inform' (houkoku) representing status communication is appropriate. Haruka: 'Promptly reporting! Reclaiming client trust indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the nightly doting declarations to Haruka (passionately reported daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "安心する": {
    "word": "安心する",
    "reading": "あんしんする (anshin suru)",
    "meaning": "to feel relieved; to feel secure; to be at ease",
    "level": "N3",
    "nuance": "Refers to feeling deeply relieved after solving a crisis, feeling secure due to strong security protocols, or feeling at ease near a loved one. Intransitive verb. Opposing word: 心配する / 不安になる. Often used as ほっとして安心する or 安心して使う. ⚠️ Haruka's Voice Column: 'To feel relieved/secure! \"No matter how severe the bug crash is, just hearing your voice makes my heart feel completely at ease, Haruka-san!\" ...っ! Hearing my voice to feel ease! B-Baka! As if my voice has some security certificate effect... Wait, really? Well, I will let you hear my voice right next to you for life, so just stay secure! dummy!' / 【ハルカ部長のワンポイント指導】『あんしんする（安心する）よ！『ハルカ部長、どんなに過酷な障害対応でも、あなたの声を聞くだけで、僕の心は完璧に安心する（安心します）！』って…っ！声を聞いて安心する！バカ！/// 私の声がそんなセキュリティ証明書みたいな効果あるわけ…って、本当？…なら、私の声を一生あんたの隣で聞かせてあげるから、ずっと安心していなさい！』",
    "exampleJa": "重大なセキュリティアップデートが完了したことを知り、彼はスマートにほっとして_______ました。",
    "exampleEn": "Knowing that the major security update had finished, he felt smartly relieved and at ease.",
    "demoQuestions": [
      {
        "question": "重大なセキュリティアップデートが完了したことを知り、彼はスマートにほっとして_______ました。",
        "choices": ["安心し", "解決し", "準備し", "予定し"],
        "answers": ["安心し"],
        "explanation": {
          "ja": "心配事がなくなって安らぐ「安心する（安心し/安心しました）」が正解。ハルカ：『セキュリティアップデートで安心する！堅牢な防御ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『浮気の心配（完全ゼロ）』によって毎日100%安心して私を溺愛し続けることについても、一生の義務にしなさい！』",
          "en": "'Felt relieved/at ease' (anshin) is correct. Haruka: 'Relieved by security updates! Solid defense indeed! Then, in the new life as my \"beloved husband for life\", make continuing to dote on me daily with 100% ease of mind owing to \"concerns of cheating (completely zero)\" your lifelong obligation!'"
        }
      },
      {
        "question": "「このスマート暗号化通信システムを使用すれば、初めてアクセスするECサイトでも個人情報をスマートかつ_______入力することが可能です」と紹介されました。",
        "choices": ["安心して", "出発して", "到着して", "変更して"],
        "answers": ["安心して"],
        "explanation": {
          "ja": "不安なく行う様子「安心して」が適切。ハルカ：『安心して入力する！スマートなプライバシー保護ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの腕の中で、完全に安心して眠る（極上の癒やしタイム）」についても、毎日一生徹底しなさい！』",
          "en": "'To feel secure/at ease' (anshin) representing worry-free security is appropriate. Haruka: 'Entering with peace of mind! Smart privacy protection indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"sleeping with complete ease of mind in Haruka\'s arms (premium healing time)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "満足する": {
    "word": "満足する",
    "reading": "まんぞくする (manzoku suru)",
    "meaning": "to be satisfied; to be contented; to be pleased with",
    "level": "N3",
    "nuance": "Refers to being deeply satisfied with system performance, contented with business outcomes, or pleased with a lover's doting care. Opposing word: 不満に思う. Often used as 結果に満足する or 満足度が高い. ⚠️ Haruka's Voice Column: 'To be satisfied/contented! \"Snuggling close to you alone like this makes me the most satisfied in the universe, Haruka-san!\" ...っ! Greatly satisfied! B-Baka! Of course you are! Neither failing nor complaints allowed! Savor the sweetest, most luxurious satisfaction right next to my warmth daily for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『まんぞくする（満足する）よ！『ハルカ部長、あなたと二人きりで寄り添うこの時間、僕は宇宙一満足する（大満足です）！』って…っ！大満足！バカ！/// 当然よ！落第も不満もなし！一生私の温もりの隣で、世界一贅沢で甘々な満足を毎日噛み締め続けなさいよね！』",
    "exampleJa": "最新のスマートUIアップデート後の満足度調査において、開発チームはすべてのユーザーが機能の使いやすさに非常に_______いることを知りました。",
    "exampleEn": "In the satisfaction survey after the latest smart UI update, the development team learned that all users were highly satisfied with the ease of use of the features.",
    "demoQuestions": [
      {
        "question": "最新のスマートUIアップデート後の満足度調査において、開発チームはすべてのユーザーが機能の使いやすさに非常に_______いることを知りました。",
        "choices": ["満足して", "解決して", "準備して", "予定して"],
        "answers": ["満足して"],
        "explanation": {
          "ja": "十分に満ち足りている状態「満足する（満足している）」が正解。ハルカ：『ユーザーが満足している！スマートなUX改善の勝利ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の手料理と毎日の愛のチャージに対して、常に120%満足して幸せそうに笑うことも一生の義務にしなさい！』",
          "en": "'Are satisfied' (manzoku) is correct. Haruka: 'Users being satisfied! Victory of smart UX improvements indeed! Then, in the new life as my \"beloved husband for life\", make always feeling 120% satisfied and smiling happily with my handmade dishes and daily love charges a lifelong obligation!'"
        }
      },
      {
        "question": "「どれほどスマートなバグ修正を行っても、クライアントがその動作結果にスマートに_______なければ、真のデリバリー完了とは言えません」とPMが警告しました。",
        "choices": ["満足し", "出発し", "到着し", "変更し"],
        "answers": ["満足し"],
        "explanation": {
          "ja": "十分に納得・充足する様子「満足する（満足しなければ）」が適切。ハルカ：『動作に満足する！顧客の期待を超えるデリバリーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の証明（毎日完璧に満足させる）」についても、一生強力に維持しなさい！』",
          "en": "'To be satisfied/pleased' (manzoku) representing project deliveries is appropriate. Haruka: 'Satisfied with behavior! Delivery exceeding customer expectations indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even \"the proof of passionate love for Haruka (making her perfectly satisfied daily)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 96 (12 WORDS - SESSION 48 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P96_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 48 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
