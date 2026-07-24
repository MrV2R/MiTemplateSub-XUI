# MiTemplateSub-XUI — "Signal" theme

A subscription-page theme for [3x-ui](https://github.com/MHSanaei/3x-ui) / Sanaei Panel, built around one idea:
this page shows a connection's vital signs, so it should read like an operations console —
a circular signal gauge, monospaced data readouts, and quota rings instead of a generic marketing card.

## Features
- Animated circular gauge for remaining traffic (color shifts to warning/danger near quota)
- Dark ("night ops") and light ("day ops") modes, remembered per device
- Protocol chips (VLESS / VMess / Trojan / SS) on each config card
- One-tap copy, QR code, and direct import links for V2RayNG / v2rayN / Shadowrocket
- Automatic Persian (RTL) interface for Persian-language browsers
- No build step — plain HTML/CSS/JS, only external dependency is QRious (QR rendering) and Google Fonts

## Install
Use the NeoTemplate theme manager (see the [root README](../README.md)) or drop this folder's contents
into your panel's `sub_templates/mitemplatesub-xui/` directory and point
**Panel Settings → Subscription → Profile → Sub Theme Directory** at that path.

## Structure
```
index.html          subscription page (CSS/JS inlined — required, since 3x-ui only serves this one file)
sub.html            identical, alternate entry point some panel versions request
assets/css/main.css design tokens (source only — inlined into index/sub.html at build time, not read live by the panel)
assets/js/app.js     gauge rendering, config list, clipboard/QR, FA enhancer (source only, inlined)
manifest.json        theme metadata read by the theme manager
```

## License
MIT — see [LICENSE](LICENSE).
