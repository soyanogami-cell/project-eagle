import os, json, base64, urllib.request, time

OUT_DIR = './frontend/public/assets/audio/eiken5_mock1'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'

def chirp_tts(text, voice_name="en-US-Journey-F"):
    # Journey voices are Google's highest quality HD voices (formerly known as Chirp)
    # en-US-Journey-F (Female), en-US-Journey-D (Male)
    payload = {
        'input': {'text': text},
        'voice': {'languageCode': 'en-US', 'name': voice_name},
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

def build_audio():
    # Eiken 5 Listening Questions
    tasks = [
        {"id": "eiken5_mock1_l_01", "text": "Thank you."},
        {"id": "eiken5_mock1_l_02", "text": "How are you?"},
        {"id": "eiken5_mock1_l_03", "text": "Nice to meet you."},
        {"id": "eiken5_mock1_l_04", "text": "Girl: Do you like tennis?\nBoy: No, I don't.\nGirl: What sport do you like?\nBoy: I like soccer.\nQuestion: What sport does the boy like?"},
        {"id": "eiken5_mock1_l_05", "text": "Boy: Do you like oranges?\nGirl: Yes, but I like apples best.\nQuestion: What is the girl's favorite food?"},
        {"id": "eiken5_mock1_l_06", "text": "Hello, I am Ken. I have two dogs. I play with them every day.\nQuestion: How many dogs does Ken have?"},
        {"id": "eiken5_mock1_l_07", "text": "I am Mary. I get up at seven o'clock. I eat breakfast at half past seven.\nQuestion: What time does Mary get up?"}
    ]
    
    for t in tasks:
        task_id = t["id"]
        output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
        if os.path.exists(output_path):
            continue
            
        print(f"Generating audio for {task_id} using Chirp 3 HD...")
        # Alternating voices
        voice = "en-US-Journey-D" if "Boy" in t["text"] or "Ken" in t["text"] else "en-US-Journey-F"
        
        mp3 = chirp_tts(t["text"], voice_name=voice)
        if mp3:
            with open(output_path, 'wb') as f:
                f.write(mp3)
            print(f"  -> Saved {output_path}")
        time.sleep(1)

if __name__ == '__main__':
    build_audio()
    print("Done generating Eiken audio.")
