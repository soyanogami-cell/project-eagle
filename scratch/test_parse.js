import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';
const content = fs.readFileSync(filePath, 'utf8');

// eiken_1_vocab_questions の部分を抽出
const vocabMatch = content.match(/export\s+const\s+eiken_1_vocab_questions\s*=\s*([\s\S]*?);\s*export\s+const\s+eiken_1_fill_in_blank_questions/);
if (vocabMatch) {
  const vocabStr = vocabMatch[1].trim();
  console.log('Validating vocab questions array...');
  validateJSArray(vocabStr, 'eiken_1_vocab_questions');
} else {
  console.log('Failed to match vocab questions array');
}

// eiken_1_fill_in_blank_questions の部分を抽出
const fillInMatch = content.match(/export\s+const\s+eiken_1_fill_in_blank_questions\s*=\s*([\s\S]*?);\s*export\s+const\s+eiken_1_all_questions/);
if (fillInMatch) {
  const fillInStr = fillInMatch[1].trim();
  console.log('Validating fill-in-the-blank questions array...');
  validateJSArray(fillInStr, 'eiken_1_fill_in_blank_questions');
} else {
  console.log('Failed to match fill-in-the-blank questions array');
}

function validateJSArray(str, arrayName) {
  // JavaScript配列の文字列を JSON.parse がパースできるように変換する
  // オブジェクトのキーをダブルクォーテーションで囲み、末尾のカンマなどを処理する
  // 非常に簡単な方法は、vmモジュールで実行して正確なエラーを取得することです。
  import('vm').then(vm => {
    try {
      const script = new vm.Script(`const ${arrayName} = ${str};`);
      console.log(`✅ ${arrayName} parses successfully with vm.Script!`);
    } catch (e) {
      console.error(`❌ SyntaxError in ${arrayName}:`);
      console.error(e.message);
      console.error(e.stack);
      
      // エラーの行番号を特定するために、行ごとにパースしてみるなどの解析
      findErrorLine(str, arrayName);
    }
  });
}

function findErrorLine(str, arrayName) {
  // オブジェクトごとに分割してみる
  // 配列が [ で始まり ] で終わると仮定して、中の { } を1つずつパースしてみる
  const trimmed = str.replace(/^\[/, '').replace(/\]$/, '').trim();
  
  // 簡易的なトークナイザーで各オブジェクトを切り出す
  let braceCount = 0;
  let currentObj = '';
  let inString = false;
  let escape = false;
  let stringChar = '';
  const objects = [];
  const objStartLines = [];
  let lineNum = 1;
  let startLine = 1;

  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];
    if (char === '\n') {
      lineNum++;
    }

    if (escape) {
      escape = false;
      currentObj += char;
      continue;
    }

    if (inString) {
      if (char === '\\') {
        escape = true;
      } else if (char === stringChar) {
        inString = false;
      }
      currentObj += char;
      continue;
    }

    if (char === '"' || char === "'" || char === '`') {
      inString = true;
      stringChar = char;
      currentObj += char;
      continue;
    }

    if (char === '{') {
      if (braceCount === 0) {
        startLine = lineNum;
      }
      braceCount++;
    }

    if (braceCount > 0) {
      currentObj += char;
    }

    if (char === '}') {
      braceCount--;
      if (braceCount === 0) {
        objects.push(currentObj.trim());
        objStartLines.push(startLine);
        currentObj = '';
      }
    }
  }

  console.log(`Found ${objects.length} objects inside ${arrayName}. Testing each object individually...`);
  import('vm').then(vm => {
    for (let idx = 0; idx < objects.length; idx++) {
      const objStr = objects[idx];
      try {
        new vm.Script(`const x = ${objStr};`);
      } catch (e) {
        const globalLine = objStartLines[idx] + 1; // 大体の行番号
        console.error(`🔴 Object at index ${idx} (starting around line ${globalLine} of array) has error:`);
        console.error(e.message);
        console.log('--- ERROR OBJECT START ---');
        console.log(objStr.substring(0, 500));
        console.log('--- ERROR OBJECT END ---');
      }
    }
  });
}
