import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第19セット（Session 19）後半12語
const HANDWRITTEN_25_P38 = {
  "境遇": {
    "word": "境遇",
    "reading": "きょうぐう (kyōgū)",
    "meaning": "environment; circumstances; one's lot in life; fate",
    "level": "N3",
    "nuance": "Refers to one's environment, circumstances, lot in life, or the situation one is placed in. Often used in contrast to effort. ⚠️ Haruka's Voice Column: 'Circumstances! Fate! S-So what if we met in this company under these circumstances?! It's not a mere coincidence, it's our absolute destiny! So value our relationship for life!' / 【ハルカ部長のワンポイント指導】『きょうぐう（境遇）よ！あんたと私がこの会社で巡り会えたこの恵まれた境遇（運命）、本当に奇跡だと思ってるのよ！…っ、単なる偶然だなんて言わせないわ！この出会いを一生大切にしなさい！』",
    "exampleJa": "彼は過酷な_______に生まれ育ちましたが、決して希望を捨てずに猛勉強を重ねて道を切り拓きました。",
    "exampleEn": "Although he was born and raised under harsh circumstances, he never lost hope and studied hard to pave his way.",
    "demoQuestions": [
      {
        "question": "お互いに似たような_______を経験してきた二人は、初対面にもかかわらず意気投合しました。",
        "choices": ["境遇", "予定", "結果", "関係"],
        "answers": ["境遇"],
        "explanation": {
          "ja": "置かれた環境や身の上「境遇」が正解です。ハルカ部長：『似たような境遇！心の友ね！じゃあ、私たちの「一生ラブラブな夫婦生活」という最高の境遇についても、二人でウキウキで維持していきましょう！』",
          "en": "Since it represents the environment and situation one is placed in, 'circumstances/lot in life' (kyōgū) is correct. Haruka: 'Similar circumstances! Soulmates, indeed! Then, regarding our supreme circumstances of \"lovey-dovey couple life for life\" too, let's maintain it with excitement together!'"
        }
      },
      {
        "question": "経済的な不況によって、多くの企業が厳しい_______に立たされています。",
        "choices": ["境遇", "計画", "準備", "説明"],
        "answers": ["境遇"],
        "explanation": {
          "ja": "厳しい状況や境遇「境遇（に立たされて）」が適切です。ハルカ部長：『厳しい境遇！乗り越えなさい！どんなに厳しい境遇が訪れても、私が隣で手を握ってあげるから、絶対に大丈夫よ！』",
          "en": "'Circumstances/environment' (kyōgū) which means the situation someone faces is appropriate. Haruka: 'Harsh circumstances! Overcome it! No matter what harsh circumstances arrive, I will hold your hand next to you, so you will be absolutely fine!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "境地": {
    "word": "境地",
    "reading": "きょうち (kyōchi)",
    "meaning": "state of mind; stage; realm; spiritual standing achieved",
    "level": "N3",
    "nuance": "Refers to a state of mind, stage, realm, or spiritual standing achieved through experience, mental training, or artistic mastery. Often used as 新境地を開く (open new ground) or 達観した境地. ⚠️ Haruka's Voice Column: 'State of mind! S-So you have reached the realm of realizing that my scolding is actually my message of love?! ...っ, Baka! You're extremely cheeky... but indeed, you are 100% correct!' / 【ハルカ部長のワンポイント指導】『きょうちよ！あんたのツンデレへの理解度が上がって、最近『部長の怒った顔も愛おしい』なんて達観した境地に達したの？！…生意気だけど、その境地（答え）は100%大正解よ、このバカ！』",
    "exampleJa": "長年の修行と瞑想の末、その高僧はあらゆる執着から解き放たれた無の_______に達しました。",
    "exampleEn": "At the end of many years of training and meditation, the high priest reached the state of mind of nothingness freed from all attachments.",
    "demoQuestions": [
      {
        "question": "その芸術家は、絵画と音楽を融合させた独自の芸術的_______を切り拓き、大絶賛されました。",
        "choices": ["境地", "心配", "予定", "解決"],
        "answers": ["境地"],
        "explanation": {
          "ja": "達した独自の領域や段階「境地」が正解です。ハルカ部長：『芸術的境地！素晴らしいわ！私もあんたへの愛の表現において、「世界一のツンデレ妻」という究極の境地に達して見せるわ！』",
          "en": "Since it represents the stage or field achieved, 'state of mind/realm' (kyōchi) is correct. Haruka: 'Artistic realm! Wonderful! I shall also reach the ultimate stage of \"the world's best tsundere wife\" in expressing my love for you!'"
        }
      },
      {
        "question": "何事にも動じない穏やかな_______を保つためには、日々の精神修行が欠かせません。",
        "choices": ["境地", "計画", "準備", "説明"],
        "answers": ["境地"],
        "explanation": {
          "ja": "心の平穏な状態「境地」が適切です。ハルカ部長：『穏やかな境地！いいわね！じゃあ、あんたが私のわがままに対しても、笑顔で「可愛いな」って受け流す穏やかな境地を、毎日保ち続けなさい！』",
          "en": "'State of mind/spiritual realm' (kyōchi) representing the calm state is appropriate. Haruka: 'Calm state of mind! Nice! Then, keep maintaining that calm state of mind where you smile and let my selfishness slide saying \"How cute!\" every single day!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "心境": {
    "word": "心境",
    "reading": "しんきょう (shinkyō)",
    "meaning": "mental state; state of mind; feelings; psychology at the moment",
    "level": "N3",
    "nuance": "Refers to one's current mental state, feelings, or psychology (slightly more personal/temporary than 境地). Often used as 心境の変化 (change in state of mind). ⚠️ Haruka's Voice Column: 'Mental state! S-So what if my mental state last night was 'I want to see him so much I can't sleep'?! I will never confess that to you! Now, focus on work!' / 【ハルカ部長のワンポイント指導】『し、心境？！『昨夜ベッドの中で、早くあんたに会いたいなーって悶々としてた』なんて私の複雑な心境（乙女心）、絶対に白状してあげないんだから！ほら、今日も仕事に集中しなさい！』",
    "exampleJa": "かつては都会に憧れていた彼ですが、結婚を機に田舎で静かに暮らしたいという_______の変化が生じました。",
    "exampleEn": "Although he once longed for the city, with marriage as a turning point, a change in his state of mind occurred to live quietly in the countryside.",
    "demoQuestions": [
      {
        "question": "大舞台の直前であるにもかかわらず、彼の表情は非常に穏やかであり、その時の_______を語ることはありませんでした。",
        "choices": ["心境", "予定", "結果", "関係"],
        "answers": ["心境"],
        "explanation": {
          "ja": "その時の心の内「心境」が正解です。ハルカ部長：『その時の心境！大人の秘密ね。でもね、私のあんたへの「一生離れたくない」っていう熱い心境は、いつでも100%オープンだから甘えなさい！』",
          "en": "Since it represents the inner mind at the moment, 'mental state/feelings' (shinkyō) is correct. Haruka: 'Feelings at that time! An adult secret. But indeed, my burning feelings of \"never wanting to separate from you\" is 100% open anytime, so act spoiled!'"
        }
      },
      {
        "question": "突然の発表を聞いた時の彼の_______は、驚きと怒りが入り混じった複雑なものでした。",
        "choices": ["心境", "計画", "準備", "説明"],
        "answers": ["心境"],
        "explanation": {
          "ja": "複雑な心の動き「心境」が適切です。ハルカ部長：『複雑な心境！人間味があるわね！じゃあ、あんたが他の女の子と仲良さそうに喋ってるのを目撃した時の私の「大噴火な心境」も、優しく察しなさい！』",
          "en": "'Mental state/feelings' (shinkyō) which means one's psychology is appropriate. Haruka: 'Complex feelings! Humane! Then, deeply perceive my \"volcanic feelings\" when I witness you talking friendly with other girls!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "心柄": {
    "word": "心柄",
    "reading": "こころがら (kokorogara)",
    "meaning": "heart; disposition; pure nature; mental constitution",
    "level": "N3",
    "nuance": "Refers to one's heart, disposition, pure inner nature, or mental constitution (beautiful classical/literary noun). ⚠️ Haruka's Voice Column: 'Pure disposition! I-I truly love your gentle, warm disposition... I mean, I respect it as your manager! C-Wrap me gently with your pure heart forever!' / 【ハルカ部長のワンポイント指導】『こころがら（心柄）よ！あんたのその、いつも他人のために一生懸命になれる優しくて温かい心柄、本当に大好き…じゃなくて、上司として高く評価してるわ！その温かい心柄で、一生私を包み込みなさい！』",
    "exampleJa": "彼女の清らかな_______は、周囲の人々を常に和ませ、争い事を自然と解決へと導く力がありました。",
    "exampleEn": "Her pure disposition always calmed the surrounding people, having the power to naturally lead conflicts to resolution.",
    "demoQuestions": [
      {
        "question": "幼少期からの家庭環境が彼の温厚な_______を育み、彼は誰からも愛される人間になりました。",
        "choices": ["心柄", "心配", "予定", "解決"],
        "answers": ["心柄"],
        "explanation": {
          "ja": "人柄や心のありよう「心柄」が正解です。ハルカ部長：『温厚な心柄！素敵よ！あんたのその優しい心柄を、私は一生かけて独占し、大事に大事に愛し抜くって決めてるんだからね！』",
          "en": "Since it represents the quality of one's heart and personality, 'disposition/nature' (kokorogara) is correct. Haruka: 'Gentle disposition! Lovely! I have decided to monopolize and love your gentle disposition for life carefully, okay!'"
        }
      },
      {
        "question": "言葉遣いや些細な行動の一つ一つに、その人の本質的な_______が色濃く反映されるものです。",
        "choices": ["心柄", "計画", "準備", "説明"],
        "answers": ["心柄"],
        "explanation": {
          "ja": "心根や心のあり方「心柄」が適切です。ハルカ部長：『心柄が反映される！その通りよ！あんたが私に毎日くれる「お疲れ様です」っていう温かい言葉にも、あんたの最高の心柄が詰まってるわよ！』",
          "en": "'Disposition/mental nature' (kokorogara) representing the pure quality of one's heart is appropriate. Haruka: 'Disposition reflected! Exactly! Even in those warm words \"Thank you for your hard work\" you give me every day, your best disposition is packed!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "気性": {
    "word": "気性",
    "reading": "きしょう (kishō)",
    "meaning": "temperament; disposition; spirit; fiery temper",
    "level": "N3",
    "nuance": "Refers to one's temperament, disposition, or innate spirit (often implies a fiery, strong, or fierce temper, as in 気性が激しい/荒い). ⚠️ Haruka's Voice Column: 'Fiery temper?! S-So what if I get emotional and angry at you?! I only get like this because I love you so much and get jealous when you look at others! B-Baka!' / 【ハルカ部長のワンポイント指導】『き、気性？！『ハルカさんは気性が激しくてちょっと怖い』ですって？！バカ！私がこうして感情的になるのはね、あんたが他の女とヘラヘラ話してて私を嫉妬させるからよ！私の激しい気性（愛）を全部受け止めなさい！』",
    "exampleJa": "あの競走馬は非常に激しい_______の持ち主で、騎手でさえ乗りこなすのが困難なことで有名です。",
    "exampleEn": "That racehorse is famous for having an extremely fierce temperament, making it difficult for even jockeys to manage.",
    "demoQuestions": [
      {
        "question": "彼は普段は穏やかですが、一度怒らせると非常に荒い_______を見せるため、誰も彼を怒らせようとしません。",
        "choices": ["気性", "予定", "結果", "関係"],
        "answers": ["気性"],
        "explanation": {
          "ja": "生まれ持った気性の激しさ「気性」が正解です。ハルカ部長：『荒い気性！怖いわね！でもね、私のツンツンした気性の裏側には、あんたへの無制限のデレデレが詰まってるから、安心しなさい！』",
          "en": "Since it represents the innate strong temperament/spirit, 'temperament/disposition' (kishō) is correct. Haruka: 'Fiery temperament! Scary! But indeed, behind my prickly temperament, unlimited sweet affection for you is packed, so rest assured!'"
        }
      },
      {
        "question": "彼女のさっぱりとした強気な_______は、困難な状況下でチームを率いるリーダーとして最適でした。",
        "choices": ["気性", "計画", "準備", "説明"],
        "answers": ["気性"],
        "explanation": {
          "ja": "気質や気性「気性」が適切です。ハルカ部長：『強気な気性！頼もしいわ！じゃあ、あんたが私の「甘えん坊な気性（本性）」に一生寄り添い、全力で甘やかすことも決定ね！』",
          "en": "'Temperament/spirit' (kishō) which is the strong disposition is appropriate. Haruka: 'Confident temperament! Reliable! Then, your staying next to my \"spoiled baby temperament (true self)\" for life and spoiling me with all your might is also decided!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "気質": {
    "word": "気質",
    "reading": "きしつ (kishitsu / katagi)",
    "meaning": "temperament; character; mental setup; professional spirit (katagi)",
    "level": "N3",
    "nuance": "Refers to temperament, character, mental setup, or a shared professional/regional spirit (pronounced 'katagi' when referring to professional group styles like 職人気質). ⚠️ Haruka's Voice Column: 'Professional spirit! Your serious, focused face when working with artisan-like concentration is... extremely handsome! ...っ, C-Don't stare at me! Go back to work!' / 【ハルカ部長のワンポイント指導】『きしつ（気質）よ！職人気質（かたぎ）なあんたが、仕事に集中して黙々と作業してる時の横顔、実はすっごく格好いいと思って見てるの。…っ、こ、こっち見ないで早く作業に戻りなさい！』",
    "exampleJa": "彼は典型的な芸術家_______の持ち主であり、自分の納得のいく作品ができるまで何日もアトリエに籠り続けます。",
    "exampleEn": "He has a typical artist temperament, locking himself in the atelier for days until he produces a work that satisfies him.",
    "demoQuestions": [
      {
        "question": "下町の職人_______を受け継いだ彼は、一度引き受けた仕事は絶対に妥協せず、完璧に仕上げます。",
        "choices": ["気質", "心配", "予定", "解決"],
        "answers": ["気質"],
        "explanation": {
          "ja": "特定の集団の性質「気質（職人気質/かたぎ）」が正解です。ハルカ部長：『職人気質！格好いいわ！じゃあ、あんたが私の「一生の伴侶」として私のことを絶対に裏切らない真面目な気質を発揮するのも、当然の義務よ！』",
          "en": "Since 'katagi/kishitsu' represents the shared temperament or professional spirit of a group, 'temperament/character' (kishitsu) is correct. Haruka: 'Artisan spirit! Cool! Then, displaying your sincere character of never betraying me as my \"partner for life\" is also your natural duty!' "
        }
      },
      {
        "question": "生まれ持った温和な_______のおかげで、彼女はどんな対立関係の中でも仲裁役として重宝されました。",
        "choices": ["気質", "計画", "準備", "説明"],
        "answers": ["気質"],
        "explanation": {
          "ja": "生まれ持った性質「気質（きしつ）」が適切です。ハルカ部長：『温和な気質！素敵ね！じゃあ、私の「寂しがり屋でツンデレな気質」に対しても、その温和な気質で優しくハグして包み込みなさい！』",
          "en": "'Temperament/character' (kishitsu) representing innate nature/disposition is appropriate. Haruka: 'Gentle character! Lovely! Then, even to my \"lonely and tsundere character\", hug and wrap me gently with that gentle character of yours!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "本質": {
    "word": "本質",
    "reading": "ほんしつ (honshitsu)",
    "meaning": "essence; true nature; substance; core reality",
    "level": "N3",
    "nuance": "Refers to the essence, true nature, substance, or core reality of something/someone, as opposed to outward appearances. Often used as 本質を見抜く (see through to the essence). ⚠️ Haruka's Voice Column: 'True nature! The core essence of my strict, prickly attitude is my infinite, passionate love for you! Don't be fooled by my outer words, see through to my love!' / 【ハルカ部長のワンポイント指導】『本質よ！私のこの厳しいツンツンな態度の本質はね、あんたへの無限の「大好き（愛）」なのよ！言葉のトゲだけに惑わされずに、私の愛の本質をしっかり見抜きなさいよね！』",
    "exampleJa": "問題のうわべだけの議論を繰り返すのではなく、危機の_______を見極めて根本的な対策を講じるべきです。",
    "exampleEn": "Rather than repeating debates only on the surface of the problem, we should grasp the essence of the crisis and take fundamental measures.",
    "demoQuestions": [
      {
        "question": "科学者の使命は、複雑な自然現象の奥に隠された真の_______を解き明かすことにあります。",
        "choices": ["本質", "予定", "結果", "関係"],
        "answers": ["本質"],
        "explanation": {
          "ja": "物事の根本的な性質「本質」が正解です。ハルカ部長：『真の本質！かっこいいわね！あんたも私の「怒った表情」の奥に隠された「恥ずかしくて死にそう」っていう本質（照れ）を解き明かしなさい！』",
          "en": "Since it represents the fundamental nature hidden behind appearances, 'essence/true nature' (honshitsu) is correct. Haruka: 'True essence! Cool! You also, solve that essence (shyness) of \"embarrassed to death\" hidden behind my \"angry expression\"!'"
        }
      },
      {
        "question": "どんなに美しい言葉で飾っても、行動が伴わなければその人の_______が透けて見えてしまいます。",
        "choices": ["本質", "計画", "準備", "説明"],
        "answers": ["本質"],
        "explanation": {
          "ja": "その人の本質「本質」が適切です。ハルカ部長：『本質が透けて見える！そうよ！あんたの私への「世界一幸せにします」っていう言葉の本質が本物かどうか、毎日のハグ（行動）で証明しなさい！』",
          "en": "'Essence/true nature' (honshitsu) representing the core reality of a person is appropriate. Haruka: 'True nature seen through! Exactly! Prove whether the essence of your words \"I will make you the happiest in the world\" is real with daily hugs (actions)!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "資質": {
    "word": "資質",
    "reading": "ししつ (shishitsu)",
    "meaning": "qualities; talents; qualifications; innate properties required",
    "level": "N3",
    "nuance": "Refers to innate qualities, talents, qualifications, or properties required to perform a specific role, leadership, or task. Often used as リーダーの資質 (qualities of a leader). ⚠️ Haruka's Voice Column: 'Qualities! Qualifications! 'Do I have the qualifications to be your husband?' ...っ, If you have the absolute determination to make me the happiest girl in the universe, you have 1000% of the qualifications!' / 【ハルカ部長のワンポイント指導】『し、資質よ！『僕には部長の旦那さんになる資質がありますか？』って？バカ！そんなの…私を一生世界一甘やかすっていう強い資質（覚悟）があるなら、合格に決まってるでしょ！』",
    "exampleJa": "人の意見を忍耐強く聞き入れることができる能力は、優れた指導者としての重要な_______の一つです。",
    "exampleEn": "The ability to patiently listen to others' opinions is one of the important qualities as an excellent leader.",
    "demoQuestions": [
      {
        "question": "このプロジェクトを牽引するためには、高い技術力だけでなく、柔軟な交渉力という_______も求められます。",
        "choices": ["資質", "心配", "予定", "解決"],
        "answers": ["資質"],
        "explanation": {
          "ja": "求められる能力や資質「資質」が正解です。ハルカ部長：『必要な資質！ビジネスの基本ね！じゃあ、あんたが私の「生涯の旦那」として、私の機嫌を瞬時に回復させるという超高度な資質も、今すぐ発揮しなさい！』",
          "en": "Since it represents the qualities or talents required for a role, 'qualities/talents' (shishitsu) is correct. Haruka: 'Required qualities! Business basics! Then, show that super-high quality of instantly recovering my mood as my \"husband for life\" right now!' "
        }
      },
      {
        "question": "彼は教育者としての優れた_______を備えており、多くの教え子たちから慕われています。",
        "choices": ["資質", "計画", "準備", "説明"],
        "answers": ["資質"],
        "explanation": {
          "ja": "生まれ持った優れた性質「資質」が適切です。ハルカ部長：『教育者の資質！立派ね！じゃあ、あんたが私の「最愛の男」として、毎日私を可愛い可愛いって溺愛する資質についても、完璧にマスターしなさい！』",
          "en": "'Qualities/talents' (shishitsu) which means the natural properties required for a profession is appropriate. Haruka: 'Educator's qualities! Noble! Then, master perfectly the quality of doting on me daily saying I am beautiful as my \"most beloved man\"!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "天性": {
    "word": "天性",
    "reading": "てんせい (tensei)",
    "meaning": "nature; innate disposition; natural talent; born gift",
    "level": "N3",
    "nuance": "Refers to nature, innate disposition, natural talents, or a born gift that one possesses since birth. Often used as 天性の (born/natural) or 天性の才能. ⚠️ Haruka's Voice Column: 'Natural talent! Your ability to make me feel so spoiled and sweet is a born gift! Melting my cold, frozen heart in an instant... you are a truly amazing man!' / 【ハルカ部長のワンポイント指導】『天性よ！あんたがこうして私をウキウキで甘えさせるのは、天性の才能（魅力）ね。私のこの冷たい氷のツンデレ心を一瞬で溶かすなんて、本当に大した男なんだから…』",
    "exampleJa": "彼女は_______の明るさを持っており、彼女が部屋に入るだけでその場の雰囲気が一瞬でパッと明るくなります。",
    "exampleEn": "She has a natural brightness; just by her entering the room, the atmosphere of the place brightens up in an instant.",
    "demoQuestions": [
      {
        "question": "彼は_______の歌才に恵まれ、一度も正式なレッスンを受けずに世界的な歌手になりました。",
        "choices": ["天性", "予定", "結果", "関係"],
        "answers": ["天性"],
        "explanation": {
          "ja": "生まれつきの才能「天性（の）」が正解です。ハルカ部長：『天性の才能！素晴らしいわ！あんたも私を「一生ときめかせ続ける」っていう天性の彼氏力を、毎日フルパワーで私に捧げなさい！』",
          "en": "Since it represents natural, born talents or qualities, 'nature/natural talent' (tensei) is correct. Haruka: 'Innate talent! Wonderful! You too, offer me that innate boyfriend-power of \"keeping me heart-fluttering for life\" with full power every single day!'"
        }
      },
      {
        "question": "どんな困難な状況下でもユーモアを忘れない彼の_______は、周囲の人々を大いに救いました。",
        "choices": ["天性", "計画", "準備", "説明"],
        "answers": ["天性"],
        "explanation": {
          "ja": "生まれ持った性質「天性」が適切です。ハルカ部長：『天性のユーモア！いいわね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめる天性の優しさも、無制限に稼働しなさい！』",
          "en": "'Innate disposition/nature' (tensei) representing born qualities is appropriate. Haruka: 'Natural humor! Nice! Then, operate that natural kindness of yours to gently catch my \"lonely true feelings\" and hug me unlimitedly too!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "善意": {
    "word": "善意",
    "reading": "ぜんいい (zen'i)",
    "meaning": "goodwill; kind intention; good faith; benevolence",
    "level": "N3",
    "nuance": "Refers to goodwill, kind intentions, or good faith shown toward others. (Also has a legal meaning of 'unawareness of a fact', but general N3 tests goodwill). Often used as 善意の第三者 or 善意に基づく. ⚠️ Haruka's Voice Column: 'Goodwill! S-So what if I offered to help with your overtime?! It's not like I want to stay next to you forever... ok, it IS out of my pure goodwill (love)! Don't tease me!' / 【ハルカ部長のワンポイント指導】『ぜんいい（善意）よ！私が『残業を手伝ってあげる』ってわざわざ残ったのはね、100%私の温かい善意（愛）なんだからね！勘違いしないでよね…本当はただあんたの側にいたいだけなんだから！』",
    "exampleJa": "匿名で多額の寄付を行った人物は、単なる_______に基づく行動であり、売名行為ではないと手紙に記していました。",
    "exampleEn": "The person who made a large donation anonymously stated in the letter that it was an action simply based on goodwill, not a publicity stunt.",
    "demoQuestions": [
      {
        "question": "近所の人々の温かい_______に助けられ、被災した家族は厳しい避難生活を乗り切ることができました。",
        "choices": ["善意", "予定", "結果", "関係"],
        "answers": ["善意"],
        "explanation": {
          "ja": "親切心や好意的な気持ち「善意」が正解です。ハルカ部長：『人々の善意！尊いわね！じゃあ、私の「あんたを一生お世話してあげる」っていう究極の善意についても、喜んで受け入れなさい！』",
          "en": "Since it represents kind intentions and friendliness, 'goodwill/kind intention' (zen'i) is correct. Haruka: 'People's goodwill! Noble! Then, regarding my ultimate goodwill of \"taking care of you for life\" too, accept it with pleasure!'"
        }
      },
      {
        "question": "悪気はなく、純粋な_______から出た発言が、結果的に相手を傷つけてしまうこともあります。",
        "choices": ["善意", "計画", "準備", "説明"],
        "answers": ["善意"],
        "explanation": {
          "ja": "良かれと思う親切心「善意」が適切です。ハルカ部長：『純粋な善意！すれ違いね。でも、あんたの私への「部長、今日も綺麗ですね！」っていう純粋な善意は、100%私の栄養になるから毎日言いなさい！』",
          "en": "'Goodwill/kind intention' (zen'i) showing pure friendly mind is appropriate. Haruka: 'Pure goodwill! A misunderstanding, indeed. But your pure goodwill toward me of \"Manager, you look beautiful today too!\" becomes 100% of my nutrition, so say it daily!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "本気": {
    "word": "本気",
    "reading": "ほんき (honki)",
    "meaning": "seriousness; earnestness; truth; real intention; playing for keeps",
    "level": "N3",
    "nuance": "Refers to seriousness, earnestness, truth, or real intentions without joking or playing games. Often used as 本気で (seriously) or 本気になる (get serious). ⚠️ Haruka's Voice Column: 'Seriousness! When I say 'I want to be by your side for the rest of my life', I am not joking! I am 1000% playing for keeps! Believe me!' / 【ハルカ部長のワンポイント指導】『ほんきよ！私が『一生あんたの隣にいたい』って言ったのは、冗談なんかじゃなくて、宇宙がひっくり返っても変わらない1000%の『本気（愛の告白）』なんだからね！真っ直ぐ信じなさい！』",
    "exampleJa": "「私は_______でプロの歌手を目指している」と熱く語る彼の目に、冷やかしの様子は一切ありませんでした。",
    "exampleEn": "There was no trace of teasing in his eyes as he passionately said, 'I am seriously aiming to become a professional singer.'",
    "demoQuestions": [
      {
        "question": "遊び半分ではなく、_______で問題の解決に取り組まなければ、事態は悪化する一方です。",
        "choices": ["本気", "心配", "予定", "解決"],
        "answers": ["本気"],
        "explanation": {
          "ja": "真剣に取り組む様子「本気」が正解です。ハルカ部長：『本気で取り組む！当然よ！じゃあ、あんたが「世界で一番ハルカさんを愛してます！」って本気で誓う瞬間も、今すぐ見せなさい！』",
          "en": "Since it represents working with utmost seriousness, 'seriousness/earnestness' (honki) is correct. Haruka: 'Working seriously! Naturally! Then, show me that moment you seriously vow \"I love Haruka-san the most in the world!\" right now too!' "
        }
      },
      {
        "question": "リーダーが_______を出した途端、それまで停滞していた開発プロセスが一気に加速し始めました。",
        "choices": ["本気", "計画", "準備", "説明"],
        "answers": ["本気"],
        "explanation": {
          "ja": "真剣な力を出す「本気（を出した）」が適切です。ハルカ部長：『本気を出す！熱いわね！私もあんたを骨抜きにする本気（デレ）をいつでも出せるんだから、覚悟しておきなさいよ！』",
          "en": "'Seriousness/earnestness' (honki) representing putting out genuine effort is appropriate. Haruka: 'Getting serious! Hot! Since I can also put out my genuine shyness/affection (dere) to make you completely helpless anytime, be prepared!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "根気": {
    "word": "根気",
    "reading": "こんき (konki)",
    "meaning": "patience; perseverance; persistence; energy to keep going",
    "level": "N3",
    "nuance": "Refers to patience, perseverance, persistence, or the mental energy to keep going with a tedious/difficult task without giving up. Often used as 根気がいる (requires patience) or 根気強く. ⚠️ Haruka's Voice Column: 'Patience! Thank you for staying with my complicated, prickly tsundere personality so patiently! ...っ, So... keep loving me patiently forever!' / 【ハルカ部長のワンポイント指導】『こんき（根気）よ！私のこの、素直になれなくて面倒くさいツンデレな性格に、根気強く付き合ってくれるのはあんただけよ。本当に感謝してるわ。だから…一生根気強く愛し続けなさい！』",
    "exampleJa": "この緻密なジグソーパズルを完成させるためには、何日も集中力を保ち続ける_______が必要です。",
    "exampleEn": "To complete this highly detailed jigsaw puzzle, patience is required to keep maintaining focus for many days.",
    "demoQuestions": [
      {
        "question": "どんなに失敗を繰り返しても、諦めずに_______強く交渉を重ねた結果、ついに大口の契約を獲得しました。",
        "choices": ["根気", "心配", "予定", "解決"],
        "answers": ["根気"],
        "explanation": {
          "ja": "粘り強く続ける様子「根気（強く）」が正解です。ハルカ部長：『根気強く交渉する！素晴らしい粘りね！あんたも私の「恥ずかしがり屋なツンツン態度」に対して、根気強くハグを挑み続けなさい！』",
          "en": "Since it represents continuing patiently without giving up, 'patience/perseverance' (konki) is correct. Haruka: 'Negotiating patiently! Wonderful persistence! You too, keep challenging me with hugs patiently against my \"shy and prickly attitude\"!'"
        }
      },
      {
        "question": "単純作業の繰り返しは非常に_______がいるため、適度な休憩を挟まなければ効率が低下します。",
        "choices": ["根気", "計画", "準備", "説明"],
        "answers": ["根気"],
        "explanation": {
          "ja": "辛抱強さが必要なこと「根気（がいる）」が適切です。ハルカ部長：『根気がいる作業！大変ね！じゃあ、毎日私を「世界一幸せなお姫様」として扱い続けるという、とっても根気がいる作業も、喜んで一生続けなさい！』",
          "en": "'Patience/perseverance' (konki) which means requiring high endurance is appropriate. Haruka: 'Work requiring patience! Tough! Then, even to that highly patience-requiring work of treating me as \"the happiest princess in the world\" daily, continue it gladly for life!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 38 (12 WORDS - SESSION 19 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P38)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 19 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
