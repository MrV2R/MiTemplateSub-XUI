document.addEventListener('DOMContentLoaded', () => {
  renderConfigs();
  initTrafficStats();
  initDaysStats();
  initWeatherSync();
});

function initTrafficStats() {
  const rawData = document.getElementById('raw-data');
  if (!rawData) return;
  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;

  const valEl = document.getElementById('ws-val');
  const unitEl = document.getElementById('ws-unit-val');
  const bar = document.getElementById('ws-fill');

  if (totalBytes === 0) {
    if (valEl) valEl.innerText = '∞';
    if (unitEl) unitEl.innerText = 'Unlimited';
    return;
  }

  const remBytes = Math.max(0, totalBytes - usedBytes);
  const parts = formatBytes(remBytes).split(' ');
  if (valEl) valEl.innerText = parts[0];
  if (unitEl) unitEl.innerText = parts[1] || '';

  let percentage = (usedBytes / totalBytes) * 100;
  if (percentage > 100) percentage = 100;
  if (percentage < 0) percentage = 0;

  if (bar) {
    setTimeout(() => {
      bar.style.width = percentage + '%';
      if (percentage > 90) bar.style.background = 'var(--danger)';
    }, 200);
  }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0.00 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function initDaysStats() {
  const rawData = document.getElementById('raw-data');
  const daysLeftEl = document.getElementById('days-left');
  const advExpiryEl = document.getElementById('adv-expiry');
  if (!rawData) return;
  const expireSeconds = parseInt(rawData.getAttribute('data-expire') || '0', 10);

  if (expireSeconds === 0) {
    if (daysLeftEl) daysLeftEl.innerText = '∞';
    if (advExpiryEl) advExpiryEl.innerText = 'Unlimited';
    return;
  }
  const expiryDate = new Date(expireSeconds * 1000);
  const diffDays = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
  if (daysLeftEl) {
    if (diffDays < 0) { daysLeftEl.innerText = '0'; daysLeftEl.style.color = 'var(--danger)'; }
    else daysLeftEl.innerText = diffDays;
  }
  if (advExpiryEl) advExpiryEl.innerText = expiryDate.toLocaleDateString();
}

/* ---------- Weather & time-of-day sync ---------- */

const TIME_PRESETS = {
  night:  { top: '#0B1A3A', bottom: '#1E3A6E', sun: '#DCE6FF', accent: '#8FB0FF', label: 'Night' },
  dawn:   { top: '#3A4A8C', bottom: '#E89A7A', sun: '#FFD9A0', accent: '#FFB27A', label: 'Dawn' },
  day:    { top: '#4A90D9', bottom: '#8FC7E8', sun: '#FFE58A', accent: '#FFD98A', label: 'Day' },
  dusk:   { top: '#4A2F6E', bottom: '#D9724A', sun: '#FFB27A', accent: '#FF9A6A', label: 'Dusk' }
};

function getTimeSlot(hour) {
  if (hour >= 5 && hour < 7) return 'dawn';
  if (hour >= 7 && hour < 18) return 'day';
  if (hour >= 18 && hour < 20) return 'dusk';
  return 'night';
}

function applyPreset(slot, condition) {
  const preset = TIME_PRESETS[slot] || TIME_PRESETS.day;
  const root = document.documentElement.style;
  root.setProperty('--sky-top', preset.top);
  root.setProperty('--sky-bottom', preset.bottom);
  root.setProperty('--sun-color', preset.sun);
  root.setProperty('--accent', preset.accent);

  const sun = document.querySelector('.ws-sun');
  const clouds = document.querySelectorAll('.ws-cloud');
  const isNight = slot === 'night';

  if (sun) sun.style.opacity = (condition === 'clear' || condition === 'cloudy') ? (isNight ? '.5' : '.8') : '0';
  clouds.forEach((c) => { c.style.opacity = (condition === 'cloudy' || condition === 'rain' || condition === 'storm' || condition === 'snow') ? '.8' : '0'; });

  const eyebrow = document.getElementById('ws-eyebrow');
  if (eyebrow) {
    const condLabel = { clear: 'Clear', cloudy: 'Cloudy', rain: 'Rainy', snow: 'Snowy', storm: 'Stormy' }[condition] || 'Clear';
    eyebrow.innerText = preset.label + ' \u00b7 ' + condLabel;
  }

  if (condition === 'rain' || condition === 'storm') startPrecip('rain');
  else if (condition === 'snow') startPrecip('snow');
  else stopPrecip();
}

function mapWeatherCode(code) {
  if (code === 0) return 'clear';
  if ([1, 2, 3, 45, 48].includes(code)) return 'cloudy';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([95, 96, 99].includes(code)) return 'storm';
  return 'clear';
}

let precipRAF = null;

function stopPrecip() {
  if (precipRAF) cancelAnimationFrame(precipRAF);
  precipRAF = null;
  const canvas = document.getElementById('ws-precip');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx && ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function startPrecip(kind) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('ws-precip');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let w, h, drops;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = kind === 'snow' ? 70 : 120;
    drops = new Array(count).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: kind === 'rain' ? Math.random() * 14 + 8 : 0,
      r: kind === 'snow' ? Math.random() * 2.4 + 1 : 0,
      speed: kind === 'rain' ? Math.random() * 6 + 8 : Math.random() * 1.2 + 0.4,
      drift: kind === 'snow' ? (Math.random() - 0.5) * 0.6 : 0
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(220,235,255,.5)';
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (const d of drops) {
      if (kind === 'rain') {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        if (d.y > h) { d.y = -20; d.x = Math.random() * w; }
      } else {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        d.y += d.speed;
        d.x += d.drift;
        if (d.y > h) { d.y = -10; d.x = Math.random() * w; }
      }
    }
    precipRAF = requestAnimationFrame(draw);
  }
  precipRAF = requestAnimationFrame(draw);
}

