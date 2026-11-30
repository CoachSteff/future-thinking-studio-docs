#!/bin/sh
# Builds the documentation website and uploads it to futurethinkingstudio.coachsteff.live/docs/.
# Without --live it only shows what would change (rsync --dry-run).
set -eu
cd "$(dirname "$0")/.."
TARGET='hostinger-web:/var/www/sites/futurethinkingstudio.coachsteff.live/docs/'

npm run build

if [ "${1:-}" = "--live" ]; then
  rsync -rtv --delete --exclude='.DS_Store' .vitepress/dist/ "$TARGET"
else
  rsync -rtv --delete --exclude='.DS_Store' --dry-run .vitepress/dist/ "$TARGET"
  echo
  echo "Dry run only. To upload for real: npm run deploy -- --live"
fi
