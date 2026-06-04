// ============================================
// 🏫 Soya Eagle School — Grade 1 Math Data
// 1年生 算数カリキュラム
// ============================================

export const grade1_math = {
  grade: 1,
  subject: 'math',
  subjectName: { ja: 'さんすう', en: 'Math' },
  icon: '🔢',
  color: '#4A90D9',
  units: [
    {
      id: 'g1m_u1',
      title: 'なかまづくりと かず',
      titleEN: 'Groups and Numbers',
      lessons: [
        {
          id: 'g1m_u1_l1',
          title: '1から5までの かず',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '1から5までの かずを おぼえよう！',
              visual: '🍎🍎🍎🍎🍎',
              explanation: 'りんごを いっしょに かぞえてみよう！\n🍎 いち\n🍎🍎 に\n🍎🍎🍎 さん\n🍎🍎🍎🍎 よん\n🍎🍎🍎🍎🍎 ご'
            },
            {
              type: 'quiz',
              question: 'りんごは いくつ ありますか？',
              visual: '🍎🍎🍎',
              options: ['2', '3', '4', '5'],
              correct: '3',
              hint: 'ひとつずつ かぞえてみよう',
              ttsVoice: { text: 'いち！ に！ さん！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'みかんは いくつ ありますか？',
              visual: '🍊🍊🍊🍊🍊',
              options: ['3', '4', '5', '6'],
              correct: '5',
              hint: 'ゆっくり ひとつずつ！',
              ttsVoice: { text: 'いち！ に！ さん！ よん！ ご！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'ほしは いくつ ありますか？',
              visual: '⭐⭐',
              options: ['1', '2', '3', '4'],
              correct: '2',
              hint: 'すくないから かんたんだね！',
              ttsVoice: { text: 'いち！ に！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'はなは いくつ ありますか？',
              visual: '🌸🌸🌸🌸',
              options: ['2', '3', '4', '5'],
              correct: '4',
              hint: 'ゆびで かぞえてみよう',
              ttsVoice: { text: 'いち！ に！ さん！ よん！', pitch: 1.5, rate: 0.9 }
            }
          ]
        },
        {
          id: 'g1m_u1_l2',
          title: '6から10までの かず',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '6から10までの かずを おぼえよう！',
              visual: '🔵🔵🔵🔵🔵 🔵🔵🔵🔵🔵',
              explanation: '5より おおきい かずだよ！\n🔵🔵🔵🔵🔵🔵 ろく\n🔵🔵🔵🔵🔵🔵🔵 なな\n🔵🔵🔵🔵🔵🔵🔵🔵 はち\n🔵🔵🔵🔵🔵🔵🔵🔵🔵 きゅう\n🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵 じゅう'
            },
            {
              type: 'quiz',
              question: 'ケーキは いくつ ありますか？',
              visual: '🍰🍰🍰🍰🍰🍰🍰',
              options: ['5', '6', '7', '8'],
              correct: '7',
              hint: '5こ と あと いくつかな？',
              ttsVoice: { text: 'ろく！ なな！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'くるまは いくつ ありますか？',
              visual: '🚗🚗🚗🚗🚗🚗🚗🚗🚗',
              options: ['7', '8', '9', '10'],
              correct: '9',
              hint: '10より ひとつ すくないよ',
              audioSequence: [
                { freq: 400, type: 'sawtooth', duration: 0.3, vol: 0.3, delay: 0 },
                { freq: 400, type: 'sawtooth', duration: 0.5, vol: 0.3, delay: 400 }
              ]
            },
            {
              type: 'quiz',
              question: 'おにぎりは いくつ ありますか？',
              visual: '🍙🍙🍙🍙🍙🍙',
              options: ['4', '5', '6', '7'],
              correct: '6',
              hint: '5より ひとつ おおいね',
              ttsVoice: { text: 'ろく！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'いぬは いくつ いますか？',
              visual: '🐕🐕🐕🐕🐕🐕🐕🐕🐕🐕',
              options: ['8', '9', '10', '11'],
              correct: '10',
              hint: 'ぜんぶで 10ぴき！',
              ttsVoice: { text: 'わんわん！ わんわん！ わんわん！ わんわん！ わんわん！', pitch: 1.8, rate: 1.3 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u2',
      title: 'あわせて いくつ（たしざん）',
      titleEN: 'Addition',
      lessons: [
        {
          id: 'g1m_u2_l1',
          title: 'あわせて いくつ？',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'たしざんを やってみよう！',
              visual: '🍎🍎 ＋ 🍎🍎🍎',
              explanation: '2こ と 3こ を あわせると？\n🍎🍎 ＋ 🍎🍎🍎 ＝ 🍎🍎🍎🍎🍎\nこたえは 5！\n\nこれが「たしざん」だよ！\n 2 ＋ 3 ＝ 5'
            },
            {
              type: 'quiz',
              question: '1 ＋ 2 ＝ ？',
              visual: '🍎 ＋ 🍎🍎',
              options: ['2', '3', '4', '5'],
              correct: '3',
              hint: 'ぜんぶで いくつかな？',
              audioSequence: [
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 800 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1100 }
              ]
            },
            {
              type: 'quiz',
              question: '3 ＋ 2 ＝ ？',
              visual: '🌸🌸🌸 ＋ 🌸🌸',
              options: ['4', '5', '6', '7'],
              correct: '5',
              hint: 'あわせて かぞえよう！',
              audioSequence: [
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1300 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1600 }
              ]
            },
            {
              type: 'quiz',
              question: '4 ＋ 3 ＝ ？',
              visual: '⭐⭐⭐⭐ ＋ ⭐⭐⭐',
              options: ['5', '6', '7', '8'],
              correct: '7',
              hint: '4つに 3つを たすよ',
              audioSequence: [
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 900 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1600 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1900 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 2200 }
              ]
            },
            {
              type: 'quiz',
              question: '2 ＋ 2 ＝ ？',
              visual: '🐱🐱 ＋ 🐱🐱',
              options: ['2', '3', '4', '5'],
              correct: '4',
              hint: 'おなじ かずだね',
              audioSequence: [
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1000 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1300 }
              ]
            },
            {
              type: 'quiz',
              question: '5 ＋ 4 ＝ ？',
              visual: '🍊🍊🍊🍊🍊 ＋ 🍊🍊🍊🍊',
              options: ['7', '8', '9', '10'],
              correct: '9',
              hint: '5と4を あわせると？',
              audioSequence: [
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 900 },
                { freq: 600, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1200 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 1900 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 2200 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 2500 },
                { freq: 800, type: 'triangle', duration: 0.15, vol: 0.3, delay: 2800 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u3',
      title: 'のこりは いくつ（ひきざん）',
      titleEN: 'Subtraction',
      lessons: [
        {
          id: 'g1m_u3_l1',
          title: 'のこりは いくつ？',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'ひきざんを やってみよう！',
              visual: '🍎🍎🍎🍎🍎 → 🍎🍎🍎',
              explanation: 'りんごが 5こ あります。\n2こ たべました。\nのこりは？\n\n5 − 2 ＝ 3\n\nこれが「ひきざん」だよ！'
            },
            {
              type: 'quiz',
              question: '5 − 2 ＝ ？',
              visual: '🍰🍰🍰🍰🍰 → 🍰🍰❌❌',
              options: ['2', '3', '4', '5'],
              correct: '3',
              hint: '5こから 2こ とると？',
              audioSequence: [
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 1200 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 1600 }
              ]
            },
            {
              type: 'quiz',
              question: '4 − 1 ＝ ？',
              visual: '🐶🐶🐶🐶 → 🐶❌',
              options: ['2', '3', '4', '5'],
              correct: '3',
              hint: '4ひきから 1ぴき かえると？',
              audioSequence: [
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 900 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 1500 }
              ]
            },
            {
              type: 'quiz',
              question: '7 − 3 ＝ ？',
              visual: '🌟🌟🌟🌟🌟🌟🌟 → ❌❌❌',
              options: ['3', '4', '5', '6'],
              correct: '4',
              hint: '7こから 3こ へらすと？',
              audioSequence: [
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 900 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 1200 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 1500 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 1800 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 2400 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 2700 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 3000 }
              ]
            },
            {
              type: 'quiz',
              question: '6 − 4 ＝ ？',
              visual: '🎈🎈🎈🎈🎈🎈 → ❌❌❌❌',
              options: ['1', '2', '3', '4'],
              correct: '2',
              hint: '6こから 4こ なくなると？',
              audioSequence: [
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 0 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 300 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 600 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 900 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 1200 },
                { freq: 600, type: 'sine', duration: 0.15, vol: 0.3, delay: 1500 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 2100 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 2400 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 2700 },
                { freq: 150, type: 'sawtooth', duration: 0.2, vol: 0.4, delay: 3000 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u4',
      title: 'かたち',
      titleEN: 'Shapes',
      lessons: [
        {
          id: 'g1m_u4_l1',
          title: 'いろいろな かたち',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'かたちの なまえを おぼえよう！',
              visual: '🔴 🟡 🔷 🟩',
              explanation: 'まるい かたち → ⭕ まる\nしかくい かたち → ⬜ しかく\nさんかくの かたち → 🔺 さんかく'
            },
            {
              type: 'quiz',
              question: 'これは なんの かたち？ ⚽',
              visual: '⚽',
              options: ['まる', 'しかく', 'さんかく', 'ほし'],
              correct: 'まる',
              hint: 'ころころ ころがるよ',
              ttsVoice: { text: 'ころころ、ころがるよ！', pitch: 1.2, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'これは なんの かたち？ 📦',
              visual: '📦',
              options: ['まる', 'しかく', 'さんかく', 'ほし'],
              correct: 'しかく',
              hint: 'かどが 4つ あるね',
              ttsVoice: { text: 'カクカクしているよ！', pitch: 0.5, rate: 0.8 }
            },
            {
              type: 'quiz',
              question: 'これは なんの かたち？ 🔺',
              visual: '🔺',
              options: ['まる', 'しかく', 'さんかく', 'ほし'],
              correct: 'さんかく',
              hint: 'かどが 3つ あるよ',
              audioSequence: [
                { freq: 1046.5, type: 'triangle', duration: 1.0, vol: 0.3, delay: 0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u5',
      title: 'とけい',
      titleEN: 'Telling Time',
      lessons: [
        {
          id: 'g1m_u5_l1',
          title: 'なんじかな？',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'とけいの よみかたを おぼえよう！',
              visual: '🕐🕑🕒🕓',
              explanation: 'みじかい はりが「じ」をさすよ！\n🕐 → 1じ\n🕑 → 2じ\n🕒 → 3じ\n🕓 → 4じ'
            },
            {
              type: 'quiz',
              question: 'いま なんじ？',
              visual: '🕒',
              options: ['1じ', '2じ', '3じ', '4じ'],
              correct: '3じ',
              hint: 'みじかい はりを みてね',
              audioSequence: Array.from({length: 3}).map((_, i) => ({ freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: i * 1000 }))
            },
            {
              type: 'quiz',
              question: 'いま なんじ？',
              visual: '🕕',
              options: ['4じ', '5じ', '6じ', '7じ'],
              correct: '6じ',
              hint: 'はりが したを むいているよ',
              audioSequence: Array.from({length: 6}).map((_, i) => ({ freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: i * 1000 }))
            },
            {
              type: 'quiz',
              question: 'いま なんじ？',
              visual: '🕛',
              options: ['10じ', '11じ', '12じ', '1じ'],
              correct: '12じ',
              hint: 'はりが うえを むいているよ',
              audioSequence: Array.from({length: 12}).map((_, i) => ({ freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: i * 1000 }))
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u6',
      title: '10より おおきい かず',
      titleEN: 'Numbers up to 20',
      lessons: [
        {
          id: 'g1m_u6_l1',
          title: '11から 20まで',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '10より おおきい かずを しろう！',
              visual: '🔟 と 🍎',
              explanation: '10 と 1 で 11 (じゅういち)\n10 と 2 で 12 (じゅうに)\n...\n10 と 10 で 20 (にじゅう)'
            },
            {
              type: 'quiz',
              question: '10 と 3 で いくつ？',
              visual: '🔟 と 🍎🍎🍎',
              options: ['12', '13', '14', '15'],
              correct: '13',
              hint: 'じゅう、そして 3！',
              ttsVoice: { text: 'じゅうさん！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '「じゅうご」は どれ？',
              visual: '🔟 と 🍎🍎🍎🍎🍎',
              options: ['13', '14', '15', '16'],
              correct: '15',
              hint: '10と 5 だよ',
              ttsVoice: { text: 'じゅうご！', pitch: 1.5, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u7',
      title: 'くりあがりの ある たしざん',
      titleEN: 'Addition with Carry Over',
      lessons: [
        {
          id: 'g1m_u7_l1',
          title: '8 ＋ 5 の けいさん',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '10の まとまりを つくろう！',
              visual: '8 ＋ 5',
              explanation: '8 に 2を たして 10！\n5 は 2 と 3 だから...\n10 と 3 で 13！'
            },
            {
              type: 'quiz',
              question: '8 ＋ 5 ＝ ？',
              visual: '🍎🍎🍎🍎🍎🍎🍎🍎 ＋ 🍏🍏🍏🍏🍏',
              options: ['11', '12', '13', '14'],
              correct: '13',
              hint: '10 と 3 に なるよ',
              audioSequence: [
                ...Array(8).fill().map((_, i) => ({ freq: 600, type: 'triangle', duration: 0.1, vol: 0.3, delay: i * 200 })),
                ...Array(2).fill().map((_, i) => ({ freq: 800, type: 'triangle', duration: 0.1, vol: 0.3, delay: 1600 + i * 200 })),
                ...Array(3).fill().map((_, i) => ({ freq: 1000, type: 'triangle', duration: 0.1, vol: 0.3, delay: 2400 + i * 200 }))
              ]
            },
            {
              type: 'quiz',
              question: '9 ＋ 4 ＝ ？',
              visual: '🍎🍎🍎🍎🍎🍎🍎🍎🍎 ＋ 🍏🍏🍏🍏',
              options: ['12', '13', '14', '15'],
              correct: '13',
              hint: '9に 1を たして 10！',
              audioSequence: [
                ...Array(9).fill().map((_, i) => ({ freq: 600, type: 'triangle', duration: 0.1, vol: 0.3, delay: i * 200 })),
                ...Array(1).fill().map((_, i) => ({ freq: 800, type: 'triangle', duration: 0.1, vol: 0.3, delay: 1800 + i * 200 })),
                ...Array(3).fill().map((_, i) => ({ freq: 1000, type: 'triangle', duration: 0.1, vol: 0.3, delay: 2400 + i * 200 }))
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u8',
      title: 'くりさがりの ある ひきざん',
      titleEN: 'Subtraction with Borrowing',
      lessons: [
        {
          id: 'g1m_u8_l1',
          title: '13 − 8 の けいさん',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '10から ひいてみよう！',
              visual: '13 − 8',
              explanation: '13 は 10 と 3。\n10 から 8を ひくと 2。\n2 と 3を あわせて 5！'
            },
            {
              type: 'quiz',
              question: '13 − 8 ＝ ？',
              visual: '🔟🍏🍏🍏 − 🍎🍎🍎🍎🍎🍎🍎🍎',
              options: ['4', '5', '6', '7'],
              correct: '5',
              hint: '10から 8を ひいて、3と あわせるよ',
              ttsVoice: { text: 'じゅうから、はちを、ひくよ！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '15 − 9 ＝ ？',
              visual: '🔟🍏🍏🍏🍏🍏 − 🍎🍎🍎🍎🍎🍎🍎🍎🍎',
              options: ['5', '6', '7', '8'],
              correct: '6',
              hint: '10から 9を ひくと 1だね',
              ttsVoice: { text: 'じゅうから、きゅうを、ひくよ！', pitch: 1.5, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u9',
      title: 'おおきい かず',
      titleEN: 'Numbers up to 100',
      lessons: [
        {
          id: 'g1m_u9_l1',
          title: '100までの かず',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '10の まとまりで かぞえよう！',
              visual: '🔟🔟🔟 ＝ 30',
              explanation: '10が 3つで 30（さんじゅう）\n10が 5つで 50（ごじゅう）\n10が 10こで 100（ひゃく）！'
            },
            {
              type: 'quiz',
              question: '10の まとまりが 4つ と、ばらが 2つ。いくつ？',
              visual: '🔟🔟🔟🔟 と 🍏🍏',
              options: ['40', '42', '24', '60'],
              correct: '42',
              hint: 'よんじゅう、そして に',
              ttsVoice: { text: 'よんじゅうに！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '10の まとまりが 10こ あつまると？',
              visual: '🔟🔟🔟🔟🔟🔟🔟🔟🔟🔟',
              options: ['90', '100', '110', '200'],
              correct: '100',
              hint: 'いちばん おおきな かずだよ',
              ttsVoice: { text: 'ひゃく！', pitch: 1.5, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u10',
      title: 'ながさ・かさ・ひろさ',
      titleEN: 'Measurement',
      lessons: [
        {
          id: 'g1m_u10_l1',
          title: 'ながさ くらべ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'どっちが ながいかな？',
              visual: '✏️ と 🖍️',
              explanation: 'はしっこを そろえて くらべるよ！\nえんぴつの ほうが ながいね。'
            },
            {
              type: 'quiz',
              question: 'どっちが ながい？',
              visual: '【あ】━━━━━\n【い】━━━',
              options: ['あ', 'い'],
              correct: 'あ',
              hint: 'みぎまで のびているよ',
              audioSequence: [
                { freq: 440, type: 'square', duration: 1.5, vol: 0.2, delay: 0 },
                { freq: 440, type: 'square', duration: 0.5, vol: 0.2, delay: 2000 }
              ]
            },
            {
              type: 'quiz',
              question: 'どっちが みじかい？',
              visual: '【あ】━━━━━\n【い】━━━',
              options: ['あ', 'い'],
              correct: 'い',
              hint: 'すこししか のびていないよ',
              audioSequence: [
                { freq: 440, type: 'square', duration: 1.5, vol: 0.2, delay: 0 },
                { freq: 440, type: 'square', duration: 0.5, vol: 0.2, delay: 2000 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1m_u11',
      title: 'とけい（なんじ はん）',
      titleEN: 'Time (Half past)',
      lessons: [
        {
          id: 'g1m_u11_l1',
          title: 'なんじ はん？',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「はん」の よみかたを しろう！',
              visual: '🕞',
              explanation: 'ながい はりが「6」をさすと、「はん（30ぷん）」だよ！\nみじかい はりも 3と 4の まんなかに くるよ。'
            },
            {
              type: 'quiz',
              question: 'いま なんじ はん？',
              visual: '🕞',
              options: ['2じ はん', '3じ はん', '4じ はん', '6じ はん'],
              correct: '3じ はん',
              hint: 'みじかい はりは 3を すぎているよ',
              audioSequence: [
                { freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: 0 },
                { freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: 1000 },
                { freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: 2000 },
                { freq: 660, type: 'triangle', duration: 0.3, vol: 0.3, delay: 3000 }
              ]
            },
            {
              type: 'quiz',
              question: 'いま なんじ はん？',
              visual: '🕤',
              options: ['8じ はん', '9じ はん', '10じ はん', '11じ はん'],
              correct: '9じ はん',
              hint: 'みじかい はりは 9を すぎているよ',
              audioSequence: [
                ...Array(9).fill().map((_, i) => ({ freq: 220, type: 'sine', duration: 1.5, vol: 0.4, delay: i * 800 })),
                { freq: 660, type: 'triangle', duration: 0.3, vol: 0.3, delay: 9 * 800 + 500 }
              ]
            }
          ]
        }
      ]
    }
  ]
};

// Subject definitions for all grades
export const SCHOOL_SUBJECTS = {
  math:    { ja: 'さんすう', jaKanji: '算数', en: 'Math',           icon: '🔢', color: '#4A90D9' },
  kokugo:  { ja: 'こくご',   jaKanji: '国語', en: 'Japanese',       icon: '📕', color: '#E74C3C' },
  science: { ja: 'りか',     jaKanji: '理科', en: 'Science',        icon: '🔬', color: '#27AE60' },
  social:  { ja: 'しゃかい', jaKanji: '社会', en: 'Social Studies',  icon: '🌍', color: '#F39C12' },
  english: { ja: 'えいご',   jaKanji: '英語', en: 'English',        icon: '🔤', color: '#9B59B6' },
  music:   { ja: 'おんがく', jaKanji: '音楽', en: 'Music',          icon: '🎵', color: '#E91E8A' },
  art:     { ja: 'ずこう',   jaKanji: '図工', en: 'Art & Crafts',   icon: '🎨', color: '#F1C40F' },
  pe:      { ja: 'たいいく', jaKanji: '体育', en: 'PE',             icon: '⚽', color: '#00BCD4' },
  life:    { ja: 'せいかつ', jaKanji: '生活', en: 'Life Studies',   icon: '🌱', color: '#8BC34A' },
  moral:   { ja: 'どうとく', jaKanji: '道徳', en: 'Moral Education',icon: '💛', color: '#8D6E63' },
};

// Which subjects are available per grade
export const GRADE_SUBJECTS = {
  1: ['math', 'kokugo', 'life', 'music', 'art', 'pe', 'moral'],
  2: ['math', 'kokugo', 'life', 'music', 'art', 'pe', 'moral'],
  3: ['math', 'kokugo', 'science', 'social', 'english', 'music', 'art', 'pe', 'moral'],
  4: ['math', 'kokugo', 'science', 'social', 'english', 'music', 'art', 'pe', 'moral'],
  5: ['math', 'kokugo', 'science', 'social', 'english', 'music', 'art', 'pe', 'moral'],
  6: ['math', 'kokugo', 'science', 'social', 'english', 'music', 'art', 'pe', 'moral'],
};

// Timetable template for Grade 1
export const GRADE_TIMETABLES = {
  1: {
    mon: ['math', 'kokugo', 'music', 'life', null],
    tue: ['kokugo', 'math', 'art', 'pe', null],
    wed: ['math', 'kokugo', 'life', 'moral', null],
    thu: ['kokugo', 'math', 'music', 'pe', null],
    fri: ['math', 'kokugo', 'art', 'life', null],
  },
  2: {
    mon: ['math', 'kokugo', 'music', 'life', 'pe'],
    tue: ['kokugo', 'math', 'art', 'life', 'moral'],
    wed: ['math', 'kokugo', 'pe', 'music', null],
    thu: ['kokugo', 'math', 'art', 'life', 'pe'],
    fri: ['math', 'kokugo', 'life', 'moral', null],
  },
  3: {
    mon: ['math', 'kokugo', 'science', 'social', 'english'],
    tue: ['kokugo', 'math', 'music', 'science', 'pe'],
    wed: ['math', 'kokugo', 'social', 'art', 'moral'],
    thu: ['kokugo', 'math', 'english', 'pe', 'science'],
    fri: ['math', 'kokugo', 'art', 'music', 'social'],
  },
};
// Grades 4-6 inherit grade 3 timetable for now
[4, 5, 6].forEach(g => { GRADE_TIMETABLES[g] = GRADE_TIMETABLES[3]; });
