import fs from 'fs';
import path from 'path';

const frontendDir = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend';
const publicDir = path.join(frontendDir, 'public');
const tempDir = path.join(frontendDir, 'temp_public_heavy');

// ディレクトリ作成
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}

const itemsToMove = ['assets', 'audio', 'guide'];

// 1. 主要アセットフォルダの移動
itemsToMove.forEach(item => {
    const src = path.join(publicDir, item);
    const dest = path.join(tempDir, item);
    if (fs.existsSync(src)) {
        fs.renameSync(src, dest);
        console.log(`Moved: public/${item} -> temp_public_heavy/${item}`);
    } else {
        console.log(`Not found: public/${item}`);
    }
});

// 2. sitemap関連ファイルの移動
if (fs.existsSync(publicDir)) {
    const files = fs.readdirSync(publicDir);
    files.forEach(file => {
        if (file.startsWith('sitemap') && file.endsWith('.xml')) {
            const src = path.join(publicDir, file);
            const dest = path.join(tempDir, file);
            fs.renameSync(src, dest);
            console.log(`Moved sitemap file: public/${file} -> temp_public_heavy/${file}`);
        }
    });
}

console.log('Successfully evacuated all heavy assets to temp_public_heavy!');
