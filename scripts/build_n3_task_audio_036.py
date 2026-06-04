"""
Rebuild audio for n3_listen_task_custom_036 only.
Hybrid: Neural2-B (narrator) + Gemini 3.1 Flash TTS (characters)
"""
import os, json, base64, urllib.request, subprocess, wave, time

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('REACT_APP_GEMINI_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent?key={gemini_key}'

def cloud_tts_narrate(text, rate=0.8, leading_break="1.5s", trailing_break="1.5s"):
    ssml = f'<speak><break time="{leading_break}"/>{text}<break time="{trailing_break}"/></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': rate}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        data = json.loads(res.read())
        return base64.b64decode(data['audioContent'])

def gemini_tts_speak(text, voice_name, max_retries=5):
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req) as res:
                data = json.loads(res.read())
                parts = data['candidates'][0]['content']['parts']
                for p in parts:
                    if 'inlineData' in p:
                        return base64.b64decode(p['inlineData']['data'])
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = 2 ** attempt * 5
                print(f"    [429] Rate limited, waiting {wait}s... (attempt {attempt+1}/{max_retries})")
                time.sleep(wait)
            else:
                raise
    return None

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

# --- Question 036 data ---
TASK_ID = "n3_listen_task_custom_036"
QUESTION = "男の人はこの後、まず何をしなければなりませんか。"
SCRIPT = [
    {"speaker": "女の人", "text": "あと30分で山田さんたちが来ちゃうよ！部屋の片付け、手伝って！"},
    {"speaker": "男の人", "text": "オッケー。じゃあテーブルの上にある服を片付けておくよ。"},
    {"speaker": "女の人", "text": "服は後で私が寝室に持っていくから、そのままにしておいて。それより、玄関に泥がついたブーツが出しっぱなしだから、それを靴箱にしまってほしいの。"},
    {"speaker": "男の人", "text": "わかった。お客さん用のスリッパは出してある？"},
    {"speaker": "女の人", "text": "まだ出していないわ。靴箱の中に入っているから、ブーツをしまう時についでに出して並べておいて。"},
    {"speaker": "男の人", "text": "玄関を片付けて、スリッパを出すんだね。了解。"},
    {"speaker": "女の人", "text": "そう。私はいまからトイレの掃除をしてくるわ。"},
]

def get_voice(speaker):
    if "男" in speaker:
        return "Puck"
    return "Kore"

print(f"=== Rebuilding {TASK_ID} ===")
temp_dir = os.path.join(OUT_DIR, 'temp_036')
os.makedirs(temp_dir, exist_ok=True)
temp_files = []
idx = 0

# 1) Narrator intro
print(f"  [Cloud TTS] Narrator: {QUESTION}")
mp3_bytes = cloud_tts_narrate(QUESTION)
tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
with open(tp, 'wb') as f: f.write(mp3_bytes)
temp_files.append(tp)
idx += 1

# 2) Dialogue
for line in SCRIPT:
    voice = get_voice(line["speaker"])
    print(f"  [Gemini] {line['speaker']} → {voice} | {line['text'][:30]}...")
    pcm = gemini_tts_speak(line["text"], voice)
    if pcm:
        tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
        pcm_to_mp3(pcm, tp)
        temp_files.append(tp)
    else:
        print(f"  [ERROR] No audio returned for {line['speaker']}")
    idx += 1
    time.sleep(1)

# 3) Narrator repeat
print(f"  [Cloud TTS] Narrator repeat")
mp3_bytes = cloud_tts_narrate(QUESTION, leading_break="2s", trailing_break="0.5s")
tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
with open(tp, 'wb') as f: f.write(mp3_bytes)
temp_files.append(tp)

# 4) Concat
output_path = os.path.join(OUT_DIR, f'{TASK_ID}.mp3')
list_file = os.path.join(temp_dir, 'filelist.txt')
with open(list_file, 'w') as f:
    for tf in temp_files:
        f.write(f"file '{os.path.abspath(tf)}'\n")
subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

for tf in temp_files: os.remove(tf)
os.remove(list_file)
os.rmdir(temp_dir)

size = os.path.getsize(output_path)
print(f"  [Success] {output_path} ({size:,} bytes)")
print("=== Done ===")
