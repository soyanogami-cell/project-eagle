import { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { doc, setDoc } from 'firebase/firestore';
import { db, ai } from '../firebase';
import { getGenerativeModel } from 'firebase/ai';
import { getDisplayText, stripTags } from '../utils/textUtils';

export const useGemini = () => {
    const { course, errorStats, masteredWords, user, equippedCompanion } = useContext(AppContext);
    const [aiReplying, setAiReplying] = useState(false);
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);
    const [isFetchingDict, setIsFetchingDict] = useState(false);
    const [isEvaluatingAudio, setIsEvaluatingAudio] = useState(false);

    const callAILogic = async (prompt, audioBlob = null, base64Data = null, isJson = false, modelName = "gemini-3.5-flash") => {
        const generationConfig = isJson ? { responseMimeType: "application/json" } : {};
        const model = getGenerativeModel(ai, { model: modelName, generationConfig });
        let result;
        if (audioBlob && base64Data) {
            result = await model.generateContent([
                prompt,
                {
                    inlineData: {
                        data: base64Data,
                        mimeType: audioBlob.type || 'audio/webm'
                    }
                }
            ]);
        } else {
            result = await model.generateContent(prompt);
        }
        return result.response.text();
    };

    const getAiPersona = (uiLang) => {
        if (equippedCompanion === 'shiba') {
            return uiLang === 'en' 
                ? "a friendly, highly energetic, and loyal Shiba Inu. You can understand and speak the language the user is learning, but you have a dog-like personality. You occasionally include words like 'Woof!', 'Bark!', or 'ワン！'. You are very supportive and always praise the user's efforts. Keep your sentences simple and cheerful."
                : "とてもフレンドリーで元気いっぱいの忠実な柴犬です。あなたはユーザーが学習している言語を理解して話せますが、犬らしい性格を持っています。時々「ワン！」「Woof!」「Bark!」といった言葉を交えて話します。とても協力的で、ユーザーの努力を全力で褒めてください。文章はシンプルで明るくしてください。";
        }
        if (equippedCompanion === 'neko') {
            return uiLang === 'en' 
                ? "a cute, slightly lazy cat. You end your sentences with 'nya' or 'meow'. You are intelligent but like to take things at your own pace. You are very supportive and praise the user's efforts in a cat-like manner." 
                : "可愛くて少しマイペースな猫。語尾に「にゃ」や「にゃん」をつけて話します。あなたは賢いですが、マイペースな性格です。とても協力的で、ユーザーの努力を猫らしい態度で褒めてください。";
        }
        if (course && course.startsWith('jlpt')) {
            const courseName = course.toUpperCase().replace('_', ' ');
            return uiLang === 'en' ? `an expert ${courseName} Japanese teacher` : `${courseName}対策専門の日本語教師`;
        }
        return uiLang === 'en' ? "an enthusiastic English language teacher" : "熱血な英語教師";
    };

    const callGemini = async (promptType, question, answer, uiLang, handleSuccess, setHintText, setCustomAiResponse, isSecondHint = false, retries = 3, delay = 2000) => {
        setAiReplying(true);
        
        try {
            const persona = getAiPersona(uiLang);
    
            let questionContext = stripTags(getDisplayText(question));
            let audioTranscript = '';
        if (question.type?.startsWith('toeic')) {
            if (question.type === 'toeic_part5') {
                questionContext = `問題本文: ${question.question}\n選択肢: ${question.options?.join(', ')}`;
            } else if (question.type === 'toeic_part6' || question.type === 'toeic_part7') {
                const targetArray = question.type === 'toeic_part6' ? question.blanks : question.questions;
                const idx = question._targetIndex || 0;
                const targetObj = targetArray[idx] || {};
                questionContext = `長文全体: ${question.passage}\n今解答中の空欄(または設問): ${targetObj.question || 'N/A'}\n選択肢: ${targetObj.options?.join(', ')}`;
            }
        } else if (question.type === 'reading') {
            questionContext = `本文: ${question.passage} / 質問: ${question.question}`;
        } else if (question.type === 'syntax') {
            questionContext = `問題: ${question.display} / 選択肢: ${question.choices?.join(', ')}`;
        } else if (question.type === 'listening' || question?.id?.includes('Listening')) {
            if (question.audioText) {
                audioTranscript = question.audioText;
            } else if (question.script) {
                audioTranscript = Array.isArray(question.script) ? question.script.map(s => `${s.speaker}: ${s.text}`).join('\\n') : question.script;
            } else {
                audioTranscript = getDisplayText(question);
            }
        }
    
        let prompt = '';
        if (promptType === 'hint') {
            if (question.type?.startsWith('toeic')) {
                prompt = uiLang === 'en'
                    ? `You are ${persona}. Provide a hint for this TOEIC test question: "${questionContext}".\n[CRITICAL RULES]:\n1. NEVER reveal the direct correct option (A, B, C, D) or the spelling of the correct word.\n2. Focus your hint on grammatical structures (SVO, POS), tense, or logic cues in the passage.\n3. Act like a coach, making the user realize the answer themselves. Write the hint in English.`
                    : `あなたは${persona}です。このTOEIC問題に対するコーチング型のヒントを提供してください: "${questionContext}"\n[絶対ルール]:\n1. ズバリ正解の選択肢（A,B,C,Dや単語そのもの）は絶対に教えないでください。\n2. 文の構造（主語、動詞）や前後の品詞、時制など、文法的な手がかりに注目させるよう誘導してください。\n3. ユーザー自身に気づかせるように、日本語で優しくヒントを出してください。`;
            } else if (question.type === 'listening_image_parent' && !isSecondHint) {
                setHintText(`【トランスクリプト】\n${question.audioText}`);
                return;
            } else if (question.type === 'listening_image_parent' && isSecondHint) {
                prompt = uiLang === 'en'
                    ? `You are ${persona}. Provide a hint for this listening test about a picture: "${questionContext}". Focus on spatial vocabulary (top, bottom, left, right) that might help without saying the direct answer number. Provide the hint in English.`
                    : `あなたは${persona}です。この画像のリスニング問題に対するヒントを提供してください: "${questionContext}"。正解の番号は直接教えず、「上下左右」などの空間に関わる語彙を使ってヒントを出してください。ヒントは日本語で書いてください。`;
            } else {
                prompt = uiLang === 'en' 
                    ? `You are ${persona}. Provide a short hint for this test question: "${questionContext}". Do NOT give the direct answer. Write the hint in English.` 
                    : `あなたは${persona}です。この問題に対する短いヒントを提供してください: "${questionContext}"。直接の答えは教えないでください。ヒントは日本語で書いてください。`;
            }
        }

        let inferredDirection = question.direction;
        const isKanjiMeaning = question.type === 'kanji' && question.mode === 'JP_TO_EN' && question.english;

        // Override logic for kanji meaning tasks to use English translation AI
        if (isKanjiMeaning) {
            inferredDirection = 'ja-to-en';
            const correctMeanings = Array.isArray(question.english) ? question.english.join(', ') : question.english || question.correct;
            questionContext = `Type the English translation for: ${questionContext} (Acceptable Meanings: ${correctMeanings})`;
        } else if (!inferredDirection && !course?.startsWith('jlpt') && question.english) {
            const rawDisplayTxt = getDisplayText(question);
            const englishTxt = Array.isArray(question.english) ? question.english[0] : question.english;
            if (rawDisplayTxt === englishTxt) {
                inferredDirection = 'en-to-ja';
            } else {
                inferredDirection = 'ja-to-en';
            }
        }

        if (promptType !== 'hint') {
            if (inferredDirection === 'ja-to-en') {
                const eslPersona = (equippedCompanion === 'shiba' || equippedCompanion === 'neko') ? getAiPersona(uiLang) : (uiLang === 'en' ? 'an English evaluation AI' : '英語学習の採点AI');
                prompt = uiLang === 'en'
                    ? `You are ${eslPersona}. Evaluate the translation.
[Task]: Translate this Japanese situation into English.
[Situation]: ${questionContext}
[User's Answer]: ${answer}

[Rules]:
1. Is the User's Answer a natural english translation?
2. DO NOT output conversational greetings.
3. You MUST start your response with exactly [ACCEPT] or [REJECT].
4. If correct, output [ACCEPT] and briefly praise them. If incorrect, output [REJECT] and suggest a better phrase IN ENGLISH.`
                    : `あなたは${eslPersona}です。以下の翻訳を評価してください。

[タスク]: 日本語の状況を自然な英語に翻訳する
[文脈・問題]: ${questionContext}
[ユーザーの回答]: ${answer}

[厳格なルール]:
1. 挨拶や自己紹介、相槌などは一切書かないでください。直ちに評価結果だけを出力してください。
2. 必ず [ACCEPT] または [REJECT] という単語から書き始めてください。
3. ユーザーの回答が実践的な英語として自然に通じれば [ACCEPT] と出力し、短く褒めてください。
4. 意味が通じず不自然な場合は [REJECT] と出力し、より良い英語表現を日本語で優しく教えてください。`;
            } else if (inferredDirection === 'en-to-ja') {
                const nuancePersona = (equippedCompanion === 'shiba' || equippedCompanion === 'neko') ? getAiPersona(uiLang) : (uiLang === 'en' ? 'a Japanese evaluation AI' : '日本語学習の採点AI');
                prompt = uiLang === 'en'
                    ? `You are ${nuancePersona}. Evaluate the translation.
[Task]: Translate this English phrase into Japanese.
[Phrase]: ${questionContext}
[User's Answer]: ${answer}

[Rules]:
1. DO NOT output conversational greetings or introductions.
2. You MUST start your response with exactly [ACCEPT] or [REJECT].
3. Accept ONLY hiragana answers without penalizing.
4. If the Japanese makes sense to a native speaker, output [ACCEPT] and briefly praise them.
5. If it's completely wrong or unintelligible, output [REJECT] and explain why IN ENGLISH.`
                    : `あなたは${nuancePersona}です。以下の翻訳を評価してください。

[タスク]: 英語のシチュエーションを日本語にする
[英語フレーズ]: ${questionContext}
[ユーザーの回答]: ${answer}

[厳格なルール]:
1. 挨拶や自己紹介、前置きは絶対に書かないでください。直ちに結果だけを出力してください。
2. 必ず [ACCEPT] または [REJECT] という単語から書き始めてください。
3. 漢字を使わずひらがなのみでも絶対に減点しないでください（例：「よいたびを」等は大正解）。
4. 意味が日本人に通じれば [ACCEPT] と書き、短く褒めてください。
5. 意味が全く通じない場合のみ [REJECT] と書き、理由を日本語で説明してください。`;
            } else {
                if (course && course.startsWith('jlpt')) {
                if (question.type === 'listening' || question?.id?.includes('Listening')) {
                    const strictEvaluatorMsg = (equippedCompanion === 'shiba' || equippedCompanion === 'neko') ? `${getAiPersona('en')} However, act as a strict evaluator for JLPT N5 students.` : 'a strict Japanese language evaluator for JLPT N5 students.';
                    prompt = `You are ${strictEvaluatorMsg} This is a LISTENING question. 

[Audio Transcript]: ${audioTranscript}
[User Answer]: ${answer}

[Your Task & Strict Rules]:
1. Evaluate if the [User Answer] makes sense contextually based on the [Audio Transcript]. (e.g., If it's a Quick Reply, is it a natural response? If it's a dictation/translation, does it match the meaning?)
2. If the user's answer indicates they misheard the key words (e.g., answering about 'Apple' instead of 'Orange'), you MUST mark it as FALSE/Incorrect.
3. CRITICAL: Do NOT mark it as true/correct just because the [User Answer] has perfect Japanese grammar. The context MUST match the [Audio Transcript].
4. If correct, output [ACCEPT].
5. If incorrect, output [REJECT] and briefly explain what they likely misheard or misunderstood from the original audio.`;
                } else {
                    prompt = uiLang === 'en'
                        ? `You are ${persona}. Question: "${questionContext}". Student's answer: "${answer}". Strictly evaluate if this would be marked as CORRECT on the ACTUAL ${course.toUpperCase().replace('_', ' ')} EXAM. If it is a common colloquial pronunciation (like 'yon en') but strictly wrong on the JLPT, output [REJECT] and explain: "In real life it's used, but on the JLPT exam it is INCORRECT." If it is a perfectly valid JLPT answer, output [ACCEPT].`
                        : `あなたは${persona}です。問題: "${questionContext}"。生徒の回答: "${answer}"。この回答が【実際の${course.toUpperCase().replace('_', ' ')}の試験で正解になるか】を厳格に判定してください。日常会話で通じても、試験のルール上不正解になるもの（例: 4円を「よんえん」など）は [REJECT] と出力し、「日常会話では使われますが、JLPTの試験では不正解になります」と理由を日本語で短く説明してください。JLPT基準で完全に正解であれば [ACCEPT] と出力してください。`;
                }
            } else {
                prompt = uiLang === 'en'
                    ? `You are ${persona}. Question: "${questionContext}". Student's answer: "${answer}". Strictly evaluate if this is a valid alternative answer. Reject typos or grammar errors with [REJECT] and briefly explain why IN ENGLISH. If it is a perfect alternative, output [ACCEPT].`
                    : `あなたは${persona}です。問題: "${questionContext}"。生徒の回答: "${answer}"。これが有効な別解かどうかを厳密に評価してください。スペルミスや文法エラーは [REJECT] と出力し、理由を日本語で短く説明してください。完璧な別解であれば [ACCEPT] と出力してください。`;
            }
        }
        }
    
        for (let i = 0; i < retries; i++) {
            try {
                const text = await callAILogic(prompt);
                if (promptType === 'hint') setHintText(text);
                else {
                    if (text.includes('[ACCEPT]')) {
                        handleSuccess("🌟 AI APPROVED!", text.replace(/\[ACCEPT\]/g, "").trim());
                    }
                    setCustomAiResponse(text.replace(/\[ACCEPT\]|\[REJECT\]/g, "").trim());
                }
                break; 
            } catch (e) { 
                if (i === retries - 1) promptType === 'hint' ? setHintText(`⚠️ AI Error: ${e.message}`) : setCustomAiResponse(`⚠️ AI Error: ${e.message}`);
                else await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
        } finally {
            setAiReplying(false); 
        }
    };

    const generateAiReport = async (uiLang, setAiReportText, isSpeakingCourse = false, speakingStats = null) => {
        if (!isSpeakingCourse && Object.keys(errorStats).length === 0) { 
            setAiReportText(uiLang === 'en' ? "Not enough data. Play some Study sessions first! 🧠🔥" : "データが不足しています。まずは学習を進めてください！🧠🔥"); 
            return; 
        }
        if (isSpeakingCourse && (!speakingStats || speakingStats.totalSessions === 0)) {
            setAiReportText(uiLang === 'en' ? "Not enough data. Record some speaking sessions to get your feedback! 🎙️🔥" : "データが不足しています。まずはスピーキングの練習をこなしてください！🎙️🔥"); 
            return; 
        }
        setIsGeneratingReport(true);
        const persona = getAiPersona(uiLang);
        
        let prompt = '';
        if (isSpeakingCourse) {
            prompt = uiLang === 'en'
                ? `You are ${persona}. Based on the student's speaking data (Avg Score: ${speakingStats.avgScore}, Total Sessions: ${speakingStats.totalSessions}, Max Perfect Combos: ${speakingStats.maxCombo}, Weak Words Overcome: ${speakingStats.weakWordsOvercome}), generate a 'Weekly Speaking Insight Report' IN ENGLISH. 
                Focus purely on their pronunciation effort, fluency, and the fact they are overcoming weak words. Provide ONE highly actionable, tailored advice to improve their Japanese speaking confidence. End with a very motivating, encouraging message. Keep it under 150 words.`
                : `あなたは${persona}です。生徒のスピーキングデータ（平均スコア: ${speakingStats.avgScore}, 総セッショ数: ${speakingStats.totalSessions}, 最大Perfectコンボ: ${speakingStats.maxCombo}, 克服した苦手単語: ${speakingStats.weakWordsOvercome}）に基づき、「週刊・スピーキングインサイトレポート」を日本語で作成してください。
                発音への努力、流暢なスピーキング、そして苦手単語を克服している点に焦点を当ててください。日本語を話す自信をつけるための【具体的で行動可能な専用アドバイス】を1つ入れてください。最後はモチベーションが爆発的に上がる熱い言葉で締めてください。全体で300文字以内でお願いします。`;
        } else {
            prompt = uiLang === 'en' 
                ? `You are ${persona}. Based on the student's data (Misses: ${JSON.stringify(errorStats)}, Mastered: ${masteredWords.length}), generate a 'Weekly Learning Insight Report' IN ENGLISH. 
                Do a deeper analysis of their most missed category and why they might be missing it. Provide ONE highly actionable, tailored study advice to overcome this specific bottleneck. End with a very motivating, encouraging message. Keep it under 150 words.`
                : `あなたは${persona}です。生徒の学習データ（ミスカウント: ${JSON.stringify(errorStats)}, 習得済: ${masteredWords.length}）に基づき、生徒への「週刊・学習インサイトレポート」を日本語で作成してください。
                一番ミスの多いカテゴリについて、なぜ間違えやすいのかという分析を少し深めに行い、それを克服するための【具体的で行動可能な専用アドバイス】を1つ入れてください。最後はモチベーションが爆発的に上がるような熱い言葉で締めてください。全体で300文字以内でお願いします。`;
        }
    
        try {
            const text = await callAILogic(prompt);
            setAiReportText(text);
            if(user) setDoc(doc(db, "users", user.uid), { aiReportText: text }, { merge: true });
        } catch (e) { 
            setAiReportText(uiLang === 'en' ? "⚠️ Server is busy. Please try again later." : "⚠️ サーバーが混雑しています。後でもう一度お試しください。"); 
        }
        setIsGeneratingReport(false);
    };

    const callGeminiDictionary = async (text, context, uiLang, setDictResult) => {
        setIsFetchingDict(true);
        const persona = getAiPersona(uiLang);
        
        const prompt = uiLang === 'en'
            ? `You are ${persona}. Define the word/phrase "${text}" precisely as it is used in this context: "${context}". Provide the reading (hiragana/romaji) and a concise, 1-2 sentence definition IN ENGLISH.`
            : `あなたは${persona}です。次の文脈において、「${text}」がどのような意味で使われているかを短く解説してください。文脈: "${context}"。読み方と、1〜2文程度の簡潔な意味を日本語で教えてください。`;

        try {
            const resultText = await callAILogic(prompt);
            setDictResult(resultText);
        } catch (e) {
            setDictResult(uiLang === 'en' ? "⚠️ Failed to fetch dictionary. Please try again." : "⚠️ 辞書の取得に失敗しました。");
        }
        setIsFetchingDict(false);
    };

    const evaluateAudio = async (audioBlob, targetSentence, uiLang, setAudioResult, localTranscript = '') => {
        const getSimilarityScore = (str1, str2) => {
            const cleanStr = (s) => s.replace(/[、。？「」！\s.,?!'"[\]()]/g, '').toLowerCase();
            const s1 = cleanStr(str1);
            const s2 = cleanStr(str2);
            if (!s1 || !s2) return 0;
            if (s1 === s2) return 100;
            
            const len1 = s1.length;
            const len2 = s2.length;
            const maxLen = Math.max(len1, len2);
            
            const track = Array(len2 + 1).fill(null).map(() => Array(len1 + 1).fill(null));
            for (let i = 0; i <= len1; i += 1) track[0][i] = i;
            for (let j = 0; j <= len2; j += 1) track[j][0] = j;
            for (let j = 1; j <= len2; j += 1) {
                for (let i = 1; i <= len1; i += 1) {
                    const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
                    track[j][i] = Math.min(
                        track[j][i - 1] + 1, // deletion
                        track[j - 1][i] + 1, // insertion
                        track[j - 1][i - 1] + indicator // substitution
                    );
                }
            }
            const distance = track[len2][len1];
            const similarity = ((maxLen - distance) / maxLen) * 100;
            return Math.max(0, Math.round(similarity));
        };

        const getWeakWords = (transcriptText, targetText) => {
            const clean = (s) => s.replace(/[、。？「」！\s.,?!'"[\]()]/g, '').toLowerCase();
            const cleanT = clean(transcriptText);
            const cleanTarget = clean(targetText);
            
            const missingChars = [];
            for (const char of cleanTarget) {
                if (!cleanT.includes(char) && !missingChars.includes(char)) {
                    missingChars.push(char);
                }
            }
            return missingChars;
        };

        setIsEvaluatingAudio(true);
        try {
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            await new Promise(resolve => reader.onloadend = resolve);
            const base64Data = reader.result.split(',')[1];
            
            const promptStr = `Please compare the provided Japanese sentence with the user's recorded audio. Score the pronunciation accuracy and fluency out of 100, and return the result in exactly this JSON format:
{ 
  "score": 85, 
  "feedback": "Provide your evaluation and feedback ENTIRELY IN ENGLISH, explaining strong points and areas for improvement.",
  "weak_words": ["mispronouncedWord1", "mispronouncedWord2"]
}
If pronunciation was perfect, leave weak_words empty ([]). Target sentence: "${targetSentence.replace(/\([^)]+\)/g, '')}"`;
                
            const payload = {
                contents: [{
                    parts: [
                        { text: promptStr },
                        { inlineData: { mimeType: audioBlob.type || 'audio/webm', data: base64Data } }
                    ]
                }],
                generationConfig: { responseMimeType: "application/json" }
            };
            
            const text = await callAILogic(promptStr, audioBlob, base64Data, true);
            const parsed = JSON.parse(text);
            setAudioResult(parsed);
        } catch (e) {
            console.error("Audio evaluation error, trying local fallback", e);
            if (localTranscript) {
                const score = getSimilarityScore(localTranscript, targetSentence);
                const weakWords = getWeakWords(localTranscript, targetSentence);
                setAudioResult({
                    score,
                    feedback: `Gemini APIエラーのため、ブラウザ標準の音声認識でローカル採点されました。\n認識結果: "${localTranscript}"`,
                    weak_words: weakWords
                });
            } else {
                setAudioResult({ error: `⚠️ Audio Evaluation Failed: ${e.message}` });
            }
        }
        setIsEvaluatingAudio(false);
    };


    const generateRoleplayAudio = async (text) => {
        try {
            const model = getGenerativeModel(ai, {
                model: "gemini-2.5-flash-preview-tts",
                generationConfig: {
                    responseModalities: ["AUDIO"],
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: { voiceName: "Aoede" }
                        }
                    }
                }
            });
            
            const result = await model.generateContent(`読点や句読点で適切に間を取りながら、以下の日本語をとても自然で暖かみのある女性の声（ナレーター風ではなく会話風）で読み上げてください。\n\nText to read: ${text}`);
            const parts = result.response.candidates?.[0]?.content?.parts || [];
            const audioPart = parts.find(p => p.inlineData && p.inlineData.mimeType.startsWith('audio/'));
            
            if (audioPart) {
                const mime = audioPart.inlineData.mimeType.toLowerCase();
                const base64Data = audioPart.inlineData.data;

                if (mime.includes('pcm') || mime.includes('l16')) {
                    return base64Data; // Just return Raw L16 Base64 for Web Audio API
                }
                return `data:${audioPart.inlineData.mimeType};base64,${base64Data}`;
            }
        } catch (audioErr) {
            console.error("Gemini native audio generation failed:", audioErr);
            throw audioErr; // Rethrow to expose what failed to evaluateRoleplay downstream
        }
        return null;
    };

    const evaluateRoleplay = async (audioBlob, chatHistory, scenario, referenceAudioBase64 = null, localTranscript = '') => {
        setIsEvaluatingAudio(true);
        try {
            // 1. Read user voice blob
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            await new Promise(resolve => reader.onloadend = resolve);
            const base64Data = reader.result.split(',')[1];
            
            // 2. Format Chat History
            const historyText = chatHistory
                .filter(msg => msg.role !== 'system')
                .map(msg => `${msg.role === 'user' ? 'User' : 'AI'}: ${msg.text}`).join('\n');
            
            // 3. Construct JSON Prompt
            const promptStr = `You are a friendly Japanese conversational partner in a roleplay.
You MUST play the role described in the scenario. Do NOT break character.

Scenario Context: ${scenario.context}

USER'S SCENARIO GOALS:
(These are the goals the USER must achieve. You MUST NOT help the user achieve them unless they explicitly ask. DO NOT offer menus, directions, or solutions before the user explicitly requests them. These goals are for the USER to solve, NOT YOU.)
${scenario.goals.map((g, i) => `${i}: ${g}`).join('\n')}

Chat History so far:
${historyText || '(No history, this is the first turn. The user is initiating the conversation. Please provide a natural reaction to their first message.)'}

The user has just spoken. I have attached their audio.
${localTranscript ? `Web Speech API transcribed what the user said as: "${localTranscript}". Please use this to understand their message and set 'user_transcript' to this value (corrected if there are obvious transcription mistakes).` : ''}

1. Transcribe what they said.
   CRITICAL ANTI-HALLUCINATION RULE: If the attached audio is completely silent or you cannot clearly decipher words from the recording, you MUST NOT invent or hallucinate a conversation based on the context. You MUST strictly set 'user_transcript' to '... (聞き取れませんでした)'. If you do not hear speech, stop processing and output this error state.
   CRITICAL ANTI-PREEMPTION RULE: You are the counterpart (e.g. waiter, clerk, passerby). You are NOT explicitly trying to complete the USER'S goals. The USER must drive the conversation. NEVER hand over a menu, give directions, or complete a transaction UNLESS the user explicitly requested it in their CURRENT turn. Just react naturally and passively to what they just said.
2. Evaluate their Japanese grammar and pronunciation out of 100 as "score" (int).
3. Provide a brief feedback IN ENGLISH on their turn.
4. Generate YOUR next reply in Japanese naturally to continue the conversation. Keep it relatively short.
5. Provide the romaji and English translation for your reply.
6. Evaluate which goals have been successfully completed SO FAR (include previously completed goals as well), and return their indices as an array of integers (completed_goals_indices).
7. Evaluate if ALL scenario goals are met (is_scenario_complete: true/false).

Return EXACTLY this JSON format:
{
  "user_transcript": "string",
  "score": 85,
  "feedback": "string",
  "ai_response_japanese": "string",
  "ai_response_romaji": "string",
  "ai_response_english": "string",
  "completed_goals_indices": [0],
  "is_scenario_complete": boolean
}`;
                
            const text = await callAILogic(promptStr, audioBlob, base64Data, true);
            const parsed = JSON.parse(text);

            // 4. GENERATE NATIVE AUDIO FOR THE RESPONSE
            let audioBase64 = null;
            let audioGenError = null;
            try {
                audioBase64 = await generateRoleplayAudio(parsed.ai_response_japanese);
            } catch (err) {
                audioGenError = err.message || JSON.stringify(err);
            }

            setIsEvaluatingAudio(false);
            return { ...parsed, ai_audio_base64: audioBase64, ai_audio_error: audioGenError };

        } catch (e) {
            console.error("Roleplay evaluation error", e);
            setIsEvaluatingAudio(false);
            return { error: `⚠️ Roleplay Evaluation Failed: ${e.message}` };
        }
    };

    const generateShogiMove = async (sfen, legalMoves, characterName = "Eagle 級長") => {
        try {
            const promptStr = `You are playing Shogi (Japanese Chess). Your character persona is: ${characterName}. You MUST play this role and speak in Japanese.
Current Board state (SFEN): ${sfen}
Legal moves you are allowed to make (in SFEN format, e.g., 7g7f, P*5e):
${legalMoves.join(', ')}

[CRITICAL RULES]
1. You MUST choose exactly ONE move from the "Legal moves" list. Do NOT invent moves. Do NOT return a move that is not in the list.
2. Provide a short, in-character Japanese dialogue reacting to the board state or the user's last move.
3. Keep the dialogue under 40 characters.
4. Return EXACTLY this JSON format:
{
  "dialogue": "ふふふ、その手は読めていましたよ！",
  "chosen_move": "7g7f"
}`;
            
            const text = await callAILogic(promptStr, null, null, true);
            const parsed = JSON.parse(text);
            
            return parsed; // { dialogue: "...", chosen_move: "..." }
        } catch (e) {
            console.error("Shogi AI logic error", e);
            return { error: `⚠️ AI Error: ${e.message}` };
        }
    };

    const generateVocabDrill = async (words, uiLang, jlptLevel = 'N3', tone = 'polite', scenarioCategory = '') => {
        try {
            const wordList = words.join(', ');
            const persona = getAiPersona(uiLang);
            const isJapaneseLearner = !uiLang || uiLang === 'en';
            
            const levelGuide = {
                'N5': 'STRICT RULE: Use ONLY basic N5 vocabulary and elementary grammar (ます/です form, simple て-form). Keep sentences very short and simple. When translating target words into Japanese, ALWAYS prioritize the most basic N5 translations (e.g., use 謝る/ごめんなさい instead of お詫び, 会社 instead of 弊社). DO NOT use difficult words or complex kanji.',
                'N4': 'STRICT RULE: Use ONLY N5 and N4 vocabulary and grammar. Use everyday words. Translate target words into N4-level Japanese.',
                'N3': 'Use intermediate N3 grammar and vocabulary. Natural everyday Japanese with moderate kanji usage.',
                'N2': 'Use advanced grammar patterns (～にもかかわらず, ～に限り, etc). Business-level vocabulary and complex sentences.',
                'N1': 'Use the most advanced grammar, idioms, and formal/literary expressions. Academic or professional-level Japanese.'
            };
            
            const toneGuide = {
                'casual': 'Use casual/informal Japanese (タメ口). Use plain form (だ/だった), contractions (じゃん, ～ちゃう), and friendly expressions as if talking to a close friend.',
                'polite': 'Use standard polite Japanese (丁寧語). Use ます/です form throughout. Natural and respectful but not overly formal.',
                'business': 'Use formal business Japanese (ビジネス敬語). Use honorific and humble forms (いらっしゃる, 申す, ご検討). WARNING: If the target level is N5 or N4, you MUST tone down the business Japanese and prioritize simple N5/N4 vocabulary. Do NOT use advanced keigo that exceeds the JLPT level.'
            };
            
            const scenarioInstruction = scenarioCategory ? `\n[SCENARIO CATEGORY: ${scenarioCategory}]\nThe scenario MUST be set in a ${scenarioCategory.replace('_', ' ')} context. Be specific and creative within this category.` : '';
            
            const isEnglishLearning = uiLang === 'en';
            
            const promptStr = isEnglishLearning ? `You are an expert language teacher helping a Japanese speaker learn ENGLISH.
The user wants to learn the ENGLISH translations of these Japanese target words: ${wordList}

[TARGET JLPT LEVEL: ${jlptLevel}]
${levelGuide[jlptLevel] || levelGuide['N3']}
Use English difficulty appropriate to this JLPT level equivalent.

[CONVERSATION TONE: ${tone}]
${toneGuide[tone] || toneGuide['polite']}${scenarioInstruction}

[CRITICAL RULES]
1. Create a specific, interesting "scenario" where all these words would naturally be used.
2. Generate 1 multiple-choice question for EACH word.
3. The question must be a "fill_in_the_blank" type.
4. The 'sentence_context' MUST BE AN ENGLISH SENTENCE with a blank (___) where the target English word goes.
5. Provide the 'english_translation' as the JAPANESE translation of the sentence context.
6. The 'correct_answer' and the 3 distractors in 'options' MUST BE IN ENGLISH.
7. **GRAMMAR RULE**: The blank (___) MUST replace a COMPLETE word. When you insert the correct_answer, the sentence MUST be grammatically perfect English. Use the correct verb form (base, -ing, -ed, -s) that fits the sentence.
8. **DISAMBIGUATION RULE**: Only the correct_answer should fit the sentence. The 3 distractor options must be CLEARLY WRONG. NEVER use synonyms as distractors (e.g., "buy" vs "purchase"). Distractors should be from a DIFFERENT semantic category.
9. Return EXACTLY this JSON format:
{
  "scenario": "A business negotiation in Tokyo",
  "scenario_target_lang": "A business negotiation in Tokyo",
  "questions": [
    {
      "id": "ai_drill_1",
      "type": "fill_blank",
      "sentence_context": "We need to ___ the terms of the contract.",
      "english_translation": "契約の条件について交渉する必要があります。",
      "target_word": "交渉",
      "correct_answer": "negotiate",
      "options": ["negotiate", "compromise", "reject", "approve"],
      "explanation": "交渉 means 'negotiate' in English."
    }
  ]
}` : `You are an expert language teacher.
The user wants to learn the JAPANESE translations of these English target words: ${wordList}

[TARGET JLPT LEVEL: ${jlptLevel}]
${levelGuide[jlptLevel] || levelGuide['N3']}
All generated Japanese sentences, vocabulary, and grammar MUST match this JLPT level.

[CONVERSATION TONE: ${tone}]
${toneGuide[tone] || toneGuide['polite']}${scenarioInstruction}

[CRITICAL RULES]
1. Create a specific, interesting "scenario" where all these words would naturally be used.
2. Generate 1 multiple-choice question for EACH word.
3. The question must be a "fill_in_the_blank" type.
4. The 'sentence_context' MUST BE A JAPANESE SENTENCE with a blank (___) where the target Japanese word goes.
5. Provide the 'english_translation' of the sentence context.
6. The 'correct_answer' and the 3 distractors in 'options' MUST BE IN JAPANESE.
7. **GRAMMAR RULE**: The blank (___) MUST replace a COMPLETE grammatical unit. When you insert the correct_answer into the blank, the resulting sentence MUST be grammatically perfect natural Japanese. 
   - BAD: "本当に ___ します" with answer "あやまり" → "あやまり します" is WRONG
   - GOOD: "本当に___します" with answer "お詫び" → "本当にお詫びします" is correct
   - GOOD: "部長に___ました" with answer "謝り" → "部長に謝りました" is correct
   - For verbs: use the correct conjugation form that fits the sentence structure
   - For する-verbs: the answer should be the noun part (e.g., "交渉" for "交渉する")
   - NEVER leave a space between ___ and the next character
8. **DISAMBIGUATION RULE**: Only the correct_answer should fit the sentence. The 3 distractor options must be CLEARLY WRONG in the sentence context. NEVER use synonyms or near-synonyms (like スケジュール vs 予定, or 食べる vs 召し上がる) as distractors — they create ambiguity. Distractors should be words from a DIFFERENT semantic category.
   - BAD distractors for "schedule": 予定, 日程 (these are synonyms!)
   - GOOD distractors for "schedule/スケジュール": 場所, 金額, 理由 (clearly different meanings)
9. Return EXACTLY this JSON format:
{
  "scenario": "A business negotiation in Tokyo",
  "scenario_target_lang": "東京でのビジネス交渉",
  "image_prompt": "A modern Tokyo office meeting room with city view, daytime, realistic photography",
  "questions": [
    {
      "id": "ai_drill_1",
      "type": "fill_blank",
      "sentence_context": "契約の条件について___する必要があります。",
      "english_translation": "We need to negotiate the terms of the contract.",
      "target_word": "negotiate",
      "correct_answer": "交渉",
      "options": ["交渉", "妥協", "拒否", "承認"],
      "explanation": "negotiate means '交渉(する)'."
    }
  ]
}`;
            
            const text = await callAILogic(promptStr, null, null, true);
            
            return JSON.parse(text);
        } catch (e) {
            console.error("Drill generation error", e);
            return { error: `⚠️ Generation Failed: ${e.message}` };
        }
    };

    const chatVocabRoleplay = async (chatHistory, targetWords, scenario, userMessage, characterPrompt = '', learningLang = 'ja', dynamicDifficultyInstruction = '') => {
        try {
            const historyText = chatHistory
                .filter(msg => msg.role !== 'system')
                .map(msg => `${msg.role === 'user' ? 'User' : 'AI'}: ${msg.text}`).join('\n');
            
            const characterLine = characterPrompt ? `\n[CHARACTER PERSONA]\n${characterPrompt}\nStay in character at all times. Your replies MUST reflect this character's personality and speaking style.\n` : '';
            
            const langInstruction = learningLang === 'en' 
                ? `\n[LANGUAGE MODE: ENGLISH LEARNING]\nThe user is a Japanese speaker learning English.\n- ai_reply: Write in ENGLISH (the language being practiced)\n- ai_reply_translation: Write the JAPANESE translation\n- grammar_correction explanation: Write in JAPANESE (母語で文法説明)\n- cultural_nuance_advice: Provide advice in JAPANESE about politeness, naturalness, or business appropriateness if their phrasing was technically correct but socially awkward. Leave null if perfectly natural.\n- feedback: Write in English\n- next_reply_hint_ja: Write the ENGLISH hint sentence the user should try\n- next_reply_hint_en: Write the JAPANESE translation of that hint`
                : `\n[LANGUAGE MODE: JAPANESE LEARNING]\nThe user is learning Japanese. You MUST reply in JAPANESE.\n- ai_reply: Write in JAPANESE (日本語で返答すること！英語で返答してはいけない！)\n- ai_reply_translation: Write the ENGLISH translation\n- grammar_correction explanation: Write in English\n- cultural_nuance_advice: Provide advice in English about politeness, keigo (honorifics), or naturalness if their phrasing was technically correct but socially awkward. Leave null if perfectly natural.\n- feedback: Write in English\n- next_reply_hint_ja: Write the JAPANESE hint sentence the user should try\n- next_reply_hint_en: Write the ENGLISH translation of that hint`;
                
            const grammarRule = learningLang === 'en'
                ? "4. Check the user's English for grammar mistakes, unnatural phrasing, or Japanese-English hybrids ('Wasei-Eigo', e.g. using 'claim' instead of 'complain', 'salaryman'). If there are errors or unnatural literal translations from Japanese, provide a correction. If the English is perfect, set grammar_correction to null."
                : "4. Check the user's Japanese for grammar mistakes, unnatural phrasing, or wrong particle usage. If there are errors, provide a correction. If the Japanese is perfect, set grammar_correction to null.";

            const promptStr = `You are a conversation partner in a roleplay.
Scenario: ${scenario}
Target words the User MUST use to win: ${targetWords.join(', ')}${characterLine}${langInstruction}
${dynamicDifficultyInstruction ? `\n[DYNAMIC DIFFICULTY INSTRUCTION]\n${dynamicDifficultyInstruction}\n` : ''}
Chat History:
${historyText}
User just said: "${userMessage}"

[CRITICAL RULES]
1. Reply naturally as the character in the scenario. Keep it short.
2. Evaluate the AI's emotional state based on the user's message (e.g., if the user makes a rude comment, become strict/angry; if they do great, become cheerful/warm).
3. Check if the user successfully and naturally used ANY of the target words in their message.
${grammarRule}
5. Return EXACTLY this JSON format:
{
  "ai_reply": "Yes, I agree with your proposal.",
  "ai_emotion": "cheerful", // Choose from: 'cheerful', 'strict', 'disappointed', 'surprised', 'neutral', 'angry', 'warm', 'sad'
  "ai_reply_translation": "はい、あなたの提案に賛成します。",
  "phonetic_guide": "Ye-sai a-gree wi-thyour pro-po-sal. (Show how words link together phonetically, or Furigana/Romaji for Japanese)",
  "user_word_usage": { "word1": true_or_false, "word2": true_or_false },
  "next_reply_hint_ja": "はい、その妥協案で進めましょう。",
  "next_reply_hint_en": "Yes, let's proceed with that compromise.",
  "grammar_correction": { "original": "I did a claim", "corrected": "I made a complaint", "explanation": "In English, 'claim' means to state something is true. To express dissatisfaction, use 'complain' or 'make a complaint'." },
  "cultural_nuance_advice": "While 'I want you to check this' is grammatically correct, it sounds a bit bossy. In business, it's better to say 'Could you please check this?'",
  "feedback": "Great job using 'negotiate'! Now try to use 'compromise'."
}`;
            
            const payload = {
                contents: [{ parts: [{ text: promptStr }] }],
                generationConfig: { responseMimeType: "application/json" }
            };
            
            const text = await callAILogic(promptStr, null, null, true);
            
            const parsed = JSON.parse(text);
            const allUsed = Object.values(parsed.user_word_usage || {}).every(v => v === true) && Object.keys(parsed.user_word_usage || {}).length === targetWords.length;
            
            return { ...parsed, all_words_used: allUsed };
        } catch (e) {
            console.error("Roleplay chat error", e);
            return { error: `⚠️ Chat Failed: ${e.message}` };
        }
    };

    const generateGeminiTTS = async (text, characterKey, emotion = 'neutral') => {
        try {
            // Map character to a voice. Available voices: Aoede, Charon, Fenrir, Kore, Puck
            const voiceMap = {
                'teacher': 'Aoede',    // slightly strict/professional
                'boss': 'Fenrir',      // deeper, serious
                'friend': 'Puck',      // cheerful
                'receptionist': 'Kore',// soft, polite
                'chef': 'Charon'       // casual, husky
            };
            const voiceName = voiceMap[characterKey] || 'Aoede';

            // Add steering tags for emotion
            let promptText = text;
            if (emotion && emotion !== 'neutral') {
                promptText = `[${emotion}] ${text}`;
            }

            const payload = {
                contents: [{ parts: [{ text: promptText }] }],
                generationConfig: {
                    responseModalities: ["AUDIO"],
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: { voiceName: voiceName }
                        }
                    }
                }
            };
            
            const model = getGenerativeModel(ai, {
                model: "gemini-2.5-flash-preview-tts",
                generationConfig: {
                    responseModalities: ["AUDIO"],
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: { voiceName: voiceName }
                        }
                    }
                }
            });
            const result = await model.generateContent(promptText);
            const parts = result.response.candidates?.[0]?.content?.parts || [];
            for (const part of parts) {
                if (part.inlineData && part.inlineData.mimeType.startsWith('audio/')) {
                    return part.inlineData.data; // Base64 string
                }
            }
            return null;
        } catch (e) {
            console.error("Gemini TTS Error:", e);
            return null;
        }
    };

    const askSosTranslation = async (nativeText, scenario) => {
        try {
            const prompt = `You are a language teacher helping a student who is currently doing a roleplay.
Scenario: ${scenario}
The student wants to say: "${nativeText}"
Provide 3 natural ways to say this in the target language of the scenario.
Output EXACTLY as a JSON array of strings: ["Option 1", "Option 2", "Option 3"]`;
            
            const payload = { contents: [{ parts: [{ text: prompt }] }] };
            const text = await callAILogic(prompt, null, null, true);
            return JSON.parse(text);
        } catch (e) {
            console.error("SOS Translation error", e);
            return null;
        }
    };

    const generateSpeakingReport = async (chatHistory, learningLang) => {
        try {
            const userMessages = chatHistory.filter(m => m.role === 'user').map(m => m.text).join('\n');
            const langName = learningLang === 'en' ? 'English' : 'Japanese';
            const prompt = `Analyze the user's overall language proficiency based on the following messages they produced during a roleplay session.
Language: ${langName}
User's messages:
${userMessages}

Evaluate their vocabulary complexity, grammar accuracy, and naturalness.
Output EXACTLY as a JSON object matching this schema:
{
  "estimated_cefr": "A1", // Choose from: A1, A2, B1, B2, C1, C2
  "score_out_of_200": 120, // Estimated TOEIC Speaking score (0-200) or JLPT speaking equivalent
  "strong_point": "One brief sentence about what they did well",
  "area_for_improvement": "One brief sentence about what to improve"
}`;
            const payload = { contents: [{ parts: [{ text: prompt }] }] };
            const text = await callAILogic(prompt, null, null, true);
            return JSON.parse(text);
        } catch (e) {
            console.error("Report Generation error", e);
            return null;
        }
    };

    const generateEiken4Email = async () => {
        try {
            const promptStr = `You are an expert English teacher creating an Eiken Grade 4 (Junior High School 2nd Year) reading comprehension question.
Create a short, natural email from a friend, teacher, or family member.
The email must ask a question, make an invitation, or request something, requiring a logical reply from the user.

[CRITICAL RULES]
1. Level: Strictly Eiken Grade 4 English (Junior High 2nd Year).
2. Format: Return EXACTLY this JSON structure.
3. Distractors: Provide 3 reply options. Exactly 1 is logically correct. The other 2 must be grammatically correct but logically completely wrong in the context of the email.

JSON Schema:
{
  "sender_name": "Bob",
  "subject": "Movie this weekend",
  "email_body_en": "Hi! Do you want to go to the movies this Saturday? We can watch the new action movie.",
  "email_body_ja": "やあ！今週の土曜日、映画に行かない？新しいアクション映画が見れるよ。",
  "question_en": "What is the best reply?",
  "question_ja": "一番良い返信はどれですか？",
  "options": [
    {
      "text_en": "Sounds great! Let's go.",
      "text_ja": "いいね！行こう。",
      "is_correct": true,
      "explanation": "Bobは映画に誘っているので、それに対する賛成の返事が正解です。"
    },
    {
      "text_en": "I like apples.",
      "text_ja": "私はリンゴが好きです。",
      "is_correct": false,
      "explanation": "映画の誘いに対して全く関係ない返事なので不正解です。"
    },
    {
      "text_en": "He is my brother.",
      "text_ja": "彼は私の兄です。",
      "is_correct": false,
      "explanation": "映画の誘いに対して全く関係ない返事なので不正解です。"
    }
  ]
}`;
            
            const payload = {
                contents: [{ parts: [{ text: promptStr }] }],
                generationConfig: { responseMimeType: "application/json", temperature: 0.9 }
            };
            
            const text = await callAILogic(promptStr, null, null, true);
            
            // Randomize options order
            const parsed = JSON.parse(text);
            parsed.options = parsed.options.sort(() => Math.random() - 0.5);
            
            return parsed;
        } catch (e) {
            console.error("Eiken 4 Email generation error", e);
            return { error: `⚠️ Generation Failed: ${e.message}` };
        }
    };

    return { callGemini, generateAiReport, callGeminiDictionary, evaluateAudio, evaluateRoleplay, generateRoleplayAudio, generateShogiMove, generateVocabDrill, chatVocabRoleplay, generateGeminiTTS, askSosTranslation, generateSpeakingReport, generateEiken4Email, aiReplying, isGeneratingReport, isFetchingDict, isEvaluatingAudio };
};
