# MiTemplateSub-XUI

![Views](https://komarev.com/ghpvc/?username=MrV2R&repo=MiTemplateSub-XUI&label=Views&color=orange&style=flat-square)

**MiTemplateSub-XUI** مجموعه‌ای از **۵۰ قالب** مدرن برای صفحهٔ اشتراک پنل
[3x-ui](https://github.com/MHSanaei/3x-ui) (ثنایی) است، به‌همراه یک مدیر قالب خط‌فرمانی به نام **MiXui**.

A collection of **50 premium subscription-page themes** for 3x-ui / Sanaei Panel,
shipped with a command-line theme manager called **MiXui**.

---

## 🇮🇷 راهنمای نصب (فارسی)

### ۱) نصب مدیر قالب
دستور زیر را با کاربر `root` روی سرور اجرا کنید:

```bash
bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)
```

بعد از نصب، هر وقت خواستید فقط کافی است دستور زیر را بزنید تا منو باز شود:

```bash
MiXui
```

> پیش‌نیازها: `curl` `unzip` `jq` `tar` (و `zip` فقط برای ساخت قالب).
> نصب سریع: `apt update && apt install -y curl unzip jq tar zip`

### ۲) نصب قالب
از منو گزینهٔ **Install Package** را بزنید، یا مستقیم:

```bash
MiXui install frost
MiXui search neon
MiXui list
```

### ۳) مرحلهٔ مهم: ثبت مسیر در پنل
بعد از نصب، یک مسیر به شما داده می‌شود، مثلاً:

`/etc/3x-ui/sub_templates/frost/`

این مسیر را کپی کنید و در **Panel Settings → Subscription → Sub Theme Directory** بچسبانید و **Save** بزنید.
برای برگشت به صفحهٔ پیش‌فرض، همین فیلد را خالی کنید.

📘 راهنمای کامل و تصویری: فایل [`MiTemplateSub-XUI-Install.html`](MiTemplateSub-XUI-Install.html) را در مرورگر باز کنید.
این راهنما شامل بخش «آپلود پروژه روی گیت‌هاب با Git» هم هست: از نصب گیت و ساخت توکن یا کلید SSH
تا کامیت، پوش، تأیید آدرس‌های خام و اجرای نهایی روی سرور.

---

## 🇬🇧 Installation (English)

```bash
# 1. install the manager (as root)
bash <(curl -Ls https://raw.githubusercontent.com/MrV2R/MiTemplateSub-XUI/main/theme-manager/install.sh)

# 2. open the menu any time
MiXui

# or install directly
MiXui install frost
```

Then paste the printed path (e.g. `/etc/3x-ui/sub_templates/frost/`) into
**Panel Settings → Subscription → Sub Theme Directory** and click **Save**.

### Commands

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

> `mixui`, `neotemplate` and `3x-ui-theme` are kept as aliases of the same command.

Every download is verified against the `sha256` checksum published in `registry.json`;
a package that does not match is discarded and nothing is installed.
Re-running the installer upgrades MiXui **without** overwriting your `/etc/3x-ui-theme-manager/config.json`.

---

## 🎨 قالب‌ها / Themes (50)

| Theme | ID | توضیح |
| --- | --- | --- |
| **Signal** | `mi-signal` | کنسول عملیات شبکه؛ گیج ترافیک متحرک، اعداد مونو، حالت روز و شب، رابط فارسی راست‌چین. |
| **Aurora** | `aurora` | شیشه‌ای با مِش گرادیانی نرم و حلقهٔ مایع درخشان ترافیک. |
| **Obsidian** | `obsidian` | لوکسِ آرام و دفتری؛ عدد سریف، خط پرشدنِ برنجی، بدون درخشش. |
| **Pulse** | `pulse` | رادار نئونی با حلقهٔ ضربان و ردیف‌های کانفیگ به سبک ترمینال. |
| **Nimbus** | `nimbus` | داشبورد SaaS تمیز؛ حلقهٔ پیشرفت نرم، حالت روشن، لهجهٔ آبی. |
| **Terminal** | `terminal` | کنسول CRT رترو؛ مونوی سبز فسفری، خطوط اسکن، نوار بوت ASCII. |
| **Origami** | `origami` | کاغذ تاشدهٔ گرم؛ کارت کرم با گوشهٔ تا و خطوط چین‌دار. |
| **Solstice** | `solstice` | عقربهٔ کمانی غروب؛ صفحهٔ خورشیدی روی آسمان بنفش تا نارنجی. |
| **Vertex** | `vertex` | بروتالیست پرکنتراست؛ قاب سیاه ضخیم، سایهٔ سخت، زرد الکتریکی. |
| **Frost** | `frost` | یخچالی؛ حلقهٔ کریستال شش‌ضلعی روی پس‌زمینهٔ آبی یخ‌زده. |
| **Ember** | `ember` | مذاب و آتشین؛ مسیر پیشرفت با ترک‌های گدازه روی زغالی. |
| **Cipher** | `cipher` | بارانِ کد ماتریسی؛ بوم زندهٔ کد، دوتون فیروزه‌ای و سرخابی. |
| **Nebula** | `nebula` | کهکشانی؛ میدان ستارهٔ چشمک‌زن و حلقهٔ مداری دور هستهٔ سیاره‌ای. |
| **Chrome** | `chrome` | فلز مایع؛ پنل فولاد براش‌خورده با درخشش جیوه‌ای. |
| **Cathedral** | `cathedral` | ویترای گوتیک؛ گل‌پنجرهٔ سربی با رنگ‌های جواهری و طلایی. |
| **Neuromancer** | `neuromancer` | سایبرپانک سبز نئونی؛ نوار هگز روان و خط رگ دادهٔ درخشان. |
| **Neon Noir** | `neonnoir` | نوآر بارانی؛ درخشش بنفش و سرخابی پشت نوارهای نور کرکره‌ای. |
| **Ghost Protocol** | `ghostprotocol` | جاسوسیِ هولوگرافیک مات؛ جاروی خط اسکن و براکت‌های HUD. |
| **Deus Ex** | `deusex` | صنعتیِ کربنی؛ نوار خطر راه‌راه و براکت‌های طلایی HUD. |
| **Async Terminal** | `asyncterminal` | کنسول لاگ زنده؛ داده‌های واقعی کاراکتر‌به‌کاراکتر تایپ می‌شوند. |
| **A.I. Core** | `aicore` | آبی الکتریکی؛ گویِ تپنده داخل حلقهٔ موج ضربان ECG. |
| **Volcanic Ash** | `volcanicash` | خاکستریِ زغالی؛ ذرات خاکستر شناور و رگه‌های ترکِ قرمز. |
| **Desert Mirage** | `desertmirage` | کویریِ گرم؛ مسیر تپه‌های طلایی روی گرادیان آفتاب‌سوخته. |
| **Minimal Light** | `minimallight` | سفید خالص و فوق‌تمیز؛ بدون کارت، یک خط پیشرفت مویی. |
| **Dragon Scale** | `dragonscale` | سبز عمیق و طلای صیقلی؛ بافت فلس با خطوط براق. |
| **Neural Net** | `neuralnet` | شبکهٔ گره و یال SVG با پالس نوری روی اتصال‌ها. |
| **Bio-Hacker** | `biohacker` | آزمایشگاه ژنتیک سبز اسیدی؛ مارپیچ DNA متحرک. |
| **Glassmorphism Pro** | `glassmorphismpro` | شیشهٔ مات پیشرفته؛ چهار لکهٔ نور رنگی شناور پشت کارت‌ها. |
| **Glyphfall** | `glyphfall` | سقوط سه‌لایهٔ نویسه با پارالاکس عمق. |
| **Tokyo Neon** | `tokyoneon` | شب بارانی توکیو؛ رگهٔ باران و تابلوی نئون صورتی و فیروزه‌ای. |
| **Atlantis Deep** | `atlantisdeep` | شهر غرق‌شده؛ ستون‌های زیر آب و لرزش نور کاستیک. |
| **Neumorphic Dark** | `neumorphicdark` | نئومورفیسم نرم تیره؛ کارت برجسته و شیار فرورفتهٔ پیشرفت. |
| **Phantom Shell** | `phantomshell` | شیشهٔ دودیِ تیره؛ وایرفریم‌های هولوگرافیک شناور. |
| **Neural Link** | `neurallink` | مدار متحرک؛ با زدن کپی یک بستهٔ داده به هدر پرواز می‌کند. |
| **Neural Synapse** | `neuralsynapse` | دندریت‌های منشعب با جرقه‌های الکتریکی سریع. |
| **Weather Sync** | `weathersync` | همگام با ساعت محلی بازدیدکننده و آب‌وهوای واقعی همان لحظه. |
| **Sakura** | `sakura` | شکوفهٔ گیلاس؛ گلبرگ‌های در حال بارش و حلقهٔ پنج‌گلبرگی ترافیک. |
| **Blueprint** | `blueprint` | نقشهٔ فنی؛ کاغذ شطرنجی آبی، خط اندازه‌گذاری با فلش و کادر مهر. |
| **Vinyl** | `vinyl` | گرامافون؛ صفحهٔ شیاردار چرخان و بازوی صوتی که مصرف را نشان می‌دهد. |
| **Cassette** | `cassette` | نوار کاست؛ دو قرقره که به نسبت مصرف و باقی‌مانده پر و خالی می‌شوند. |
| **Boarding Pass** | `boardingpass` | کارت پرواز؛ ته‌بلیت پرفراژ، بارکد و هواپیما روی نقطهٔ مصرف. |
| **Arcade** | `arcade` | آرکید ۸ بیتی؛ نوار جان پیکسلی، خطوط اسکن CRT و پیام چشمک‌زن. |
| **Comic Pop** | `comicpop` | کمیک پاپ‌آرت؛ نقطه‌چین هافتون، قاب جوهری و ستارهٔ انفجاری درصد. |
| **Zen Garden** | `zengarden` | باغ ذن؛ موج‌های شن شانه‌خورده دور یک سنگ، به‌اندازهٔ حجم باقی‌مانده. |
| **Receipt** | `receipt` | رسید حرارتی؛ لبهٔ پاره، ردیف‌های نقطه‌چین و مانده با بارکد. |
| **Mission Control** | `mission` | کنترل مأموریت؛ شمارش معکوس کهربایی، اسیلوسکوپ زنده و چراغ وضعیت. |
| **Vaporwave** | `vaporwave` | ویپورویو؛ خورشید نواری روی شبکهٔ پرسپکتیو متحرک با تایپ کرومی. |
| **Holo Card** | `holocard` | کارت هولوگرافیک؛ کارت با حرکت انگشت خم می‌شود و فویل می‌درخشد. |
| **Lava Lamp** | `lavalamp` | لاوالامپ؛ حباب‌های چسبناک و لولهٔ شیشه‌ای که سطح مایعش باقی‌مانده است. |
| **Metro Line** | `metroline` | نقشهٔ مترو؛ چهار ایستگاه از صفر تا سقف حجم و قطاری روی مصرف فعلی. |

هر قالب در `themes/<id>/` قرار دارد و فایل آمادهٔ نصبش در `packages/<id>.zip` است.

---

## 🛠 ساخت قالب اختصاصی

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

### نگه‌داری مخزن (برای توسعه‌دهنده)

بعد از افزودن یا تغییر یک قالب، این اسکریپت همهٔ بسته‌های `packages/` را دوباره می‌سازد و
`registry.json` را با چک‌سام `sha256` هر بسته از نو می‌نویسد:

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

> شاخه باید `main` باشد؛ همهٔ آدرس‌های دانلود در `registry.json` روی `/main/` ثابت شده‌اند.
> فایل `.gitattributes` را حذف نکنید — جلوی خراب شدن اسکریپت‌ها با انتهای خط ویندوزی (CRLF) را می‌گیرد.

متغیرهای در دسترس در قالب (Go `html/template`) در
[`theme-manager/docs/custom-subscription-templates.md`](theme-manager/docs/custom-subscription-templates.md)
و در راهنمای HTML فهرست شده‌اند.

---

## 💖 حمایت مالی / Donation

* **USDT (BEP20):** `0x9e947bc092981ceb6d059c3b24bfab95d5de8f89`

---

## 📮 ارتباط

* کانال تلگرام: [@MrV2R](https://t.me/MrV2R)
* آیدی سازنده: [@MilooliM](https://t.me/MilooliM)

*Built with ❤️ by MrV2R.*
