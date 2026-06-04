// ============================================
// 🏫 Soya Eagle School — Grade 1 Life Studies Data
// 1年生 生活科カリキュラム
// ============================================

export const grade1_seikatsu = {
  grade: 1,
  subject: 'life',
  subjectName: { ja: 'せいかつ', en: 'Life Studies' },
  icon: '🌱',
  color: '#8BC34A',
  units: [
    {
      id: 'g1s_u1',
      title: 'がっこう たんけん',
      titleEN: 'School Exploration',
      lessons: [
        {
          id: 'g1s_u1_l1',
          title: 'どんな へやが あるかな？',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'がっこうの へやを しろう！',
              visual: '🏫',
              explanation: 'がっこう には いろんな へやが あるよ！\n・としょしつ（ほん）\n・ほけんしつ（けが）\n・しょくいんしつ（せんせい）\n・こうちょうしつ（こうちょうせんせい）'
            },
            {
              type: 'quiz',
              question: 'けがを したときに いく へやは どこかな？',
              visual: '🩹',
              options: ['としょしつ', 'ほけんしつ', 'しょくいんしつ', 'こうちょうしつ'],
              correct: 'ほけんしつ',
              hint: 'やさしい 先生が いるよ',
              ttsVoice: { text: 'ほけんしつ！ どうしましたか？', pitch: 1.2, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'ほんを かりる へやは どこかな？',
              visual: '📚',
              options: ['としょしつ', 'ほけんしつ', 'しょくいんしつ', 'こうちょうしつ'],
              correct: 'としょしつ',
              hint: 'しずかに ほんを よむ ところだよ',
              audioSequence: [
                { freq: 400, type: 'triangle', duration: 0.1, vol: 0.1, delay: 0 },
                { freq: 420, type: 'triangle', duration: 0.1, vol: 0.1, delay: 100 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1s_u2',
      title: 'あさがおを そだてよう',
      titleEN: 'Growing Morning Glories',
      lessons: [
        {
          id: 'g1s_u2_l1',
          title: 'たねから はなへ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'あさがおの そだちかたを しろう！',
              visual: '🌱 🌺',
              explanation: 'あさがおは、こうやって おおきくなるよ！\n① たね\n② ふたば（さいしょの はっぱ）\n③ 本葉（つぎの はっぱ）\n④ つる（まきつくよ）\n⑤ はな（きれいに さくよ）'
            },
            {
              type: 'quiz',
              question: 'たねから いちばん さいしょに でてくる はっぱの なまえは？',
              visual: '🌱',
              options: ['みつば', 'ふたば', 'よつば', '本葉'],
              correct: 'ふたば',
              hint: 'はっぱが 「２つ」 でてくるよ',
              ttsVoice: { text: 'ふたば！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'あさがおの はなは、いつの きせつに さくかな？',
              visual: '☀️🌺',
              options: ['はる', 'なつ', 'あき', 'ふゆ'],
              correct: 'なつ',
              hint: 'あつい きせつだよ',
              audioSequence: [
                { freq: 4000, type: 'sawtooth', duration: 1.5, vol: 0.05, delay: 0 },
                { freq: 4200, type: 'sawtooth', duration: 1.5, vol: 0.05, delay: 500 }
              ] // 蝉の声風
            }
          ]
        }
      ]
    },
    {
      id: 'g1s_u3',
      title: 'なつと あそぼう',
      titleEN: 'Summer Activities',
      lessons: [
        {
          id: 'g1s_u3_l1',
          title: 'むし さがし',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'なつの むしを みつけよう！',
              visual: '🦋 🐞',
              explanation: 'なつに なると、たくさんの むしが でてくるよ！\n・せみ（ミーン ミーン）\n・かぶとむし（かっこいい つの！）\n・ばった（ピョーンと とぶよ）'
            },
            {
              type: 'quiz',
              question: '「ミーン ミーン」と ないて、きに とまる むしは？',
              visual: '🌳',
              options: ['かぶとむし', 'せみ', 'ばった', 'ちょうちょ'],
              correct: 'せみ',
              hint: 'なつに なると よく きこえるよ',
              audioSequence: [
                { freq: 4000, type: 'sawtooth', duration: 0.3, vol: 0.05, delay: 0 },
                { freq: 4000, type: 'sawtooth', duration: 0.3, vol: 0.05, delay: 300 },
                { freq: 4000, type: 'sawtooth', duration: 0.3, vol: 0.05, delay: 600 }
              ]
            },
            {
              type: 'quiz',
              question: 'あたまに おおきな「つの」がある、かっこいい むしは？',
              visual: '🪲',
              options: ['かぶとむし', 'せみ', 'ばった', 'ちょうちょ'],
              correct: 'かぶとむし',
              hint: 'きの しるが だいすきだよ',
              ttsVoice: { text: 'かぶとむし！', pitch: 0.8, rate: 0.8 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1s_u4',
      title: 'あきと あそぼう',
      titleEN: 'Autumn Activities',
      lessons: [
        {
          id: 'g1s_u4_l1',
          title: 'あきの きのみ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'あきの きのみを さがそう！',
              visual: '🍂 🌰',
              explanation: 'あきに なると、きの はっぱが おちて、きのみが ひろえるよ！\n・どんぐり\n・まつぼっくり\n・あかい おちば'
            },
            {
              type: 'quiz',
              question: 'まるくて コロコロ ころがる きのみは どれかな？',
              visual: '🌰',
              options: ['まつぼっくり', 'どんぐり', 'おちば', 'えだ'],
              correct: 'どんぐり',
              hint: 'ぼうしを かぶっている みたいだよ',
              audioSequence: [
                { freq: 600, type: 'triangle', duration: 0.1, vol: 0.2, delay: 0 },
                { freq: 500, type: 'triangle', duration: 0.1, vol: 0.2, delay: 100 },
                { freq: 400, type: 'triangle', duration: 0.1, vol: 0.2, delay: 200 }
              ] // 転がる音
            },
            {
              type: 'quiz',
              question: 'きの はっぱが かれて おちた ものを なにという？',
              visual: '🍂',
              options: ['まつぼっくり', 'どんぐり', 'おちば', 'えだ'],
              correct: 'おちば',
              hint: 'ふむと カサカサ おとが するよ',
              audioSequence: [
                { freq: 1000, type: 'sawtooth', duration: 0.05, vol: 0.1, delay: 0 },
                { freq: 1200, type: 'sawtooth', duration: 0.05, vol: 0.1, delay: 100 }
              ] // カサカサ音
            }
          ]
        }
      ]
    },
    {
      id: 'g1s_u5',
      title: 'むかしの あそび',
      titleEN: 'Traditional Games',
      lessons: [
        {
          id: 'g1s_u5_l1',
          title: 'むかしから ある おもちゃ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'むかしの あそびを しってみよう！',
              visual: '🪁 🇯🇵',
              explanation: 'おじいちゃん、おばあちゃんの こどものころから ある あそび だよ！\n・こま\n・けんだま\n・あやとり\n・だるまおとし'
            },
            {
              type: 'quiz',
              question: 'ひもを まきつけて、いきおいよく 投げて まわす おもちゃは？',
              visual: '🌀',
              options: ['こま', 'けんだま', 'あやとり', 'だるまおとし'],
              correct: 'こま',
              hint: 'ぐるぐる まわるよ',
              audioSequence: [
                { freq: 200, type: 'triangle', duration: 1.5, vol: 0.3, delay: 0 }
              ] // コマの回るブーンという音
            },
            {
              type: 'quiz',
              question: 'いとを つかって、ゆびで いろんな かたちを つくる あそびは？',
              visual: '🧶',
              options: ['こま', 'けんだま', 'あやとり', 'だるまおとし'],
              correct: 'あやとり',
              hint: '「ほうき」や「はしご」が つくれるよ',
              ttsVoice: { text: 'あやとり！', pitch: 1.5, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1s_u6',
      title: 'かぞく にこにこ だいさくせん',
      titleEN: 'Family Chores',
      lessons: [
        {
          id: 'g1s_u6_l1',
          title: 'おうちの おてつだい',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'おうちの ひとの おてつだいを しよう！',
              visual: '🍳 🧹 👕',
              explanation: 'かぞくが 喜ぶ おてつだいは たくさん あるよ！\n・おさらあらい\n・せんたく\n・そうじ\n・くつならべ'
            },
            {
              type: 'quiz',
              question: 'ごはんを たべた あとに できる おてつだいは どれ？',
              visual: '🍽️',
              options: ['おさらあらい', 'せんたく', 'くつならべ', 'おふろそうじ'],
              correct: 'おさらあらい',
              hint: 'つかった ものを きれいにするよ',
              audioSequence: [
                { freq: 800, type: 'sine', duration: 0.1, vol: 0.1, delay: 0 },
                { freq: 900, type: 'sine', duration: 0.1, vol: 0.1, delay: 150 },
                { freq: 1000, type: 'sine', duration: 0.2, vol: 0.1, delay: 300 }
              ] // お皿が触れ合うキュッという音
            },
            {
              type: 'quiz',
              question: 'ぬれた ふくを ほす おてつだいは どれ？',
              visual: '👕',
              options: ['おさらあらい', 'せんたく', 'くつならべ', 'おふろそうじ'],
              correct: 'せんたく',
              hint: 'おひさまの ひかりを あてるよ',
              ttsVoice: { text: 'せんたく！', pitch: 1.2, rate: 0.9 }
            }
          ]
        }
      ]
    }
  ]
};
