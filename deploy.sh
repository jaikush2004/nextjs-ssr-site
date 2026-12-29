
#!/bin/bash
set -e

APP_DIR="/var/www/nextjs-ssr-site"
APP_NAME="nextjs-ssr-site"

echo "Starting deployment..."

cd "$APP_DIR"

git fetch origin main
git reset --hard origin/main

npm ci
npm run build

if [ ! -f ".next/standalone/server.js" ]; then
    echo "Standalone server not found!"
    exit 1
fi

mkdir -p .next/standalone/.next

rm -rf .next/standalone/.next/static
cp -r .next/static .next/standalone/.next/static

if [ -d public ]; then
    rm -rf .next/standalone/public
    cp -r public .next/standalone/public
fi

pm2 startOrReload ecosystem.config.js --update-env
pm2 save

sleep 3

curl -f http://127.0.0.1:3000/api/health

echo "Deployment successful!"
pm2 status

