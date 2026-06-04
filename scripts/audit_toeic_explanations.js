/**
 * TOEIC Explanation Quality Audit
 * Checks: existence, language, distractor coverage, consistency, length
 */
const fs = require('fs');
const path = require('path');
const DATA_DIR = path.join(__dirname, '..', 'frontend', 'src', 'data', 'courses', 'toeic_reading');

function loadJS(filename) {
    const fp = path.join(DATA_DIR, filename);
    if (!fs.existsSync(fp)) return null;
    const c = fs.readFileSync(fp, 'utf-8');
    const m = c.match(/export const \w+ = (\[[\s\S]*\]);/);
    if (!m) return null;
    try { return JSON.parse(m[1]); } catch { return null; }
}

const files = {
    '700_p5':  { data: loadJS('level_700_p5.js'),  type: 'p5', level: 700 },
    '700_p6':  { data: loadJS('level_700_p6.js'),  type: 'p6', level: 700 },
    '700_p7':  { data: loadJS('level_700_p7.js'),  type: 'p7', level: 700 },
    '800_p5':  { data: loadJS('level_800_p5.js'),  type: 'p5', level: 800 },
    '800_p6':  { data: loadJS('level_800_p6.js'),  type: 'p6', level: 800 },
    '800_p7':  { data: loadJS('level_800_p7.js'),  type: 'p7', level: 800 },
    '900_p5':  { data: loadJS('level_900_p5.js'),  type: 'p5', level: 900 },
    '900_p6':  { data: loadJS('level_900_p6.js'),  type: 'p6', level: 900 },
    '900_p7':  { data: loadJS('level_900_p7.js'),  type: 'p7', level: 900 },
};

const issues = [];
const warnings = [];
const stats = {};

function issue(f, id, msg) { issues.push(`❌ [${f}] ${id}: ${msg}`); }
function warn(f, id, msg)  { warnings.push(`⚠️  [${f}] ${id}: ${msg}`); }

const JP = /[ぁ-んァ-ヶ一-龥]/;

// ── P5 explanation checks ──
function checkP5(file, data, level) {
    const s = { total: 0, noExpl: 0, noJP: 0, short: 0, noDistractorCoverage: 0, noHint: 0, noTranslation: 0, followUpNoExpl: 0, avgLen: 0, samples: [] };
    
    for (const q of data) {
        s.total++;
        const opts = Array.isArray(q.options) ? q.options : Object.values(q.options || {});
        
        // 1. Explanation exists?
        if (!q.explanation || q.explanation.trim() === '') {
            issue(file, q.id, '解説が空');
            s.noExpl++;
            continue;
        }
        
        // 2. Japanese?
        if (!JP.test(q.explanation)) {
            issue(file, q.id, '解説が日本語でない');
            s.noJP++;
        }
        
        // 3. Length check
        const len = q.explanation.length;
        s.avgLen += len;
        if (len < 30) {
            warn(file, q.id, `解説が短すぎる (${len}文字)`);
            s.short++;
        }
        
        // 4. Does explanation mention wrong options?
        const wrongOpts = opts.filter(o => o !== q.correct);
        const mentionsWrong = wrongOpts.filter(o => {
            // Check if the wrong option text appears in explanation
            const optText = o.replace(/^[A-D]\.\s*/, ''); // strip label if any
            return q.explanation.includes(optText) || q.explanation.includes(`(${opts.indexOf(o) === 0 ? 'A' : opts.indexOf(o) === 1 ? 'B' : opts.indexOf(o) === 2 ? 'C' : 'D'})`) || q.explanation.includes(`'${optText}'`);
        });
        if (mentionsWrong.length === 0) {
            warn(file, q.id, '解説が不正解の選択肢に言及していない');
            s.noDistractorCoverage++;
        }
        
        // 5. Does explanation mention the correct answer?
        const correctText = q.correct.replace(/^[A-D]\.\s*/, '');
        if (!q.explanation.includes(correctText) && !q.explanation.includes(`'${correctText}'`)) {
            warn(file, q.id, `解説が正解「${correctText.substring(0,20)}」に言及していない`);
        }
        
        // 6. Hint check
        if (!q.hint) {
            warn(file, q.id, 'hintがない');
            s.noHint++;
        } else if (typeof q.hint === 'object') {
            if (!q.hint.focus) warn(file, q.id, 'hint.focusがない');
            if (!q.hint.rule) warn(file, q.id, 'hint.ruleがない');
        } else if (typeof q.hint === 'string' && q.hint.length < 5) {
            warn(file, q.id, 'hintが短すぎる');
        }
        
        // 7. Translation check
        if (!q.translation || q.translation.trim() === '') {
            warn(file, q.id, '和訳がない');
            s.noTranslation++;
        } else if (!JP.test(q.translation)) {
            warn(file, q.id, '和訳が日本語でない');
        }
        
        // 8. FollowUp explanation check
        if (q.distractors) {
            for (const [key, dist] of Object.entries(q.distractors)) {
                if (dist.followUpQuestion) {
                    const fq = dist.followUpQuestion;
                    if (!fq.explanation || fq.explanation.trim() === '') {
                        issue(file, fq.id || `${q.id}_fu`, 'followUp解説が空');
                        s.followUpNoExpl++;
                    } else if (!JP.test(fq.explanation)) {
                        issue(file, fq.id || `${q.id}_fu`, 'followUp解説が日本語でない');
                    }
                    if (!fq.translation) {
                        warn(file, fq.id || `${q.id}_fu`, 'followUp和訳がない');
                    }
                }
                // customMessage check
                if (!dist.customMessage || dist.customMessage.trim() === '') {
                    warn(file, `${q.id}/${key}`, 'customMessageが空');
                }
            }
        }
        
        // Collect samples (first 2 and last 1)
        if (s.total <= 2 || s.total === data.length) {
            s.samples.push({
                id: q.id,
                question: (q.question || '').substring(0, 80),
                correct: q.correct,
                explLen: len,
                explPreview: q.explanation.substring(0, 120) + '...',
                hasTranslation: !!q.translation,
                hasHint: !!q.hint,
                wrongMentioned: mentionsWrong.length,
                totalWrong: wrongOpts.length
            });
        }
    }
    
    s.avgLen = s.total > 0 ? Math.round(s.avgLen / s.total) : 0;
    stats[file] = s;
}

