import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const coursesDir = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses';

function walkDir(dir, callback) {
    const files = readdirSync(dir);
    for (const file of files) {
        const filePath = join(dir, file);
        const stat = statSync(filePath);
        if (stat.isDirectory()) {
            walkDir(filePath, callback);
        } else {
            callback(filePath);
        }
    }
}

console.log("=== Auditing All Courses for Similar Bugs ===");

const placeholderReport = [];
const audioPathReport = [];

try {
    walkDir(coursesDir, (filePath) => {
        if (!filePath.endsWith('.js') && !filePath.endsWith('.json')) return;
        
        // 元データやアーカイブなどを除外したい場合はここでフィルタ
        if (filePath.includes('node_modules') || filePath.includes('archive')) return;
        
        const content = readFileSync(filePath, 'utf-8');
        
        // 1. プレースホルダー「（前文と同じ）」の検出
        const placeholderMatches = (content.match(/（前文と同じ）|前文と同じ/g) || []);
        if (placeholderMatches.length > 0) {
            placeholderReport.push({
                file: filePath.replace(coursesDir, ''),
                count: placeholderMatches.length
            });
        }
        
        // 2. audioPath の不整合チェック
        // JSONまたはJSファイルとしてパースしてオブジェクトをスキャンする
        // ただし、JSファイルをそのまま JSON.parse するのは難しいため、正規表現で簡易チェックを行う
        // "audioPath": "n2_mock..." や "audio": "n2_mock..." などのパターン
        const audioPathMatches = content.match(/"audio(Path)?"\s*:\s*"([^"]+)"/g);
        if (audioPathMatches) {
            let badPaths = [];
            for (const match of audioPathMatches) {
                const pathVal = match.split(':')[1].replace(/["\s]/g, '');
                // もし "/", "http", "assets/" で始まっていない場合は「怪しいパス」として報告する
                if (pathVal && !pathVal.startsWith('/') && !pathVal.startsWith('http') && !pathVal.startsWith('assets/')) {
                    badPaths.push(pathVal);
                }
            }
            if (badPaths.length > 0) {
                audioPathReport.push({
                    file: filePath.replace(coursesDir, ''),
                    badPaths: badPaths
                });
            }
        }
    });

    console.log("\n--- 1. Placeholder '（前文と同じ）' Report ---");
    if (placeholderReport.length === 0) {
        console.log("✅ No '（前文と同じ）' placeholders found in any other courses!");
    } else {
        console.log(`⚠️ Found placeholders in ${placeholderReport.length} files:`);
        console.table(placeholderReport);
    }

    console.log("\n--- 2. Plain Relative 'audioPath' Prefix Report ---");
    if (audioPathReport.length === 0) {
        console.log("✅ No plain relative audioPath issues found!");
    } else {
        console.log(`⚠️ Found plain relative audioPaths in ${audioPathReport.length} files:`);
        for (const item of audioPathReport) {
            console.log(`  File: ${item.file}`);
            console.log(`    Bad Paths Count: ${item.badPaths.length}`);
            console.log(`    Sample Bad Paths:`, item.badPaths.slice(0, 5));
        }
    }

} catch (e) {
    console.error("Audit error:", e);
}
