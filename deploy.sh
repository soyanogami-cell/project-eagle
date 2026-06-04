#!/bin/bash
# ============================================================
# deploy.sh — Project Eagle 安全デプロイスクリプト
# 使い方: bash deploy.sh
# ============================================================

set -e  # エラーが起きたら即停止

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_DIR="./backups"
FRONTEND_DIR="./frontend"

# バックアップ対象ファイル（必要に応じて追加可能）
FILES_TO_BACKUP=(
    "frontend/src/App.js"
    "frontend/src/components/QuizView.js"
    "frontend/src/components/DashboardView.js"
    "frontend/src/components/ExamView.js"
    "frontend/src/components/WhatsNewModal.js"
)

echo ""
echo "🦅 Project Eagle — 安全デプロイ開始"
echo "======================================"
echo "⏰ タイムスタンプ: $TIMESTAMP"
echo ""

# ── Step 1: バックアップ ──────────────────────────────────
echo "📦 Step 1: 重要ファイルをバックアップ中..."
mkdir -p "$BACKUP_DIR/$TIMESTAMP"

for FILE in "${FILES_TO_BACKUP[@]}"; do
    if [ -f "$FILE" ]; then
        # ディレクトリ構造を維持してコピー
        DEST="$BACKUP_DIR/$TIMESTAMP/$FILE"
        mkdir -p "$(dirname "$DEST")"
        cp "$FILE" "$DEST"
        echo "  ✅ バックアップ完了: $FILE"
    else
        echo "  ⚠️  ファイルが見つかりません（スキップ）: $FILE"
    fi
done

echo ""

# ── Step 1.5: 全コースデータ自動バリデーション ─────────────────────────
echo "🔍 Step 1.5: 全コース模擬試験データの自動検証中..."
node frontend/validate_all_mocks.mjs
echo "  ✅ 全データ検証成功（安全にデプロイを継続します）"
echo ""

# ── Step 2: ビルド ────────────────────────────────────────
echo "🔨 Step 2: ビルド中..."
cd "$FRONTEND_DIR"
CI=false npm run build
cd ..
echo "  ✅ ビルド完了"
echo ""

# ── Step 3: Firebase デプロイ ──────────────────────────────
echo "🚀 Step 3: Firebase へデプロイ中..."
# プロジェクトのルートでデプロイを実行 (firebase.json と .firebaserc がある場所)
if command -v firebase &> /dev/null; then
    echo "  ℹ️ グローバルな Firebase CLI を使用してデプロイします..."
    firebase deploy --only hosting
else
    echo "  ℹ️ npx を使用してデプロイします..."
    npx -y firebase-tools@latest deploy --only hosting
fi
echo ""

# ── Step 4: バックアップ履歴の表示 ──────────────────────────
echo "📚 バックアップ履歴（直近5件）:"
ls -dt "$BACKUP_DIR"/*/ 2>/dev/null | head -5 | while read dir; do
    SIZE=$(du -sh "$dir" 2>/dev/null | cut -f1)
    DIRNAME=$(basename "$dir")
    echo "  📁 $DIRNAME ($SIZE)"
done

echo ""
echo "======================================"
echo "🎉 デプロイ完了！"
echo "   復元する場合: bash restore.sh"
echo "======================================"
