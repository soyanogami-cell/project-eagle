const fs = require('fs');
const path = require('path');

async function generateHarukaVoices() {
    let apiKey = '';
    try {
        const envFile = fs.readFileSync('frontend/.env', 'utf8');
        const apiKeyMatch = envFile.match(/REACT_APP_GOOGLE_API_KEY=([^\s]+)/);
        if (apiKeyMatch) apiKey = apiKeyMatch[1];
    } catch (e) {}

    if (!apiKey) {
        try {
            const envFile = fs.readFileSync('.env', 'utf8');
            const apiKeyMatch = envFile.match(/REACT_APP_GOOGLE_API_KEY=([^\s]+)/);
            if (apiKeyMatch) apiKey = apiKeyMatch[1];
        } catch (e) {}
    }

    if (!apiKey) {
        console.error("❌ Error: REACT_APP_GOOGLE_API_KEY not found in .env files.");
        return;
    }

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
    const outputDir = path.join(__dirname, '..', 'frontend', 'public', 'assets', 'audio', 'haruka');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const voicePrompts = {
        // --- Correct Answers ---
        "haruka_correct_lvl1_1.mp3": "ふ、フン。正解したからって調子に乗らないでよね！これくらい当然なんだから！",
        "haruka_correct_lvl1_2.mp3": "やるじゃない。まあ、私の徹底した relocation 計画に追いつくには、この程度こなしてもらわないと困るのよ。",
        "haruka_correct_lvl2_1.mp3": "…っ、今のはちょっと綺麗に解けてたわね。べ、別に褒めてるわけじゃないんだから、勘違いしないで！",
        "haruka_correct_lvl2_2.mp3": "あら、正解？フン、少しは packages の箱詰めスピードも上がってきたようね。…よくやったわ。",
        "haruka_correct_lvl3_1.mp3": "すごーい！完璧な解答ね！ふふ、やっぱりあなたは私の見込んだ通りの優秀なパートナーだわ！",
        "haruka_correct_lvl3_2.mp3": "えっ、また正解！？も、もう…そんなに見つめられたら、私のほうが緊張しちゃうじゃない！",

        // --- Incorrect Answers ---
        "haruka_incorrect_lvl1_1.mp3": "ちょっと！何間違えてるのよ！そんなんじゃ Monday（月曜）の引っ越しに間に合わないわよ！",
        "haruka_incorrect_lvl1_2.mp3": "信じられない…！こんな基本文法で間違えるなんて、まさか relocation（移転）書類をシュレッダーにかけた犯人はあなたね！？",
        "haruka_incorrect_lvl2_1.mp3": "あーあ、やっちゃったわね。もう、これじゃ Main Street の渋滞（heavy traffic）みたいに脳内が詰まってるんじゃない？",
        "haruka_incorrect_lvl2_2.mp3": "間違えた原因、ちゃんと復習しなさい！でないと、あなたのデスクだけビルの外のテラス席に配置するわよ！？",
        "haruka_incorrect_lvl3_1.mp3": "ああっ、大丈夫？失敗は成功の母なんだから、次は絶対にクリアできるって信じてるわ！一緒に頑張りましょう！",

        // --- Taps ---
        "haruka_tap_lvl1.mp3": "な、何よ！？急にタップして驚かせないでよね！",
        "haruka_tap_lvl2.mp3": "ちょっと…っ、そんなに触られたら仕事に集中できないじゃない！ば、バカ！",
        "haruka_tap_lvl3.mp3": "ふふ、なーに？私のことがそんなに気になっちゃうの？…可愛いところあるわね。",

        // --- Levelup & Promotion ---
        "haruka_levelup.mp3": "ふん、少しは私との距離が縮まったと思ってるわけ？まあ、親密度レベルアップをお祝いしてあげるわ！",
        "haruka_promotion.mp3": "おめでとう！学習実績が認められて、私の役職もついにワンランク昇進よ！これからも優秀なパートナーでいてね！"
    };

    console.log("==================================================");
    console.log("🚀 STARTING HARUKA-BUCHO HIGH-QUALITY GCP Neural2 TTS GENERATION");
    console.log("   Voice: ja-JP-Neural2-B (Premium Female Cute Voice)");
    console.log(`   Target: ${Object.keys(voicePrompts).length} files ➔ ${outputDir}`);
    console.log("==================================================");

    for (const [filename, text] of Object.entries(voicePrompts)) {
        const outputPath = path.join(outputDir, filename);
        console.log(`Generating ${filename}...`);

        // ピッチを +4.0 (高音で可愛い声)、話速を 1.05 (少しハキハキ) に設定
        const payload = {
            input: { text: text },
            voice: { languageCode: "ja-JP", name: "ja-JP-Neural2-B" },
            audioConfig: { 
                audioEncoding: "MP3",
                pitch: 4.0, // Cute high-pitch
                speakingRate: 1.05 // Lively speed
            }
        };

        try {
            const resp = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!resp.ok) {
                console.error(`❌ Error generating ${filename}: ${resp.status}`);
                const errText = await resp.text();
                console.error(errText);
                continue;
            }

            const data = await resp.json();
            if (data.audioContent) {
                const buffer = Buffer.from(data.audioContent, 'base64');
                fs.writeFileSync(outputPath, buffer);
                console.log(`  ✅ Saved to ${filename} (${buffer.length} bytes)`);
            } else {
                console.warn(`  ⚠️ No audioContent for ${filename}`);
            }
        } catch (e) {
            console.error(`❌ Failed to generate ${filename}:`, e);
        }

        // Rate limit padding
        await new Promise(res => setTimeout(res, 200));
    }

    console.log("\n🎉 All Haruka voices successfully regenerated using GCP Neural2-B!");
    console.log("==================================================");
}

generateHarukaVoices();
