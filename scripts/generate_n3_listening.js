const fs = require('fs');

// --- Helper Functions ---
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

// --- Data Templates ---

// Template 1: Business - Action to take immediately (課題理解)
const generateBusinessImmediateAction = (id) => {
    const tasks = [
        { item: "会議の資料のコピー", distractor1: "お茶の準備", distractor2: "プロジェクターの準備", distractor3: "机を並べる", actionCorrect: "資料をコピーする", actionDist1: "お茶を入れる", actionDist2: "プロジェクターを用意する", actionDist3: "机を並べる", talk: "プロジェクターは後で私がやりますから、まず資料をお願いします。お茶はもう田中さんがやってくれました。" },
        { item: "部長への連絡", distractor1: "お客様へのメール", distractor2: "新幹線の予約", distractor3: "ホテルの予約", actionCorrect: "部長に連絡する", actionDist1: "お客様にメールする", actionDist2: "新幹線を予約する", actionDist3: "ホテルを予約する", talk: "メールはさっき終わらせたから、先に部長にスケジュールの変更を伝えてくれない？新幹線とホテルは私がやっておくから。" },
        { item: "見積書を直す", distractor1: "契約書を印刷する", distractor2: "請求書を送る", distractor3: "商品を確認する", actionCorrect: "見積書を直す", actionDist1: "契約書を印刷する", actionDist2: "請求書を送る", actionDist3: "商品を確認する", talk: "請求書はもう送ってあるわ。見積書の数字が間違っていたから、書き直してもらえる？契約書の印刷はそのあとで大丈夫だから。" }
    ];
    const task = getRandom(tasks);
    const options = shuffle([task.actionCorrect, task.actionDist1, task.actionDist2, task.actionDist3]);
    
    return {
        id: id,
        type: "listening", category: "jlpt_n3", subCategory: "listening", audioUrl: `/assets/audio/${id}.mp3`,
        question: "男の人はこの後、まず何をしなければなりませんか。",
        script: [
            { speaker: "女", text: "山田くん、今ちょっといい？" },
            { speaker: "男", text: "はい、何でしょうか。今、午後の仕事の準備をしようと思っていたところです。" },
            { speaker: "女", text: "ごめんなさいね。急ぎでお願いしたいことがあるの。" + task.talk },
            { speaker: "男", text: "わかりました。すぐやります。" }
        ],
        options: options,
        correctAnswer: task.actionCorrect,
        hint_keyword: "まず〜をお願いします",
        explanation: "女性からの指示です。他のタスク（すでに終わっているもの、後でいいもの、他の人がやるもの）とダミーが混ざっていますが、「まずこれをやって」と指定された事柄を選びます。"
    };
};

// Template 2: Daily Life - Rules and Restrictions (ポイント理解)
const generateGarbageRule = (id) => {
    const rules = [
        { day: "火曜日", type: "燃えるゴミ", distractor1: "燃えないゴミ", distractor2: "ビン・缶", distractor3: "ペットボトル", correctOption: "火曜日の朝に出す", dist1: "火曜日の夜に出す", dist2: "水曜日の朝に出す", dist3: "月曜日の夜に出す", talk: "燃えるゴミは火曜日と金曜日の朝8時までに出してください。夜のうちに出すとカラスが来るので、前日の夜には絶対に出さないでくださいね。" },
        { day: "水曜日", type: "ペットボトル", distractor1: "燃えるゴミ", distractor2: "燃えないゴミ", distractor3: "段ボール", correctOption: "キャップをとって水曜日に出す", dist1: "キャップをつけたまま水曜日に出す", dist2: "キャップをとって木曜日に出す", dist3: "袋に入れずにそのまま出す", talk: "ペットボトルは水曜日の回収になります。必ずキャップを外して、中を軽く水で洗ってから、透明な袋に入れて出してください。キャップは燃えるゴミになります。" },
        { day: "月曜日", type: "段ボール", distractor1: "新聞紙", distractor2: "雑誌", distractor3: "燃えるゴミ", correctOption: "紐でしばって月曜日に出す", dist1: "袋に入れて月曜日に出す", dist2: "紐でしばって火曜日に出す", dist3: "箱のまま月曜日に出す", talk: "段ボールなどの古紙は月曜日にお願いします。箱のままではなく、必ず平らにして、紐でしっかり縛って出してください。袋には入れないでくださいね。" }
    ];
    const rule = getRandom(rules);
    const options = shuffle([rule.correctOption, rule.dist1, rule.dist2, rule.dist3]);

    return {
        id: id,
        type: "listening", category: "jlpt_n3", subCategory: "listening", audioUrl: `/assets/audio/${id}.mp3`,
        question: `男の人は${rule.type}をどのように出さなければなりませんか。`,
        script: [
            { speaker: "男", text: "すみません、引っ越してきたばかりでゴミの出し方がよくわからないんですが…。" },
            { speaker: "女", text: "ああ、このアパートのゴミの出し方ですね。" + rule.talk },
            { speaker: "男", text: "わかりました。気をつけます。" }
        ],
        options: options,
        correctAnswer: rule.correctOption,
        hint_keyword: rule.type + "は〜してください",
        explanation: "ゴミの出し方のルールを聞き取る問題です。曜日や時間、事前の処理（縛る、キャップを取るなど）の条件を正確に聞き取る必要があります。"
    };
};

