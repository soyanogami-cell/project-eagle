import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.join(__dirname, '..');
const vocabPath = path.join(rootDir, 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_vocab.js');
const readingPath = path.join(rootDir, 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_grammar_reading.js');
const listeningPath = path.join(rootDir, 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_listening.js');

async function run() {
    console.log('💡 Generating and injecting non-revealing hints for Eiken Grade 2 Mock Questions...');

    // 1. Vocab Hints
    const { eiken2_mock1_vocab } = await import(vocabPath);
    const updatedVocab = eiken2_mock1_vocab.map(q => {
        const firstLetter = q.correct.charAt(0);
        const length = q.correct.length;
        
        // Extract a clean hint from explanation (remove direct answers like "したがって正解は...")
        let contextHint = '';
        if (q.explanation) {
            const cleanExp = q.explanation
                .replace(/したがって正解は.*です。/g, '')
                .replace(/そのため、.*が正解となります。/g, '')
                .replace(/正解は.*です。/g, '')
                .replace(new RegExp(q.correct, 'gi'), '_____');
            
            // Get first two sentences of explanation as context hint
            const sentences = cleanExp.split('。');
            contextHint = sentences[0] + (sentences[1] ? '。' + sentences[1] : '') + '。';
        }

        return {
            ...q,
            hint: `💡 頭文字: [ ${firstLetter.toUpperCase()} ] で始まる ${length} 文字の単語\n\n📌 文脈の手がかり:\n${contextHint}`
        };
    });
    fs.writeFileSync(vocabPath, `export const eiken2_mock1_vocab = ${JSON.stringify(updatedVocab, null, 2)};\n`, 'utf8');
    console.log('   ✅ Vocab (大問1) hints injected successfully.');

    // 2. Reading / Grammar Hints
    const { eiken2_mock1_grammar_reading } = await import(readingPath);
    const updatedReading = eiken2_mock1_grammar_reading.map(q => {
        const isCloze = q.taskLabel && q.taskLabel.includes('大問2');
        let hint = '';
        
        if (isCloze) {
            hint = `💡 大問2 (空所補充) のヒント:\n空所の前後の文章の「論理的つながり」（因果関係、対比、言い換えなど）に注目しましょう。また、接続詞（However, Therefore, For example など）がヒントになります。`;
        } else {
            // Extact key noun or topic from question
            const topicMatch = q.question.match(/about ([A-Za-z\s]+)\?/);
            const topic = topicMatch ? topicMatch[1] : '設問の内容';
            hint = `💡 大問3 (長文読解) のヒント:\n設問文のキーワード「${topic}」について言及されている段落を、本文中からスキャンして特定しましょう。Eikenの長文読解は通常、設問の順番と本文の段落構成が対応しています。`;
        }

        return {
            ...q,
            hint
        };
    });
    fs.writeFileSync(readingPath, `export const eiken2_mock1_grammar_reading = ${JSON.stringify(updatedReading, null, 2)};\n`, 'utf8');
    console.log('   ✅ Cloze & Reading (大問2-3) hints injected successfully.');

    // 3. Listening Hints
    const { eiken2_mock1_listening } = await import(listeningPath);
    const updatedListening = eiken2_mock1_listening.map(q => {
        const isPart1 = q.taskLabel && q.taskLabel.includes('第1部');
        let hint = '';

        if (isPart1) {
            // Find the last speaker in the dialogue script before the question
            const scriptLines = q.script || [];
            const lastLines = scriptLines.filter(line => line.speaker !== 'N' && line.speaker !== 'Question');
            const keySpeaker = lastLines[lastLines.length - 1]?.speaker === 'M' ? '男性 (M)' : '女性 (F)';
            hint = `💡 リスニング第1部 (会話) のヒント:\n会話全体の流れを聞き取ることが重要ですが、特に会話の終盤における「${keySpeaker}」の発言や提案、承諾の部分に直接のヒントが隠されていることが多いです。`;
        } else {
            hint = `💡 リスニング第2部 (文の内容) のヒント:\n流れる英文のテーマや論理構成（問題提起 → 原因 → 対策など）に注目しましょう。数字や特定の固有名詞、理由を述べる接続表現（because, due to など）が聞き取りの重要ポイントになります。`;
        }

        return {
            ...q,
            hint
        };
    });
    fs.writeFileSync(listeningPath, `export const eiken2_mock1_listening = ${JSON.stringify(updatedListening, null, 2)};\n`, 'utf8');
    console.log('   ✅ Listening (第1-2部) hints injected successfully.');

    console.log('🎉 Hint Injection completed! All questions now have robust, pedagogical, non-revealing hints.');
}

run().catch(err => {
    console.error('Fatal Error during hint injection:', err);
});
