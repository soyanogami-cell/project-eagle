import fs from 'fs';

function appendQuestions(file, newQuestions) {
    let content = fs.readFileSync(file, 'utf8');
    const closingBracketIndex = content.lastIndexOf(']');
    if (closingBracketIndex !== -1) {
        let insertion = newQuestions.map(item => JSON.stringify(item, null, 4)).join(',\n  ');
        insertion = insertion.split('\n').map(line => '  ' + line).join('\n');
        const beforeBracket = content.substring(0, closingBracketIndex).trimEnd();
        const trailingComma = beforeBracket.endsWith(',') ? '' : ',';
        
        content = beforeBracket + trailingComma + '\n' + insertion + '\n];\n';
        fs.writeFileSync(file, content, 'utf8');
    }
}

const vocab = [
  { "id": "eiken5_mock1_v_41", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "I play (　　　) with my friends.", "options": ["tennis", "apple", "book", "desk"], "correct": "tennis", "explanation": "友達と（テニス）をします。スポーツ名が入ります。" },
  { "id": "eiken5_mock1_v_42", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "This is a beautiful (　　　).", "options": ["flower", "run", "eat", "big"], "correct": "flower", "explanation": "これは美しい（花）です。名詞が入ります。" },
  { "id": "eiken5_mock1_v_43", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "Please open the (　　　).", "options": ["door", "cat", "water", "sky"], "correct": "door", "explanation": "（ドア）を開けてください。" },
  { "id": "eiken5_mock1_v_44", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "I want to drink some (　　　).", "options": ["water", "chair", "pen", "dog"], "correct": "water", "explanation": "私は（水）を飲みたいです。" },
  { "id": "eiken5_mock1_v_45", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "She has long (　　　).", "options": ["hair", "table", "clock", "shoe"], "correct": "hair", "explanation": "彼女は長い（髪）をしています。" },
  { "id": "eiken5_mock1_v_46", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "He is my (　　　).", "options": ["brother", "book", "car", "apple"], "correct": "brother", "explanation": "彼は私の（兄弟）です。" },
  { "id": "eiken5_mock1_v_47", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "Look at the blue (　　　).", "options": ["sky", "eat", "run", "sad"], "correct": "sky", "explanation": "青い（空）を見てください。" },
  { "id": "eiken5_mock1_v_48", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "I like reading (　　　).", "options": ["books", "tennis", "water", "dogs"], "correct": "books", "explanation": "私は（本）を読むのが好きです。" },
  { "id": "eiken5_mock1_v_49", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "My favorite (　　　) is red.", "options": ["color", "animal", "sport", "food"], "correct": "color", "explanation": "私のお気に入りの（色）は赤です。" },
  { "id": "eiken5_mock1_v_50", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "I am a junior high school (　　　).", "options": ["student", "teacher", "doctor", "police"], "correct": "student", "explanation": "私は中（学生）です。" },
  { "id": "eiken5_mock1_v_51", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "Let's go to the (　　　).", "options": ["park", "apple", "blue", "swim"], "correct": "park", "explanation": "（公園）に行きましょう。" },
  { "id": "eiken5_mock1_v_52", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "Do you like (　　　)?", "options": ["music", "read", "beautiful", "old"], "correct": "music", "explanation": "あなたは（音楽）が好きですか。" },
  { "id": "eiken5_mock1_v_53", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "This is my (　　　).", "options": ["house", "eat", "play", "tall"], "correct": "house", "explanation": "ここは私の（家）です。" },
  { "id": "eiken5_mock1_v_54", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "I have two (　　　).", "options": ["cats", "water", "music", "sky"], "correct": "cats", "explanation": "私は（猫）を二匹飼っています。" },
  { "id": "eiken5_mock1_v_55", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "Good (　　　).", "options": ["morning", "apple", "run", "dog"], "correct": "morning", "explanation": "おはようございます（Good morning）。" }
];

