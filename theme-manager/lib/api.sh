#!/usr/bin/env bash

# Download a URL to a file. Fails loudly on HTTP errors instead of saving
# the error page over the target file.
http_get() {
    local url="$1"
    local out="$2"
    local timestamp
    timestamp=$(date +%s)
    local sep="?"
    [[ "$url" == *"?"* ]] && sep="&"
    curl -fsSL --retry 3 --retry-delay 2 --connect-timeout 15 \
         "${url}${sep}t=${timestamp}" -o "$out"
}

fetch_repository() {
    local repo_url="$1"
    local cache_file="$2"
    if ! http_get "$repo_url" "$cache_file"; then
        log_error "Failed to fetch repository data from $repo_url"
        return 1
    fi
    if ! jq -e . "$cache_file" >/dev/null 2>&1; then
        log_error "Repository data is not valid JSON. Check your connection or DNS."
        return 1
    fi
}

download_theme() {
    local theme_url="$1"
    local output_file="$2"
    if ! http_get "$theme_url" "$output_file"; then
        log_error "Failed to download theme from $theme_url"
        return 1
    fi
    if [[ ! -s "$output_file" ]]; then
        log_error "Downloaded file is empty."
        return 1
    fi
}

# Fetch the single registry.json file on-the-fly
fetch_registry() {
    local config_file="$1"
    local repo_url
    local cache_dir
    repo_url=$(get_config_val "repositoryUrl" "$config_file")
    cache_dir=$(get_config_val "cacheDirectory" "$config_file")
    local registry_file="$cache_dir/registry.json"

    safe_create_dir "$cache_dir"

    if fetch_repository "$repo_url" "$registry_file"; then
        echo "$registry_file"
    else
        return 1
    fi
}

search_packages() {
    local query="$1"
    local config_file="$2"

    local registry_file
    registry_file=$(fetch_registry "$config_file")
    if [[ -z "$registry_file" || ! -f "$registry_file" ]]; then
        log_error "Failed to load registry."
        return 1
    fi

    echo -e "${BLUE}Search results for '$query':${NC}"
    local hits
    hits=$(jq -r --arg q "$query" \
        '.packages[] | select((.name+" "+.id+" "+.description) | test($q; "i")) | "  \(.id)  (v\(.latest))  \(.name) — \(.description)"' \
        "$registry_file")
    if [[ -z "$hits" ]]; then
        log_warn "No theme matched '$query'."
        return 0
    fi
    echo "$hits"
}
