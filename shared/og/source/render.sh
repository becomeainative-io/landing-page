#!/bin/bash
# Make the link preview images (og:image, 1200 x 630) from og.html with headless Google Chrome.
# Usage: bash shared/og/source/render.sh            (all variants)
#        bash shared/og/source/render.sh home quiz  (only these variants)
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
OUT="$(dirname "$DIR")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
VARIANTS="${*:-home benchmark letter plan quiz apply res}"
for p in $VARIANTS; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --virtual-time-budget=3000 \
    --screenshot="$OUT/$p.png" "file://$DIR/og.html?p=$p" >/dev/null 2>&1
  echo "$OUT/$p.png"
done
