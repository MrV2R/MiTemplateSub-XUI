#!/usr/bin/env bash
#
# Installer for MiTemplateSub-XUI's theme manager (MiXui).
# Safe to re-run: it upgrades the manager and keeps your existing settings.
#
set -o pipefail

INSTALL_DIR="/opt/3x-ui-theme-manager"
CONFIG_DIR="/etc/3x-ui-theme-manager"
REPO_TARBALL="https://github.com/MrV2R/MiTemplateSub-XUI/archive/refs/heads/main.tar.gz"

echo "Installing MiTemplateSub-XUI theme manager (MiXui)..."

if [[ $EUID -ne 0 ]]; then
    echo "This script must be run as root." >&2
    exit 1
fi

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Running from a local clone? (either the repo root or theme-manager/)
if [[ -f "$SCRIPT_DIR/manager.sh" && -d "$SCRIPT_DIR/config" ]]; then
    USE_LOCAL=true
    LOCAL_SRC_DIR="$SCRIPT_DIR"
elif [[ -f "$SCRIPT_DIR/theme-manager/manager.sh" && -d "$SCRIPT_DIR/theme-manager/config" ]]; then
    USE_LOCAL=true
    LOCAL_SRC_DIR="$SCRIPT_DIR/theme-manager"
else
    USE_LOCAL=false
fi

# ---- dependencies --------------------------------------------------------
install_packages() {
    if   command -v apt-get >/dev/null 2>&1; then apt-get update -qq && apt-get install -y "$@"
    elif command -v dnf     >/dev/null 2>&1; then dnf install -y "$@"
    elif command -v yum     >/dev/null 2>&1; then yum install -y "$@"
    elif command -v pacman  >/dev/null 2>&1; then pacman -Sy --noconfirm "$@"
    elif command -v apk     >/dev/null 2>&1; then apk add --no-cache "$@"
    elif command -v zypper  >/dev/null 2>&1; then zypper --non-interactive install "$@"
    else return 1
    fi
}

MISSING=()
for cmd in curl unzip jq tar; do
    command -v "$cmd" >/dev/null 2>&1 || MISSING+=("$cmd")
done
command -v sha256sum >/dev/null 2>&1 || MISSING+=("coreutils")

if [[ ${#MISSING[@]} -gt 0 ]]; then
    echo "Installing dependencies: ${MISSING[*]}"
    if ! install_packages "${MISSING[@]}"; then
        echo "Could not install: ${MISSING[*]}" >&2
        echo "Install them manually, then run this script again." >&2
        exit 1
    fi
fi

# ---- fetch sources -------------------------------------------------------
TMP_DIR=""
cleanup() { [[ -n "$TMP_DIR" && -d "$TMP_DIR" ]] && rm -rf "$TMP_DIR"; }
trap cleanup EXIT

if [[ "$USE_LOCAL" == true ]]; then
    echo "Using local repository files from $LOCAL_SRC_DIR"
    SRC_DIR="$LOCAL_SRC_DIR"
else
    TMP_DIR=$(mktemp -d)
    echo "Downloading MiTemplateSub-XUI..."
    if ! curl -fsSL --retry 3 "$REPO_TARBALL" | tar xz -C "$TMP_DIR" --strip-components=1; then
        echo "Download failed. Check the server's internet access and try again." >&2
        exit 1
    fi
    SRC_DIR="$TMP_DIR/theme-manager"
fi

if [[ ! -f "$SRC_DIR/manager.sh" ]]; then
    echo "manager.sh not found in $SRC_DIR" >&2
    exit 1
fi

# ---- install -------------------------------------------------------------
mkdir -p "$INSTALL_DIR" "$CONFIG_DIR"

echo "Copying files to $INSTALL_DIR..."
rm -rf "${INSTALL_DIR:?}/lib"
cp -r "$SRC_DIR/." "$INSTALL_DIR/"

# Keep the user's settings; only add keys that are new in this version.
DEFAULT_CONFIG="$INSTALL_DIR/config/config.json"
USER_CONFIG="$CONFIG_DIR/config.json"

if [[ -f "$USER_CONFIG" ]] && jq -e . "$USER_CONFIG" >/dev/null 2>&1; then
    echo "Keeping your existing settings ($USER_CONFIG)"
    MERGED=$(jq -s '.[0] * .[1]' "$DEFAULT_CONFIG" "$USER_CONFIG")
    printf '%s\n' "$MERGED" > "$USER_CONFIG"
else
    cp "$DEFAULT_CONFIG" "$USER_CONFIG"
fi

chmod +x "$INSTALL_DIR/manager.sh" "$INSTALL_DIR/install.sh"
chmod +x "$INSTALL_DIR/lib/"*.sh

ln -sf "$INSTALL_DIR/manager.sh" "/usr/local/bin/MiXui"
ln -sf "$INSTALL_DIR/manager.sh" "/usr/local/bin/mixui"        # lowercase convenience alias
ln -sf "$INSTALL_DIR/manager.sh" "/usr/local/bin/neotemplate"  # legacy alias
ln -sf "$INSTALL_DIR/manager.sh" "/usr/local/bin/3x-ui-theme"  # legacy alias

echo ""
echo "Installation complete."
echo "Run 'MiXui' any time to open the theme manager."
echo "----------------------------------------"
echo "MiTemplateSub-XUI — 50 themes for 3x-ui"
echo "Channel: @MrV2R    by: @MilooliM"
echo "----------------------------------------"

# self-update calls us with MIXUI_SKIP_LAUNCH=1 so it doesn't nest menus
if [[ -z "$MIXUI_SKIP_LAUNCH" ]]; then
    if [[ -e /dev/tty ]]; then
        MiXui < /dev/tty
    else
        echo "No terminal attached — start it later with: MiXui"
    fi
fi
