// ============================================================
// N5 Mock Test No.2 — 聴解 (Listening) 24問
// JLPT N5 実試験準拠 — 完全新規作成
// ハイブリッドTTS: ナレーター=ja-JP-Neural2-B, 会話=Gemini 3.5 Flash TTS
// ============================================================
export const n5_mock2_listening = [
    // ==========================================
    // 問題1: 課題理解 (Task Comprehension) — 7問
    // ==========================================
    {
        id: "n5_mock2_l_01", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "1番。 男の人と女の人が話しています。男の人はこのあと、まず何をしますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_01.mp3",
        choices: ["窓を閉める", "電気をつける", "部屋を掃除する", "エアコンをつける"],
        answer: "窓を閉める",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What will the man do first after this?\n- Woman: Ah, it's getting cold in this room, isn't it?\n- Man: Shall I turn on the heater (エアコン)?\n- Woman: Before that, could you please close that open window?\n- Man: Oh, yes, indeed. I will close it right away.\n- Woman: Thank you. Then, please turn on the heater.\n- Man: Understood.\n\nExplanation of Answer:\n- The narrator asks: 'What will the man do *first* (まず) after this?'\n- The woman states that the room is cold. The man offers to turn on the heater (エアコンをつける). However, she requests: 'Before that (その前に), please close that open window'.\n- The man agrees to close the window first. Therefore, Choice 1 (窓を閉める) is the correct first action.\n- Turning on the heater (エアコンをつける) is the second action.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人はこのあと、まず何をしますか。\n・女の人：あ、この部屋、寒くなってきましたね。\n・男の人：エアコン（暖房）をつけましょうか。\n・女の人：その前に、あの開いている窓を閉めてくれませんか。\n・男の人：あ、そうですね。すぐ閉めます。\n・女の人：ありがとうございます。それから、エアコンをつけてください。\n・男の人：わかりました。\n\n【解説】\n・質問は「男の人はこのあと、【まず（第一に）】何をしますか」です。\n・部屋が寒くなってきたため、男の人はエアコンをつけようと提案しますが、女の人は「その前に、あの開いている窓を閉めてくれませんか」と指示しています。男の人も「すぐ閉めます」と同意しています。\n・したがって、最初に行う動作は「窓を閉める」です。「エアコンをつける」のは窓を閉めたあとに行います。"
        },
        script: [
            { speaker: "ナレーター", text: "1番。 男の人と女の人が話しています。男の人はこのあと、まず何をしますか。" },
            { speaker: "女の人", text: "あ、この部屋、寒くなってきましたね。" },
            { speaker: "男の人", text: "エアコンをつけましょうか。" },
            { speaker: "女の人", text: "その前に、あの開いている窓を閉めてくれませんか。" },
            { speaker: "男の人", text: "あ、そうですね。すぐ閉めます。" },
            { speaker: "女の人", text: "ありがとうございます。それから、エアコンをつけてください。" },
            { speaker: "男の人", text: "わかりました。" }
        ]
    },
    {
        id: "n5_mock2_l_02", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "2番。 学校で 先生が 学生に話しています。学生は 今日、何の 宿題を しますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_02.mp3",
        choices: ["漢字の 練習", "文法の 宿題", "作文の 宿題", "漢字と 作文の 宿題"],
        answer: "漢字の 練習",
        explanation: {
            en: "Translation of Script:\n- Narrator: At school, a teacher is speaking to students. What homework will the students do today?\n- Teacher: Everyone, today we finished the lesson on kanji. So, for today's homework, please do the kanji practice on page 20.\n- Student: Teacher, what about the composition (作文) assignment?\n- Teacher: The composition is not for today. Please write it by next Monday.\n- Student: Understood. Thank you.\n\nExplanation of Answer:\n- The teacher explicitly states today's homework: 'For today's homework, please do the kanji practice on page 20' (今日の宿題は、２０ページの漢字の練習をしてください).\n- The student asks about the composition (作文). The teacher clarifies: 'The composition is not for today. Please write it by next Monday' (作文は今日ではありませんよ。来週の月曜日までに書いてください).\n- Thus, the homework for today is only the Kanji practice. Choice 1 (漢字の 練習) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：学校で先生が学生に話しています。学生は今日、何の宿題をしますか。\n・先生：みなさん、今日は漢字の授業が終わりましたね。ですから、今日の宿題は、２０ページの漢字の練習をしてください。\n・学生：先生、作文の宿題はどうですか。\n・先生：作文は今日ではありませんよ。来週の月曜日までに書いてくださいね。\n・学生：わかりました。ありがとうございます。\n\n【解説】\n・先生は今日の宿題として「２０ページの漢字の練習をしてください」と指示しています。\n・学生が作文（さくぶん）について尋ねると、先生は「作文は今日ではありません。来週の月曜日まで」と答えているため、今日の宿題には含まれません。\n・したがって、学生が今日行う正しい宿題は「漢字の 練習」です。"
        },
        script: [
            { speaker: "ナレーター", text: "2番。 学校で 先生が 学生に話しています。学生は 今日、何の 宿題を しますか。" },
            { speaker: "女の先生", text: "みなさん、今日は 漢字の 授業が 終わりましたね。ですから、今日の宿題は、２０ページの漢字の練習をしてください。" },
            { speaker: "男の学生", text: "先生、作文の宿題はどうですか。" },
            { speaker: "女の先生", text: "作文は今日ではありませんよ。来週の月曜日までに書いてくださいね。" },
            { speaker: "男 of 学生", text: "わかりました。ありがとうございます。" }
        ]
    },
    {
        id: "n5_mock2_l_03", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "3番。 男の人と女の人が話しています。女の人は男の人の誕生日に何をあげますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_03.mp3",
        choices: ["ネクタイ", "本", "コーヒーカップ", "ハンカチ"],
        answer: "コーヒーカップ",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What will the woman give the man for his birthday?\n- Woman: Ken-san, your birthday is next week, right? What would you like?\n- Man: Let's see. A necktie or a book would be nice.\n- Woman: A necktie, right? But you already have a lot of neckties, don't you? What about a nice coffee cup?\n- Man: Ah, I love coffee! That would make me very happy.\n- Woman: Okay, then I will choose a nice coffee cup for you.\n\nExplanation of Answer:\n- The man suggests a necktie (ネクタイ) or a book (本). However, the woman points out that he already has many ties and suggests a coffee cup instead (コーヒーカップはどうですか).\n- The man responds very positively to the coffee cup suggestion (コーヒーカップは嬉しいですね。コーヒーが大好きですから).\n- She decides to give him the coffee cup. Choice 3 (コーヒーカップ) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。女の人は男の人の誕生日に何をあげますか。\n・女の人：ケンさん、来週は誕生日ですね。何がいいですか。\n・男の人：そうですね。ネクタイか、本がいいですね。\n・女の人：ネクタイですか。でも、ネクタイはもうたくさん持っていますよね。コーヒーカップはどうですか。\n・男の人：あ、コーヒーが大好きですから、それはとても嬉しいです。\n・女の人：じゃあ、素敵なコーヒーカップにしますね。\n\n【解説】\n・男の人は「ネクタイか本」をリクエストしますが、女の人は「ネクタイはもうたくさん持っている」と指摘し、「コーヒーカップはどうですか」と提案します。男の人は「コーヒーが大好きなので嬉しい」と快諾します。\n・女の人は「じゃあ、コーヒーカップにしますね」と決定しているため、プレゼントは「コーヒーカップ」になります。"
        },
        script: [
            { speaker: "ナレーター", text: "3番。 男の人と女の人が話しています。女の人は男の人の誕生日に何をあげますか。" },
            { speaker: "女の人", text: "ケンさん、来週は誕生日ですね。何が いいですか。" },
            { speaker: "男の人", text: "そうですね。ネクタイか、本がいいですね。" },
            { speaker: "女の人", text: "ネクタイですか。でも、ネクタイはもうたくさん持っていますよね。コーヒーカップはどうですか。" },
            { speaker: "男の人", text: "あ、コーヒーが大好きですから、それはとても嬉しいです。" },
            { speaker: "女の人", text: "じゃあ、素敵なコーヒーカップにしますね。" }
        ]
    },
    {
        id: "n5_mock2_l_04", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "4番。 店で 男の人と 女の人が話しています。男の人は どの 傘を 買いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_04.mp3",
        choices: ["黒い 長い 傘", "黒い 短い（折りたたみ）傘", "白い 長い 傘", "白い 短い（折りたたみ）傘"],
        answer: "黒い 短い（折りたたみ）傘",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a shop, a man and a woman are talking. Which umbrella will the man buy?\n- Man: It's raining outside. I need to buy an umbrella.\n- Woman: We have long umbrellas and short folding umbrellas. \n- Man: A short folding one is convenient because it fits in my bag.\n- Woman: We have them in black and white.\n- Man: The black one looks cool. I will take the black short one.\n\nExplanation of Answer:\n- The man prefers a short folding umbrella because it fits in his bag ('短いのはカバンに入りますから便利ですね').\n- The shop offers black and white. The man decides: 'The black one looks cool. I will take the black short one' ('黒いのがいいですね。黒い短いのにします').\n- Therefore, he buys the black short umbrella. Choice 2 (黒い 短い（折りたたみ）傘) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：店で男の人と女の人が話しています。男の人はどの傘を買いますか。\n・男の人：外は雨が降っていますね。傘を買わなければなりません。\n・女の人：長い傘と、短い折りたたみの傘がありますよ。\n・男の人：短いのはカバンに入りますから便利ですね。短いのにします。\n・女の人：色は黒と白があります。\n・男の人：黒いのがかっこいいですね。黒い短いのにします。\n\n【解説】\n・男の人は、カバンに入る便利さから「短い折りたたみの傘」を選択しています。\n・色については、黒と白がある中で「黒いのがいいですね」と決定しています。\n・したがって、男の人が買うのは「黒い 短い（折りたたみ）傘」です。"
        },
        script: [
            { speaker: "ナレーター", text: "4番。 店で 男の人と 女の人が話しています。男の人は どの 傘を 買いますか。" },
            { speaker: "男の人", text: "外は 雨が 降っていますね。傘を 買わなければ なりません。" },
            { speaker: "女の人", text: "長い 傘と、短い 折りたたみの 傘が ありますよ。" },
            { speaker: "男の人", text: "短いのは カバンに 入りますから 便利ですね。短いのに します。" },
            { speaker: "女の人", text: "色は 黒と 白が あります。" },
            { speaker: "男の人", text: "黒いのが かっこいいですね。黒い短いのにします。" }
        ]
    },
    {
        id: "n5_mock2_l_05", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "5番。 女の人と男の人が電話で話しています。男の人はまず、どこへ行きますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_05.mp3",
        choices: ["駅", "スーパー", "銀行", "家"],
        answer: "銀行",
        explanation: {
            en: "Translation of Script:\n- Narrator: A woman and a man are talking on the phone. Where will the man go first?\n- Woman: Hello, Ken-ji? Are you at the station now?\n- Man: Yes. I'm going to the supermarket now to buy some juice.\n- Woman: Ah, wait. Could you go to the bank first? I need some cash to pay the delivery driver later.\n- Man: Okay, got it. I'll go to the bank first, then the supermarket, and then come home.\n- Woman: Thank you!\n\nExplanation of Answer:\n- The narrator asks: 'Where will the man go *first* (まず)?'\n- Kenji is at the station and plans to go to the supermarket. However, the woman requests: 'Could you go to the bank first?' (先に銀行に行ってくれませんか).\n- Kenji agrees to go to the bank first, then the supermarket, and then home.\n- Therefore, the very first destination is the bank. Choice 3 (銀行) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：女の人と男の人が電話で話しています。男の人はまず、どこへ行きますか。\n・女の人：もしもし、ケンジ？ 今駅にいる？\n・男の人：うん。これからスーパーへ行って、ジュースを買うよ。\n・女の人：あ、待って。先に銀行に行ってくれませんか？ 後でお金を払わなければならないから。\n・男の人：わかった。じゃあ、先に銀行へ行って、それからスーパーへ行って、家に帰るね。\n・女の人：ありがとう！\n\n【解説】\n・質問は「男の人は【まず】どこへ行きますか」です。\n・ケンジはこれからスーパーへ行こうとしていましたが、女の人が「先に銀行に行ってくれませんか」と割り込みの依頼をしています。ケンジも「先に銀行へ行って、それからスーパーへ行く」と承諾しています。\n・したがって、最初に向かう場所は「銀行」になります。"
        },
        script: [
            { speaker: "ナレーター", text: "5番。 女の人と男の人が電話で話しています。男の人はまず、どこへ行きますか。" },
            { speaker: "女の人", text: "もしもし、ケンジ？ 今 駅に いる？" },
            { speaker: "男の人", text: "うん。これから スーパーへ 行って、ジュースを 買うよ。" },
            { speaker: "女の人", text: "あ、待って。先に 銀行に 行ってくれませんか？ 後で お金を 払わなければ ならないから。" },
            { speaker: "男の人", text: "わかった。じゃあ、先に 銀行へ 行って、それから スーパーへ 行って、家に 帰るね。" },
            { speaker: "女の人", text: "ありがとう！" }
        ]
    },
    {
        id: "n5_mock2_l_06", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "6番。 教室で 先生が 学生に話しています。学生は あした、何を持って行きますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_06.mp3",
        choices: ["教科書と ノート", "ノートと 辞書", "教科書と 辞書", "ノートだけ"],
        answer: "ノートと 辞書",
        explanation: {
            en: "Translation of Script:\n- Narrator: In the classroom, a teacher is speaking to students. What will the students bring tomorrow?\n- Teacher: Everyone, we will do a special reading class tomorrow. We won't use the standard textbook (教科書).\n- Teacher: Instead, please bring your notebook and your dictionary.\n- Student: Teacher, should we bring our electronic dictionaries or paper ones?\n- Teacher: Either is fine. Just don't forget your notebook and dictionary.\n\nExplanation of Answer:\n- The teacher states that the textbook is NOT needed tomorrow ('教科書は使いませんよ').\n- The teacher requests: 'Please bring your notebook and your dictionary' ('ノートと辞書を持ってきてください').\n- Therefore, Choice 2 (ノートと 辞書) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：教室で先生が学生に話しています。学生はあした、何を持って行きますか。\n・先生：みなさん、あしたは特別に読解の授業をします。いつもの教科書は使いませんよ。\n・先生：代わりに、ノートと辞書を持ってきてください。\n・学生：先生、電子辞書でもいいですか。\n・先生：はい、どちらでもいいですよ。ノートと辞書を忘れないでくださいね。\n\n【解説】\n・先生はあしたの持参物について「教科書は使いません」「代わりに、ノートと辞書を持ってきてください」と明確に述べています。電子辞書か紙の辞書かはどちらでも良いとのことです。\n・したがって、明日持参するのは「ノートと 辞書」になります。"
        },
        script: [
            { speaker: "ナレーター", text: "6番。 教室で 先生が 学生に話しています。学生は あした、何を持って行きますか。" },
            { speaker: "女の先生", text: "みなさん、あしたは 特別に 読解の 授業を します。いつもの 教科書は 使いませんよ。" },
            { speaker: "女の先生", text: "代わりに、ノートと 辞書を 持ってきてください。" },
            { speaker: "男の学生", text: "先生、電子辞書でも いいですか。" },
            { speaker: "女の先生", text: "はい、どちらでも いいですよ。ノートと 辞書を 忘れないで くださいね。" }
        ]
    },
    {
        id: "n5_mock2_l_07", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "7番。 会社で 男の人と女の人が話しています。男の人は 今日、何時まで 働きますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_07.mp3",
        choices: ["午後 ５時", "午後 ６時", "午後 ７時", "午後 ８時"],
        answer: "午後 ７時",
        explanation: {
            en: "Translation of Script:\n- Narrator: At the office, a man and a woman are talking. Until what time will the man work today?\n- Woman: Yamada-san, will you be working late today too?\n- Man: Yes. I usually finish at 5:00 PM, but today I have to prepare some documents until 7:00 PM.\n- Woman: Ah, I see. I thought you were working until 8:00 PM.\n- Man: No, 8:00 PM is tomorrow. Today is 7:00 PM.\n- Woman: I see. Good luck.\n\nExplanation of Answer:\n- The man explains his schedule:\n  - Normal finish time: 5:00 PM (いつもは５時).\n  - Today's finish time: 7:00 PM (今日は７時まで).\n  - Tomorrow's finish time: 8:00 PM (８時まではあした).\n- The question asks about today (今日). Therefore, he works until 7:00 PM. Choice 3 (午後 ７時) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：会社で男の人と女の人が話しています。男の人は今日、何時まで働きますか。\n・女の人：山田さん、今日も遅くまで働きますか。\n・男の人：ええ。いつもは午後５時に終わりますが、今日は資料の準備があるから、午後７時まで働きます。\n・女の人：あ、そうですか。午後８時までかと思っていました。\n・男の人：いいえ、８時までなのはあしたですよ。今日は７時までです。\n・女の人：わかりました。がんばってください。\n\n【解説】\n・男の人の勤務時間について次のように述べられています：\n  - いつも：午後5時\n  - 今日：午後7時まで（資料の準備があるため）\n  - あした：午後8時まで\n・質問は「今日（きょう）」何時まで働くかを聞いているため、正解は「午後 ７時」です。"
        },
        script: [
            { speaker: "ナレーター", text: "7番。 会社で 男の人と女の人が話しています。男の人は 今日、何時まで 働きますか。" },
            { speaker: "女の人", text: "山田さん、今日も 遅くまで 働きますか。" },
            { speaker: "男の人", text: "ええ。いつもは 午後５時に 終わりますが、今日は 資料の 準備が あるから、午後７時まで 働きます。" },
            { speaker: "女の人", text: "あ、そうですか。午後８時までかと 思っていました。" },
            { speaker: "男の人", text: "いいえ、８時までなのは あしたですよ。今日は ７時までです。" },
            { speaker: "女の人", text: "わかりました。がんばってください。" }
        ]
    },

    // ==========================================
    // 問題2: ポイント理解 (Key Point Comprehension) — 6問
    // ==========================================
    {
        id: "n5_mock2_l_08", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "1番。 男の人と 女の人が話しています。男の人は どうして 昨日 学校を 休みましたか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_08.mp3",
        choices: ["風邪を ひいたから", "頭が 痛かったから", "家の 用事が あったから", "旅行に 行ったから"],
        answer: "風邪を ひいたから",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. Why did the man miss school yesterday?\n- Woman: Sato-kun, you were absent yesterday. Did you catch a cold?\n- Man: Actually, yes, I caught a cold and had a fever. But my head was fine.\n- Woman: I see. Are you okay now?\n- Man: Yes, I slept a lot yesterday, so I'm completely fine today.\n- Woman: That's good.\n\nExplanation of Answer:\n- The woman asks if he missed school because he caught a cold (風邪をひいたの？).\n- The man confirms: 'Actually, yes, I caught a cold and had a fever' (実は風邪をひいて、熱が出たんだ).\n- He also adds that his head did not hurt (頭は痛くなかったけど), ruling out the 'headache' choice.\n- Therefore, the reason is catching a cold. Choice 1 (風邪を ひいたから) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人はどうして昨日学校を休みましたか。\n・女の人：佐藤くん、昨日は休みましたね。風邪をひいたの？\n・男の人：実は風邪をひいて、熱が出たんだ。頭は痛くなかったけどね。\n・女の人：そう。もう大丈夫？\n・男の人：うん、昨日はたくさん寝たから、今日はもう大丈夫だよ。\n・女の人：よかったね。\n\n【解説】\n・男の人が昨日学校を休んだ理由について、「実は風邪（かぜ）をひいて、熱が出たんだ」と直接語られています。\n・「頭は痛くなかった」と補足しているため、頭痛（頭が痛かったから）は理由になりません。\n・したがって、正しい理由は「風邪を ひいたから」です。"
        },
        script: [
            { speaker: "ナレーター", text: "1番。 男の人と 女の人が話しています。男の人は どうして 昨日 学校を 休みましたか。" },
            { speaker: "女の人", text: "佐藤くん、昨日は 休みましたね。風邪を ひいたの？" },
            { speaker: "男の人", text: "実は 風邪を ひいて、熱が 出たんだ。頭は 痛くなかったけどね。" },
            { speaker: "女の人", text: "そう。もう 大丈夫？" },
            { speaker: "男の人", text: "うん、昨日は たくさん 寝たから、今日は もう 大丈夫だよ。" },
            { speaker: "女の人", text: "よかったね。" }
        ]
    },
    {
        id: "n5_mock2_l_09", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "2番。 男の人と女の人が話しています。二人は いつ 新宿で 会いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_09.mp3",
        choices: ["土曜日の 午前中", "土曜日の 午後", "日曜日の 午前中", "日曜日の 午後"],
        answer: "土曜日の 午後",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. When will they meet in Shinjuku?\n- Man: Let's go to Shinjuku together this weekend. How about Sunday afternoon?\n- Woman: Sunday afternoon is a bit busy for me. Is Saturday okay?\n- Man: Saturday morning is fine for me, but afternoon is better. What about you?\n- Woman: Saturday afternoon is perfect for me too. Let's do that.\n- Man: Okay, Saturday afternoon it is.\n\nExplanation of Answer:\n- Scheduling sequence:\n  1. Sunday afternoon (日曜日のお昼以降): Suggested by the man, but rejected by the woman (都合が悪いです).\n  2. Saturday (土曜日): Suggested by the woman.\n  3. Saturday morning vs afternoon: The man prefers afternoon ('午後がいいです').\n  4. Saturday afternoon (土曜日の午後): Accepted by the woman ('土曜日の午後がいいですね。そうしましょう').\n- Therefore, they will meet on Saturday afternoon. Choice 2 (土曜日の 午後) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。二人はいつ新宿で会いますか。\n・男の人：今週末、一緒に新宿へ行きませんか。日曜日の午後などはどうですか。\n・女の人：日曜日の午後はちょっと都合が悪いです。土曜日はどうですか。\n・男の人：土曜日の午前中は用事がありますが、午後ならいいですよ。ワンさんは？\n・女の人：土曜日の午後がいいですね。そうしましょう。\n・男の人：わかりました。土曜日の午後ですね。\n\n【解説】\n・二人の日程の調整結果を追います：\n  - 日曜日の午後：女の人の都合が悪い（NG）\n  - 土曜日の午前：男の人の用事がある（NG）\n  - 土曜日の午後：男の人が「午後ならいい」、女の人も「土曜日の午後がいいですね」と合意（OK）\n・したがって、二人が会う日時は「土曜日の 午後」です。"
        },
        script: [
            { speaker: "ナレーター", text: "2番。 男の人と女の人が話しています。二人は いつ 新宿で 会いますか。" },
            { speaker: "男の人", text: "今週末、一緒に 新宿へ 行きませんか。日曜日の 午後などは どうですか。" },
            { speaker: "女の人", text: "日曜日の 午後は ちょっと 都合が 悪いです。土曜日は どうですか。" },
            { speaker: "男の人", text: "土曜日の 午前中は 用事が ありますが、午後なら いいですよ。ワンさんは？" },
            { speaker: "女の人", text: "土曜日の 午後が いいですね。そうしましょう。" },
            { speaker: "男の人", text: "わかりました。土曜日の 午後ですね。" }
        ]
    },
    {
        id: "n5_mock2_l_10", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "3番。 女の人と男の人が話しています。男の人の部屋は 何階に ありますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_10.mp3",
        choices: ["２階", "３階", "４階", "５階"],
        answer: "３階",
        explanation: {
            en: "Translation of Script:\n- Narrator: A woman and a man are talking. On which floor is the man's room located?\n- Woman: Tanaka-san, is your apartment building tall?\n- Man: Yes. It's a 5-story building.\n- Woman: Wow. Is your room on the top floor (5th floor)?\n- Man: No. My room is on the 3rd floor. The view is nice.\n- Woman: I see. The 3rd floor is nice.\n\nExplanation of Answer:\n- The woman asks if the room is on the 5th floor (5階ですか) because the building has 5 floors.\n- The man responds: 'No. My room is on the 3rd floor' (いいえ、３階にあります).\n- Therefore, his room is on the 3rd floor. Choice 2 (３階) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：女の人と男の人が話しています。男の人の部屋は何階にありますか。\n・女の人：田中さんのアパートは、高い建物ですか。\n・男の人：ええ、５階建てのマンションですよ。\n・女の人：へえ。田中さんの部屋は一番上の５階ですか。\n・男の人：いいえ、３階にあります。見晴らしがいいですよ。\n・女の人：そうですか。３階はいいですね。\n\n【解説】\n・アパートは5階建てですが、男の人は「いいえ、３階にあります（on the 3rd floor）」と明言しています。\n・したがって、男の人の部屋がある階数は「３階」です。5階や4階は誤りです。"
        },
        script: [
            { speaker: "ナレーター", text: "3番。 女の人と男の人が話しています。男の人の部屋は 何階に ありますか。" },
            { speaker: "女の人", text: "田中さんの アパートは、高い 建物ですか。" },
            { speaker: "男の人", text: "ええ、５階建ての マンションですよ。" },
            { speaker: "女の人", text: "へえ。田中さんの 部屋は 一番上の ５階ですか。" },
            { speaker: "男の人", text: "いいえ、３階に あります。見晴らしが いいですよ。" },
            { speaker: "女の人", text: "そうですか。３階は いいですね。" }
        ]
    },
    {
        id: "n5_mock2_l_11", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "4番。 男の人と女の人が話しています。女の人は どんな スポーツが いちばん 好きですか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_11.mp3",
        choices: ["テニス", "野球", "サッカー", "水泳"],
        answer: "テニス",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What sport does the woman like best?\n- Man: Yamada-san, do you like sports?\n- Woman: Yes, I love them. I often watch soccer and baseball on TV.\n- Man: I see. Do you play any sports?\n- Woman: Yes. I play tennis every weekend. Tennis is my absolute favorite.\n\nExplanation of Answer:\n- The woman states she watches soccer (サッカー) and baseball (野球) on TV.\n- However, when asked about playing, she says: 'I play tennis every weekend. Tennis is my absolute favorite' (テニスが一番好きです).\n- Therefore, her favorite sport is tennis. Choice 1 (テニス) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。女の人はどんなスポーツがいちばん好きですか。\n・男の人：山田さんは、スポーツがすきですか。\n・女の人：はい、大好きです。テレビでサッカーや野球をよく見ますよ。\n・男の人：そうですか。自分でもスポーツをしますか。\n・女の人：ええ、毎週土曜日にテニスをしています。テニスが一番好きです。\n\n【解説】\n・女の人は「サッカーや野球をテレビでよく見る」と言っていますが、自分で行うスポーツとして「毎週土曜日にテニスをしています」と紹介し、さらに「テニスが一番好きです（Tennis is my absolute favorite）」と語っています。\n・したがって、一番好きなスポーツは「テニス」です。"
        },
        script: [
            { speaker: "ナレーター", text: "4番。 男の人と女の人が話しています。女の人は どんな スポーツが いちばん 好きですか。" },
            { speaker: "男の人", text: "山田さんは、スポーツが すきですか。" },
            { speaker: "女の人", text: "はい、大好きです。テレビで サッカーや 野球を よく 見ますよ。" },
            { speaker: "男の人", text: "そうですか。自分でも スポーツを しますか。" },
            { speaker: "女の人", text: "ええ、毎週土曜日に テニスを しています。テニスが 一番 好きです。" }
        ]
    },
    {
        id: "n5_mock2_l_12", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "5番。 女の人と 男の人が話しています。男の人は どうして 旅行へ 行きませんか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_12.mp3",
        choices: ["お金が ないから", "時間が ないから", "仕事が 忙しいから", "病気に なったから"],
        answer: "仕事が 忙しいから",
        explanation: {
            en: "Translation of Script:\n- Narrator: A woman and a man are talking. Why won't the man go on the trip?\n- Woman: Sato-san, won't you go on a trip with us next week?\n- Man: A trip? That sounds nice, but I can't go.\n- Woman: Oh, why? Do you have no money?\n- Man: No, I have saved some money. But I am very busy with my job right now.\n- Woman: I see. That's a pity.\n\nExplanation of Answer:\n- The woman guesses he might have no money (お金がないの？). The man denies this: 'No, I have money' (いいえ、お金はあります).\n- He explains the real reason: 'But I am very busy with my job right now' (でも、今は仕事がとても忙しいんです).\n- Therefore, the reason is being busy with work. Choice 3 (仕事が 忙しいから) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：女の人と男の人が話しています。男の人はどうして旅行へ行きませんか。\n・女の人：佐藤さん、来週一緒に旅行へ行きませんか。\n・男の人：旅行ですか。いいですね。でも、行けないんです。\n・女の人：えっ、どうしてですか。お金がないんですか。\n・男の人：いいえ、お金はあります。でも、今は仕事がとても忙しいんです。\n・女の人：そうですか。残念ですね。\n\n【解説】\n・旅行に行けない理由について、男の人は「お金はある」と否定した上で、「今は仕事がとても忙しいんです（very busy with work）」と述べています。\n・したがって、行かない正しい理由は「仕事が 忙しいから」です。"
        },
        script: [
            { speaker: "ナレーター", text: "5番。 女の人と 男の人が話しています。男の人は どうして 旅行へ 行きませんか。" },
            { speaker: "女の人", text: "佐藤さん、来週 一緒に 旅行へ 行きませんか。" },
            { speaker: "男の人", text: "旅行ですか。いいですね。でも、行けないんです。" },
            { speaker: "女の人", text: "えっ、どうしてですか。お金が ないんですか。" },
            { speaker: "男の人", text: "いいえ、お金は あります。でも、今は 仕事が とても 忙しいんです。" },
            { speaker: "女の人", text: "そうですか。残念ですね。" }
        ]
    },
    {
        id: "n5_mock2_l_13", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "6番。 男の人と女の人が話しています。女の人は 昨日、何時間 勉強しましたか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_13.mp3",
        choices: ["１時間", "２時間", "３時間", "４時間"],
        answer: "３時間",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. How many hours did the woman study yesterday?\n- Man: Yamada-san, did you study a lot yesterday for the exam?\n- Woman: Yes. I usually only study for 1 hour, but yesterday I studied for 3 hours.\n- Man: Wow, 3 hours! That's a lot. I only studied for 2 hours.\n- Woman: We both worked hard.\n\nExplanation of Answer:\n- The woman states her study time clearly:\n  - Normal day: 1 hour (いつもは１時間).\n  - Yesterday: 3 hours (昨日は３時間).\n- The man also mentions his own time (2 hours - ２時間) to serve as a distractor.\n- The question is about the *woman's* study time yesterday. Therefore, she studied for 3 hours. Choice 3 (３時間) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。女の人は昨日、何時間勉強しましたか。\n・男の人：山田さん、昨日は試験の勉強をたくさんしましたか。\n・女の人：はい。いつもは１時間だけですが、昨日は３時間勉強しました。\n・男の人：へえ、３時間ですか。すごいですね。わたしは２時間だけでした。\n・女の人：二人ともがんばりましたね。\n\n【解説】\n・女の人の勉強時間について、「いつもは1時間だけですが、昨日は3時間勉強しました」と明言されています。\n・男の人の勉強時間「2時間」も会話に出てきますが、質問は「女の人」の昨日について聞いているため、正解は「３時間」です。"
        },
        script: [
            { speaker: "ナレーター", text: "6番。 男の人と女の人が話しています。女の人は 昨日、何時間 勉強しましたか。" },
            { speaker: "男の人", text: "山田さん、昨日は 試験の 勉強を たくさん しましたか。" },
            { speaker: "女の人", text: "はい。いつもは １時間 だけですが、昨日は ３時間 勉強しました。" },
            { speaker: "男の人", text: "へえ、３時間ですか。すごいですね。わたしは ２時間 だけでした。" },
            { speaker: "女の人", text: "二人とも がんばりましたね。" }
        ]
    },

    // ==========================================
    // 問題3: 発話表現 (Utterance Expression) — 5問
    // ==========================================
    {
        id: "n5_mock2_l_14", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "1番。 友達の 家から 帰ります。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_14.mp3",
        image: "/assets/images/n5_mock2/n5_mock2_l_14.png",
        choices: ["おじゃましました", "しつれいします", "いってきます"],
        answer: "おじゃましました",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You are leaving a friend's house. What do you say?\n- Choices:\n  1. おじゃましました (Thank you for having me / Sorry for bothering you - used when leaving someone's home)\n  2. しつれいします (Excuse me - used when entering/leaving formal offices/rooms)\n  3. いってきます (I'm off - said when leaving one's *own* home)\n\nExplanation of Answer:\n- When leaving a friend's house after visiting, the standard polite phrase is 'おじゃましました' (ojamashimashita). Therefore, Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：友達の家から帰ります。何と言いますか。\n・選択肢：\n  1. おじゃましました。（他人の家を退出する際の定型挨拶）※正解\n  2. しつれいします。（会社やオフィスなどを退室する際の挨拶）\n  3. いってきます。（自分の家を出発する際の挨拶）\n\n【解説】\n・人の家にお邪魔し、帰る際に使う感謝と謝意を表す挨拶は「おじゃましました」が最も適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "1番。 友達の 家から 帰ります。何と 言いますか。" },
            { speaker: "男の人", text: "１。おじゃましました。" },
            { speaker: "男の人", text: "２。しつれいします。" },
            { speaker: "男の人", text: "３。いってきます。" }
        ]
    },
    {
        id: "n5_mock2_l_15", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "2番。 友達に ペンを 借りたいです。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_15.mp3",
        image: "/assets/images/n5_mock2/n5_mock2_l_15.png",
        choices: ["ペンを 貸してください", "ペンを 借りてください", "ペンを あげてください"],
        answer: "ペンを 貸してください",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You want to borrow a pen from a friend. What do you say?\n- Choices:\n  1. ペンを 貸してください (Please lend me a pen - Correct request)\n  2. ペンを 借りてください (Please borrow a pen - Grammatically flipped, asks the other person to borrow it)\n  3. ペンを あげてください (Please give the pen to someone)\n\nExplanation of Answer:\n- To borrow (借りる) something from someone else, you must ask them to 'lend' (貸す - かす) it to you. The polite request is '貸してください' (Please lend it to me). Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：友達にペンを借りたいです。何と言いますか。\n・選択肢：\n  1. ペンを貸してください。（相手に「貸してほしい」と依頼する表現）※正解\n  2. ペンを借りてください。（相手に「借りる動作をしてほしい」と頼む誤った表現）\n  3. ペンをあげてください。（相手に「誰かにあげるように」と頼む表現）\n\n【解説】\n・自分が物を「借りたい」とき、相手に対するアクションの依頼は「貸す（lend）」を用いて「貸してください」となります。"
        },
        script: [
            { speaker: "ナレーター", text: "2番。 友達に ペンを 借りたいです。何と 言いますか。" },
            { speaker: "男の人", text: "１。ペンを 貸してください。" },
            { speaker: "男の人", text: "２。ペンを 借りてください。" },
            { speaker: "男の人", text: "３。ペンを あげてください。" }
        ]
    },
    {
        id: "n5_mock2_l_16", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "3番。 道で 人に 質問を したいです。最初に 何と 言いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_16.mp3",
        image: "/assets/images/n5_mock2/n5_mock2_l_16.png",
        choices: ["ごめんなさい", "すみません", "しつれいしました"],
        answer: "すみません",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You want to ask someone a question on the street. What do you say first?\n- Choices:\n  1. ごめんなさい (Sorry / Forgive me - apology for a mistake)\n  2. すみません (Excuse me / Sorry - polite attention-getter and mild apology) (Correct)\n  3. しつれいしました (Excuse me for my rudeness - said *after* committing a rudeness, past tense)\n\nExplanation of Answer:\n- When calling out to a stranger to ask directions or ask a question, the standard attention-getter in Japan is 'すみません' (sumimasen). Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：道で人に質問をしたいです。最初に何と言いますか。\n・選択肢：\n  1. ごめんなさい。（自分の過ちを謝罪する言葉）\n  2. すみません。（呼びかけや軽い謝意を表す言葉）※正解\n  3. しつれいしました。（非礼なことを行った後に言う言葉・過去形）\n\n【解説】\n・知らない人に声をかけて質問する際の定番のクッション言葉は「すみません（Excuse me）」です。"
        },
        script: [
            { speaker: "ナレーター", text: "3番。 道で 人に 質問を したいです。最初に 何と 言いますか。" },
            { speaker: "男の人", text: "１。ごめんなさい。" },
            { speaker: "男の人", text: "２。すみません。" },
            { speaker: "男の人", text: "３。しつれいしました。" }
        ]
    },
    {
        id: "n5_mock2_l_17", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "4番。 荷物が 重くて 困っています。手伝って ほしいです。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_17.mp3",
        image: "/assets/images/n5_mock2/n5_mock2_l_17.png",
        choices: ["手伝いましょうか", "手伝ってくださいませんか", "手伝いなさい"],
        answer: "手伝ってくださいませんか",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You are struggling because your luggage is heavy. You want help. What do you say?\n- Choices:\n  1. 手伝いましょうか (Shall I help you? - offering help to someone else)\n  2. 手伝ってくださいませんか (Could you please help me? - requesting help politely) (Correct)\n  3. 手伝いなさい (Help me - commanding strictly)\n\nExplanation of Answer:\n- To request help politely from someone else, you say '〜てくださいませんか' (Won't you please do ~?). Therefore, '手伝ってくださいませんか' (Could you please help me?) is correct. Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：荷物が重くて困っています。手伝ってほしいです。何と言いますか。\n・選択肢：\n  1. 手伝いましょうか。（相手を自分が手伝うと提案する表現）\n  2. 手伝ってくださいませんか。（相手に手伝ってくれるよう丁寧に依頼する表現）※正解\n  3. 手伝いなさい。（強い命令口調）\n\n【解説】\n・自分が困っており、他人に援助を「求めている」状態なので、適切な依頼表現である「手伝ってくださいませんか」を選択します。"
        },
        script: [
            { speaker: "ナレーター", text: "4番。 荷物が 重くて 困っています。手伝って ほしいです。何と 言いますか。" },
            { speaker: "男の人", text: "１。手伝いましょうか。" },
            { speaker: "男の人", text: "２。手伝ってくださいませんか。" },
            { speaker: "男の人", text: "３。手伝いなさい。" }
        ]
    },
    {
        id: "n5_mock2_l_18", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "5番。 店で 買い物を しました。お店の 人に お金を 渡します。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_18.mp3",
        image: "/assets/images/n5_mock2/n5_mock2_l_18.png",
        choices: ["これ、お願いします", "これを 買ってください", "これを ください"],
        answer: "これ、お願いします",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You shopped at a store. You are handing money to the clerk. What do you say?\n- Choices:\n  1. これ、お願いします (This, please - standard polite phrase when handing over money or items for processing) (Correct)\n  2. これを買ってください (Please buy this - asking the clerk to buy it)\n  3. これをください (Please give me this - said *before* deciding, during choice selection, not when handing money over at register)\n\nExplanation of Answer:\n- When handing over money at the register or submitting items to be processed, 'これ、お願いします' (This, please) is the most natural polite expression. Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：店で買い物をしました。お店の人にお金を渡します。何と言いますか。\n・選択肢：\n  1. これ、お願いします。（レジでお金や商品を差し出す際の定番フレーズ）※正解\n  2. これを買ってください。（相手に購入を促すおかしな表現）\n  3. これをください。（レジの前で、商品を決めた段階で言う言葉）\n\n【解説】\n・すでにお会計の段階でお金を渡す、あるいは商品をレジに置く際の上品な声掛けは「これ、お願いします」です。"
        },
        script: [
            { speaker: "ナレーター", text: "5番。 店で 買い物を しました。お店の 人に お金を 渡します。何と 言いますか。" },
            { speaker: "男の人", text: "１。これ、お願いします。" },
            { speaker: "男の人", text: "２。これを 買ってください。" },
            { speaker: "男の人", text: "３。これを ください。" }
        ]
    },

    // ==========================================
    // 問題4: 即時応答 (Quick Response) — 6問
    // ==========================================
    {
        id: "n5_mock2_l_19", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "1番。 お名前は 何と 言いますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_19.mp3",
        choices: ["やまだと 言います", "やまださんです", "お名前です"],
        answer: "やまだと 言います",
        explanation: {
            en: "Translation of Prompt & Choices:\n- Prompt: What is your name?\n- Choices:\n  1. やまだと 言います (I am called Yamada) (Correct)\n  2. やまださんです (I am Mr. Yamada - incorrect to use honorific 'san' on oneself)\n  3. お名前です (It is a name)\n\nExplanation of Answer:\n- When asked 'お名前は何と言いますか' (What is your name?), the humble/polite response is '[Name] と言います' (I am called [Name]). Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・質問：お名前は何と言いますか。\n・選択肢：\n  1. やまだと言います。（自分の名前を名乗る正しい表現）※正解\n  2. やまださんです。（自分の名前に「さん」を付ける誤った表現）\n  3. お名前です。（会話になっていない返答）\n\n【解説】\n・「〜と言います（I am called ~）」という質問に対して、自分を名指す際は「〜と言います」で返します。自分に敬称（〜さん）をつけてはいけません。"
        },
        script: [
            { speaker: "女の人", text: "1番。 お名前は 何と 言いますか。" },
            { speaker: "男の人", text: "１。やまだと 言います。" },
            { speaker: "男の人", text: "２。やまださんです。" },
            { speaker: "男の人", text: "３。お名前です。" }
        ]
    },
    {
        id: "n5_mock2_l_20", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "2番。 週末、いっしょに 映画に 行きませんか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_20.mp3",
        choices: ["はい、行きましょう", "いいえ、行きません", "映画館です"],
        answer: "はい、行きましょう",
        explanation: {
            en: "Translation of Prompt & Choices:\n- Prompt: Won't you go to a movie with me this weekend?\n- Choices:\n  1. はい、行きましょう (Yes, let's go) (Correct)\n  2. いいえ、行きません (No, I won't go - polite but overly blunt/rude refusal)\n  3. 映画館です (It is a movie theater)\n\nExplanation of Answer:\n- To accept an invitation ('〜ませんか'), the standard polite response is 'はい、〜ましょう' (Yes, let's do that!). Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・質問：週末、いっしょに映画に行きませんか。\n・選択肢：\n  1. はい、行きましょう。（誘いに対する快諾の表現）※正解\n  2. いいえ、行きません。（冷たく断る表現で、対話として不自然）\n  3. 映画館です。（名詞の指定で、質問と噛み合っていない）\n\n【解説】\n・「〜ませんか（Why don't we ~?）」という勧誘に対して、肯定的に応じる表現「はい、〜ましょう（Yes, let's do it）」が最も適切です。"
        },
        script: [
            { speaker: "女の人", text: "2番。 週末、いっしょに 映画に 行きませんか。" },
            { speaker: "男の人", text: "１。はい、行きましょう。" },
            { speaker: "男の人", text: "２。いいえ、行きません。" },
            { speaker: "男の人", text: "３。映画館です。" }
        ]
    },
    {
        id: "n5_mock2_l_21", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "3番。 この 辞書、借りても いいですか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_21.mp3",
        choices: ["はい、どうぞ", "いいえ、貸します", "ありがとうございました"],
        answer: "はい、どうぞ",
        explanation: {
            en: "Translation of Prompt & Choices:\n- Prompt: May I borrow this dictionary?\n- Choices:\n  1. はい、どうぞ (Yes, go ahead) (Correct)\n  2. いいえ、貸します (No, I lend - grammatically nonsensical refusal combination)\n  3. ありがとうございました (Thank you very much - said after returning, not when asking permission to borrow)\n\nExplanation of Answer:\n- When asked for permission to use or borrow something ('〜てもいいですか'), the natural approval phrase is 'はい、どうぞ' (Yes, please go ahead). Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・質問：この辞書、借りてもいいですか。\n・選択肢：\n  - １。はい、どうぞ。（許可を与える定番表現）※正解\n  - ２。いいえ、貸します。（文法・意味的に破綻した返答）\n  - ３。ありがとうございました。（借りる前にお礼を言うのは不自然）\n\n【解説】\n・「〜てもいいですか（May I ~?）」と許可を求められた際、快く承諾する「はい、どうぞ（Sure, go ahead）」が正解です。"
        },
        script: [
            { speaker: "女の人", text: "3番。 この 辞書、借りても いいですか。" },
            { speaker: "男の人", text: "１。はい、どうぞ。" },
            { speaker: "男の人", text: "２。いいえ、貸します。" },
            { speaker: "男の人", text: "３。ありがとうございました。" }
        ]
    },
    {
        id: "n5_mock2_l_22", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "4番。 昨日 買った 映画の 切符、どこに ありますか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_22.mp3",
        choices: ["新宿です", "テーブルの 上ですよ", "あした 行きます"],
        answer: "テーブルの 上ですよ",
        explanation: {
            en: "Translation of Prompt & Choices:\n- Prompt: Where are the movie tickets we bought yesterday?\n- Choices:\n  1. 新宿です (It is Shinjuku)\n  2. テーブルの 上ですよ (It is on the table, you know) (Correct)\n  3. あした 行きます (I will go tomorrow)\n\nExplanation of Answer:\n- The prompt asks 'どこにありますか' (Where is it?). The response must indicate a location. 'テーブルの上ですよ' (It's on the table) directly answers the location query. Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・質問：昨日買った映画の切符、どこにありますか。\n・選択肢：\n  1. 新宿です。（切符の物理的な現在地として極めて不自然）\n  2. テーブルの上ですよ。（具体的な場所を教える表現）※正解\n  3. あした行きます。（予定を答えており、場所を聞く質問と噛み合わない）\n\n【解説】\n・「どこにありますか（Where is it?）」という所在を問う質問に対し、正確に場所を返答している「テーブルの上ですよ」が正解です。"
        },
        script: [
            { speaker: "女の人", text: "4番。 昨日 買った 映画の 切符、どこに ありますか。" },
            { speaker: "男の人", text: "１。新宿です。" },
            { speaker: "男の人", text: "２。テーブルの 上ですよ。" },
            { speaker: "男の人", text: "３。あした 行きます。" }
        ]
    },
    {
        id: "n5_mock2_l_23", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "5番。 お茶、もう 一杯 いかがですか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_23.mp3",
        choices: ["はい、お茶です", "いいえ、結構です", "どういたしまして"],
        answer: "いいえ、結構です",
        explanation: {
            en: "Translation of Prompt & Choices:\n- Prompt: Would you like another cup of green tea?\n- Choices:\n  1. はい、お茶です (Yes, it is green tea)\n  2. いいえ、結構です (No, thank you - polite refusal) (Correct)\n  3. どういたしまして (You're welcome)\n\nExplanation of Answer:\n- When offered seconds or items ('〜はいかがですか'), if you want to decline politely, the standard phrase is 'いいえ、結構です' (No, thank you / I'm fine). Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・質問：お茶、もう一杯いかがですか。\n・選択肢：\n  1. はい、お茶です。（自分が給仕するわけではないので不自然）\n  2. いいえ、結構です。（丁寧に断る定型句）※正解\n  3. どういたしまして。（感謝された時に言う言葉）\n\n【解説】\n・「〜はいかがですか（Would you like ~?）」という勧めに対し、丁寧に辞退する「いいえ、結構です（No, thank you）」が正解になります。"
        },
        script: [
            { speaker: "女の人", text: "5番。 お茶、もう 一杯 いかがですか。" },
            { speaker: "男の人", text: "１。はい、お茶です。" },
            { speaker: "男の人", text: "２。いいえ、結構です。" },
            { speaker: "男の人", text: "３。どういたしまして。" }
        ]
    },
    {
        id: "n5_mock2_l_24", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "6番。 日本での 生活は どうですか。",
        audioFile: "/assets/audio/n5_mock2/n5_mock2_l_24.mp3",
        choices: ["とても 楽しいです", "はい、生活です", "いいえ、日本です"],
        answer: "とても 楽しいです",
        explanation: {
            en: "Translation of Prompt & Choices:\n- Prompt: How is life in Japan?\n- Choices:\n  1. とても 楽しいです (It is very fun) (Correct)\n  2. はい、生活です (Yes, it is life)\n  3. いいえ、日本です (No, it is Japan)\n\nExplanation of Answer:\n- The prompt asks 'どうですか' (How is it?), seeking an impression or status. 'とても楽しいです' (It's very fun) is a natural description of an impression. Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・質問：日本での生活はどうですか。\n・選択肢：\n  1. とても楽しいです。（状態・感想を答える正しい表現）※正解\n  2. はい、生活です。（質問の意味を理解していない返答）\n  3. いいえ、日本です。（これも的外れな返答）\n\n【解説】\n・「どうですか（How is it?）」という感想を求める質問に対して、「とても楽しいです（It's very fun）」と感想を形容詞で答えている選択肢1が適切です。"
        },
        script: [
            { speaker: "女の人", text: "6番。 日本での 生活は どうですか。" },
            { speaker: "男の人", text: "１。とても 楽しいです。" },
            { speaker: "男の人", text: "２。はい、生活です。" },
            { speaker: "男の人", text: "３。いいえ、日本です。" }
        ]
    }
];
