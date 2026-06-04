import fs from 'fs';
import path from 'path';

const replaceKeys = (filePath) => {
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        return;
    }
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Replace "display": with "question":
    content = content.replace(/"display":/g, '"question":');
    
    // Replace "pronunciation": with "q_pronunciation":
    content = content.replace(/"pronunciation":/g, '"q_pronunciation":');
    
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Successfully standardized keys in: ${filePath}`);
};

const n2_no2_path = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n2/mock_test_no2.js';
const n2_no3_path = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n2/mock_test_no3.js';

replaceKeys(n2_no2_path);
replaceKeys(n2_no3_path);
