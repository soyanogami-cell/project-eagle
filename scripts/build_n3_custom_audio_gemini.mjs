import fs from 'fs';
import path from 'path';
import { n3_listening_task } from '../frontend/src/data/courses/jlpt_n3/listening_task_custom.js';

const OUT_DIR = './frontend/public/assets/audio/n3_custom';
if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
}

// 必要な環境変数
const KEY = process.env.REACT_APP_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
if (!KEY) {
    console.error("Error: GEMINI_API_KEY is not set.");
    process.exit(1);
}

// Gemini 3.1 Flash 向け音声生成リクエスト（プレビュー）
async function generateGeminiAudio(taskId, textContent) {
    // ユーザー指定の Gemini 3.1 Flash TTS (Preview) をターゲット
    const model = 'gemini-3.1-flash-tts-preview'; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`;

    const payload = {
        contents: [{
            parts: [{ text: textContent }]
        }],
        generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
                // 最新のGemini TTSではAoede/Puck等の声設定のほか、
                // トーンを変えて自然に読ませられる設定が可能
                voiceConfig: {
                    prebuiltVoiceConfig: {
                        voiceName: "Aoede"
                    }
                }
            }
        }
    };

    console.log(`Sending API request for ${taskId}...`);
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (data.error) {
        console.error(`[Error generating ${taskId}]`, data.error);
        return false;
    }

    const audioPart = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData && p.inlineData.mimeType.startsWith('audio/'));
    
    if (audioPart) {
        const base64Data = audioPart.inlineData.data;
        // セーフティ：ファイル名の検証 (Safety Rule 2: Regex lock)
        if (!/^n3_listen_task_custom_\d{3}$/.test(taskId)) {
            console.error(`[Security Error] Generated task ID ${taskId} does not match exact format. Aborting save.`);
            return false;
        }

        const outPath = path.join(OUT_DIR, `${taskId}.mp3`);
        fs.writeFileSync(outPath, Buffer.from(base64Data, 'base64'));
        console.log(`[Success] Saved ${outPath} (${Buffer.byteLength(Buffer.from(base64Data, 'base64'))} bytes)`);
        return true;
    } else {
        console.error(`[Error generating ${taskId}] No audio data found. Raw response:`, JSON.stringify(data, null, 2));
        return false;
    }
}

async function run() {
    // セーフティ: listening_task_custom.js のみからデータを取る
    console.log(`Loaded ${n3_listening_task.length} tasks from custom listening module.`);
    
    // 今回はテストのため先頭の1問のみ処理し、本番のクオリティを確認する
    // 本番運用時はここを n3_listening_task に変更する
    const tasksToProcess = n3_listening_task.slice(0, 1);

    for (const task of tasksToProcess) {
        // 音声の文脈理解を上げるため、ナレーションと会話を明示
        let promptText = `問題ナレーション：\n${task.question}\n\n`;
        promptText += `会話シナリオ：\n`;
        
        for (const line of task.script) {
             promptText += `【${line.speaker}】: ${line.text}\n`;
        }

        // ファイル名は必ずIDと一致させる
        // 例: n3_listen_task_custom_001 => n3_listen_task_custom_001.mp3
        const success = await generateGeminiAudio(task.id, promptText);

        if (!success) {
            console.error("Test failed, stopping execution.");
            break;
        }
        
        // APIレートリミット対策（本番用）
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    console.log("=== Build Complete ===");
}

run();
