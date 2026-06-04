import os
import json
import urllib.request
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GOOGLE_CLOUD_TTS_API_KEY")

url = f"https://texttospeech.googleapis.com/v1/voices?key={api_key}"
req = urllib.request.Request(url)
with urllib.request.urlopen(req) as response:
    res_data = json.loads(response.read().decode())
    for v in res_data['voices']:
        if 'ja-JP' in v['languageCodes']:
            print(f"{v['name']}: {v['ssmlGender']}")
