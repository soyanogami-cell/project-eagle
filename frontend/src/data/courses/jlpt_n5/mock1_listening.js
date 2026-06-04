// ============================================================
// N5 Mock Test No.1 — 聴解 (Listening) 24問
// JLPT N5 実試験準拠
// ハイブリッドTTS: ナレーター=ja-JP-Neural2-B, 会話=Gemini 3.1 Flash TTS
// ============================================================
export const n5_mock1_listening = [
    // ==========================================
    // 問題1: 課題理解 (Task Comprehension) — 8問
    // ==========================================
    {
        id: "n5_mock1_l_01", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "男の人と女の人が 話しています。男の人は このあと、何を しますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_01.mp3",
        choices: ["郵便局へ 行く", "ポストに 手紙を 入れる", "切手を はる", "切手を 買う"],
        answer: "ポストに 手紙を 入れる",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What will the man do after this?\n- Woman: Yamada-san, excuse me, but could you go and mail this letter for me?\n- Man: Yes, understood. Shall I go to the post office?\n- Woman: No, please put it in that corner mailbox.\n- Man: Okay. Do I need to stick a stamp on it?\n- Woman: It's already on there, so please just drop it straight in.\n- Man: Understood.\n\nExplanation of Answer:\n- The woman asks the man to mail a letter. When the man asks if he should go to the post office (郵便局へ行く), she corrects him: 'No, please put it in that corner mailbox' (あの角のポストに入れてください).\n- Furthermore, he asks about the stamp (切手ははりますか). She replies that it is already attached, so he doesn't need to do anything else but drop it in.\n- Therefore, the man's next action is to put the letter in the mailbox. Choice 2 (ポストに 手紙を 入れる) is the correct answer.\n- Incorrect choices:\n  - 郵便局へ 行く: The woman explicitly says no (いいえ).\n  - 切手を はる / 切手を 買う: The stamp is already attached (もうはってあります).",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人はこのあと、何をしますか。\n・女の人：山田さん、すみませんが、この手紙を出してきてくれませんか。\n・男の人：はい、わかりました。郵便局へ行きますか。\n・女の人：いいえ、あの角のポストに入れてください。\n・男の人：はい。切手ははりますか。\n・女の人：もうはってありますから、そのまま入れてください。\n・男の人：わかりました。\n\n【解説】\n・女の人は男の人に手紙を出すよう頼んでいます。男の人が「郵便局へ行きますか」と尋ねると、女の人は「いいえ、あの角のポストに入れてください」と指示しています。\n・また、切手については「もうはってありますから、そのまま入れてください」と言っているため、切手を貼ったり買ったりする必要はありません。\n・したがって、男の人がこのあと行う正しい動作は「ポストに 手紙を 入れる」です。\n・他の選択肢について：\n  - 「郵便局へ行く」：「いいえ」と却下されています。\n  - 「切手をはる」「切手を買う」：切手はすでに貼ってあるため不要です。"
        },
        script: [
            { speaker: "ナレーター", text: "男の人と女の人が 話しています。男の人は このあと、何を しますか。" },
            { speaker: "女の人", text: "山田さん、すみませんが、この 手紙を 出してきて くれませんか。" },
            { speaker: "男の人", text: "はい、わかりました。郵便局へ 行きますか。" },
            { speaker: "女の人", text: "いいえ、あの 角の ポストに 入れてください。" },
            { speaker: "男の人", text: "はい。切手は はりますか。" },
            { speaker: "女の人", text: "もう はってありますから、そのまま 入れてください。" },
            { speaker: "男の人", text: "わかりました。" }
        ]
    },
    {
        id: "n5_mock1_l_02", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "先生が 学生に 話しています。学生は あした、何時に どこへ 来ますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_02.mp3",
        choices: ["８時半に 学校の 門の 前", "８時半に 教室", "９時に 学校の 門の 前", "９時に 教室"],
        answer: "８時半に 学校の 門 of 前", // Wait, choices match: "８時半に 学校の 門の 前"
        // Let's make sure we match the correct choices value from the array. In original, answer was: "８時半に 学校の 門の 前"
        answer: "８時半に 学校の 門の 前",
        explanation: {
            en: "Translation of Script:\n- Narrator: A teacher is speaking to students. What time and where should the students come tomorrow?\n- Teacher: Everyone, tomorrow we will go on a factory tour. Please gather in front of the school gate at 8:30 in the morning.\n- Teacher: We will take the 9:00 bus, so please don't be late.\n- Teacher: It is not the classroom. It is in front of the gate.\n\nExplanation of Answer:\n- The teacher specifies two key pieces of information:\n  1. The time: Gather at 8:30 AM (朝 ８時半に).\n  2. The place: In front of the school gate (学校の門の前に), emphasizing that it is NOT the classroom (教室ではありませんよ. 門の前です).\n- The bus leaves at 9:00, but students must gather earlier, at 8:30.\n- Therefore, Choice 1 (８時半に 学校の 門の 前) is correct.\n- Incorrect choices:\n  - ８時半に 教室 / ９時に 教室: Wiping out 'classroom' which the teacher explicitly denied.\n  - ９時に 学校の 門の 前: 9:00 is the bus departure time, not the gathering time.",
            ja: "【スクリプトの翻訳】\n・ナレーター：先生が学生に話しています。学生はあした、何時にどこへ来ますか。\n・先生：みなさん、あしたは工場へ見学に行きます。朝 ８時半に学校の門の前に集まってください。\n・先生：９時のバスに乗りますから、遅れないでくださいね。\n・先生：教室ではありませんよ。門の前です。\n\n【解説】\n・先生は集合時間と集合場所について次のように言っています：\n  1. 時間：「朝 ８時半に」集まるよう指示しています（バスの発車時刻は9時です）。\n  2. 場所：「学校の門の前に」集まるよう言っています。さらに「教室ではありませんよ。門の前です」と念押ししています。\n・この情報から、学生たちが明日集まる正しい日時は「８時半に 学校の 門の 前」です。\n・他の選択肢について：\n  - 「教室」が含まれる選択肢は、先生が明確に否定しているため誤りです。\n  - 「９時」はバスの発車時刻であり、集合時刻ではありません。"
        },
        script: [
            { speaker: "ナレーター", text: "先生が 学生に 話しています。学生は あした、何時に どこへ 来ますか。" },
            { speaker: "男の先生", text: "みなさん、あしたは 工場へ 見学に 行きます。朝 ８時半に 学校の 門の 前に 集まってください。" },
            { speaker: "男の先生", text: "９時の バスに 乗りますから、遅れないで くださいね。" },
            { speaker: "男の先生", text: "教室では ありませんよ。門の 前です。" }
        ]
    },
    {
        id: "n5_mock1_l_03", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "病院で 男の人と 女の人が 話しています。男の人は いつ くすりを 飲みますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_03.mp3",
        choices: ["朝と 昼と 夜の ごはんの あと", "朝と 昼の ごはんの あと", "朝と 夜の ごはんの あと", "夜の ごはんの あと"],
        answer: "朝と 夜の ごはんの あと",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a hospital, a man and a woman are talking. When will the man take the medicine?\n- Woman: Please take this medicine three times a day, after meals.\n- Man: Okay. After breakfast, lunch, and dinner, right?\n- Woman: Ah, excuse me. It is only morning and night. Please do not take it at lunch.\n- Man: Understood. Morning and night, then.\n\nExplanation of Answer:\n- Although the woman initially says '3 times a day' (１日に３回), she quickly corrects herself: 'Ah, excuse me. It is only morning and night. Please do not take it at lunch' (あ、すみません。朝と夜だけです。昼は飲まないでください).\n- The man confirms: 'Understood. Morning and night' (わかりました。朝と夜ですね).\n- Therefore, the correct schedule is 'After breakfast (morning) and dinner (night)'.\n- Choice 3 (朝と 夜の ごはんの あと) is the correct answer.",
            ja: "【スクリプトの翻訳】\n・ナレーター：病院で男の人と女の人が話しています。男の人はいつくすりを飲みますか。\n・女の人：このくすりは１日に３回、ごはんのあとに飲んでください。\n・男の人：はい。朝と昼と夜のごはんのあとですね。\n・女の人：あ、すみません。朝と夜だけです。昼は飲まないでください。\n・男の人：わかりました。朝と夜ですね。\n\n【解説】\n・女の人は最初「1日に3回」と言いましたが、すぐに訂正して「あ、すみません。朝と夜だけです。昼は飲まないでください」と言っています。男の人も最後に「朝と夜ですね」と納得しています。\n・したがって、薬を飲む正しいタイミングは「朝と 夜の ごはんの あと」です。\n・他の選択肢：「昼」が含まれるものや「夜だけ」のものは、訂正後の指示と合致しないため誤りです。"
        },
        script: [
            { speaker: "ナレーター", text: "病院で 男の人と 女の人が 話しています。男の人は いつ くすりを 飲みますか。" },
            { speaker: "女の人", text: "この くすりは １日に ３回、ごはんの あとに 飲んでください。" },
            { speaker: "男の人", text: "はい。朝と 昼と 夜の ごはんの あとですね。" },
            { speaker: "女の人", text: "あ、すみません。朝と 夜だけです。昼は 飲まないで ください。" },
            { speaker: "男の人", text: "わかりました。朝と 夜ですね。" }
        ]
    },
    {
        id: "n5_mock1_l_04", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "男の人と 女の人が 話しています。女の人は どの ケーキを 買いますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_04.mp3",
        choices: ["いちごの ケーキを ひとつ", "いちごの ケーキを ふたつ", "チョコレートの ケーキを ひとつ", "チョコレートの ケーキを ふたつ"],
        answer: "チョコレートの ケーキを ふたつ",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. Which cake will the woman buy?\n- Man: Excuse me, three of these cakes please.\n- Woman: I want to buy some too. Let's see, there are strawberry cakes and chocolate cakes.\n- Man: The strawberry cakes are 400 yen each, and the chocolate cakes are 300 yen each.\n- Woman: In that case, I will have two chocolate cakes, please.\n\nExplanation of Answer:\n- The woman is deciding between strawberry cakes (いちごのケーキ) and chocolate cakes (チョコレートのケーキ).\n- After hearing the prices (Strawberry = 400 yen, Chocolate = 300 yen), she makes her final decision: 'Then, I will have two chocolate cakes, please' (じゃあ、わたしはチョコレートのケーキをふたつお願いします).\n- Therefore, she buys two chocolate cakes. Choice 4 (チョコレートの ケーキを ふたつ) is the correct answer.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。女の人はどのケーキを買いますか。\n・男の人：すみません、このケーキを３つください。\n・女の人：わたしも買いたいです。ええと、いちごのケーキとチョコレートのケーキがありますね。\n・男の人：いちごのケーキはひとつ400円で、チョコレートのケーキはひとつ300円ですよ。\n・女の人：じゃあ、わたしはチョコレートのケーキをふたつお願いします。\n\n【解説】\n・女の人は、いちごのケーキ（1個400円）とチョコレートのケーキ（1個300円）の値段を聞き比べた結果、「じゃあ、わたしはチョコレートのケーキをふたつお願いします」と決定しています。\n・したがって、女の人が買うケーキは「チョコレートの ケーキを ふたつ」です。\n・他の選択肢：いちごのケーキや、個数が「ひとつ」のものは誤りです。"
        },
        script: [
            { speaker: "ナレーター", text: "男の人と 女の人が 話しています。女の人は どの ケーキを 買いますか。" },
            { speaker: "男の人", text: "すみません、この ケーキを ３つ ください。" },
            { speaker: "女の人", text: "わたしも 買いたいです。ええと、いちごの ケーキと チョコレートの ケーキが ありますね。" },
            { speaker: "男の人", text: "いちごの ケーキは ひとつ 400円で、チョコレートの ケーキは ひとつ 300円ですよ。" },
            { speaker: "女の人", text: "じゃあ、わたしは チョコレートの ケーキを ふたつ お願いします。" }
        ]
    },
    {
        id: "n5_mock1_l_05", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "お母さんと 男の子が 話しています。男の子は まず、何を しますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_05.mp3",
        choices: ["お皿を 洗う", "テーブルを ふく", "ごはんを 食べる", "手を 洗う"],
        answer: "テーブルを ふく",
        explanation: {
            en: "Translation of Script:\n- Narrator: A mother and a boy are talking. What will the boy do first?\n- Mother: Taro-kun, can you help me a little?\n- Boy: Sure. Should I wash the dishes?\n- Mother: No, the dishes are fine for later. Please wipe the table first.\n- Boy: Got it. After that, I'll wash the dishes.\n- Mother: Thank you.\n\nExplanation of Answer:\n- The narrator asks: 'What will the boy do *first* (まず)?'\n- The boy (Taro) offers to wash the dishes (お皿を洗う). However, the mother replies: 'No, the dishes are fine for later. Please wipe the table first (先にテーブルをふいてちょうだい)'.\n- Taro agrees to wipe the table first, and says he will wash the dishes *after that* (そのあと、お皿を洗うね).\n- Thus, the immediate, first action is to wipe the table.\n- Choice 2 (テーブルを ふく) is the correct answer.",
            ja: "【スクリプトの翻訳】\n・ナレーター：お母さんと男の子が話しています。男の子はまず、何をしますか。\n・お母さん：たろうくん、ちょっと手伝ってくれる？\n・男の子：いいよ。お皿を洗えばいい？\n・お母さん：ううん、お皿はあとでいいから、先にテーブルをふいてちょうだい。\n・男の子：わかった。そのあと、お皿を洗うね。\n・お母さん：ありがとう。\n\n【解説】\n・質問は「男の子は【まず（第一に）】何をしますか」です。\n・男の子が「お皿を洗えばいい？」と提案したのに対し、お母さんは「お皿はあとでいいから、【先に】テーブルをふいてちょうだい」と明確な順序を指示しています。男の子も「わかった。そのあとにお皿を洗うね」と同意しています。\n・したがって、最初に行う動作は「テーブルを ふく」になります。\n・他の選択肢について：「お皿を洗う」のは、テーブルをふいたあとに行う動作です。"
        },
        script: [
            { speaker: "ナレーター", text: "お母さんと 男の子が 話しています。男の子は まず、何を しますか。" },
            { speaker: "女の人", text: "たろうくん、ちょっと 手伝って くれる？" },
            { speaker: "男の子", text: "いいよ。お皿を 洗えばいい？" },
            { speaker: "女の人", text: "ううん、お皿は あとで いいから、先に テーブルを ふいて ちょうだい。" },
            { speaker: "男の子", text: "わかった。そのあと、お皿を 洗うね。" },
            { speaker: "女の人", text: "ありがとう。" }
        ]
    },
    {
        id: "n5_mock1_l_06", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "男の人と 女の人が 電話で 話しています。女の人は 何を 持って行きますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_06.mp3",
        choices: ["飲み物", "くだもの", "ケーキ", "花"],
        answer: "ケーキ",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking on the phone. What will the woman bring?\n- Man: Hello. Regarding tomorrow's party, I will buy and bring the drinks.\n- Woman: Got it. In that case, I will buy and bring some fruit.\n- Man: Ah, actually, Tanaka-san is already buying and bringing the fruit. So, could I ask you to bring a cake instead?\n- Woman: Sure. Cake, right? I'll buy and bring one.\n\nExplanation of Answer:\n- The woman initially offers to bring fruit (くだもの). However, the man tells her that Tanaka-san has already agreed to bring it. He then asks her: 'So, could you please bring a cake instead?' (だから、ケーキをお願いできる？).\n- The woman agrees: 'Sure. Cake, right? I'll bring it' (わかった。ケーキね。買っていくわ).\n- Therefore, the item she will bring is cake. Choice 3 (ケーキ) is the correct answer.\n- Incorrect choices:\n  - 飲み物: The man is bringing them.\n  - くだもの: Tanaka-san is bringing them.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が電話で話しています。女の人は何を持って行きますか。\n・男の人：もしもし、あしたのパーティーだけど、飲み物は僕が買っていくね。\n・女の人：わかったわ。じゃあ、わたしはくだものを買っていくわね。\n・男の人：あ、くだものはもう田中さんが買ってきてくれることになったんだ。だから、ケーキをお願いできる？\n・女の人：わかった。ケーキね。買っていくわ。\n\n【解説】\n・女の人は最初「くだものを買っていく」と提案しますが、男の人が「くだものはもう田中さんが買ってくることになった」と説明し、代わりに「ケーキをお願いできる？」と依頼しています。女の人も最終的に「ケーキね、買っていくわ」と合意しています。\n・したがって、女の人が持参するのは「ケーキ」です。\n・他の選択肢について：\n  - 「飲み物」は男の人が担当します。\n  - 「くだもの」はすでに田中さんが担当することになっています。"
        },
        script: [
            { speaker: "ナレーター", text: "男の人と 女の人が 電話で 話しています。女の人は 何を 持って行きますか。" },
            { speaker: "男の人", text: "もしもし、あしたの パーティーだけど、飲み物は 僕が 買っていくね。" },
            { speaker: "女の人", text: "わかったわ。じゃあ、わたしは くだものを 買っていくわね。" },
            { speaker: "男の人", text: "あ、くだものは もう 田中さんが 買ってきてくれることになったんだ。だから、ケーキを お願いできる？" },
            { speaker: "女の人", text: "わかった。ケーキね。買っていくわ。" }
        ]
    },
    {
        id: "n5_mock1_l_07", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "会社で 女の人と 男の人が 話しています。男の人は いつ コピーを しますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_07.mp3",
        choices: ["今日の 午前中", "今日の お昼休み", "今日の 午後３時", "あしたの 午前中"],
        answer: "今日の 午前中",
        explanation: {
            en: "Translation of Script:\n- Narrator: At the office, a woman and a man are talking. When will the man make the copies?\n- Woman: Suzuki-san, could you make 30 copies of this meeting material?\n- Man: Yes, sure. The meeting is at 3:00 PM today, right?\n- Woman: Yes. But I want to read them before that, so please do it by the lunch break.\n- Man: Understood. I will get it done during the morning.\n\nExplanation of Answer:\n- The woman asks for copies of a meeting material. Suzuki-san notes that the meeting is today at 3:00 PM.\n- However, the woman requests: 'Please do it by the lunch break (お昼休みまでに), because I need to read them beforehand'.\n- Suzuki-san replies: 'Understood. I will do it in the morning (午前中にやっておきます)'.\n- Therefore, he will make the copies during this morning. Choice 1 (今日の 午前中) is correct.\n- Incorrect choices:\n  - 今日の お昼休み: The deadline is 'by' the lunch break, meaning it must be ready before it starts.\n  - 今日の 午後３時: This is the meeting start time, which is too late.",
            ja: "【スクリプトの翻訳】\n・ナレーター：会社で女の人と男の人が話しています。男の人はいつコピーをしますか。\n・女の人：すずきさん、この会議の資料、３０枚コピーしてくれませんか。\n・男の人：はい、いいですよ。会議は今日の午後３時からですね。\n・女の人：ええ。でも、その前にわたしが読みますから、お昼休みまでにお願いします。\n・男の人：わかりました。午前中にやっておきます。\n\n【解説】\n・女の人は「お昼休みまでに（by lunch break）」コピーを完了させるよう依頼しています。男の人はこれを受けて「わかりました。午前中にやっておきます（I will do it in the morning）」と返答しています。午前中にコピーすれば、お昼休みまでに確実に間に合います。\n・したがって、男の人がコピーをする時間は「今日の 午前中」です。\n・他の選択肢について：\n  - 「お昼休み」は締め切り時間であり、そこでコピーをするのでは遅すぎます。\n  - 「午後３時」は会議の開始時刻であり、これも不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "会社で 女の人と 男の人が 話しています。男の人は いつ コピーを しますか。" },
            { speaker: "女の人", text: "すずきさん、この 会議の 資料、３０枚 コピーして くれませんか。" },
            { speaker: "男の人", text: "はい、いいですよ。会議は 今日の 午後３時から ですね。" },
            { speaker: "女の人", text: "ええ。でも、その前に わたしが 読みますから、お昼休みまでに お願いします。" },
            { speaker: "男の人", text: "わかりました。午前中に やっておきます。" }
        ]
    },

    // ==========================================
    // 問題2: ポイント理解 (Key Point Comprehension) — 6問
    // ==========================================
    {
        id: "n5_mock1_l_08", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "女の人と 男の人が 話しています。男の人は いつ デパートへ 行きますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_08.mp3",
        choices: ["あした", "あさって", "今週の 土曜日", "来週の 土曜日", "来週の 日曜日"], // Match the original array's length and values
        // Wait, in original array, the choices were: ["あした", "あさって", "今週の 土曜日", "来週の 土曜日"]
        choices: ["あした", "あさって", "今週の 土曜日", "来週の 土曜日"],
        answer: "来週の 土曜日",
        explanation: {
            en: "Translation of Script:\n- Narrator: A woman and a man are talking. When will the man go to the department store?\n- Woman: Won't you go to the department store with me tomorrow?\n- Man: Tomorrow? Tomorrow I have a bit of business to attend to. How about the day after tomorrow?\n- Woman: The day after tomorrow is Sunday, which is bad for me. How about next Saturday?\n- Man: Next Saturday, right? Yes, that's fine.\n\nExplanation of Answer:\n- The conversation schedules a trip to the department store:\n  1. Tomorrow (あした): Rejected by the man due to plans (用事があります).\n  2. Day after tomorrow (あさって - Sunday): Rejected by the woman (わたしがだめなんです).\n  3. Next Saturday (来週の土曜日): Accepted by both ('来週の土曜日ですね。はい、いいですよ').\n- Therefore, the correct date is next Saturday. Choice 4 (来週の 土曜日) is the correct answer.",
            ja: "【スクリプトの翻訳】\n・ナレーター：女の人と男の人が話しています。男の人はいつデパートへ行きますか。\n・女の人：あした、いっしょにデパートへ行きませんか。\n・男の人：あしたですか。あしたはちょっと用事があります。あさってはどうですか。\n・女の人：あさっての日曜日はわたしがだめなんです。来週の土曜日はどうですか。\n・男の人：来週の土曜日ですね。はい、いいですよ。\n\n【解説】\n・二人のスケジュールのすり合わせを整理します：\n  1. 「あした（明日）」：男の人が用事があるためNG。\n  2. 「あさって（明後日・日曜日）」：女の人が都合が悪いためNG。\n  3. 「来週の土曜日」：男の人が「はい、いいですよ」と承諾したため決定。\n・したがって、デパートへ行く約束の日は「来週の 土曜日」です。\n・他の選択肢はすべて都合が合わなかった日、または異なる日程です。"
        },
        script: [
            { speaker: "ナレーター", text: "女の人と 男の人が 話しています。男の人は いつ デパートへ 行きますか。" },
            { speaker: "女の人", text: "あした、いっしょに デパートへ 行きませんか。" },
            { speaker: "男の人", text: "あしたですか。あしたは ちょっと 用事が あります。あさっては どうですか。" },
            { speaker: "女の人", text: "あさっての 日曜日は わたしが だめなんです。来週の 土曜日は どうですか。" },
            { speaker: "男の人", text: "来週の 土曜日ですね。はい、いいですよ。" }
        ]
    },
    {
        id: "n5_mock1_l_09", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "男の人と 女の人が 話しています。女の目の 誕生日は いつですか。", // Wait, the original choice question was "男の人と 女の人が 話しています。女の人の 誕生日は いつですか。"
        question: "男の人と 女の人が 話しています。女の人の 誕生日は いつですか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_09.mp3",
        choices: ["１２月 ５日", "１２月 １５日", "１月 ５日", "１月 １５日"],
        answer: "１２月 ５日",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. When is the woman's birthday?\n- Man: Yamada-san, when is your birthday?\n- Woman: It's December 5th.\n- Man: Oh, December 15th? That's the same as my younger brother.\n- Woman: No, it is not the 15th. It is the 5th.\n- Man: Oh, is that so?\n\nExplanation of Answer:\n- The woman states her birthday is December 5th (１２月５日).\n- The man mishears it as December 15th (１２月１５日 - jūgounichi) due to the phonetic similarity between 5th (いつか - itsuka) and 15th (じゅうごにち - jūgounichi) or just basic confusion.\n- She firmly corrects him: 'No, it is not the 15th. It is the 5th' (いいえ、１５日ではありません。５日です).\n- Thus, her birthday is December 5th (１２月５日). Choice 1 (１２月 ５日) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。女の人の誕生日はいつですか。\n・男の人：やまださん、誕生日はいつですか。\n・女の人：１２月 ５日です。\n・男の人：えっ、１２月 １５日ですか。わたしの弟と同じです。\n・女の人：いいえ、１５日ではありません。５日です。\n・男の人：ああ、そうですか。\n\n【解説】\n・女の人は自分の誕生日を「12月5日（いつか）」と伝えています。男の人が「12月15日（じゅうごにち）ですか」と聞き間違えますが、女の人は「いいえ、15日ではありません。5日です」と正確に否定・訂正しています。\n・したがって、女の人の誕生日は「１２月 ５日」です。\n・他の選択肢：男の人が聞き間違えた「12月15日」や、異なる月はすべて誤りです。"
        },
        script: [
            { speaker: "ナレーター", text: "男の人と 女の人が 話しています。女の人の 誕生日は いつですか。" },
            { speaker: "男の人", text: "やまださん、誕生日は いつですか。" },
            { speaker: "女の人", text: "１２月 ５日です。" },
            { speaker: "男の人", text: "えっ、１２月 １５日ですか。わたしの 弟と 同じです。" },
            { speaker: "女の人", text: "いいえ、１５日 ではありません。５日です。" },
            { speaker: "男の人", text: "ああ、そうですか。" }
        ]
    },
    {
        id: "n5_mock1_l_10", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "先生と 学生が 話しています。学生は 何で 学校へ 来ますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_10.mp3",
        choices: ["電車だけ", "バスだけ", "電車と バス", "自転車"],
        answer: "電車と バス",
        explanation: {
            en: "Translation of Script:\n- Narrator: A teacher and a student are talking. How does the student come to school?\n- Teacher: Wang-san, how do you come to school every day?\n- Student: I come by train and bus.\n- Teacher: About how much time does it take?\n- Student: It takes 30 minutes by train, and 15 minutes by bus.\n- Teacher: That sounds tough.\n\nExplanation of Answer:\n- The student answers the teacher's question about her commute directly: 'I come by train and bus' (電車と バスで 来ます).\n- She further details that she rides the train for 30 minutes and the bus for 15 minutes, meaning she uses both modes of transportation for her daily commute.\n- Therefore, Choice 3 (電車と バス) is the correct answer.\n- Incorrect choices:\n  - 電車だけ: Missing the bus segment.\n  - バスだけ: Missing the train segment.\n  - 自転車: Not mentioned.",
            ja: "【スクリプトの翻訳】\n・ナレーター：先生と学生が話しています。学生は何で学校へ来ますか。\n・先生：ワンさんは毎日、どうやって学校へ来ますか。\n・学生：電車とバスで来ます。\n・先生：時間はどのくらいかかりますか。\n・学生：電車で３０分、バスで１５分かかります。\n・先生：たいへんですね。\n\n【解説】\n・ワンさんは通学手段について「電車と バスで 来ます」と答えています。その後の時間の内訳でも「電車で30分、バスで15分」と言っていることから、両方の乗り物を乗り継いでいることが裏付けられます。\n・したがって、通学手段は「電車と バス」が正解です。\n・他の選択肢（電車だけ、バスだけ、自転車）は不完全または本文に登場しない手段です。"
        },
        script: [
            { speaker: "ナレーター", text: "先生と 学生が 話しています。学生は 何で 学校へ 来ますか。" },
            { speaker: "男の先生", text: "ワンさんは 毎日、どうやって 学校へ 来ますか。" },
            { speaker: "女の学生", text: "電車と バスで 来ます。" },
            { speaker: "男の先生", text: "時間は どのくらい かかりますか。" },
            { speaker: "女の学生", text: "電車で ３０分、バスで １５分 かかります。" },
            { speaker: "男の先生", text: "たいへんですね。" }
        ]
    },
    {
        id: "n5_mock1_l_11", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "男の人と 女の人が 話しています。男の人は 何が いちばん すきですか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_11.mp3",
        choices: ["りんご", "みかん", "ぶどう", "バナナ"],
        answer: "ぶどう",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What does the man like best?\n- Woman: Tanaka-san, do you like fruit?\n- Man: Yes, I do.\n- Woman: What kind of fruit do you like? Apples, or mandarins?\n- Man: I like both apples and mandarins, but what I like the most is grapes.\n\nExplanation of Answer:\n- The woman asks if he likes apples (りんご) or mandarins (みかん).\n- The man responds that while he likes both, the one he likes the *most* (いちばん好きなのは) is grapes (ぶどう).\n- Therefore, grapes are his favorite. Choice 3 (ぶどう) is the correct answer.\n- Incorrect choices:\n  - りんご / みかん: He likes them, but they are not his absolute favorite (いちばん).\n  - バナナ: Not mentioned in the conversation.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人は何がいちばんすきですか。\n・女の人：田中さんは、くだものがすきですか。\n・男の人：はい、すきです。\n・女の人：どんなくだものがすきですか。りんごですか、みかんですか。\n・男の人：りんごもみかんもすきですが、いちばん好きなのはぶどうです。\n\n【解説】\n・男の人は、りんごやみかんも「好きだ」と言っていますが、直後に「いちばん好きなのはぶどうです（My favorite is grapes）」と強調しています。\n・したがって、いちばん好きな果物は「ぶどう」です。\n・他の選択肢（りんご、みかん）は好きではあるものの「一番」ではないため誤りです。「バナナ」は会話に出てきません。"
        },
        script: [
            { speaker: "ナレーター", text: "男の人と 女の人が 話しています。男の人は 何が いちばん すきですか。" },
            { speaker: "女の人", text: "田中さんは、くだものが すきですか。" },
            { speaker: "男の人", text: "はい、すきです。" },
            { speaker: "女の人", text: "どんな くだものが すきですか。りんごですか、みかんですか。" },
            { speaker: "男の人", text: "りんごも みかんも すきですが、いちばん 好きなのは ぶどうです。" }
        ]
    },
    {
        id: "n5_mock1_l_12", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "女の人と 男の人が 話しています。男の人は 休みの 日に 何を しますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_12.mp3",
        choices: ["スポーツを します", "本を 読みます", "音楽を 聞きます", "寝ます"],
        answer: "音楽を 聞きます",
        explanation: {
            en: "Translation of Script:\n- Narrator: A woman and a man are talking. What does the man do on his days off?\n- Woman: Suzuki-san, what do you do on your days off? Do you play sports?\n- Man: No, I don't really play sports.\n- Woman: Well then, do you read books?\n- Man: I don't really read books either. I listen to music at home.\n- Woman: Oh, is that so?\n\nExplanation of Answer:\n- The woman inquires about Suzuki-san's days off:\n  1. Sports (スポーツ): He says 'I don't really do them' (あまりしません).\n  2. Reading books (本を読みます): He says 'I don't really read them either' (あまり読みません).\n  3. Listening to music (音楽を聞きます): He says 'I listen to music at home' (うちで音楽を聞きます).\n- Therefore, his activity is listening to music. Choice 3 (音楽を 聞きます) is correct.\n- Incorrect choices:\n  - スポーツを します / 本を 読みます: Negated by the man.\n  - 寝ます: Not mentioned in the conversation.",
            ja: "【スクリプトの翻訳】\n・ナレーター：女の人と男の人が話しています。男の人は休みの日になにをしますか。\n・女の人：すずきさんは休みの日に何をしますか。スポーツをしますか。\n・男の人：いいえ、スポーツはあまりしません。\n・女の人：じゃあ、本を読みますか。\n・男の人：本もあまり読みません。うちで音楽を聞きます。\n・女の人：そうですか。\n\n【解説】\n・すずきさんの休日の過ごし方について、次のように語られています：\n  - 「スポーツをしますか」→「いいえ、あまりしません（否定）」\n  - 「本を読みますか」→「本もあまり読みません（否定）」\n  - 「うちで音楽を聞きます（肯定）」\n・したがって、正しい休日の活動は「音楽を 聞きます」です。\n・他の選択肢はすべて男の人が否定しているか、話題に出ていません。"
        },
        script: [
            { speaker: "ナレーター", text: "女の人と 男の人が 話しています。男の人は 休みの 日に 何を しますか。" },
            { speaker: "女の人", text: "すずきさんは 休みの 日に 何を しますか。スポーツを しますか。" },
            { speaker: "男の人", text: "いいえ、スポーツは あまり しません。" },
            { speaker: "女の人", text: "じゃあ、本を 読みますか。" },
            { speaker: "男の人", text: "本も あまり 読みません。うちで 音楽を 聞きます。" },
            { speaker: "女の人", text: "そうですか。" }
        ]
    },
    {
        id: "n5_mock1_l_13", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_point", taskLabel: "ポイント理解",
        question: "学生が 先生に 話しています。学生の 国は 今、何時ですか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_13.mp3",
        choices: ["午前 １０時", "午前 １１時", "午後 ２時", "午後 ６時"],
        answer: "午前 １０時",
        explanation: {
            en: "Translation of Script:\n- Narrator: A student is talking to a teacher. What time is it now in the student's country?\n- Student: Teacher, it is 2:00 PM in Japan now, right?\n- Teacher: Yes, that's right. What time is it in Ali-san's country now?\n- Student: My country is 4 hours behind Japan, so it is 10:00 AM.\n- Teacher: I see. It's morning.\n\nExplanation of Answer:\n- Key information points:\n  1. Current time in Japan: 2:00 PM (午後２時 - 14:00).\n  2. Time difference: Ali-san's country is 4 hours behind Japan (４時間遅いです).\n- Math: 14:00 minus 4 hours = 10:00 AM (午前１０時).\n- Therefore, it is 10:00 AM in the student's country. Choice 1 (午前 １０時) is the correct answer.\n- Incorrect choices:\n  - 午前 １１時: Math error.\n  - 午後 ２時: This is Japan's time.\n  - 午後 ６時: Formed by incorrectly adding 4 hours instead of subtracting.",
            ja: "【スクリプトの翻訳】\n・ナレーター：学生が先生に話しています。学生の国は今、何時ですか。\n・学生：先生、今日本は午後２時ですね。\n・先生：ええ、そうですよ。アリさんの国は今何時ですか。\n・学生：わたしの国は日本より４時間遅いですから、午前１０時です。\n・先生：そうですか。朝ですね。\n\n【解説】\n・時間計算の問題です：\n  1. 現在の日本時間：午後２時（＝14時）\n  2. アリさんの国との時差：「日本より４時間遅い（4 hours behind）」\n  3. 計算：14時 - 4時間 ＝ 10時（午前10時）\n・学生の国は現在「午前 １０時」です。\n・他の選択肢について：\n  - 「午後２時」は日本時間です。\n  - 「午後６時」は「4時間進んでいる（プラスする）」と勘違いした計算ミスです。"
        },
        script: [
            { speaker: "ナレーター", text: "学生が 先生に 話しています。学生の 国は 今、何時ですか。" },
            { speaker: "男の学生", text: "先生、今 日本は 午後２時ですね。" },
            { speaker: "女の先生", text: "ええ、そうですよ。アリさんの 国は 今 何時ですか。" },
            { speaker: "男の学生", text: "わたしの 国は 日本より ４時間 遅いですから、午前１０時です。" },
            { speaker: "女の先生", text: "そうですか。朝ですね。" }
        ]
    },

    // ==========================================
    // 問題3: 発話表現 (Utterance Expression) — 5問
    // ==========================================
    {
        id: "n5_mock1_l_14", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "ごはんを 食べる 前に、何と 言いますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_14.mp3",
        image: "/assets/images/n5_mock1/n5_mock1_l_14.png",
        choices: ["ごちそうさまでした", "いただきます", "いってきます"],
        answer: "いただきます",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: What do you say before eating a meal?\n- Choices:\n  1. ごちそうさまでした (Thank you for the meal - said after eating)\n  2. いただきます (Thank you for the food / Let's eat - said before eating)\n  3. いってきます (I'm leaving / off I go - said when departing home)\n\nExplanation of Answer:\n- The social etiquette phrase used in Japan immediately before starting a meal is 'いただきます' (itadakimasu). Therefore, Choice 2 is the correct answer.",
            ja: "【スクリプトの翻訳】\n・ナレーター：ごはんを食べる前に、何と言いますか。\n・選択肢：\n  1. ごちそうさまでした。（食後に感謝を表す挨拶）\n  2. いただきます。（食前に感謝を表す挨拶）※正解\n  3. いってきます。（家を出発する際の挨拶）\n\n【解説】\n・食事を始める直前に言う挨拶は「いただきます」が正しいです。したがって、選択肢2が正解になります。"
        },
        script: [
            { speaker: "ナレーター", text: "ごはんを 食べる 前に、何と 言いますか。" },
            { speaker: "男の人", text: "１。ごちそうさまでした。" },
            { speaker: "男の人", text: "２。いただきます。" },
            { speaker: "男の人", text: "３。いってきます。" }
        ]
    },
    {
        id: "n5_mock1_l_15", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "先生の 部屋に 入ります。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_15.mp3",
        image: "/assets/images/n5_mock1/n5_mock1_l_15.png",
        choices: ["ごめんください", "しつれいします", "おねがいします"],
        answer: "しつれいします",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You enter the teacher's room. What do you say?\n- Choices:\n  1. ごめんください (Excuse me / Is anyone home? - used when visiting someone's house/shop entrance)\n  2. しつれいします (Excuse me - literally 'I am going to commit a rudeness' - used when entering offices/rooms)\n  3. おねがいします (Please / I request your favor)\n\nExplanation of Answer:\n- When entering an office, classroom, or a teacher's study room, the polite greeting is '失礼します' (しつれいします - shitsurei shimasu). Therefore, Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：先生の部屋に入ります。何と言いますか。\n・選択肢：\n  1. ごめんください。（他人の家を訪問し、玄関で呼び出す際の挨拶）\n  2. しつれいします。（部屋やオフィスに入る際、退出する際の挨拶）※正解\n  3. おねがいします。（何かを依頼する際の挨拶）\n\n【解説】\n・先生の部屋や個室に入る際、または誰かの執務スペースに入る際に言うべきマナー的な挨拶は「しつれいします（失礼します）」です。したがって、選択肢2が正解です。"
        },
        script: [
            { speaker: "ナレーター", text: "先生の 部屋に 入ります。何と 言いますか。" },
            { speaker: "女の学生", text: "１。ごめんください。" },
            { speaker: "女の学生", text: "２。しつれいします。" },
            { speaker: "女の学生", text: "３。おねがいします。" }
        ]
    },
    {
        id: "n5_mock1_l_16", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "朝、友だちに 会いました。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_16.mp3",
        image: "/assets/images/n5_mock1/n5_mock1_l_16.png",
        choices: ["おはよう", "こんばんは", "おやすみ"],
        answer: "おはよう",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You met a friend in the morning. What do you say?\n- Choices:\n  1. おはよう (Good morning - informal)\n  2. こんばんは (Good evening)\n  3. おやすみ (Good night / rest well - informal)\n\nExplanation of Answer:\n- The appropriate morning greeting to a friend is 'おはよう' (ohayou). 'おはよございます' is used for teachers/superiors, but 'おはよう' is perfect for friends.\n- Choice 1 is the correct answer.",
            ja: "【スクリプトの翻訳】\n・ナレーター：朝、友だちに会いました。何と言いますか。\n・選択肢：\n  1. おはよう。（朝、友人や家族に交わす気軽な挨拶）※正解\n  2. こんばんは。（夜に交わす挨拶）\n  3. おやすみ。（就寝前や夜の別れ際のカジュアルな挨拶）\n\n【解説】\n・「朝」会った「友達」に対する挨拶なので、親しい間柄で朝に交わす「おはよう」が正解です。選択肢1が適しています。"
        },
        script: [
            { speaker: "ナレーター", text: "朝、友だちに 会いました。何と 言いますか。" },
            { speaker: "男の子", text: "１。おはよう。" },
            { speaker: "男の子", text: "２。こんばんは。" },
            { speaker: "男の子", text: "３。おやすみ。" }
        ]
    },
    {
        id: "n5_mock1_l_17", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "友だちの えんぴつを 借りたいです。何と 言いますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_17.mp3",
        image: "/assets/images/n5_mock1/n5_mock1_l_17.png",
        choices: ["えんぴつを 借りてください", "えんぴつを 貸しても いいですか", "えんぴつを 貸して ください"],
        answer: "えんぴつを 貸して ください",
        explanation: {
            en: "Translation of Choices:\n1. えんぴつを 借りてください (Please borrow the pencil - asks the *other* person to borrow, which is incorrect since *you* want to borrow it)\n2. えんぴつを 貸しても いいですか (Is it okay if I lend you the pencil? - offers to lend it, which is the wrong direction)\n3. えんぴつを 貸して ください (Please lend me the pencil - correct request direction)\n\nExplanation of Answer:\n- When you want to borrow something, you ask the owner to 'lend' it to you (貸す - kasu). The request form is '〜てください' -> '貸してください' (Please lend me...).\n- Therefore, Choice 3 is the correct phrasing.",
            ja: "【選択肢の翻訳】\n1. えんぴつを借りてください。（相手に借りるよう促す表現なので、自分が借りたい文脈では誤りです）\n2. えんぴつを貸してもいいですか。（自分が相手に「貸し与える」許可を求める言葉なので、方向が逆です）\n3. えんぴつを貸してください。（「私に貸してください」と求める正しい表現）※正解\n\n【解説】\n・友達からえんぴつを一時的に借りたい場合は、相手に対して「貸して（貸すのて形）」＋「ください」と依頼するのが正しい表現です。したがって、選択肢3が正解になります。"
        },
        script: [
            { speaker: "ナレーター", text: "友だちの えんぴつを 借りたいです。何と 言いますか。" },
            { speaker: "女の人", text: "１。えんぴつを 借りてください。" },
            { speaker: "女の人", text: "２。えんぴつを 貸しても いいですか。" },
            { speaker: "女の人", text: "３。えんぴつを 貸して ください。" }
        ]
    },
    {
        id: "n5_mock1_l_18", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_expression", taskLabel: "発話表現",
        question: "家を 出ます。家族に 何と 言いますか。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_18.mp3",
        image: "/assets/images/n5_mock1/n5_mock1_l_18.png",
        choices: ["いってきます", "いってらっしゃい", "ただいま"],
        answer: "いってきます",
        explanation: {
            en: "Translation of Script & Choices:\n- Narrator: You leave the house. What do you say to your family?\n- Choices:\n  1. いってきます (I'm leaving / off I go - literally 'I will go and come back' - said by the person leaving)\n  2. いってらっしゃい (Go and come back safely - said by the family members staying at home)\n  3. ただいま (I'm home - said upon returning home)\n\nExplanation of Answer:\n- When leaving the house, the person who departs says 'いってきます' (ittekimasu). The family staying home replies 'いってらっしゃい' (itterasshai). Therefore, Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：家を出ます。家族に何と言いますか。\n・選択肢：\n  1. いってきます。（出かける本人が、残る家族に言う挨拶）※正解\n  2. いってらっしゃい。（出かける人を見送る家族が言う挨拶）\n  3. ただいま。（外出から帰宅した本人が言う挨拶）\n\n【解説】\n・家から出発する本人が家族に告げるフレーズは「いってきます（行って来ます）」です。したがって、選択肢1が正解です。"
        },
        script: [
            { speaker: "ナレーター", text: "家を 出ます。家族に 何と 言いますか。" },
            { speaker: "男の人", text: "１。いってきます。" },
            { speaker: "男の人", text: "２。いってらっしゃい。" },
            { speaker: "男の人", text: "３。ただいま。" }
        ]
    },

    // ==========================================
    // 問題4: 即時応答 (Quick Response) — 6問
    // ==========================================
    {
        id: "n5_mock1_l_19", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "音声を聞いて、最も適切な応答を選んでください。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_19.mp3",
        choices: ["はい、そうです", "田中です", "アメリカから 来ました"],
        answer: "田中です",
        explanation: {
            en: "Translation of Audio & Choices:\n- Prompt: Um, what is your name?\n- Choices:\n  1. はい、そうです (Yes, that's right)\n  2. 田中です (I am Tanaka)\n  3. アメリカから 来ました (I came from America)\n\nExplanation of Answer:\n- The prompt asks: 'お名前は？' (Your name?).\n- The only logical response is to state one's name, which is '田中です' (I'm Tanaka). Choice 2 is the correct answer.\n- Choice 3 answers 'Where are you from?' and Choice 1 answers a yes/no verification question.",
            ja: "【スクリプトの翻訳】\n・問いかけ：あのう、お名前は？\n・選択肢：\n  1. はい、そうです。\n  2. 田中です。※正解\n  3. アメリカから来ました。\n\n【解説】\n・話しかけは「お名前は？（名前は何ですか）」と尋ねています。したがって、自分の名前を答えている「田中です」が正しい応答になります。選択肢2が正解です。"
        },
        script: [
            { speaker: "男の人", text: "あのう、お名前は？" },
            { speaker: "女の人", text: "１。はい、そうです。" },
            { speaker: "女の人", text: "２。田中です。" },
            { speaker: "女の人", text: "３。アメリカから 来ました。" }
        ]
    },
    {
        id: "n5_mock1_l_20", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "音声を聞いて、最も適切な応答を選んでください。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_20.mp3",
        choices: ["いいえ、けっこうです", "はい、そうです", "どういたしまして"],
        answer: "いいえ、けっこうです",
        explanation: {
            en: "Translation of Audio & Choices:\n- Prompt: Would you like another cup of tea?\n- Choices:\n  1. いいえ、けっこうです (No, thank you / I am fine)\n  2. はい、そうです (Yes, that's right)\n  3. どういたしまして (You're welcome)\n\nExplanation of Answer:\n- The prompt is offering more tea: 'お茶、もういっぱいいかがですか？' (How about another cup of tea?).\n- The polite way to decline an offer or refilling is 'いいえ、けっこうです' (No, thank you / I have enough). Choice 1 is the correct answer.\n- Choice 2 is nonsense in this context, and Choice 3 is a response to thank-you.",
            ja: "【スクリプトの翻訳】\n・問いかけ：お茶、もういっぱい いかがですか。\n・選択肢：\n  1. いいえ、けっこうです。※正解\n  2. はい、そうです。\n  3. どういたしまして。\n\n【解説】\n・相手がお茶のおかわりを勧めてくれています（Would you like another cup of tea?）。これを丁寧に辞退する定番フレーズは「いいえ、けっこうです（No thank you / I'm fine）」です。したがって、選択肢1が最も適切です。"
        },
        script: [
            { speaker: "女の人", text: "お茶、もう いっぱい いかがですか。" },
            { speaker: "男の人", text: "１。いいえ、けっこうです。" },
            { speaker: "男の人", text: "２。はい、そうです。" },
            { speaker: "男の人", text: "３。どういたしまして。" }
        ]
    },
    {
        id: "n5_mock1_l_21", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "音声を聞いて、最も適切な応答を選んでください。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_21.mp3",
        choices: ["１５分です", "１５分 あります", "１５分 かかります"],
        answer: "１５分 かかります",
        explanation: {
            en: "Translation of Audio & Choices:\n- Prompt: How many minutes does it take to walk to the station?\n- Choices:\n  1. １５分です (It is 15 minutes - generally meaning clock time, e.g., 12:15, or slightly ambiguous)\n  2. １５分 あります (There are 15 minutes - indicates availability of time, not travel duration)\n  3. １５分 かかります (It takes 15 minutes - indicates duration of travel/action)\n\nExplanation of Answer:\n- The prompt asks: '駅まで歩いて何分ですか？' (How many minutes does it take by walking to the station?).\n- To express the amount of time required/spent, we use the verb 'かかる' (to take time). Therefore, '１５分 かかります' is the correct and natural answer. Choice 3 is correct.",
            ja: "【スクリプトの翻訳】\n・問いかけ：駅まで歩いて何分ですか。\n・選択肢：\n  1. １５分です。（「ただいま15分です」のように時刻や数字そのものを指す場合が多く、所要時間としては不完全です）\n  2. １５分あります。（「残り時間が15分ある」のように存在を表すため不自然です）\n  3. １５分かかります。※正解\n\n【解説】\n・所要時間を尋ねられたとき、「〜時間/〜分を要する・かかる」を表現するためには動詞「かかる（掛かる）」を使います。そのため、「15分かかります」が最も自然な応答になります。選択肢3が正解です。"
        },
        script: [
            { speaker: "男の人", text: "駅まで 歩いて 何分ですか。" },
            { speaker: "女の人", text: "１。１５分です。" },
            { speaker: "女の人", text: "２。１５分 あります。" },
            { speaker: "女の人", text: "３。１５分 かかります。" }
        ]
    },
    {
        id: "n5_mock1_l_22", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "音声を聞いて、最も適切な応答を選んでください。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_22.mp3",
        choices: ["はい、とても おいしいです", "いいえ、とても おいしいです", "はい、とても おいしくないです"],
        answer: "はい、とても おいしいです",
        explanation: {
            en: "Translation of Audio & Choices:\n- Prompt: This apple is delicious, isn't it?\n- Choices:\n  1. はい、とても おいしいです (Yes, it is very delicious)\n  2. いいえ、とても おいしいです (No, it is very delicious - grammatical mismatch between 'No' and positive 'delicious')\n  3. はい、とても おいしくないです (Yes, it is very not-delicious - mismatch between 'Yes' and negative 'not delicious')\n\nExplanation of Answer:\n- The prompt 'このりんご、おいしいですね' is seeking agreement (isn't it delicious?).\n- To agree, you say 'はい' (Yes) followed by a positive statement 'とても おいしいです'. Choice 1 is correct.\n- Choices 2 and 3 mix positive/negative words logically inconsistently.",
            ja: "【スクリプトの翻訳】\n・問いかけ：このりんご、おいしいですね。\n・選択肢：\n  - １。はい、とてもおいしいです。※正解\n  - ２。いいえ、とてもおいしいです。（前後の肯定・否定がねじれており不自然）\n  - ３。はい、とてもおいしくないです。（前後の肯定・否定がねじれており不自然）\n\n【解説】\n・「おいしいですね（It's delicious, isn't it?）」と共感を求められて同意する場合、「はい」と肯定した上で「とてもおいしいです」と続けるのが正しいです。そのため、文法的に整合している選択肢1が正解です。"
        },
        script: [
            { speaker: "女の人", text: "この りんご、おいしいですね。" },
            { speaker: "男の人", text: "１。はい、とても おいしいです。" },
            { speaker: "男の人", text: "２。いいえ、とても おいしいです。" },
            { speaker: "男の人", text: "３。はい、とても おいしくないです。" }
        ]
    },
    {
        id: "n5_mock1_l_23", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "音声を聞いて、最も適切な応答を選んでください。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_23.mp3",
        choices: ["ええ、見ません", "ええ、いいですね", "いいえ、いいですね"],
        answer: "ええ、いいですね",
        explanation: {
            en: "Translation of Audio & Choices:\n- Prompt: Tomorrow, won't you watch a movie with me?\n- Choices:\n  1. ええ、見ません (Yes, I won't watch - contradictory)\n  2. ええ、いいですね (Yes, that sounds great!)\n  3. いいえ、いいですね (No, that sounds great - contradictory)\n\nExplanation of Answer:\n- The prompt is an invitation: 'あした、いっしょに映画を見ませんか？' (Won't you watch a movie with me tomorrow?).\n- To enthusiastically accept an invitation, the standard formula is 'ええ、いいですね' (Yes, sounds good / I'd love to!). Choice 2 is correct.\n- Choices 1 and 3 are self-contradictory combinations of affirmative/negative particles and adjectives.",
            ja: "【スクリプトの翻訳】\n・問いかけ：あした、いっしょに映画を見ませんか。\n・選択肢：\n  1. ええ、見ません。（「はい、見ません」と拒絶するのは不自然）\n  2. ええ、いいですね。（「はい、良いですね！」と快諾する表現）※正解\n  3. いいえ、いいですね。（「いいえ」と否定しつつ「良いですね」と言うのは矛盾します）\n\n【解説】\n・相手の誘い「〜しませんか（Won't you ~?）」に対して前向きに同意・承諾する定番のフレーズは「ええ（はい）、いいですね」です。したがって、選択肢2が正解です。"
        },
        script: [
            { speaker: "男の人", text: "あした、いっしょに 映画を 見ませんか。" },
            { speaker: "女の人", text: "１。ええ、見ません。" },
            { speaker: "女の人", text: "２。ええ、いいですね。" },
            { speaker: "女の人", text: "３。いいえ、いいですね。" }
        ]
    },
    {
        id: "n5_mock1_l_24", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_quick", taskLabel: "即時応答",
        question: "音声を聞いて、最も適切な応答を選んでください。",
        audioFile: "/assets/audio/n5_mock1/n5_mock1_l_24.mp3",
        choices: ["こちらこそ、よろしく おねがいします", "ありがとう ございます", "ごめんください"],
        answer: "こちらこそ、よろしく おねがいします",
        explanation: {
            en: "Translation of Audio & Choices:\n- Prompt: Nice to meet you. Pleased to make your acquaintance.\n- Choices:\n  1. こちらこそ、よろしく おねがいします (Likewise, pleased to meet you too)\n  2. ありがとう ございます (Thank you very much)\n  3. ごめんください (Excuse me / Is anyone home?)\n\nExplanation of Answer:\n- The prompt is a formal greeting upon first meeting: 'はじめまして。どうぞよろしくお願いします' (Nice to meet you. Please be kind to me).\n- The natural response to 'どうぞよろしくお願いします' is 'こちらこそ、よろしくお願いします' (Pleased to meet you too / Likewise). 'こちらこそ' means 'likewise' or 'on my end as well'.\n- Choice 1 is the correct answer.",
            ja: "【スクリプトの翻訳】\n・問いかけ：はじめまして。どうぞよろしくお願いします。\n・選択肢：\n  1. こちらこそ、よろしくお願いします。※正解\n  2. ありがとうございます。\n  3. ごめんください。\n\n【解説】\n・初対面の挨拶「どうぞよろしくお願いします（Pleased to meet you）」に対する返礼としては、「私の方こそ、よろしくお願いします」を意味する「こちらこそ、よろしくお願いします」が最適です。したがって、選択肢1が正解になります。"
        },
        script: [
            { speaker: "女の人", text: "はじめまして。どうぞ よろしく おねがいします。" },
            { speaker: "男の人", text: "１。こちらこそ、よろしく おねがいします。" },
            { speaker: "男の人", text: "２。ありがとう ございます。" },
            { speaker: "男の人", text: "３。ごめんください。" }
        ]
    }
];
