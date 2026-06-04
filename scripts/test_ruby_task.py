"""Test ruby annotation on first 3 task comprehension questions for verification"""
import re, json
import pykakasi

kks = pykakasi.kakasi()

# Known exceptions/overrides for pykakasi errors
OVERRIDES = {
    "今日": "きょう",
    "明日": "あした",
    "昨日": "きのう",
    "大人": "おとな",
    "友達": "ともだち",
    "上手": "じょうず",
    "下手": "へた",
    "一人": "ひとり",
    "二人": "ふたり",
    "部屋": "へや",
    "眼鏡": "めがね",
    "今朝": "けさ",
    "一日": "いちにち",
    "一番": "いちばん",
    "荷物": "にもつ",
    "果物": "くだもの",
    "買い物": "かいもの",
    "飲み物": "のみもの",
    "食べ物": "たべもの",
    "お土産": "おみやげ",
    "土産": "みやげ",
    "今度": "こんど",
    "今回": "こんかい",
    "今月": "こんげつ",
    "来月": "らいげつ",
    "先月": "せんげつ",
    "来週": "らいしゅう",
    "先週": "せんしゅう",
    "午前": "ごぜん",
    "午後": "ごご",
    "出張": "しゅっちょう",
    "出発": "しゅっぱつ",
    "会議": "かいぎ",
    "会社": "かいしゃ",
    "会場": "かいじょう",
    "資料": "しりょう",
    "書類": "しょるい",
    "受付": "うけつけ",
    "名前": "なまえ",
    "仕事": "しごと",
    "仕方": "しかた",
    "準備": "じゅんび",
    "予約": "よやく",
    "予定": "よてい",
    "掃除": "そうじ",
    "洗濯": "せんたく",
    "料理": "りょうり",
    "練習": "れんしゅう",
    "勉強": "べんきょう",
    "説明": "せつめい",
    "連絡": "れんらく",
    "相談": "そうだん",
    "質問": "しつもん",
    "返事": "へんじ",
    "挨拶": "あいさつ",
    "紹介": "しょうかい",
    "心配": "しんぱい",
    "残業": "ざんぎょう",
    "経験": "けいけん",
    "結婚": "けっこん",
    "卒業": "そつぎょう",
    "入学": "にゅうがく",
    "引越": "ひっこし",
    "引っ越": "ひっこ",
    "駐車場": "ちゅうしゃじょう",
    "美術館": "びじゅつかん",
    "図書館": "としょかん",
    "体育館": "たいいくかん",
    "交差点": "こうさてん",
    "信号": "しんごう",
    "階段": "かいだん",
    "寝室": "しんしつ",
    "玄関": "げんかん",
    "台所": "だいどころ",
    "靴箱": "くつばこ",
    "食器": "しょっき",
    "新聞紙": "しんぶんし",
    "出席者": "しゅっせきしゃ",
    "営業部": "えいぎょうぶ",
}

def add_ruby_to_text(text):
    """Add ruby annotations [kanji](reading) to Japanese text"""
    if not text or '[' in text:  # Skip if already has ruby
        return text
    
    # First check for multi-char overrides (longest match first)
    result = text
    sorted_overrides = sorted(OVERRIDES.keys(), key=len, reverse=True)
    
    # Build a processed version with overrides applied
    segments = []
    i = 0
    chars = list(result)
    processed = result
    
    # Use pykakasi for conversion
    converted = kks.convert(text)
    
    output = []
    for item in converted:
        orig = item['orig']
        hira = item['hira']
        
        # Check overrides first (for compound words)
        override_reading = None
        for ov_kanji, ov_reading in sorted(OVERRIDES.items(), key=lambda x: len(x[0]), reverse=True):
            if orig == ov_kanji:
                override_reading = ov_reading
                break
        
        if override_reading:
            output.append(f"[{orig}]({override_reading})")
        elif orig == hira or not any('\u4e00' <= c <= '\u9fff' for c in orig):
            # No kanji, keep as-is
            output.append(orig)
        else:
            # Has kanji - add ruby
            # Handle mixed kanji-kana like 片付け -> [片付](かたづ)け
            # Simple approach: annotate the whole token
            output.append(f"[{orig}]({hira})")
    
    return ''.join(output)

# Read the task data file
with open('./frontend/src/data/courses/jlpt_n3/listening_task_custom.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract just the array content
match = re.search(r'export const listeningTaskData = (\[.*\]);', content, re.DOTALL)
if not match:
    print("Could not parse file")
    exit(1)

data = json.loads(match.group(1))

# Test on first 3 questions
for q in data[:3]:
    print(f"\n{'='*60}")
    print(f"ID: {q['id']}")
    print(f"Q: {q['question']}")
    print(f"Q (ruby): {add_ruby_to_text(q['question'])}")
    print()
    for line in q.get('script', q.get('lines', [])):
        orig = line['text']
        ruby = add_ruby_to_text(orig)
        print(f"  {line['speaker']}:")
        print(f"    Original: {orig}")
        print(f"    Ruby:     {ruby}")
