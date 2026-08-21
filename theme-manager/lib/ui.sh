#!/usr/bin/env bash

# Extra colors used only for the fancier boxes/branding below.
CYAN='\033[0;36m'
MAGENTA='\033[0;35m'
BOLD='\033[1m'
DIM='\033[2m'

MIXUI_CHANNEL="@MrV2R"
MIXUI_AUTHOR="@MilooliM"

# Draw a box that automatically sizes itself to the longest line passed in.
# Usage: draw_box "$COLOR" "line one" "line two" ...
# Pass plain text (no ANSI codes) so the width math stays correct — the
# color is applied uniformly to the whole box afterwards.
draw_box() {
    local color="$1"; shift
    local -a lines=("$@")
    local max=0 line len

    for line in "${lines[@]}"; do
        len=${#line}
        (( len > max )) && max=$len
    done

    local pad=2
    local width=$((max + pad * 2))
    local border
    border=$(printf '─%.0s' $(seq 1 "$width"))

    echo -e "${color}╭${border}╮${NC}"
    for line in "${lines[@]}"; do
        local spaces=$((max - ${#line}))
        printf "%b│  %s%*s  %b│%b\n" "$color" "$line" "$spaces" "" "$color" "$NC"
    done
    echo -e "${color}╰${border}╯${NC}"
}

draw_header() {
    clear
    echo -e "${BOLD}${BLUE}MiXui${NC} — ${CYAN}MiTemplateSub-XUI${NC} theme manager  ${YELLOW}v${MIXUI_VERSION}${NC}"
    echo -e "${DIM}50 subscription-page themes for 3x-ui${NC}"
    echo "──────────────────────────────────────────────"
}

draw_footer_credit() {
    echo -e "${DIM}──────────────────────────────────────────────${NC}"
    echo -e "  📡 ${CYAN}Channel:${NC} ${MIXUI_CHANNEL}      👤 ${CYAN}by:${NC} ${MIXUI_AUTHOR}"
}

show_menu() {
    draw_header
    echo "1) Install a theme"
    echo "2) Update installed themes"
    echo "3) List installed themes"
    echo "4) Remove a theme"
    echo "5) Search themes"
    echo "6) Update MiXui itself"
    echo "7) Help"
    echo "8) Exit"
    echo
    draw_footer_credit
    echo
}

show_help() {
    draw_header
    echo ""
    echo "Usage: MiXui [command] [argument]"
    echo ""
    echo "  (no command)              open the interactive menu"
    echo "  search <query>            search the theme registry"
    echo "  install <id>[@version]    install (or reinstall) a theme"
    echo "  list                      list installed themes"
    echo "  upgrade                   check installed themes for updates"
    echo "  remove <id>               remove an installed theme"
    echo "  build <path>              package your own theme folder into a zip"
    echo "  self-update               update MiXui itself"
    echo "  version                   print the version"
    echo "  help                      show this text"
    echo ""
    echo "After installing a theme, paste the printed path into"
    echo "Panel Settings -> Subscription -> Sub Theme Directory and press Save."
    echo ""
    echo "Aliases: mixui, neotemplate, 3x-ui-theme  (kept for backward compatibility)"
    echo "Docs:    https://github.com/MrV2R/MiTemplateSub-XUI"
    echo ""
    draw_footer_credit
}

draw_progress() {
    local text="$1"
    echo -e "${YELLOW}${text}...${NC}"
}

show_install_success_message() {
    local theme_name="$1"
    local install_path="$2"

    echo ""
    echo -e "  🎉"
    draw_box "$GREEN" "THEME INSTALLED SUCCESSFULLY"
    echo ""
    echo -e "  ${BOLD}Theme Name${NC} : $theme_name"
    echo ""
    echo -e "  ⚠️"
    draw_box "$YELLOW" "CRITICAL FINAL STEP"
    echo "  You MUST apply this theme in your 3x-ui panel settings!"
    echo ""
    echo "  1. Open your 3x-ui panel"
    echo "  2. Go to: Panel Settings -> Subscription -> Sub Theme Directory"
    echo "  3. Copy the exact path below and paste it into the box:"
    echo ""
    draw_box "$CYAN" "${install_path}/"
    echo ""
    echo -e "  Don't forget to click ${GREEN}Save${NC} in the panel!"
    echo ""
    draw_footer_credit
    echo ""
}
