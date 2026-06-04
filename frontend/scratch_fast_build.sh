#!/bin/bash
set -e

FRONTEND_DIR="/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend"
cd "$FRONTEND_DIR"

echo "⚡️ Starting Instant Rename-Bypass Build Strategy..."

# 1. Rename public heavy directories to temp names (instantaneous)
echo "📦 Renaming public heavy folders to avoid webpack scanning..."
if [ -d "public/guide" ]; then
    mv "public/guide" "public/guide_temp"
fi
if [ -d "public/assets" ]; then
    mv "public/assets" "public/assets_temp"
fi
if [ -d "public/audio" ]; then
    mv "public/audio" "public/audio_temp"
fi

# 2. Clear old build directory
echo "🧹 Cleaning old build directory..."
rm -rf build build_old_temp_* build_old_*

# 3. Compile React production bundle (which will be extremely fast because public is empty!)
echo "🔨 Running webpack build..."
CI=false npm run build

# 4. Wait for filesystem to settle
sleep 2

# 5. Move/Rename original public heavy folders to the build directory (instantaneous!)
echo "🔗 Hydrating build folder with guide and assets instantaneously..."
mkdir -p build

if [ -d "public/guide_temp" ]; then
    mv "public/guide_temp" "build/guide"
fi
if [ -d "public/assets_temp" ]; then
    mv "public/assets_temp" "build/assets"
fi
if [ -d "public/audio_temp" ]; then
    mv "public/audio_temp" "build/audio"
fi

echo "🎉 Instant Build Complete! Filesystem fully prepared for fast Firebase deployment."
