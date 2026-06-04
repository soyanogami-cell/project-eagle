// ============================================
// 🏫 Soya Eagle School — Grade 1 Art & Crafts Data
// 1年生 図工（ずこう）カリキュラム
// ============================================

export const grade1_art = {
  grade: 1,
  subject: 'art',
  subjectName: { ja: 'ずこう', en: 'Art & Crafts' },
  icon: '🎨',
  color: '#F1C40F',
  units: [
    {
      id: 'g1a_u1',
      title: 'いろ と あそぼう',
      titleEN: 'Playing with Colors',
      lessons: [
        {
          id: 'g1a_u1_l1',
          title: 'いろを まぜて みよう',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'えのぐの いろを まぜて みよう！',
              visual: '🔴 ＋ 🔵 ＝ ❓',
              explanation: 'えのぐは、ちがう いろを まぜると 新しい いろに なるよ！\nあか と あお を まぜると…？'
            },
            {
              type: 'quiz',
              question: '🔴「あか」と 🔵「あお」を まぜると なにいろに なるかな？',
              visual: '🎨',
              options: ['むらさき', 'みどり', 'オレンジ', 'くろ'],
              correct: 'むらさき',
              hint: 'ぶどう の いろだよ',
              ttsVoice: { text: 'むらさき！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '🔴「あか」と 🟡「きいろ」を まぜると なにいろに なるかな？',
              visual: '🎨',
              options: ['むらさき', 'みどり', 'オレンジ', 'くろ'],
              correct: 'オレンジ',
              hint: 'みかん の いろだよ',
              ttsVoice: { text: 'オレンジ！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '🔵「あお」と 🟡「きいろ」を まぜると なにいろに なるかな？',
              visual: '🎨',
              options: ['むらさき', 'みどり', 'オレンジ', 'くろ'],
              correct: 'みどり',
              hint: 'はっぱ の いろだよ',
              ttsVoice: { text: 'みどり！', pitch: 1.5, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1a_u2',
      title: 'どうぐ を つかおう',
      titleEN: 'Using Tools',
      lessons: [
        {
          id: 'g1a_u2_l1',
          title: 'はさみ と のり',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'ずこうの どうぐを おぼえよう！',
              visual: '✂️ 🧴',
              explanation: 'かみを きる ときは「はさみ」！\nかみを くっつける ときは「のり」や「セロハンテープ」を つかうよ。'
            },
            {
              type: 'quiz',
              question: 'かみを「チョキチョキ」と きる どうぐは どれかな？',
              visual: '✂️',
              options: ['はさみ', 'のり', 'えのぐ', 'ねんど'],
              correct: 'はさみ',
              hint: 'おとを きいてみよう',
              audioSequence: [
                { freq: 2000, type: 'triangle', duration: 0.05, vol: 0.1, delay: 0 },
                { freq: 2200, type: 'triangle', duration: 0.05, vol: 0.1, delay: 100 },
                { freq: 2000, type: 'triangle', duration: 0.05, vol: 0.1, delay: 300 },
                { freq: 2200, type: 'triangle', duration: 0.05, vol: 0.1, delay: 400 }
              ] // チョキチョキ音
            },
            {
              type: 'quiz',
              question: 'きった かみを ぴったり くっつける どうぐは どれかな？',
              visual: '🧴',
              options: ['はさみ', 'のり', 'えのぐ', 'ねんど'],
              correct: 'のり',
              hint: 'ペタペタ くっつくよ',
              audioSequence: [
                { freq: 300, type: 'sine', duration: 0.1, vol: 0.2, delay: 0 },
                { freq: 350, type: 'sine', duration: 0.1, vol: 0.2, delay: 300 }
              ] // ペタペタ音
            }
          ]
        }
      ]
    },
    {
      id: 'g1a_u3',
      title: 'ねんど で あそぼう',
      titleEN: 'Playing with Clay',
      lessons: [
        {
          id: 'g1a_u3_l1',
          title: 'こねこね まるまる',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'ねんどの つかいかたを しろう！',
              visual: '🗿',
              explanation: 'ねんどは、てで こねると いろんな かたちに なるよ！\nまるめたり、ながく のばしたり してみよう。'
            },
            {
              type: 'quiz',
              question: 'ねんどを 手のひらで コロコロ ころがすと どんな かたちに なるかな？',
              visual: '🤲',
              options: ['しかく', 'さんかく', 'まる', 'ほし'],
              correct: 'まる',
              hint: 'ボールみたいに なるよ',
              audioSequence: [
                { freq: 150, type: 'sine', duration: 0.2, vol: 0.2, delay: 0 },
                { freq: 140, type: 'sine', duration: 0.2, vol: 0.2, delay: 200 },
                { freq: 130, type: 'sine', duration: 0.2, vol: 0.2, delay: 400 }
              ] // こねる音（低音）
            },
            {
              type: 'quiz',
              question: 'ねんどを つくえの うえで 前後に こすって のばすと どうなる？',
              visual: '🐍',
              options: ['まるく なる', 'ながく なる', 'ちぎれる', 'きえる'],
              correct: 'ながく なる',
              hint: 'へびさん みたいに なるよ',
              ttsVoice: { text: 'びよーん！と ながくなるよ！', pitch: 1.8, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1a_u4',
      title: 'はこ で つくろう',
      titleEN: 'Building with Boxes',
      lessons: [
        {
          id: 'g1a_u4_l1',
          title: 'つみあげよう',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'あきばこを あつめて つくろう！',
              visual: '📦 🎁',
              explanation: 'おうちにある おかしの はこ や、ティッシュの はこを つかって、ロボット や おしろを つくれるよ！'
            },
            {
              type: 'quiz',
              question: 'はこを たかく つみあげるとき、いちばん 下には どんな はこを おくと いいかな？',
              visual: '🏢',
              options: ['ちいさい はこ', 'おおきい はこ', 'まるい はこ', 'やわらかい はこ'],
              correct: 'おおきい はこ',
              hint: 'どっしり していると たおれないよ',
              audioSequence: [
                { freq: 100, type: 'square', duration: 0.2, vol: 0.3, delay: 0 },   // 大きな箱
                { freq: 200, type: 'square', duration: 0.2, vol: 0.2, delay: 400 }, // 中くらいの箱
                { freq: 400, type: 'square', duration: 0.1, vol: 0.1, delay: 800 }  // 小さな箱
              ] // 積み上げる音（だんだん高くなる）
            }
          ]
        }
      ]
    }
  ]
};
