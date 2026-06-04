import os
import json
import urllib.request
import base64

def test_tts():
    # Attempt to load from .env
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
        print("No API key.")
        return

    model = "gemini-3.1-flash-tts-preview"  # Using 3.1
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"

    payload = {
        "contents": [{"parts": [{"text": "テスト。テスト。声の調子はどうですか？"}]}],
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

    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    
    try:
        with urllib.request.urlopen(req) as response:
            res_data = response.read()
            data = json.loads(res_data)
            
            audio_part = None
            if "candidates" in data and len(data["candidates"]) > 0:
                parts = data["candidates"][0].get("content", {}).get("parts", [])
                for p in parts:
                    if "inlineData" in p and p["inlineData"]["mimeType"].startswith("audio/"):
                        audio_part = p
                        break
                        
            if audio_part:
                b64 = audio_part["inlineData"]["data"]
                with open("test_tts_output.mp3", "wb") as f:
                    f.write(base64.b64decode(b64))
                print(f"Success! test_tts_output.mp3 created. size: {len(b64)} bytes based.")
            else:
                print("No audio part found.")
                print(data)
                
    except urllib.error.HTTPError as e:
        err_out = e.read().decode('utf-8')
        print("HTTP Error:", e.code)
        print(err_out)
    except Exception as e:
        print("Exception:", str(e))

if __name__ == "__main__":
    test_tts()
