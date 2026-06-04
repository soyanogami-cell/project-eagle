const cleanExpText = (text) => {
    if (!text) return '';
    let clean = text.replace(/The correct (option|choice|answer) is\s+['"].+?['"]\.?\s*/gi, '');
    clean = clean.replace(/The correct (option|choice|answer) is\s+[\d\w]+\s+of\s+['"].+?['"]\.?\s*/gi, '');
    clean = clean.replace(/The correct (option|choice|answer) is\s+[\d\w]+\s+['"].+?['"]\.?\s*/gi, '');
    clean = clean.replace(/正しい(選択肢|オプション|答え)は\s*[\dの]*?\s*[「『].+?[」』]です。?\s*/g, '');
    clean = clean.replace(/正しい(選択肢|オプション|答え)は\s*\d+\s*です。?\s*/g, '');
    return clean;
};

const testCases = [
    {
        input: "The correct option is '拝見しました'. 「拝見する」は「見る」の謙譲語で、自分の...",
        expected: "「拝見する」は「見る」の謙譲語で、自分の..."
    },
    {
        input: "正しい選択肢は「拝見しました」です。これは「見る」の謙譲語で、自分の...",
        expected: "これは「見る」の謙譲語で、自分の..."
    },
    {
        input: "正しい選択肢は 2 の「いいね！そうしよう。」です。これは、ランチに...",
        expected: "これは、ランチに..."
    },
    {
        input: "The correct choice is 'くださった'. This splendid ballpoint pen...",
        expected: "This splendid ballpoint pen..."
    },
    {
        input: "正しい選択肢は 1 です。すみません、今日はちょっと用事があって...",
        expected: "すみません、今日はちょっと用事があって..."
    }
];

let allPassed = true;
testCases.forEach((tc, idx) => {
    const output = cleanExpText(tc.input);
    if (output === tc.expected) {
        console.log(`✅ Test Case ${idx + 1} Passed`);
    } else {
        console.log(`❌ Test Case ${idx + 1} Failed!`);
        console.log(`   Input:    "${tc.input}"`);
        console.log(`   Expected: "${tc.expected}"`);
        console.log(`   Got:      "${output}"`);
        allPassed = false;
    }
});

process.exit(allPassed ? 0 : 1);
