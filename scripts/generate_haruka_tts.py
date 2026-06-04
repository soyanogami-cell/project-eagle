import os
import json
import urllib.request
import base64
import time
import sys
import re

LOG_FILE = "scripts/generate_haruka_tts.log"
os.makedirs("scripts", exist_ok=True)
log_f = open(LOG_FILE, "w", encoding="utf-8")

def log(msg):
    timestamp = time.strftime("[%Y-%m-%d %H:%M:%S]")
    full_msg = f"{timestamp} {msg}"
    print(full_msg)
    log_f.write(full_msg + "\n")
    log_f.flush()

def generate_haruka_voices():
    # Force load the GEMINI_TTS_API_KEY from .env
    key = os.environ.get("GEMINI_TTS_API_KEY")

    if not key:
        try:
            with open(".env", "r") as f:
                content = f.read()
                match = re.search(r"GEMINI_TTS_API_KEY=([^\s]+)", content)
                if match:
                    key = match.group(1).strip()
                    log("🔑 Successfully loaded GEMINI_TTS_API_KEY from .env")
        except Exception as e:
            log(f"  ⚠️ Error reading .env: {e}")

    # Fallback to default keys
    if not key:
        try:
            with open(".env", "r") as f:
                for line in f:
                    if line.startswith("REACT_APP_GEMINI_API_KEY="):
                        key = line.split("=", 1)[1].strip()
                        log("🔑 Loaded fallback REACT_APP_GEMINI_API_KEY from .env")
                        break
        except Exception:
            pass

    if not key:
        log("❌ Error: Valid Gemini API Key not found.")
        return

    # Use gemini-2.5-pro-preview-tts with the provided key!
    model = "gemini-2.5-pro-preview-tts"
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"

    output_dir = "frontend/public/assets/audio/haruka"
    os.makedirs(output_dir, exist_ok=True)

    voice_prompts = {
        # --- Correct Answers ---
        "haruka_correct_lvl1_1.mp3": "In a cute, high-energy anime tsundere girl voice, with slight embarrassment, speak exactly: '\u3075\u3001\u30d5\u30f3\u3002\u6b63\u89e3\u3057\u305f\u304b\u3089\u3063\u3066\u8abf\u5b50\u306b\u4e57\u3089\u306a\u3044\u3067\u3088\u306d\uff01\u3053\u308c\u304f\u3089\u3044\u5f53\u7136\u3093\u3060\u304b\u3089\uff01'",
        "haruka_correct_lvl1_2.mp3": "In a cute, calm but slightly tsundere anime department manager voice, speak exactly: '\u3084\u308b\u3058\u3083\u306a\u3044\u3002\u307e\u3042\u3001\u79c1\u306e\u5fb9\u5e95\u3057\u305f relocation \u8a08\u753b\u306b\u8ffd\u3044\u3064\u304f\u306b\u306f\u3001\u3053\u306e\u7a0b\u5ea6\u3053\u306a\u3057\u3066\u3082\u3089\u308f\u306a\u3044\u3068\u56f0\u308b\u306e\u3088\u3002'",
        "haruka_correct_lvl1_3.mp3": "In a cute, proud, slightly tsundere anime girl voice, speak exactly: '\u3084\u308b\u3058\u3083\u306a\u3044\u3002\u307e\u3042\u3001\u79c1\u306e\u5fb9\u5e95\u3057\u305f\u65e5\u672c\u8a9e\u30ab\u30ea\u30ad\u30e5\u30e9\u30e0\u306b\u3064\u3044\u3066\u304f\u308b\u306a\u3089\u3001\u3053\u308c\u304f\u3089\u3044\u5f53\u7136\u306d\uff01'",
        "haruka_correct_lvl2_1.mp3": "In a cute, extremely blushing, embarrassed, and stuttering anime tsundere girl voice, speak exactly: '\u2026\u3063\u3001\u4eca\u306e\u306f\u3061\u3087\u3063\u3068\u7dad\u9e97\u306b\u89e3\u3051\u3066\u305f\u308f\u306d\u3002\u307e\u3042\u3001\u79c1\u306e\u5fb9\u5e95\u3057\u305f\u30d9\u30eb\u30c8\u3084 packages \u306e\u7bb1\u8a70\u3081\u30b9\u30d4\u30fc\u30c9\u3082\u4e0a\u304c\u3063\u3066\u304d\u305f\u3088\u3046\u306d\u3002\u2026\u3088\u304f\u3084\u3063\u305f\u308f\u3002'",
        "haruka_correct_lvl2_2.mp3": "In a cute, slightly teased and proud anime voice, blushing a bit, speak exactly: '\u3042\u3089\u3001\u6b63\u89e3\uff1f\u30d5\u30f3\u3002\u5c11\u3057\u306f packages \u306e\u7bb1\u8a70\u3081\u30b9\u30d4\u30fc\u30c9\u3082\u4e0a\u304c\u3063\u3066\u304d\u305f\u3088\u3046\u306d\u3002\u2026\u3088\u304f\u3084\u3063\u305f\u308f\u3002'",
        "haruka_correct_lvl2_3.mp3": "In a cute, blushing, and slightly teased anime tsundere girl voice, speak exactly: '\u3042\u3089\u3001\u6b63\u89e3\uff1f\u30d5\u30f3\u3002\u5c11\u3057\u306f\u6f22\u5b57\u306e\u8aad\u307f\u66f8\u304d\u30b9\u30d4\u30fc\u30c9\u3082\u4e0a\u304c\u3063\u3066\u304d\u305f\u3088\u3046\u306d\u3002\u2026\u3088\u304f\u3084\u3063\u305f\u308f\u3002'",
        "haruka_correct_lvl3_1.mp3": "In a very cute, happy, loving, and cheering anime voice, full of joy and admiration, speak exactly: '\u3059\u3054\u30fc\u3044\uff01\u5b8c\u74a7\u306a\u89e3\u7b54\u306d\uff01\u3075\u3075\uff01\u3084\u3063\u3071\u308a\u3042\u306a\u305f\u306f\u79c1\u306e\u898b\u8fbc\u3093\u3060\u901a\u308a\u306e\u512a\u79c0\u306a\u30d1\u30fc\u30c8\u30ca\u30fc\u3060\u308f\uff01'",
        "haruka_correct_lvl3_2.mp3": "In a super cute, extremely flustered, blushing, fast-paced anime girl voice, speak exactly: '\u3048\u3063\u3001\u307e\u305f\u6b63\u89e3\uff01\uff1f\u3082\u3001\u3082\u3046\u2026\u305d\u3093\u306a\u306b\u898b\u3064\u3081\u3089\u308c\u305f\u3089\u3001\u79c1\u306e\u307b\u3046\u304c\u7dca\u5f35\u3057\u3061\u3083\u3046\u3058\u3083\u306a\u3044\uff01'",

        # --- Incorrect Answers ---
        "haruka_incorrect_lvl1_1.mp3": "In a cute, scolding, puffed-up anime tsundere voice, slightly angry but cute, speak exactly: '\u3061\u3087\u3063\u3068\uff01\u4f55\u9593\u9565\u3048\u3066\u308b\u306e\u3088\uff01\u305d\u3093\u306a\u3093\u3058\u3083 Monday \u306e\u5f15\u3063\u8d8a\u3057\u306b\u9593\u306b\u5408\u308f\u306a\u3044\u308f\u3068\uff01'",
        "haruka_incorrect_lvl1_2.mp3": "In a cute, dramatic, shocked, and scolding anime girl voice, speak exactly: '\u4fe1\u3058\u3089\u308c\u306a\u3044\u2026\uff01\u3053\u3093\u306a\u57fa\u672c\u6587\u6cd5\u3067\u9593\u9565\u3048\u308b\u306a\u3093\u3066\u3001\u307e\u3055\u304b relocation \u66f8\u985e\u3092\u30b7\u30e5\u30ec\u30c3\u30c0\u30fc\u306b\u304b\u3051\u305f\u72af\u4eba\u306f\u3042\u306a\u305f\u306d\uff01\uff1f'",
        "haruka_incorrect_lvl1_3.mp3": "In a cute, scolding, puffed-up anime tsundere voice, speak exactly: '\u3061\u3087\u3063\u3068\uff01\u4f55\u9593\u9565\u3048\u3066\u308b\u306e\u3088\uff01\u305d\u3093\u306a\u3093\u3058\u3083\u6b21\u306e\u65e5\u672c\u8a9e\u80fd\u529b\u8a66\u9a13\u306b\u9593\u306b\u5408\u308f\u306a\u3044\u308f\u3068\uff01'",
        "haruka_incorrect_lvl2_1.mp3": "In a cute, teasing, and playful anime girl voice, speak exactly: '\u3042\u30fc\u3042\u3001\u3084\u3063\u3061\u3083\u3063\u306f\u308f\u306d\u3002\u3082\u3046\u3001\u3053\u308c\u3058\u3083 Main Street \u306e\u6e0b\u6ede\u307f\u305f\u3044\u306b\u8133\u5185\u305c\u8a70\u307e\u3063\u3066\u308b\u3093\u3058\u3083\u306a\u3044\uff1f'",
        "haruka_incorrect_lvl2_2.mp3": "In a cute, cool, slightly strict but caring anime tsundere voice, speak exactly: '\u9593\u9565\u3048\u305f\u539f\u56e0\u3001\u3061\u3085\u3093\u3068\u5fa9\u7fd2\u3057\u306a\u3055\u3044\uff01\u3067\u306a\u3044\u3068\u3001\u3042\u306a\u305f\u306e\u30c7\u30b9\u30af\u3060\u3051\u30d3\u30eb\u306e\u5916\u306e\u30c6\u30e9\u30b9\u5e2d\u306b\u914d\u7f6e\u3059\u308b\u308f\u3068\uff01\uff1f'",
        "haruka_incorrect_lvl2_3.mp3": "In a cute, teasing, and playful anime girl voice, speak exactly: '\u3042\u30fc\u3042\u3001\u3084\u3063\u3061\u3083\u3063\u306f\u308f\u306d\u3002\u3082\u3046\u3001\u3053\u308c\u3058\u3083\u52d5\u8a5e\u306e\u6d3b\u7528\u307f\u305f\u3044\u306b\u982d\u304c\u3053\u3093\u304c\u3089\u304c\u3063\u3066\u308b\u3093\u3058\u3083\u306a\u3044\uff1f'",
        "haruka_incorrect_lvl3_1.mp3": "In a very sweet, warm, comforting, and encouraging anime girl voice, full of affection, speak exactly: '\u3042\u3042\u3063\u3001\u5927\u4e08\u592b\uff1f\u5931\u6557\u306f\u6210\u529f\u306e\u6bcd\u306a\u3093\u3060\u304b\u3089\u3001\u6b21\u306f\u7d76\u5bfe\u306b\u30af\u30ea\u30a2\u3067\u304d\u308b\u3063\u3066\u4fe1\u3058\u3066\u308b\u308f\uff01\u4e00\u7dd2\u306b\u981b\u5f35\u308a\u307e\u3057\u3087\u3046\uff01'",

        # --- Taps ---
        "haruka_tap_lvl1.mp3": "In a cute, startled, slightly tsundere anime girl voice, speak exactly: '\u306a\u3001\u4f55\u3088\uff01\uff1f\u6025\u306b\u30bf\u30c3\u30d7\u3057\u3066\u9a5a\u304b\u305b\u306a\u3044\u3067\u3088\u306d\uff01'",
        "haruka_tap_lvl2.mp3": "In a very cute, blushing, flustered, and high-pitched anime girl voice, speak exactly: '\u3061\u3087\u3063\u3068\u2026\u3063\u3001\u305d\u3093\u306a\u306b\u89e6\u3089\u308c\u305f\u3089\u4ed5\u4e8b\u306b\u96c6\u4e2d\u3067\u304d\u306a\u3044\u3058\u3083\u306a\u3044\uff01\u3070\u3001\u30d0\u30ab\uff01'",
        "haruka_tap_lvl3.mp3": "In a sweet, gentle, loving, and slightly teasing anime girl voice, speak exactly: '\u3075\u3075\u3001\u306a\u30fc\u306b\uff1f\u79c1\u306e\u3053\u3068\u304f\u305d\u3093\u306a\u306b\u6c17\u306b\u306a\u3063\u3061\u3083\u3046\u306e\uff1f\u2026\u53ef\u611b\u3044\u3068\u3053\u308d\u3042\u308b\u308f\u306d\u3002'",

        # --- Levelup & Promotion ---
        "haruka_levelup.mp3": "In a cute, slightly tsundere, blushing, and proud anime voice, speak exactly: '\u3075\u3093\u3001\u5c11\u3057\u306f\u79c1\u3068\u306e\u8ddd\u96e2\u304c\u7e2e\u307e\u3063\u305f\u3068\u601d\u3063\u3066\u308b\u308f\u3051\uff1f\u307e\u3042\u3001\u89aa\u5bc6\u5ea6\u30ec\u30d9\u30eb\u30a2\u30c3\u30d7\u3092\u304a\u795d\u3044\u3057\u3066\u3042\u3052\u308b\u308f\uff01'",
        "haruka_promotion.mp3": "In a very sweet, proud, happy, and loving anime girl voice, speak exactly: '\u304a\u3081\u3067\u3068\u3046\uff01\u5b66\u7fd2\u5b9f\u7e3e\u304c\u8a8d\u3081\u3089\u308c\u3066\u3001\u79c1\u306e\u5f79\u8077\u3082\u3064\u3044\u306b\u30ef\u30f3\u30e9\u30f3\u30af\u6607\u9032\u3088\uff01\u3053\u308c\u304b\u3089\u3082\u512a\u79c0\u306a\u30d1\u30fc\u30c8\u30ca\u30fc\u3067\u3044\u3066\u306d\uff01'"
    }

    log("==================================================")
    log("🚀 STARTING HARUKA-BUCHO ANIME TTS REGENERATION")
    log(f"   Model: {model}  |  Voice: Aoede (Moe Anime Voice)")
    log(f"   Target: {len(voice_prompts)} files ➔ {output_dir}")
    log("==================================================")

    for i, (filename, prompt_text) in enumerate(voice_prompts.items(), 1):
        output_path = os.path.join(output_dir, filename)
        
        # Skip generation if file already exists and has valid size to conserve API quota
        if os.path.exists(output_path) and os.path.getsize(output_path) > 1000:
            log(f"[{i}/{len(voice_prompts)}] ⚡ Skipping {filename} (Already exists and is valid)")
            continue

        log(f"[{i}/{len(voice_prompts)}] Processing {filename}...")

        payload = {
            "contents": [{"parts": [{"text": prompt_text}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {
                    "voiceConfig": {
                        "prebuiltVoiceConfig": {
                            "voiceName": "Aoede"
                        }
                    }
                }
            }
        }

        retries = 3
        success = False
        while retries > 0 and not success:
            try:
                req = urllib.request.Request(
                    url, 
                    data=json.dumps(payload).encode('utf-8'), 
                    headers={'Content-Type': 'application/json'}
                )
                with urllib.request.urlopen(req, timeout=20) as response:
                    res_data = response.read()
                    data = json.loads(res_data)
                    
                    audio_part = None
                    if "candidates" in data and len(data["candidates"]) > 0:
                        content = data["candidates"][0].get("content", {})
                        parts = content.get("parts", [])
                        for p in parts:
                            if "inlineData" in p and p["inlineData"]["mimeType"].startswith("audio/"):
                                audio_part = p
                                break
                                
                    if audio_part:
                        b64 = audio_part["inlineData"]["data"]
                        with open(output_path, "wb") as f:
                            f.write(base64.b64decode(b64))
                        log(f"  ✅ Saved to {output_path} ({len(b64)} bytes)")
                        success = True
                    else:
                        log("  ❌ Error: No audio part found in API response.")
                        if "candidates" in data and len(data["candidates"]) > 0:
                            finish_reason = data["candidates"][0].get("finishReason")
                            log(f"  ⚠️ Finish Reason: {finish_reason}")
                            if finish_reason == "SAFETY":
                                log("  🚨 SAFETY FILTER TRIGGERED! Softening prompt...")
                                payload["contents"][0]["parts"][0]["text"] = prompt_text.replace("tsundere", "cute").replace("blushing", "polite").replace("flustered", "happy")
                        break
            except urllib.error.HTTPError as e:
                err_out = e.read().decode('utf-8')
                log(f"  ⚠️ HTTP Error {e.code}: Retrying... ({retries - 1} left)")
                log(f"  Details: {err_out}")
                retries -= 1
                time.sleep(12)
            except Exception as e:
                log(f"  ⚠️ Exception occurred: {str(e)}. Retrying... ({retries - 1} left)")
                retries -= 1
                time.sleep(6)
        
        if not success:
            log(f"  ❌ FAILED to generate {filename} after retries.")
        
        # API Rate Limit (TPS) cooling down
        time.sleep(4.0)

    log("\n🎉 Generation cycle finished.")
    log("==================================================")
    log_f.close()

if __name__ == "__main__":
    generate_haruka_voices()
