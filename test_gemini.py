import requests
import os
import json

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    # Just grab it from the build script file if it's hardcoded, or dotenv
    from dotenv import load_dotenv
    load_dotenv('frontend/.env')
    api_key = os.getenv("REACT_APP_GEMINI_API_KEY")

if not api_key:
    print("No key found")
    exit(1)

url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key={api_key}"
data = {
    "contents": [{"parts":[{"text": "Test"}]}]
}
res = requests.post(url, json=data)
print(res.status_code)
print(res.json())
