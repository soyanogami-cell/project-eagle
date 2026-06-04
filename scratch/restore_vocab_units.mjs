import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 1. vocab 配列の復元
    const vocabAnchor = `"id": "eiken_pre1_vocab_take_after_1"`;
    const vocabAnchorIndex = fileContent.indexOf(vocabAnchor);
    if (vocabAnchorIndex === -1) {
        console.error('ERROR: Vocab anchor take_after_1 not found');
        process.exit(1);
    }
    const vocabSub = fileContent.substring(vocabAnchorIndex);
    const vocabClosingBraceIndex = vocabSub.indexOf('\n    }');
    if (vocabClosingBraceIndex === -1) {
        console.error('ERROR: Vocab closing brace not found');
        process.exit(1);
    }
    const absoluteVocabClosingIndex = vocabAnchorIndex + vocabClosingBraceIndex + 6; // \n    }

    // 次の配列の開始を探す
    const fillDeclaration = `export const eiken_pre1_fill_in_blank_questions = [`;
    const fillDeclarationIndex = fileContent.indexOf(fillDeclaration);
    if (fillDeclarationIndex === -1) {
        console.error('ERROR: Fill declaration not found');
        process.exit(1);
    }

    // 閉じるブラケットと余白を置き換える
    fileContent = fileContent.substring(0, absoluteVocabClosingIndex) + '\n];\n\n' + fileContent.substring(fillDeclarationIndex);

    // 2. fill 配列の復元 (fileContent が変わったので再度インデックスを取り直す)
    const fillAnchor = `"id": "eiken_pre1_fill_in_take_after_1"`;
    const fillAnchorIndex = fileContent.indexOf(fillAnchor);
    if (fillAnchorIndex === -1) {
        console.error('ERROR: Fill anchor take_after_1 not found');
        process.exit(1);
    }
    const fillSub = fileContent.substring(fillAnchorIndex);
    const fillClosingBraceIndex = fillSub.indexOf('\n    }');
    if (fillClosingBraceIndex === -1) {
        console.error('ERROR: Fill closing brace not found');
        process.exit(1);
    }
    const absoluteFillClosingIndex = fillAnchorIndex + fillClosingBraceIndex + 6;

    // eiken_pre1_all_questions の開始を探す
    const allQuestionsDeclaration = `export const eiken_pre1_all_questions = [`;
    const allQuestionsDeclarationIndex = fileContent.indexOf(allQuestionsDeclaration);
    if (allQuestionsDeclarationIndex === -1) {
        console.error('ERROR: all_questions declaration not found');
        process.exit(1);
    }

    // 閉じるブラケットと余白を置き換える
    fileContent = fileContent.substring(0, absoluteFillClosingIndex) + '\n];\n\n' + fileContent.substring(allQuestionsDeclarationIndex);

    fs.writeFileSync(targetFilePath, fileContent, 'utf8');
    console.log('Successfully restored vocab_units.js to pre-merged state (300 vocab, 300 fill-in-blank)!');
}

main();
