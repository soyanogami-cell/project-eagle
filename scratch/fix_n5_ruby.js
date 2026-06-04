const fs = require('fs');
const path = require('path');

const cachePath = path.resolve(__dirname, '../graded_readers_generated_cache.json');
const jsDataPath = path.resolve(__dirname, '../frontend/src/data/questions_graded_readers.js');

console.log('🔄 N5 Graded Readers "男(おとこ)の子(こ)" 一括修正スクリプトを開始します...');

// 1. キャッシュファイルの修正
if (fs.existsSync(cachePath)) {
    let cacheContent = fs.readFileSync(cachePath, 'utf8');
    const originalCount = (cacheContent.match(/男\(おとこ\)の子\(こ\)/g) || []).length;
    console.log(`Found ${originalCount} occurrences of "男(おとこ)の子(こ)" in cache.`);

    cacheContent = cacheContent.replace(/男\(おとこ\)の子\(こ\)/g, '男の子(おとこのこ)');
    fs.writeFileSync(cachePath, cacheContent, 'utf8');
    console.log('✅ キャッシュファイルの修正が完了しました。');
} else {
    console.error('❌ キャッシュファイルが見つかりません:', cachePath);
}

// 2. JSデータファイルの修正
if (fs.existsSync(jsDataPath)) {
    let jsContent = fs.readFileSync(jsDataPath, 'utf8');
    const originalCount = (jsContent.match(/男\(おとこ\)の子\(こ\)/g) || []).length;
    console.log(`Found ${originalCount} occurrences of "男(おとこ)の子(こ)" in questions_graded_readers.js.`);

    jsContent = jsContent.replace(/男\(おとこ\)の子\(こ\)/g, '男の子(おとこのこ)');
    fs.writeFileSync(jsDataPath, jsContent, 'utf8');
    console.log('✅ JSデータファイルの修正が完了しました。');
} else {
    console.error('❌ JSデータファイルが見つかりません:', jsDataPath);
}

console.log('🎉 置換処理がすべて完了しました！');
