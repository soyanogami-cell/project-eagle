import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const PAGES = {
  'jlpt-n5-particles': {
    title: 'JLPT N5 助詞完全ガイド — 無料練習問題100問',
    titleEn: 'JLPT N5 Particles Guide — 100 Free Practice Questions',
    desc: 'は・が・を・に・で・へ・と・も・から・まで — N5で必須の助詞10種を徹底解説。100問の無料練習問題付き。',
    descEn: 'Master all essential N5 particles: は, が, を, に, で, へ, と, も, から, まで with 100 free practice questions.',
    emoji: '🎯',
    color: '#3498db',
    sectionsEn: [
      { title: 'What are Particles?', content: 'Particles are the skeleton of Japanese grammar. They attach to nouns to indicate their grammatical role in a sentence. You need to know about 10 basic particles for the N5 level.' },
      { title: 'Subject Markers: "ha" vs "ga"', content: '"Ha" (wa) indicates the topic, while "ga" marks the grammatical subject or new information.\n• Watashi wa gakusei desu. (As for me, I am a student)\n• Dare ga kimashita ka? (Who came?)\n• Inu ga suki desu. (I like dogs - "ga" marks the object of like/dislike)' },
      { title: 'Object Marker "o"', content: 'Marks the direct object of an action.\n• Gohan o tabemasu. (I eat a meal)\n• Hon o yomimasu. (I read a book)\n• Ongaku o kikimasu. (I listen to music)' },
      { title: 'Location/Time: "ni" and "de"', content: '"Ni" shows existence, time, or direction. "De" shows the location of an action or means.\n• Gakkou ni ikimasu. (Direction)\n• 7-ji ni okimasu. (Time)\n• Toshokan de benkyoushimasu. (Location of action)\n• Basu de ikimasu. (Means/Tool)' },
      { title: 'Direction "he", "to" for "and/with"', content: '"He" (e) indicates direction (often interchangeable with "ni"). "To" means "with" or "and" (connecting nouns).\n• Nihon e ikimasu.\n• Tomodachi to eiga o mimasu.' },
    ],
    faq: [
      { q: '「は」と「が」の違いは？', a: '「は」は既知の話題を提示し、「が」は新情報や特定の主語を示します。「私は田中です」（自己紹介）vs「誰が田中さんですか」（特定）' },
      { q: 'N5の助詞は何種類覚えるべき？', a: '最低10種類（は・が・を・に・で・へ・と・も・から・まで）を確実に使えるようにしましょう。' },
    ],
    faqEn: [
      { q: 'What is the difference between "wa" and "ga"?', a: '"Wa" introduces a known topic, while "ga" indicates new information or a specific subject. "I am Tanaka" (self intro) vs "Who is Tanaka?" (specific).' },
      { q: 'How many particles do I need for N5?', a: 'Make sure you can confidently use at least 10: wa, ga, o, ni, de, e, to, mo, kara, made.' },
    ],
    demoQuestions: [
      { question: 'わたしは ペン＿＿＿＿＿ 手紙を書きます。', choices: ['に', 'で', 'を', 'が'], answers: ['で'], explanation: { ja: '「で」は手段や道具を表します。（ペンを使って）', en: '"De" indicates the tool or means used (with a pen).' } },
      { question: 'きのう、デパート＿＿＿＿＿ 買い物をしました。', choices: ['に', 'で', 'へ', 'を'], answers: ['で'], explanation: { ja: '「で」はアクションが行われる場所を表します。', en: '"De" marks the location where an action happens.' } },
      { question: 'あそこに 猫＿＿＿＿＿ います。', choices: ['は', 'が', 'を', 'に'], answers: ['が'], explanation: { ja: '「います/あります」の前は「が」を使います。', en: 'Use "ga" before "imasu/arimasu" to mark the subject that exists.' } },
      { question: 'わたしは 毎朝 コーヒー＿＿＿＿＿ 飲みます。', choices: ['が', 'を', 'に', 'で'], answers: ['を'], explanation: { ja: '飲む（のむ）という他動詞の目的語には「を」を使います。', en: '"o" marks the direct object of the transitive verb "nomu" (to drink).' } },
      { question: '日本＿＿＿＿＿ 桜が 綺麗です。', choices: ['に', 'で', 'は', 'の'], answers: ['の'], explanation: { ja: '「日本の桜（Japan\'s cherry blossoms）」のように、名詞と名詞を接続して所有や所属を表す「の」が正解です。', en: '"no" connects two nouns to show possession or origin (Japan\'s cherry blossoms).' } }
    ],
    course: 'jlpt_n5', category: 'particles',
  },
  'jlpt-n5-conjugation': {
    title: 'JLPT N5 動詞活用マスター — て形・ない形・た形',
    titleEn: 'JLPT N5 Verb Conjugation Guide — Te-form, Nai-form, Ta-form',
    desc: 'N5で必須の動詞活用パターンをわかりやすく解説。て形・ない形・た形・ます形の作り方と100問の無料練習問題。',
    descEn: 'Learn all essential N5 verb conjugations with clear explanations and 100 free practice questions.',
    emoji: '🔧',
    color: '#9b59b6',
    sectionsEn: [
      { title: 'Japanese Verb Groups', content: 'Japanese verbs are divided into 3 groups.\n• Group 1 (U-verbs): kaku, yomu, nomu, iku\n• Group 2 (Ru-verbs): taberu, miru, neru\n• Group 3 (Irregular): suru, kuru' },
      { title: 'How to make Te-form', content: 'Used for requests (~te kudasai) or present continuous (~te imasu).\n• kaku → kaite, nomu → nonde, taberu → tabete\n• iku → itte (Exception!)\n• suru → shite, kuru → kite' },
      { title: 'Nai-form (Negative)', content: 'Expresses negative actions.\n• kaku → kakanai, nomu → nomanai\n• taberu → tabenai, miru → minai\n• suru → shinai, kuru → konai' },
      { title: 'Ta-form (Past)', content: 'Used for past actions or experiences (~ta koto ga aru).\n• kaku → kaita, nomu → nonda\n• taberu → tabeta, miru → mita' },
      { title: '~tai desu (Desire)', content: 'Expresses "want to do". Add "tai" to the verb stem.\n• ikitai desu (ikimasu → iki + tai)\n• tabetakunai desu (negative)' },
    ],
    faq: [
      { q: 'て形が覚えられません', a: '「て形の歌」で覚えるのが効果的です。Project Eagleでは100問の練習で自然に身につきます。' },
      { q: 'グループの見分け方は？', a: '「る」で終わる動詞で、「る」の前が「い段」か「え段」ならグループ2の可能性が高いです。ただし例外もあるので、個別に覚えましょう。' },
    ],
    faqEn: [
      { q: 'I can\'t remember the Te-form conjugations.', a: 'Using the "Te-form song" is very effective. With 100 practice questions on Project Eagle, it will become natural.' },
      { q: 'How do I tell which verb group it is?', a: 'If it ends in "ru" and the sound before it is an "i" or "e" vowel, it is likely Group 2. However, there are exceptions, so learn them case by case.' },
    ],
    demoQuestions: [
      { question: 'ちょっと ＿＿＿＿＿ ください。', choices: ['待ちて', '待って', '待んで', '待いて'], answers: ['待って'], explanation: { ja: '「待つ」はグループ1です。つ→って になります。', en: '"Matsu" is group 1. It becomes "matte".' } },
      { question: 'きのう、えいがを ＿＿＿＿＿。', choices: ['見ました', '見ます', '見て', '見ない'], answers: ['見ました'], explanation: { ja: '「きのう」なので過去形（た形 / ました）を使います。', en: '"Kinou" (yesterday) requires the past tense.' } },
      { question: 'わたしは 日本へ ＿＿＿＿＿ たいです。', choices: ['行く', '行っ', '行き', '行か'], answers: ['行き'], explanation: { ja: '「たい」の前は動詞の「ます形（語幹）」です。（行きます→行き）', en: 'Use the stem form before "-tai" (ikimasu -> iki).' } },
      { question: '危ないですから、ここに入ら＿＿＿＿＿ ください。', choices: ['ないで', 'なくて', 'ず', 'なく'], answers: ['ないで'], explanation: { ja: '禁止や「〜しないでください（Please do not ~）」を表すため、ない形に「で」を接続した「ないで」が正解です。', en: '"~nai de kudasai" is the standard N5 pattern for polite negative requests/commands.' } },
      { question: '富士山（ふじさん）に 登った ＿＿＿＿＿ があります。', choices: ['こと', 'とき', 'もの', 'ところ'], answers: ['こと'], explanation: { ja: '動詞のた形（過去形）に「ことがあります」を接続して、過去の経験（〜したことがある）を表します。', en: '"Verb (Ta-form) + koto ga aru" is the grammar pattern expressing past experiences.' } }
    ],
    course: 'jlpt_n5', category: 'conjugations',
  },
  'jlpt-n5-listening': {
    title: 'JLPT N5 聴解対策 — AI音声で25問無料練習',
    titleEn: 'JLPT N5 Listening Practice — 25 Free AI-Powered Questions',
    desc: 'N5聴解セクションを徹底対策。AI生成のネイティブ音声で25問の本番形式リスニング練習。完全無料。',
    descEn: 'Practice JLPT N5 listening with 25 AI-generated native audio questions in real exam format. Completely free.',
    emoji: '🎧',
    color: '#e74c3c',
    sectionsEn: [
      { title: 'N5 Listening Format', content: 'The N5 listening section takes about 30 minutes and consists of 4 tasks.\n• Task-based Comprehension (7 Qs): Listen to a conversation and choose what to do next.\n• Comprehension of Key Points (6 Qs): Choose the correct answer to a specific question.\n• Verbal Expressions (5 Qs): Choose the appropriate expression for a situation.\n• Quick Response (6 Qs): Choose the appropriate reply to a short question.' },
      { title: 'Listening Tips', content: '1. Read the questions first — know what to listen for.\n2. Focus on keywords — you don\'t need to understand every word.\n3. Take notes — always jot down numbers, times, and places.\n4. Process of elimination — quickly discard clearly wrong options.' },
      { title: 'Common Topics', content: '• Time and schedule (What time will you do ~?)\n• Locations and directions (Where will you do ~?)\n• Shopping (How much is it? What will you buy?)\n• Weather (How is the weather tomorrow?)\n• Family and people count (How many people?)' },
      { title: 'Listening Practice on Project Eagle', content: 'Project Eagle offers 25 listening questions with native-quality audio generated by Gemini AI TTS. Practice in a realistic environment with different male and female voices, and narrator question reading.' },
    ],
    faq: [
      { q: '聴解は何回も聞けますか？', a: 'Project Eagleでは何度でも再生可能です。ただし本番では1回しか流れないので、1回で聞き取る練習もしましょう。' },
      { q: '聴解のスコアを上げるには？', a: '毎日10分のリスニング練習を続けることが最も効果的です。NHK World Japanのやさしい日本語ニュースも併用すると効果的です。' },
    ],
    faqEn: [
      { q: 'Can I listen to the audio multiple times?', a: 'On Project Eagle, you can play it as many times as you like. However, on the real exam it only plays once, so practice catching it the first time.' },
      { q: 'How can I improve my listening score?', a: 'Consistent daily 10-minute practice is most effective. Combining this with NHK World Japan\'s Easy Japanese News is also recommended.' },
    ],
    demoQuestions: [
      {
        question: '【音声の会話】\n男の人と女の人が話しています。二人はこれからまず何をしますか。\n\n男：「あ、雨が降ってきましたね。」\n女：「本当ですね。傘がありませんね。どうしましょうか。」\n男：「あそこにコンビニがありますよ。傘を買いに行きましょう。」\n女：「ええ、そうしましょう。あ、でも、その前にあそこにあるカフェで少し休みませんか。雨が強くなりそうですから。」\n男：「そうですね。そうしましょう。」\n\n【問題】二人はこれからまず何をしますか。',
        choices: [
          'コンビニへ行って、傘を買います。',
          'カフェへ行って、休みます。',
          '雨が止むまで、外で待ちます。',
          'タクシーに乗って、帰ります。',
        ],
        answers: ['カフェへ行って、休みます。'],
        explanation: {
          ja: '男の人が「傘を買いに行きましょう」と提案しましたが、女の人が「その前にあそこにあるカフェで少し休みませんか」と言い、男の人が「そうですね。そうしましょう」と同意しているため、まず行うのは「カフェへ行って休むこと」です。',
          en: 'The man suggests buying an umbrella ("傘を買いに行きましょう"), but the woman proposes "その前にあそこにあるカフェで少し休みませんか" (Before that, why don\'t we rest a bit at that cafe?). The man agrees ("そうですね。そうしましょう"), so they will go to the cafe first.'
        }
      },
      {
        question: '【音声の説明】\n店で、女の人が話しています。女の人が買ったものはどれですか。\n\n女：「すみません、このリンゴを3個と、ミカンを5個ください。あ、それから、あのバナナも1房ください。」\n店員：「はい。リンゴが3個、ミカンが5個ですね。あ、すみません、バナナは売り切れ（もうありません）です。」\n女：「あ、そうですか。じゃあ、リンゴとミカンだけでいいです。」\n店員：「わかりました。ありがとうございます。」\n\n【問題】女の人が買ったものはどれですか。',
        choices: [
          'リンゴ3個と、ミカン5個と、バナナ1房',
          'リンゴ3個と、バナナ1房',
          'ミカン5個と、バナナ1房',
          'リンゴ3個と、ミカン5個',
        ],
        answers: ['リンゴ3個と、ミカン5個'],
        explanation: {
          ja: '女の人はリンゴ3個、ミカン5個、バナナ1房を注文しましたが、バナナは売り切れだと言われたため、「リンゴとミカンだけでいいです」と答えました。よって購入したのはリンゴ3個とミカン5個です。',
          en: 'The woman wanted to buy apples, oranges, and bananas, but the clerk informed her that bananas were sold out ("売り切れです"). She replied "じゃあ、リンゴとミカンだけでいいです" (Then, just the apples and oranges are fine). Thus, she bought 3 apples and 5 oranges.'
        }
      },
      {
        question: '【音声の発話表現】\n道がわかりません。交番（警察署）の人に道を尋ねたい（聞きたい）です。何と言いますか。\n\n【問題】最も適切な表現を選んでください。',
        choices: [
          'すみません、駅はどこですか。',
          '駅へ行ってください。',
          '駅を知っていますね。',
          '駅へ行きましょう。',
        ],
        answers: ['すみません、駅はどこですか。'],
        explanation: {
          ja: '見知らぬ人や警察官に道を尋ねる際の最も丁寧で一般的な表現は「すみません、〜はどこですか」です。',
          en: 'The most polite and standard way to ask for directions is "すみません、[場所]はどこですか" (Excuse me, where is the [place]?).'
        }
      },
      {
        question: '【音声の問い】\n「昨日は荷物を持ってくれてありがとうございました。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'どういたしまして。また手伝いますよ。',
          'すみません、荷物は重かったです。',
          'はい、ありがとうございました。',
          'いいえ、荷物は持ちませんでしたよ。',
        ],
        answers: ['どういたしまして。また手伝いますよ。'],
        explanation: {
          ja: 'お礼（ありがとうございました）に対する最も自然な返答は「どういたしまして（You\'re welcome）」です。',
          en: 'The standard and most natural reply to an expression of gratitude ("ありがとう") is "どういたしまして" (You are welcome).'
        }
      },
      {
        question: '【音声の問い】\n「はじめまして。お名前は？（お名前は何ですか。）」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          '私はジョンです。アメリカから来ました。よろしく。',
          'はじめまして、ジョンと申します。どうぞよろしくお願いします。',
          'ジョンさんです。どうぞよろしく。',
          '私はジョンですが、あなたは誰ですか。',
        ],
        answers: ['はじめまして、ジョンと申します。どうぞよろしくお願いします。'],
        explanation: {
          ja: '初対面の「はじめまして。お名前は？」に対しては、「はじめまして、[名前]と申します（謙譲表現、または丁寧な名前の伝え方）。どうぞよろしくお願いします」と返すのが最も適切で好印象を与える応答です。',
          en: 'In response to "はじめまして" (Nice to meet you), replying with "はじめまして、[Name]と申します。どうぞよろしくお願いします" (Nice to meet you, my name is [Name]. Please to meet you) is the most polite and natural standard greeting.'
        }
      },
      {
        question: '【音声の会話】\n男の人と女の人が話しています。車の鍵はどこにありましたか。\n\n男：「あれ、私の車の鍵がありません。机の上に置いたのですが。」\n女：「ええと、机の上にはありませんね。あ、椅子の下はどうですか。」\n男：「あ、椅子の下にもありませんね。あ、カバンの中はどうですか。」\n女：「ありました！カバンの中にありますよ。」\n男：「ああ、よかった。ありがとうございます。」\n\n【問題】車の鍵は どこに ありましたか。',
        choices: [
          'カバンの中',
          '机の上',
          '椅子の下',
          '車の中'
        ],
        answers: ['カバンの中'],
        explanation: {
          ja: '会話の最後に、女の人が「ありました！カバンの中にありますよ」と言っており、男の人がそれに「ああ、よかった」と答えているため、鍵は「カバンの中」にありました。',
          en: 'At the end of the conversation, the woman says "ありました！カバンの中にありますよ" (Found it! It is in the bag) and the man replies "ああ,よかった" (Thank goodness). Thus, the key was inside the bag.'
        }
      },
      {
        question: '【音声の会話】\n電話で男の人と女の人が話しています。二人は何時に駅で会いますか。\n\n男：「もしもし、今日の約束ですが、何時に会いましょうか。3時はどうですか。」\n女：「3時はちょっと早いです。3時半はどうですか。」\n男：「3時半ですね。わかりました。あ、でも、電車が少し遅れそうですから、4時にしませんか。」\n女：「いいですよ。じゃあ、4時に駅で会いましょう。」\n\n【問題】二人は 何時に 駅で 会いますか。',
        choices: [
          '4時',
          '3時',
          '3時半',
          '5時'
        ],
        answers: ['4時'],
        explanation: {
          ja: '男の人が最初に3時、次に3時半を提案し、最後に電車の遅れを理由に「4時にしませんか」と聞き、女の人が「いいですよ。じゃあ、4時に」と合意しているため、会う時間は4時です。',
          en: 'The man first proposes 3:00, then 3:30. Finally, due to a train delay, he asks "4時にしませんか" (How about 4:00?). The woman agrees ("じゃあ、4時に"), so they will meet at 4:00.'
        }
      },
      {
        question: '【音声の会話】\n男の人と女の人が話しています。二人は今日、何を食べますか。\n\n男：「今日のお昼ご飯は何にしましょうか。カレーはどうですか。」\n女：「昨日の夜、カレーを食べましたよ。ラーメンが食べたいです。」\n男：「ラーメンですか。いいですね。あ、でも、新しいお寿司屋さんがオープンしましたよ。そこへ行ってみませんか。」\n女：「お寿司ですか！いいですね。じゃあ、今日はそこへ行きましょう。」\n\n【問題】二人は 今日、何を 食べますか。',
        choices: [
          'お寿司',
          'カレー',
          'ラーメン',
          'そば'
        ],
        answers: ['お寿司'],
        explanation: {
          ja: '男の人のカレーの提案は却下され、女の人がラーメンを希望しましたが、最終的に新しくオープンした「お寿司屋さん」に行くことで双方が合意したため、今日食べるのはお寿司です。',
          en: 'The proposal for curry was rejected, and although the woman wanted ramen, they both agreed to visit the newly opened sushi restaurant ("お寿司屋さん"). Therefore, they will eat sushi today.'
        }
      }
    ],
    course: 'jlpt_n5', category: 'listening',
  },
  'jlpt-n5-grammar': {
    title: 'JLPT N5 文法まとめ — 基本文型と例文',
    titleEn: 'JLPT N5 Grammar Summary — Basic Patterns & Examples',
    desc: 'N5で出題される基本文法パターンを全網羅。です/ます形、疑問文、形容詞、助数詞など、例文付きで解説。',
    descEn: 'Complete JLPT N5 grammar reference with examples. Covers desu/masu, questions, adjectives, counters and more.',
    emoji: '📖',
    color: '#1abc9c',
    sectionsEn: [
      { title: 'Desu/Masu Form (Polite)', content: 'The absolute basics of N5. Polite sentence endings.\n• Watashi wa gakusei desu. (Noun sentence)\n• Mainichi benkyoushimasu. (Verb sentence)\n• Kono hon wa omoshiroi desu. (I-adjective sentence)\n• Kono machi wa shizuka desu. (Na-adjective sentence)' },
      { title: 'How to make Questions', content: 'Just add "ka" to the end of the sentence.\n• Kore wa hon desu ka? → Hai, hon desu.\n• Nani o tabemasu ka? (Question word + ka)\n• Doko ni ikimasu ka?\n• Itsu kimashita ka?' },
      { title: 'Adjective Conjugation', content: 'I-adjectives and Na-adjectives conjugate differently.\n• takai → takakunai (negative) → takakatta (past)\n• shizuka → shizuka dewa nai (negative) → shizuka datta (past)\n• Totemo atsui desu. (Degree adverb)\n• Amari samukunai desu. (Partial negative)' },
      { title: 'Existence (aru/iru)', content: 'Use "arimasu" for inanimate objects, and "imasu" for living things.\n• Tsukue no ue ni hon ga arimasu.\n• Kouen ni neko ga imasu.\n• Kyoushitsu ni gakusei ga 20-nin imasu.' },
      { title: 'Counters', content: 'Japanese has unique ways of counting things.\n• People: hitori, futari, sannin\n• General objects: hitotsu, futatsu, mittsu\n• Flat objects: ichimai, nimai\n• Long objects: ippon, nihon' },
    ],
    faq: [
      { q: 'N5文法は何パターン覚えるべき？', a: '約50〜60パターンです。Project Eagleではゲーム形式で自然に身につきます。' },
      { q: '文法と語彙、どちらを先に？', a: '並行して学ぶのがベストですが、強いて言えば基本語彙200語を先に覚えると、文法の例文が理解しやすくなります。' },
    ],
    faqEn: [
      { q: 'How many grammar patterns are in N5?', a: 'There are about 50-60 patterns. On Project Eagle, you will learn them naturally through gamification.' },
      { q: 'Should I study grammar or vocabulary first?', a: 'It\'s best to study them in parallel. But learning 200 basic vocabulary words first makes understanding grammar examples much easier.' },
    ],
    course: 'jlpt_n5', category: 'syntax',
  },
  'jlpt-n5-reading': {
    title: 'JLPT N5 読解完全対策 — 短文・中文読解のコツと練習問題',
    titleEn: 'JLPT N5 Reading Comprehension Guide — Tips & Quiz',
    desc: 'JLPT N5の読解（短文・中文・情報検索）を徹底攻略。読解力を高めるコツ、頻出する接続詞、無料の実践練習問題クイズ。',
    descEn: 'Master the JLPT N5 Reading section (short, medium, and search tasks). Learn reading strategies, time-saving tips, and free practice quizzes.',
    emoji: '📚',
    color: '#16a085',
    sections: [
      { title: 'JLPT N5の読解セクションの概要', content: 'JLPT N5の読解（読む試験）は、言語知識の後半に出題されます。制限時間内に「短文（約80字）」「中文（約250字）」「情報検索（チラシや広告から必要な情報を見つける問題）」の3つを解く必要があります。初心者にとって長文は難しく見えますが、解き方のコツさえ掴めば確実に満点を狙えます。' },
      { title: '1. 読解を攻略するための3大黄金原則', content: 'N5読解のスコアを飛躍的に上げるための原則です。\n• 原則1: 本文の前に「質問（問題）」を必ず読む。\n何を読み取るべきか（誰が、いつ、どこで、なぜ等）を頭に入れてから探すことで、無駄なく必要な情報にたどり着けます。\n• 原則2: 「しかし」「でも」の接続詞の後に注目する。\n逆接の接続詞の直後には、作者の最も言いたい主張や、予定の変更などの重要な答えが隠されていることが非常に多いです。\n• 原則3: 難しい単語があっても立ち止まらない。\n分からない単語は前後の文脈から意味を予想するか、気にせず読み進めましょう。' },
      { title: '2. よく出題される文章パターンと表現', content: 'N5読解では、日常生活でおなじみの文章が使われます。\n• 手紙・Eメール：「〜さんへ」「〜より」の構成。用件（お願いや予定の連絡）が何かを読み取ります。\n• 日記・短い説明文：「〜をしました」「〜と思いました」などの過去形での出来事や感想がメインです。\n• 掲示・お知らせ：ゴミの出し方、教室の案内、電車の時間など。日付、時間、場所、お金（料金）の数字に印をつけながら読みましょう。' },
      { title: '3. 否定や仮定などの重要文末表現', content: '「〜ではありません（否定）」や「〜たら（条件・仮定）」の文末は、正解の選択肢を見極める上で決定的な役割を果たします。\n例えば、「雨だったら行きません」という文の場合、「行くかどうか」の判断基準は「雨が降るか」になります。文末のニュアンスを読み飛ばさないよう注意深くチェックしましょう。' },
    ],
    sectionsEn: [
      { title: 'Overview of the N5 Reading Section', content: 'The JLPT N5 Reading (Comprehension) section tests your ability to read simple texts. It consists of three parts: Short Passages (approx. 80 characters), Medium Passages (approx. 250 characters), and Information Retrieval (extracting facts from notices or advertisements). While long texts may seem intimidating, following core strategies will ensure success.' },
      { title: '1. The 3 Golden Rules for Reading Comprehension', content: 'Use these rules to instantly improve your reading speed and accuracy:\n• Rule 1: Always read the question prompt first.\nBy knowing what you need to find (Who, When, Where, Why), you can scan the passage efficiently without wasting time.\n• Rule 2: Focus on contrast markers like "shikashi" (but) or "demo" (however).\nThe sentences directly following these words almost always contain the core message, opinion, or crucial change in plans.\n• Rule 3: Do not panic over unfamiliar words.\nTry to guess their meaning from the surrounding context, or ignore them and keep reading if they do not block overall comprehension.' },
      { title: '2. Common Text Formats and Layouts', content: 'You will encounter realistic, everyday text types:\n• Letters and Emails: Pay close attention to who the sender/recipient is and the core request (e.g., meeting time change).\n• Diaries and Narratives: Focused on past events ("~mashita") and the author\'s feelings.\n• Announcements and Notices: Flyers about trash disposal, language classes, or store events. Circle dates, times, locations, and prices as you read.' },
      { title: '3. Spotting Negative and Conditional Grammar Cues', content: 'Pay extra attention to sentence endings like "~dewa arimasen" (not) or "~tara" (if/when).\nFor example, if a sentence says "Ame dattara ikimasen" (If it rains, I won\'t go), the condition "whether it rains" determines the outcome. Missing these small grammatical cues is a common trap on the exam.' },
    ],
    faq: [
      { q: '読解セクションで時間が足りなくなります。', a: '本文を最初からすべて丁寧に翻訳しながら読もうとするのが原因です。「質問を読む ➔ 本文から答えのキーワードをスキャンする ➔ 該当箇所を精読する」というプロセスを徹底してください。' },
      { q: '読解問題の漢字にはフリガナがありますか？', a: 'はい、N5レベルの漢字（約100字）以外の少し難しい漢字や熟語には、すべて「ふりがな（ルビ）」が振られています。漢字の多さに怯える必要はありません。' },
    ],
    faqEn: [
      { q: 'I always run out of time during the test.', a: 'This is usually caused by trying to translate the entire passage word-for-word. Practice this sequence instead: "Read the prompt -> Scan the text for keywords -> Carefully read only the relevant section".' },
      { q: 'Do the Kanji in the reading passages have reading aids?', a: 'Yes! Any Kanji outside the basic N5 vocabulary set (the core 100 characters) will have Furigana (reading guides next to them). You do not need to worry about advanced Kanji.' },
    ],
    demoQuestions: [
      {
        question: '【本文】佐藤さん、あしたのハイキングですが、雨が降ったら中止になります。中止のときは、朝7時までにメールで連絡します。よろしくおねがいします。田中\n\n【問題】ハイキングは どうなったら 中止になりますか。',
        choices: ['雨が降ったら', 'メールが来たら', '朝7時になったら', '田中さんが行かないとき'],
        answers: ['雨が降ったら'],
        explanation: {
          ja: '本文に「雨が降ったら中止になります」とはっきりと書かされています。',
          en: 'The text clearly states "雨が降ったら中止になります" (if it rains, it will be cancelled).'
        }
      },
      {
        question: '【本文】日本語クラスのお知らせ：毎週水曜日の午後6時から8時まで、図書館の2階で日本語クラスがあります。お金はかかりません（無料です）。予約はいりません。\n\n【問題】日本語クラスについて 正しいものは どれですか。',
        choices: [
          '毎週水曜日の午後、図書館の2階で無料で受けられる。',
          '毎週水曜日の午前、図書館の2階で有料で受けられる。',
          '毎週水曜日の午後、図書館の1階で予約が必要である。',
          '毎週金曜日の午後6時から、無料で予約が必要である。'
        ],
        answers: ['毎週水曜日の午後、図書館の2階で無料で受けられる。'],
        explanation: {
          ja: '「毎週水曜日」「午後6時〜（午後）」「図書館の2階」「無料（お金はかかりません）」「予約不要」というすべての条件が合致する選択肢が正解です。',
          en: 'This option matches all conditions stated: "Every Wednesday", "Afternoon (6 PM)", "Library 2nd floor", "Free (no money needed)", and "No reservation required".'
        }
      },
      {
        question: '【本文】リーさん、昨日貸した本はどうでしたか。面白かったら、来週の木曜日までに返してください。まだ読んでいなかったら、再来週でもいいですよ。山田\n\n【問題】リーさんは本をいつ返さなければなりませんか。',
        choices: ['面白かったら、来週の木曜日までに', '面白くなかったら、再来週までに', '読んでいなかったら、来週の木曜日までに', '昨日までに'],
        answers: ['面白かったら、来週の木曜日までに'],
        explanation: {
          ja: '「面白かったら、来週の木曜日までに返してください」と書かされています。読んでいなければ「再来週でもいい（来週でなくてもよい）」となります。',
          en: 'The text states "面白かったら、来週の木曜日までに返してください" (If it was interesting, please return it by next Thursday). If not read yet, "再来週でもいい" (the week after next is fine) applies.'
        }
      },
      {
        question: '【本文】木村先生へ：昨日、風邪をひいて学校を休んでしまいました。今日はおかげさまで熱が下がりましたが、まだ少し咳が出ます。お医者さんが「今日は家で休んだほうがいい」と言ったので、今日も学校を休みます。宿題は鈴木君に聞きます。ワン\n\n【問題】ワンさんは なぜ 今日 学校を 休みますか。',
        choices: ['まだ熱が高くて、風邪が治らないから', 'お医者さんに家で休むように言われたから', '鈴木君に宿題を聞かなければならないから', '昨日学校を休んでしまったから'],
        answers: ['お医者さんに家で休むように言われたから'],
        explanation: {
          ja: '本文に「お医者さんが『今日は家で休んだほうがいい』と言ったので、今日も学校を休みます」とあり、これが直接の理由です。熱はすでに下がっています。',
          en: 'The text states "お医者さんが『今日は家で休んだほうがいい』と言ったので、今日も学校を休みます" (Since the doctor said "it is better to rest at home today", I will be absent from school today as well). The fever has already subsided.'
        }
      },
      {
        question: '【本文】私の家族は4人です。父と母と姉と私です。父は会社員で、母は高校の英語の先生です。姉は大学生で、フランスの大学で勉強しています。私は中学生です。姉は今、日本にいなくて寂しいですが、毎日メールをしています。\n\n【問題】お姉さんは 今 どこで 何を していますか。',
        choices: ['フランスで勉強している。', '日本の高校で英語を教えている。', '日本の大学で勉強している。', '会社で働いている。'],
        answers: ['フランスで勉強している。'],
        explanation: {
          ja: '本文に「姉は大学生で、フランスの大学で勉強しています」「今、日本にいなくて」と記述されています。お母さんは高校の英語教師です。',
          en: 'The text states "お姉さんは大学生で、フランス of university details" (My older sister is a college student studying at a French university) and is not in Japan right now.'
        }
      },
      {
        question: '【本文】きのう、デパートで綺麗なコップと青いペンを買いました。これは姉の誕生日のプレゼントで、あれは私のです。\n\n【問題】『これ』は どれですか。',
        choices: ['コップ', 'ペン', 'デパート', '姉の誕生日'],
        answers: ['コップ'],
        explanation: {
          ja: '文脈上、先に述べた「コップ」が話し手に近い「これ」で指され、後に述べた「青いペン」が遠い「あれ」で指されています。よって「これ」はコップです。',
          en: 'In this context, the first mentioned item "kop-pu" (cup) is referred to as "kore" (this), and the second item "pen" is "are" (that over there). Thus, "kore" refers to the cup.'
        }
      },
      {
        question: '【本文】図書館に本が３冊あります。赤い本と、黒い本と、白い本です。赤い本は英語の本で、白い本は日本語の本です。黒い本はどれですか。\n\n【問題】黒い本は どれですか。',
        choices: ['英語でも日本語でもない本', '日本語の本', '英語の本', '図書館の本ではない'],
        answers: ['英語でも日本語でもない本'],
        explanation: {
          ja: '赤い本＝英語、白い本＝日本語と説明されているため、残る黒い本は「英語でも日本語でもない本」になります。',
          en: 'Since the red book is English and the white book is Japanese, the remaining black book must be "neither English nor Japanese".'
        }
      },
      {
        question: '【本文】木村さん、駅の前にコンビニと本屋があります。本屋のとなりに喫茶店があります。今日の午後、そこでコーヒーを飲みましょう。\n\n【問題】二人は 今日の午後、どこで コーヒーを 飲みますか。',
        choices: ['本屋のとなりの喫茶店', '駅の前のコンビニ', '駅の前の本屋', '図書館のカフェ'],
        answers: ['本屋のとなりの喫茶店'],
        explanation: {
          ja: '「そこで」は直前の「本屋のとなりの喫茶店」を指しています。よって喫茶店でコーヒーを飲みます。',
          en: '"soko" (there) points to the immediately preceding location: "the cafe next to the bookstore" (本屋のとなりの喫茶店).'
        }
      }
    ],
    course: 'jlpt_n5', category: 'reading',
  },
  'jlpt-n5-numbers': {
    title: 'JLPT N5 助数詞・数字完全マスター — つ・人・本・枚の使い分け',
    titleEn: 'JLPT N5 Numbers & Counters Guide — Tsu, Nin, Hon, Mai',
    desc: 'JLPT N5の助数詞と数字（つ・人・本・枚・個など）を徹底攻略。使い分けのルール、特殊な発音、無料練習クイズ。',
    descEn: 'Master all essential Japanese counters and numbers for the JLPT N5 exam. Learn pronunciation shifts (e.g. ippon, sanbon), with free interactive quizzes.',
    emoji: '🔢',
    color: '#f39c12',
    sections: [
      { title: '日本語の「助数詞（カウンター）」とは？', content: '日本語では、数える対象物の形状や性質によって、数字の後につける単位（助数詞）が細かく変化します。英語の "two pieces of paper" や "three bottles of beer" に近い感覚ですが、日本語はほぼすべての名詞にこの助数詞が要求されます。N5試験では、これらを正しく使い分けられるかが頻出パターンとして問われます。' },
      { title: '1. N5で必ず覚えるべき5大カウンター', content: 'N5合格に向けて、最優先で覚えるべき代表的なカウンターです。\n• 〜つ（つ）：最も万能なカウンター。球体や一般的な物体に広く使われます（一つ、二つ、三つ...）。\n• 〜人（にん）：人を数えるカウンター（一人 = ひとり、二人 = ふたり、三人 = さんにん...）。\n• 〜本（ほん）：細長いもの（傘、ペン、ペットボトル、木、ネクタイなど）を数えます。\n• 〜枚（まい）：薄くて平らなもの（Tシャツ、紙、皿、切手など）を数えます。\n• 〜冊（さつ）：本やノート、辞書などを数えます。' },
      { title: '2. 気をつけたい特殊な音変化（本・足など）', content: '「本」や「分」などを数える際、数字との組み合わせによって読み方が「ほん・ぼん・ぽん」のように変化します。これらはリスニングや語彙ポイントの超頻出ポイントです。\n【〜本の変化例】\n• 1本 = いっぽん（促音）\n• 3本 = さんぼん（濁音）\n• 6本 = ろっぽん（促音）\n• 8本 = はっぽん（促音）\n• 10本 = じゅっぽん/じっぽん\n※2、4、5、7、9は通常の「ほん」です（にほん、よんほん、ごほん...）。' },
      { title: '3. 日付と曜日の特別な数え方', content: '1日〜10日、およびいくつかの日付は特別な読み方をします。これらも数字問題として非常に出題されやすいです。\n• 1日 = ついたち\n• 2日 = ふつか\n• 3日 = みっか\n• 4日 = よっか（「ようか = 8日」との違いに注意！）\n• 5日 = いつか\n• 6日 = むいか\n• 7日 = なのか\n• 8日 = ようか\n• 9日 = ここのか\n• 10日 = とおか\n• 14日 = じゅうよっか、20日 = はつか、24日 = にじゅうよっか' },
    ],
    sectionsEn: [
      { title: 'What are Japanese Counters?', content: 'In Japanese, you cannot simply say "three beers" or "two papers" using raw numbers. Instead, you must append a specific counter suffix (助数詞) to the number depending on the shape, size, or category of the object you are counting. This is one of the most unique and highly tested parts of the JLPT N5 vocabulary section.' },
      { title: '1. The 5 Crucial Counters for N5', content: 'Prioritize mastering these five essential counter suffixes:\n• 〜つ (tsu): The universal counter. Used for general 3D objects, ideas, or when you do not know the specific counter (hitotsu, futatsu, mittsu...).\n• 〜人 (nin): Used for counting people. Watch out for the special readings: 1 person = hitori, 2 people = futari (3+ is number + nin, e.g., sannin).\n• 〜本 (hon): Used for long, thin objects (pens, umbrellas, bottles, trees, ties).\n• 〜枚 (mai): Used for flat, thin items (shirts, sheets of paper, plates, stamps).\n• 〜冊 (satsu): Used for bound objects (books, dictionaries, notebooks).' },
      { title: '2. Tricky Pronunciation Shifts (e.g., -hon, -fun)', content: 'When attaching suffixes starting with H-sounds like "hon" (bottles/pens) or F-sounds like "fun" (minutes), the sound undergoes shifts to "pon" or "bon" for certain numbers. This is a very common target on both vocab and listening sections.\n【Conjugation shifts for -hon】\n• 1 = ippon (double consonant)\n• 3 = sanbon (voiced "b")\n• 6 = roppon (double consonant)\n• 8 = happon (double consonant)\n• 10 = juppon / jippon\n*Numbers 2, 4, 5, 7, and 9 use the standard "hon" reading (nihon, yonhon, gohon...).' },
      { title: '3. Special Calendar Date Readings', content: 'Dates from the 1st to the 10th of the month, along with a few others, use completely unique native Japanese readings. You must memorize these case-by-case:\n• 1st = tsuitachi\n• 2nd = futsuka\n• 3rd = mikka\n• 4th = yokka (Be careful not to confuse this with "youka" = 8th!)\n• 5th = itsuka\n• 6th = muika\n• 7th = nanoka\n• 8th = youka\n• 9th = kokonoka\n• 10th = tooka\n• 14th = juuyokka, 20th = hatsuka, 24th = nijuuyokka.' },
    ],
    faq: [
      { q: '助数詞を忘れてしまったらどうすれば良いですか？', a: '会話では、万能カウンターである「〜つ（一つ、二つ...）」を使えば、ほとんどの場合で意味は通じます。ただし、試験対策としては最重要の5種類を確実に覚えましょう。' },
      { q: '「4日（よっか）」と「8日（ようか）」の聞き分け・書き分けのコツは？', a: '「4日」は短い「よっか」（促音）、「8日」は長い「ようか」（長音）です。発音するときも、しっかりと「っ」と「う」を区別して練習するのが一番の対策です。' },
    ],
    faqEn: [
      { q: 'What should I do if I forget a specific counter suffix?', a: 'In daily conversation, you can use the universal counter "~tsu" (hitotsu, futatsu...) for most inanimate objects, and people will understand. However, for the JLPT exam, you must confidently distinguish the core 5 counters.' },
      { q: 'How can I tell "yokka" (4th) and "youka" (8th) apart?', a: 'Pay attention to the double consonant vs long vowel. "Yokka" (4th) has a sharp, short stop: yo-kka. "Youka" (8th) is held longer: yoo-ka. Pronouncing them correctly yourself is the best way to train your ears.' },
    ],
    demoQuestions: [
      {
        question: 'テーブルの 上に 辞書が 2＿＿＿＿＿ あります。',
        choices: ['冊', '枚', '本', 'つ'],
        answers: ['冊'],
        explanation: {
          ja: '「辞書（じしょ）」は本のように綴じられたものなので、「冊（さつ）」で数えます。',
          en: '"Jisho" (dictionary) is a bound book, so count it using "satsu".'
        }
      },
      {
        question: '冷蔵庫（れいぞうこ）から 冷たい ビールを 3＿＿＿＿＿ 出してください。',
        choices: ['ほん', 'ぼん', 'ぽん', 'さつ'],
        answers: ['ぼん'],
        explanation: {
          ja: 'ビール瓶や缶のように細長いのものは「〜本（ほん）」で数えますが、3の後は音変化して「さんぼん」となります。',
          en: 'Bottles or cans are counted using "hon", but after 3 it shifts to a voiced sound "bon" (sanbon).'
        }
      },
      {
        question: 'きょうは 5月 4日＿＿＿＿＿です。',
        choices: ['よっか', 'ようか', 'よんにち', 'しにち'],
        answers: ['よっか'],
        explanation: {
          ja: '「4日」は特別な読み方で「よっか」と読みます。「8日（ようか）」との混同に注意してください。',
          en: '"4日" is read as "yokka". Make sure not to confuse it with "youka" (8th).'
        }
      },
      {
        question: '昨日、郵便局で 80円の 切手を 5＿＿＿＿＿ 買いました。',
        choices: ['枚', '本', '冊', '個'],
        answers: ['枚'],
        explanation: {
          ja: '切手（きって）のように薄くて平らなものは「枚（まい）」で数えます。',
          en: 'Flat, thin items like postage stamps ("切手") are counted using the suffix "枚 (mai)".'
        }
      },
      {
        question: '私の 部屋には 窓（まど）が ＿＿＿＿＿ あります。',
        choices: ['二つ', '二枚', '二本', '二人'],
        answers: ['二つ'],
        explanation: {
          ja: '窓などの一般的な立体物や家具のパーツを数えるときは「つ」を用います（一つ、二つ...）。',
          en: 'For general items or parts like windows ("窓"), use the universal native counter "~tsu" (hitotsu, futatsu...).'
        }
      }
    ],
    course: 'jlpt_n5', category: 'counters',
  },
  'jlpt-n5-vocab': {
    title: 'JLPT N5 必須単語・語彙マスターガイド — 頻出単語帳＆無料クイズ',
    titleEn: 'JLPT N5 Vocabulary Guide — 100 Core Words & Quiz',
    desc: 'JLPT N5に出題される最重要語彙・単語をカテゴリー別に整理。動詞、名詞、形容詞の一覧と無料の練習問題で合格力をアップ。',
    descEn: 'Study the most frequent vocabulary words for the JLPT N5 exam. Organized by category (verbs, nouns, adjectives) with free practice questions.',
    emoji: '💬',
    color: '#2ecc71',
    sections: [
      { title: 'JLPT N5の語彙・単語の概要', content: 'JLPT N5の合格に必要な語彙数は約800語です。これらは、日常的な挨拶から、学校や職場、家庭でのシンプルな会話に必要な単語で構成されています。試験では「漢字の読み方」「表記の選択」「文脈規定」「類義表現」の形式で出題されます。' },
      { title: '1. 必ず覚えるべき超重要動詞', content: 'N5の基礎となる日常動作を表す動詞です。ます形と辞書形の両方で覚えておきましょう。\n• 行く（いく）、来る（くる）、帰る（かえる）\n• 食べる（たべる）、飲む（のむ）\n• 見る（みる）、聞く（きく）、話す（はなす）、書く（かく）、読む（よむ）\n• 買う（かう）、会う（あう）、起きる（おきる）、寝る（ねる）' },
      { title: '2. 状態を表す必須形容詞（い形容詞・な形容詞）', content: '人や物の状態や感情を表す形容詞は、リスニングや読解でも超重要です。\n• い形容詞：大きい（おおきい）、小さい（ちいさい）、新しい（あたらしい）、古い（ふるい）、暑い（あつい）、寒い（さむい）、良い（いい/よい）、悪い（わるい）\n• な形容詞：静か（しずか）、賑やか（にぎやか）、親切（しんせつ）、好き（すき）、綺麗（きれい）' },
      { title: '3. 時や日常生活を表す名詞', content: 'カレンダーやスケジュール、日常の持ち物に関する名詞です。\n• 今日（きょう）、明日（あした）、昨日（きのう）、毎日（まいにち）\n• 朝（あさ）、昼（ひる）、晩/夜（ばん/よる）\n• 部屋（へや）、机（つくえ）、椅子（いす）、鞄（かばん）、服（ふく）、靴（くつ）' },
      { title: '語彙力を最速でアップさせる学習法', content: '単語単体でスペルや意味を丸暗記しようとするのは非効率的です。Project Eagleの「フレーズ・例文と一緒にゲーム感覚で覚える方法」が最も記憶に定着します。間違えた単語をAIが自動分析し、最適なタイミングで再出題する分散学習（SRS）をぜひ活用してください。' },
    ],
    sectionsEn: [
      { title: 'JLPT N5 Vocabulary Overview', content: 'To pass JLPT N5, you need to learn about 800 core vocabulary words. These include daily greetings and basic terms used at home, school, and stores. The exam tests your ability to read Kanji, choose correct spellings, match context, and identify synonyms.' },
      { title: '1. Must-Know Essential Verbs', content: 'Core verbs for daily physical activities. Learn both dictionary and polite (-masu) forms.\n• 行く (iku - to go), 来る (kuru - to come), 帰る (kaeru - to return home)\n• 食べる (taberu - to eat), 飲む (nomu - to drink)\n• 見る (miru - to see/watch), 聞く (kiku - to listen/ask), 話す (hanasu - to speak), 書く (kaku - to write), 読む (yomu - to read)\n• 買う (kau - to buy), 会う (au - to meet), 起きる (okiru - to wake up), 寝る (neru - to sleep).' },
      { title: '2. Basic Adjectives (I-adj & Na-adj)', content: 'Descriptive words are crucial for both the reading and listening sections.\n• I-adjectives: 大きい (big), 小さい (small), 新しい (new), 古い (old), 暑い (hot weather), 寒い (cold weather), 良い (good), 悪い (bad).\n• Na-adjectives: 静か (quiet), 賑やか (lively), 親切 (kind), 好き (like), 綺麗 (beautiful/clean).' },
      { title: '3. Time & Everyday Nouns', content: 'Essential nouns for calendar dates, schedules, and household items.\n• 今日 (today), 明日 (tomorrow), 昨日 (yesterday), 毎日 (every day)\n• 朝 (morning), 昼 (afternoon), 晩/夜 (evening/night)\n• 部屋 (room), 机 (desk), 椅子 (chair), 鞄 (bag), 服 (clothes).' },
      { title: 'Fastest Way to Expand Your Vocabulary', content: 'Do not just memorize static word lists. The best way to learn is by reading real context sentences. Project Eagle\'s Spaced Repetition System (SRS) automatically tracks your weak words and quizzes you at the perfect interval to build permanent memory.' },
    ],
    faq: [
      { q: '単語は漢字で覚えるべきですか？', a: 'N5レベルでは、多くの単語がひらがなで出題されますが、「行く」「食べる」などの超基本漢字を使った単語は漢字表記と一緒に覚えておくのがベストです。' },
      { q: '「きれい」は「い形容詞」ですか？', a: 'いいえ、末尾が「い」で終わりますが、「きれい（な）」は例外的に「な形容詞」です。活用するときに「きれいです（丁寧）」「きれいではない（否定）」となる点に注意しましょう。' },
    ],
    faqEn: [
      { q: 'Should I learn vocabulary in Kanji or Hiragana?', a: 'Many N5 words are written in Hiragana on the test, but learning basic verbs like "行く" (to go) and "食べる" (to eat) with their Kanji from the start is highly recommended.' },
      { q: 'Is "kirei" an I-adjective?', a: 'No! Although it ends in "i", "kirei" (beautiful/clean) is actually a Na-adjective. Note its negative form is "kirei dewa nai" (not beautiful), not "kirekunai".' },
    ],
    demoQuestions: [
      { question: 'あした 友達と えいが館で ＿＿＿＿＿。', choices: ['あいます', 'あいて', 'あい', 'あうします'], answers: ['あいます'], explanation: { ja: '「（人と）会います」が正解です。未来の予定なので「〜ます」の形にします。', en: '"Aimasu" (to meet) is the correct choice. Use the polite "-masu" form for future plans.' } },
      { question: 'この 部屋（へや）は とても ＿＿＿＿＿ ですね。', choices: ['しずか', 'しずかい', 'しずかく', 'しずかだ'], answers: ['しずか'], explanation: { ja: '「しずか（な）」はな形容詞です。「です」の前は語幹の「しずか」になります。', en: '"Shizuka" is a Na-adjective. Use its stem form before "desu".' } },
      { question: '「きのう」は 漢字で どう 書きますか。', choices: ['昨日', '明日', '今日', '毎日'], answers: ['昨日'], explanation: { ja: '「きのう」は「昨日」と書きます。「明日」は「あした」、「今日」は「きょう」です。', en: '"Kinou" is written as "昨日". "明日" is "ashita" and "今日" is "kyou".' } },
      { question: 'お腹が すきましたね。食堂（しょくどう）で 何か ＿＿＿＿＿。', choices: ['食べましょう', '飲みましょう', '行きましょう', '買いましょう'], answers: ['食べましょう'], explanation: { ja: '「お腹がすきました（おなかがすきました）」という文脈なので、食堂で何かを「食べる」提案である「食べましょう」が正解です。', en: 'The prompt says "お腹がすきました" (I\'m hungry), so the proposal to eat ("食べましょう" - let\'s eat) at the cafeteria is the correct fit.' } },
      { question: 'あそこにある 白い ＿＿＿＿＿ は だれの 傘（かさ）ですか。', choices: ['もの', 'こと', 'とき', 'ひと'], answers: ['もの'], explanation: { ja: '「白いもの」の「もの」は、傘などの具体的な物（名詞）を代名的に表します。', en: 'The pronoun "もの" (mono) refers to a physical object (in this case, the white umbrella). "白いもの" means "the white one".' } }
    ],
    course: 'jlpt_n5', category: 'vocab',
  },
  'jlpt-n5-reading': {
    title: 'JLPT N5 読解完全マスター — 読解のコツと無料練習クイズ',
    titleEn: 'JLPT N5 Reading Master — Strategies & Free Practice Quiz',
    desc: 'JLPT N5の「読解（Reading）」セクションを基礎から徹底攻略。短文・中文・情報検索の解法テクニックと、日英対訳・詳細解説付きの模擬クイズ5問。',
    descEn: 'Master the JLPT N5 Reading section. Learn core strategies for short, medium, and search tasks, with 5 free interactive practice quizzes.',
    emoji: '📚',
    color: '#1abc9c',
    sections: [
      { title: 'N5読解の全体像と時間配分', content: 'JLPT N5の「言語知識（文法）・読解」は合わせて50分間です。読解にかけられる時間は最大で20分〜25分程度となります。\n• 短文（約80字、3問程度）：1問あたり2〜3分で解きます。\n• 中文（約250字、2問程度）：1問あたり4〜5分で解きます。\n• 情報検索（広告やチラシ、1問）：3〜4分で解きます。' },
      { title: '読解攻略の鉄則1：まずは「質問」から読む', content: '本文を最初から細かく読み始めるのではなく、まず「何を答えればいいのか（誰が、いつ、どこで、何を等）」を頭に入れてから本文を読むことで、答えとなるキーワードを素早く見つけることができます。' },
      { title: '読解攻略の鉄則2：指示語（これ・それ・あれ・どれ）の前後をチェック', content: '「これ」や「それ」が何を指しているかという問題はよく出題されます。指示語が指す内容は、ほとんどの場合「そのすぐ前の文」に書かれています。前の文の主語や名詞を丁寧に確認しましょう。' },
      { title: '読解攻略の鉄則3：情報検索は「引き算」で解く', content: '最後の情報検索（チラシや案内）では、全ての文章を読む必要はありません。「日付」「時間」「値段」「対象者」などの条件を質問から読み取り、チラシ内の条件に合わない選択肢を「引き算（消去法）」で消していきましょう。' },
    ],
    sectionsEn: [
      { title: 'N5 Reading Structure & Time Allocation', content: 'The N5 "Grammar & Reading" section is 50 minutes in total. You should allocate about 20 to 25 minutes for the Reading tasks.\n• Short Passages (approx. 80 characters, 3 questions): 2-3 mins per question.\n• Medium Passages (approx. 250 characters, 2 questions): 4-5 mins per question.\n• Information Retrieval (Notice/Flyer, 1 question): 3-4 mins.' },
      { title: 'Strategy 1: Read the Questions First!', content: 'Instead of reading the entire passage word-by-word, check the question first. Knowing what you are looking for (who, when, where, what) helps you scan the text and find the answer key instantly.' },
      { title: 'Strategy 2: Track Demonstrative Pronouns (Ko-So-A-Do)', content: 'Questions asking what "kore" (this) or "sore" (that) refers to are extremely common. The answer is almost always located in the sentence directly preceding the pronoun. Check the previous nouns carefully!' },
      { title: 'Strategy 3: Solve Search Tasks by Elimination', content: 'For the information retrieval task, you do not need to read everything. Extract the "conditions" (date, time, cost, qualifications) from the question and eliminate options that fail to match them.' },
    ],
    faq: [
      { q: '知らない単語がたくさん出てきて、読むのが遅くなります', a: 'すべての単語の意味が分からなくても、前後の文脈や、知っている単語・助詞から大体の意味を推測する練習をしましょう。また、N5レベルの基本語彙はProject Eagleの単語学習で完璧にカバーできます。' },
      { q: '日本語の文章を左から右へスラスラ読むコツは？', a: '英語に翻訳しながら読むのではなく、主語「〜は」と述語「〜です/〜ます」のペアをまず見つけて、文の骨組みを捉える練習をすることです。' },
    ],
    faqEn: [
      { q: 'I encounter too many unknown words and read too slowly.', a: 'You do not need to know every single word to understand the main point. Try to guess meanings from context, particles, and related words. You can master all N5 vocabulary using Project Eagle\'s vocabulary feature!' },
      { q: 'What is the secret to reading Japanese smoothly without translating?', a: 'Avoid translating word-by-word. First, locate the subject ("~ wa") and the verb ("~ desu / ~ masu") to grasp the basic skeleton of the sentence.' },
    ],
    demoQuestions: [
      {
        question: '【本文】\n田中さん、風邪（かぜ）はどうですか。お医者さんにもらった薬は、朝ご飯の後と、晩ご飯の後に1錠ずつ飲んでください。昼ご飯の後は飲まなくてもいいです。また、熱が上がったときは、この白い薬を飲んでください。無理をしないで、今日はゆっくり休んでください。 木村\n\n【問題】田中さんは今日、薬をどのように飲まなければなりませんか。',
        choices: [
          '朝と昼と晩の食事の後に、1錠ずつ飲みます。',
          '朝ご飯と晩ご飯の後に、1錠ずつ飲みます。熱があるときは白い薬も飲みます。',
          '熱があるときだけ、朝ご飯と晩ご飯の後に薬を飲みます。',
          '毎食後に1錠ずつ飲み、熱があるときは飲まなくてもいいです。',
        ],
        answers: ['朝ご飯と晩ご飯の後に、1錠ずつ飲みます。熱があるときは白い薬も飲みます。'],
        explanation: {
          ja: '本文に「朝ご飯の後と、晩ご飯の後に1錠ずつ飲んでください」「昼ご飯の後は飲まなくてもいいです」「熱が上がったときは、この白い薬を飲んでください」とあるため、朝・晩の1錠ずつと、熱がある場合の白い薬の服用が正解です。',
          en: 'According to the note, the medicine should be taken after breakfast and dinner ("朝ご飯の後と、晩ご飯の後に1錠ずつ"). The afternoon dose is unnecessary ("昼ご飯の後は飲まなくてもいい"). Additionally, if a fever arises, the white medicine should be taken ("熱が上がったときは、この白い薬を飲んでください").'
        }
      },
      {
        question: '【本文】\n私の家族は、父と母と妹と私の4人です。父は会社員で、毎朝早く起きて仕事に行きます。母は家でピアノの先生をしています。妹は中学生で、テニスがとても上手です。私は大学生で、日本語と日本の文化を勉強しています。私たちは日曜日にはみんなで一緒に公園を散歩したり、美味しいものを食べたりします。\n\n【問題】妹について正しいものはどれですか。',
        choices: [
          '会社で働いています。',
          '家でピアノを教えています。',
          '大学生で、日本語を勉強しています。',
          '中学生で、テニスが上手です。',
        ],
        answers: ['中学生で、テニスが上手です。'],
        explanation: {
          ja: '本文に「妹は中学生で、テニスがとても上手です」と直接記述されているため、これが正解です。ピアノを教えているのは母、日本語を勉強しているのは私、会社員なのは父です。',
          en: 'The text states "妹は中学生で、テニスがとても上手です" (My younger sister is a junior high school student and is very good at tennis). Hence, this is correct. The mother teaches piano, "I" (the writer) study Japanese, and the father is a company employee.'
        }
      },
      {
        question: '【本文】\n「無料日本語クラスのお知らせ」\n毎週土曜日の午前10時から12時まで、市民センターの2階で日本語クラスを行っています。お金はかかりません（無料です）。日本語を勉強したい人は、誰でも参加できます。ノートと鉛筆を持ってきてください。辞書はなくてもいいです。参加したい人は、前日の金曜日までにメールで連絡をしてください。\n\n【問題】この日本語クラスに参加したい人は、何をしなければなりませんか。',
        choices: [
          'お金を払って、辞書を持って市民センターに行きます。',
          '土曜日の午前10時までに、直接市民センターに行くだけでいいです。',
          '金曜日までにメールで連絡をして、ノートと鉛筆を持って行きます。',
          '毎週金曜日に、市民センターの2階で申し込みをします。',
        ],
        answers: ['金曜日までにメールで連絡をして、ノートと鉛筆を持って行きます。'],
        explanation: {
          ja: '「お金はかかりません（無料）」「ノートと鉛筆を持ってきてください」「参加したい人は、前日の金曜日までにメールで連絡をしてください」とあるため、金曜日までのメール連絡と、ノート・鉛筆の持参が正解です。',
          en: 'The notice states that it is free ("お金はかかりません"), asks participants to bring notebooks and pencils ("ノートと鉛筆を持ってきてください"), and requires email registration by Friday, the day before the class ("前日の金曜日までにメールで連絡をしてください").'
        }
      },
      {
        question: '【本文】\n図書館からのお知らせ：\n借りた本は、2週間以内に返してください。もし返すのが遅くなる場合は、必ず返却期限（返す日）の前に図書館に電話をして相談してください。期限が過ぎても本を返さない場合は、新しい本を借りることができなくなります。皆さんが気持ちよく図書館を使うために、約束を守ってください。\n\n【問題】本を期限までに返さなかった場合、どうなりますか。',
        choices: [
          '図書館を使うことができなくなります。',
          '新しく本を借りることができなくなります。',
          '図書館から電話がかかってきます。',
          '2週間、図書館に入ることができません。',
        ],
        answers: ['新しく本を借りることができなくなります。'],
        explanation: {
          ja: '本文に「期限が過ぎても本を返さない場合は、新しい本を借りることができなくなります」とあるため、これが正解です。図書館に入れないわけではなく、貸出ができなくなります。',
          en: 'The text specifies: "期限が過ぎても本を返さない場合は、新しい本を借りることができなくなります" (If you do not return the books even after the deadline, you will not be able to borrow new books).'
        }
      },
      {
        question: '【本文】\n「土曜日のハイキングの予定」\n・集まる場所：さくら駅の東口（ひがしぐち）\n・集まる時間：午前8時30分（電車は8時45分に出発します）\n・持って行くもの：お弁当、水、雨具（傘やカッパ）\n・参加費（払うお金）：500円（電車代は自分で払ってください）\n※雨が降る場合は、ハイキングは中止になり、市民センターで映画を見ます。\n\n【問題】このハイキングに参加する人が準備しなければならないことはどれですか。',
        choices: [
          'さくら駅に午前8時45分までに集まり、500円と電車代を用意する。',
          'お弁当と水と雨具を持って、午前8時30分までにさくら駅の東口に集まる。',
          '雨が降ったら、市民センターに集まって映画のチケットを買う。',
          'お弁当と傘を持って、市民センターの2階に午前8時30分に集まる。',
        ],
        answers: ['お弁当と水と雨具を持って、午前8時30分までにさくら駅の東口に集まる。'],
        explanation: {
          ja: 'ハイキングの集合場所は「さくら駅の東口」、時間は「午前8時30分」、持ち物は「お弁当、水、雨具」です。雨天時は中止になり市民センターに行きますが、最初から市民センターに行くわけではありません。',
          en: 'The meetup details for the hike are "さくら駅の東口" (Sakura Station East Exit), "午前8時30分" (8:30 AM), and the required items to bring are "お弁当、水、雨具" (Lunchbox, water, rain gear). If it rains, the hike is canceled and they watch a movie instead, but they do not meet at the community center initially.'
        }
      }
    ],
    course: 'jlpt_n5', category: 'reading',
  },
  'jlpt-n5-kanji': {
    title: 'JLPT N5 漢字完全攻略ガイド — 必須100字と無料模擬クイズ',
    titleEn: 'JLPT N5 Kanji Master Guide — 100 Essential Kanji & Quiz',
    desc: 'JLPT N5合格に必要な約100の最重要漢字を徹底解説。日付や曜日、数字、基本動作などの漢字一覧と無料練習クイズ。',
    descEn: 'Master the 100 essential Kanji for the JLPT N5 exam. Learn On/Kun readings, meanings, with free interactive practice quizzes.',
    emoji: '⛩️',
    color: '#e67e22',
    sections: [
      { title: 'JLPT N5の漢字とは？', content: 'JLPT N5レベルでは、日本語学習の基礎となる約100文字の漢字を覚える必要があります。これらは、数字、曜日、時間、家族、自然、簡単な日常動作（行く、来る、見る、食べるなど）を表現するための漢字です。漢字単体ではなく、代表的な単語（熟語）と紐付けて覚えるのが最も効率的です。' },
      { title: '1. 数字とカレンダーの必須漢字', content: '日常生活で最もよく使われる数字や曜日の漢字です。\n• 数字：一、二、三、四、五、六、七、八、九、十、百、千、万（例：十万円）\n• 日付・曜日：日、月、火、水、木、金、土（例：水曜日）\n• 時間：年、月、日、時、分、半、間（例：一時半、三日間）' },
      { title: '2. 人・家族・自然の必須漢字', content: '身の回りの人や自然現象を表す漢字です。\n• 人・家族：人（ひと）、子（こ）、男（おとこ）、女（おんな）、父（ちち）、母（はは）\n• 自然：山（やま）、川（かわ）、田（た）、水（みず）、火（ひ）、木（き）、金（かね/きん）、土（つち/ど）、天（てん）、気（き）（例：山川、天気、電気）' },
      { title: '3. 日常動作の必須漢字', content: '基本的な動詞に使われる漢字です。送り仮名（漢字の後ろにつくひらがな）に注意しましょう。\n• 動作：行（い・く）、来（く・る）、帰（かえ・る）、見（み・る）、聞（き・く）、読（よ・む）、書（か・く）、話（はな・す）、食（た・べる）、飲（の・む）' },
    ],
    sectionsEn: [
      { title: 'What is JLPT N5 Kanji?', content: 'For the JLPT N5 level, you need to learn around 100 basic Kanji characters that serve as the foundation of Japanese. These cover numbers, days of the week, time, family, nature, and basic physical actions (to go, come, see, eat, etc.). Memorizing them in vocabulary context is highly recommended.' },
      { title: '1. Essential Kanji for Numbers & Calendar', content: 'Characters most frequently used for dates, time, and currency:\n• Numbers: 一 (1), 二 (2), 三 (3), 四 (4), 五 (5), 六 (6), 七 (7), 八 (8), 九 (9), 十 (10), 百 (100), 千 (1,000), 万 (10,000).\n• Days: 日 (Sunday), 月 (Monday), 火 (Tuesday), 水 (Wednesday), 木 (Thursday), 金 (Friday), 土 (Saturday).\n• Time: 年 (year), 月 (month), 日 (day), 時 (hour), 分 (minute), 半 (half), 間 (interval/duration).' },
      { title: '2. Essential Kanji for People, Family & Nature', content: 'Characters representing immediate family, people, and surrounding nature:\n• People/Family: 人 (person), 子 (child), 男 (man), 女 (woman), 父 (father), 母 (mother).\n• Nature: 山 (mountain), 川 (river), 田 (rice field), 水 (water), 火 (fire), 木 (tree), 金 (money/gold), 土 (soil), 天 (heaven/sky), 気 (spirit/energy).' },
      { title: '3. Essential Kanji for Basic Actions', content: 'Characters used for basic verbs. Pay strict attention to Okurigana (trailing Hiragana):\n• Actions: 行く (to go), 来る (to come), 帰る (to return home), 見る (to see), 聞く (to listen/ask), 読む (to read), 書く (to write), 話す (to speak), 食べる (to eat), 飲む (to drink).' },
    ],
    faq: [
      { q: '音読みと訓読み、どちらから覚えるべきですか？', a: '漢字単体（行、見など）や送り仮名がある動詞・形容詞は「訓読み」で、複数の漢字が合体した熟語（旅行、見学など）は「音読み」で読まれます。まずはよく使う単語と一緒に両方の読み方を身につけましょう。' },
      { q: '漢字の書き順は試験に出ますか？', a: 'JLPT試験では書き順そのものは直接テストされませんが、正しい書き順で書くことでバランスの良い美しい文字になり、部首などの理解も深まります。' },
    ],
    faqEn: [
      { q: 'Should I learn On\'yomi or Kun\'yomi first?', a: 'When Kanji stand alone or attach to Hiragana (verbs/adjectives), they usually use Kun\'yomi. When combined (compounds), they use On\'yomi. Learn them through highly frequent words rather than in isolation!' },
      { q: 'Is Kanji stroke order tested on the exam?', a: 'Stroke order itself is not directly tested. However, writing in the correct order helps you write balanced characters and assists in recognizing components and radicals.' },
    ],
    demoQuestions: [
      {
        question: 'あしたは ＿＿＿＿＿日 です。',
        choices: ['三つ', '三日', '三月', '三回'],
        answers: ['三日'],
        explanation: {
          ja: 'カレンダーの3日は特別な読み方で「みっか」と読みます。漢字表記は「三日」です。',
          en: 'The 3rd day of the month has a special reading "mikka", written as "三日".'
        }
      },
      {
        question: '駅の ＿＿＿＿＿口 で 待ち合わせをしましょう。',
        choices: ['東', '北', '南', '西'],
        answers: ['東'],
        explanation: {
          ja: '「東口」は「ひがしぐち」と読み、駅の東側の出口（East Exit）を意味します。',
          en: '"東口" is read as "higashiguchi" (East Exit).'
        }
      },
      {
        question: '毎日、日本語で 手紙を ＿＿＿＿＿ ます。',
        choices: ['書いて', '書き', '書か', '書く'],
        answers: ['書'],
        explanation: {
          ja: '「書く（かく）」は「書」という漢字を使います。ます形は「書きます（かきます）」です。選択肢からは「書（しょ）」の漢字部分のみ、または動詞の活用形として「書」が正解です。（※問題の「＿＿＿＿＿ ます」の前に当てはまる漢字語幹は「書」）',
          en: 'The verb "kaku" (to write) is written with the Kanji "書". The polite stem before "-masu" is "書き" (kaki), where "書" (ka) is the Kanji part.'
        }
      },
      {
        question: 'あの ＿＿＿＿＿ の 人は だれですか。',
        choices: ['男', '女', '子', '父'],
        answers: ['男'],
        explanation: {
          ja: '「男（おとこ）の人」は「Man」を意味します。「女（おんな）の人」は「Woman」です。',
          en: '"男の人" is read as "otoko no hito" (man).'
        }
      },
      {
        question: 'いま 2時＿＿＿＿＿ です。',
        choices: ['分', '間', '半', '年'],
        answers: ['半'],
        explanation: {
          ja: '「2時半（にじはん）」は「2:30（2時30分）」を意味します。「半」は「Half」を意味するN5必須漢字です。',
          en: '"半" is read as "han" (half), so "2時半" means "half past two" (2:30).'
        }
      }
    ],
    course: 'jlpt_n5', category: 'kanji',
  },
};

