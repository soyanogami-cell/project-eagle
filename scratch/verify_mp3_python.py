import os

target_file = 'frontend/public/assets/audio/n2_mock3/n2_m3_listening_task_0_1.mp3'

if not os.path.exists(target_file):
    print(f"❌ File does not exist: {target_file}")
    exit(1)

size = os.path.getsize(target_file)
print(f"File: {target_file}")
print(f"Size: {size} bytes")

with open(target_file, 'rb') as f:
    header = f.read(10)
    print("Header bytes (hex):", header.hex())
    # MP3 header typically starts with ID3 (0x49 0x44 0x33) or MPEG audio frame (0xFF 0xFB / 0xF3)
    if header.startswith(b'ID3') or header.startswith(b'\xff\xfb') or header.startswith(b'\xff\xf3') or header.startswith(b'\xff\xf2'):
        print("✅ Valid MP3/ID3 header detected!")
    else:
        print("❓ Unknown header pattern, might still be valid raw MPEG frame.")
