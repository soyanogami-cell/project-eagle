import fs from 'fs';

const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const n3_s_1 = readJSArray('frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
const n3_s_2 = readJSArray('frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
const all_n3 = [...n3_s_1, ...n3_s_2];

const ambiguousIds = [
    "n3_s_2", "n3_s_41", "n3_s_42", "n3_s_43", "n3_s_49", 
    "n3_s_55", "n3_s_71", "n3_s_77", "n3_s_85", "n3_s_87", 
    "n3_s_90", "n3_s_91", "n3_s_95"
];

for (const id of ambiguousIds) {
    const q = all_n3.find(i => i.id === id);
    console.log(`\n### ${q.id}`);
    console.log(`English: ${q.english}`);
    console.log(`Display: ${q.display}`);
    console.log(`Choices: ${JSON.stringify(q.choices)}`);
    console.log(`Answers: ${JSON.stringify(q.answers)}`);
}
