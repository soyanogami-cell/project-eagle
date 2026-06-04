"""
Rebuild audio for n3_listen_task_custom_007 and _039 (narrator ruby bug fix)
"""
import os, json, re, base64, urllib.request, subprocess, wave, time

OUT_DIR = './frontend/public/assets/audio/n3_custom'
FFMPEG = './frontend/node_modules/ffmpeg-static/ffmpeg'
os.makedirs(OUT_DIR, exist_ok=True)

with open('.env', 'r') as f:
    env = f.read()
cloud_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('GOOGLE_CLOUD_TTS_API_KEY=')][0]
gemini_key = [l.split('=',1)[1].strip() for l in env.split('\n') if l.startswith('REACT_APP_GEMINI_API_KEY=')][0]

CLOUD_TTS_URL = f'https://texttospeech.googleapis.com/v1/text:synthesize?key={cloud_key}'
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key={gemini_key}'

def strip_ruby(text):
    text = re.sub(r'\[(.*?)\]\((.*?)\)', r'\1', text)
    return text.replace('この後', 'このあと')

def cloud_tts(text, rate=0.85, is_end=False):
    if is_end:
        ssml = f'<speak><prosody rate="{rate}"><break time="2s"/>{text}</prosody></speak>'
    else:
        ssml = f'<speak><prosody rate="{rate}"><break time="1.5s"/>{text}<break time="1.5s"/></prosody></speak>'
    payload = {
        'input': {'ssml': ssml},
        'voice': {'languageCode': 'ja-JP', 'name': 'ja-JP-Neural2-B'},
        'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}
    }
    req = urllib.request.Request(CLOUD_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        return base64.b64decode(json.loads(res.read())['audioContent'])

def gemini_tts(text, voice_name, max_retries=10):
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
                for p in data['candidates'][0]['content']['parts']:
                    if 'inlineData' in p:
                        return base64.b64decode(p['inlineData']['data'])
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = min((attempt + 1) * 10, 60)
                print(f"    [429] Rate limited, waiting {wait}s... (attempt {attempt+1}/{max_retries})")
                time.sleep(wait)
            else:
                raise
        except Exception as e:
            wait = min((attempt + 1) * 10, 60)
            print(f"    [Error] {type(e).__name__}, retrying in {wait}s... (attempt {attempt+1}/{max_retries})")
            time.sleep(wait)
    return None

def pcm_to_mp3(pcm_data, mp3_path, sample_rate=24000):
    wav_path = mp3_path.replace('.mp3', '.wav')
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)
    subprocess.run([FFMPEG, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path], capture_output=True)
    os.remove(wav_path)

# Voice assignments from production script
VOICES = {
    "n3_listen_task_custom_007": {"男の上司": "Orus", "女の人": "Aoede"},
    "n3_listen_task_custom_039": {"男の人": "Puck", "女の人": "Zephyr"},
}

# Hardcoded clean data for both questions
TASKS = [
    {
        "id": "n3_listen_task_custom_007",
        "question": "女の人はこのあと、まず何をしなければなりませんか。",
        "lines": [
            {"speaker": "男の上司", "text": "田中さん、来週の月曜の会議の準備、もうできた？"},
            {"speaker": "女の人", "text": "あ、部長。会議の資料は今まとめているところです。あとは会議室の予約をすれば大丈夫です。"},
            {"speaker": "男の上司", "text": "あ、会議室なんだけど、月曜は大きい部屋が全部埋まっていたから、第一会議室を使うことにしたよ。僕がもう予約しておいた。"},
            {"speaker": "女の人", "text": "ありがとうございます。では、あとは資料を仕上げるだけですね。"},
            {"speaker": "男の上司", "text": "うん。あ、それと、出席者の人数が変わったんだ。営業部の山本さんも参加することになったから、資料は8部じゃなくて9部コピーしてくれる？"},
            {"speaker": "女の人", "text": "わかりました。資料を仕上げてから9部コピーしますね。"},
        ]
    },
    {
        "id": "n3_listen_task_custom_039",
        "question": "女の人はこのあと、まず何をしなければなりませんか。",
        "lines": [
            {"speaker": "男の人", "text": "よし、大きい家具はほとんどトラックに乗せたよ。そっちの部屋は終わった？"},
            {"speaker": "女の人", "text": "うん、終わった。残りは台所の食器くらいかな。"},
            {"speaker": "男の人", "text": "じゃあ、その食器を箱に入れてくれる？割れないように新聞紙でくるんでから入れてね。"},
            {"speaker": "女の人", "text": "わかったわ。あ、でもその前に、このゴミ袋を外のゴミ捨て場に持っていっちゃおうかな。邪魔だから。"},
            {"speaker": "男の人", "text": "ゴミは僕が外に荷物を運ぶついでに捨ててくるから、君はそこに置いておいて。食器のほうを急いでお願い。トラックがいっぱいになりそうなんだ。"},
            {"speaker": "女の人", "text": "そうね、じゃあそっちをやるわ。"},
        ]
    }
]

def get_voice(task_id, speaker):
    assignment = VOICES.get(task_id, {})
    for key, voice in assignment.items():
        if key in speaker:
            return voice
    if "男" in speaker: return "Puck"
    return "Kore"

for task in TASKS:
    task_id = task["id"]
    print(f"\n=== Rebuilding {task_id} ===")
    temp_dir = os.path.join(OUT_DIR, f'temp_{task_id[-3:]}')
    os.makedirs(temp_dir, exist_ok=True)
    temp_files = []
    idx = 0

    # 1) Narrator
    print(f"  [Cloud TTS] Narrator: {task['question']}")
    mp3 = cloud_tts(task["question"])
    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
    with open(tp, 'wb') as f: f.write(mp3)
    temp_files.append(tp); idx += 1

    # 2) Dialogue
    for line in task["lines"]:
        voice = get_voice(task_id, line["speaker"])
        print(f"  [Gemini {voice}] {line['speaker']}: {line['text'][:30]}...")
        pcm = gemini_tts(line["text"], voice)
        if pcm:
            tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
            pcm_to_mp3(pcm, tp)
            temp_files.append(tp)
        idx += 1
        time.sleep(3)

    # 3) Narrator repeat
    print(f"  [Cloud TTS] Narrator repeat")
    mp3 = cloud_tts(task["question"], is_end=True)
    tp = os.path.join(temp_dir, f'{idx:03d}.mp3')
    with open(tp, 'wb') as f: f.write(mp3)
    temp_files.append(tp)

    # 4) Concat
    output_path = os.path.join(OUT_DIR, f'{task_id}.mp3')
    list_file = os.path.join(temp_dir, 'filelist.txt')
    with open(list_file, 'w') as f:
        for tf in temp_files:
            f.write(f"file '{os.path.abspath(tf)}'\n")
    subprocess.run([FFMPEG, '-y', '-f', 'concat', '-safe', '0', '-i', list_file,
                    '-codec:a', 'libmp3lame', '-q:a', '2', output_path], capture_output=True)

    for tf in temp_files: os.remove(tf)
    os.remove(list_file)
    os.rmdir(temp_dir)
    print(f"  ✅ {output_path} ({os.path.getsize(output_path):,} bytes)")

print("\n=== All Done ===")
