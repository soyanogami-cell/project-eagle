const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/courses/jlpt_n2/mock_test_no1.js');
let content = fs.readFileSync(filePath, 'utf-8');

const jsonStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
let data = JSON.parse(jsonStr);

let modified = 0;
data.forEach(q => {
    if (q.type === 'listening' && q.id.includes('listening_quick')) {
        if (q.script && q.script.length > 0) {
            // Check if the first item is a narrator saying 1番, 2番, etc.
            if (q.script[0].speaker === 'N' && /^[0-9]+番$/.test(q.script[0].text.trim())) {
                console.log(`Removing ${q.script[0].text} from ${q.id}`);
                q.script.shift(); // remove the first item
                
                // Also, we need to strip 'audio' property so the python script knows to regenerate it!
                delete q.audio;
                modified++;
            }
        }
    }
});

if (modified > 0) {
    const newContent = `// Auto-generated — N2 Mock Exam No.1\nexport const n2_mock_no1_pool = ${JSON.stringify(data, null, 4)};\n`;
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`✅ Modified ${modified} questions.`);
} else {
    console.log(`No questions needed modification.`);
}
