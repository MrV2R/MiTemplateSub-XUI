#!/usr/bin/env bash

self_update() {
    local config_file="$1"

    log_info "Current MiXui version: $MIXUI_VERSION"
    log_info "Checking for MiXui updates..."

    local registry_file
    registry_file=$(fetch_registry "$config_file")
    if [[ -z "$registry_file" || ! -f "$registry_file" ]]; then
        log_error "Failed to fetch the registry."
        return 1
    fi

    local remote_version remote_url
    remote_version=$(jq -r '.manager.version // empty' "$registry_file")
    remote_url=$(jq -r '.manager.url // empty' "$registry_file")

    if [[ -z "$remote_version" ]]; then
        log_warn "The registry does not publish a manager version."
        return 1
    fi

    log_info "Latest published version: $remote_version"

    semver_compare "$MIXUI_VERSION" "$remote_version"
    if [[ $? -ne 2 ]]; then
        log_info "MiXui is already up to date."
        return 0
    fi

    if [[ -z "$remote_url" ]]; then
        log_warn "No installer URL published; update manually with:"
        echo "  bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)"
        return 1
    fi

    read -p "Update MiXui to v$remote_version now? [Y/n] " choice
    if [[ -n "$choice" && "$choice" != "Y" && "$choice" != "y" ]]; then
        log_info "Update cancelled."
        return 0
    fi

    local tmp_installer
    tmp_installer=$(mktemp)
    if ! http_get "$remote_url" "$tmp_installer"; then
        log_error "Failed to download the installer."
        rm -f "$tmp_installer"
        return 1
    fi

    log_info "Running the installer..."
    MIXUI_SKIP_LAUNCH=1 bash "$tmp_installer"
    local rc=$?
    rm -f "$tmp_installer"

    if [[ $rc -eq 0 ]]; then
        log_info "MiXui updated. Run 'MiXui' to start the new version."
    else
        log_error "The installer exited with code $rc."
    fi
    return $rc
}
