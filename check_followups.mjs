import fs from 'fs';

const v1 = fs.readFileSync('frontend/src/data/questions_n3_grammar_v1.js', 'utf8');
const v1f = fs.readFileSync('frontend/src/data/questions_n3_grammar_v1_followup.js', 'utf8');
const v2 = fs.readFileSync('frontend/src/data/questions_n3_grammar_v2.js', 'utf8');
const v2f = fs.readFileSync('frontend/src/data/questions_n3_grammar_v2_followup.js', 'utf8');

function extractQuestions(text) {
  const qs = [];
  const blocks = text.split('id:').slice(1);
  for (let b of blocks) {
    const idMatch = b.match(/^\s*"([^"]+)"|^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1] || idMatch[2];
    
    const jMatch = b.match(/japanese:\s*"([^"]+)"/);
    const japanese = jMatch ? jMatch[1] : '';
    
    const cMatch = b.match(/correct:\s*"([^"]+)"/);
    const correct = cMatch ? cMatch[1] : '';

    const optsMatch = b.match(/options:\s*\[([^\]]+)\]/);
    const options = optsMatch ? optsMatch[1].split(',').map(s => s.replace(/"/g, '').trim()) : [];

    const dists = {};
    let distStr = b.substring(b.indexOf('distractors:'));
    const distBlocks = distStr.split('nuanceExplanation');
    for (let i = 0; i < distBlocks.length - 1; i++) {
        const textBefore = distBlocks[i];
        // match "xxx": { followUpQuestionId: "yyy"
        const keyMatch = textBefore.match(/"([^"]+)"\s*:\s*{/);
        if (!keyMatch) continue;
        const key = keyMatch[1];
        const folMatch = textBefore.match(/followUpQuestionId:\s*"([^"]+)"/);
        dists[key] = folMatch ? folMatch[1] : null;
    }

    qs.push({ id, japanese, correct, options, distractors: dists });
  }
  return qs;
}

const mainQs = [...extractQuestions(v1), ...extractQuestions(v2)];
const followQs = [...extractQuestions(v1f), ...extractQuestions(v2f)];
const followMap = new Map();
followQs.forEach(q => followMap.set(q.id, q));

console.log("=== Follow-up Tracing Report ===");
for (const q of mainQs) {
    for (const [distKey, folId] of Object.entries(q.distractors)) {
        if (!folId) continue;
        const folQ = followMap.get(folId);
        if (!folQ) {
            console.log(`WARNING: Question ${q.id} points to missing followup ${folId}`);
            continue;
        }

        // What does folQ test?
        const folCorrect = folQ.correct;
        const mainJapanese = q.japanese.replace(/（.*）/, "___");
        const folJapanese = folQ.japanese.replace(/（.*）/, "___");

        // Is it an identical clone?
        const isClone = (mainJapanese === folJapanese);

        // Analysis:
        // Does folId contain a word related to distKey or folCorrect?
        // e.g. n3_g1_026_followup_gachi -> folCorrect should be 'がち'
        
        let targetWord = folId.split('_').pop(); // e.g. 'gachi' 

        // If folQ's correct answer matches the MAIN question's correct answer,
        // it means the followup reinforces the target grammar. (Pattern A)
        // If folQ's correct answer matches the DISTRACTOR key,
        // it means the followup tests the distractor. (Pattern B)
        
        // However, if the distKey was CHANGED (e.g. to "だらけ"), and it points to "followup_gachi"
        // which tests "がち" (Original Correct), but wait - if the user is failing "だらけ", they should arguably learn "だらけ" OR "がち".
        // But if the user selected Q32 "にかけては", and the followup tests "をきっかけに", is this okay?
        
        const pattern = (folCorrect === q.correct) ? 'REINFORCES_MAIN' : 
                        (folCorrect === distKey) ? 'TESTS_DISTRACTOR' : 'MISMATCH';

        if (isClone || pattern === 'MISMATCH' || (pattern === 'TESTS_DISTRACTOR' && folCorrect !== distKey) ) {
            console.log(`\nMain Q: ${q.id} (Correct: ${q.correct}) | Distractor triggered: ${distKey} -> ${folId}`);
            console.log(`  Followup tests: ${folCorrect}`);
            if (isClone) console.log(`  🔴 ERROR: Clone of main sentence!`);
            if (pattern === 'MISMATCH') console.log(`  🔴 ERROR: Mismatch! Followup tests '${folCorrect}', which is neither MAIN correct ('${q.correct}') nor triggered distractor ('${distKey}').`);
        } else {
             // Let's just log ALL of the ones we changed
             const changedDistractors = ['につき', 'ことだから', 'かかわらず', 'だらけ', 'かねる', 'わけだ', 'にともなって', 'を通じて', 'のわりに', 'に先立って', 'を問わず', 'にかけては', 'ばかりに'];
             if (changedDistractors.includes(distKey)) {
                 console.log(`\nMain Q: ${q.id} (Correct: ${q.correct}) | Distractor triggered: ${distKey} -> ${folId}`);
                 console.log(`  Followup Pattern: ${pattern} (Tests: ${folCorrect})`);
                 if (isClone) console.log(`  🔴 ERROR: Clone of main sentence!`);
             }
        }
    }
}
