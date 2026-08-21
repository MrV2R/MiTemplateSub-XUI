#!/usr/bin/env bash

# Resolve base directory of the script (works with symlinks)
SCRIPT_PATH=$(readlink -f "${BASH_SOURCE[0]}")
DIR="$( cd "$( dirname "$SCRIPT_PATH" )" && pwd )"
CONFIG_FILE="/etc/3x-ui-theme-manager/config.json"

# Fallback to local config if /etc doesn't exist (for dev/testing)
if [[ ! -f "$CONFIG_FILE" ]]; then
    CONFIG_FILE="$DIR/config/config.json"
fi
# Allow overriding for testing: MIXUI_CONFIG=/path/to/config.json MiXui ...
if [[ -n "$MIXUI_CONFIG" && -f "$MIXUI_CONFIG" ]]; then
    CONFIG_FILE="$MIXUI_CONFIG"
fi

# Source libraries
source "$DIR/lib/utils.sh"
source "$DIR/lib/ui.sh"
source "$DIR/lib/filesystem.sh"
source "$DIR/lib/api.sh"
source "$DIR/lib/validator.sh"
source "$DIR/lib/semver.sh"
source "$DIR/lib/package.sh"
source "$DIR/lib/update.sh"
source "$DIR/lib/self_update.sh"
source "$DIR/lib/build.sh"

check_dependencies

# Pick a theme from the registry and install it (shared by menu + search flow)
interactive_install() {
    echo "Fetching available themes..."
    local registry_file
    registry_file=$(fetch_registry "$CONFIG_FILE")
    if [[ -z "$registry_file" || ! -f "$registry_file" ]]; then
        log_error "Could not load the theme list. Check the server's internet access."
        return 1
    fi

    mapfile -t pkg_ids   < <(jq -r '.packages[].id' "$registry_file")
    mapfile -t pkg_names < <(jq -r '.packages[].name' "$registry_file")
    mapfile -t pkg_desc  < <(jq -r '.packages[].description' "$registry_file")

    echo ""
    local i
    for i in "${!pkg_names[@]}"; do
        printf "  %2d) %-18s %s\n" "$((i+1))" "${pkg_ids[$i]}" "${pkg_names[$i]}"
    done
    echo ""

    local selection
    read -p "Select a theme to install (1-${#pkg_names[@]}), or 0 to cancel: " selection
    if [[ "$selection" == "0" || -z "$selection" ]]; then
        echo "Cancelled."
        return 0
    fi
    if ! [[ "$selection" =~ ^[0-9]+$ ]] || [ "$selection" -lt 1 ] || [ "$selection" -gt "${#pkg_names[@]}" ]; then
        log_error "Invalid selection."
        return 1
    fi

    local idx=$((selection-1))
    echo "Installing ${pkg_names[$idx]}..."
    install_package "${pkg_ids[$idx]}@latest" "$CONFIG_FILE"
}

interactive_remove() {
    local install_dir
    install_dir=$(get_config_val "installDirectory" "$CONFIG_FILE")

    if [[ ! -d "$install_dir" ]]; then
        echo "No themes installed."
        return 0
    fi

    mapfile -t installed_dirs < <(find "$install_dir" -mindepth 1 -maxdepth 1 -type d | sort)
    if [[ ${#installed_dirs[@]} -eq 0 ]]; then
        echo "No themes installed."
        return 0
    fi

    echo "Installed themes:"
    local i
    for i in "${!installed_dirs[@]}"; do
        local dir="${installed_dirs[$i]}"
        local pid name
        pid=$(basename "$dir")
        name="$pid"
        [[ -f "$dir/manifest.json" ]] && name=$(jq -r '.name // empty' "$dir/manifest.json")
        printf "  %2d) %-18s %s\n" "$((i+1))" "$pid" "$name"
    done
    echo ""

    local r_sel
    read -p "Select a theme to remove (1-${#installed_dirs[@]}), or 0 to cancel: " r_sel
    if [[ "$r_sel" == "0" || -z "$r_sel" ]]; then
        echo "Cancelled."
        return 0
    fi
    if ! [[ "$r_sel" =~ ^[0-9]+$ ]] || [ "$r_sel" -lt 1 ] || [ "$r_sel" -gt "${#installed_dirs[@]}" ]; then
        log_error "Invalid selection."
        return 1
    fi

    # The registry id is the directory name, not the manifest id.
    local pkg_id
    pkg_id=$(basename "${installed_dirs[$((r_sel-1))]}")
    remove_package "$CONFIG_FILE" "$pkg_id"
}

# CLI routing
if [[ $# -gt 0 ]]; then
    case "$1" in
        search)
            if [[ -z "$2" ]]; then log_error "Usage: MiXui search <query>"; exit 1; fi
            search_packages "$2" "$CONFIG_FILE"
            ;;
        install)
            if [[ -z "$2" ]]; then log_error "Usage: MiXui install <package_id>[@version]"; exit 1; fi
            install_package "$2" "$CONFIG_FILE"
            ;;
        remove|uninstall)
            if [[ -z "$2" ]]; then log_error "Usage: MiXui remove <package_id>"; exit 1; fi
            remove_package "$CONFIG_FILE" "$2"
            ;;
        list|ls)
            list_installed_packages "$CONFIG_FILE"
            ;;
        upgrade|update)
            upgrade_packages "$CONFIG_FILE"
            ;;
        build)
            if [[ -z "$2" ]]; then log_error "Usage: MiXui build <path-to-theme>"; exit 1; fi
            build_package "$2"
            ;;
        self-update)
            self_update "$CONFIG_FILE"
            ;;
        version|--version|-v)
            echo "MiXui v$MIXUI_VERSION"
            ;;
        help|--help|-h)
            show_help
            ;;
        *)
            log_error "Unknown command: $1"
            echo ""
            show_help
            exit 1
            ;;
    esac
    exit $?
fi

# Interactive TUI routing
while true; do
    show_menu
    read -p "Select an option: " choice
    case "$choice" in
        1) interactive_install; read -p "Press enter to continue..." ;;
        2) upgrade_packages "$CONFIG_FILE"; read -p "Press enter to continue..." ;;
        3) list_installed_packages "$CONFIG_FILE"; read -p "Press enter to continue..." ;;
        4) interactive_remove; read -p "Press enter to continue..." ;;
        5)
            read -p "Search for: " query
            [[ -n "$query" ]] && search_packages "$query" "$CONFIG_FILE"
            read -p "Press enter to continue..."
            ;;
        6) self_update "$CONFIG_FILE"; read -p "Press enter to continue..." ;;
        7) show_help; read -p "Press enter to continue..." ;;
        8) echo "Bye."; exit 0 ;;
        *) echo "Invalid option."; sleep 1 ;;
    esac
done
