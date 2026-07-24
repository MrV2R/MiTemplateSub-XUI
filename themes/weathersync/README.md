# Weather Sync — dynamic time & weather-synced theme

A subscription-page theme for [3x-ui](https://github.com/MHSanaei/3x-ui) / Sanaei Panel.
The whole color palette shifts to match the visitor's local time of day
(dawn, day, dusk, night) automatically from their device clock. If the
visitor allows location access, the theme also fetches real current weather
(clear, cloudy, rain, snow, storm) from the free, key-less
[Open-Meteo](https://open-meteo.com) API and layers in a sun glow, drifting
clouds, or animated rain/snow accordingly.

## How it decides what to show
1. **Time of day** — always computed instantly from the browser's local clock,
   no permissions needed. This alone drives the sky gradient.
2. **Weather** — only if the visitor grants location access; the theme calls
   Open-Meteo's public `forecast` endpoint (no API key, CORS-enabled) and maps
   the WMO weather code to clear / cloudy / rain / snow / storm.
3. **Fallback** — if location is denied, unavailable, or the request fails
   (e.g. offline), the page stays on the time-of-day-only look. Nothing ever
   blocks rendering.

## Features
- Real local-time sky gradient (dawn/day/dusk/night)
- Optional live weather layer: sun glow, drifting clouds, animated rain or
  snow (auto-disabled for reduced-motion)
- One-tap copy, QR code, and V2RayNG / Shadowrocket import links
- Automatic Persian (RTL) interface

## Install
Single self-contained `index.html` / `sub.html` (CSS and JS inlined — required, since the
panel only serves this one file, not a static `assets/` folder). Point
**Panel Settings → Subscription → Sub Theme Directory** at this theme's install path.

## License
MIT — see [LICENSE](LICENSE).
