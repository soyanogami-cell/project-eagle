const fs = require('fs');
const path = require('path');

const componentsDir = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/components';
const filesToUpdate = [
    'AdminView.js',
    'CourseProgressRings.js',
    'DailyWordPuzzle.js',
    'KanjiReadingView.js',
    'LandingPageView.js',
    'LearningPathRoadmap.js',
    'ListeningView.js',
    'MemoryView.js',
    'Navigation.js'
];

filesToUpdate.forEach(fileName => {
    const filePath = path.join(componentsDir, fileName);
    try {
        if (!fs.existsSync(filePath)) {
            console.error(`File does not exist: ${filePath}`);
            return;
        }
        
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Match import { COURSES } from '../App' or "../App" with optional spaces and semicolon
        const regex = /import\s+\{\s*COURSES\s*\}\s+from\s+['"]\.\.\/App['"];?/g;
        
        if (regex.test(content)) {
            content = content.replace(regex, "import { COURSES } from '../coursesData';");
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Successfully updated imports in ${fileName}`);
        } else {
            console.warn(`COURSES import from App not found or already updated in ${fileName}`);
        }
    } catch (err) {
        console.error(`Error processing ${fileName}:`, err);
    }
});
