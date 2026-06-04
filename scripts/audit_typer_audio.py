#!/usr/bin/env python3
"""
Typer Audio Audit Script
========================
1. Checks that every vocab entry has corresponding _ja.mp3 and _en.mp3 files.
2. Detects kanji words that are NOT in exceptions.json and would be read as
   raw kanji by TTS (potential mispronunciation).
"""

import os, re, json, sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, '..', 'frontend', 'src', 'data', 'typer')
AUDIO_DIR = os.path.join(SCRIPT_DIR, '..', 'frontend', 'public', 'audio', 'typer')

# Load exceptions
exceptions_path = os.path.join(SCRIPT_DIR, 'exceptions.json')
exceptions = set()
if os.path.exists(exceptions_path):
    with open(exceptions_path, 'r', encoding='utf-8') as f:
        exceptions = set(json.load(f))

# Kanji detection regex (CJK Unified Ideographs block)
HAS_KANJI = re.compile(r'[\u4e00-\u9faf]')

levels = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'c2plus']

total_entries = 0
missing_ja = []
missing_en = []
kanji_risk = []   # Words with kanji that are NOT in exceptions (could be mispronounced)
kanji_safe = []   # Words with kanji that ARE in exceptions (already fixed)

for level in levels:
    js_path = os.path.join(DATA_DIR, f'{level}_vocab.js')
    if not os.path.exists(js_path):
        print(f"⚠️  {level}_vocab.js not found — skipping")
        continue

    with open(js_path, 'r', encoding='utf-8') as f:
        content = f.read()

    matches = re.findall(
        r'{[^}]+["\']?id["\']?:\s*["\']([^"\']+)["\'][^}]+["\']?japanese["\']?:\s*["\']([^"\']+)["\'][^}]+["\']?english["\']?:\s*["\']([^"\']+)["\']',
        content
    )

    audio_dir = os.path.join(AUDIO_DIR, level)
    level_missing_ja = 0
    level_missing_en = 0

    for word_id, japanese, english in matches:
        total_entries += 1
        ja_file = os.path.join(audio_dir, f'{word_id}_ja.mp3')
        en_file = os.path.join(audio_dir, f'{word_id}_en.mp3')

        if not os.path.exists(ja_file):
            missing_ja.append((level, word_id, japanese))
            level_missing_ja += 1
        if not os.path.exists(en_file):
            missing_en.append((level, word_id, english))
            level_missing_en += 1

        # Check kanji pronunciation risk
        # Strip ruby to get the "kanji-only" reading that TTS would receive
        stripped = re.sub(r'\(.*?\)', '', japanese.replace('（', '(').replace('）', ')'))
        stripped = stripped.replace('(', '').replace(')', '')

        if HAS_KANJI.search(stripped):
            if word_id in exceptions:
                kanji_safe.append((level, word_id, japanese, stripped))
            else:
                kanji_risk.append((level, word_id, japanese, stripped))

    count = len(matches)
    status = "✅" if level_missing_ja == 0 and level_missing_en == 0 else "❌"
    print(f"{status} {level.upper():8s}  entries={count:5d}  missing_ja={level_missing_ja}  missing_en={level_missing_en}")

print(f"\n{'='*60}")
print(f"TOTAL ENTRIES: {total_entries}")
print(f"MISSING JA AUDIO: {len(missing_ja)}")
print(f"MISSING EN AUDIO: {len(missing_en)}")
print(f"KANJI RISK (not in exceptions): {len(kanji_risk)}")
print(f"KANJI SAFE (in exceptions):     {len(kanji_safe)}")

if missing_ja:
    print(f"\n{'='*60}")
    print("❌ MISSING JAPANESE AUDIO FILES:")
    for level, wid, jp in missing_ja[:50]:
        print(f"  {level}/{wid}: {jp}")
    if len(missing_ja) > 50:
        print(f"  ... and {len(missing_ja) - 50} more")

if missing_en:
    print(f"\n{'='*60}")
    print("❌ MISSING ENGLISH AUDIO FILES:")
    for level, wid, en in missing_en[:50]:
        print(f"  {level}/{wid}: {en}")
    if len(missing_en) > 50:
        print(f"  ... and {len(missing_en) - 50} more")

if kanji_risk:
    print(f"\n{'='*60}")
    print("⚠️  KANJI PRONUNCIATION RISK (TTS receives raw kanji, may mispronounce):")
    print("   These words have kanji but are NOT in exceptions.json.")
    print("   TTS will read the kanji directly — this works for many common words,")
    print("   but multi-reading kanji (e.g. 生, 行, 下) are high-risk.\n")

    # Sort by risk: words with common ambiguous kanji first
    AMBIGUOUS_KANJI = set('生行下上入出切開明日今人何大中一本気目間前手口物名方立分回会見言聞知思使作')
    high_risk = []
    medium_risk = []

    for entry in kanji_risk:
        level, wid, jp, stripped = entry
        if any(k in stripped for k in AMBIGUOUS_KANJI):
            high_risk.append(entry)
        else:
            medium_risk.append(entry)

    if high_risk:
        print(f"  🔴 HIGH RISK ({len(high_risk)} words — contain ambiguous kanji):")
        for level, wid, jp, stripped in high_risk[:80]:
            print(f"     {level}/{wid}: {jp}  →  TTS gets: \"{stripped}\"")
        if len(high_risk) > 80:
            print(f"     ... and {len(high_risk) - 80} more")

    if medium_risk:
        print(f"\n  🟡 MEDIUM RISK ({len(medium_risk)} words — kanji likely OK but verify):")
        for level, wid, jp, stripped in medium_risk[:40]:
            print(f"     {level}/{wid}: {jp}  →  TTS gets: \"{stripped}\"")
        if len(medium_risk) > 40:
            print(f"     ... and {len(medium_risk) - 40} more")

print(f"\n{'='*60}")
print("AUDIT COMPLETE")
