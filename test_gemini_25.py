import urllib.request, json, time, os
from dotenv import load_dotenv

load_dotenv()
gemini_key = "AIzaSyA0pJnm-ybnVdUr-vw6ni0RN0oVhbRPd8w"
GEMINI_TTS_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro-preview-tts:generateContent?key={gemini_key}'

def gemini_tts(text, voice_name, output_path="test_gemini_25_output.mp3"):
    payload = {
        'contents': [{'parts': [{'text': text}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice_name}}}
        }
    }
    req = urllib.request.Request(GEMINI_TTS_URL, data=json.dumps(payload).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as res:
            res_data = res.read()
            data = json.loads(res_data)
            audio_part = None
            if "candidates" in data and len(data["candidates"]) > 0:
                parts = data["candidates"][0].get("content", {}).get("parts", [])
                for p in parts:
                    if "inlineData" in p and p["inlineData"]["mimeType"].startswith("audio/"):
                        audio_part = p
                        break
            if audio_part:
                import base64
                b64 = audio_part["inlineData"]["data"]
                with open(output_path, "wb") as f:
                    f.write(base64.b64decode(b64))
                print(f"SUCCESS: Saved to {output_path}")
            else:
                print("ERROR: No audio part in response.")
                if "candidates" in data and len(data["candidates"]) > 0:
                    print("Finish reason:", data["candidates"][0].get("finishReason"))
    except urllib.error.HTTPError as e:
        print("ERROR:", e)
        print(e.read().decode())

gemini_tts("こんにちは！私はハルカです。よろしくお願いします！", "Aoede")

