<div align="center">

# 🎨 MiTemplateSub-XUI

### مجموعه‌ای از ۵۰ قالب مدرن برای صفحهٔ اشتراک 3x-ui
### A collection of 50 premium subscription-page themes for 3x-ui

![Version](https://img.shields.io/badge/version-2.1.1-6c5ce7?style=for-the-badge)
![Themes](https://img.shields.io/badge/themes-50-00b894?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-0984e3?style=for-the-badge)
![Views](https://komarev.com/ghpvc/?username=MrV2R&repo=MiTemplateSub-XUI&label=Views&color=e17055&style=for-the-badge)

**همراه با مدیر قالب خط‌فرمانی `MiXui`  ·  shipped with the `MiXui` CLI theme manager**

</div>

---

## 🌐 زبان راهنما را انتخاب کنید / Choose your language

<div align="center">

<details open>
<summary>🇮🇷&nbsp;&nbsp;<b>فارسی</b>&nbsp;&nbsp;— برای باز کردن/بستن کلیک کنید</summary>

<br>

> برای دیدن راهنمای **انگلیسی**، اول اینجا را ببندید و بخش پایینی را باز کنید.

### 🚀 ۱) نصب مدیر قالب

دستور زیر را با کاربر `root` روی سرور اجرا کنید:

```bash
bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)
```

بعد از نصب، هر وقت خواستید فقط کافی است دستور زیر را بزنید تا منو باز شود:

```bash
MiXui
```

> 📦 **پیش‌نیازها:** `curl` `unzip` `jq` `tar` (و `zip` فقط برای ساخت قالب)
> نصب سریع همه با هم:
> ```bash
> apt update && apt install -y curl unzip jq tar zip
> ```

### 🎨 ۲) نصب قالب

از منو گزینهٔ **Install Package** را بزنید، یا مستقیم:

```bash
MiXui install frost
MiXui search neon
MiXui list
```

### ⚙️ ۳) مرحلهٔ مهم: ثبت مسیر در پنل

بعد از نصب، یک مسیر به شما داده می‌شود، مثلاً:

```
/etc/3x-ui/sub_templates/frost/
```

این مسیر را کپی کنید و در **Panel Settings → Subscription → Sub Theme Directory** بچسبانید و **Save** بزنید.
برای برگشت به صفحهٔ پیش‌فرض، همین فیلد را خالی کنید. ✅

📘 **راهنمای کامل و تصویری:** فایل [`MiTemplateSub-XUI-Install.html`](MiTemplateSub-XUI-Install.html) را در مرورگر باز کنید.
این راهنما شامل بخش «آپلود پروژه روی گیت‌هاب با Git» هم هست: از نصب گیت و ساخت توکن یا کلید SSH تا کامیت، پوش، تأیید آدرس‌های خام و اجرای نهایی روی سرور.

<br>

### 🛠 ساخت قالب اختصاصی

ساختار پوشهٔ قالب:

```
my-theme/
├── index.html      # اجباری — CSS و JS باید داخلش inline باشند
├── sub.html        # ورودی جایگزین بعضی نسخه‌های پنل
├── manifest.json   # اجباری — id، name، version، author
├── assets/         # منبع CSS/JS (پنل مستقیم نمی‌خواندشان)
├── README.md
└── LICENSE
```

بسته‌بندی برای انتشار:

```bash
MiXui build ./themes/my-theme
```

#### 🔧 نگه‌داری مخزن (برای توسعه‌دهنده)

بعد از افزودن یا تغییر یک قالب، این اسکریپت همهٔ بسته‌های `packages/` را دوباره می‌سازد و `registry.json` را با چک‌سام `sha256` هر بسته از نو می‌نویسد:

```bash
python3 tools/build-registry.py            # بازسازی بسته‌ها و رجیستری
python3 tools/build-registry.py --check    # فقط بررسی هم‌خوانی، بدون تغییر فایل
```

سپس:

```bash
git add -A
git commit -m "theme: <id> v1.0.1"
git push origin main
```

> ⚠️ شاخه باید `main` باشد؛ همهٔ آدرس‌های دانلود در `registry.json` روی `/main/` ثابت شده‌اند.
> فایل `.gitattributes` را حذف نکنید — جلوی خراب شدن اسکریپت‌ها با انتهای خط ویندوزی (CRLF) را می‌گیرد.

متغیرهای در دسترس در قالب (Go `html/template`) در [`theme-manager/docs/custom-subscription-templates.md`](theme-manager/docs/custom-subscription-templates.md) و در راهنمای HTML فهرست شده‌اند.

</details>

<br>

<details>
<summary>🇬🇧&nbsp;&nbsp;<b>English</b>&nbsp;&nbsp;— click to expand/collapse</summary>

<br>

### 🚀 1. Install the manager

Run as `root` on your server:

```bash
bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)
```

Open the menu any time with:

```bash
MiXui
```

> 📦 **Requirements:** `curl` `unzip` `jq` `tar` (and `zip`, only for building themes)
> Quick install:
> ```bash
> apt update && apt install -y curl unzip jq tar zip
> ```

### 🎨 2. Install a theme

```bash
MiXui install frost
```

Then paste the printed path (e.g. `/etc/3x-ui/sub_templates/frost/`) into
**Panel Settings → Subscription → Sub Theme Directory** and click **Save**. ✅

### 📋 Commands

| Command | What it does |
| --- | --- |
| `MiXui` | open the interactive menu |
| `MiXui search <query>` | search the registry |
| `MiXui install <id>[@version]` | install a theme |
| `MiXui list` | list installed themes |
| `MiXui upgrade` | check for and apply theme updates |
| `MiXui remove <id>` | remove a theme |
| `MiXui build <path>` | package your own theme folder |
| `MiXui self-update` | update MiXui itself |
| `MiXui version` | print the installed version |
| `MiXui help` | show all commands |

> 💡 `mixui`, `neotemplate` and `3x-ui-theme` are kept as aliases of the same command.

🔒 Every download is verified against the `sha256` checksum published in `registry.json`; a package that does not match is discarded and nothing is installed.
Re-running the installer upgrades MiXui **without** overwriting your `/etc/3x-ui-theme-manager/config.json`.

</details>

</div>

---

## 🖼️ قالب‌ها / Themes (50)

<div align="center">

<details>
<summary>📜&nbsp;&nbsp;<b>مشاهدهٔ فهرست کامل ۵۰ قالب (فارسی)</b>&nbsp;&nbsp;— کلیک کنید</summary>

<br>

| قالب | شناسه | توضیح |
| --- | --- | --- |
| ✨ **Signal** | `mi-signal` | کنسول عملیات شبکه؛ گیج ترافیک متحرک، اعداد مونو، حالت روز و شب، رابط فارسی راست‌چین. |
| 🌈 **Aurora** | `aurora` | شیشه‌ای با مِش گرادیانی نرم و حلقهٔ مایع درخشان ترافیک. |
| 🖤 **Obsidian** | `obsidian` | لوکسِ آرام و دفتری؛ عدد سریف، خط پرشدنِ برنجی، بدون درخشش. |
| 📡 **Pulse** | `pulse` | رادار نئونی با حلقهٔ ضربان و ردیف‌های کانفیگ به سبک ترمینال. |
| ☁️ **Nimbus** | `nimbus` | داشبورد SaaS تمیز؛ حلقهٔ پیشرفت نرم، حالت روشن، لهجهٔ آبی. |
| 💻 **Terminal** | `terminal` | کنسول CRT رترو؛ مونوی سبز فسفری، خطوط اسکن، نوار بوت ASCII. |
| 🗺️ **Origami** | `origami` | کاغذ تاشدهٔ گرم؛ کارت کرم با گوشهٔ تا و خطوط چین‌دار. |
| 🌅 **Solstice** | `solstice` | عقربهٔ کمانی غروب؛ صفحهٔ خورشیدی روی آسمان بنفش تا نارنجی. |
| ⚡ **Vertex** | `vertex` | بروتالیست پرکنتراست؛ قاب سیاه ضخیم، سایهٔ سخت، زرد الکتریکی. |
| ❄️ **Frost** | `frost` | یخچالی؛ حلقهٔ کریستال شش‌ضلعی روی پس‌زمینهٔ آبی یخ‌زده. |
| 🔥 **Ember** | `ember` | مذاب و آتشین؛ مسیر پیشرفت با ترک‌های گدازه روی زغالی. |
| 🔐 **Cipher** | `cipher` | بارانِ کد ماتریسی؛ بوم زندهٔ کد، دوتون فیروزه‌ای و سرخابی. |
| 🌌 **Nebula** | `nebula` | کهکشانی؛ میدان ستارهٔ چشمک‌زن و حلقهٔ مداری دور هستهٔ سیاره‌ای. |
| 🪞 **Chrome** | `chrome` | فلز مایع؛ پنل فولاد براش‌خورده با درخشش جیوه‌ای. |
| ⛪ **Cathedral** | `cathedral` | ویترای گوتیک؛ گل‌پنجرهٔ سربی با رنگ‌های جواهری و طلایی. |
| 🟢 **Neuromancer** | `neuromancer` | سایبرپانک سبز نئونی؛ نوار هگز روان و خط رگ دادهٔ درخشان. |
| 🌧️ **Neon Noir** | `neonnoir` | نوآر بارانی؛ درخشش بنفش و سرخابی پشت نوارهای نور کرکره‌ای. |
| 👻 **Ghost Protocol** | `ghostprotocol` | جاسوسیِ هولوگرافیک مات؛ جاروی خط اسکن و براکت‌های HUD. |
| ⚠️ **Deus Ex** | `deusex` | صنعتیِ کربنی؛ نوار خطر راه‌راه و براکت‌های طلایی HUD. |
| ⌨️ **Async Terminal** | `asyncterminal` | کنسول لاگ زنده؛ داده‌های واقعی کاراکتر‌به‌کاراکتر تایپ می‌شوند. |
| 💙 **A.I. Core** | `aicore` | آبی الکتریکی؛ گویِ تپنده داخل حلقهٔ موج ضربان ECG. |
| 🌋 **Volcanic Ash** | `volcanicash` | خاکستریِ زغالی؛ ذرات خاکستر شناور و رگه‌های ترکِ قرمز. |
| 🏜️ **Desert Mirage** | `desertmirage` | کویریِ گرم؛ مسیر تپه‌های طلایی روی گرادیان آفتاب‌سوخته. |
| ⚪ **Minimal Light** | `minimallight` | سفید خالص و فوق‌تمیز؛ بدون کارت، یک خط پیشرفت مویی. |
| 🐉 **Dragon Scale** | `dragonscale` | سبز عمیق و طلای صیقلی؛ بافت فلس با خطوط براق. |
| 🕸️ **Neural Net** | `neuralnet` | شبکهٔ گره و یال SVG با پالس نوری روی اتصال‌ها. |
| 🧬 **Bio-Hacker** | `biohacker` | آزمایشگاه ژنتیک سبز اسیدی؛ مارپیچ DNA متحرک. |
| 🫧 **Glassmorphism Pro** | `glassmorphismpro` | شیشهٔ مات پیشرفته؛ چهار لکهٔ نور رنگی شناور پشت کارت‌ها. |
| 🔡 **Glyphfall** | `glyphfall` | سقوط سه‌لایهٔ نویسه با پارالاکس عمق. |
| 🌆 **Tokyo Neon** | `tokyoneon` | شب بارانی توکیو؛ رگهٔ باران و تابلوی نئون صورتی و فیروزه‌ای. |
| 🌊 **Atlantis Deep** | `atlantisdeep` | شهر غرق‌شده؛ ستون‌های زیر آب و لرزش نور کاستیک. |
| 🌑 **Neumorphic Dark** | `neumorphicdark` | نئومورفیسم نرم تیره؛ کارت برجسته و شیار فرورفتهٔ پیشرفت. |
| 🕶️ **Phantom Shell** | `phantomshell` | شیشهٔ دودیِ تیره؛ وایرفریم‌های هولوگرافیک شناور. |
| 🔗 **Neural Link** | `neurallink` | مدار متحرک؛ با زدن کپی یک بستهٔ داده به هدر پرواز می‌کند. |
| ⚡ **Neural Synapse** | `neuralsynapse` | دندریت‌های منشعب با جرقه‌های الکتریکی سریع. |
| ⛅ **Weather Sync** | `weathersync` | همگام با ساعت محلی بازدیدکننده و آب‌وهوای واقعی همان لحظه. |
| 🌸 **Sakura** | `sakura` | شکوفهٔ گیلاس؛ گلبرگ‌های در حال بارش و حلقهٔ پنج‌گلبرگی ترافیک. |
| 📐 **Blueprint** | `blueprint` | نقشهٔ فنی؛ کاغذ شطرنجی آبی، خط اندازه‌گذاری با فلش و کادر مهر. |
| 💿 **Vinyl** | `vinyl` | گرامافون؛ صفحهٔ شیاردار چرخان و بازوی صوتی که مصرف را نشان می‌دهد. |
| 📼 **Cassette** | `cassette` | نوار کاست؛ دو قرقره که به نسبت مصرف و باقی‌مانده پر و خالی می‌شوند. |
| ✈️ **Boarding Pass** | `boardingpass` | کارت پرواز؛ ته‌بلیت پرفراژ، بارکد و هواپیما روی نقطهٔ مصرف. |
| 🕹️ **Arcade** | `arcade` | آرکید ۸ بیتی؛ نوار جان پیکسلی، خطوط اسکن CRT و پیام چشمک‌زن. |
| 💥 **Comic Pop** | `comicpop` | کمیک پاپ‌آرت؛ نقطه‌چین هافتون، قاب جوهری و ستارهٔ انفجاری درصد. |
| 🪨 **Zen Garden** | `zengarden` | باغ ذن؛ موج‌های شن شانه‌خورده دور یک سنگ، به‌اندازهٔ حجم باقی‌مانده. |
| 🧾 **Receipt** | `receipt` | رسید حرارتی؛ لبهٔ پاره، ردیف‌های نقطه‌چین و مانده با بارکد. |
| 🚀 **Mission Control** | `mission` | کنترل مأموریت؛ شمارش معکوس کهربایی، اسیلوسکوپ زنده و چراغ وضعیت. |
| 🌆 **Vaporwave** | `vaporwave` | ویپورویو؛ خورشید نواری روی شبکهٔ پرسپکتیو متحرک با تایپ کرومی. |
| 🌟 **Holo Card** | `holocard` | کارت هولوگرافیک؛ کارت با حرکت انگشت خم می‌شود و فویل می‌درخشد. |
| 🫠 **Lava Lamp** | `lavalamp` | لاوالامپ؛ حباب‌های چسبناک و لولهٔ شیشه‌ای که سطح مایعش باقی‌مانده است. |
| 🚇 **Metro Line** | `metroline` | نقشهٔ مترو؛ چهار ایستگاه از صفر تا سقف حجم و قطاری روی مصرف فعلی. |

هر قالب در `themes/<id>/` قرار دارد و فایل آمادهٔ نصبش در `packages/<id>.zip` است.

</details>

<br>

<details>
<summary>📜&nbsp;&nbsp;<b>Browse the full list of 50 themes (English)</b>&nbsp;&nbsp;— click to expand</summary>

<br>

| Theme | ID | Description |
| --- | --- | --- |
| ✨ **Signal** | `mi-signal` | Network-ops console; animated traffic gauge, mono digits, day/night mode, RTL Persian UI. |
| 🌈 **Aurora** | `aurora` | Glassy soft gradient mesh with a glowing liquid traffic ring. |
| 🖤 **Obsidian** | `obsidian` | Calm office luxury; serif numerals, brass fill line, no glow. |
| 📡 **Pulse** | `pulse` | Neon radar with a heartbeat ring and terminal-style config rows. |
| ☁️ **Nimbus** | `nimbus` | Clean SaaS dashboard; soft progress ring, light mode, blue accent. |
| 💻 **Terminal** | `terminal` | Retro CRT console; phosphor-green mono, scanlines, ASCII boot bar. |
| 🗺️ **Origami** | `origami` | Warm folded paper; cream card with a folded corner and crease lines. |
| 🌅 **Solstice** | `solstice` | Sunset arc dial; solar disc over a purple-to-orange sky. |
| ⚡ **Vertex** | `vertex` | High-contrast brutalism; thick black frame, hard shadow, electric yellow. |
| ❄️ **Frost** | `frost` | Icy; a hexagonal crystal ring over a frozen-blue background. |
| 🔥 **Ember** | `ember` | Molten and fiery; progress path with lava cracks over charcoal. |
| 🔐 **Cipher** | `cipher` | Matrix code rain; live code canvas, teal/magenta duotone. |
| 🌌 **Nebula** | `nebula` | Galactic; twinkling starfield and an orbital ring around a planetary core. |
| 🪞 **Chrome** | `chrome` | Liquid metal; brushed steel panel with a mercury-like sheen. |
| ⛪ **Cathedral** | `cathedral` | Gothic stained glass; leaded rose window in jewel tones and gold. |
| 🟢 **Neuromancer** | `neuromancer` | Neon-green cyberpunk; flowing hex strip and a glowing data-vein line. |
| 🌧️ **Neon Noir** | `neonnoir` | Rainy noir; purple/magenta glow behind venetian-blind light bars. |
| 👻 **Ghost Protocol** | `ghostprotocol` | Matte holographic espionage; scanline sweep and HUD brackets. |
| ⚠️ **Deus Ex** | `deusex` | Industrial carbon; hazard stripe bar and golden HUD brackets. |
| ⌨️ **Async Terminal** | `asyncterminal` | Live log console; real data typed out character by character. |
| 💙 **A.I. Core** | `aicore` | Electric blue; a pulsing orb inside an ECG-style waveform ring. |
| 🌋 **Volcanic Ash** | `volcanicash` | Charcoal grey; floating ash particles and red crack veins. |
| 🏜️ **Desert Mirage** | `desertmirage` | Warm desert; golden dune path over a sun-scorched gradient. |
| ⚪ **Minimal Light** | `minimallight` | Pure white, ultra-clean; no cards, a single hairline progress bar. |
| 🐉 **Dragon Scale** | `dragonscale` | Deep green and polished gold; scale texture with glossy lines. |
| 🕸️ **Neural Net** | `neuralnet` | SVG node-and-edge network with light pulses along the connections. |
| 🧬 **Bio-Hacker** | `biohacker` | Acid-green gene lab; an animated DNA helix. |
| 🫧 **Glassmorphism Pro** | `glassmorphismpro` | Advanced frosted glass; four floating colored light blobs behind cards. |
| 🔡 **Glyphfall** | `glyphfall` | Three-layer character fall with depth parallax. |
| 🌆 **Tokyo Neon** | `tokyoneon` | Rainy Tokyo night; rain streaks and a pink/teal neon sign. |
| 🌊 **Atlantis Deep** | `atlantisdeep` | Sunken city; underwater columns and caustic light shimmer. |
| 🌑 **Neumorphic Dark** | `neumorphicdark` | Soft dark neumorphism; embossed card and an inset progress groove. |
| 🕶️ **Phantom Shell** | `phantomshell` | Dark smoked glass; floating holographic wireframes. |
| 🔗 **Neural Link** | `neurallink` | Animated circuit; a data packet flies to the header on copy. |
| ⚡ **Neural Synapse** | `neuralsynapse` | Branching dendrites with fast electrical sparks. |
| ⛅ **Weather Sync** | `weathersync` | Synced to the visitor's local time and real current weather. |
| 🌸 **Sakura** | `sakura` | Cherry blossom; falling petals and a five-petal traffic ring. |
| 📐 **Blueprint** | `blueprint` | Technical drawing; blue graph paper, arrow dimension line, stamp box. |
| 💿 **Vinyl** | `vinyl` | Turntable; a spinning grooved disc and a tonearm showing usage. |
| 📼 **Cassette** | `cassette` | Cassette tape; two reels that fill/empty with usage vs. remaining. |
| ✈️ **Boarding Pass** | `boardingpass` | Flight ticket stub; perforated edge, barcode, plane on the usage point. |
| 🕹️ **Arcade** | `arcade` | 8-bit arcade; pixel life bar, CRT scanlines, blinking message. |
| 💥 **Comic Pop** | `comicpop` | Pop-art comic; halftone dots, ink frame, exploding percentage star. |
| 🪨 **Zen Garden** | `zengarden` | Zen garden; raked sand waves around a stone sized to remaining volume. |
| 🧾 **Receipt** | `receipt` | Thermal receipt; torn edge, dotted rows, barcode with the balance. |
| 🚀 **Mission Control** | `mission` | Mission control; amber countdown, live oscilloscope, status lights. |
| 🌆 **Vaporwave** | `vaporwave` | Vaporwave; a striped sun over an animated perspective grid with chrome type. |
| 🌟 **Holo Card** | `holocard` | Holographic card; bends on finger movement and foil shimmer. |
| 🫠 **Lava Lamp** | `lavalamp` | Lava lamp; sticky blobs and a glass tube whose fluid level is the balance. |
| 🚇 **Metro Line** | `metroline` | Metro map; four stations from zero to cap, a train on current usage. |

Every theme lives in `themes/<id>/`, and its ready-to-install package is at `packages/<id>.zip`.

</details>

</div>

---

## 💖 حمایت مالی / Donation

<div align="center">

| 💰 USDT (BEP20) |
| --- |
| `0x9e947bc092981ceb6d059c3b24bfab95d5de8f89` |

</div>

---

## 📮 ارتباط / Contact

<div align="center">

[![Telegram Channel](https://img.shields.io/badge/Telegram-@MrV2R-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/MrV2R)
[![Creator](https://img.shields.io/badge/Creator-@MilooliM-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/MilooliM)

<br>

**Built with ❤️ by MrV2R**

</div>
