import os
import json

base_dir = "frontend/public/audio/typer"
vocab_dir = "frontend/src/data/typer"
levels = ["a1", "a2", "b1", "b2", "c1", "c2"]

total_audio = 0
missing_audio = []
empty_audio = []

for level in levels:
    # Get audio files for the level
    level_dir = os.path.join(base_dir, level)
    audio_files = set()
    if os.path.exists(level_dir):
        for f in os.listdir(level_dir):
            if f.endswith(".mp3"):
                file_path = os.path.join(level_dir, f)
                audio_files.add(f)
                if os.path.getsize(file_path) == 0:
                    empty_audio.append(file_path)
    
    total_audio += len(audio_files)
    
    # Check against vocab js file
    vocab_file = os.path.join(vocab_dir, f"{level}_vocab.js")
    if not os.path.exists(vocab_file):
        continue
        
    with open(vocab_file, "r") as f:
        content = f.read()
    
    # Very rudimentary parsing to find IDs
    import re
    ids = re.findall(r'id:\s*["\']([^"\']+)["\']', content)
    
    for id_ in ids:
        expected_audio = f"{id_}.mp3"
        if expected_audio not in audio_files:
            missing_audio.append((level, id_))

print(f"Total audio files found: {total_audio}")
print(f"Total empty audio files (0 bytes): {len(empty_audio)}")
print(f"Total missing audio files for existing vocab: {len(missing_audio)}")

if len(empty_audio) > 0:
    print(f"First 5 empty audio files: {empty_audio[:5]}")

if len(missing_audio) > 0:
    print(f"First 5 missing audio files: {missing_audio[:5]}")