function initWeatherSync() {
  const now = new Date();
  const slot = getTimeSlot(now.getHours());
  applyPreset(slot, 'clear');

  if (!('geolocation' in navigator)) return;

  const timeout = setTimeout(() => {}, 4000);
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      clearTimeout(timeout);
      const { latitude, longitude } = pos.coords;
      fetch('https://api.open-meteo.com/v1/forecast?latitude=' + latitude + '&longitude=' + longitude + '&current=weather_code,is_day')
        .then((r) => r.json())
        .then((data) => {
          const code = data && data.current ? data.current.weather_code : 0;
          const isDay = data && data.current ? data.current.is_day : 1;
          const condition = mapWeatherCode(code);
          const timeSlot = isDay ? getTimeSlot(now.getHours()) : 'night';
          applyPreset(timeSlot, condition);
        })
        .catch(() => {});
    },
    () => { clearTimeout(timeout); },
    { timeout: 4000, maximumAge: 600000 }
  );
}

function copyToClipboard(text, msg) {
  if (!text) return;
  const showToast = () => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = msg || 'Copied';
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showToast).catch(() => fallbackCopy(text, showToast));
  } else fallbackCopy(text, showToast);
}

function fallbackCopy(text, callback) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.setAttribute('readonly', '');
  document.body.appendChild(ta); ta.focus(); ta.select();
  try { document.execCommand('copy'); callback(); } catch (e) { console.error(e); }
  document.body.removeChild(ta);
}

function showQR(link, name) {
  const modal = document.getElementById('qr-modal');
  const title = document.getElementById('qr-title');
  const canvas = document.getElementById('qr-canvas');
  if (!modal || !title || !canvas) return;
  title.innerText = name;
  new QRious({ element: canvas, value: link, size: 200, background: 'white', foreground: '#1A1A1A' });
  modal.classList.add('open');
}

const PROTO_LABEL = { vless: 'VL', vmess: 'VM', trojan: 'TR', ss: 'SS', shadowsocks: 'SS', socks: 'SK' };

