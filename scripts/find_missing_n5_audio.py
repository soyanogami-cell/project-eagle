import os, json

data_dir = 'frontend/src/data'
audio_dir = 'frontend/public/assets/audio'

files_to_check = ['n5_listening.json', 'n5_listening_point.json', 'n5_listening_pics.json', 'n5_quick_reply.json']
missing = []

for file in files_to_check:
    with open(os.path.join(data_dir, file), 'r', encoding='utf-8') as f:
        data = json.load(f)
        for item in data:
            q_id = item['id']
            # Determine audio filename
            # Some use audioUrl, some use standard ID mapping.
            # Usually /assets/audio/{id}.mp3, but check audioUrl first
            if 'audioUrl' in item:
                if item['audioUrl'].startswith('/'):
                    audio_path = 'frontend/public' + item['audioUrl']
                else:
                    audio_path = 'frontend/public/assets/audio/' + item['audioUrl']
            else:
                audio_path = os.path.join(audio_dir, f'{q_id}.mp3')
            
            # exception for some pictures
            if 'audioUrl' in item and item['audioUrl'].startswith('/assets/audio/n5_listening_pics/'):
                audio_path = 'frontend/public' + item['audioUrl']
            
            is_valid = False
            if os.path.exists(audio_path):
                # Check size. If it's a valid mp3, it should be > 1KB. 
                # Wait, some mp3s might be smaller, but space-filled files might be large.
                # Let's read first 10 bytes to see if it starts with ID3 or ÿû (FF FB) or space.
                with open(audio_path, 'rb') as af:
                    head = af.read(10)
                    if head.startswith(b'ID3') or b'\xff\xfb' in head or b'\xff\xf3' in head or b'\xff\xfa' in head:
                        is_valid = True
            
            if not is_valid:
                text = ""
                # Construct TTS text
                if 'script' in item and isinstance(item['script'], list):
                    text = "\n".join([f"{l.get('speaker', '')}: {l.get('text', '')}" for l in item['script']])
                elif 'audioText' in item:
                    text = item['audioText']
                elif 'script' in item and isinstance(item['script'], str):
                    text = item['script']
                
                missing.append({
                    'id': q_id,
                    'path': audio_path,
                    'text': text
                })

print("Missing or Corrupted Files:")
for m in missing:
    print(m['id'])

with open('missing_n5_audio.json', 'w') as f:
    json.dump(missing, f, indent=2)
