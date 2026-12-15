#!/bin/sh
# Builds the documentation website and uploads it to the web server named in DEPLOY_TARGET
# (an rsync target such as host:/path/to/docs/).
# Without --live it only shows what would change (rsync --dry-run).
set -eu
cd "$(dirname "$0")/.."
TARGET="${DEPLOY_TARGET:?Set DEPLOY_TARGET to an rsync target, for example host:/path/to/docs/}"

npm run build

if [ "${1:-}" = "--live" ]; then
  rsync -rtv --delete --exclude='.DS_Store' .vitepress/dist/ "$TARGET"
else
  rsync -rtv --delete --exclude='.DS_Store' --dry-run .vitepress/dist/ "$TARGET"
  echo
  echo "Dry run only. To upload for real: npm run deploy -- --live"
fi
