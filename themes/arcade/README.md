# Arcade — 8-bit cabinet: your quota is the health bar, and it blinks when it gets low

A subscription-page theme for [3x-ui](https://github.com/MHSanaei/3x-ui) / Sanaei Panel,
part of [MiTemplateSub-XUI](https://github.com/MrV2R/MiTemplateSub-XUI).

8-bit arcade theme: a segmented pixel health bar for traffic, CRT scanlines and a blinking READY prompt.

## Features
- Signature hero: 8-bit cabinet: your quota is the health bar, and it blinks when it gets low
- Live traffic figures (remaining / used / upload / download) and days left
- One-tap copy, QR code, and V2RayNG / v2rayN / Shadowrocket import links
- Automatic Persian (RTL) interface for Persian-language browsers
- Respects `prefers-reduced-motion`; no build step, no framework

## Install
```bash
MiXui install arcade
```
Then paste the printed path into **Panel Settings → Subscription → Sub Theme Directory** and save.

## Structure
```
index.html          subscription page (CSS/JS inlined — the panel serves only this file)
sub.html            identical alternate entry point
assets/css/main.css design tokens (source only — inlined into index/sub.html)
assets/js/app.js    hero rendering, clipboard/QR, FA enhancer (source only, inlined)
manifest.json       theme metadata read by the theme manager
```

## License
MIT — see [LICENSE](LICENSE).
