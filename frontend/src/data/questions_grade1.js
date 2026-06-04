// src/questions_grade1.js
// 小学1年生が日常生活で目にするもの、使う言葉を厳選しました。

export const questionsGrade1 = [
  // --- たんご (type: 'word') ---
  { 
    id: '1', 
    english: ["Apple"], 
    kanji: ["りんご", "林檎"], 
    hiragana: ["りんご"], 
    type: 'word' 
  },
  { 
    id: '2', 
    english: ["Dog"], 
    kanji: ["いぬ", "犬"], 
    hiragana: ["いぬ"], 
    type: 'word' 
  },
  { 
    id: '3', 
    english: ["Cat"], 
    kanji: ["ねこ", "猫"], 
    hiragana: ["ねこ"], 
    type: 'word' 
  },
  { 
    id: '4', 
    english: ["Sun"], 
    kanji: ["たいよう", "太陽"], 
    hiragana: ["たいよう"], 
    type: 'word' 
  },
  { 
    id: '5', 
    english: ["Blue"], 
    kanji: ["あお", "青", "青色"], 
    hiragana: ["あお"], 
    type: 'word' 
  },
  { 
    id: '6', 
    english: ["Red"], 
    kanji: ["あか", "赤", "赤色"], 
    hiragana: ["あか"], 
    type: 'word' 
  },

  // --- ぶんしょう (type: 'sentence' / 文章ボーナス対象) ---
  { 
    id: 's_g1_1', 
    english: ["This is a pen.", "It is a pen."], 
    kanji: ["これはペンです。"], 
    hiragana: ["これはぺんです。"], 
    type: 'sentence' 
  },
  { 
    id: 's_g1_2', 
    english: ["I like apples.", "I love apples."], 
    kanji: ["りんごがすきです。", "私はりんごが好きです。"], 
    hiragana: ["りんごがすきです。"], 
    type: 'sentence' 
  },
  { 
    id: 's_g1_3', 
    english: ["How are you?", "How are you doing?"], 
    kanji: ["げんきですか？", "お元気ですか？"], 
    hiragana: ["げんきですか？"], 
    type: 'sentence' 
  },
  { 
    id: 's_g1_4', 
    english: ["I am happy.", "I'm happy."], 
    kanji: ["わたしはしあわせです。", "うれしいです。"], 
    hiragana: ["わたしはしあわせです。", "うれしいです。"], 
    type: 'sentence' 
  },
  { 
    id: 's_g1_5', 
    english: ["Good morning."], 
    kanji: ["おはようございます。", "おはよう。"], 
    hiragana: ["おはようございます。", "おはよう。"], 
    type: 'sentence' 
  },
  { 
    id: 's_g1_6', 
    english: ["Thank you."], 
    kanji: ["ありがとうございます。", "ありがとう。"], 
    hiragana: ["ありがとうございます。", "ありがとう。"], 
    type: 'sentence' 
  }
];