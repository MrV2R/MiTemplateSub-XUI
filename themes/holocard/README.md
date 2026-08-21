# Holo Card — a foil trading card that tilts and catches the light under your finger

A subscription-page theme for [3x-ui](https://github.com/MHSanaei/3x-ui) / Sanaei Panel,
part of [MiTemplateSub-XUI](https://github.com/MrV2R/MiTemplateSub-XUI).

Holographic trading-card theme: the card tilts toward the pointer and an iridescent foil sweep follows it across the surface.

## Features
- Signature hero: a foil trading card that tilts and catches the light under your finger
- Live traffic figures (remaining / used / upload / download) and days left
- One-tap copy, QR code, and V2RayNG / v2rayN / Shadowrocket import links
- Automatic Persian (RTL) interface for Persian-language browsers
- Respects `prefers-reduced-motion`; no build step, no framework

## Install
```bash
MiXui install holocard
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
