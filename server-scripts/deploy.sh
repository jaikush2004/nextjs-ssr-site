#!/usr/bin/env bash
# Is script ko server par ~/deploy.sh ke roop mein rakho.
# GitHub Actions har push par isi ko chalata hai:  bash ~/deploy.sh
set -euo pipefail

APP_NAME="nextjs-ssr-site"
APP_DIR="$HOME/nextjs-ssr-site"
BRANCH="main"
LOG_FILE="$HOME/deploy.log"

log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG_FILE"; }

main() {
  log "===== Deploy started ====="
  cd "$APP_DIR"

  log "Latest code laa rahe hain (branch: $BRANCH)"
  git fetch origin "$BRANCH"
  git reset --hard "origin/$BRANCH"

  log "Dependencies install"
  if [ -f package-lock.json ]; then
    npm ci
  else
    npm install
  fi

  log "Next.js build"
  npm run build

  COMMIT=$(git rev-parse --short HEAD)
  MESSAGE=$(git log -1 --pretty=%s | sed 's/"/\\"/g')
  printf '{"commit":"%s","message":"%s","deployedAt":"%s"}\n' \
    "$COMMIT" "$MESSAGE" "$(date -u '+%FT%TZ')" > deploy-info.json

  log "PM2 se app restart"
  if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
    pm2 reload ecosystem.config.js --update-env
  else
    pm2 start ecosystem.config.js
  fi
  pm2 save

  log "Health check"
  for i in 1 2 3 4 5 6; do
    if curl -fsS http://127.0.0.1:3000/api/health > /dev/null; then
      log "Health check PASSED. Deployed commit: $COMMIT"
      return 0
    fi
    log "App abhi ready nahi (try $i/6), 5 second ruko"
    sleep 5
  done

  log "Health check FAILED"
  pm2 logs "$APP_NAME" --lines 30 --nostream || true
  return 1
}

main "$@"
