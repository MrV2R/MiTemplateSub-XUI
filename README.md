# MiTemplateSub-XUI

![Views](https://komarev.com/ghpvc/?username=MrV2R&repo=MiTemplateSub-XUI&label=Views&color=orange&style=flat-square)

**MiTemplateSub-XUI** is a collection of modern, premium subscription-page themes for [3x-ui](https://github.com/MHSanaei/3x-ui) / Sanaei Panel — including **Signal**, a new network-operations-console styled theme with a live traffic gauge.

---

## 🇮🇷 راهنمای نصب (فارسی)
سلام دوستان.
اینجا تعدادی قالب طراحی شده که با استفاده از قابلیت Custom Template پنل ثنایی، به‌راحتی نصب و فعال می‌شن تا از تم بهتر و خاص‌تری برای ارائه به کاربرانتون استفاده کنید.

### چطوری نصبش کنیم؟
کافیه دستور زیر رو توی ترمینال سرورتون اجرا کنید:

```bash
bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)
```
*(پس از اجرا، دستور `neotemplate` را بزنید تا منوی مدیریت قالب‌ها باز شود.)*

پیش از اجرای دستور نصب ، حتماً دستور زیر را در ترمینال سرور خود اجرا کنید تا ابزارهای ضروری برای استخراج فایل‌ها و پردازش تنظیمات نصب شوند :
```bash
apt update && apt install -y unzip jq
```

### مرحله مهم: تنظیم قالب در پنل
پس از نصب و فعال‌سازی هر قالب، یک مسیر (آدرس فایل) به شما داده می‌شود، مثلاً:
`/etc/3x-ui/sub_templates/mi-signal/`

این مسیر رو کپی کرده و در **Panel Settings → Subscription → Profile → Sub Theme Directory** جای‌گذاری کنید.

---

## 🇬🇧 Installation Guide (English)
Welcome to MiTemplateSub-XUI!
A collection of modern, premium subscription-page themes for Sanaei Panel (3x-ui).

### How to Install?
```bash
bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)
```
*(After installation, run `neotemplate` to open the Theme Manager menu.)*

### Important Step: Applying the Theme
After activating a theme, you'll get a path such as:
`/etc/3x-ui/sub_templates/mi-signal/`

Paste that path into **Panel Settings → Subscription → Profile → Sub Theme Directory**.

---

## 📸 Themes

### Signal
Network-operations-console read: animated circular traffic gauge, mono data readouts, dark/light ops modes, protocol chips, automatic Persian (RTL) interface. [`themes/mi-signal`](themes/mi-signal/README.md).

### Aurora
Soft gradient-mesh glassmorphism: drifting violet/pink/cyan light behind frosted-glass cards, glowing liquid traffic ring. [`themes/aurora`](themes/aurora/README.md).

### Obsidian
Quiet luxury, private-ledger styling: serif balance figure, brass fill-line, a real statement of usage figures — no glow, no gradients. [`themes/obsidian`](themes/obsidian/README.md).

### Pulse
Neon radar theme: heartbeat sweep ring tracking your traffic, terminal-styled config rows, protocol-colored edges. [`themes/pulse`](themes/pulse/README.md).

### Nimbus
Clean SaaS dashboard theme: a soft circular progress ring, airy card layout, light mode, calm blue accent. [`themes/nimbus`](themes/nimbus/README.md).

### Terminal
Retro CRT hacker-console theme: phosphor-green monospace, scanline overlay, ASCII boot-sequence bar. [`themes/terminal`](themes/terminal/README.md).

### Origami
Warm paper-fold theme: a cream card with a folded corner, dashed fold-line dividers, terracotta ink accents. [`themes/origami`](themes/origami/README.md).

### Solstice
Warm sunset arc-dial theme: a glowing sun-gradient dial tracking remaining data over a violet-to-orange sky. [`themes/solstice`](themes/solstice/README.md).

### Vertex
Brutalist high-contrast theme: thick black borders, zero radius, hard offset shadows, electric-yellow accent. [`themes/vertex`](themes/vertex/README.md).

### Frost
Icy glacial theme: a hexagonal ice-crystal ring on a frozen glass-blue backdrop with faceted frosted cards. [`themes/frost`](themes/frost/README.md).

### Ember
Fiery molten theme: a glowing magma-crack progress track on charcoal-black cards with drifting ember gradients. [`themes/ember`](themes/ember/README.md).

### Cipher
Matrix digital-rain cyberpunk theme: a live falling-code canvas, neon cyan/magenta duotone, segmented hex meter. [`themes/cipher`](themes/cipher/README.md).

### Nebula
Deep space galaxy theme: a twinkling starfield canvas behind an orbiting data ring around a planet-like core. [`themes/nebula`](themes/nebula/README.md).

### Chrome
Liquid metal theme: brushed-steel panels with a mercury specular sweep and a polished chrome progress rail. [`themes/chrome`](themes/chrome/README.md).

### Cathedral
Stained-glass gothic theme: a leaded rose-window hero in jewel tones with gold accents on a dark stone backdrop. [`themes/cathedral`](themes/cathedral/README.md).

### Neuromancer
Dark neon-green cyberpunk theme: a scrolling hex-code ticker above a glowing data-vein progress line. [`themes/neuromancer`](themes/neuromancer/README.md).

### Neon Noir
Rain-slicked detective noir theme: deep purple/magenta glow behind venetian-blind light stripes, cinematic italic type. [`themes/neonnoir`](themes/neonnoir/README.md).

### Ghost Protocol
Matte holographic spy-thriller theme: a slow scan-line sweep across a panel framed by HUD corner brackets. [`themes/ghostprotocol`](themes/ghostprotocol/README.md).

### Deus Ex
Carbon-black industrial augmented-HUD theme: a hazard-stripe bar over carbon-weave panels with gold HUD brackets. [`themes/deusex`](themes/deusex/README.md).

### Async Terminal
Live typewriter log-console theme: a real console that types out actual usage data character-by-character. [`themes/asyncterminal`](themes/asyncterminal/README.md).

### A.I. Core
Deep electric-blue AI theme: a pulsing core orb inside an animated ECG-style heartbeat waveform ring. [`themes/aicore`](themes/aicore/README.md).

### Volcanic Ash
Charcoal ash-grey theme: drifting ash particles over a hero card laced with glowing red crack-veins. [`themes/volcanicash`](themes/volcanicash/README.md).

### Desert Mirage
Warm sandy desert theme: a golden dune-line progress track over a sun-baked terracotta gradient. [`themes/desertmirage`](themes/desertmirage/README.md).

### Minimal Light
Pure white, ultra-clean theme: no cards, generous whitespace, a single hairline progress rule. [`themes/minimallight`](themes/minimallight/README.md).

### Dragon Scale
Deep green and polished gold theme: a faint scallop scale-texture with glossy gold rules and accents. [`themes/dragonscale`](themes/dragonscale/README.md).

### Neural Net
Interconnected neural-node network theme: an SVG node/edge grid with light pulses travelling along the connections. [`themes/neuralnet`](themes/neuralnet/README.md).

### Bio-Hacker
Acid-green genetic-lab theme: an animated SVG DNA double-helix beside the usage readout. [`themes/biohacker`](themes/biohacker/README.md).

### Glassmorphism Pro
Advanced frosted-glass theme: four large colorful blurred light blobs drifting behind heavy glass cards. [`themes/glassmorphismpro`](themes/glassmorphismpro/README.md).

### Glyphfall
Layered 3D falling-glyph theme: three parallax canvas layers of falling code at different depths. [`themes/glyphfall`](themes/glyphfall/README.md).

### Tokyo Neon
Rainy Tokyo-night theme: a soft rain-streak overlay under a flickering pink/cyan neon-sign headline. [`themes/tokyoneon`](themes/tokyoneon/README.md).

### Atlantis Deep
Sunken underwater-city theme: submerged column silhouettes and drifting caustic-light shimmer. [`themes/atlantisdeep`](themes/atlantisdeep/README.md).

### Neumorphic Dark
Soft dark neumorphism theme: raised cards and an inset progress track molded from one grey surface. [`themes/neumorphicdark`](themes/neumorphicdark/README.md).

### Phantom Shell
Dark smoky-glass theme: faint holographic wireframe shapes drifting behind smoked-glass cards. [`themes/phantomshell`](themes/phantomshell/README.md).

### Neural Link
Animated circuit theme: tapping "Copy" fires a glowing data-packet that flies to the header. [`themes/neurallink`](themes/neurallink/README.md).

### Neural Synapse
Organic dendritic brain-synapse theme: branching SVG dendrites with fast electric sparks. [`themes/neuralsynapse`](themes/neuralsynapse/README.md).

### Weather Sync
Dynamic theme synced to the visitor's local time of day and, with permission, real current weather. [`themes/weathersync`](themes/weathersync/README.md).

---

## 💖 Donation (حمایت مالی)
اگر این پروژه براتون مفید بوده، می‌تونید از طریق زیر حمایت کنید:

* **USDT (BEP20):** `0x9e947bc092981ceb6d059c3b24bfab95d5de8f89`

---
Telegram: [@MilooliM](https://t.me/MilooliM)
*Built with ❤️ by MrV2R.*
