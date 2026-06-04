"""
Comprehensive audio audit script for Project Eagle.
Checks ALL courses for:
1. Missing audio files
2. Corrupted audio files (null bytes / not valid MP3)
"""

import os, json, re, glob

audio_dir = 'frontend/public/assets/audio'

def is_valid_mp3(path):
    """Check if file exists and is a valid MP3 (not null bytes)."""
    if not os.path.exists(path):
        return False, 'MISSING'
    size = os.path.getsize(path)
    if size < 100:
        return False, f'TOO_SMALL ({size}B)'
    with open(path, 'rb') as f:
        head = f.read(16)
        if head == b'\x00' * 16:
            return False, 'CORRUPTED (null bytes)'
        if head.startswith(b'ID3') or b'\xff\xfb' in head or b'\xff\xf3' in head or b'\xff\xfa' in head:
            return True, 'OK'
    return False, 'UNKNOWN_FORMAT'

def load_json(path):
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)

def load_js_data(path):
    """Try to extract question IDs, audioUrl, audioKey from JS files."""
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    items = []
    # Find all id fields
    ids = re.findall(r"['\"]id['\"]\s*:\s*['\"]([^'\"]+)['\"]", content)
    audio_urls = re.findall(r"['\"]audioUrl['\"]\s*:\s*['\"]([^'\"]+)['\"]", content)
    audio_keys = re.findall(r"['\"]audioKey['\"]\s*:\s*['\"]([^'\"]+)['\"]", content)
    audio_files = re.findall(r"['\"]audioFile['\"]\s*:\s*['\"]([^'\"]+)['\"]", content)
    types = re.findall(r"['\"]type['\"]\s*:\s*['\"]([^'\"]+)['\"]", content)
    
    return {
        'ids': ids,
        'audioUrls': audio_urls,
        'audioKeys': audio_keys,
        'audioFiles': audio_files,
        'types': types,
    }

# ========================
# 1. JSON-based data files
# ========================
json_files = [
    'frontend/src/data/n5_listening.json',
    'frontend/src/data/n5_listening_point.json',
    'frontend/src/data/n5_listening_pics.json',
    'frontend/src/data/n5_quick_reply.json',
]

# ========================
# 2. JS-based listening data files (all courses)
# ========================
js_listening_files = [
    'frontend/src/data/questions_n3_listening.js',
    'frontend/src/data/questions_n4_listening.js',
    'frontend/src/data/questions_n5_listening_pics.js',
    'frontend/src/data/courses/jlpt_n5/mock1_listening.js',
    'frontend/src/data/courses/jlpt_n4/mock1_listening.js',
    'frontend/src/data/courses/jlpt_n3/mock1_listening.js',
    'frontend/src/data/courses/jlpt_n3/listening_overview_custom.js',
    'frontend/src/data/courses/jlpt_n3/listening_task_custom.js',
    'frontend/src/data/courses/jlpt_n3/listening_point_custom.js',
    'frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js',
    'frontend/src/data/courses/jlpt_n3/listening_expression_custom.js',
    'frontend/src/data/courses/eiken_5/mock1_listening.js',
]

# ========================
# 3. Audio directories to scan for corrupted files
# ========================
audio_dirs = [
    'frontend/public/assets/audio/',
    'frontend/public/assets/audio/n3_custom/',
    'frontend/public/assets/audio/n3_grammar_v1/',
    'frontend/public/assets/audio/n3_grammar_v2/',
    'frontend/public/assets/audio/n3_business/',
    'frontend/public/assets/audio/n5_listening_pics/',
    'frontend/public/assets/audio/n5_mock1/',
]

print("=" * 70)
print("🔍 PROJECT EAGLE - COMPREHENSIVE AUDIO AUDIT")
print("=" * 70)

total_issues = 0

# --- Part A: Check JSON data files ---
print("\n📁 [A] JSON Data Files")
print("-" * 50)

for jf in json_files:
    if not os.path.exists(jf):
        print(f"  ⚠️  File not found: {jf}")
        continue
    data = load_json(jf)
    issues = []
    for item in data:
        qid = item.get('id', '')
        if 'audioUrl' in item:
            url = item['audioUrl']
            if url.startswith('/'):
                path = 'frontend/public' + url
            else:
                path = 'frontend/public/assets/audio/' + url
        else:
            path = os.path.join(audio_dir, f'{qid}.mp3')
        
        valid, reason = is_valid_mp3(path)
        if not valid:
            issues.append((qid, path, reason))
    
    if issues:
        print(f"\n  ❌ {os.path.basename(jf)} — {len(issues)} issue(s):")
        for qid, path, reason in issues:
            print(f"     • {qid}: {reason} ({path})")
            total_issues += 1
    else:
        print(f"  ✅ {os.path.basename(jf)} — All audio OK")

