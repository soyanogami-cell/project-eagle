import fs from 'fs';
import { config } from 'dotenv';
config();

const API_KEY = process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;

if (!API_KEY) {
    console.error("❌ PLEASE SET GEMINI_API_KEY or REACT_APP_GEMINI_API_KEY environment variable.");
    console.error("   export GEMINI_API_KEY='your-key-here'");
    process.exit(1);
}

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

// To prevent duplicates
const generatedKanjiSet = new Set();
const allGeneratedItems = [];

// Pre-load existing N1 kanji from questions_jlpt_n1.js to avoid duplicates
const EXISTING_N1_KANJI = [
    '概念','画期的','矛盾','前提','柔軟','妥協','偏見','獲得','枠組み','見解',
    '風潮','軌道','兆候','錯覚','基盤','権限','本質','証拠','措置','経緯',
    '背景','相互','中枢','倫理','没落','不服','変遷','名誉','弊害',
    // N1 verbs
    '促す','企てる','損なう','伴う','省みる','見なす','覆す','悟る','怠る','遮る',
    '踏まえる','携わる','帯びる','案じる','欺く','操る','挑む','潤う','補う','衰える',
    '絡む','交える','滅びる','免れる','歪む','養う','蘇る','費やす','貫く','凌ぐ',
    // N1 kanji section
    '繊細','斬新','曖昧','顕著','冗談','脆弱','頑丈','厳密','簡潔','膨大',
    '希薄','肥沃','渋滞','逸脱','隔離','拘束','搾取','是正','斡旋','飽和',
    '陳腐','稀有','壮大','卑劣','朗報','凶悪','崇高','俊敏','怠慢','粗暴'
];
EXISTING_N1_KANJI.forEach(k => generatedKanjiSet.add(k));

// Also exclude N2 kanji that overlap
const EXISTING_N2_KANJI = [
    '貢献','妥協','錯覚','摩擦','頻繁','獲得','検討','促進','維持','普及',
    '募集','尊敬','姿勢','把握','展開','効率','考慮','傾向','達成','対処'
];
EXISTING_N2_KANJI.forEach(k => generatedKanjiSet.add(k));

