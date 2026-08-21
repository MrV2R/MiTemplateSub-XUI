#!/usr/bin/env bash

# The registry package id is the directory name a theme is installed under
# (e.g. "frost"), which is not the same as the manifest id ("theme.frost").
installed_package_id() {
    local dir="$1"
    basename "$dir"
}

upgrade_packages() {
    local config_file="$1"
    local install_dir
    install_dir=$(get_config_val "installDirectory" "$config_file")

    local packages_found=false
    local registry_file=""

    if [[ -d "$install_dir" ]]; then
        for dir in "$install_dir"/*; do
            [[ -d "$dir" && -f "$dir/manifest.json" ]] || continue
            packages_found=true

            local active_id active_version
            active_id=$(installed_package_id "$dir")
            active_version=$(jq -r '.version // "0.0.0"' "$dir/manifest.json")

            log_info "Checking updates for $active_id (v$active_version)..."

            if [[ -z "$registry_file" ]]; then
                registry_file=$(fetch_registry "$config_file")
            fi
            if [[ -z "$registry_file" || ! -f "$registry_file" ]]; then
                log_warn "Could not fetch the registry; skipping update check."
                return 1
            fi

            local package_data
            package_data=$(jq -c --arg id "$active_id" '.packages[] | select(.id == $id)' "$registry_file")
            if [[ -z "$package_data" ]]; then
                log_warn "$active_id is not in the registry (installed manually?). Skipping."
                continue
            fi

            local latest_version
            latest_version=$(echo "$package_data" | jq -r '.latest')

            semver_compare "$active_version" "$latest_version"
            local cmp_res=$?

            if [[ $cmp_res -eq 2 ]]; then
                log_info "Update available for $active_id: $active_version -> $latest_version"
                read -p "Update now? [Y/n] " choice
                if [[ -z "$choice" || "$choice" == "Y" || "$choice" == "y" ]]; then
                    install_package "$active_id@latest" "$config_file"
                fi
            else
                log_info "$active_id is up to date (v$active_version)."
            fi
        done
    fi

    if [[ "$packages_found" == false ]]; then
        log_info "No themes installed yet — nothing to update."
    fi
}