// ── P6 explanation checks ──
function checkP6(file, data, level) {
    const s = { total: 0, blanks: 0, noExpl: 0, noJP: 0, short: 0, noHint: 0, avgLen: 0, samples: [] };
    
    for (const p of data) {
        s.total++;
        if (!p.blanks || !Array.isArray(p.blanks)) continue;
        
        for (const b of p.blanks) {
            s.blanks++;
            
            if (!b.explanation || b.explanation.trim() === '') {
                issue(file, `${p.id}/${b.id}`, '解説が空');
                s.noExpl++;
                continue;
            }
            
            if (!JP.test(b.explanation)) {
                issue(file, `${p.id}/${b.id}`, '解説が日本語でない');
                s.noJP++;
            }
            
            const len = b.explanation.length;
            s.avgLen += len;
            if (len < 15) {
                warn(file, `${p.id}/${b.id}`, `解説が短すぎる (${len}文字)`);
                s.short++;
            }
            
            if (!b.hint) {
                warn(file, `${p.id}/${b.id}`, 'hintがない');
                s.noHint++;
            }
            
            // Sample first passage
            if (s.total <= 1) {
                s.samples.push({
                    id: `${p.id}/${b.id}`,
                    correct: (b.correct || '').substring(0, 40),
                    explLen: len,
                    explPreview: b.explanation.substring(0, 120) + '...',
                });
            }
        }
    }
    
    s.avgLen = s.blanks > 0 ? Math.round(s.avgLen / s.blanks) : 0;
    stats[file] = s;
}

