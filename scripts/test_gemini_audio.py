import os
import requests
import json
import base64

def test_gemini_audio():
    api_key = os.environ.get("REACT_APP_GEMINI_API_KEY")
    if not api_key:
        print("Please set REACT_APP_GEMINI_API_KEY")
        return

    # Use gemini-2.5-flash as the model
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    
    payload = {
        "contents": [{
            "parts": [{"text": "Say 'Hello, how are you?' and also output the following JSON: {'status': 'success'}"}]
        }],
        "generationConfig": {
            "responseModalities": ["TEXT", "AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": "Aoede" # One of Gemini voices: Puck, Charon, Kore, Fenrir, Aoede
                    }
                }
            }
        }
    }
    
    headers = {"Content-Type": "application/json"}
    
    print("Sending request to Gemini API...")
    resp = requests.post(url, headers=headers, json=payload)
    
    if resp.status_code != 200:
        print(f"Error: {resp.status_code}")
        print(resp.text)
        return
        
    data = resp.json()
    
    try:
        parts = data['candidates'][0]['content']['parts']
        has_text = False
        has_audio = False
        
        for part in parts:
            if 'text' in part:
                has_text = True
                print("--- TEXT OUTPUT ---")
                print(part['text'])
            elif 'inlineData' in part and part['inlineData'].get('mimeType', '').startswith('audio/'):
                has_audio = True
                print("--- AUDIO OUTPUT ---")
                print(f"Audio received! MIME type: {part['inlineData']['mimeType']}")
                # Save to file
                audio_bytes = base64.b64decode(part['inlineData']['data'])
                with open("test_output.wav", "wb") as f:
                    f.write(audio_bytes)
                print("Saved to test_output.wav")
                
        if has_text and has_audio:
            print("SUCCESS! Both Text and Audio were returned in the same response.")
            
    except Exception as e:
        print(f"Failed to parse response: {e}")
        print(json.dumps(data, indent=2))

if __name__ == "__main__":
    test_gemini_audio()
