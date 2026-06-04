import os
import json
import urllib.request
import base64

def test_tts(model_name):
    key = "AIzaSyAl6T7CXmV4MwfbH0qoAloDQzt9aOtVEFo"
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={key}"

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
        print(f"Calling Gemini {model_name} TTS API...")
        with urllib.request.urlopen(req, timeout=15) as response:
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
                print(f"  -> SUCCESS! Base64 size: {len(b64)}")
                return True
            else:
                print("  -> No audio part found.")
                print(data)
                return False
                
    except urllib.error.HTTPError as e:
        err_out = e.read().decode('utf-8')
        print("  -> HTTP Error:", e.code)
        print(err_out[:400])
        return False
    except Exception as e:
        print("  -> Exception:", str(e))
        return False

if __name__ == "__main__":
    for m in ["gemini-2.5-pro-preview-tts", "gemini-2.5-flash-preview-tts"]:
        test_tts(m)
        print("-" * 50)