// ── P7 explanation checks ──
function checkP7(file, data, level) {
    const s = { total: 0, questions: 0, noExpl: 0, noJP: 0, short: 0, noHint: 0, avgLen: 0, samples: [] };
    
    for (const p of data) {
        s.total++;
        if (!p.questions || !Array.isArray(p.questions)) continue;
        
        for (const q of p.questions) {
            s.questions++;
            
            if (!q.explanation || q.explanation.trim() === '') {
                issue(file, `${p.id}/${q.q_id}`, '解説が空');
                s.noExpl++;
                continue;
            }
            
            if (!JP.test(q.explanation)) {
                issue(file, `${p.id}/${q.q_id}`, '解説が日本語でない');
                s.noJP++;
            }
            
            const len = q.explanation.length;
            s.avgLen += len;
            if (len < 15) {
                warn(file, `${p.id}/${q.q_id}`, `解説が短すぎる (${len}文字)`);
                s.short++;
            }
            
            if (!q.hint) {
                warn(file, `${p.id}/${q.q_id}`, 'hintがない');
                s.noHint++;
            } else if (typeof q.hint === 'string' && !JP.test(q.hint)) {
                warn(file, `${p.id}/${q.q_id}`, 'hintが日本語でない');
            }
            
            // Check correct mentioned
            const correctText = (q.correct || '').replace(/^[A-D]\.\s*/, '');
            if (correctText && !q.explanation.includes(correctText.substring(0, Math.min(20, correctText.length)))) {
                warn(file, `${p.id}/${q.q_id}`, `解説が正解に言及していない可能性`);
            }
            
            if (s.total <= 1) {
                s.samples.push({
                    id: `${p.id}/${q.q_id}`,
                    question: (q.question || '').substring(0, 60),
                    correct: (q.correct || '').substring(0, 40),
                    explLen: len,
                    explPreview: q.explanation.substring(0, 120) + '...',
                });
            }
        }
    }
    
    s.avgLen = s.questions > 0 ? Math.round(s.avgLen / s.questions) : 0;
    stats[file] = s;
}

// ═══════════════════════════════════════════════════════════════
// RUN
// ═══════════════════════════════════════════════════════════════
console.log('═'.repeat(60));
console.log('📝 TOEIC 解説品質チェック');
console.log('═'.repeat(60));

for (const [key, { data, type, level }] of Object.entries(files)) {
    if (!data) { console.log(`⚠️  ${key}: not found`); continue; }
    if (type === 'p5') checkP5(key, data, level);
    if (type === 'p6') checkP6(key, data, level);
    if (type === 'p7') checkP7(key, data, level);
}

// ── Summary Table ──
console.log('\n' + '═'.repeat(60));
console.log('📊 解説サマリー');
console.log('═'.repeat(60));
console.log('');
console.log('ファイル         | 問題数 | 解説なし | 非日本語 | 短すぎ | hintなし | 平均長');
console.log('─'.repeat(75));

for (const [key, s] of Object.entries(stats)) {
    const count = s.blanks || s.questions || s.total;
    console.log(
        `${key.padEnd(17)}| ${String(count).padEnd(7)}| ${String(s.noExpl).padEnd(9)}| ${String(s.noJP).padEnd(9)}| ${String(s.short).padEnd(7)}| ${String(s.noHint).padEnd(9)}| ${s.avgLen}字`
    );
}

// ── Samples ──
console.log('\n' + '═'.repeat(60));
console.log('🔬 サンプル問題の解説プレビュー');
console.log('═'.repeat(60));

for (const [key, s] of Object.entries(stats)) {
    if (s.samples && s.samples.length > 0) {
        console.log(`\n--- ${key} ---`);
        for (const sample of s.samples) {
            console.log(`  📌 ${sample.id}`);
            if (sample.question) console.log(`     Q: ${sample.question}...`);
            console.log(`     正解: ${sample.correct}`);
            console.log(`     解説(${sample.explLen}字): ${sample.explPreview}`);
            if (sample.wrongMentioned !== undefined) {
                console.log(`     不正解言及: ${sample.wrongMentioned}/${sample.totalWrong}`);
            }
        }
    }
}

// ── Issues ──
if (issues.length > 0) {
    console.log('\n' + '═'.repeat(60));
    console.log(`🚨 重大な問題: ${issues.length}件`);
    console.log('═'.repeat(60));
    issues.forEach(i => console.log(`  ${i}`));
} else {
    console.log('\n✅ 解説の重大な問題は見つかりませんでした！');
}

if (warnings.length > 0) {
    console.log('\n' + '═'.repeat(60));
    console.log(`⚠️  警告: ${warnings.length}件`);
    console.log('═'.repeat(60));
    warnings.forEach(w => console.log(`  ${w}`));
}

console.log('\n' + '═'.repeat(60));
console.log(`📝 総合: ${issues.length}件の問題, ${warnings.length}件の警告`);
console.log('═'.repeat(60));
