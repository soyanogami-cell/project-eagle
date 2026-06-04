"""
Final definitive audio audit — checks ALL audioUrl and audioFile references in data files.
"""
import os, re, glob

data_root = 'frontend/src/data'
public_root = 'frontend/public'

all_files = []
for ext in ['*.js', '*.json']:
    all_files.extend(glob.glob(os.path.join(data_root, '**', ext), recursive=True))

# Extract all audioUrl and audioFile values
audio_refs = []
for f in all_files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    # audioUrl, audioFile, audio (from listening_image_parent)
    for match in re.finditer(r'''["'](?:audioUrl|audioFile|audio)["']\s*:\s*["'](/[^"']+\.mp3(?:\?[^"']*)?)["']''', content):
        url = match.group(1)
        # Strip query params for file check
        clean_url = url.split('?')[0]
        audio_refs.append((f, url, clean_url))

print("=" * 70)
print("🔍 DEFINITIVE AUDIO PATH AUDIT")
print(f"   Scanning {len(all_files)} data files...")
print("=" * 70)

issues = []
checked = 0
for src_file, url, clean_url in audio_refs:
    path = public_root + clean_url
    checked += 1
    if not os.path.exists(path):
        issues.append((os.path.basename(src_file), url, 'MISSING'))
    else:
        size = os.path.getsize(path)
        if size < 100:
            issues.append((os.path.basename(src_file), url, f'TOO_SMALL ({size}B)'))
        else:
            with open(path, 'rb') as af:
                head = af.read(16)
                if head == b'\x00' * 16:
                    issues.append((os.path.basename(src_file), url, 'CORRUPTED'))

if issues:
    print(f"\n❌ Found {len(issues)} issue(s) out of {checked} audio references:\n")
    for src, url, reason in issues:
        print(f"  [{src}] {url} → {reason}")
else:
    print(f"\n✅ ALL {checked} audio references are valid!")

# Also check the double-play issue: are there any listening questions where
# both audioRef (native player) AND playAudioForQuestion would fire?
print("\n" + "=" * 70)
print("🔊 DOUBLE-PLAY RISK ANALYSIS")
print("=" * 70)

# Check QuizView.js autoplay conditions
qv_path = 'frontend/src/components/QuizView.js'
with open(qv_path, 'r') as f:
    qv = f.read()

# Find the native autoplay condition
native_match = re.search(r'const isNativeListening = question && question\.id && \((.*?)\);', qv, re.DOTALL)
# Find the playAudioForQuestion skip condition
skip_match = re.search(r'const isNativeListeningId = (.*?);', qv, re.DOTALL)

if native_match and skip_match:
    print(f"\n  Native autoplay condition: {native_match.group(1).strip()}")
    print(f"  TTS skip condition:       {skip_match.group(1).strip()}")
    
    # Check if they're aligned
    native_cond = native_match.group(1).strip()
    skip_cond = skip_match.group(1).strip()
    if native_cond in skip_cond or skip_cond in native_cond:
        print("\n  ✅ Conditions are aligned — no double-play risk.")
    else:
        print("\n  ⚠️  Conditions may differ — potential double-play risk!")
        print(f"     Native: {native_cond}")
        print(f"     Skip:   {skip_cond}")
else:
    print("  Could not parse autoplay conditions from QuizView.js")

print("\n" + "=" * 70)
print("AUDIT COMPLETE")
print("=" * 70)
