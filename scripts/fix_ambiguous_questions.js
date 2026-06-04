/**
 * 案4: 信頼度10の曖昧問題を修正 (15問厳選)
 * 
 * 修正方針:
 * A) 文脈追加: 文を具体的にして正解を明確化
 * B) 選択肢差替え: 意味が近すぎる選択肢を別のものに変更
 */
const fs = require('fs');
const path = require('path');

const fixes = [
  // === N2 修正 (8問) ===
  {
    id: 'n2_cv_12',
    file: 'questions_jlpt_n2.js',
    reason: '「微妙」と「奇妙」の両方が成立する',
    fix: 'A) 文脈追加 — 「良い悪いどちらともとれない」ニュアンスを明示',
    changes: {
      display: '両国の関係に ___ な変化が生じ、今後の展開はまだ予測できない。',
      pronunciation: 'りょうこくの かんけいに ___ な へんかが しょうじ、こんごの てんかいは まだ よそくできない。',
    }
  },
  {
    id: 'n2_cv_30',
    file: 'questions_jlpt_n2.js',
    reason: '「白紙」と「ゼロ」の両方が成立する',
    fix: 'B) 選択肢差替え — 「ゼロ」を別の語に変更',
    changes: {
      choices: ['始め', '初期', '白紙', '更地'],
    }
  },
  {
    id: 'n2_gd_50',
    file: 'questions_n2_grammar_distinction_v2.js',
    reason: '「たまらない」と「しょうがない」の両方が成立する',
    fix: 'B) 選択肢差替え — 「しょうがない」を別の語に変更',
    changes: {
      choices: ['たまらない', 'かぎりだ', 'ならない', 'すぎない'],
    }
  },
  {
    id: 'n2_gd_35',
    file: 'questions_n2_grammar_distinction_v2.js',
    reason: '「つれて」と「したがって」の両方が成立する',
    fix: 'B) 選択肢差替え — 「したがって」を別の語に変更',
    changes: {
      choices: ['つれて', 'あたって', 'ともなって', '比べて'],
    }
  },
  {
    id: 'n2_gd_60',
    file: 'questions_n2_grammar_distinction_v2.js',
    reason: '「としたら」と「とすれば」の両方が成立する',
    fix: 'B) 選択肢差替え — 「とすれば」を別の語に変更',
    changes: {
      choices: ['としたら', 'ときたら', 'とみえて', 'とあって'],
    }
  },
  {
    id: 'n2_p_3',
    file: 'questions_jlpt_n2.js',
    reason: '「に対して」と「にとって」の両方が成立する',
    fix: 'A) 文脈追加 — 「対象に向けて行動する」を明示',
    changes: {
      display: 'お客様 ___ 、最高のサービスを提供することが我々の使命である。',
      pronunciation: 'おきゃくさま ___ 、さいこうの サービスを ていきょうすることが われわれの しめいである。',
    }
  },
  {
    id: 'n2_p_10',
    file: 'questions_jlpt_n2.js',
    reason: '「ばかりか」と「にしても」の両方が成立する',
    fix: 'A) 文脈追加 — 累加の文脈を明確化',
    changes: {
      display: 'あの店は高い ___ 、味も接客も最悪だ。',
      pronunciation: 'あの みせは たかい ___ 、あじも せっきゃくも さいあくだ。',
    }
  },
  {
    id: 'n2_wk_10',
    file: 'questions_jlpt_n2.js',
    reason: '「伺う」と「参る」の両方が敬語として使える',
    fix: 'A) 文脈追加 — 「訪問する」意図を明示',
    changes: {
      display: '明日、午後3時に御社へご挨拶に ___ 予定です。',
      pronunciation: 'あした、ごご3じに おんしゃへ ごあいさつに ___ よていです。',
    }
  },

  // === N1 修正 (7問) ===
  {
    id: 'n1_gd_19',
    file: 'questions_jlpt_n1.js',
    reason: '「には」と「では」の両方が成立する',
    fix: 'B) 選択肢差替え — 「では」を別の語に変更',
    changes: {
      choices: ['には', 'とは', 'ては', 'からは'],
    }
  },
  {
    id: 'n1_gd2_29',
    file: 'questions_n1_grammar_dist_v2.js',
    reason: '「まみれ」と「だらけ」の両方が泥に使える',
    fix: 'A) 文脈追加 — 「べったり付着」を強調',
    changes: {
      display: '一日中、田んぼで遊んでいた子供たちは、全身泥 ___ になって家に帰ってきた。',
      pronunciation: 'いちにちじゅう、たんぼで あそんでいた こどもたちは、ぜんしん どろ ___ になって いえに かえってきた。',
    }
  },
  {
    id: 'n1_gd2_19',
    file: 'questions_n1_grammar_dist_v2.js',
    reason: '「にせよ」「にしろ」「にしても」「であれ」全て文法的に正しい',
    fix: 'B) 選択肢差替え — 近すぎる選択肢を差替え',
    changes: {
      choices: ['にせよ', 'にしろ', 'だろうと', 'かといって'],
    }
  },
  {
    id: 'n1_cv_16',
    file: 'questions_jlpt_n1.js',
    reason: '「皮肉」と「称賛」「尊敬」のどれも成立する',
    fix: 'A) 文脈追加 — 皮肉のニュアンスを明確化',
    changes: {
      display: '彼の褒め言葉には、どこか ___ を含んだ響きがあり、素直に喜べなかった。',
      pronunciation: 'かれの ほめことばには、どこか ___ をふくんだ ひびきがあり、すなおに よろこべなかった。',
    }
  },
  {
    id: 'n1_cv_6',
    file: 'questions_jlpt_n1.js',
    reason: '「豊か」と「僅か」の両方が成立する',
    fix: 'A) 文脈追加 — 手つかずの自然が豊富に残る文脈を追加',
    changes: {
      display: '開発の手が入っていないこの地域は、自然が ___ に残っている。',
      pronunciation: 'かいはつの てが はいっていない この ちいきは、しぜんが ___ に のこっている。',
    }
  },
  {
    id: 'n1_p_21',
    file: 'questions_jlpt_n1.js',
    reason: '「にかかわらず」「によらず」「を問わず」全て成立する',
    fix: 'B) 選択肢差替え — 近すぎる選択肢を差替え',
    changes: {
      choices: ['にかかわらず', 'をものともせず', 'はともかく', 'をよそに'],
    }
  },
  {
    id: 'n1_p2_25',
    file: 'questions_n1_particles_v2.js',
    reason: '「にひきかえ」と「に反して」の両方が成立する',
    fix: 'B) 選択肢差替え — 「に反して」を別の語に変更',
    changes: {
      choices: ['にひきかえ', 'はおろか', 'とはうらはらに', 'にもまして'],
    }
  },
];

