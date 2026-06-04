// ============================================
// 🏫 Soya Eagle School — Grade 1 Kokugo (Japanese) Data
// 1年生 国語カリキュラム
// ============================================

export const grade1_kokugo = {
  grade: 1,
  subject: 'kokugo',
  subjectName: { ja: 'こくご', en: 'Japanese' },
  icon: '📕',
  color: '#E74C3C',
  units: [
    {
      id: 'g1k_u1',
      title: 'ひらがな',
      titleEN: 'Hiragana',
      lessons: [
        {
          id: 'g1k_u1_l1',
          title: 'あいうえお',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「あいうえお」を よんでみよう！',
              visual: 'あ い う え お',
              explanation: 'にほんごの さいしょの もじだよ！\n\nあ：あり の「あ」\nい：いぬ の「い」\nう：うさぎ の「う」\nえ：えんぴつ の「え」\nお：おにぎり の「お」'
            },
            {
              type: 'quiz',
              question: 'あり の「あ」は どれかな？',
              visual: '🐜',
              options: ['あ', 'い', 'う', 'え'],
              correct: 'あ',
              hint: 'さいしょの もじだよ！',
              ttsVoice: { text: 'あり！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'いぬ の「い」は どれかな？',
              visual: '🐕',
              options: ['あ', 'い', 'う', 'え'],
              correct: 'い',
              hint: '「い」から はじまるね',
              ttsVoice: { text: 'わんわん！', pitch: 1.6, rate: 1.2 }
            },
            {
              type: 'quiz',
              question: 'うさぎ の「う」は どれかな？',
              visual: '🐰',
              options: ['い', 'う', 'え', 'お'],
              correct: 'う',
              hint: 'ピョンピョン はねるよ',
              ttsVoice: { text: 'うさぎ！ ピョンピョン！', pitch: 1.8, rate: 1.0 }
            }
          ]
        },
        {
          id: 'g1k_u1_l2',
          title: 'かきくけこ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「かきくけこ」を よんでみよう！',
              visual: 'か き く け こ',
              explanation: 'か：かさ の「か」\nき：きのこ の「き」\nく：くるま の「く」\nけ：けむし の「け」\nこ：こま の「こ」'
            },
            {
              type: 'quiz',
              question: 'かさ の「か」は どれかな？',
              visual: '☂️',
              options: ['か', 'き', 'く', 'け'],
              correct: 'か',
              hint: 'あめの ひに つかうよ',
              ttsVoice: { text: 'かさ！', pitch: 1.2, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'くるま の「く」は どれかな？',
              visual: '🚗',
              options: ['か', 'き', 'く', 'こ'],
              correct: 'く',
              hint: 'ブーブー はしるよ',
              audioSequence: [ { freq: 400, type: 'sawtooth', duration: 0.4, vol: 0.3, delay: 0 } ]
            }
          ]
        }
      ]
    },
    {
      id: 'g1k_u2',
      title: 'カタカナ',
      titleEN: 'Katakana',
      lessons: [
        {
          id: 'g1k_u2_l1',
          title: 'アイウエオ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'カタカナを よんでみよう！',
              visual: 'ア イ ウ エ オ',
              explanation: 'がいこくの ことばなどに つかうよ！\n\nア：アイス の「ア」\nイ：イルカ の「イ」\nウ：ウインナー の「ウ」\nエ：エプロン の「エ」\nオ：オムライス の「オ」'
            },
            {
              type: 'quiz',
              question: 'アイス の「ア」は どれかな？',
              visual: '🍦',
              options: ['ア', 'イ', 'ウ', 'エ'],
              correct: 'ア',
              hint: 'つめたくて おいしいね',
              ttsVoice: { text: 'アイス！', pitch: 1.5, rate: 1.0 }
            },
            {
              type: 'quiz',
              question: 'イルカ の「イ」は どれかな？',
              visual: '🐬',
              options: ['ア', 'イ', 'ウ', 'オ'],
              correct: 'イ',
              hint: 'うみを およぐよ',
              ttsVoice: { text: 'イルカ！ キューキュー！', pitch: 2.0, rate: 1.2 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1k_u3',
      title: 'かん字',
      titleEN: 'Kanji',
      lessons: [
        {
          id: 'g1k_u3_l1',
          title: 'すうじの かん字',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'すうじを かん字で よもう！',
              visual: '一 二 三',
              explanation: '1 は「一」（いち）\n2 は「二」（に）\n3 は「三」（さん）\n\nよこせんの かずが そのまま かん字に なっているよ！'
            },
            {
              type: 'quiz',
              question: '「2」は どのかん字かな？',
              visual: '✌️',
              options: ['一', '二', '三', '四'],
              correct: '二',
              hint: 'よこせんが 2ぽん だよ',
              ttsVoice: { text: 'に！', pitch: 1.2, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '「三」は なんと よむ？',
              visual: '三',
              options: ['いち', 'に', 'さん', 'よん'],
              correct: 'さん',
              hint: 'よこせんが 3ぼん あるね',
              ttsVoice: { text: 'さん！', pitch: 1.2, rate: 0.9 }
            }
          ]
        },
        {
          id: 'g1k_u3_l2',
          title: 'しぜんの かん字',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'しぜんの かん字を よもう！',
              visual: '山 川 月',
              explanation: '「山」は やま ⛰️\n「川」は かわ 🏞️\n「月」は つき 🌙\n\nかたち から できた かん字だよ！'
            },
            {
              type: 'quiz',
              question: '「山」は なんと よむ？',
              visual: '⛰️',
              options: ['やま', 'かわ', 'つき', 'ひ'],
              correct: 'やま',
              hint: 'とがった かたちだね',
              ttsVoice: { text: 'やま！', pitch: 0.8, rate: 0.8 }
            },
            {
              type: 'quiz',
              question: 'かわ の かん字は どれ？',
              visual: '🏞️',
              options: ['山', '川', '月', '日'],
              correct: '川',
              hint: 'みずが ながれている かたち',
              ttsVoice: { text: 'かわ！ ザワザワ！', pitch: 1.0, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1k_u4',
      title: 'ことばの きまり',
      titleEN: 'Grammar Rules',
      lessons: [
        {
          id: 'g1k_u4_l1',
          title: 'くっつきの むし（は・を・へ）',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「は」「を」「へ」を つかおう！',
              visual: '📝',
              explanation: 'ことば と ことばを つなぐ ときは、\n「わ」→「は」\n「お」→「を」\n「え」→「へ」\nとかくよ！'
            },
            {
              type: 'quiz',
              question: 'わたし（？）がっこうに いく。',
              visual: '🏫',
              options: ['わ', 'は', 'を', 'へ'],
              correct: 'は',
              hint: '「わたし『わ』」とよむけど、かくときは？',
              ttsVoice: { text: 'わたしわ、がっこうにいくよ！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'りんご（？）たべる。',
              visual: '🍎',
              options: ['お', 'を', 'は', 'へ'],
              correct: 'を',
              hint: '「りんご『お』」とよむけど、かくときは？',
              ttsVoice: { text: 'りんごお、たべるよ！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'うみ（？）むかう。',
              visual: '🌊',
              options: ['え', 'へ', 'は', 'を'],
              correct: 'へ',
              hint: '「うみ『え』」とよむけど、かくときは？',
              ttsVoice: { text: 'うみえ、むかうよ！', pitch: 1.5, rate: 0.9 }
            }
          ]
        },
        {
          id: 'g1k_u4_l2',
          title: 'ちいさい「っ」と「ゃゅょ」',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'ちいさい もじに きをつけよう！',
              visual: '🎺',
              explanation: '「らっぱ」の「っ」\n「きんぎょ」の「ょ」\nちいさく かく もじが あるよ！'
            },
            {
              type: 'quiz',
              question: 'ら（？）ぱ',
              visual: '🎺',
              options: ['つ', 'っ', 'や', 'ゃ'],
              correct: 'っ',
              hint: 'おとが はねるよ！',
              ttsVoice: { text: 'らっ！ぱ！', pitch: 1.5, rate: 0.8 }
            },
            {
              type: 'quiz',
              question: 'きんぎ（？）',
              visual: '🐟',
              options: ['よ', 'ょ', 'ゆ', 'ゅ'],
              correct: 'ょ',
              hint: '「ぎょ」と よむよ！',
              ttsVoice: { text: 'きんぎょ！', pitch: 1.5, rate: 0.8 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1k_u5',
      title: 'いろいろな かん字',
      titleEN: 'Various Kanji',
      lessons: [
        {
          id: 'g1k_u5_l1',
          title: 'からだの かん字',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'からだの かん字を よもう！',
              visual: '目 口 手 足',
              explanation: '「目」は め 👀\n「口」は くち 👄\n「手」は て ✋\n「足」は あし 👣'
            },
            {
              type: 'quiz',
              question: '「目」は なんと よむ？',
              visual: '👀',
              options: ['め', 'くち', 'て', 'あし'],
              correct: 'め',
              hint: 'ものを見る つかいみち',
              ttsVoice: { text: 'め！', pitch: 1.2, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: '「足」は なんと よむ？',
              visual: '👣',
              options: ['め', 'くち', 'て', 'あし'],
              correct: 'あし',
              hint: 'あるく ときに つかうよ',
              ttsVoice: { text: 'あし！', pitch: 1.2, rate: 0.9 }
            }
          ]
        },
        {
          id: 'g1k_u5_l2',
          title: 'むきの かん字',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'むきの かん字を よもう！',
              visual: '上 下 左 右',
              explanation: '「上」は うえ ⬆️\n「下」は した ⬇️\n「左」は ひだり ⬅️\n「右」は みぎ ➡️'
            },
            {
              type: 'quiz',
              question: '「上」は なんと よむ？',
              visual: '⬆️',
              options: ['うえ', 'した', 'ひだり', 'みぎ'],
              correct: 'うえ',
              hint: 'そらの ほうだよ',
              ttsVoice: { text: 'うえ！', pitch: 1.5, rate: 0.9 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1k_u6',
      title: 'ぶんしょうを つくる',
      titleEN: 'Making Sentences',
      lessons: [
        {
          id: 'g1k_u6_l1',
          title: 'だれが どうした',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: '「だれが」「どうした」を あわせよう！',
              visual: '🐕 🏃',
              explanation: '「いぬが」＋「はしる」\n「とりが」＋「とぶ」\nことばを くっつけて ぶんを つくるよ！'
            },
            {
              type: 'quiz',
              question: 'つぎの ぶんで、「どうした」は どこ？\n【いぬが はしる】',
              visual: '🐕 🏃',
              options: ['いぬが', 'はしる'],
              correct: 'はしる',
              hint: 'なにを しているかな？',
              ttsVoice: { text: 'いぬが、はしる！', pitch: 1.5, rate: 0.9 }
            },
            {
              type: 'quiz',
              question: 'ぶんを つくろう。\n「とりが（　　　）」',
              visual: '🐦',
              options: ['あるく', 'とぶ', 'およぐ', 'ねる'],
              correct: 'とぶ',
              hint: 'そらを どうするかな？',
              ttsVoice: { text: 'とりが、そらを、とぶよ！', pitch: 1.8, rate: 1.0 }
            }
          ]
        }
      ]
    },
    {
      id: 'g1k_u7',
      title: 'おはなしを よむ',
      titleEN: 'Reading Stories',
      lessons: [
        {
          id: 'g1k_u7_l1',
          title: 'おおきな かぶ',
          steps: [
            {
              type: 'teach',
              chalkTitle: 'めあて',
              chalkText: 'おはなしを よんで みよう！',
              visual: '👴 👵 👧 🐶 🐱 🐭 🌿',
              explanation: 'おじいさんが かぶの たねを まきました。\n「あまい、あまい かぶに なれ。\nおおきな、おおきな かぶに なれ。」',
              ttsVoice: { text: 'おじいさんが、かぶの たねを まきました。「あまい、あまい かぶに なれ。おおきな、おおきな かぶに なれ。」', pitch: 0.8, rate: 0.85 }
            },
            {
              type: 'quiz',
              question: 'おじいさんは、なにを まきましたか？',
              visual: '👴',
              options: ['りんごの たね', 'かぶの たね', 'みかんの たね', 'はなの たね'],
              correct: 'かぶの たね',
              hint: 'おとを きいて みよう！',
              ttsVoice: { text: 'おじいさんが、かぶの たねを まきました。', pitch: 0.8, rate: 0.85 }
            },
            {
              type: 'teach',
              chalkTitle: 'よみきかせ',
              chalkText: 'つづきを よんで みよう！',
              visual: '👴 💦 🌿',
              explanation: 'おじいさんは かぶを ぬこうと しました。\n「うんとこしょ、どっこいしょ。」\nでも、かぶは ぬけません。',
              ttsVoice: { text: 'おじいさんは かぶを ぬこうと しました。「うんとこしょ、どっこいしょ。」でも、かぶは ぬけません。', pitch: 0.8, rate: 0.85 }
            },
            {
              type: 'quiz',
              question: 'かぶを ぬくときの かけごえは どれ？',
              visual: '🌿',
              options: ['えっほ、えっほ', 'よいしょ、よいしょ', 'うんとこしょ、どっこいしょ', 'わっしょい、わっしょい'],
              correct: 'うんとこしょ、どっこいしょ',
              hint: 'おとを きいて みよう！',
              ttsVoice: { text: '「うんとこしょ、どっこいしょ。」', pitch: 0.8, rate: 0.85 }
            }
          ]
        }
      ]
    }
  ]
};
