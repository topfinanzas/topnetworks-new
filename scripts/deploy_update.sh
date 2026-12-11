#!/bin/bash
# Deploys topnetworks.co on the production VM (topfinanzas-com).
# Run on the server: cd /var/www/html/topnetworks-new && sudo bash ./scripts/deploy_update.sh
# Same flow as the other TopNetworks sites; this repo uses npm (package-lock.json).
export GIT_MERGE_AUTOEDIT=no

# Exit immediately if a command exits with a non-zero status.
set -e
MAIN_BRANCH="main"
PM2_APP="topnetworks-new"

cd "$(dirname "$0")/.."

echo "--- Starting Application Update ---"

echo "[1/6] Checking out deployment branch '$MAIN_BRANCH'..."
sudo git checkout "$MAIN_BRANCH"

echo "[2/6] Pulling latest changes from Git repository (origin $MAIN_BRANCH)..."
sudo git pull origin "$MAIN_BRANCH"

echo "[3/6] Removing previous build directory (.next)..."
sudo rm -rf .next

echo "[4/6] Building the application..."
sudo env "PATH=$PATH" npm run build

echo "[5/6] Restarting PM2 process '$PM2_APP'..."
sudo pm2 restart "$PM2_APP"

echo "[6/6] Saving current PM2 process list..."
sudo pm2 save

echo "--- Application Update Finished Successfully ---"

exit 0
