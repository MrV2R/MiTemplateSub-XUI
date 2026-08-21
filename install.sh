#!/usr/bin/env bash
#
# Convenience wrapper: the real installer lives in theme-manager/install.sh.
# Kept so `bash install.sh` from the repo root keeps working.
#
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

if [[ -f "$SCRIPT_DIR/theme-manager/install.sh" ]]; then
    exec bash "$SCRIPT_DIR/theme-manager/install.sh" "$@"
fi

exec bash <(curl -fsSL https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh) "$@"