// Round 2: New themed categories to generate remaining kanji
const THEME_CATEGORIES = [
    { theme: "音楽・演奏 (Music & Performance)", hints: "旋律, 和音, 即興, 編曲, 独奏, 協奏, 奏法, 調律, 拍子, 音階" },
    { theme: "天文・宇宙 (Astronomy & Space)", hints: "天体, 恒星, 彗星, 星雲, 銀河, 軸道, 公転, 自転, 赤道, 黄道" },
    { theme: "海洋・水産 (Marine & Fishery)", hints: "潮流, 海峡, 干潟, 暗礁, 深海, 海溝, 海嶺, 湾岸, 沿岸, 海底" },
    { theme: "繊維・衣服 (Textiles & Clothing)", hints: "絹織, 紡績, 裁縫, 染色, 刺繍, 織物, 縫製, 繊維, 漂白, 仕立" },
    { theme: "鉱業・資源 (Mining & Resources)", hints: "採掘, 鉱脈, 鋳造, 精錬, 溶接, 冶金, 銅鉱, 鍛冶, 坑道, 露天" },
    { theme: "数学・論理 (Mathematics & Logic)", hints: "漸近, 収束, 定理, 公理, 命題, 帰結, 推論, 仮説, 証明, 反証" },
    { theme: "外交・条約 (Diplomacy & Treaties)", hints: "使節, 大使, 公使, 領事, 赴任, 召還, 国交, 断交, 協定, 議定" },
    { theme: "災害・防災 (Disaster & Prevention)", hints: "震災, 津波, 避難, 救援, 復旧, 罹災, 被災, 炊出, 仮設, 瓦礫" },
    { theme: "植物・園芸 (Botany & Gardening)", hints: "樹木, 落葉, 常緑, 根茎, 蔓性, 接木, 挿木, 剪定, 播種, 発芽" },
    { theme: "動物・生態 (Animals & Ecology)", hints: "捕食, 擬態, 棲息, 回遊, 越冬, 繁殖, 孵化, 脱皮, 変態, 群棲" },
    { theme: "地理・地形 (Geography & Terrain)", hints: "峡谷, 盆地, 台地, 山麓, 稜線, 渓流, 扇状, 丘陵, 沖積, 段丘" },
    { theme: "印刷・出版 (Printing & Publishing)", hints: "活字, 植字, 校閲, 組版, 活版, 装丁, 刊行, 増刷, 改訂, 絶版" },
    { theme: "通信・情報 (Communication & Info)", hints: "伝達, 暗号, 傍受, 盗聴, 発信, 受信, 配信, 中継, 周波, 変調" },
    { theme: "身体・生理 (Body & Physiology)", hints: "臓器, 骨髄, 筋肉, 軟骨, 腱鞘, 血漿, 脊髄, 網膜, 鼓膜, 甲状" },
    { theme: "薬学・化学 (Pharmacy & Chemistry)", hints: "調剤, 服用, 副作用, 配合, 錠剤, 軟膏, 坐薬, 点滴, 注射, 煎薬" },
    { theme: "演劇・映画 (Theater & Film)", hints: "脚本, 演出, 幕間, 舞台, 客席, 照明, 独白, 台詞, 黒幕, 殺陣" },
    { theme: "税制・会計 (Tax & Accounting)", hints: "徴収, 賦課, 控除, 簿記, 決算, 監査, 減価, 按分, 収支, 歳入" },
    { theme: "武道・格技 (Martial Arts)", hints: "稽古, 師範, 免許, 段位, 当身, 受身, 間合, 残心, 形稽, 打突" },
    { theme: "陶磁・工芸 (Ceramics & Crafts)", hints: "窯元, 釉薬, 素焼, 磁器, 蒔絵, 螺鈿, 七宝, 陶器, 呂色, 金継" },
    { theme: "皇室・貴族 (Imperial & Nobility)", hints: "即位, 譲位, 践祚, 摂政, 関白, 公家, 華族, 爵位, 叙勲, 勅令" },
    { theme: "不動産・土地 (Real Estate & Land)", hints: "抵当, 賃貸, 地価, 更地, 宅地, 分筆, 登記, 測量, 区画, 造成" },
    { theme: "介護・福祉 (Care & Welfare)", hints: "扶養, 扶助, 介助, 看護, 療養, 更生, 矯正, 保護, 養護, 援護" },
    { theme: "気質・性格 (Temperament)", hints: "繊細, 豪胆, 陰鬱, 快活, 朴訥, 生真面目, 偏屈, 闊達, 沈着, 冷徹" },
    { theme: "思考・認知 (Thought & Cognition)", hints: "推察, 洞察, 直感, 思索, 瞑想, 黙考, 熟慮, 思案, 考案, 着想" },
    { theme: "交渉・説得 (Negotiation)", hints: "折衝, 妥結, 譲歩, 決裂, 仲裁, 斡旋, 打診, 根回し, 説諭, 諭旨" },
    { theme: "統計・調査 (Statistics & Survey)", hints: "標本, 偏差, 母集団, 抽出, 相関, 検定, 回帰, 散布, 集計, 尺度" },
    { theme: "責任・義務の表現 (Responsibility)", hints: "瑕疵, 過失, 責務, 怠慢, 義務, 連帯, 賠償, 弁済, 相殺, 求償" },
    { theme: "古語・文語 (Classical Japanese)", hints: "如何, 然り, 畢竟, 須臾, 依拠, 蓋然, 一旦, 抑々, 爾来, 翻って" },
    { theme: "接頭辞・接尾辞の難語 (Complex Affixes)", hints: "未曾有, 不可避, 不可逆, 無尽蔵, 多岐, 一律, 画一, 大幅, 微増, 激減" },
    { theme: "抽象的な状態 (Abstract States)", hints: "膠着, 混沌, 頓挫, 停滞, 飽和, 過渡, 均衡, 乖離, 収束, 拡散" },
    { theme: "対人技術 (Interpersonal Skills)", hints: "配慮, 斟酌, 忖度, 体裁, 社交, 処世, 謙遜, 虚礼, 儀礼, 礼節" },
    { theme: "批評・評論 (Criticism & Review)", hints: "寸評, 酷評, 絶賛, 論評, 批評, 書評, 講評, 評価, 論考, 概説" },
    { theme: "経営・戦略 (Management & Strategy)", hints: "戦略, 方策, 指針, 大綱, 骨子, 要綱, 布石, 伏線, 地盤, 基盤" },
    { theme: "労働・雇用 (Labor & Employment)", hints: "雇用, 解雇, 失業, 就業, 賃金, 俸給, 手当, 昇給, 昇進, 左遷" },
];

