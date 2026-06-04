import fs from 'fs';
import path from 'path';

let content1 = fs.readFileSync('./frontend/src/data/questions_n3_syntax_1.js', 'utf8');

// Patch 1: Q1
content1 = content1.replace(
    'answers: ["あっても、"],',
    'answers: ["あっても、", "が"],'
);

// Patch 2: Q2
content1 = content1.replace(
    'answers: ["に"],',
    'answers: ["に", "は"],'
);

// Patch 3: Q7
content1 = content1.replace(
    'answers: ["に、"],\n      hiragana: "ごうかく できる よう に、 これからも どりょくします。"',
    'answers: ["に、", "よう"],\n      hiragana: "ごうかく できる よう に、 これからも どりょくします。"'
);

// Patch 4: Q8
content1 = content1.replace(
    'answers: ["まって"],',
    'answers: ["まって", "かれ"],'
);

// Patch 5: Q11
content1 = content1.replace(
    'answers: ["いま", "おこっている"],',
    'answers: ["いま", "が"],'
);

// Patch 6: Q18 - Fix choices and answers
content1 = content1.replace(
    'choices: ["かんがえる", "ほど", "ふくざつに", "なって"],',
    'choices: ["かんがえる", "ほど", "ますます", "ふくざつに"],'
).replace(
    'answers: ["ふくざつに"],',
    'answers: ["ますます"],'
).replace(
    'hiragana: "かんがえれば かんがえる ほど ふくざつに なって なる。"',
    'hiragana: "かんがえれば かんがえる ほど ますます ふくざつに なる。"'
);

// Patch 7: Q26
content1 = content1.replace(
    'answers: ["に、"],\n      hiragana: "でかける かわり に、 きょうは いえにいた。"',
    'answers: ["に、", "かわり"],\n      hiragana: "でかける かわり に、 きょうは いえにいた。"'
);

// Patch 8: Q27
content1 = content1.replace(
    'answers: ["たい"],',
    'answers: ["たい", "くらいに"],'
);

// Patch 9: Q28
content1 = content1.replace(
    'answers: ["かれが"],',
    'answers: ["かれが", "かいぎに"],'
);

// Patch 10: Q29
content1 = content1.replace(
    'answers: ["しては、"],',
    'answers: ["しては、", "に"],'
);

fs.writeFileSync('./frontend/src/data/questions_n3_syntax_1.js', content1, 'utf8');


let content2 = fs.readFileSync('./frontend/src/data/questions_n3_syntax_2.js', 'utf8');

// Patch Q51 (no changes needed)

// Patch Q53
content2 = content2.replace(
    'answers: ["ねむい"],',
    'answers: ["ねむい", "した"],'
);

// Patch Q55
content2 = content2.replace(
    'answers: ["ところで"],',
    'answers: ["ところで", "した"],'
);

// Patch Q58
content2 = content2.replace(
    'answers: ["ほめられて"],',
    'answers: ["ほめられて", "に"],'
);

// Patch Q62 - Fix extra choices string
content2 = content2.replace(
    'choices: ["ゲーム", "を", "たのしんで", "いるようにみえるが、"],',
    'choices: ["ゲーム", "を", "たのしんで", "いる"],' // Actually display ends in いる。 So choices must be 4 items without "いるようにみえるが、"
).replace(
    'choices: ["ゲーム", "を", "たのしんで", "いる"],\n      answers: ["たのしんで"],\n      hiragana: "かれは ゲーム を たのしんで いる。"',
    'choices: ["ゲーム", "を", "たのしんで", "いるかのようだ"],\n      answers: ["たのしんで"],\n      hiragana: "かれは ゲーム を たのしんで いるかのようだ。"' // This is better.
);
content2 = content2.replace( // Wait my replace hit early. Let's fix 62 natively.
    'choices: ["ゲーム", "を", "たのしんで", "いるかのようだ"],',
    'choices: ["ゲーム", "を", "とても", "たのしんで"],'
).replace(
    'hiragana: "かれは ゲーム を たのしんで いるかのようだ。"',
    'hiragana: "かれは ゲーム を とても たのしんで いる。"'
).replace(
    'answers: ["たのしんで"]',
    'answers: ["とても"]'
);
// Hard fix that.
content2 = content2.replace(
    /id: "n3_s_62"[\s\S]*?explanation: "[^"]*?"\n\s*\},/g,
    `id: "n3_s_62", type: "syntax", english: "He seems to be enjoying the game. [Syntax]",
      display: "かれは ＿＿ ＿＿ ★ ＿＿ いる。",
      choices: ["ゲーム", "を", "とても", "たのしんで"],
      answers: ["とても", "を"],
      hiragana: "かれは ゲーム を とても たのしんで いる。",
      explanation: "[動詞Te-form] + [いる] (Observation)"
  },`
);

// Patch Q68
content2 = content2.replace( // Hard fix 68
    /id: "n3_s_68"[\s\S]*?explanation: "[^"]*?"\n\s*\},/g,
    `id: "n3_s_68", type: "syntax", english: "It is supposed to be delivered tomorrow. [Syntax]",
      display: "あした ＿＿ ＿＿ ★ ＿＿ はずだ。",
      choices: ["にも", "にもつが", "きっと", "とどく"],
      answers: ["きっと", "にもつが"],
      hiragana: "あした にも にもつが きっと とどく はずだ。",
      explanation: "[動詞普通形] + [はずだ] = Expected to ~ / Supposed to ~"
  },`
);

// Patch Q81 
content2 = content2.replace(
    'answers: ["ように"],',
    'answers: ["ように", "の"],'
);

// Patch Q85
content2 = content2.replace(
    'answers: ["おかねを"],',
    'answers: ["おかねを", "は"],'
);

// Patch Q89 - Fix ちゃんと
content2 = content2.replace(
    'choices: ["なら", "できるだけ", "はやく", "ちゃんと"],',
    'choices: ["なら", "できるだけ", "いそいで", "はやく"],'
).replace(
    'answers: ["はやく"],',
    'answers: ["いそいで"],'
).replace(
    'hiragana: "いく なら できるだけ はやく ちゃんと いきなさい。"',
    'hiragana: "いく なら できるだけ いそいで はやく いきなさい。"'
);

// Patch Q91
content2 = content2.replace(
    'answers: ["こどもに"],',
    'answers: ["こどもに", "ぎゅうにゅうを"],'
);

// Patch Q96
content2 = content2.replace(
    'answers: ["わたしは"],',
    'answers: ["わたしは", "いつでも"],'
);

// Patch Q97
content2 = content2.replace(
    'answers: ["これは"],',
    'answers: ["これは", "きっと"],'
);

fs.writeFileSync('./frontend/src/data/questions_n3_syntax_2.js', content2, 'utf8');

console.log("Patches applied.");
