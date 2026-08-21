#!/usr/bin/env bash

MIXUI_VERSION="1.1.1"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1" >&2
}

# Detect the system package manager and return an install command
detect_pkg_manager() {
    if command -v apt-get >/dev/null 2>&1; then echo "apt"; return 0; fi
    if command -v dnf     >/dev/null 2>&1; then echo "dnf"; return 0; fi
    if command -v yum     >/dev/null 2>&1; then echo "yum"; return 0; fi
    if command -v pacman  >/dev/null 2>&1; then echo "pacman"; return 0; fi
    if command -v apk     >/dev/null 2>&1; then echo "apk"; return 0; fi
    if command -v zypper  >/dev/null 2>&1; then echo "zypper"; return 0; fi
    echo ""
}

# Install the given packages with whatever package manager the system has
install_system_packages() {
    local mgr
    mgr=$(detect_pkg_manager)
    case "$mgr" in
        apt)    apt-get update -qq && apt-get install -y "$@" ;;
        dnf)    dnf install -y "$@" ;;
        yum)    yum install -y "$@" ;;
        pacman) pacman -Sy --noconfirm "$@" ;;
        apk)    apk add --no-cache "$@" ;;
        zypper) zypper --non-interactive install "$@" ;;
        *)      return 1 ;;
    esac
}

# Map a required command to the package that provides it
package_for_command() {
    case "$1" in
        sha256sum) echo "coreutils" ;;
        *)         echo "$1" ;;
    esac
}

# Make sure every command MiXui needs is present; try to install what is missing.
# Usage: ensure_dependencies curl unzip jq
ensure_dependencies() {
    local deps=("$@")
    local missing=()
    local dep
    for dep in "${deps[@]}"; do
        command -v "$dep" >/dev/null 2>&1 || missing+=("$dep")
    done
    [[ ${#missing[@]} -eq 0 ]] && return 0

    if [[ $EUID -ne 0 ]]; then
        log_error "Missing dependencies: ${missing[*]} (run as root so they can be installed)"
        return 1
    fi

    local packages=()
    for dep in "${missing[@]}"; do
        packages+=("$(package_for_command "$dep")")
    done

    log_info "Installing missing dependencies: ${packages[*]}"
    if ! install_system_packages "${packages[@]}"; then
        log_error "Could not install: ${packages[*]}"
        log_error "Install them manually and run MiXui again."
        return 1
    fi

    local still=()
    for dep in "${missing[@]}"; do
        command -v "$dep" >/dev/null 2>&1 || still+=("$dep")
    done
    if [[ ${#still[@]} -gt 0 ]]; then
        log_error "Still missing after install: ${still[*]}"
        return 1
    fi
    return 0
}

# Runtime dependencies of the manager itself
check_dependencies() {
    ensure_dependencies curl unzip jq tar sha256sum || exit 1
}

# Read config value using jq
get_config_val() {
    local key="$1"
    local config_file="$2"
    if [[ ! -f "$config_file" ]]; then
        log_error "Config file $config_file not found."
        exit 1
    fi
    jq -r ".$key" "$config_file"
}