async function fetchN1KanjiBatch(batchIndex, batchSize) {
    const themeIndex = (batchIndex - 1) % THEME_CATEGORIES.length;
    const theme = THEME_CATEGORIES[themeIndex];
    
    // Only send last 30 used kanji to keep prompt short
    const recentlyUsed = Array.from(generatedKanjiSet).slice(-30);
    
    const prompt = `
You are an expert Japanese teacher creating a vocabulary test for JLPT N1 Kanji.
Provide a JSON array containing EXACTLY ${batchSize} N1 level Kanji vocabulary items.

THEME FOR THIS BATCH: ${theme.theme}
Use vocabulary related to this theme. Example kanji in this domain (but don't just copy these): ${theme.hints}

CRITICAL RULES:
1. MUST BE STRICTLY N1 LEVEL. Advanced, literary, academic, or specialized terms.
2. ABSOLUTELY DO NOT output any of these already-used kanji: [${recentlyUsed.join(', ')}]
3. NO markdown blocks. Return ONLY valid JSON.
4. Each example sentence MUST use the kanji word naturally in a newspaper/formal context.

JSON Structure for each object:
{
    "id": "n1_k_PLACEHOLDER",
    "kanji": ["漢字単語"],
    "hiragana": ["reading in hiragana"],
    "english": ["meaning1", "meaning2"],
    "reading_options": ["correct_reading", "plausible_wrong1", "plausible_wrong2", "plausible_wrong3"],
    "meaning_options": ["correct_meaning", "plausible_wrong1", "plausible_wrong2", "plausible_wrong3"],
    "exampleSentence": "N1 level sentence using the kanji naturally.",
    "exampleTranslation": "English translation of the sentence."
}

IMPORTANT:
- reading_options[0] MUST be the correct reading
- meaning_options[0] MUST be the correct meaning
- Wrong reading options should be common misreadings (wrong dakuten, wrong vowel length, similar-looking kanji confusion)
- Wrong meaning options should be plausible but incorrect (semantically related but different words)
`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 1.0,
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    try {
        let textResponse = data.candidates[0].content.parts[0].text;
        const parsed = JSON.parse(textResponse);
        return Array.isArray(parsed) ? parsed : null;
    } catch (e) {
        console.error("Failed to parse JSON response:", e);
        return null;
    }
}

