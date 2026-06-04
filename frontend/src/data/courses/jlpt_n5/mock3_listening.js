// ============================================================
// N5 Mock Test No.3 — 聴解 (Listening) 24問
// JLPT N5 実試験準拠 — 完全新規作成
// ハイブリッドTTS: ナレーター=ja-JP-Neural2-B, 会話=Gemini 3.1 Flash TTS
// ============================================================
export const n5_mock3_listening = [
    // ==========================================
    // 問題1: 課題理解 (Task Comprehension) — 7問
    // ==========================================
    {
        id: "n5_mock3_l_01", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "1番。 男の人と女の人が話しています。男の人はこのあと、まず何をしますか。",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_01.mp3",
        choices: ["牛乳を買う", "りんごを買う", "家に帰る", "お皿を洗う"],
        answer: "りんごを買う",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What will the man do first after this?\n- Man: I'm going to the supermarket now. Do we need anything?\n- Woman: Let's see. Could you buy some milk?\n- Man: Okay, milk. Anything else?\n- Woman: Ah, before that, please buy some apples. Today they are very cheap at the supermarket.\n- Man: Understood. I will buy apples first, then milk, and come back.\n- Woman: Thank you!\n\nExplanation of Answer:\n- The woman first asks for milk (牛乳). However, she immediately follows up with: 'Before that (その前に), please buy some apples (りんごを買ってください)'.\n- The man confirms: 'I will buy apples first, then milk' (先にりんごを買って、それから牛乳だね).\n- Therefore, the very first action the man does is buying apples. Choice 2 (りんごを買う) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人はこのあと、まず何をしますか。\n・男の人：これからスーパーへ行くけど、何かいる？\n・女の人：ええと、牛乳を買ってきてくれませんか。\n・男の人：わかった、牛乳ね。他には？\n・女の人：あ、その前に、りんごを買ってください。今日、スーパーでとても安いんですよ。\n・男の人：わかりました。先にりんごを買って、それから牛乳だね。\n・女の人：ありがとうございます！\n\n【解説】\n・女の人は「牛乳を買ってきて」と頼みますが、その直後に「その前に、りんごを買ってください」と指示しています。\n・男の人も「先にりんごを買って、それから牛乳だね」と順番を確認しています。\n・したがって、最初に行う正しいアクションは「りんごを買う」です。"
        },
        script: [
            { speaker: "ナレーター", text: "1番。 男の人と女の人が話しています。男の人はこのあと、まず何をしますか。" },
            { speaker: "男の人", text: "これから スーパーへ 行くけど、何か いる？" },
            { speaker: "女の人", text: "ええと、牛乳を 買ってきて くれませんか。" },
            { speaker: "男の人", text: "わかった、牛乳ね。他には？" },
            { speaker: "女の人", text: "あ、その前に、りんごを 買ってください。今日、スーパーで とても 安いんですよ。" },
            { speaker: "男の人", text: "わかりました。先に りんごを 買って、それから 牛乳だね。" },
            { speaker: "女の人", text: "ありがとうございます！" }
        ]
    },
    {
        id: "n5_mock3_l_02", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "2番。 学校で 先生が 学生に話しています。学生は あした、何を持ってきますか。",
        choices: ["お弁当と水", "カメラ", "鉛筆とノート", "辞書"],
        answer: "鉛筆とノート",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_02.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At school, a teacher is speaking to students. What will the students bring tomorrow?\n- Teacher: Everyone, tomorrow is our field trip. Please bring a pencil and a notebook. We will write down what we see.\n- Student: Teacher, what about lunch and water?\n- Teacher: The school will provide lunch and drinks, so you don't need to bring them.\n- Student: Do we need to bring a camera?\n- Teacher: No, cameras are also prepared by the school, so please do not bring yours.\n- Student: Understood. Thank you.\n\nExplanation of Answer:\n- The teacher specifies: 'Please bring a pencil and a notebook' (鉛筆とノートを持ってきてください).\n- The student asks about lunch/water (お弁当と水) and camera (カメラ). The teacher explicitly clarifies that the school prepares these, so students do not need to bring them.\n- Therefore, the students must bring a pencil and a notebook. Choice 3 (鉛筆とノート) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：学校で先生が学生に話しています。学生はあした、何を持ってきますか。\n・先生：みなさん、あしたは工場見学ですね。鉛筆とノートを持ってきてください。見たことを書きますからね。\n・学生：先生、お弁当と水はどうですか。\n・先生：お弁当と飲み物は学校が準備しますから、持ってこなくてもいいですよ。\n・学生：カメラは必要ですか。\n・先生：いいえ、カメラも学校のを使いますから、持ってこないでください。\n・学生：わかりました。ありがとうございます。\n\n【解説】\n・先生は明日の持ち物について「鉛筆とノートを持ってきてください」と明確に言っています。\n・お弁当と水は「学校が準備するから持ってこなくていい」、カメラも「学校のを使うから持ってこないで」と指示しています。\n・したがって、学生が明日持ってくるべきものは「鉛筆とノート」です。"
        },
        script: [
            { speaker: "ナレーター", text: "2番。 学校で 先生が 学生に話しています。学生は あした、何を持ってきますか。" },
            { speaker: "女の先生", text: "みなさん、あしたは 工場見学ですね。鉛筆と ノートを 持ってきて ください。見たことを 書きますからね。" },
            { speaker: "男の学生", text: "先生、お弁当と 水は どうですか。" },
            { speaker: "女の先生", text: "お弁当と 飲み物は 学校が 準備しますから、持ってこなくても いいですよ。" },
            { speaker: "男の学生", text: "カメラは 必要ですか。" },
            { speaker: "女の先生", text: "いいえ、カメラも 学校のものを 使いますから、持ってこないで ください。" },
            { speaker: "男の学生", text: "わかりました。ありがとうございます。" }
        ]
    },
    {
        id: "n5_mock3_l_03", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "3番。 店で 女の人と 店の人が話しています。女の人は どの チケットを 買いますか。",
        choices: ["土曜日の午後のチケット", "土曜日の夜のチケット", "日曜日の午後のチケット", "日曜日の夜のチケット"],
        answer: "土曜日の午後のチケット",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_03.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a shop, a woman and a shopkeeper are talking. Which ticket will the woman buy?\n- Woman: Excuse me, are there still tickets for this weekend's concert?\n- Shopkeeper: Yes. We have Saturday afternoon, Saturday night, and Sunday afternoon.\n- Woman: I want Sunday afternoon, please.\n- Shopkeeper: Ah, I'm sorry. Sunday afternoon is already sold out.\n- Woman: Oh, I see. In that case, I will have the Saturday afternoon ticket.\n- Shopkeeper: Understood. Saturday afternoon, one ticket, right?\n\nExplanation of Answer:\n- The woman initially wants Sunday afternoon (日曜日午後). However, the shopkeeper tells her it is sold out (売り切れ).\n- She adjusts her plan: 'In that case, I will have the Saturday afternoon ticket' (それなら、土曜日の午後のチケットをお願いします).\n- Therefore, she buys the Saturday afternoon ticket. Choice 1 (土曜日の午後のチケット) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：店で女の人と店の人が話しています。女の人はどのチケットを買いますか。\n・女の人：すみません、今週末のコンサートのチケットはまだありますか。\n・店の人：はい。土曜日の午後、土曜日の夜、日曜日の午後があります。\n・女の人：日曜日の午後がいいです。お願いします。\n・店の人：あ、すみません。日曜日の午後はもう売り切れました。\n・女の人：そうですか。それなら、土曜日の午後のチケットをお願いします。\n・店の人：わかりました。土曜日の午後、１枚ですね。\n\n【解説】\n・女の人は「日曜日の午後」を希望しますが、店の人から「売り切れた」と告げられます。\n・そこで「それなら、土曜日の午後」のチケットを購入することを決めています。\n・したがって、女の人が買うチケットは「土曜日の午後のチケット」です。"
        },
        script: [
            { speaker: "ナレーター", text: "3番。 店で 女の人と 店の人が話しています。女の人は どの チケットを 買いますか。" },
            { speaker: "女の人", text: "すみません、今週末の コンサートの チケットは まだ ありますか。" },
            { speaker: "男の人", text: "はい。土曜日の 午後、土曜日の 夜、日曜日の 午後が あります。" },
            { speaker: "女の人", text: "日曜日の 午後が いいです。おねがいします。" },
            { speaker: "男の人", text: "あ、すみません。日曜日の 午後は もう 売り切れました。" },
            { speaker: "女の人", text: "そうですか。それなら、土曜日の 午後の チケットを おねがいします。" },
            { speaker: "男の人", text: "わかりました。土曜日の 午後、１枚ですね。" }
        ]
    },
    {
        id: "n5_mock3_l_04", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "4番。 会社で 男の人と 女の人が話しています。男の人は 今日、どこへ行きますか。",
        choices: ["郵便局", "銀行", "スーパー", "本屋"],
        answer: "銀行",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_04.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a company, a man and a woman are talking. Where will the man go today?\n- Woman: Yamada-san, could you go to the post office and the bank today?\n- Man: Today is a national holiday, so the post office is closed.\n- Woman: Oh, is that so? Then, please go just to the bank. You can use the ATM there.\n- Man: Understood. I will go to the bank now.\n- Woman: Thank you.\n\nExplanation of Answer:\n- The woman asks the man to go to both the post office (郵便局) and the bank (銀行).\n- The man points out that the post office is closed (郵便局は休みです) because it's a holiday.\n- The woman responds: 'Then, please go just to the bank' (じゃあ、銀行だけ行ってください).\n- Thus, the man only goes to the bank today. Choice 2 (銀行) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：会社で男の人と女の人が話しています。男の人は今日、どこへ行きますか。\n・女の人：山田さん、今日、郵便局と銀行に行ってくれませんか。\n・男の人：今日は祝日（休みの日）ですから、郵便局は休みですよ。\n・女の人：あ、そうですか。じゃあ、銀行だけ行ってください。ATMが使えますから。\n・男の人：わかりました。では、銀行へ行ってきます。\n・女の人：ありがとうございます。\n\n【解説】\n・女の人は「郵便局と銀行」を依頼しますが、男の人が「郵便局は休み」と指摘します。\n・女の人は「じゃあ、銀行だけ行ってください」と変更しています。\n・したがって、男の人が今日行く場所は「銀行」のみです。"
        },
        script: [
            { speaker: "ナレーター", text: "4番。 会社で 男の人と 女の人が話しています。男の人は 今日、どこへ行きますか。" },
            { speaker: "女の人", text: "山田さん、今日、郵便局と 銀行に 行ってくれませんか。" },
            { speaker: "男の人", text: "今日は 祝日ですから、郵便局は 休みですよ。" },
            { speaker: "女の人", text: "あ、そうですか。じゃあ、銀行だけ 行ってください。ATMが 使えますから。" },
            { speaker: "男の人", text: "わかりました。では、銀行へ 行ってきます。" },
            { speaker: "女の人", text: "ありがとうございます。" }
        ]
    },
    {
        id: "n5_mock3_l_05", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "5番。 家で 女の人と 男の人が話しています。男の人は 掃除の あと、何を しますか。",
        choices: ["お皿を洗う", "コーヒーを入れる", "買い物をしに行く", "部屋を片付ける"],
        answer: "お皿を洗う",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_05.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At home, a woman and a man are talking. What will the man do after cleaning?\n- Woman: Takashi, thank you for cleaning the room.\n- Man: It's done. Shall I make some coffee now?\n- Woman: Actually, could you wash these dishes first?\n- Man: Understood. I will wash them now. After that, let's drink coffee.\n- Woman: Yes, let's do that.\n\nExplanation of Answer:\n- The narrator asks: 'What will the man do *after cleaning* (掃除のあと)?'\n- The man finishes cleaning (掃除が終わりました) and offers to make coffee (コーヒーを入れましょうか).\n- The woman requests: 'Could you wash these dishes first?' (その前にお皿を洗ってくれませんか).\n- The man agrees: 'I will wash them now. After that, let's drink coffee'.\n- Therefore, the action immediately after cleaning is washing the dishes. Choice 1 (お皿を洗う) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：家で女の人と男の人が話しています。男の人は掃除のあと、何をしますか。\n・女の人：たかしさん、部屋の掃除をしてくれてありがとう。\n・男の人：終わったよ。これからコーヒーを入れようか。\n・女の人：あの、その前にお皿を洗ってくれませんか。たくさんあるので。\n・男の人：わかりました。すぐ洗うよ。そのあとでコーヒーを飲もう。\n・女の人：ええ、そうしましょう。\n\n【解説】\n・質問は「男の人は【掃除のあと】、何をしますか」です。\n・掃除が終わった段階で、男の人はコーヒーを入れようと提案しますが、女の人は「その前にお皿を洗ってくれませんか」と依頼しています。男の人も「すぐ洗うよ。そのあとでコーヒーを飲もう」と同意しています。\n・したがって、掃除の直後（＝このあと最初）に行う動作は「お皿を洗う」です。"
        },
        script: [
            { speaker: "ナレーター", text: "5番。 家で 女の人と 男の人が話しています。男の人は 掃除の あと、何を しますか。" },
            { speaker: "女の人", text: "たかしさん、部屋の 掃除をしてくれて ありがとう。" },
            { speaker: "男の人", text: "終わったよ。これから コーヒーを 入れようか。" },
            { speaker: "女の人", text: "あの、その前に お皿を 洗ってくれませんか。たくさん あるので。" },
            { speaker: "男の人", text: "わかりました。すぐ 洗うよ。そのあとで コーヒーを 飲もう。" },
            { speaker: "女の人", text: "ええ、そうしましょう。" }
        ]
    },
    {
        id: "n5_mock3_l_06", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "6番。 男の人と 女の人が話しています。女の人は このあと、まず 何をしますか。",
        choices: ["テーブルをふく", "ジュースを買う", "部屋を掃除する", "音楽をかける"],
        answer: "テーブルをふく",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_06.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. What will the woman do first after this?\n- Man: The party starts soon, doesn't it? What should we do next?\n- Woman: I need to buy some juice and wipe the table.\n- Man: I will go buy the juice. So, please wipe the table.\n- Woman: Okay, understood. I will do that right away. \n- Man: I'll head out then.\n\nExplanation of Answer:\n- The woman lists two remaining tasks: buy juice (ジュースを買う) and wipe the table (テーブルをふく).\n- The man volunteers to buy the juice ('ジュースは僕が買いに行くよ').\n- He instructs her: 'So, please wipe the table' ('だから、テーブルをふいてね'). She agrees to do it right away.\n- Therefore, the woman's immediate next action is to wipe the table. Choice 1 (テーブルをふく) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。女の人はこのあと、まず何をしますか。\n・男の人：もうすぐパーティーが始まるね。次に何をしようか。\n・女の人：ジュースを買うのと、テーブルをふくのが必要ですね。\n・男の人：ジュースは僕が買いに行くよ。だから、テーブルをふいてね。\n・女の人：わかりました。すぐにやります。\n・男の人：じゃあ、行ってくるね。\n\n【解説】\n・女の人は「ジュースを買う」ことと「テーブルをふく」ことが必要だと言います。\n・男の人が「ジュースは僕が買いに行く」と申し出たため、「だからテーブルをふいてね」と分担を指示され、女の人も「すぐにやります」と応じています。\n・したがって、女の人が行うべき最初の動作は「テーブルをふく」です。"
        },
        script: [
            { speaker: "ナレーター", text: "6番。 男の人と 女の人が話しています。女の人は このあと、まず 何をしますか。" },
            { speaker: "男の人", text: "もうすぐ パーティーが 始まるね。次に 何を しようか。" },
            { speaker: "女の人", text: "ジュースを 買うのと、テーブルを ふくのが 必要ですね。" },
            { speaker: "男の人", text: "ジュースは 僕が 買いに 行くよ。だから、テーブルを ふいてね。" },
            { speaker: "女の人", text: "わかりました。すぐに やります。" },
            { speaker: "男の人", text: "じゃあ、行ってくるね。" }
        ]
    },
    {
        id: "n5_mock3_l_07", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_task", taskLabel: "課題理解",
        question: "7番。 図書館で 女の人と 男の人が話しています。男の人は このあと、どうしますか。",
        choices: ["本をカウンターに持っていく", "本を棚に戻す", "明日また来る", "急いで本を読む"],
        answer: "本をカウンターに持っていく",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_07.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: In a library, a woman and a man are talking. What will the man do after this?\n- Woman: Excuse me, the library closes in 10 minutes.\n- Man: Ah, already? I want to borrow these two books. Is it okay?\n- Woman: Yes, you can. Please bring them to the counter right away.\n- Man: Okay, understood. I will do that.\n\nExplanation of Answer:\n- The librarian tells the man the library closes soon. The man expresses a desire to borrow two books ('この本を２冊借りたいのですが').\n- The librarian replies: 'Please bring them to the counter right away' ('すぐにカウンターに持ってきてください').\n- The man agrees. Therefore, his immediate action is to bring the books to the counter. Choice 1 (本をカウンターに持っていく) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：図書館で女の人と男の人が話しています。男の人はこのあと、どうしますか。\n・女の人：すみません、図書館はあと１０分で閉まりますよ。\n・男の人：あ、もうそんな時間ですか。この本を２冊借りたいのですが、大丈夫ですか。\n・女の人：はい、大丈夫ですよ。すぐにカウンターに持ってきてください。\n・男の人：わかりました。そうします。\n\n【解説】\n・閉館時間が迫っている中、男の人は本を借りたいと希望します。\n・職員（女の人）は「すぐにカウンターに持ってきてください」と案内しており、男の人も「そうします」と答えています。\n・したがって、男の人がこのあと行う行動は「本をカウンターに持っていく」です。"
        },
        script: [
            { speaker: "ナレーター", text: "7番。 図書館で 女の人と 男の人が話しています。男の人は このあと、どうしますか。" },
            { speaker: "女の人", text: "すみません、図書館は あと １０分で 閉まりますよ。" },
            { speaker: "男の人", text: "あ、もう そんな 時間ですか。この本を ２冊 借りたいのですが、大丈夫ですか。" },
            { speaker: "女の人", text: "はい、大丈夫ですよ。すぐに カウンターに 持ってきて ください。" },
            { speaker: "男の人", text: "わかりました。そうします。" }
        ]
    },

    // ==========================================
    // 問題2: ポイント理解 (Key Point Comprehension) — 6問
    // ==========================================
    {
        id: "n5_mock3_l_08", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_key_point", taskLabel: "ポイント理解",
        question: "8番。 男の人と女の人が話しています。男の人は どうして 昨日、学校を 休みましたか。",
        choices: ["風邪をひいたから", "歯が痛かったから", "頭が痛かったから", "用事があったから"],
        answer: "歯が痛かったから",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_08.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. Why did the man miss school yesterday?\n- Woman: Ken-san, you were absent yesterday, right? Did you catch a cold?\n- Man: No, I didn't have a cold or a headache. Actually, my tooth started to hurt badly in the morning.\n- Woman: Oh, a toothache? That sounds tough.\n- Man: Yes, so I went to the dentist's hospital yesterday.\n- Woman: I see. Are you okay now?\n- Man: Yes, I am fine today. Thank you.\n\nExplanation of Answer:\n- The woman asks if the man was absent due to a cold ('風邪ですか').\n- The man denies a cold or headache ('頭も痛くなかった'). He explicitly says: 'Actually, my tooth started to hurt badly in the morning... I went to the dentist's hospital' ('朝から歯がとても痛くなったんです... 歯医者の病院に行きました').\n- Therefore, the reason for his absence was a toothache. Choice 2 (歯が痛かったから) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人はどうして昨日、学校を休みましたか。\n・女の人：ケンさん、昨日は休みましたね。風邪ですか。\n・男の人：いいえ、風邪や頭痛ではなかったんです。実は、朝から歯がとても痛くなったんです。\n・女の人：え、歯ですか。大変でしたね。\n・男の人：はい、それで昨日は歯医者の病院に行きました。\n・女の人：そうですか。今は大丈夫ですか。\n・男の人：ええ、今日はもう大丈夫です。ありがとうございます。\n\n【解説】\n・女の人が「風邪ですか」と尋ねたのに対し、男の人はそれを否定し、「朝から歯がとても痛くなった」ため「歯医者の病院に行った」と述べています。\n・したがって、休んだ理由は「歯が痛かったから」です。"
        },
        script: [
            { speaker: "ナレーター", text: "8番。 男の人と女の人が話しています。男の人は どうして 昨日、学校を 休みましたか。" },
            { speaker: "女の人", text: "ケンさん、昨日は 休みましたね。風邪ですか。" },
            { speaker: "男の人", text: "いいえ、風邪や 頭痛では なかったんです。実は、朝から 歯が とても 痛くなったんです。" },
            { speaker: "女の人", text: "え、歯ですか。大変でしたね。" },
            { speaker: "男の人", text: "はい、それで 昨日は 歯医者の 病院に 行きました。" },
            { speaker: "女の人", text: "そうですか。今は 大丈夫ですか。" },
            { speaker: "男の人", text: "ええ、今日は もう 大意丈夫です。ありがとうございます。" }
        ]
    },
    {
        id: "n5_mock3_l_09", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_key_point", taskLabel: "ポイント理解",
        question: "9番。 友達の 家で 男の人と 女の人が話しています。男の人は どうして コーヒーを 飲みませんか。",
        choices: ["コーヒーが嫌いだから", "朝、家でたくさん飲んだから", "お腹が痛いから", "お茶が好きだから"],
        answer: "朝、家でたくさん飲んだから",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_09.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a friend's house, a man and a woman are talking. Why won't the man drink coffee?\n- Woman: Welcome! Would you like some coffee?\n- Man: Ah, thank you. But actually, I drank a lot of coffee at home this morning.\n- Woman: Oh, really? Then, would you like some green tea instead?\n- Man: Yes, please. I love green tea.\n- Woman: Okay, please wait a moment.\n\nExplanation of Answer:\n- The man declines the coffee because: 'Actually, I drank a lot of coffee at home this morning' (実は、今朝家でコーヒーをたくさん飲んだんです).\n- Thus, the reason is that he already had a lot of coffee in the morning. Choice 2 (朝、家でたくさん飲んだから) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：友達の家で男の人と女の人が話しています。男の人はどうしてコーヒーを飲みませんか。\n・女の人：いらっしゃい！ コーヒーはいかがですか。\n・男の人：あ、ありがとうございます。でも、実は今朝、家でコーヒーをたくさん飲んだんです。\n・女の人：あら、そうですか。じゃあ、お茶はどうですか。\n・男の人：ええ、お茶をお願いします。お茶は大好きですから。\n・女の人：わかりました。少々お待ちくださいね。\n\n【解説】\n・男の人はコーヒーを勧められて感謝しつつも、「今朝、家でコーヒーをたくさん飲んだ」ことを理由に断っています。\n・したがって、正解は「朝、家でたくさん飲んだから」です。"
        },
        script: [
            { speaker: "ナレーター", text: "9番。 友達の 家で 男の人と 女の人が話しています。男の人は どうして コーヒーを 飲みませんか。" },
            { speaker: "女の人", text: "いらっしゃい！ コーヒーは いかがですか。" },
            { speaker: "男の人", text: "あ、ありがとうございます。でも、実は 今朝、家で コーヒーを たくさん 飲んだんです。" },
            { speaker: "女の人", text: "あら、そうですか。じゃあ、お茶は どうですか。" },
            { speaker: "男の人", text: "ええ、お茶を お願いします。お茶は 大好きですから。" },
            { speaker: "女の人", text: "わかりました。少々 お待ちくださいね。" }
        ]
    },
    {
        id: "n5_mock3_l_10", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_key_point", taskLabel: "ポイント理解",
        question: "10番。 女の人と男の人が話しています。女の人は どの 季節が いちばん 好きですか。",
        choices: ["春", "夏", "秋", "冬"],
        answer: "秋",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_10.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: A woman and a man are talking. Which season does the woman like the best?\n- Man: Saki-san, which season do you like the best?\n- Woman: I like spring because flowers bloom. But autumn is my absolute favorite.\n- Man: Why autumn?\n- Woman: Because the weather is cool and the food is very delicious.\n- Man: Ah, indeed. Autumn food is great, isn't it?\n\nExplanation of Answer:\n- The woman states: 'I like spring because flowers bloom. But autumn is my absolute favorite' (春も花が咲くから好きですが、秋がいちばん好きです).\n- She likes autumn the best because it is cool and food is delicious.\n- Therefore, her favorite season is autumn. Choice 3 (秋) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：女の人と男の人が話しています。女の人はどの季節がいちばん好きですか。\n・男の人：さきさんは、どの季節がいちばん好きですか。\n・女の人：私は春も花が咲くから好きですが、秋がいちばん好きです。\n・男の人：どうして秋ですか。\n・女の人：涼しいですし、食べ物がとても美味しいですからね。\n・男の人：あ、そうですね。秋のご飯は美味しいですよね。\n\n【解説】\n・女の人は「春も好き」と言及しつつ、「秋がいちばん好きです」と明確に述べています。理由は「涼しい」「食べ物が美味しい」ことです。\n・したがって、いちばん好きな季節は「秋」です。"
        },
        script: [
            { speaker: "ナレーター", text: "10番。 女の人と男の人が話しています。女の人は どの 季節が いちばん 好きですか。" },
            { speaker: "男の人", text: "さきさんは、どの 季節が いちばん 好きですか。" },
            { speaker: "女の人", text: "私は 春も 花が 咲くから 好きですが、秋が いちばん 好きです。" },
            { speaker: "男の人", text: "どうして 秋ですか。" },
            { speaker: "女の人", text: "涼しいですし、食べ物が とても 美味しいですからね。" },
            { speaker: "男の人", text: "あ、そうですね。秋の ご飯は 美味しいですよね。" }
        ]
    },
    {
        id: "n5_mock3_l_11", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_key_point", taskLabel: "ポイント理解",
        question: "11番。 会社で 男の人と 女の人が話しています。男の人は いつ 新しい パソコンを もらいますか。",
        choices: ["今日", "木曜日", "金曜日", "来週の月曜日"],
        answer: "来週の月曜日",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_11.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a company, a man and a woman are talking. When will the man receive the new computer?\n- Man: Excuse me, when will I receive the new computer?\n- Woman: Ah, it was scheduled for Thursday, but it got delayed.\n- Man: Oh, so it's Friday?\n- Woman: No, it will be delivered on next Monday, so you will receive it then.\n- Man: I see. Next Monday. Understood.\n\nExplanation of Answer:\n- The woman states the computer was scheduled for Thursday (木曜日) but got delayed.\n- When the man asks if it will be Friday (金曜日), she replies: 'No, it will be delivered next Monday' (いいえ、来週の月曜日に届きます).\n- Therefore, the man will receive it next Monday. Choice 4 (来週の月曜日) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：会社で男の人と女の人が話しています。男の人はいつ新しいパソコンをもらいますか。\n・男の人：すみません、新しいパソコンはいつ届きますか。\n・女の人：あ、木曜日の予定でしたが、遅れてしまっています。\n・男の人：ええと、では金曜日ですか。\n・女の人：いいえ、来週の月曜日に届きますので、その日になります。\n・男の人：そうですか。来週の月曜日ですね。わかりました。\n\n【解説】\n・パソコンは当初「木曜日」の予定でしたが遅れており、男の人が「金曜日ですか」と聞くと、女の人は「いいえ、来週の月曜日に届きます」と回答しています。\n・したがって、新しいパソコンをもらう日は「来週の月曜日」です。"
        },
        script: [
            { speaker: "ナレーター", text: "11番。 会社で 男の人と 女の人が話しています。男の人は いつ 新しい パソコンを もらいますか。" },
            { speaker: "男の人", text: "すみません、新しい パソコンは いつ 届きますか。" },
            { speaker: "女の人", text: "あ、木曜日の 予定でしたが、遅れてしまっています。" },
            { speaker: "男の人", text: "ええと、では 金曜日ですか。" },
            { speaker: "女の人", text: "いいえ、来週の 月曜日に 届きますので、その日になります。" },
            { speaker: "男の人", text: "そうですか。来週の 月曜日ですね。わかりました。" }
        ]
    },
    {
        id: "n5_mock3_l_12", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_key_point", taskLabel: "ポイント理解",
        question: "12番。 駅で 男の人と 女の人が話しています。二人は どの 電車に 乗りますか。",
        choices: ["２時５分の普通電車", "２時１０分の急行電車", "２時２０分の普通電車", "２時３０分の急行電車"],
        answer: "２時１０分の急行電車",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_12.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: At a station, a man and a woman are talking. Which train will they ride?\n- Man: The next train to Shinjuku is the local train at 2:05.\n- Woman: Wait, there is also a rapid (express) train at 2:10.\n- Man: Which one arrives earlier?\n- Woman: The rapid train at 2:10 arrives earlier because it is fast.\n- Man: Okay, then let's wait for that one.\n- Woman: Yes, let's ride the 2:10 train.\n\nExplanation of Answer:\n- There are two choices: the local train at 2:05 (２時５分の普通電車) and the rapid/express train at 2:10 (２時１０分の急行電車).\n- The woman notes that the 2:10 rapid train arrives earlier. The man agrees to wait and ride that one ('じゃあ、それを待って乗りましょう').\n- Thus, they will ride the 2:10 express/rapid train. Choice 2 (２時１０分の急行電車) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：駅で男の人と女の人が話しています。二人はどの電車に乗りますか。\n・男の人：次の新宿行きの電車は、２時５分の普通電車だね。\n・女の人：ちょっと待って。２時１０分に急行電車もあるよ。\n・男の人：どっちが早く着く？\n・女の人：２時１０分の急行電車のほうが、速いから早く着くよ。\n・男の人：じゃあ、それを待って乗りましょう。\n・女の人：うん、２時１０分の電車に乗ろう。\n\n【解説】\n・２時５分の普通電車と、２時１０分の急行電車があります。\n・女の人が「２時１０分の急行電車のほうが早く着く」と話し、男の人もそれに同意して「待って乗ろう」と決定しています。\n・したがって、二人が乗る電車は「２時１０分の急行電車」です。"
        },
        script: [
            { speaker: "ナレーター", text: "12番。 駅で 男の人と 女の人が話しています。二人は どの 電車に 乗りますか。" },
            { speaker: "男の人", text: "次の 新宿行きの 電車は、２時 ５分の 普通電車だね。" },
            { speaker: "女の人", text: "ちょっと 待って。２時 １０分に 急行電車も あるよ。" },
            { speaker: "男の人", text: "どっちが 早く 着く？" },
            { speaker: "女の人", text: "２時 １０分の 急行電車の ほうが、速いから 早く 着くよ。" },
            { speaker: "男の人", text: "じゃあ、それを 待って 乗りましょう。" },
            { speaker: "女の人", text: "うん、２時 １０分の 電車に 乗ろう。" }
        ]
    },
    {
        id: "n5_mock3_l_13", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_key_point", taskLabel: "ポイント理解",
        question: "13番。 男の人と 女の人が話しています。男の人は どうして カメラを 買いませんでしたか。",
        choices: ["形がよくなかったから", "重すぎたから", "値段が高かったから", "店に在庫がなかったから"],
        answer: "値段が高かったから",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_13.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: A man and a woman are talking. Why didn't the man buy the camera?\n- Woman: Did you buy the camera you wanted yesterday?\n- Man: No, I didn't buy it.\n- Woman: Oh? Was the design or size not good?\n- Man: The design was very nice, and it was light and small. But the price was too high for my budget.\n- Woman: Ah, camera prices can be quite high indeed.\n- Man: Yes, so I gave up.\n\nExplanation of Answer:\n- The woman asks if the design or size was the problem ('形や大きさがよくなかったですか').\n- The man responds that the design was great, and it was small and light ('デザインはとてもよくて、軽くて小さかった').\n- However, he adds: 'But the price was too high' ('でも、値段がとても高かったんです').\n- Therefore, he didn't buy it because of the price. Choice 3 (値段が高かったから) is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：男の人と女の人が話しています。男の人はどうしてカメラを買いませんでしたか。\n・女の人：昨日、欲しかったカメラは買いましたか。\n・男の人：いいえ、買いませんでした。\n・女の人：え？ 形や大きさがよくなかったですか。\n・男の人：デザインはとてもよくて、軽くて小さかったんです。でも、値段がとても高かったんです。\n・女の人：あー、カメラは高いものが多いですからね。\n・男の人：ええ、だから諦めました。\n\n【解説】\n・男の人は、カメラのデザインやサイズ（軽くて小さい）は気に入っていましたが、「値段がとても高かった」ために購入を諦めたと説明しています。\n・したがって、買わなかった理由は「値段が高かったから」です。"
        },
        script: [
            { speaker: "ナレーター", text: "13番。 男の人と 女の人が話しています。男の人は どうして カメラを 買いませんでしたか。" },
            { speaker: "女の人", text: "昨日、欲しかった カメラは 買いましたか。" },
            { speaker: "男の人", text: "いいえ、買いませんでした。" },
            { speaker: "女の人", text: "え？ 形や 大きさが よくなかったですか。" },
            { speaker: "男の人", text: "デザインは とても よくて、軽くて 小さかったんです。でも、値段が とても 高かったんです。" },
            { speaker: "女の人", text: "あー、カメラは 高いものが 多いですからね。" },
            { speaker: "男の人", text: "ええ、だから 諦めました。" }
        ]
    },

    // ==========================================
    // 問題3: 発話表現 (Utterance Expression) — 5問
    // ==========================================
    {
        id: "n5_mock3_l_14", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_express", taskLabel: "発話表現",
        question: "14番。 友達が 重い 荷物を 持っています。手伝いたいです。何と言いますか。",
        image: "/assets/images/n5_mock3/n5_mock3_l_14.png",
        choices: ["「持ちましょうか。」", "「持ってください。」", "「持ちました。」"],
        answer: "「持ちましょうか。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_14.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: Your friend is carrying heavy luggage. You want to help. What do you say?\n- Choice 1: Shall I carry it for you? (持ちましょうか)\n- Choice 2: Please carry it. (持ってください - requesting them to carry, which is opposite)\n- Choice 3: I carried it. (持ちました - past action)\n\nExplanation of Answer:\n- To offer help politely, the volitional/offer pattern '〜ましょうか' is used. '持ちましょうか' (Shall I carry it?) is perfect. Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：友達が重い荷物を持っています。手伝いたいです。何と言いますか。\n・選択肢１：「持ちましょうか。」\n・選択肢２：「持ってください。」\n・選択肢３：「持ちました。」\n\n【解説】\n・相手の手助けを申し出る（オファーする）表現は「〜ましょうか」を用います。重い荷物を「持ちましょうか（Shall I carry it?）」と提案する選択肢１が適切です。\n・選択肢２は相手に持たせる依頼、選択肢３は「持った」という過去の動作報告になり不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "14番。 友達が 重い 荷物を 持っています。手伝いたいです。何と言いますか。" },
            { speaker: "ナレーター", text: "１番。 持ちましょうか。" },
            { speaker: "ナレーター", text: "２番。 持ってください。" },
            { speaker: "ナレーター", text: "３番。 持ちました。" }
        ]
    },
    {
        id: "n5_mock3_l_15", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_express", taskLabel: "発話表現",
        question: "15番。 レストランで 注文を したいです。店の人を 呼ぶとき、何と言いますか。",
        image: "/assets/images/n5_mock3/n5_mock3_l_15.png",
        choices: ["「ごちそうさまでした。」", "「すみません。」", "「いらっしゃいませ。」"],
        answer: "「すみません。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_15.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: You want to order at a restaurant. What do you say when calling the staff?\n- Choice 1: Thank you for the meal. (ごちそうさまでした)\n- Choice 2: Excuse me. (すみません)\n- Choice 3: Welcome. (いらっしゃいませ - said by staff to customers)\n\nExplanation of Answer:\n- When calling someone (like a waiter) to grab their attention, 'すみません' (Excuse me) is the universal polite expression. Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：レストランで注文をしたいです。店の人を呼ぶとき、何と言いますか。\n・選択肢１：「ごちそうさまでした。」\n・選択肢２：「すみません。」\n・選択肢３：「いらっしゃいませ。」\n\n【解説】\n・レストランの店員を呼ぶ呼びかけは「すみません（Excuse me）」が適切です。\n・選択肢１は食後の挨拶、選択肢３は店側が客を迎える挨拶のため不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "15番。 レストランで 注文を したいです。店の人を 呼ぶとき、何と言いますか。" },
            { speaker: "ナレーター", text: "１番。 ごちそうさまでした。" },
            { speaker: "ナレーター", text: "２番。 すみません。" },
            { speaker: "ナレーター", text: "３番。 いらっしゃいませ。" }
        ]
    },
    {
        id: "n5_mock3_l_16", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_express", taskLabel: "発話表現",
        question: "16番。 朝、学校で 先生に 会いました。何と言いますか。",
        image: "/assets/images/n5_mock3/n5_mock3_l_16.png",
        choices: ["「さようなら。」", "「こんにちは。」", "「おはようございます。」"],
        answer: "「おはようございます。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_16.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: In the morning, you met your teacher at school. What do you say?\n- Choice 1: Goodbye. (さようなら)\n- Choice 2: Hello / Good afternoon. (こんにちは)\n- Choice 3: Good morning. (おはようございます)\n\nExplanation of Answer:\n- The appropriate polite morning greeting is 'おはようございます' (Good morning). Choice 3 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：朝、学校で先生に会いました。何と言いますか。\n・選択肢１：「さようなら。」\n・選択肢２：「こんにちは。」\n・選択肢３：「おはようございます。」\n\n【解説】\n・朝、先生に会った際の適切な挨拶は「おはようございます（Good morning）」です。\n・選択肢１は別れ際、選択肢２は日中の挨拶なので不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "16番。 朝、学校で 先生に 会いました。何と言いますか。" },
            { speaker: "ナレーター", text: "１番。 さようなら。" },
            { speaker: "ナレーター", text: "２番。 こんにちは。" },
            { speaker: "ナレーター", text: "３番。 おはようございます。" }
        ]
    },
    {
        id: "n5_mock3_l_17", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_express", taskLabel: "発話表現",
        question: "17番。 友達の 家へ 遊びに 行きました。部屋に 入るとき、何と言いますか。",
        image: "/assets/images/n5_mock3/n5_mock3_l_17.png",
        choices: ["「お邪魔します。」", "「いただきます。」", "「いってらっしゃい。」"],
        answer: "「お邪魔します。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_17.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: You went to your friend's house to play. What do you say when entering the room?\n- Choice 1: Excuse me for intruding / Excuse me. (お邪魔します)\n- Choice 2: Thank you for the food. (いただきます)\n- Choice 3: Take care / Goodbye. (いってらっしゃい - said to someone leaving home)\n\nExplanation of Answer:\n- When entering someone's home/room, it is customary and polite to say 'お邪魔します' (ojamashimasu - literally 'I will intrude/disturb'). Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：友達の家へ遊びに行きました。部屋に入るとき、何と言いますか。\n・選択肢１：「お邪魔します。」\n・選択肢２：「いただきます。」\n・選択肢３：「いってらっしゃい。」\n\n【解説】\n・他人の家や部屋に入る際の定番の挨拶は「お邪魔（じゃま）します」です。\n・選択肢２は食事を始める際の挨拶、選択肢３は出かける人への送り出しの挨拶なので不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "17番。 友達の 家へ 遊びに 行きました。部屋に 入るとき、何と言いますか。" },
            { speaker: "ナレーター", text: "１番。 お邪魔します。" },
            { speaker: "ナレーター", text: "２番。 いただきます。" },
            { speaker: "ナレーター", text: "３番。 いってらっしゃい。" }
        ]
    },
    {
        id: "n5_mock3_l_18", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_express", taskLabel: "発話表現",
        question: "18番。 友達に 鉛筆を 借りたいです。何と言いますか。",
        image: "/assets/images/n5_mock3/n5_mock3_l_18.png",
        choices: ["「鉛筆、貸してください。」", "「鉛筆、借りてください。」", "「鉛筆、あげますね。」"],
        answer: "「鉛筆、貸してください。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_18.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: You want to borrow a pencil from your friend. What do you say?\n- Choice 1: Please lend me a pencil. (鉛筆、貸してください)\n- Choice 2: Please borrow a pencil. (鉛筆、借りてください - requesting them to borrow)\n- Choice 3: I will give you a pencil. (鉛筆、あげますね - offering to give)\n\nExplanation of Answer:\n- To borrow (借りる) a pencil, you ask the other person to lend (貸す) it. The correct request is '貸してください' (Please lend it to me). Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：友達に鉛筆を借りたいです。何と言いますか。\n・選択肢１：「鉛筆、貸してください。」\n・選択肢２：「鉛筆、借りてください。」\n・選択肢３：「鉛筆、あげますね。」\n\n【解説】\n・自分が「借りる（borrow）」ためには、相手に「貸す（lend）」ことを依頼するため、「貸してください」と言います。選択肢１が正解です。\n・選択肢２は相手に借りるよう促す表現、選択肢３は自分が鉛筆を与えるオファーのため不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "18番。 友達に 鉛筆を 借りたいです。何と言いますか。" },
            { speaker: "ナレーター", text: "１番。 鉛筆、貸してください。" },
            { speaker: "ナレーター", text: "２番。 鉛筆、借りてください。" },
            { speaker: "ナレーター", text: "３番。 鉛筆、あげますね。" }
        ]
    },

    // ==========================================
    // 問題4: 即時応答 (Quick Response) — 6問
    // ==========================================
    {
        id: "n5_mock3_l_19", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_reply", taskLabel: "即時応答",
        question: "19番。 今日は いい 天気ですね。",
        choices: [
            "「そうですね。気持ちがいいです。」",
            "「いいえ、雨が降っています。」",
            "「はい、昨日でした。」"
        ],
        answer: "「そうですね。気持ちがいいです。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_19.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: 19. It's nice weather today, isn't it?\n- Choice 1: Yes, it is. It feels great. (そうですね。気持ちがいいです)\n- Choice 2: No, it is raining. (いいえ、雨が降っています - contradicting the factual statement naturally made as agreement)\n- Choice 3: Yes, it was yesterday. (はい、昨日でした)\n\nExplanation of Answer:\n- When someone says 'It's nice weather today', a friendly agreement like 'そうですね。気持ちがいいです' is the most natural social response. Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：19番。 今日は いい 天気ですね。\n・選択肢１：「そうですね。気持ちがいいです。」\n・選択肢２：「いいえ、雨が降っています。」\n・選択肢３：「はい、昨日でした。」\n\n【解説】\n・「いい天気ですね」という天気の話題への自然な同意・応答は「そうですね。気持ちがいいです」となります。選択肢１が正解です。\n・他の選択肢は、会話の噛み合わせとして不自然です。"
        },
        script: [
            { speaker: "ナレーター", text: "19番。 今日は いい 天気ですね。" },
            { speaker: "ナレーター", text: "１番。 そうですね。気持ちがいいです。" },
            { speaker: "ナレーター", text: "２番。 いいえ、雨が降っています。" },
            { speaker: "ナレーター", text: "３番。 はい、昨日でした。" }
        ]
    },
    {
        id: "n5_mock3_l_20", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_reply", taskLabel: "即時応答",
        question: "20番。 その 本、 おもしろいですか。",
        choices: [
            "「いいえ、難しくないです。」",
            "「はい、とてもおもしろいですよ。」",
            "「本屋で買いました。」"
        ],
        answer: "「はい、とてもおもしろいですよ。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_20.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: 20. Is that book interesting?\n- Choice 1: No, it's not difficult. (いいえ、難しくないです - doesn't answer 'interesting' directly)\n- Choice 2: Yes, it's very interesting. (はい、とてもおもしろいですよ)\n- Choice 3: I bought it at the bookstore. (本屋で買いました - answers where, not how it is)\n\nExplanation of Answer:\n- The question asks 'Is it interesting?' (おもしろいですか). The direct and correct reply is Choice 2.",
            ja: "【スクリプトの翻訳】\n・ナレーター：20番。 その 本、 おもしろいですか。\n・選択肢１：「いいえ、難しくないです。」\n・選択肢２：「はい、とてもおもしろいですよ。」\n・選択肢３：「本屋で買いました。」\n\n【解説】\n・「おもしろいですか」という質問に対し、直接感想を述べる「はい、とてもおもしろいですよ」が正解です。選択肢２が適切です。\n・選択肢１は難易度の否定、選択肢３は購入場所の報告なので不適切です。"
        },
        script: [
            { speaker: "ナレーター", text: "20番。 その 本、 おもしろいですか。" },
            { speaker: "ナレーター", text: "１番。 いいえ、難しくないです。" },
            { speaker: "ナレーター", text: "２番。 はい、とてもおもしろいですよ。" },
            { speaker: "ナレーター", text: "３番。 本屋で買いました。" }
        ]
    },
    {
        id: "n5_mock3_l_21", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_reply", taskLabel: "即時応答",
        question: "21番。 日曜日は いつも 何を しますか。",
        choices: [
            "「昨日しました。」",
            "「掃除や 本の 読書を します。」",
            "「来週 行くつもりです。」"
        ],
        answer: "「掃除や 本の 読書を します。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_21.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: 21. What do you always do on Sundays?\n- Choice 1: I did it yesterday. (昨日しました)\n- Choice 2: I do cleaning and reading. (掃除や 本の 読書を します - literally 'I do cleaning and book-reading')\n- Choice 3: I plan to go next week. (来週 行くつもりです)\n\nExplanation of Answer:\n- The question asks about habitual Sunday activities (いつも何をしますか). Informing them of activities like cleaning and reading (掃除や読書をします) is correct. Choice 2 is the best fit.",
            ja: "【スクリプトの翻訳】\n・ナレーター：21番。 日曜日は いつも 何を しますか。\n・選択肢１：「昨日しました。」\n・選択肢２：「掃除や 本の 読書を します。」\n・選択肢３：「来週 行くつもりです。」\n\n【解説】\n・日曜日に行う習慣的な活動（いつも何をしますか）を尋ねているため、「掃除や本の読書をします」と行動を列挙して答える選択肢２が適切です。\n・他の選択肢は単発の時制（過去や未来の予定）について語っており不自然です。"
        },
        script: [
            { speaker: "ナレーター", text: "21番。 日曜日は いつも 何を しますか。" },
            { speaker: "ナレーター", text: "１番。 昨日しました。" },
            { speaker: "ナレーター", text: "２番。 掃除や 本の 読書を します。" },
            { speaker: "ナレーター", text: "３番。 来週 行くつもりです。" }
        ]
    },
    {
        id: "n5_mock3_l_22", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_reply", taskLabel: "即時応答",
        question: "22番。 もう 昼ご飯を 食べましたか。",
        choices: [
            "「はい、食べません。」",
            "「いいえ、これから食べます。」",
            "「とてもおいしかったです。」"
        ],
        answer: "「いいえ、これから食べます。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_22.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: 22. Have you already eaten lunch?\n- Choice 1: Yes, I will not eat. (はい、食べません - grammatically contradictory)\n- Choice 2: No, I am going to eat now. (いいえ、これから食べます)\n- Choice 3: It was very delicious. (とてもおいしかったです - answers a taste question, not whether you ate yet)\n\nExplanation of Answer:\n- The question asks if you have *already* eaten (もう〜ましたか). The natural answer for not having eaten yet is 'いいえ、これから食べます' (No, I will eat now). Choice 2 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：22番。 もう 昼ご飯を 食べましたか。\n・選択肢１：「はい、食べません。」\n・選択肢２：「いいえ、これから食べます。」\n・選択肢３：「とてもおいしかったです。」\n\n【解説】\n・「もう昼ご飯を食べましたか」という完了の有無の問いに対して、まだ食べていないことを示す「いいえ、これから食べます」が最も自然です。選択肢２が正解です。\n・選択肢１は「はい」と「食べません」が矛盾し、選択肢３は食事の感想なので噛み合いません。"
        },
        script: [
            { speaker: "ナレーター", text: "22番。 もう 昼ご飯を 食べましたか。" },
            { speaker: "ナレーター", text: "１番. はい、食べません。" },
            { speaker: "ナレーター", text: "２番。 いいえ、これから食べます。" },
            { speaker: "ナレーター", text: "３番。 とてもおいしかったです。" }
        ]
    },
    {
        id: "n5_mock3_l_23", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_reply", taskLabel: "即時応答",
        question: "23番。 日本語の 勉強は どうですか。",
        choices: [
            "「難しいですが、おもしろいです。」",
            "「はい、そうです。」",
            "「学校で勉強します。」"
        ],
        answer: "「難しいですが、おもしろいです。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_23.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: 23. How is your Japanese study?\n- Choice 1: It is difficult, but interesting. (難しいですが、おもしろいです)\n- Choice 2: Yes, that's right. (はい、そうです - doesn't fit 'how' open question)\n- Choice 3: I study at school. (学校で勉強します - answers where, not how it is)\n\nExplanation of Answer:\n- The question asks 'how' (どうですか). Answering with qualitative adjectives like '難しいですが、おもしろいです' (It's difficult but fun) is correct. Choice 1 is correct.",
            ja: "【スクリプトの翻訳】\n・ナレーター：23番。 日本語の 勉強は どうですか。\n・選択肢１：「難しいですが、おもしろいです。」\n・選択肢２：「はい、そうです。」\n・選択肢３：「学校で勉強します。」\n\n【解説】\n・「どうですか（How is it?）」と印象や状態を聞かれているため、「難しいですが、おもしろいです」と感想を述べる選択肢１が適切です。\n・他の選択肢は、Yes/Noの返答や場所の回答なので不自然です。"
        },
        script: [
            { speaker: "ナレーター", text: "23番。 日本語の 勉強は どうですか。" },
            { speaker: "ナレーター", text: "１番。 難しいですが、おもしろいです。" },
            { speaker: "ナレーター", text: "２番。 はい、そうです。" },
            { speaker: "ナレーター", text: "３番。 学校で勉強します。" }
        ]
    },
    {
        id: "n5_mock3_l_24", examSection: "LISTENING", examMode: "LISTENING",
        type: "listening_reply", taskLabel: "即時応答",
        question: "24番。 すみません、駅へ 行く バスは どれですか。",
        choices: [
            "「はい、行きますよ。」",
            "「あの赤い バスですよ。」",
            "「３時に来ます。」"
        ],
        answer: "「あの赤い バスですよ。」",
        audioFile: "/assets/audio/n5_mock3/n5_mock3_l_24.mp3",
        explanation: {
            en: "Translation of Script:\n- Narrator: 24. Excuse me, which is the bus that goes to the station?\n- Choice 1: Yes, I will go. (はい、行きますよ)\n- Choice 2: It's that red bus over there. (あの赤い バスですよ)\n- Choice 3: It will come at 3:00. (３時に来ます - answers when, not which)\n\nExplanation of Answer:\n- The question asks 'which one' (どれですか). The direct response identifying the bus is Choice 2 ('あの赤いバスですよ').",
            ja: "【スクリプトの翻訳】\n・ナレーター：24番。 すみません、駅へ 行く バスは どれですか。\n・選択肢１：「はい、行きますよ。」\n・選択肢２：「あの赤い バスですよ。」\n・選択肢３：「３時に来ます。」\n\n【解説】\n・「どれですか（Which one?）」と聞かれているため、特定のバスを指し示す「あの赤いバスですよ」という回答が最も適しています。選択肢２が正解です。\n・他の選択肢は意思表明や時間の返答なので不自然です。"
        },
        script: [
            { speaker: "ナレーター", text: "24番。 すみません、駅へ 行く バスは どれですか。" },
            { speaker: "ナレーター", text: "１番。 はい、行きますよ。" },
            { speaker: "ナレーター", text: "２番。 あの赤い バスですよ。" },
            { speaker: "ナレーター", text: "３番。 ３時に来ます。" }
        ]
    }
];