// Apply fixes
function applyFix(filePath, fix) {
    let content = fs.readFileSync(filePath, 'utf8');
    const { id, changes } = fix;
    
    // Find the question by ID
    const idPatterns = [
        `id: '${id}'`,
        `"id": "${id}"`,
    ];
    
    let idx = -1;
    let usedPattern = '';
    for (const p of idPatterns) {
        idx = content.indexOf(p);
        if (idx !== -1) { usedPattern = p; break; }
    }
    if (idx === -1) { console.log(`   ⚠️ ${id} not found in file`); return false; }

    // Determine the entry boundaries
    // Find the closing } or }, of this entry
    let depth = 0;
    let entryStart = content.lastIndexOf('{', idx);
    let entryEnd = -1;
    for (let i = entryStart; i < content.length; i++) {
        if (content[i] === '{') depth++;
        if (content[i] === '}') {
            depth--;
            if (depth === 0) { entryEnd = i + 1; break; }
        }
    }
    if (entryEnd === -1) { console.log(`   ⚠️ ${id} entry end not found`); return false; }

    let entry = content.substring(entryStart, entryEnd);
    let modified = entry;

    // Apply each change
    for (const [field, newValue] of Object.entries(changes)) {
        if (field === 'display') {
            // Replace display value
            const displayMatch = modified.match(/display:\s*'([^']*)'/);
            const displayMatch2 = modified.match(/"display":\s*"([^"]*)"/);
            if (displayMatch) {
                const escaped = newValue.replace(/'/g, "\\'");
                modified = modified.replace(displayMatch[0], `display: '${escaped}'`);
            } else if (displayMatch2) {
                const escaped = newValue.replace(/"/g, '\\"');
                modified = modified.replace(displayMatch2[0], `"display": "${escaped}"`);
            }
        } else if (field === 'pronunciation') {
            // Add or replace pronunciation
            const pronMatch = modified.match(/pronunciation:\s*'([^']*)'/);
            const pronMatch2 = modified.match(/"pronunciation":\s*"([^"]*)"/);
            if (pronMatch) {
                const escaped = newValue.replace(/'/g, "\\'");
                modified = modified.replace(pronMatch[0], `pronunciation: '${escaped}'`);
            } else if (pronMatch2) {
                const escaped = newValue.replace(/"/g, '\\"');
                modified = modified.replace(pronMatch2[0], `"pronunciation": "${escaped}"`);
            } else {
                // Add pronunciation after display
                const displayEnd = modified.indexOf("display:");
                if (displayEnd !== -1) {
                    const afterDisplay = modified.indexOf(",", modified.indexOf("'", displayEnd + 10) + 1);
                    if (afterDisplay !== -1) {
                        const escaped = newValue.replace(/'/g, "\\'");
                        modified = modified.substring(0, afterDisplay + 1) + ` pronunciation: '${escaped}',` + modified.substring(afterDisplay + 1);
                    }
                }
            }
        } else if (field === 'choices') {
            // Replace choices array
            const choicesMatch = modified.match(/choices:\s*\[([^\]]*)\]/);
            const choicesMatch2 = modified.match(/"choices":\s*\[([^\]]*)\]/);
            if (choicesMatch) {
                const newChoices = newValue.map(c => `'${c}'`).join(', ');
                modified = modified.replace(choicesMatch[0], `choices: [${newChoices}]`);
            } else if (choicesMatch2) {
                const newChoices = newValue.map(c => `"${c}"`).join(', ');
                modified = modified.replace(choicesMatch2[0], `"choices": [${newChoices}]`);
            }
        }
    }

    content = content.substring(0, entryStart) + modified + content.substring(entryEnd);
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
}

// Main
console.log('='.repeat(50));
console.log('🔧 案4: 曖昧問題15問を修正');
console.log('='.repeat(50));

let fixed = 0;
for (const fix of fixes) {
    const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', fix.file);
    console.log(`\n🔧 ${fix.id}: ${fix.reason}`);
    console.log(`   修正: ${fix.fix}`);
    if (applyFix(filePath, fix)) {
        console.log(`   ✅ 修正完了`);
        fixed++;
    }
}

console.log('\n' + '='.repeat(50));
console.log(`✅ ${fixed}/15 問を修正`);
