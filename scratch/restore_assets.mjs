import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const frontendDir = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend';
const buildDir = path.join(frontendDir, 'build');
const publicDir = path.join(frontendDir, 'public');
const tempDir = path.join(frontendDir, 'temp_public_heavy');

if (!fs.existsSync(tempDir)) {
    console.error('ERROR: temp_public_heavy directory does not exist!');
    process.exit(1);
}

// 1. build/ および public/ の親ディレクトリ確認
if (!fs.existsSync(buildDir)) {
    fs.mkdirSync(buildDir, { recursive: true });
}

// コピー・移動する主要ディレクトリ
const dirs = ['assets', 'audio', 'guide'];

// 1. build ディレクトリへのコピー（シェル経由の cp -R で超高速＆堅牢に処理）
console.log('Copying major directories to build...');
dirs.forEach(dir => {
    const srcDir = path.join(tempDir, dir);
    const destDir = path.join(buildDir, dir);
    if (fs.existsSync(srcDir)) {
        // コピー先がすでに存在する場合は削除
        if (fs.existsSync(destDir)) {
            fs.rmSync(destDir, { recursive: true, force: true });
        }
        // システムの cp -R を実行 (ENOENTやバグを防ぐため)
        execSync(`cp -R "${srcDir}" "${buildDir}/"`);
        console.log(`Copied directory: temp_public_heavy/${dir} -> build/${dir}`);
    }
});

// 2. public ディレクトリへの移動（renameSyncで一瞬）
console.log('Moving major directories back to public...');
dirs.forEach(dir => {
    const srcDir = path.join(tempDir, dir);
    const destDir = path.join(publicDir, dir);
    if (fs.existsSync(srcDir)) {
        if (fs.existsSync(destDir)) {
            fs.rmSync(destDir, { recursive: true, force: true });
        }
        fs.renameSync(srcDir, destDir);
        console.log(`Moved back directory: temp_public_heavy/${dir} -> public/${dir}`);
    }
});

// 3. sitemap XMLファイルのコピーと移動 (globエラーを避けるため、Node.jsでファイルを走査)
console.log('Restoring sitemap files...');
const files = fs.readdirSync(tempDir);
files.forEach(file => {
    if (file.startsWith('sitemap') && file.endsWith('.xml')) {
        const srcFile = path.join(tempDir, file);
        const buildDest = path.join(buildDir, file);
        const publicDest = path.join(publicDir, file);
        
        // buildにコピー
        fs.copyFileSync(srcFile, buildDest);
        console.log(`Copied sitemap: temp_public_heavy/${file} -> build/${file}`);
        
        // publicに移動
        if (fs.existsSync(publicDest)) {
            fs.rmSync(publicDest, { force: true });
        }
        fs.renameSync(srcFile, publicDest);
        console.log(`Moved sitemap: temp_public_heavy/${file} -> public/${file}`);
    }
});

// 4. temp_public_heavyディレクトリの削除
fs.rmSync(tempDir, { recursive: true, force: true });
console.log('Cleaned up temp_public_heavy directory.');
console.log('All heavy assets successfully restored to build/ and public/!');
