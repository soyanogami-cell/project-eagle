import os
import json
import urllib.request
import base64
import re
import time
import wave
import struct
import subprocess

OUT_DIR = './frontend/public/assets/audio/n3_custom'
os.makedirs(OUT_DIR, exist_ok=True)

# ffmpeg-static path (from frontend node_modules)
FFMPEG_PATH = './frontend/node_modules/ffmpeg-static/ffmpeg'

key = os.environ.get("GEMINI_API_KEY")
if not key:
    try:
        with open(".env", "r") as f:
            for line in f:
                if line.startswith("REACT_APP_GEMINI_API_KEY="):
                    key = line.split("=", 1)[1].strip()
    except Exception:
        pass

if not key:
    print("Error: No API key found.")
    exit(1)

model = "gemini-3.1-flash-tts-preview"
url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"

# ボイスマッピング: キャラクター → 声の種類
# Kore = 落ち着いた女性(年上向き), Aoede = 明るい女性(若い), Puck = 男性, Charon = 低め男性(ナレーター向き)
VOICE_MAP = {
    "narrator": "Aoede",        # ナレーター（JLPT公式は女性ナレーター）
    "male_default": "Puck",     # 男性キャラ
    "female_default": "Kore",   # 女性キャラ（落ち着いた声 = 部長や上司にも適切）
    "female_young": "Leda",     # 若い女性キャラ（ナレーターと被らないよう変更）
}

def get_voice_for_speaker(speaker):
    """話者名からボイスを決定する"""
    s = speaker.lower()
    if "男" in speaker or "夫" in speaker or "父" in speaker or "先生" in speaker and "女" not in speaker:
        return VOICE_MAP["male_default"]
    if "若い女" in speaker or "女の学生" in speaker or "女の子" in speaker:
        return VOICE_MAP["female_young"]
    if "女" in speaker or "母" in speaker or "妻" in speaker:
        return VOICE_MAP["female_default"]
    # 医者、店員等のデフォルト
    if "医者" in speaker or "店員" in speaker:
        return VOICE_MAP["male_default"]
    return VOICE_MAP["narrator"]

def generate_single_line(text, voice_name):
    """1行分のセリフを指定ボイスで生成し、RAW PCMバイナリを返す"""
    payload = {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice_name
                    }
                }
            }
        }
    }

    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req) as response:
                data = json.loads(response.read())
                parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                for p in parts:
                    if "inlineData" in p and p["inlineData"]["mimeType"].startswith("audio/"):
                        return base64.b64decode(p["inlineData"]["data"])
            return None
        except urllib.error.HTTPError as e:
            if e.code == 429:
                print(f"  HTTP 429 Limit hit. Sleeping for 45s (Attempt {attempt+1}/5)...")
                import time
                time.sleep(45)
                continue
            print(f"  HTTP Error: {e.code}")
            return None

def create_silence(duration_ms, sample_rate=24000):
    """無音のRAW PCMデータを生成する（16bit mono）"""
    num_samples = int(sample_rate * duration_ms / 1000)
    return b'\x00\x00' * num_samples

def pcm_to_wav(pcm_data, wav_path, sample_rate=24000):
    """RAW PCMデータをWAVファイルに書き出す"""
    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_data)

def wav_to_mp3(wav_path, mp3_path):
    """WAVファイルをMP3に変換する（ffmpeg-static使用）"""
    subprocess.run([FFMPEG_PATH, '-y', '-i', wav_path, '-codec:a', 'libmp3lame', '-q:a', '2', mp3_path],
                   capture_output=True)

# --- データ読み込み ---
js_path = './frontend/src/data/courses/jlpt_n3/listening_task_custom.js'
with open(js_path, 'r', encoding='utf-8') as f:
    js_text = f.read()

tasks = []
ids = re.findall(r'n3_listen_task_custom_\d{3}', js_text)
ids = list(dict.fromkeys(ids))

for task_id in ids:
    start_idx = js_text.find(f'"{task_id}"')
    if start_idx == -1:
        start_idx = js_text.find(task_id)
    block = js_text[start_idx:start_idx+3000]

    q_match = re.search(r'question:\s*"(.*?)"', block)
    question = q_match.group(1) if q_match else ""

    script_match = re.search(r'(?:\"script\"|script):\s*\[([\s\S]*?)\]\s*,', block)
    lines = []
    if script_match:
        speaker_lines = re.finditer(
            r'(?:"speaker"|speaker):\s*"([^"]+)",\s*(?:"text"|text):\s*"([^"]+)"',
            script_match.group(1)
        )
        for m in speaker_lines:
            lines.append({"speaker": m.group(1), "text": m.group(2)})

    tasks.append({"id": task_id, "question": question, "lines": lines})

print(f"Parsed {len(tasks)} tasks.")

# --- テスト: 1問だけ生成 ---
tests = [t for t in tasks if t["id"] in ["n3_listen_task_custom_029"]]

for task in tests:
    task_id = task["id"]
    print(f"\n=== Generating {task_id} (multi-voice) ===")

    # Safety check
    if not re.match(r"^n3_listen_task_custom_\d{3}$", task_id):
        print(f"Security Error: {task_id}")
        continue

    all_pcm = b''

    # 1) ナレーション（問題文）をナレーター音声で生成
    print(f"  [Narrator] {task['question']}")
    narrator_pcm = generate_single_line(task["question"], VOICE_MAP["narrator"])
    if narrator_pcm:
        all_pcm += narrator_pcm
        all_pcm += create_silence(800)  # 問題文の後に0.8秒の間
    time.sleep(1)

    # 2) 各セリフを話者ごとのボイスで個別生成
    for i, line in enumerate(task["lines"]):
        voice = get_voice_for_speaker(line["speaker"])
        print(f"  [{line['speaker']}] → voice: {voice} | {line['text'][:30]}...")
        line_pcm = generate_single_line(line["text"], voice)
        if line_pcm:
            all_pcm += line_pcm
            all_pcm += create_silence(500)  # セリフ間に0.5秒の間
        time.sleep(1)

    # 3) 問題文をもう一度（JLPT形式：最後にもう一度質問）
    print(f"  [Narrator repeat] {task['question']}")
    repeat_pcm = generate_single_line(task["question"], VOICE_MAP["narrator"])
    if repeat_pcm:
        all_pcm += create_silence(600)
        all_pcm += repeat_pcm
    time.sleep(1)

    # 4) WAVに書き出し → MP3に変換
    wav_path = os.path.join(OUT_DIR, f"{task_id}.wav")
    mp3_path = os.path.join(OUT_DIR, f"{task_id}.mp3")

    pcm_to_wav(all_pcm, wav_path)
    wav_to_mp3(wav_path, mp3_path)
    os.remove(wav_path)

    file_size = os.path.getsize(mp3_path)
    print(f"  [Success] {mp3_path} ({file_size:,} bytes)")

print("\n=== Done ===")
