#!/bin/bash
set +e

PLUGIN_DIR="/home/deck/homebrew/plugins/Decky LocalFix"
LEGACY_DIR="/home/deck/homebrew/plugins/DeckyLocalFix"
GITHUB_REPO="${GITHUB_REPO:-mashakulina/DeckyLocalFix}"
API_URL="https://api.github.com/repos/${GITHUB_REPO}/releases/latest"
TMP_DIR="/tmp/deckylocalfix_install"

# Extra curl flags, e.g. GITHUB_CURL_EXTRA="--proxy http://127.0.0.1:8080"
COMMON_CURL=(
  -fsSL
  -H "User-Agent: DeckyLocalFix-Install/1"
  --connect-timeout 30
  --max-time 900
  --retry 5
  --retry-delay 5
  --retry-connrefused
)
if [ -n "${GITHUB_CURL_EXTRA:-}" ]; then
  # shellcheck disable=SC2206
  COMMON_CURL+=( ${GITHUB_CURL_EXTRA} )
fi

# Usage: github_fetch URL [output_file]. Without output_file -> stdout.
github_fetch() {
  local url="$1"
  local outfile="${2:-}"
  attempt() {
    local extra=( "$@" )
    if [ -n "$outfile" ]; then
      sudo -E curl "${extra[@]}" "${COMMON_CURL[@]}" -o "$outfile" "$url"
    else
      sudo -E curl "${extra[@]}" "${COMMON_CURL[@]}" "$url"
    fi
  }

  if attempt; then return 0; fi
  echo "== curl failed, retry with IPv4 only ==" >&2
  if attempt -4; then return 0; fi
  echo "== curl failed, retry IPv4 + HTTP/1.1 ==" >&2
  if attempt -4 --http1.1; then return 0; fi

  if [ -n "$outfile" ] && command -v wget >/dev/null 2>&1; then
    echo "== trying wget ==" >&2
    if sudo -E wget -q --timeout=30 --tries=5 -O "$outfile" "$url"; then return 0; fi
  fi

  echo "ERROR: could not download: $url" >&2
  echo "Hint: unstable link to GitHub — try VPN; or export HTTPS_PROXY and run with: sudo -E bash InstallPlugin.sh" >&2
  return 1
}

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
API_JSON="$(github_fetch "$API_URL")" || {
  echo "ERROR: GitHub API request failed (network or TLS). See messages above."
  exit 1
}

if command -v jq >/dev/null 2>&1; then
  ASSET_URL="$(printf '%s' "$API_JSON" | jq -r '.zipball_url')"
else
  ASSET_URL="$(printf '%s' "$API_JSON" | grep '"zipball_url":' | head -1 | cut -d '"' -f 4)"
fi

if [ -z "$ASSET_URL" ] || [ "$ASSET_URL" = "null" ]; then
  echo "ERROR: could not get zipball_url from GitHub API"
  exit 1
fi

echo "== Downloading archive =="
github_fetch "$ASSET_URL" release.zip || exit 1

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
