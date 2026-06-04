import os, json, base64, urllib.request, time

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def chirp_tts(text, voice_name="ja-JP-Journey-F"):
    payload = {
        'input': {'text': text},
        'voice': {'languageCode': 'ja-JP', 'name': voice_name},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    for attempt in range(5):
        try:
            req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                return base64.b64decode(json.loads(res.read())['audioContent'])
        except Exception as e:
            print(f"TTS Error: {e}, retrying...")
            time.sleep(2)
    return None

with open('missing_n5_audio.json', 'r') as f:
    missing = json.load(f)

print(f"Starting regeneration of {len(missing)} missing/corrupted N5 audio files using Chirp 3 HD...")

for m in missing:
    text = m['text']
    # some text might have html/ruby or annotations. Let's strip brackets [] if needed.
    import re
    # Remove ruby like [言葉](ことば) -> ことば
    text = re.sub(r'\[.*?\]\((.*?)\)', r'\1', text)
    # Remove other brackets
    text = text.replace('[', '').replace(']', '')

    if not text.strip():
        print(f"Skipping {m['id']} due to empty text.")
        continue

    print(f"[{m['id']}] Text: {text[:30]}...")
    
    # Alternate voice
    voice = "ja-JP-Chirp3-HD-Fenrir" if "男" in text or hash(m['id']) % 2 == 0 else "ja-JP-Chirp3-HD-Aoede"
    
    mp3 = chirp_tts(text, voice_name=voice)
    if mp3:
        with open(m['path'], 'wb') as f:
            f.write(mp3)
        print(f" -> Saved {m['path']}")
    time.sleep(0.5)

print("Done.")
