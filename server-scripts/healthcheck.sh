#!/usr/bin/env bash
# Cron se har 5 minute chalao. App band mila to PM2 se restart karta hai.
# crontab -e  ->  */5 * * * * /home/ubuntu/healthcheck.sh
export PATH=/usr/local/bin:/usr/bin:/bin

URL="http://127.0.0.1:3000/api/health"
LOG="$HOME/healthcheck.log"
APP_NAME="nextjs-ssr-site"

if ! curl -fsS --max-time 5 "$URL" > /dev/null; then
  echo "[$(date '+%F %T')] App DOWN. Restarting $APP_NAME" >> "$LOG"
  pm2 restart "$APP_NAME" >> "$LOG" 2>&1
fi