// Template 3: Hospital - Medicine Instructions
const generateHospitalInstruction = (id) => {
    const meds = [
        { timing: "食後", amount: "1錠", distTiming1: "食前", distTiming2: "寝る前", correctOption: "ご飯の後に1錠飲む", dist1: "ご飯の前に1錠飲む", dist2: "ご飯の後に2錠飲む", dist3: "寝る前に1錠飲む", talk: "この薬は胃に負担がかかるので、必ず何か食べた後に1回1錠飲んでください。空腹の時に飲むと胃が痛くなることがありますので気をつけてください。" },
        { timing: "食前", amount: "2錠", distTiming1: "食後", distTiming2: "痛い時", correctOption: "ご飯の前に2錠飲む", dist1: "ご飯の後に2錠飲む", dist2: "痛い時に2錠飲む", dist3: "ご飯の前に1錠飲む", talk: "こちらの漢方薬は、食事の30分くらい前、お腹に何もない時に飲んでください。1回に2錠です。食後だと効果が薄れてしまいます。" },
        { timing: "痛い時", amount: "1錠", distTiming1: "食後", distTiming2: "寝る前", correctOption: "痛みがひどい時に1錠飲む", dist1: "毎食後に1錠飲む", dist2: "痛い時に2錠飲む", dist3: "寝る前に必ず1錠飲む", talk: "痛み止めも出しておきますね。これは熱がある時や、痛みが我慢できない時だけ飲んでください。1回1錠です。痛くない時は飲まなくていいですよ。" }
    ];
    const med = getRandom(meds);
    const options = shuffle([med.correctOption, med.dist1, med.dist2, med.dist3]);

    return {
        id: id,
        type: "listening", category: "jlpt_n3", subCategory: "listening", audioUrl: `/assets/audio/${id}.mp3`,
        question: "男の人は薬をどのように飲まなければなりませんか。",
        script: [
            { speaker: "医者", text: "風邪の症状ですね。いくつかお薬を出しておきます。" },
            { speaker: "男", text: "はい、お願いします。飲み方を教えていただけますか。" },
            { speaker: "医者", text: "はい。" + med.talk + " もし熱が下がったら、もう飲まなくても大丈夫ですよ。" },
            { speaker: "男", text: "わかりました。ありがとうございます。" }
        ],
        options: options,
        correctAnswer: med.correctOption,
        hint_keyword: med.timing + "に" + med.amount,
        explanation: "病院での薬の処方時の注意点を聞き取る問題です。飲むタイミング（食前・食後・頓服）と飲む量（1錠・2錠など）の組み合わせを惑わす内容になっています。"
    };
};

// Template 4: Friends - Changing Plans
const generatePlanChange = (id) => {
    const plans = [
        { reason: "台風が来ているから", oldPlan: "海でバーベキュー", newPlan: "家で映画を見る", dist1: "ショッピングモールに行く", dist2: "予定通りに海に行く", correctOption: "家で映画を見る", talk: "今週末の海でのバーベキューだけど、台風が近づいてるみたいなんだよね。だからバーベキューは中止にして、うちでDVDでも見ない？ショッピングモールも考えたんだけど、人が多そうだからやめよう。" },
        { reason: "行きたいお店が休みだから", oldPlan: "新しいレストランに行く", newPlan: "駅前のカフェに行く", dist1: "映画を見る", dist2: "別のレストランを探す", correctOption: "駅前のカフェに行く", talk: "明日行く約束してた新しいイタリアンのレストランなんだけど、ネットで見たら明日定休日だったの。ごめんね。だから、代わりに駅前のオシャレなカフェに行かない？映画もいいかと思ったけど、ゆっくり話したいしね。" },
        { reason: "風邪をひいたから", oldPlan: "山登りに行く", newPlan: "来週に延期する", dist1: "一人で行く", dist2: "家でゲームをする", correctOption: "来週に延期する", talk: "ごめん、昨日から熱が出て風邪ひいちゃったみたい。明日の山登り、本当に申し訳ないんだけど来週に延期してもいいかな？家で休めば治ると思うから。本当にごめんね。" }
    ];
    const plan = getRandom(plans);
    const options = shuffle([plan.correctOption, plan.oldPlan, plan.dist1, plan.dist2]);

    return {
        id: id,
        type: "listening", category: "jlpt_n3", subCategory: "listening", audioUrl: `/assets/audio/${id}.mp3`,
        question: "二人は明日（今週末）、何をしますか。",
        script: [
            { speaker: "女", text: "もしもし、今大丈夫？明日の予定のことなんだけど。" },
            { speaker: "男", text: "うん、大丈夫だよ。どうしたの？" },
            { speaker: "女", text: plan.talk },
            { speaker: "男", text: "そうなんだ。わかった、じゃあそうしよう。楽しみにしてるね。" }
        ],
        options: options,
        correctAnswer: plan.correctOption,
        hint_keyword: "中止にして〜しない？",
        explanation: "友達同士の予定変更を聞き取る問題です。「当初の予定」「変更の理由」「新しい予定」「他のボツになった案」が会話に含まれているため、最終的に「どうすることになったか」を特定します。"
    };
};

