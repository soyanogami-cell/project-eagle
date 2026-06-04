import re
import glob

files = glob.glob('./frontend/src/data/questions_n3_reading_{long,info,mid,short}.js')

# We can find all properties like question, answers, wrong_answers, and their pronunciations.
# Wait, let's just rigorously find and replace specific numeral mismatches in these files.
replacements = {
    "じゅうねん たつと": "10ねん たつと",
    "やくいちまんかい": "やく1まんかい",
    "いちまんとおり": "1まんとおり",
    "いちかつきに": "1かげつに",
    "いちさつも": "1さつも",
    "いちひ10ふん": "1にち10ふん",
    "げつがくいち,に00えん": "げつがく1,200えん",
    "げつがくいち,000えん": "げつがく1,000えん",
    "ちゅうがくせい・こうこうせい）：1,000えん": "しょうちゅうがくせい）：1,000えん", # For n3_r7_05 which had a mismatch
    "18さいいじょう）：いち〇さつまで": "18さいいじょう）：10さつまで",
    "さんさつまで": "3さつまで",
    "ごさつまで": "5さつまで",
    "ごぜん9じ": "ごぜん9じ",
    "ごご7じ": "ごご7じ",
    "げつがくに,500えん": "げつがく2,500えん", # Wait, it was 二5,000
    "げつがく25,000えん": "げつがく25,000えん",
    "しゅういちかい": "しゅう1かい",
    "かくコースいちかい": "かくコース1かい",
    "3にちまえ": "3にちまえ",
    "いち,はち00えん": "1,800えん",
    "いち,よん00えん": "1,400えん",
    "いち,000えん": "1,000えん",
    "きゅう00えん": "900えん",
    "いち,に00えん": "1,200えん",
    "に0:00": "20:00",
    "いち,さん00えん": "1,300えん",
    "いち,いち00えん": "1,100えん",
    "いちはちさい": "18さい",
    "にゅかいきん": "にゅうかいきん",
    "きゅう,はち00えん": "9,800えん",
    "ろく,500えん": "6,500えん",
    "ご,はち00えん": "5,800えん",
    "なな:00": "7:00",
    "にさん:00": "23:00",
    "にいち:00": "21:00",
    "にゅうかいにん": "にゅうかいきん",
    "つきよんかい": "つき4かい",
    
    # n3_r7_13
    "10つき10ひ": "10がつ10か",
    "6つき10ひ": "6がつ10か",
    "7つき15ひ": "7がつ15にち",
    "4つき19ひ": "4がつ19にち",
    "4つき12ひ": "4がつ12にち",
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    if content != new_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for filepath in files:
    process_file(filepath)
