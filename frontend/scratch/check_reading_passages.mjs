import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const dirPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n2';

try {
    const files = readdirSync(dirPath).filter(f => f.startsWith('mock_test_') && f.endsWith('.js'));
    console.log(`Found mock test files:`, files);

    for (const file of files) {
        const filePath = join(dirPath, file);
        const content = readFileSync(filePath, 'utf-8');
        
        // 簡単なカウント
        const placeholderCount = (content.match(/（前文と同じ）/g) || []).length;
        console.log(`${file}: found ${placeholderCount} occurrences of '（前文と同じ）'`);
    }
} catch (e) {
    console.error(e);
}
