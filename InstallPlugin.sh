#!/bin/bash
set +e

PLUGIN_DIR="/home/deck/homebrew/plugins/Decky LocalFix"
LEGACY_DIR="/home/deck/homebrew/plugins/DeckyLocalFix"
GITHUB_REPO="${GITHUB_REPO:-mashakulina/DeckyLocalFix}"
API_URL="https://api.github.com/repos/${GITHUB_REPO}/releases/latest"
TMP_DIR="/tmp/deckylocalfix_install"

echo "== Stopping plugin_loader =="
sudo systemctl stop plugin_loader.service || true

echo "== Removing previous install =="
sudo rm -rf "$PLUGIN_DIR" || true
sudo rm -rf "$LEGACY_DIR" || true

echo "== Installing Decky LocalFix from latest GitHub release =="

sudo rm -rf "$TMP_DIR" || true
sudo mkdir -p "$TMP_DIR" || exit 1
cd "$TMP_DIR" || exit 1

echo "== Fetching latest release (${GITHUB_REPO}) =="
if command -v jq >/dev/null 2>&1; then
  ASSET_URL="$(sudo curl -fsSL "$API_URL" | jq -r '.zipball_url')"
else
  ASSET_URL="$(sudo curl -fsSL "$API_URL" | grep '"zipball_url":' | head -1 | cut -d '"' -f 4)"
fi

if [ -z "$ASSET_URL" ] || [ "$ASSET_URL" = "null" ]; then
  echo "ERROR: could not get zipball_url from GitHub API"
  exit 1
fi

echo "== Downloading archive =="
sudo curl -fSL -o release.zip "$ASSET_URL" || exit 1

echo "== Extracting =="
sudo unzip -qo release.zip || exit 1

INNER_DIR="$(sudo find . -maxdepth 1 -mindepth 1 -type d | head -n 1)"
if [ ! -d "$INNER_DIR" ]; then
  echo "ERROR: could not find root folder inside archive"
  exit 1
fi

if [ ! -f "$INNER_DIR/main.py" ] || [ ! -f "$INNER_DIR/plugin.json" ] || [ ! -f "$INNER_DIR/dist/index.js" ]; then
  echo "ERROR: archive is missing main.py, plugin.json, or dist/index.js"
  exit 1
fi

echo "== Copying to ${PLUGIN_DIR} =="
sudo mkdir -p "$PLUGIN_DIR"
sudo cp -a "$INNER_DIR"/. "$PLUGIN_DIR/"

sudo rm -rf "$TMP_DIR" || true

echo "== Starting plugin_loader =="
sudo systemctl start plugin_loader.service || true

echo "✅ Decky LocalFix installed."
echo "🔄 Restart Steam or Decky if the plugin does not appear."
