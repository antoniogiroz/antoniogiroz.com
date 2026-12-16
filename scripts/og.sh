#!/bin/sh
# Renders the social preview images (1200x630) in public/og/ with headless Chrome.
# The networks keep a picture by its address: after a change, give the files a new name here and in Layout.astro.
set -e
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="$(mktemp -d)"
for lang in en es; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --user-data-dir="$PROFILE" --window-size=1200,630 --virtual-time-budget=3000 \
    --screenshot="public/og/share-$lang.png" "file://$PWD/scripts/og.html?lang=$lang" >/dev/null 2>&1
done
rm -rf "$PROFILE"
echo "Rendered public/og/share-en.png and public/og/share-es.png"
