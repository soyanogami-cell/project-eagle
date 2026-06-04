import re
import json

def get_text_from_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    return content

# This will just run test_furigana.py and see what fails, using it as our guide for alignment!
import subprocess
try:
    result = subprocess.run(['python3', './test_furigana.py'], capture_output=True, text=True, check=True)
    print("SUCCESS", result.stdout)
except subprocess.CalledProcessError as e:
    print("FAILURES DETECTED:")
    print(e.stdout)
