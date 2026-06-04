import os
import sys
import json
import time
import urllib.request
import base64
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GOOGLE_TTS_API_KEY")

if not api_key:
    print("ERROR: No API key found. Set GOOGLE_API_KEY in .env")
    sys.exit(1)

def synthesize(text, voice_code, voice_name, rate=1.0):
    """Synthesize text to MP3 using Google Cloud TTS."""
    text = text.replace('/', '、').replace('(', '').replace(')', '')
    text = text.replace('…', '').replace('「', '').replace('」', '')
    
    url = f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}"
    payload = {
        "input": {"text": text},
        "voice": {"languageCode": voice_code, "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "speakingRate": rate}
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode('utf-8'),
        headers={'Content-Type': 'application/json'}
    )
    
    retries = 3
    for attempt in range(retries):
        try:
            with urllib.request.urlopen(req, timeout=30) as response:
                res_data = json.loads(response.read().decode())
                return base64.b64decode(res_data['audioContent'])
        except Exception as e:
            time.sleep(2)
            if attempt == retries - 1:
                raise e

# Load all phrases from the JS data file
js_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'questions_positive_japanese.js')

with open(js_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Parse each exported array
import re

categories = [
    'pos_jp_affirmations', 'pos_jp_sos', 'pos_jp_boundaries', 'pos_jp_relaxed',
    'pos_jp_breathing', 'pos_jp_gratitude', 'pos_jp_encourage', 'pos_jp_workplace'
]

# Extract phrases using regex (JS object notation)
phrases = []
# Find all id and kanji pairs
id_pattern = re.compile(r"id:\s*'([^']+)'")
kanji_pattern = re.compile(r"kanji:\s*\[([^\]]+)\]")

lines = content.split('\n')
for line in lines:
    id_match = id_pattern.search(line)
    kanji_match = kanji_pattern.search(line)
    if id_match and kanji_match:
        phrase_id = id_match.group(1)
        # Extract first kanji value
        kanji_raw = kanji_match.group(1)
        # Get first quoted string
        first_kanji = re.search(r"'([^']+)'", kanji_raw)
        if first_kanji:
            phrases.append({
                'id': phrase_id,
                'text': first_kanji.group(1)
            })

print(f"Found {len(phrases)} phrases to generate audio for.\n")

# Output directory
output_dir = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'public', 'audio', 'positive')
os.makedirs(output_dir, exist_ok=True)

# Voice: ja-JP-Chirp3-HD-Despina (same warm female voice used in typer)
VOICE_NAME = "ja-JP-Chirp3-HD-Despina"
VOICE_CODE = "ja-JP"
RATE = 0.85  # Slightly slower for learners

generated = 0
skipped = 0
errors = 0

for phrase in phrases:
    out_path = os.path.join(output_dir, f"{phrase['id']}.mp3")
    
    if os.path.exists(out_path):
        skipped += 1
        continue
    
    try:
        mp3_data = synthesize(phrase['text'], VOICE_CODE, VOICE_NAME, rate=RATE)
        with open(out_path, 'wb') as f:
            f.write(mp3_data)
        generated += 1
        print(f"  ✓ {phrase['id']}: {phrase['text']}")
        
        # Rate limiting: small delay between requests
        if generated % 10 == 0:
            print(f"  -> {generated} generated so far...")
            time.sleep(0.5)
            
    except Exception as e:
        errors += 1
        print(f"  ✗ {phrase['id']}: ERROR - {e}")

print(f"\n{'='*50}")
print(f"Done! Generated: {generated}, Skipped: {skipped}, Errors: {errors}")
print(f"Output: {output_dir}")
