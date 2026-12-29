#!/usr/bin/env bash
# EC2 (Ubuntu) par ek baar chalane wali setup script.
# Chalane ka tareeka:  bash setup-server.sh
set -euo pipefail

echo "== 1. System update =="
sudo apt-get update -y
sudo apt-get upgrade -y

echo "== 2. Git, curl, nginx install =="
sudo apt-get install -y git curl nginx

echo "== 3. 2GB swap (chhote instance par next build ke liye memory chahiye) =="
if ! swapon --show | grep -q '/swapfile'; then
  sudo fallocate -l 2G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
else
  echo "Swap pehle se hai, skip."
fi

echo "== 4. Node.js 22 LTS install =="
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

echo "== 5. PM2 install =="
sudo npm install -g pm2

echo "== Versions =="
node -v
npm -v
pm2 -v
nginx -v
git --version

echo "Setup complete. Agla step: repo clone karo, PM2 start karo, Nginx config lagao."