# --- Part B: Check JS listening data files ---
print("\n📁 [B] JS Listening Data Files")
print("-" * 50)

for jsf in js_listening_files:
    if not os.path.exists(jsf):
        print(f"  ⚠️  File not found: {jsf}")
        continue
    
    info = load_js_data(jsf)
    issues = []
    
    for aid in info['audioFiles']:
        if aid.startswith('/'):
            path = 'frontend/public' + aid
        else:
            path = 'frontend/public/assets/audio/' + aid
        valid, reason = is_valid_mp3(path)
        if not valid:
            issues.append((aid, path, reason))
    
    for aurl in info['audioUrls']:
        if aurl.startswith('/'):
            path = 'frontend/public' + aurl
        elif aurl.startswith('http'):
            continue  # Skip external URLs
        else:
            path = 'frontend/public/assets/audio/' + aurl
        valid, reason = is_valid_mp3(path)
        if not valid:
            issues.append((aurl, path, reason))
    
    for akey in info['audioKeys']:
        path = os.path.join(audio_dir, f'{akey}.mp3')
        valid, reason = is_valid_mp3(path)
        if not valid:
            issues.append((akey, path, reason))
    
    # For listening-type questions, check if ID-based audio exists
    listening_ids = []
    for qid in info['ids']:
        if any(x in qid for x in ['listen', 'n5_mock1_l_', 'n4_mock1_l_', 'n3_mock1_l_', 'eiken5_l_', 'qr_']):
            listening_ids.append(qid)
    
    for qid in listening_ids:
        # Determine likely path
        if 'n3_listen_task_custom' in qid:
            path = f'frontend/public/assets/audio/n3_custom/{qid}.mp3'
        elif qid.startswith('n3_listen_') or qid.startswith('n3_r_'):
            path = f'frontend/public/assets/audio/{qid}.mp3'
        elif qid.startswith('n5_mock1_l_'):
            path = f'frontend/public/assets/audio/n5_mock1/{qid}.mp3'
        elif qid.startswith('n4_mock1_l_'):
            path = f'frontend/public/assets/audio/n4_mock1/{qid}.mp3'
        elif qid.startswith('n3_mock1_l_'):
            path = f'frontend/public/assets/audio/n3_mock1/{qid}.mp3'
        elif qid.startswith('eiken5_l_'):
            path = f'frontend/public/assets/audio/eiken5/{qid}.mp3'
        else:
            path = f'frontend/public/assets/audio/{qid}.mp3'
        
        valid, reason = is_valid_mp3(path)
        if not valid:
            issues.append((qid, path, reason))
    
    if issues:
        # Deduplicate
        seen = set()
        unique = []
        for item in issues:
            key = item[0]
            if key not in seen:
                seen.add(key)
                unique.append(item)
        
        print(f"\n  ❌ {os.path.basename(jsf)} — {len(unique)} issue(s):")
        for qid, path, reason in unique:
            print(f"     • {qid}: {reason} ({path})")
            total_issues += 1
    else:
        print(f"  ✅ {os.path.basename(jsf)} — All audio OK")

# --- Part C: Scan audio directories for corrupted files ---
print("\n📁 [C] Audio Directory Integrity Scan")
print("-" * 50)

for adir in audio_dirs:
    if not os.path.isdir(adir):
        print(f"  ⚠️  Directory not found: {adir}")
        continue
    
    mp3s = glob.glob(os.path.join(adir, '*.mp3'))
    corrupted = []
    for mp3 in mp3s:
        valid, reason = is_valid_mp3(mp3)
        if not valid:
            corrupted.append((os.path.basename(mp3), reason))
    
    if corrupted:
        print(f"\n  ❌ {adir} — {len(corrupted)} corrupted file(s):")
        for fname, reason in corrupted:
            print(f"     • {fname}: {reason}")
            total_issues += 1
    else:
        print(f"  ✅ {adir} — {len(mp3s)} files, all valid")

# --- Summary ---
print("\n" + "=" * 70)
if total_issues == 0:
    print("🎉 AUDIT COMPLETE: No issues found! All audio files are healthy.")
else:
    print(f"⚠️  AUDIT COMPLETE: {total_issues} total issue(s) found.")
print("=" * 70)
