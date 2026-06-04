/**
 * TOEIC Quality Audit Script
 * Checks for: structural issues, bad questions, level appropriateness
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'frontend', 'src', 'data', 'courses', 'toeic_reading');

// ── Load all files ──
function loadJS(filename) {
    const filepath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filepath)) return null;
    const content = fs.readFileSync(filepath, 'utf-8');
    // Extract the array from "export const xxx = [...];"
    const match = content.match(/export const \w+ = (\[[\s\S]*\]);/);
    if (!match) return null;
    try {
        return JSON.parse(match[1]);
    } catch (e) {
        console.error(`❌ JSON parse error in ${filename}: ${e.message}`);
        return null;
    }
}

const files = {
    '700_p6': { data: loadJS('level_700_p6.js'), type: 'p6', level: 700 },
    '700_p7': { data: loadJS('level_700_p7.js'), type: 'p7', level: 700 },
    '800_p5': { data: loadJS('level_800_p5.js'), type: 'p5', level: 800 },
    '800_p6': { data: loadJS('level_800_p6.js'), type: 'p6', level: 800 },
    '800_p7': { data: loadJS('level_800_p7.js'), type: 'p7', level: 800 },
    '900_p5': { data: loadJS('level_900_p5.js'), type: 'p5', level: 900 },
    '900_p6': { data: loadJS('level_900_p6.js'), type: 'p6', level: 900 },
    '900_p7': { data: loadJS('level_900_p7.js'), type: 'p7', level: 900 },
};

const issues = [];
const warnings = [];
const stats = {};
const allIds = new Set();

function addIssue(file, id, msg) { issues.push({ file, id, msg }); }
function addWarning(file, id, msg) { warnings.push({ file, id, msg }); }

// ── Check Part 5 ──
function checkP5(file, data, level) {
    let count = 0;
    let followUpCount = 0;
    const vocabWords = [];

    for (const q of data) {
        count++;
        // ID duplication
        if (allIds.has(q.id)) addIssue(file, q.id, `重複ID`);
        allIds.add(q.id);

        // Required fields
        if (!q.question) addIssue(file, q.id, `questionが空`);
        const opts = Array.isArray(q.options) ? q.options : Object.values(q.options || {});
        if (!opts || opts.length !== 4) addIssue(file, q.id, `optionsが4つでない (${opts?.length})`);
        if (!q.correct) addIssue(file, q.id, `correctが未定義`);
        if (!q.translation) addWarning(file, q.id, `translationが未定義`);
        if (!q.explanation) addIssue(file, q.id, `explanationが未定義`);

        // Correct answer must be in options
        if (opts && q.correct && !opts.includes(q.correct)) {
            addIssue(file, q.id, `正解「${q.correct}」がoptionsに含まれていない`);
        }

        // Question must have blank marker
        if (q.question && !q.question.includes('-------') && !q.question.includes('---')) {
            addWarning(file, q.id, `questionに空所マーカー(-------)がない`);
        }

        // Explanation should be Japanese
        if (q.explanation && !/[ぁ-んァ-ヶ一-龥]/.test(q.explanation)) {
            addIssue(file, q.id, `explanationが日本語でない`);
        }

        // Hint check
        if (!q.hint || !q.hint.focus || !q.hint.rule) {
            addWarning(file, q.id, `hintのfocusまたはruleが不足`);
        }

        // Distractor/followUp check
        if (q.distractors) {
            for (const [key, dist] of Object.entries(q.distractors)) {
                if (dist.followUpQuestion) {
                    followUpCount++;
                    const fq = dist.followUpQuestion;
                    if (allIds.has(fq.id)) addIssue(file, fq.id, `followUp重複ID`);
                    allIds.add(fq.id);
                    if (!fq.question) addIssue(file, fq.id, `followUp questionが空`);
                    const fOpts = Array.isArray(fq.options) ? fq.options : Object.values(fq.options || {});
                    if (fOpts && fq.correct && !fOpts.includes(fq.correct)) {
                        addIssue(file, fq.id, `followUp正解がoptionsに含まれていない`);
                    }
                }
            }
        } else {
            addWarning(file, q.id, `distractorsがない`);
        }

        // Collect vocab for level analysis
        if (q.question) {
            const words = q.question.match(/[a-zA-Z'-]+/g) || [];
            vocabWords.push(...words);
        }
    }

    stats[file] = { count, followUpCount, type: 'p5' };
}

// ── Check Part 6 ──
function checkP6(file, data, level) {
    let passageCount = 0;
    let blankCount = 0;
    let sentenceInsertionCount = 0;

    for (const p of data) {
        passageCount++;
        if (allIds.has(p.id)) addIssue(file, p.id, `重複ID`);
        allIds.add(p.id);

        if (!p.passage) addIssue(file, p.id, `passageが空`);
        if (p.type !== 'toeic_part6') addIssue(file, p.id, `typeが"toeic_part6"でない: ${p.type}`);

        // Check blanks
        if (!p.blanks || !Array.isArray(p.blanks)) {
            addIssue(file, p.id, `blanksが配列でない`);
            continue;
        }

        if (p.blanks.length !== 4) {
            addIssue(file, p.id, `blanksが4つでない (${p.blanks.length})`);
        }

        for (const b of p.blanks) {
            blankCount++;

            if (!b.options || b.options.length !== 4) {
                addIssue(file, `${p.id}/${b.id}`, `optionsが4つでない`);
            }
            if (!b.correct) addIssue(file, `${p.id}/${b.id}`, `correctが未定義`);
            if (b.options && b.correct && !b.options.includes(b.correct)) {
                addIssue(file, `${p.id}/${b.id}`, `正解「${b.correct}」がoptionsに含まれていない`);
            }
            if (!b.explanation) addIssue(file, `${p.id}/${b.id}`, `explanationが未定義`);
            if (b.explanation && !/[ぁ-んァ-ヶ一-龥]/.test(b.explanation)) {
                addIssue(file, `${p.id}/${b.id}`, `explanationが日本語でない`);
            }

            // Check if blank marker exists in passage
            if (p.passage && b.id && !p.passage.includes(`[${b.id}]`)) {
                addIssue(file, `${p.id}/${b.id}`, `passage内に[${b.id}]マーカーがない`);
            }

            // Sentence insertion detection
            if (b.correct && b.correct.length > 30 && b.correct.includes('.')) {
                sentenceInsertionCount++;
            }
        }
    }

    stats[file] = { passageCount, blankCount, sentenceInsertionCount, type: 'p6' };
}

// ── Check Part 7 ──
function checkP7(file, data, level) {
    let passageCount = 0;
    let questionCount = 0;
    let evidenceIssues = 0;

    for (const p of data) {
        passageCount++;
        if (allIds.has(p.id)) addIssue(file, p.id, `重複ID`);
        allIds.add(p.id);

        if (!p.passage) addIssue(file, p.id, `passageが空`);
        if (p.type !== 'toeic_part7') addIssue(file, p.id, `typeが"toeic_part7"でない: ${p.type}`);

        if (!p.questions || !Array.isArray(p.questions)) {
            addIssue(file, p.id, `questionsが配列でない`);
            continue;
        }

        if (p.questions.length < 2) {
            addWarning(file, p.id, `questionsが2問未満 (${p.questions.length})`);
        }

        for (const q of p.questions) {
            questionCount++;

            if (!q.question) addIssue(file, `${p.id}/${q.q_id}`, `questionが空`);
            if (!q.options || q.options.length !== 4) {
                addIssue(file, `${p.id}/${q.q_id}`, `optionsが4つでない`);
            }
            if (!q.correct) addIssue(file, `${p.id}/${q.q_id}`, `correctが未定義`);

            // Check correct in options
            if (q.options && q.correct && !q.options.includes(q.correct)) {
                addIssue(file, `${p.id}/${q.q_id}`, `正解「${q.correct}」がoptionsに含まれていない`);
            }

            // Explanation Japanese check
            if (q.explanation && !/[ぁ-んァ-ヶ一-龥]/.test(q.explanation)) {
                addWarning(file, `${p.id}/${q.q_id}`, `explanationが日本語でない`);
            }

            // Evidence highlight check
            if (q.evidence_highlight && p.passage) {
                // Normalize whitespace for comparison
                const normalizedPassage = p.passage.replace(/\s+/g, ' ').toLowerCase();
                const normalizedEvidence = q.evidence_highlight.replace(/\s+/g, ' ').toLowerCase();
                // Check if evidence exists in passage (allow partial match)
                if (!normalizedPassage.includes(normalizedEvidence.substring(0, Math.min(30, normalizedEvidence.length)))) {
                    evidenceIssues++;
                    addWarning(file, `${p.id}/${q.q_id}`, `evidence_highlightがpassage内に見つからない: "${q.evidence_highlight.substring(0, 40)}..."`);
                }
            }
        }
    }

    stats[file] = { passageCount, questionCount, evidenceIssues, type: 'p7' };
}

// ── Level Difficulty Analysis ──
function analyzeDifficulty(file, data, type, level) {
    const analysis = { level, file };
    
    if (type === 'p5') {
        // Analyze vocabulary complexity
        const advancedVocab = [
            'ameliorate', 'exacerbate', 'juxtapose', 'circumvent', 'promulgate',
            'corroborate', 'proliferate', 'delineate', 'unprecedented', 'notwithstanding',
            'pursuant', 'aforementioned', 'commensurate', 'expedite', 'facilitate',
            'implement', 'comprehensive', 'stringent', 'provisional', 'substantiate'
        ];
        
        let advancedCount = 0;
        let hasInversion = 0;
        let hasSubjunctive = 0;
        let hasParticiple = 0;
        
        for (const q of data) {
            const text = (q.question || '').toLowerCase() + ' ' + (q.explanation || '').toLowerCase();
            
            for (const word of advancedVocab) {
                if (text.includes(word)) advancedCount++;
            }
            if (/倒置|inversion|倒置構文/.test(q.explanation || '')) hasInversion++;
            if (/仮定法|subjunctive|仮定法過去/.test(q.explanation || '')) hasSubjunctive++;
            if (/分詞構文|分詞形容詞|participle/.test(q.explanation || '')) hasParticiple++;
        }
        
        analysis.advancedVocabHits = advancedCount;
        analysis.inversionQuestions = hasInversion;
        analysis.subjunctiveQuestions = hasSubjunctive;
        analysis.participleQuestions = hasParticiple;
        
        // Level appropriateness check
        if (level >= 800 && advancedCount < 3) {
            addWarning(file, 'LEVEL', `800+レベルなのに高難度語彙が少ない (${advancedCount}個)`);
        }
        if (level >= 900 && hasInversion < 2) {
            addWarning(file, 'LEVEL', `900レベルなのに倒置問題が少ない (${hasInversion}個)`);
        }
    }
    
    if (type === 'p6') {
        let sentenceInsertCount = 0;
        let vocabCount = 0;
        let grammarCount = 0;
        
        for (const p of data) {
            for (const b of (p.blanks || [])) {
                const expl = (b.explanation || '').toLowerCase();
                if (/文挿入/.test(b.explanation || '')) sentenceInsertCount++;
                if (/語彙|コロケーション/.test(b.explanation || '')) vocabCount++;
                if (/品詞|時制|倒置/.test(b.explanation || '')) grammarCount++;
            }
        }
        
        analysis.sentenceInsert = sentenceInsertCount;
        analysis.vocab = vocabCount;
        analysis.grammar = grammarCount;
        
        if (sentenceInsertCount < 5) {
            addWarning(file, 'LEVEL', `文挿入問題が少ない (${sentenceInsertCount}個/10パッセージ中)`);
        }
    }
    
    if (type === 'p7') {
        let doublePassages = 0;
        let triplePassages = 0;
        let inferenceQuestions = 0;
        
        for (const p of data) {
            if ((p.passage || '').includes('===')) {
                const parts = p.passage.split('===');
                if (parts.length >= 3) triplePassages++;
                else doublePassages++;
            }
            for (const q of (p.questions || [])) {
                if (/推論|infer|imply|suggest|most likely/.test((q.question || '') + (q.explanation || ''))) {
                    inferenceQuestions++;
                }
            }
        }
        
        analysis.doublePassages = doublePassages;
        analysis.triplePassages = triplePassages;
        analysis.inferenceQuestions = inferenceQuestions;
        
        if (level >= 800 && doublePassages < 2) {
            addWarning(file, 'LEVEL', `800+レベルなのにダブルパッセージが少ない (${doublePassages}個)`);
        }
        if (level >= 900 && triplePassages < 1) {
            addWarning(file, 'LEVEL', `900レベルなのにトリプルパッセージがない`);
        }
    }
    
    return analysis;
}

// ═══════════════════════════════════════════════════════════════
// RUN CHECKS
// ═══════════════════════════════════════════════════════════════
console.log('═'.repeat(60));
console.log('🔍 TOEIC Quality Audit');
console.log('═'.repeat(60));

const diffAnalysis = [];

for (const [key, { data, type, level }] of Object.entries(files)) {
    if (!data) {
        console.log(`⚠️  ${key}: ファイルが見つからないか読み込みエラー`);
        continue;
    }
    
    console.log(`\n📋 ${key} (${data.length} items)`);
    
    if (type === 'p5') checkP5(key, data, level);
    if (type === 'p6') checkP6(key, data, level);
    if (type === 'p7') checkP7(key, data, level);
    
    const diff = analyzeDifficulty(key, data, type, level);
    diffAnalysis.push(diff);
}

// ═══════════════════════════════════════════════════════════════
// REPORT
// ═══════════════════════════════════════════════════════════════
console.log('\n' + '═'.repeat(60));
console.log('📊 統計サマリー');
console.log('═'.repeat(60));

for (const [key, s] of Object.entries(stats)) {
    if (s.type === 'p5') {
        console.log(`  ${key}: ${s.count}問 (followUp: ${s.followUpCount}問)`);
    } else if (s.type === 'p6') {
        console.log(`  ${key}: ${s.passageCount}パッセージ, ${s.blankCount}空所 (文挿入: ${s.sentenceInsertionCount})`);
    } else if (s.type === 'p7') {
        console.log(`  ${key}: ${s.passageCount}パッセージ, ${s.questionCount}設問 (evidence問題: ${s.evidenceIssues})`);
    }
}

console.log('\n' + '═'.repeat(60));
console.log('🎯 難易度分析');
console.log('═'.repeat(60));
for (const a of diffAnalysis) {
    console.log(`\n  【${a.level}】${a.file}:`);
    if (a.advancedVocabHits !== undefined) {
        console.log(`    高難度語彙: ${a.advancedVocabHits}, 倒置: ${a.inversionQuestions}, 仮定法: ${a.subjunctiveQuestions}, 分詞: ${a.participleQuestions}`);
    }
    if (a.sentenceInsert !== undefined) {
        console.log(`    文挿入: ${a.sentenceInsert}, 語彙: ${a.vocab}, 文法: ${a.grammar}`);
    }
    if (a.doublePassages !== undefined) {
        console.log(`    ダブル: ${a.doublePassages}, トリプル: ${a.triplePassages}, 推論: ${a.inferenceQuestions}`);
    }
}

// Issues
if (issues.length > 0) {
    console.log('\n' + '═'.repeat(60));
    console.log(`🚨 重大な問題: ${issues.length}件`);
    console.log('═'.repeat(60));
    for (const i of issues) {
        console.log(`  ❌ [${i.file}] ${i.id}: ${i.msg}`);
    }
} else {
    console.log('\n✅ 重大な問題は見つかりませんでした！');
}

if (warnings.length > 0) {
    console.log('\n' + '═'.repeat(60));
    console.log(`⚠️  警告: ${warnings.length}件`);
    console.log('═'.repeat(60));
    for (const w of warnings) {
        console.log(`  ⚠️  [${w.file}] ${w.id}: ${w.msg}`);
    }
}

console.log('\n' + '═'.repeat(60));
console.log(`📝 総合: ${issues.length}件の問題, ${warnings.length}件の警告`);
console.log('═'.repeat(60));
