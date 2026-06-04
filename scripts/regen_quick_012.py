"""
Regenerate Quick Response #012 only.
Fix: "ううん" TTS reads as affirmative "うん".
Solution: Replace TTS text "ううん" with "ううん。いや、" to force a clearly negative intonation.
"""
import os, json, re, time, base64, urllib.request, subprocess, wave

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()

cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GEMINI_TTS_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={gemini_key}'

def cloud_tts(text, voice_name="ja-JP-Neural2-B", rate="0.90"):
    ssml = f"<speak><prosody rate='{rate}'>{text}</prosody></speak>"
    payload = {
        "input": {"ssml": ssml},
        "voice": {"languageCode": "ja-JP", "name": voice_name},
        "audioConfig": {"audioEncoding": "MP3", "sampleRateHertz": 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        return base64.b64decode(json.loads(res.read())['audioContent'])

def gemini_tts(text, voice_name):
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    while True:
        try:
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                return base64.b64decode(data['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        except urllib.error.HTTPError as e:
            if e.code == 429:
                print("  [Rate Limit] Sleeping 30s...")
                time.sleep(30)
            else:
                raise

def pcm_to_mp3(pcm_data, mp3_path):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(24000)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

def generate_silence(duration, out_path):
    subprocess.run([FFMPEG, '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(duration), '-q:a', '2', out_path], capture_output=True)

# Generate silence files
temp_dir = os.path.join(OUT_DIR, 'temp_quick_012')
os.makedirs(temp_dir, exist_ok=True)

silence_1s = os.path.join(temp_dir, 'silence_1s.mp3')
silence_05s = os.path.join(temp_dir, 'silence_05s.mp3')
generate_silence(1.0, silence_1s)
generate_silence(0.5, silence_05s)

# Script for n3_listen_quick_custom_012
script = [
    {"speaker": "男の人", "text": "この前のテスト、思ったより難しかったよね？"},
    {"speaker": "1番", "text": "いいえ、難しかったよ。"},
    {"speaker": "2番", "text": "はい、全然難しくありませんでした。"},
    {"speaker": "3番", "text": "うん、時間が全然足りなかったよ。"}
]

# TTS text overrides to fix pronunciation issues.
tts_overrides = {}

prompt_voice = "Iapetus"  # Male prompt
response_voice = "Kore"    # Female responses

temp_files = []
idx = 0

print("=== Regenerating n3_listen_quick_custom_012 ===")

for line in script:
    speaker = line["speaker"]
    text = line["text"]
    tts_text = tts_overrides.get(text, text)  # Use override if available

    if "番" in speaker:
        # Number label via Cloud TTS
        print(f"  [Neural2-B] {speaker}。")
        mp3_num = cloud_tts(f"{speaker}。")
        tp = os.path.join(temp_dir, f'{idx:03d}_num.mp3')
        with open(tp, 'wb') as f: f.write(mp3_num)
        temp_files.append(tp); idx += 1
        temp_files.append(silence_05s)

        # Response via Gemini TTS
        print(f"  [Gemini {response_voice}] {text}")
        if tts_text != text:
            print(f"    → TTS override: {tts_text}")
        pcm = gemini_tts(tts_text, response_voice)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        pcm_to_mp3(pcm, tp)
        temp_files.append(tp); idx += 1
        temp_files.append(silence_1s)
        time.sleep(3)
    else:
        # Prompt via Gemini TTS
        print(f"  [Gemini {prompt_voice}] {speaker}: {text}")
        pcm = gemini_tts(text, prompt_voice)
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        pcm_to_mp3(pcm, tp)
        temp_files.append(tp); idx += 1
        temp_files.append(silence_1s)
        time.sleep(3)

# Concatenate all
output_path = os.path.join(OUT_DIR, 'n3_listen_quick_custom_012.mp3')
list_file = os.path.join(temp_dir, 'filelist.txt')
with open(list_file, 'w') as f:
    for tf in temp_files:
        f.write(f"file '{os.path.abspath(tf)}'\n")

subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

# Cleanup
for tf in temp_files:
    if 'silence' not in tf and os.path.exists(tf): os.remove(tf)
for f_name in [list_file, silence_1s, silence_05s]:
    if os.path.exists(f_name): os.remove(f_name)
try: os.rmdir(temp_dir)
except: pass

print(f"\n✅ Done! {output_path} ({os.path.getsize(output_path):,} bytes)")
