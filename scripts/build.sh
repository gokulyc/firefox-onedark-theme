#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/src"
DIST="$ROOT/dist"

rm -rf "$DIST"
mkdir -p "$DIST"

VERSION=$(node -e "console.log(require('$SRC/manifest.json').version)")
NAME=$(node -e "console.log(require('$SRC/manifest.json').name.toLowerCase().replace(/[^a-z0-9]+/g,'-'))")

cd "$SRC"
zip -r "$DIST/$NAME-$VERSION.xpi" . -x "*.DS_Store"
echo "Built $DIST/$NAME-$VERSION.xpi"
