import os
import sys
import re
import json
import time
import urllib.request
import base64
from dotenv import load_dotenv

sys.stdout.reconfigure(line_buffering=True) if hasattr(sys.stdout, 'reconfigure') else None

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("REACT_APP_GOOGLE_TTS_API_KEY")

import re
import json

def extract_reading_for_tts(text, use_hiragana=False):
    # Convert full-width parentheses to half-width first
    text = text.replace('（', '(').replace('）', ')')
    
    if use_hiragana:
        # HIRAGANA MODE: Matches kanji (+optional okurigana) before parentheses, replaces with reading
        # e.g. "勉強(べんきょう)" -> "べんきょう", "窶れる(やつれる)" -> "やつれる"
        # Pattern: starts with a CJK char, then any mix of CJK/hiragana, then (reading)
        result = re.sub(r'([\u4e00-\u9fff\u3400-\u4dbf][\u4e00-\u9fff\u3400-\u4dbf\u3040-\u309f]*)\(([^)]+)\)', r'\2', text)
    else:
        # KANJI MODE (Default): Strips the ruby parentheses entirely, leaving only Kanji
        # e.g. "勉強(べんきょう)" -> "勉強"
        result = re.sub(r'\(.*?\)', '', text)
        
    # Remove any remaining parentheses just in case
    result = result.replace('(', '').replace(')', '')
    return result

def synthesize(text, voice_code, voice_name, rate=1.0):
    # Sanitize text to prevent TTS from reading punctuation out loud
    if "en-" in voice_code:
        text = text.replace('/', ' or ').replace('(', '').replace(')', '')
    else:
        text = text.replace('/', '、').replace('(', '').replace(')', '')
        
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

def generate_audio_for_level(level_name):
    print(f"\nProcessing level: {level_name.upper()}")
    
    js_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'data', 'typer', f'{level_name}_vocab.js')
    if not os.path.exists(js_path):
        print(f"File {js_path} not found. Skipping.")
        return
        
    # Load exceptions
    exceptions = set()
    exceptions_path = os.path.join(os.path.dirname(__file__), 'exceptions.json')
    if os.path.exists(exceptions_path):
        with open(exceptions_path, 'r', encoding='utf-8') as f:
            exceptions = set(json.load(f))
            
    with open(js_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract JSON array from JS file robustly
    start_idx = content.find('[')
    end_idx = content.rfind(']') + 1
    if start_idx == -1 or end_idx == 0:
        print(f"Could not find JSON array in {js_path}")
        return
        
    array_str = content[start_idx:end_idx]
    try:
        vocab_list = json.loads(array_str)
    except Exception as e:
        print(f"Error parsing JSON in {js_path}: {e}")
        return
    
    output_dir = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'public', 'audio', 'typer', level_name)
    os.makedirs(output_dir, exist_ok=True)
    
    generated_count = 0
    skipped_count = 0

    for word in vocab_list:
        word_id = word["id"]
        japanese = word["japanese"]
        english = word["english"]
        
        # Word Audio
        reading_ja = extract_reading_for_tts(japanese, use_hiragana=True)
        ja_path = os.path.join(output_dir, f"{word_id}_ja.mp3")
        en_path = os.path.join(output_dir, f"{word_id}_en.mp3")
        
        word_generated = False
        try:
            if not os.path.exists(ja_path):
                ja_mp3 = synthesize(reading_ja, "ja-JP", "ja-JP-Chirp3-HD-Despina", rate=0.9)
                with open(ja_path, "wb") as out: out.write(ja_mp3)
                word_generated = True
                
            if not os.path.exists(en_path):
                en_mp3 = synthesize(english, "en-US", "en-US-Chirp3-HD-Puck", rate=1.0)
                with open(en_path, "wb") as out: out.write(en_mp3)
                word_generated = True
        except Exception as e:
            print(f"Error generating word audio for {word_id} ({reading_ja}): {e}")

        # Sentence (Example) Audio
        if "example" in word and word["example"]:
            ex_ja_path = os.path.join(output_dir, f"{word_id}_example_ja.mp3")
            ex_en_path = os.path.join(output_dir, f"{word_id}_example_en.mp3")
            
            try:
                if not os.path.exists(ex_ja_path):
                    reading_ex_ja = extract_reading_for_tts(word["example"], use_hiragana=True)
                    ex_ja_mp3 = synthesize(reading_ex_ja, "ja-JP", "ja-JP-Chirp3-HD-Despina", rate=0.9)
                    with open(ex_ja_path, "wb") as out: out.write(ex_ja_mp3)
                    word_generated = True
                    
                if "example_english" in word and word["example_english"] and not os.path.exists(ex_en_path):
                    ex_en_mp3 = synthesize(word["example_english"], "en-US", "en-US-Chirp3-HD-Puck", rate=1.0)
                    with open(ex_en_path, "wb") as out: out.write(ex_en_mp3)
                    word_generated = True
            except Exception as e:
                print(f"Error generating sentence audio for {word_id}: {e}")

        if word_generated:
            generated_count += 1
            if generated_count % 20 == 0:
                print(f"  -> Generated {generated_count} audio files for {level_name}...")
        else:
            skipped_count += 1

    print(f"Done {level_name.upper()}. Generated for {generated_count} words, Skipped (already exists): {skipped_count}")

levels = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'c2plus']
for level in levels:
    generate_audio_for_level(level)

print("\nAll audio generation complete!")