function renderConfigs() {
  const container = document.getElementById('configs-container');
  const rawLinksContainer = document.getElementById('raw-links-container');
  const countEl = document.getElementById('config-count');
  if (!container || !rawLinksContainer) return;

  const rawLinkEls = rawLinksContainer.querySelectorAll('.raw-link');
  const rawLinks = [];
  for (let i = 0; i < rawLinkEls.length; i++) {
    const t = rawLinkEls[i].innerText.trim();
    if (t.length > 0) rawLinks.push(t);
  }
  if (countEl) countEl.innerText = rawLinks.length;

  if (rawLinks.length === 0) {
    container.innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-faint); font-size:.82rem;">No configs available</div>';
    return;
  }

  let html = '';
  for (let j = 0; j < rawLinks.length; j++) {
    const link = rawLinks[j];
    let name = 'Config ' + (j + 1);
    let protocol = 'vpn';
    try {
      const hashIndex = link.indexOf('#');
      if (hashIndex !== -1) name = decodeURIComponent(link.substring(hashIndex + 1));
      const protoIndex = link.indexOf('://');
      if (protoIndex !== -1) protocol = link.substring(0, protoIndex).toLowerCase();
    } catch (e) {}

    const safeName = name.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const safeLink = link.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const chip = PROTO_LABEL[protocol] || protocol.slice(0, 2).toUpperCase();

    html += '<div class="config-card">';
    html += '  <div class="config-id">';
    html += '    <div class="proto-chip">' + chip + '</div>';
    html += '    <div class="config-name">' + safeName + '</div>';
    html += '  </div>';
    html += '  <div class="config-actions">';
    html += '    <button class="btn btn-small" onclick="copyToClipboard(\'' + safeLink + '\', \'Config copied\')">Copy</button>';
    html += '    <button class="btn btn-small btn-primary" onclick="showQR(\'' + safeLink + '\', \'' + safeName + '\')">QR</button>';
    html += '  </div>';
    html += '</div>';
  }
  container.innerHTML = html;
}

document.addEventListener('click', (e) => {
  ['action-modal', 'qr-modal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && e.target === el) el.classList.remove('open');
  });
});

(function () {
  const isFa = (navigator.language || '').toLowerCase().startsWith('fa');
  if (!isFa) return;
  const dict = {
    'Active': 'فعال', 'Disabled': 'غیرفعال',
    'Remaining': 'باقی‌مانده', 'Used': 'مصرف‌شده', 'Days left': 'روز باقی‌مانده',
    'Up': 'آپلود', 'Down': 'دانلود', 'Details': 'جزئیات', 'Status': 'وضعیت',
    'Max allowed': 'حجم مجاز', 'Total uploaded': 'کل آپلود', 'Total downloaded': 'کل دانلود',
    'Expiration date': 'تاریخ انقضا', 'Configurations': 'کانفیگ‌ها', 'Quick actions': 'عملیات سریع',
    'Copy subscription link': 'کپی لینک اشتراک', 'Import to V2RayNG / v2rayN': 'افزودن به V2RayNG / v2rayN',
    'Import to Shadowrocket / iOS': 'افزودن به Shadowrocket / iOS', 'Close': 'بستن',
    'No configs available': 'کانفیگی موجود نیست', 'Copy': 'کپی', 'QR': 'کیو‌آر', 'Unlimited': 'نامحدود'
  };
  function applyLang() {
    document.documentElement.dir = 'rtl'; document.documentElement.lang = 'fa';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentNode;
      if (!parent || parent.id === 'raw-links-container' || parent.classList.contains('raw-link') || parent.id === 'ws-eyebrow') continue;
      const text = node.nodeValue.trim();
      if (dict[text]) node.nodeValue = node.nodeValue.replace(text, dict[text]);
    }
  }
  document.addEventListener('DOMContentLoaded', applyLang);
})();
