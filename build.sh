#!/bin/bash
# Сборка фронта без pnpm: нужен Node.js (см. ниже).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

if [[ ! -f "node_modules/rollup/dist/bin/rollup" ]]; then
  echo "Нет node_modules. Установите зависимости:"
  echo "  sudo pacman -S nodejs npm   # SteamOS / Arch"
  echo "  npm install"
  exit 1
fi

NODE_CMD=""
if command -v node >/dev/null 2>&1; then
  NODE_CMD="node"
elif [[ -x /usr/bin/node ]]; then
  NODE_CMD="/usr/bin/node"
fi

if [[ -z "$NODE_CMD" ]]; then
  echo "Команда «node» не найдена."
  echo "На Steam Deck (SteamOS):  sudo pacman -S nodejs npm"
  echo "Потом:  npm install && ./build.sh"
  exit 1
fi

sudo chown -R "$(id -un):$(id -gn)" dist 2>/dev/null || true
exec "$NODE_CMD" "./node_modules/rollup/dist/bin/rollup" -c
