import fs from 'fs';

const files = [
    './frontend/src/data/questions_n2_kanji_vol1.js',
    './frontend/src/data/questions_n2_kanji_vol2.js',
    './frontend/src/data/questions_n2_kanji_vol3.js',
    './frontend/src/data/questions_n2_kanji_vol4.js'
];

for (const file of files) {
    let raw = fs.readFileSync(file, 'utf8');
    
    // n2_k_052: 施す
    raw = raw.replace(/"meaning_options": \["charity", "crime", "joke", "help"\]/g, '"meaning_options": ["to give", "crime", "joke", "help"]');
    // n2_k_053: 措置
    raw = raw.replace(/"meaning_options": \["treatment", "disease", "hospital", "doctor"\]/g, '"meaning_options": ["measure", "disease", "hospital", "doctor"]');
    // n2_k_055: 趣旨
    raw = raw.replace(/"meaning_options": \["meaning", "sound", "color", "shape"\]/g, '"meaning_options": ["purpose", "sound", "color", "shape"]');
    // n2_k_057: 着実
    raw = raw.replace(/"meaning_options": \["certain", "fake", "weak", "fast"\]/g, '"meaning_options": ["steady", "fake", "weak", "fast"]');
    // n2_k_058: 偏見
    raw = raw.replace(/"meaning_options": \["discrimination", "equality", "fairness", "love"\]/g, '"meaning_options": ["prejudice", "equality", "fairness", "love"]');
    // n2_k_060: 恒例
    raw = raw.replace(/"meaning_options": \["tradition", "trend", "fashion", "rule"\]/g, '"meaning_options": ["customary", "trend", "fashion", "rule"]');
    // n2_k_120: 指摘
    raw = raw.replace(/"reading_options": \["してき", "しでき", "じてき", "じてき"\]/g, '"reading_options": ["してき", "しでき", "じてき", "してぎ"]');
    // n2_k_206: 通勤
    raw = raw.replace(/"meaning_options": \["commuting", "working from home", "sleeping", "living"\]/g, '"meaning_options": ["commuting to work", "working from home", "sleeping", "living"]');
    // n2_k_267: 老人
    raw = raw.replace(/"english": \["elderly person"\]/g, '"english": ["elderly person", "elderly"]');
    // n2_k_296: 無罪
    raw = raw.replace(/"english": \["innocence", "not guilty"\]/g, '"english": ["innocent", "not guilty"]');
    // n2_k_311: 降車
    raw = raw.replace(/"meaning_options": \["getting off", "boarding", "riding", "jumping"\]/g, '"meaning_options": ["getting off (a train/bus)", "boarding", "riding", "jumping"]');
    // n2_k_312: 満員
    raw = raw.replace(/"meaning_options": \["full", "empty", "lonely", "dark"\]/g, '"meaning_options": ["full (of people)", "empty", "lonely", "dark"]');
    // n2_k_365: 治療
    raw = raw.replace(/"meaning_options": \["treatment", "diagnosis", "injury", "disease"\]/g, '"meaning_options": ["medical treatment", "diagnosis", "injury", "disease"]');
    // n2_k_387: 鑑賞
    raw = raw.replace(/"meaning_options": \["appreciation", "creation", "destruction", "ignoring"\]/g, '"meaning_options": ["appreciation (of art/music)", "creation", "destruction", "ignoring"]');
    // n2_k_395: 録音
    raw = raw.replace(/"meaning_options": \["recording", "playing", "singing", "listening"\]/g, '"meaning_options": ["audio recording", "playing", "singing", "listening"]');
    // n2_k_397: 番組
    raw = raw.replace(/"meaning_options": \["program", "commercial", "news", "movie"\]/g, '"meaning_options": ["television/radio program", "commercial", "news", "movie"]');

    fs.writeFileSync(file, raw, 'utf8');
}