// Template 5: School - Assignment Instructions
const generateSchoolAssignment = (id) => {
    const assignments = [
        { topic: "日本の歴史", target: "来週の金曜日", oldTarget: "今週末", dist1: "明日の授業", dist2: "来月末", correctOption: "来週の金曜日までに提出する", actionDist1: "今週末に提出する", actionDist2: "明日の授業で提出する", actionDist3: "来月末までに提出する", talk: "日本の歴史についてのレポートですが、締め切りを変更します。もともとは今週末までと言っていましたが、資料を調べるのにもう少し時間が欲しいという意見が多かったので、来週の金曜日にのばします。皆さんの机の上に置かないで、必ず直接私の研究室まで持ってきてください。" },
        { topic: "環境問題", target: "メールで送る", oldTarget: "紙で印刷する", dist1: "USBに入れて渡す", dist2: "教室に置く", correctOption: "メールで送る", actionDist1: "紙に印刷して提出する", actionDist2: "USBに入れて渡す", actionDist3: "教室の机に置く", talk: "環境問題のレポートの提出方法について連絡です。いつもは紙に印刷して授業の終わりに集めていますが、今回はペーパーレスにするため、すべてメールの添付ファイルで送ってください。USBメモリでの提出は受け付けません。" },
        { topic: "経済学", target: "グループで1つ", oldTarget: "一人で1つ", dist1: "一人で2つ", dist2: "グループで2つ", correctOption: "グループで1つ提出する", actionDist1: "一人ずつ提出する", actionDist2: "一人で2つ提出する", actionDist3: "グループで2つ提出する", talk: "経済学の最終課題についてですが、一人ずつ書くのではなく、4人のグループのメンバーで話し合って、グループごとに1つのレポートにまとめて提出してください。" }
    ];
    const assign = getRandom(assignments);
    const options = shuffle([assign.correctOption, assign.actionDist1, assign.actionDist2, assign.actionDist3]);

    return {
        id: id,
        type: "listening", category: "jlpt_n3", subCategory: "listening", audioUrl: `/assets/audio/${id}.mp3`,
        question: "学生はレポートをどのように提出しなければなりませんか。",
        script: [
            { speaker: "先生", text: "授業を終わる前に、みなさんにレポートについての連絡があります。" },
            { speaker: "先生", text: assign.talk + " わからないことがあったら、授業の後に質問に来てください。それでは今日はここまでにします。" }
        ],
        options: options,
        correctAnswer: assign.correctOption,
        hint_keyword: "〜に変更します / いつもは〜ですが",
        explanation: "学校での指示の変更や提出条件の指定を聞き取る問題です。以前のルールや他の方法に関する情報が含まれ、最終的にどの方法で提出しなければならないかが問われます。"
    };
};

const generators = [
    generateBusinessImmediateAction,
    generateGarbageRule,
    generateHospitalInstruction,
    generatePlanChange,
    generateSchoolAssignment
];

const generateArray = (num, prefix) => {
    let result = [];
    for (let i = 0; i < num; i++) {
        const generator = getRandom(generators);
        const q = generator(`${prefix}_${(i+1).toString().padStart(3, '0')}`);
        // Ensure options are unique in case shuffle produced identical array? 
        // Our shuffle works dynamically.
        result.push(q);
    }
    return result;
};

const n3_vol1 = generateArray(100, "n3_l_v1");
const n3_vol2 = generateArray(100, "n3_l_v2");

const fileContent = `// JLPT N3 Listening Completely Rebuilt Data
// Handcrafted equivalent logical generations for N3 standard testing.

export const n3_listening_1 = ${JSON.stringify(n3_vol1, null, 4)};

export const n3_listening_2 = ${JSON.stringify(n3_vol2, null, 4)};
`;

fs.writeFileSync('frontend/src/data/questions_n3_listening.js', fileContent);
console.log('Successfully generated questions_n3_listening.js');
