#!/bin/bash
set -e

FRONTEND_DIR="/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend"
TEMP_HEAVY_DIR="/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/temp_public_heavy"

echo "⏳ Starting Project Eagle Ultra-Light Smart Build Strategy..."

# Ensure temp_public_heavy directory exists
mkdir -p "$TEMP_HEAVY_DIR"

# 1. Sync public/guide to temp_public_heavy (if any new files are generated)
echo "📦 Step 1: Syncing any new public guide files and sitemaps to temp..."
if [ -d "$FRONTEND_DIR/public/guide" ]; then
    mkdir -p "$TEMP_HEAVY_DIR/guide"
    
    # Sync each category folder individually using ultra-stable tar pipeline to prevent SIGKILL
    for category_path in "$FRONTEND_DIR/public/guide"/*; do
        if [ -d "$category_path" ]; then
            category_name=$(basename "$category_path")
            echo "   -> Syncing backup category: $category_name..."
            mkdir -p "$TEMP_HEAVY_DIR/guide/$category_name"
            (cd "$category_path" && tar cf - .) | (cd "$TEMP_HEAVY_DIR/guide/$category_name" && tar xf -)
        fi
    done
    
    # Safely clear the public/guide to make it empty for fast build
    rm -rf "$FRONTEND_DIR/public/guide"
    mkdir -p "$FRONTEND_DIR/public/guide"
fi

if [ -f "$FRONTEND_DIR/public/sitemap.xml" ]; then
    mkdir -p "$TEMP_HEAVY_DIR/sitemaps"
    cp -X "$FRONTEND_DIR/public"/sitemap*.xml "$TEMP_HEAVY_DIR/sitemaps/" 2>/dev/null || true
    rm -f "$FRONTEND_DIR/public"/sitemap*.xml
fi

# Backup assets and audio if they exist in public (to avoid compilation copying overhead)
if [ -d "$FRONTEND_DIR/public/assets" ]; then
    cp -R -X "$FRONTEND_DIR/public/assets" "$TEMP_HEAVY_DIR/" 2>/dev/null || true
    rm -rf "$FRONTEND_DIR/public/assets"
fi
if [ -d "$FRONTEND_DIR/public/audio" ]; then
    cp -R -X "$FRONTEND_DIR/public/audio" "$TEMP_HEAVY_DIR/" 2>/dev/null || true
    rm -rf "$FRONTEND_DIR/public/audio"
fi

echo "  ✅ Synced and cleared public directory."

# 2. Rename build directory to avoid macOS filesystem lock
echo "🧹 Step 2: Clearing old build directory..."
if [ -d "$FRONTEND_DIR/build" ]; then
    UNIQUE_TEMP_NAME="$FRONTEND_DIR/build_old_temp_$(date +%s)_$RANDOM"
    mv "$FRONTEND_DIR/build" "$UNIQUE_TEMP_NAME"
    rm -rf "$UNIQUE_TEMP_NAME" &
    echo "  ✅ Safely cleared active build directory using rename-bypass."
fi

# 3. Compiling React production bundle
echo "🔨 Step 3: Compiling React Production Bundle (npm run build)..."
cd "$FRONTEND_DIR"
CI=false npm run build

# Webpackのコンパイル完了後、ファイルシステムが完全にアンロックされるのを3秒間待機する（超重要！）
echo "⏳ Waiting 3 seconds for filesystem sync and locks to release..."
sleep 3

# 4. Merging heavy assets directly into the production build folder (No restoration to public!)
echo "🔗 Step 4: Merging static guide pages and sitemaps directly into build/ directory..."
mkdir -p "$FRONTEND_DIR/build"
rm -rf "$FRONTEND_DIR/build/guide"
mkdir -p "$FRONTEND_DIR/build/guide"

# Merge each category folder individually using ultra-stable tar pipeline to prevent SIGKILL
for category_path in "$TEMP_HEAVY_DIR/guide"/*; do
    if [ -d "$category_path" ]; then
        category_name=$(basename "$category_path")
        echo "   -> Merging category: $category_name..."
        mkdir -p "$FRONTEND_DIR/build/guide/$category_name"
        (cd "$category_path" && tar cf - .) | (cd "$FRONTEND_DIR/build/guide/$category_name" && tar xf -)
    fi
done

cp -R -X "$TEMP_HEAVY_DIR/sitemaps/" "$FRONTEND_DIR/build/" 2>/dev/null || true

# Flatten sitemaps inside build
if [ -d "$FRONTEND_DIR/build/sitemaps" ]; then
    mv "$FRONTEND_DIR/build/sitemaps/sitemap"*.xml "$FRONTEND_DIR/build/" 2>/dev/null || true
    rm -rf "$FRONTEND_DIR/build/sitemaps"
fi

# Merge assets and audio into build for hosting
cp -R -X "$TEMP_HEAVY_DIR/assets" "$FRONTEND_DIR/build/" 2>/dev/null || true
cp -R -X "$TEMP_HEAVY_DIR/audio" "$FRONTEND_DIR/build/" 2>/dev/null || true
echo "  ✅ Production build directory is now fully hydrated with static SEO assets."

# 5. Restore minor assets (assets/audio) to public for development
echo "🚚 Step 5: Restoring minor development assets to public..."
set +e
cp -R -X "$TEMP_HEAVY_DIR/assets" "$FRONTEND_DIR/public/" 2>/dev/null || true
cp -R -X "$TEMP_HEAVY_DIR/audio" "$FRONTEND_DIR/public/" 2>/dev/null || true
set -e

echo "🎉 Smart Build Complete! Ready for Firebase Hosting deployment."
