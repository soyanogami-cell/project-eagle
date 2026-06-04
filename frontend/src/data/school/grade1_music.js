// ============================================
// 🏫 Soya Eagle School — Grade 1 Music Data
// 1年生 音楽カリキュラム
// ============================================

export const grade1_music = {
  grade: 1,
  subject: 'music',
  subjectName: { ja: 'おんがく', en: 'Music' },
  icon: '🎵',
  color: '#E91E8A',
  units: [
    {
      id: 'g1mu_u1',
      title: 'がっき の おと',
      titleEN: 'Instruments',
      lessons: [
        {
          id: 'g1mu_u1_l1',
          title: 'どんな おとが なるかな？',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'がっきの おとを あてよう！',
              visual: '🥁 🎺 🎹',
              explanation: 'がっき には いろんな おとが あるよ！\n\n・「ドンドン！」\n・「プップー！」\n・「ポロロン♪」'
            },
            {
              type: 'quiz',
              question: '「ドンドン！ タンタン！」と たたいて おとを だす がっきは どれかな？',
              visual: '🎶 ドンドン！ 🎶',
              options: ['たいこ', 'ピアノ', 'ラッパ', 'ギター'],
              correct: 'たいこ',
              hint: '🥁 これだよ！',
              audioFreq: 130.81, // Low C for drum-like thump
              audioType: 'square'
            },
            {
              type: 'quiz',
              question: '「ポロロン♪」と けんばんを おして おとを だす がっきは どれかな？',
              visual: '🎶 ポロロン♪ 🎶',
              options: ['たいこ', 'ピアノ', 'ラッパ', 'カスタネット'],
              correct: 'ピアノ',
              hint: '🎹 しろと くろの けんばんが あるよ',
              audioFreq: 329.63, // E4 for piano
              audioType: 'triangle'
            },
            {
              type: 'quiz',
              question: '「カチッ！カチッ！」と てで たたいて ならそう！',
              visual: '🎶 カチッ カチッ 🎶',
              options: ['たいこ', 'ピアノ', 'カスタネット', 'ラッパ'],
              correct: 'カスタネット',
              hint: 'あかと あおの きの がっき だよ',
              audioFreq: 880.00, // High A for castanet click
              audioType: 'sawtooth'
            }
          ]
        }
      ]
    },
    {
      id: 'g1mu_u2',
      title: 'おとの たかさ',
      titleEN: 'Pitch',
      lessons: [
        {
          id: 'g1mu_u2_l1',
          title: 'たかい おと と ひくい おと',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'たかい・ひくい を ききわけよう！',
              visual: '🐭 🐘',
              explanation: 'ねずみさんの こえは「たかい」ね！\nぞうさんの なきごえは「ひくい」ね！\n\nおとの たかさを くらべてみよう！'
            },
            {
              type: 'quiz',
              question: 'ねずみさんの こえは どっちかな？',
              visual: '🐭 チューチュー',
              options: ['たかい', 'ひくい'],
              correct: 'たかい',
              hint: 'ちいさな いきものは たかい おとが でるよ',
              ttsVoice: { text: 'チューチュー', pitch: 2.0, rate: 1.2 }
            },
            {
              type: 'quiz',
              question: 'ぞうさんの なきごえは どっちかな？',
              visual: '🐘 パオーン！',
              options: ['たかい', 'ひくい'],
              correct: 'ひくい',
              hint: 'おおきな いきものは ひくい おとが でるよ',
              ttsVoice: { text: 'パオーン！', pitch: 0.1, rate: 0.8 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1mu_u3',
      title: 'ドレミの おと',
      titleEN: 'Do Re Mi',
      lessons: [
        {
          id: 'g1mu_u3_l0',
          title: 'さわれる ピアノけんばん',
          steps: [
            {
              type: 'teach',
              inputMode: 'keyboard',
              chalkTitle: 'めあて',
              chalkText: 'ドレミファソラシドを じゆうに ひいてみよう！',
              visual: '🎹',
              explanation: 'したの けんばんを おすと、ほんものの おとが なるよ！\nまずは じゆうに ドレミファソラシドを ならしながら おぼえてね！\nおぼえたら「つぎへ」を おしてね。'
            }
          ]
        },
        {
          id: 'g1mu_u3_l1',
          title: 'ドとソの おと',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「ド」と「ソ」の おとを ききわけよう！',
              visual: '🎹',
              explanation: '「▶️おとをきく」ボタンを おしてみてね！\nひくいのが「ド」、たかいのが「ソ」だよ！',
              audioFreq: 261.63 // C4 (Do)
            },
            {
              type: 'quiz',
              question: 'このおとは どっちかな？',
              visual: '❓',
              options: ['ド', 'ソ'],
              correct: 'ド',
              hint: 'すこし ひくい おとだよ',
              audioFreq: 261.63 // C4
            },
            {
              type: 'quiz',
              question: 'このおとは どっちかな？',
              visual: '❓',
              options: ['ド', 'ソ'],
              correct: 'ソ',
              hint: 'すこし たかい おとだよ',
              audioFreq: 392.00 // G4
            },
            {
              type: 'quiz',
              question: 'このおとは どっちかな？',
              visual: '❓',
              options: ['ド', 'ソ'],
              correct: 'ド',
              hint: 'どっちかな？',
              audioFreq: 261.63 // C4
            }
          ]
        },
        {
          id: 'g1mu_u3_l2',
          title: 'ド・ミ・ソ のおと',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'まんなかの「ミ」も おぼえよう！',
              visual: '🎶',
              explanation: 'ドとソの まんなかに「ミ」があるよ！\nボタンをおして「ミ」の おとを きいてね！',
              audioFreq: 329.63 // E4 (Mi)
            },
            {
              type: 'quiz',
              question: 'このおとは どれかな？',
              visual: '❓',
              options: ['ド', 'ミ', 'ソ'],
              correct: 'ミ',
              hint: 'まんなかの たかさだよ',
              audioFreq: 329.63 // E4
            },
            {
              type: 'quiz',
              question: 'このおとは どれかな？',
              visual: '❓',
              options: ['ド', 'ミ', 'ソ'],
              correct: 'ド',
              hint: 'いちばん ひくいよ',
              audioFreq: 261.63 // C4
            },
            {
              type: 'quiz',
              question: 'このおとは どれかな？',
              visual: '❓',
              options: ['ド', 'ミ', 'ソ'],
              correct: 'ソ',
              hint: 'いちばん たかいよ',
              audioFreq: 392.00 // G4
            }
          ]
        }
      ]
    },
    {
      id: 'g1mu_u4',
      title: 'ねいろ と わおん',
      titleEN: 'Timbre and Chords',
      lessons: [
        {
          id: 'g1mu_u4_l1',
          title: 'がっきの ねいろ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'がっきの「ねいろ」を ききわけよう！',
              visual: '🎺 🎹',
              explanation: 'おなじ「ド」のおとでも、がっきによって「ねいろ（音の形）」がちがうよ！\nラッパみたいな音と、ファミコンみたいな音があるよ！',
              audioFreq: 261.63,
              audioType: 'sawtooth' // Buzzier like trumpet
            },
            {
              type: 'quiz',
              question: 'この すこしビリビリした ねいろの がっきは どれかな？',
              visual: '🎺',
              options: ['ラッパ', 'ピアノ'],
              correct: 'ラッパ',
              hint: 'ビリビリしているよ',
              audioFreq: 261.63,
              audioType: 'sawtooth'
            },
            {
              type: 'quiz',
              question: 'この まるくてやさしい ねいろの がっきは どれかな？',
              visual: '🎵',
              options: ['ラッパ', 'ピアノ'],
              correct: 'ピアノ',
              hint: 'やさしい おとだよ',
              audioFreq: 261.63,
              audioType: 'sine'
            }
          ]
        },
        {
          id: 'g1mu_u4_l2',
          title: 'わおん（おとの かさなり）',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「わおん」を きいてみよう！',
              visual: '✨',
              explanation: '「ド」と「ミ」と「ソ」を いっしょに ならしてみよう！\nこれを「わおん（和音）」というよ！',
              audioFreq: [261.63, 329.63, 392.00], // C Major
              audioType: 'triangle'
            },
            {
              type: 'quiz',
              question: 'この おとは「わおん（おとの かさなり）」かな？',
              visual: '☀️',
              options: ['わおん', 'ひとつのおと'],
              correct: 'わおん',
              hint: '３つのおとが きこえるかな？',
              audioFreq: [261.63, 329.63, 392.00],
              audioType: 'triangle'
            },
            {
              type: 'quiz',
              question: 'これは「わおん」かな？ それとも「ひとつのおと」かな？',
              visual: '❓',
              options: ['わおん', 'ひとつのおと'],
              correct: 'ひとつのおと',
              hint: 'かさなっていないよ',
              audioFreq: 392.00, // G4 (single)
              audioType: 'triangle'
            }
          ]
        }
      ]
    },
    {
      id: 'g1mu_u5',
      title: 'リズムに のろう',
      titleEN: 'Rhythm',
      lessons: [
        {
          id: 'g1mu_u5_l1',
          title: 'はやい と おそい',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'おとの「はやさ」を ききわけよう！',
              visual: '🐢 🐇',
              explanation: 'おと には「はやい」と「おそい」が あるよ。\nうさぎさん みたいに はやい おと。\nかめさん みたいに おそい おと。'
            },
            {
              type: 'quiz',
              question: 'この おとは どっちかな？',
              visual: '❓',
              options: ['はやい', 'おそい'],
              correct: 'はやい',
              hint: 'タタタタタッ！ と なっているよ',
              audioSequence: Array.from({length: 8}).map((_, i) => ({ freq: 440, type: 'square', duration: 0.1, vol: 0.2, delay: i * 150 }))
            },
            {
              type: 'quiz',
              question: 'この おとは どっちかな？',
              visual: '❓',
              options: ['はやい', 'おそい'],
              correct: 'おそい',
              hint: 'ターーーン、ターーーン と なっているよ',
              audioSequence: Array.from({length: 4}).map((_, i) => ({ freq: 330, type: 'triangle', duration: 0.4, vol: 0.2, delay: i * 800 }))
            }
          ]
        },
        {
          id: 'g1mu_u5_l2',
          title: 'タン と ウン',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「おやすみ」の リズムを おぼえよう！',
              visual: '👏 🤫',
              explanation: 'おとが なる「タン！」と、\nおとが おやすみの「ウン（しーっ）」が あるよ。\nきいてみよう！',
              audioSequence: [
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 0 },
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 500 },
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 1500 }
              ]
            },
            {
              type: 'quiz',
              question: '「ウン（おやすみ）」は どこに あったかな？',
              visual: '🎶',
              options: ['さいしょ', 'まんなか', 'さいご'],
              correct: 'まんなか',
              hint: 'タン・ウン・タン だったかな？',
              audioSequence: [
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 0 },
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 1000 }
              ]
            },
            {
              type: 'quiz',
              question: '「ウン（おやすみ）」は どこに あったかな？',
              visual: '🎶',
              options: ['さいしょ', 'まんなか', 'さいご'],
              correct: 'さいご',
              hint: 'タン・タン・ウン だったかな？',
              audioSequence: [
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 0 },
                { freq: 800, type: 'sawtooth', duration: 0.1, vol: 0.2, delay: 500 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1mu_u6',
      title: 'おおきさと ながさ',
      titleEN: 'Dynamics and Duration',
      lessons: [
        {
          id: 'g1mu_u6_l1',
          title: 'おおきい おと と ちいさい おと',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'おとの「おおきさ」を ききわけよう！',
              visual: '🐘 🐭',
              explanation: 'ぞうさんの あしおと みたいに「おおきい おと」と、\nねずみさんの あしおと みたいに「ちいさい おと」が あるよ。'
            },
            {
              type: 'quiz',
              question: 'この おとは どっちかな？',
              visual: '❓',
              options: ['おおきい', 'ちいさい'],
              correct: 'おおきい',
              hint: 'ぞうさん みたいだね！',
              audioSequence: Array.from({length: 3}).map((_, i) => ({ freq: 150, type: 'square', duration: 0.3, vol: 1.0, delay: i * 800 }))
            },
            {
              type: 'quiz',
              question: 'この おとは どっちかな？',
              visual: '❓',
              options: ['おおきい', 'ちいさい'],
              correct: 'ちいさい',
              hint: 'みみを すまさないと きこえないよ',
              audioSequence: Array.from({length: 4}).map((_, i) => ({ freq: 800, type: 'triangle', duration: 0.1, vol: 0.02, delay: i * 400 }))
            }
          ]
        },
        {
          id: 'g1mu_u6_l2',
          title: 'ながい おと と みじかい おと',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'おとの「ながさ」を ききわけよう！',
              visual: '〰️ ・',
              explanation: '「チーーーーン」と のびる「ながい おと」と、\n「カチッ」と すぐきえる「みじかい おと」が あるよ。'
            },
            {
              type: 'quiz',
              question: 'この おとは どっちかな？',
              visual: '❓',
              options: ['ながい おと', 'みじかい おと'],
              correct: 'ながい おと',
              hint: 'ずーっと きこえるね',
              audioSequence: [
                { freq: 600, type: 'sine', duration: 2.5, vol: 0.3, delay: 0 }
              ]
            },
            {
              type: 'quiz',
              question: 'この おとは どっちかな？',
              visual: '❓',
              options: ['ながい おと', 'みじかい おと'],
              correct: 'みじかい おと',
              hint: 'すぐに おわっちゃったね',
              audioSequence: [
                { freq: 600, type: 'sine', duration: 0.1, vol: 0.3, delay: 0 }
              ]
            }
          ]
        }
      ]
    }
  ]
};
