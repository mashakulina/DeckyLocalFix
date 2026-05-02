#!/bin/bash
set +e

PLUGIN_DIR="/home/deck/homebrew/plugins/Decky LocalFix"
LEGACY_DIR="/home/deck/homebrew/plugins/DeckyLocalFix"

echo "== Stopping plugin_loader =="
sudo systemctl stop plugin_loader.service || true

echo "== Removing Decky LocalFix =="
sudo rm -rf "$PLUGIN_DIR" || true
sudo rm -rf "$LEGACY_DIR" || true

echo "== Starting plugin_loader =="
sudo systemctl start plugin_loader.service || true

echo "✅ Decky LocalFix removed."
