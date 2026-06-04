#!/bin/bash
# ============================================================
# restore.sh — Project Eagle バックアップ復元スクリプト
# 使い方: bash restore.sh
# ============================================================

BACKUP_DIR="./backups"

echo ""
echo "🔄 Project Eagle — バックアップ復元"
echo "======================================"
echo ""

# バックアップ一覧を表示
echo "利用可能なバックアップ:"
BACKUPS=($(ls -dt "$BACKUP_DIR"/*/ 2>/dev/null | head -10))

if [ ${#BACKUPS[@]} -eq 0 ]; then
    echo "  ⚠️  バックアップが見つかりません"
    exit 1
fi

for i in "${!BACKUPS[@]}"; do
    DIRNAME=$(basename "${BACKUPS[$i]}")
    SIZE=$(du -sh "${BACKUPS[$i]}" 2>/dev/null | cut -f1)
    echo "  [$i] $DIRNAME ($SIZE)"
done

echo ""
read -p "復元するバックアップ番号を入力してください: " CHOICE

if ! [[ "$CHOICE" =~ ^[0-9]+$ ]] || [ "$CHOICE" -ge "${#BACKUPS[@]}" ]; then
    echo "❌ 無効な番号です"
    exit 1
fi

SELECTED="${BACKUPS[$CHOICE]}"
echo ""
echo "📦 選択されたバックアップ: $(basename "$SELECTED")"
read -p "本当に復元しますか？ (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ]; then
    echo "キャンセルしました"
    exit 0
fi

# ファイルを復元
find "$SELECTED" -type f | while read BACKUP_FILE; do
    # バックアップディレクトリからの相対パスを取得
    RELATIVE="${BACKUP_FILE#$SELECTED}"
    TARGET="./$RELATIVE"
    
    if [ -f "$TARGET" ]; then
        cp "$BACKUP_FILE" "$TARGET"
        echo "  ✅ 復元: $RELATIVE"
    fi
done

echo ""
echo "======================================"
echo "🎉 復元完了！"
echo "   デプロイするには: bash deploy.sh"
echo "======================================"
