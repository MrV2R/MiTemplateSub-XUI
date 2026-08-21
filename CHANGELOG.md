# Changelog — MiTemplateSub-XUI

## 2.1.1

### Theme manager (MiXui)
- Rebuilt `theme-manager/lib/ui.sh`: the install-success screen, menu, and help
  screen now draw self-sizing boxes (`draw_box`) instead of a fixed-width
  56-column block — long theme names or install paths no longer break the
  border alignment. Verified against all 50 real theme names/paths (150 boxes,
  0 misaligned).
- Added a credit line (Channel `@MrV2R`, creator `@MilooliM`) to the menu,
  help screen, install-success message, and the end of `install.sh`.
- Renamed the internal `.agents/AGENTS.md` dev-rules doc from "NeoTemplate"
  to "MiTemplateSub-XUI" for consistency with the shipped product name.
  `neotemplate` remains a supported CLI alias for backward compatibility —
  only the internal docs and the old, out-of-date standalone preview file
  used the wrong name.

### Repo
- Replaced the outdated `NeoTemplate - Package Manager.txt` (a stale 5-option
  draft that predated the current 8-option menu and never had branding) with
  `MiTemplateSub-XUI - Preview.txt`: a real terminal transcript captured
  from the current code, not hand-written.
- Verified: `python3 tools/build-registry.py --check` passes (50/50 packages,
  checksums valid); a full local install/list/remove run against all 50
  registry entries completed with 0 failures.

## 2.1.0

### Theme manager (MiXui v1.1.0)
- The command is now **`MiXui`**. `mixui`, `neotemplate` and `3x-ui-theme` remain as aliases.
- **Fixed:** removing a theme from the menu did nothing. The menu passed the manifest id
  (`theme.frost`) while themes are installed under the registry id (`frost`), so the delete
  targeted a path that never existed and still reported success.
- **Fixed:** `upgrade` never found anything for the same reason — every installed theme was
  reported as "not found in registry".
- **Fixed:** downloads used `curl -sSL` without `-f`, so an HTTP error page could be saved
  over the package and then unzipped. All downloads now fail loudly and retry.
- Checksums are now published for every package and enforced on install; a mismatched
  download is deleted and nothing is written to the panel's template directory.
- Re-running the installer no longer overwrites `/etc/3x-ui-theme-manager/config.json`;
  existing settings are kept and only new keys are added.
- The installer installs missing dependencies itself (apt, dnf, yum, pacman, apk, zypper).
- `self-update` is implemented (it was a stub that only printed the remote version).
- New commands: `version`, `help`. New menu entries: search, self-update, help.
- `remove` now errors when the theme is not installed and reminds you to clear the
  panel's **Sub Theme Directory** field.
- Backups are only taken when a real theme is being replaced.

### Themes
- 14 new themes (50 total): Sakura, Blueprint, Vinyl, Cassette, Boarding Pass, Arcade,
  Comic Pop, Zen Garden, Receipt, Mission Control, Vaporwave, Holo Card, Lava Lamp, Metro Line.

### Repo
- `tools/build-registry.py` rebuilds every package from `themes/` and regenerates
  `registry.json` with checksums; `--check` verifies without writing (CI-friendly).
- `MiTemplateSub-XUI-Install.html` — full Persian installation guide.
- Root `install.sh` is now a thin wrapper around `theme-manager/install.sh` so the two
  cannot drift apart.

## 2.0.0
- 36 themes, first public registry.
