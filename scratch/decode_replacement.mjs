import fs from 'fs';

function main() {
    const rawContent = fs.readFileSync('scratch/extracted_replacement.txt', 'utf8');
    
    // JSON文字列としてデコードするために、両端にダブルクォーテーションを付けてパースする
    // ただし、すでにダブルクォーテーションで囲まれている場合もあるため注意
    let decoded = '';
    try {
        // すでにシリアライズされたJSON文字列リテラルなので、JSON.parseで綺麗にデコードできます
        // 前後がダブルクォーテーションで囲まれているかチェック
        let target = rawContent.trim();
        if (!target.startsWith('"')) {
            target = '"' + target;
        }
        if (!target.endsWith('"')) {
            target = target + '"';
        }
        decoded = JSON.parse(target);
    } catch (err) {
        console.log('JSON.parse failed, falling back to manual replacement:', err.message);
        // フォールバック: 手動でエスケープを置換
        decoded = rawContent
            .replace(/\\n/g, '\n')
            .replace(/\\"/g, '"')
            .replace(/\\\\/g, '\\');
    }
    
    fs.writeFileSync('scratch/decoded_questions.js', decoded);
    console.log('Successfully decoded and saved to scratch/decoded_questions.js');
}

main();
