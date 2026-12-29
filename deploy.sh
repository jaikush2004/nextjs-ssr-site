#!/bin/bash

set -e

APP_DIR="/var/www/nextjs-ssr-site"
APP_NAME="nextjs-ssr-site"

echo "Starting deployment..."

cd "$APP_DIR"

if [ ! -f "server.js" ]; then
    echo "server.js not found!"
    exit 1
fi

if [ ! -d ".next/static" ]; then
    echo "Static assets not found!"
    exit 1
fi

if pm2 describe "$APP_NAME" >/dev/null 2>&1; then
    pm2 reload ecosystem.config.js --update-env
else
    pm2 start ecosystem.config.js
fi

pm2 save

echo "Deployment successful!"

pm2 status