async function startGeneration() {
    console.log("🚀 Starting N1 Kanji Generation (100 Tasks / 1000 Items total) 🚀");
    console.log(`📝 Pre-loaded ${generatedKanjiSet.size} existing kanji to avoid duplicates\n`);
    
    const TOTAL_TASKS = 130;
    const ITEMS_PER_TASK = 10;
    
    // Resume from previous progress if exists
    if (fs.existsSync('./tmp_n1_kanji_raw.json')) {
        try {
            const prev = JSON.parse(fs.readFileSync('./tmp_n1_kanji_raw.json', 'utf8'));
            if (Array.isArray(prev) && prev.length > 0) {
                console.log(`📂 Found previous progress: ${prev.length} items. Resuming...`);
                for (const item of prev) {
                    const kanjiWord = item.kanji && item.kanji[0];
                    if (kanjiWord && !generatedKanjiSet.has(kanjiWord)) {
                        generatedKanjiSet.add(kanjiWord);
                        allGeneratedItems.push(item);
                    }
                }
                console.log(`   Loaded ${allGeneratedItems.length} unique items from cache.\n`);
            }
        } catch (e) {
            console.log("⚠️ Could not load previous progress, starting fresh.");
        }
    }

    const startTask = Math.floor(allGeneratedItems.length / ITEMS_PER_TASK) + 1;

    for (let task = startTask; task <= TOTAL_TASKS; task++) {
        if (allGeneratedItems.length >= 1000) {
            console.log(`\n🎯 Already have ${allGeneratedItems.length} items, stopping early.`);
            break;
        }

        console.log(`\n⏳ Running Task ${task}/${TOTAL_TASKS} (Generating ${ITEMS_PER_TASK} Kanji items)...`);
        
        let attempts = 0;
        let batchItems = null;

        while (attempts < 5) {
            try {
                batchItems = await fetchN1KanjiBatch(task, ITEMS_PER_TASK);
                if (batchItems && batchItems.length > 0) {
                    break;
                }
            } catch(e) {
                console.error("Fetch attempt failed:", e.message);
            }
            attempts++;
            const backoff = 15000 * attempts;
            console.log(`Retry attempt ${attempts} (waiting ${backoff/1000}s)...`);
            await sleep(backoff);
        }

        if (!batchItems) {
            console.error(`🚨 Task ${task} completely failed after 5 attempts. Skipping.`);
            continue;
        }

        let addedCount = 0;
        for (const item of batchItems) {
            const kanjiWord = item.kanji && item.kanji[0];
            if (kanjiWord && !generatedKanjiSet.has(kanjiWord)) {
                generatedKanjiSet.add(kanjiWord);
                allGeneratedItems.push(item);
                addedCount++;
            } else if (kanjiWord) {
                console.log(`   ⚠️ Skipping duplicate: ${kanjiWord}`);
            }
        }
        
        console.log(`✅ Task ${task} complete! Added ${addedCount} new unique items. Total generated: ${allGeneratedItems.length}/1000`);
        
        // Save incremental progress
        fs.writeFileSync('./tmp_n1_kanji_raw.json', JSON.stringify(allGeneratedItems, null, 2), 'utf8');
        
        // Sleep to respect rate limits
        await sleep(8000);
    }

    console.log(`\n🎉 Generation complete. Total items: ${allGeneratedItems.length}. Formatting and exporting to 10 volumes...`);
    
    const finalItems = allGeneratedItems.slice(0, 1000);
    
    // Assign proper IDs and tags
    for (let i = 0; i < finalItems.length; i++) {
        finalItems[i].id = `n1_k_${String(i+1).padStart(4, '0')}`;
        finalItems[i].tags = ["n1", "kanji", "advanced"];
    }

    const writeVol = (filename, varName, dataArray) => {
        const content = `// Auto-generated N1 Kanji Vol\nexport const ${varName} = ${JSON.stringify(dataArray, null, 4)};\n`;
        fs.writeFileSync(filename, content, 'utf8');
        console.log(`💾 Saved ${filename} (${dataArray.length} items)`);
    };

    for (let v = 1; v <= 10; v++) {
        const start = (v - 1) * 100;
        const end = v * 100;
        const volData = finalItems.slice(start, end);
        if (volData.length > 0) {
            writeVol(`./frontend/src/data/questions_n1_kanji_vol${v}.js`, `n1_kanji_vol${v}`, volData);
        }
    }
    
    console.log(`\n✨ All N1 Kanji Volumes generated and saved successfully!`);
    console.log(`   Total unique kanji: ${finalItems.length}`);
}

startGeneration();

