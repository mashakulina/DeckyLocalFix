#!/bin/bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
PLUGIN_NAME="$(python3 -c "import json; print(json.load(open('$ROOT/plugin.json', encoding='utf-8'))['name'])")"
DEST="${DECKY_PLUGIN_DEST:-/home/deck/homebrew/plugins/${PLUGIN_NAME}}"

# Для пользователей без сборки: ./InstallPlugin.sh (последний релиз с GitHub, уже с dist/).
# Удаление установленной копии: ./UninstallPlugin.sh
#
# Этот скрипт — для разработки: копирует текущий клон после pnpm run build / ./build.sh.
# Разработка: полностью без бандла нельзя — Decky грузит dist/index.js.
# Обойти *ручной* build после каждой правки:
#   1) В каталоге плагина:  pnpm run watch  (или npm run watch) — Rollup сам пересобирает dist при сохранении.
#   2) Один раз поставить симлинк вместо копирования (loader читает тот же каталог):
#        sudo rm -rf "$DEST" && sudo ln -sfn "$ROOT" "$DEST"
#      main.py/plugin.json тогда тоже из репозитория; для Python иногда хватает перезагрузки плагина в Decky.
# Плагины только на Python не вызывают rollup — поэтому там «ничего не пересобирается».

if [[ ! -f "$ROOT/dist/index.js" ]]; then
  echo "Сначала соберите фронтенд: cd \"$ROOT\" && pnpm install && pnpm run build"
  exit 1
fi

# Каталог plugins на SteamOS обычно root:root — нужен sudo
sudo mkdir -p "$DEST"
sudo cp -f "$ROOT/plugin.json" "$ROOT/main.py" "$ROOT/package.json" "$DEST/"
sudo cp -rf "$ROOT/dist" "$DEST/"
echo "Скопировано в $DEST (name из plugin.json: $PLUGIN_NAME)"
if ! grep -q "DeckyLocalFix.pending_locale_id" "$ROOT/dist/index.js" 2>/dev/null; then
  echo "ВНИМАНИЕ: dist выглядит устаревшим — выполните сборку (pnpm run build / rollup -c)."
fi
echo "Перезапуск: sudo systemctl restart plugin_loader.service"