const conv = [
  { "id": "eiken5_mock1_c_21", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: How are you?\nB: (　　　).", "options": ["I'm fine, thank you", "I'm twelve", "It's a book", "Yes, I do"], "correct": "I'm fine, thank you", "explanation": "調子を尋ねられているので、「元気です」と答えます。" },
  { "id": "eiken5_mock1_c_22", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: What time is it?\nB: (　　　).", "options": ["It's ten o'clock", "It's my bag", "I like apples", "He is my brother"], "correct": "It's ten o'clock", "explanation": "時間を尋ねられているので、「10時です」と答えます。" },
  { "id": "eiken5_mock1_c_23", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Do you have a pen?\nB: (　　　).", "options": ["Yes, I do", "Yes, I am", "No, it isn't", "It's red"], "correct": "Yes, I do", "explanation": "「Do you~?」の質問には「Yes, I do / No, I don't」で答えます。" },
  { "id": "eiken5_mock1_c_24", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Where is my book?\nB: (　　　).", "options": ["On the desk", "At five", "It is an apple", "I am fine"], "correct": "On the desk", "explanation": "場所を尋ねられているので、「机の上です」と答えます。" },
  { "id": "eiken5_mock1_c_25", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Whose bag is this?\nB: (　　　).", "options": ["It's mine", "I like it", "It is big", "No, it isn't"], "correct": "It's mine", "explanation": "誰のものか尋ねられているので、「私のです」と答えます。" },
  { "id": "eiken5_mock1_c_26", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Thank you very much.\nB: (　　　).", "options": ["You're welcome", "I'm sorry", "Me too", "Good night"], "correct": "You're welcome", "explanation": "お礼に対しては「どういたしまして（You're welcome）」と返します。" },
  { "id": "eiken5_mock1_c_27", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Is that your bike?\nB: (　　　).", "options": ["Yes, it is", "Yes, I am", "No, I don't", "It is old"], "correct": "Yes, it is", "explanation": "「Is that~?」の質問には「Yes, it is / No, it isn't」で答えます。" },
  { "id": "eiken5_mock1_c_28", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Who is that boy?\nB: (　　　).", "options": ["He is Tom", "It is my book", "He is twelve", "No, he isn't"], "correct": "He is Tom", "explanation": "誰か尋ねられているので、名前（トムです）を答えます。" },
  { "id": "eiken5_mock1_c_29", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: What is your name?\nB: (　　　).", "options": ["My name is Ken", "I am twelve", "It is an apple", "Yes, I am"], "correct": "My name is Ken", "explanation": "名前を尋ねられているので、「私の名前はケンです」と答えます。" },
  { "id": "eiken5_mock1_c_30", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Can you swim?\nB: (　　　).", "options": ["Yes, I can", "Yes, I do", "No, it isn't", "I am swim"], "correct": "Yes, I can", "explanation": "「Can you~?」の質問には「Yes, I can / No, I can't」で答えます。" }
];

const syntax = [
  { "id": "eiken5_mock1_s_21", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "I play tennis. [Syntax]", "display": "私はテニスをします。\nI ＿＿ ＿＿ ★ ＿＿ .", "choices": ["play", "tennis", ".", " "], "answers": ["tennis"], "hiragana": "I play tennis.", "explanation": { "en": "The correct order is 'I play tennis'.", "ja": "正しい語順は I play tennis. となります。" } },
  { "id": "eiken5_mock1_s_22", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "This is my pen. [Syntax]", "display": "これは私のペンです。\n＿＿ ＿＿ ★ ＿＿ .", "choices": ["is", "my", "pen", "This"], "answers": ["my"], "hiragana": "This is my pen.", "explanation": { "en": "The correct order is 'This is my pen'.", "ja": "正しい語順は This is my pen. となります。" } },
  { "id": "eiken5_mock1_s_23", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "I have two dogs. [Syntax]", "display": "私は犬を2匹飼っています。\nI ＿＿ ＿＿ ★ ＿＿ .", "choices": ["have", "two", "dogs", " "], "answers": ["dogs"], "hiragana": "I have two dogs.", "explanation": { "en": "The correct order is 'I have two dogs'.", "ja": "正しい語順は I have two dogs. となります。" } },
  { "id": "eiken5_mock1_s_24", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "She is my sister. [Syntax]", "display": "彼女は私の姉です。\nShe ＿＿ ＿＿ ★ ＿＿ .", "choices": ["is", "my", "sister", " "], "answers": ["sister"], "hiragana": "She is my sister.", "explanation": { "en": "The correct order is 'She is my sister'.", "ja": "正しい語順は She is my sister. となります。" } },
  { "id": "eiken5_mock1_s_25", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "What is this? [Syntax]", "display": "これは何ですか。\n＿＿ ＿＿ ★ ＿＿ ?", "choices": ["is", "this", "What", " "], "answers": ["this"], "hiragana": "What is this?", "explanation": { "en": "The correct order is 'What is this?'.", "ja": "正しい語順は What is this? となります。" } },
  { "id": "eiken5_mock1_s_26", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "I like English. [Syntax]", "display": "私は英語が好きです。\nI ＿＿ ＿＿ ★ ＿＿ .", "choices": ["like", "English", ".", " "], "answers": ["English"], "hiragana": "I like English.", "explanation": { "en": "The correct order is 'I like English'.", "ja": "正しい語順は I like English. となります。" } },
  { "id": "eiken5_mock1_s_27", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "He is a student. [Syntax]", "display": "彼は生徒です。\nHe ＿＿ ＿＿ ★ ＿＿ .", "choices": ["is", "a", "student", " "], "answers": ["student"], "hiragana": "He is a student.", "explanation": { "en": "The correct order is 'He is a student'.", "ja": "正しい語順は He is a student. となります。" } },
  { "id": "eiken5_mock1_s_28", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "We go to school. [Syntax]", "display": "私たちは学校へ行きます。\nWe ＿＿ ＿＿ ★ ＿＿ .", "choices": ["go", "to", "school", " "], "answers": ["school"], "hiragana": "We go to school.", "explanation": { "en": "The correct order is 'We go to school'.", "ja": "正しい語順は We go to school. となります。" } },
  { "id": "eiken5_mock1_s_29", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "Do you like cats? [Syntax]", "display": "あなたは猫が好きですか。\n＿＿ ＿＿ ★ ＿＿ ?", "choices": ["you", "like", "cats", "Do"], "answers": ["cats"], "hiragana": "Do you like cats?", "explanation": { "en": "The correct order is 'Do you like cats?'.", "ja": "正しい語順は Do you like cats? となります。" } },
  { "id": "eiken5_mock1_s_30", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "It is a book. [Syntax]", "display": "それは本です。\nIt ＿＿ ＿＿ ★ ＿＿ .", "choices": ["is", "a", "book", " "], "answers": ["book"], "hiragana": "It is a book.", "explanation": { "en": "The correct order is 'It is a book'.", "ja": "正しい語順は It is a book. となります。" } }
];

appendQuestions('./frontend/src/data/courses/eiken_5/mock1_vocab.js', vocab);
appendQuestions('./frontend/src/data/courses/eiken_5/mock1_conversation.js', conv);
appendQuestions('./frontend/src/data/courses/eiken_5/mock1_syntax.js', syntax);
console.log('Appended items manually!');
