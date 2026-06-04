import fs from 'fs';
import path from 'path';

const files = [
    'frontend/src/data/courses/jlpt_n1/mock_test_no1.js',
    'frontend/src/data/courses/jlpt_n1/mock_test_no2.js',
    'frontend/src/data/courses/jlpt_n1/mock_test_no3.js'
];

const basePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)';

files.forEach(file => {
    const filePath = path.join(basePath, file);
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        return;
    }

    console.log(`Processing: ${file}`);
    let content = fs.readFileSync(filePath, 'utf8');

    // "image"プロパティとその前のカンマ、および改行/スペースを消去する正規表現
    // 例: ,"image": "/assets/images/n1_mock1/task_store.png"
    const originalLength = content.length;
    content = content.replace(/,\s*"image":\s*"[^"]*"/g, '');

    if (content.length === originalLength) {
        console.log(`No images found or replaced in ${file}`);
    } else {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Successfully removed images from ${file} (${originalLength} -> ${content.length} bytes)`);
    }
});
