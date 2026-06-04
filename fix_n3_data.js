const fs = require('fs');
let content = fs.readFileSync('frontend/src/data/questions_n3_grammar_v2.js', 'utf8');
const searchString = '// --- 5. 状態の変化前 vs はっきりした期間：「温かい【うちに】食べる」の絶対的縛り ---';
const endString = '    // --- 7. さらならる付加 VS マイナスの原因 ---';
const startIndex = content.indexOf(searchString);
const endIndex = content.indexOf(endString);
if (startIndex !== -1 && endIndex !== -1) {
    const fixed = `// --- 5. 状態の変化前 vs はっきりした期間：「温かい【うちに】食べる」の絶対的縛り ---
    {
        id: "n3_g2_005",
        type: "grammar_adaptive",
        baseGrammar: "〜うちに / 〜間に",
        scenarioCategory: "dining_hospitality",
        audioKey: "voice_n3_g2_005",
        japanese: "せっかく作(つく)ってくれた料(りょう)理(り)だから、温(あたた)かい（　　　）食(た)べましょう。",
        english: "Since they took the trouble to cook for us, let's eat it while it's still warm.",
        options: ["うちに", "間に", "からには", "おかげで"],
        correct: "うちに",
        distractors: {
            "間に": { nuanceExplanation: "💡 '〜間に' is generally used with clear timeframes (from 1:00 to 2:00) or actions with a defined start and end. When talking about states that will change naturally (like food getting cold), '〜うちに' is the standard phrase!" }
        }
    },

    // --- 6. 毎回の習慣か、ついでか：「出張の【たびに】」 ---
    {
        id: "n3_g2_006",
        type: "grammar_adaptive",
        baseGrammar: "〜たびに / 〜ついでに",
        scenarioCategory: "family_habits",
        audioKey: "voice_n3_g2_006",
        japanese: "主(しゅ)人(じん)は出(しゅっ)張(ちょう)に行(い)く（　　　）必(かなら)ずお土(みやげ)を買(か)ってきてくれる。",
        english: "Every time my husband goes on a business trip, he always brings back a souvenir without fail.",
        options: ["たびに", "ついでに", "途中で", "どころか"],
        correct: "たびに",
        distractors: {
            "ついでに": {
                nuanceExplanation: "💡 Good guess! '〜ついでに' means doing a secondary action on the side. But because of '必ず' (always/without fail), we want to emphasize 'every single time this happens'. Therefore, '〜たびに' is the perfect fit!",
                followUpQuestion: {
                    id: "n3_g2_006_followup_tsuiden",
                    type: "grammar_recovery",
                    japanese: "コンビニへ振(ふ)り込(こ)みに行(い)く（　　　）、お昼(ひる)のお弁(べん)当(とう)も買(か)っておこう。",
                    english: "While I'm going to the convenience store to make a payment, I'll buy a bento for lunch as well.",
                    options: ["ついでに", "たびに", "途中で", "どころか"],
                    correct: "ついでに",
                    distractors: { "たびに": { nuanceExplanation: "💡 If you say 'たびに', it sounds like every single time you go to pay a bill, you are forced to buy a bento by law! haha This is just doing two chores at once, so 'ついでに' is correct." } }
                }
            },
            "途中で": { nuanceExplanation: "💡 '途中で' just means 'on the way'. It completely misses the emphasis on 'always actively bringing back a souvenir' as a recurring habit." },
            "どころか": { nuanceExplanation: "💡 '〜どころか' means 'Far from it...'. It would mean he doesn't even go on business trips at all!" }
        }
    },

`;
    content = content.substring(0, startIndex) + fixed + content.substring(endIndex);
    fs.writeFileSync('frontend/src/data/questions_n3_grammar_v2.js', content, 'utf8');
    console.log('Fixed');
} else {
    console.log('Not found: ' + startIndex + ', ' + endIndex);
}
