const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'courses', 'jlpt_n3', 'listening_expression_custom.js');
let content = fs.readFileSync(filePath, 'utf8');

const replacements = {
  '"id": "n3_listen_expression_custom_001"': { from: '"hint_keyword": "手伝いを申し出る"', to: '"hint_keyword": "手伝おうか"' },
  '"id": "n3_listen_expression_custom_002"': { from: '"hint_keyword": "落とす"', to: '"hint_keyword": "落としましたよ"' },
  '"id": "n3_listen_expression_custom_004"': { from: '"hint_keyword": "相手にお願いする"', to: '"hint_keyword": "シャッターを押していただけませんか"' },
  '"id": "n3_listen_expression_custom_005"': { from: '"hint_keyword": "部屋に入るときの挨拶"', to: '"hint_keyword": "失礼します"' },
  '"id": "n3_listen_expression_custom_006"': { from: '"hint_keyword": "退社時の挨拶"', to: '"hint_keyword": "お先に失礼します"' },
  '"id": "n3_listen_expression_custom_007"': { from: '"hint_keyword": "相手に動作を促す"', to: '"hint_keyword": "待ってください"' },
  '"id": "n3_listen_expression_custom_008"': { from: '"hint_keyword": "出されたものを受け取る"', to: '"hint_keyword": "いただきます"' },
  '"id": "n3_listen_expression_custom_009"': { from: '"hint_keyword": "気付いたことを確認する"', to: '"hint_keyword": "使えないみたいですね"' },
  '"id": "n3_listen_expression_custom_010"': { from: '"hint_keyword": "Vてしまう（残念な気持ち）"', to: '"hint_keyword": "行っちゃった"' },
  '"id": "n3_listen_expression_custom_011"': { from: '"hint_keyword": "相手の許可"', to: '"hint_keyword": "お借りしてもよろしいですか"' },
  '"id": "n3_listen_expression_custom_012"': { from: '"hint_keyword": "深い謝罪"', to: '"hint_keyword": "申し訳ありませんでした"' },
  '"id": "n3_listen_expression_custom_013"': { from: '"hint_keyword": "相手を気遣う"', to: '"hint_keyword": "やけどしなかった？"' },
  '"id": "n3_listen_expression_custom_014"': { from: '"hint_keyword": "値段を尋ねる"', to: '"hint_keyword": "いくらですか"' },
  '"id": "n3_listen_expression_custom_015"': { from: '"hint_keyword": "代わりをもらう"', to: '"hint_keyword": "もらえませんか"' },
  '"id": "n3_listen_expression_custom_016"': { from: '"hint_keyword": "させていただけませんか"', to: '"hint_keyword": "帰らせていただけませんか"' },
  '"id": "n3_listen_expression_custom_017"': { from: '"hint_keyword": "道を開けてもらう"', to: '"hint_keyword": "通してもらえませんか"' },
  '"id": "n3_listen_expression_custom_018"': { from: '"hint_keyword": "てしまう"', to: '"hint_keyword": "落としてしまった"' },
  '"id": "n3_listen_expression_custom_019"': { from: '"hint_keyword": "相手の意志を聞く"', to: '"hint_keyword": "できればいいですか"' }
};

console.log("Fixing hint_keywords in listening_expression_custom.js...");

// We split the file by questions to make sure we replace the correct hint_keyword for the matching question id
let questions = content.split('  {\n    "id":');
if (questions.length <= 1) {
  // Try another standard layout split if formatting is slightly different
  questions = content.split('    {\n        "id":');
}

if (questions.length <= 1) {
  // Let's do regex/replace per ID block
  console.log("Standard split failed, using regex block replacement.");
  Object.keys(replacements).forEach((idKey) => {
    const id = idKey.match(/"n3_listen_expression_custom_\d+"/)[0];
    const { from, to } = replacements[idKey];
    
    // Find the block for this id and replace
    const idIndex = content.indexOf(id);
    if (idIndex !== -1) {
      const remaining = content.substring(idIndex);
      const nextQuestionIndex = remaining.indexOf('"id":');
      const blockLength = nextQuestionIndex !== -1 ? nextQuestionIndex : remaining.length;
      const block = remaining.substring(0, blockLength);
      
      if (block.includes(from)) {
        const newBlock = block.replace(from, to);
        content = content.replace(block, newBlock);
        console.log(`Replaced for ${id}`);
      }
    }
  });
} else {
  // Process split blocks
  console.log(`Splitted into ${questions.length} blocks.`);
  for (let i = 1; i < questions.length; i++) {
    const block = questions[i];
    const idMatch = block.match(/"n3_listen_expression_custom_\d+"/);
    if (idMatch) {
      const id = idMatch[0];
      const idKey = `"id": ${id}`;
      if (replacements[idKey]) {
        const { from, to } = replacements[idKey];
        if (block.includes(from)) {
          questions[i] = block.replace(from, to);
          console.log(`Replaced in block for ${id}`);
        }
      }
    }
  }
  content = questions.join('  {\n    "id":');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully fixed all 18 hint_keywords!");