// JSON-LD structured data for SEO
function StructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.title,
    "description": page.desc,
    "author": { "@type": "Organization", "name": "Project Eagle" },
    "publisher": { "@type": "Organization", "name": "Project Eagle", "logo": { "@type": "ImageObject", "url": "https://soya-eagle-online.web.app/logo512.png" }},
    "url": `https://soya-eagle-online.web.app/guide/${path}`,
    "datePublished": "2026-05-13",
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://soya-eagle-online.web.app/guide/${path}` }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function CourseStructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": page.title,
    "description": page.desc,
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.web.app"
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function FAQStructuredData({ faq }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function N5GuidePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const slug = location.pathname.replace('/guide/', '');
  const isEn = slug.endsWith('-en');
  const pageKey = isEn ? slug.replace('-en', '') : slug;
  const page = PAGES[pageKey];

  useEffect(() => {
    if (page) {
      document.title = isEn ? page.titleEn : page.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', isEn ? page.descEn : page.desc);
    }
  }, [page, isEn]);

  if (!page) return <div style={{ padding: '60px', textAlign: 'center' }}>Page not found</div>;

  const sectionStyle = { marginBottom: '45px' };
  const h2Style = { fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px', color: page.color, borderBottom: `3px solid ${page.color}`, paddingBottom: '8px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      <StructuredData page={page} path={slug} />
      <CourseStructuredData page={page} path={slug} />
      <FAQStructuredData faq={isEn && page.faqEn ? page.faqEn : page.faq} />

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer', boxShadow: `0 4px 14px ${page.color}50` }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{page.emoji}</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.3, background: `linear-gradient(135deg, var(--text-primary), ${page.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? page.titleEn : page.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            {isEn ? page.descEn : page.desc}
          </p>
        </motion.div>

        {/* AdSense Slot 1 — Hero Below */}
        <div style={{ minHeight: '90px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '10px 0 30px', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="horizontal"
               data-full-width-responsive="true"></ins>
        </div>

        {/* Sections */}
        {(isEn && page.sectionsEn ? page.sectionsEn : page.sections).map((sec, i) => (
          <motion.section key={i} style={sectionStyle} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <h2 style={h2Style}>{sec.title}</h2>
            <div style={textStyle}>{sec.content}</div>
          </motion.section>
        ))}

        {/* Interactive Demo Quiz */}
        {page.demoQuestions && (
          <InteractiveDemoQuiz questions={page.demoQuestions} uiLang={isEn ? 'en' : 'ja'} color={page.color} />
        )}

        {/* CTA mid-page */}
        <div style={{ background: `linear-gradient(135deg, ${page.color}15, ${page.color}08)`, border: `1px solid ${page.color}30`, borderRadius: '20px', padding: '30px', textAlign: 'center', margin: '40px 0' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px' }}>
            {isEn ? '🦅 Ready for more practice?' : '🦅 本格的な練習を始めよう！'}
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem' }}>
            {isEn ? 'Project Eagle offers 10,000+ free, gamified questions with AI feedback.' : 'Project Eagleなら、1万問以上の問題をゲーム感覚で楽しく学べます。AI解説付き。'}
          </p>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '15px 40px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: `0 8px 24px ${page.color}40` }}>
            {isEn ? 'Start Free Practice →' : '無料で練習を始める →'}
          </button>
        </div>

        {/* Amazon Affiliate — Recommended Study Material */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '24px', margin: '30px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ fontSize: '1.3rem' }}>📚</span>
            <span style={{ fontWeight: '800', fontSize: '1.05rem' }}>{isEn ? 'Recommended Study Material' : 'おすすめ教材'}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: 'var(--bg-color)', padding: '2px 8px', borderRadius: '8px', marginLeft: 'auto' }}>PR</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '14px' }}>
            {isEn 
              ? 'Complement your online practice with the official JLPT N5 exam book. Real test format questions to prepare you for exam day! ★★★★★'
              : 'オンライン学習と公式問題集を併用して合格率UP！本番と同じ形式で力試しできます。★★★★★'}
          </p>
          <a 
            href="https://www.amazon.com/JLPT-KOSHIKI-MONDAISHU-N5-LIVRE/dp/4893589407?&linkCode=ll2&tag=soya0d-20&linkId=fddb2f4394ee47a353de686b01d7d467&language=en_US&ref_=as_li_ss_tl"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#FF9900', color: '#111', padding: '12px 28px', borderRadius: '12px', fontWeight: '800', fontSize: '0.95rem', textDecoration: 'none', transition: 'transform 0.2s' }}
            onMouseOver={e => e.target.style.transform = 'scale(1.03)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          >
            {isEn ? "View 'JLPT N5 Official Book' on Amazon 📖" : "Amazonで『JLPT N5公式問題集』を見る 📖"}
          </a>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '10px', lineHeight: 1.4 }}>
            Project Eagle is a participant in the Amazon Associates Program.
          </p>
        </div>

        {/* Google AdSense */}
        <div style={{ minHeight: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>

        {/* FAQ */}
        <section style={{ marginTop: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '24px' }}>{isEn ? '❓ FAQ' : '❓ よくある質問'}</h2>
          {(isEn && page.faqEn ? page.faqEn : page.faq).map((item, i) => (
            <div key={i} style={{ marginBottom: '20px', background: 'var(--card-bg)', padding: '18px 22px', borderRadius: '14px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '6px' }}>Q: {item.q}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem' }}>A: {item.a}</p>
            </div>
          ))}
        </section>

        {/* Kindle Affiliate — Secondary monetization */}
        <div style={{ background: 'linear-gradient(135deg, #232f3e10, #ff990010)', border: '1px solid #ff990030', borderRadius: '16px', padding: '22px', margin: '30px 0', textAlign: 'center' }}>
          <p style={{ fontWeight: '800', fontSize: '1rem', marginBottom: '10px' }}>
            📱 {isEn ? 'Read Japanese anywhere' : 'どこでも日本語の本を読もう'}
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '14px' }}>
            {isEn ? 'Kindle Colorsoft — perfect color display for language learners' : 'Kindle Colorsoft — 語学学習に最適なカラーディスプレイ'}
          </p>
          <a 
            href="https://www.amazon.com/dp/B0CGVSKR1G?th=1&linkCode=ll2&tag=soya0d-20&linkId=deef5b06088592c1b783e2d799198d2e&language=en_US&ref_=as_li_ss_tl"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#232f3e', color: '#fff', padding: '10px 24px', borderRadius: '10px', fontWeight: '700', fontSize: '0.9rem', textDecoration: 'none' }}
          >
            {isEn ? 'View on Amazon 📱' : 'Amazonで見る 📱'}
          </a>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '8px' }}>PR — Amazon Associates Program</p>
        </div>

        {/* AdSense Slot 3 — Post-FAQ */}
        <div style={{ minHeight: '90px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '16px 40px', fontSize: '1.15rem', borderRadius: '28px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 8px 25px rgba(0,118,255,0.5)' }}>
            🦅 {isEn ? 'Start Learning for Free' : '今すぐ無料で学習を始める'}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '30px 20px', textAlign: 'center', borderTop: '1px solid var(--card-border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} Project Eagle. All rights reserved.
      </footer>
    </div>
  );
}
