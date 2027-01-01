#!/usr/bin/env bash
# nai-style-craft 一键安装（macOS / Linux / Git Bash）
# 用法：
#   ./install.sh                 # 装到 ~/.dsh/skills/nai-style-craft
#   ./install.sh <目标目录>
#   CLEAN_OLD_CODEX=1 ./install.sh   # 顺便删掉旧的独立 nai-codex

set -euo pipefail
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="${1:-$HOME/.dsh/skills/nai-style-craft}"

if [ ! -f "$SRC/SKILL.md" ]; then
  echo "找不到 SKILL.md，请在解压出来的 nai-style-craft 目录里运行本脚本。" >&2
  exit 1
fi

echo "源:  $SRC"
echo "目标: $DEST"
mkdir -p "$DEST"

# 复制主体（不覆盖 .git）；先清后拷，保证不留旧文件
if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete --exclude '.git' --exclude '*.zip' --exclude '*.rar' "$SRC/" "$DEST/"
else
  cp -R "$SRC/." "$DEST/"
  rm -rf "$DEST/.git"
  find "$DEST" -maxdepth 1 -name '*.zip' -delete 2>/dev/null || true
  find "$DEST" -maxdepth 1 -name '*.rar' -delete 2>/dev/null || true
fi

# 自检
missing=0
for f in SKILL.md codex/CODEX.md codex/scripts/query.mjs codex/scripts/check-string.mjs \
         codex/scripts/artist_names_n5.txt codex/data/artist_index_n5.json codex/data/style_taxonomy.json; do
  if [ ! -f "$DEST/$f" ]; then echo "缺少: $f" >&2; missing=1; fi
done
[ "$missing" -eq 0 ] || exit 1

echo "OK: 已安装到 $DEST"

OLD="$(dirname "$DEST")/nai-codex"
if [ -d "$OLD" ]; then
  if [ "${CLEAN_OLD_CODEX:-0}" = "1" ]; then
    rm -rf "$OLD"
    echo "已删除旧的独立 nai-codex: $OLD"
  else
    echo "提示: 旧的独立 nai-codex 还在 $OLD —— 数据已内置到 codex/，可以删掉（CLEAN_OLD_CODEX=1 自动删）。"
  fi
fi

echo ""
echo "装好了。重开一个会话，把参考图丢给助手说 /试绘 就能用。"
echo "验证: node \"$DEST/codex/scripts/query.mjs\" style freng"
