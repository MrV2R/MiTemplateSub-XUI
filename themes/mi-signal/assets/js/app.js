const GAUGE_CIRCUMFERENCE = 2 * Math.PI * 70; // r=70

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  renderConfigs();
  initTrafficStats();
  initDaysStats();
  initAvatar();
});

function initAvatar() {
  const h1 = document.querySelector('.header h1');
  const avatar = document.getElementById('avatar-initial');
  if (!h1 || !avatar) return;
  const t = h1.innerText.trim();
  avatar.innerText = t ? t.charAt(0).toUpperCase() : '•';
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  function applyTheme(isDark) {
    document.body.className = isDark ? 'theme-dark' : 'theme-light';
    localStorage.setItem('mts-xui-theme', document.body.className);
  }

  const saved = localStorage.getItem('mts-xui-theme');
  if (saved) {
    applyTheme(saved === 'theme-dark');
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark !== false); // default to dark "ops console" look
  }

  toggleBtn.addEventListener('click', () => {
    applyTheme(document.body.className === 'theme-light');
  });
}

function initTrafficStats() {
  const rawData = document.getElementById('raw-data');
  if (!rawData) return;

  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;

  const heroValEl = document.getElementById('hero-rem-val');
  const heroUnitEl = document.getElementById('hero-rem-unit');
  const gaugeFill = document.getElementById('gauge-fill');

  if (totalBytes === 0) {
    if (heroValEl) heroValEl.innerText = '∞';
    if (heroUnitEl) heroUnitEl.innerText = 'Unlimited';
    if (gaugeFill) {
      gaugeFill.style.strokeDasharray = GAUGE_CIRCUMFERENCE;
      gaugeFill.style.strokeDashoffset = 0;
    }
    return;
  }

  const remBytes = Math.max(0, totalBytes - usedBytes);
  const formatted = formatBytes(remBytes);
  const parts = formatted.split(' ');
  if (heroValEl) heroValEl.innerText = parts[0];
  if (heroUnitEl) heroUnitEl.innerText = parts[1] || '';

  let percentage = (usedBytes / totalBytes) * 100;
  if (percentage > 100) percentage = 100;
  if (percentage < 0) percentage = 0;

  if (gaugeFill) {
    const remainingFraction = 1 - percentage / 100;
    const offset = GAUGE_CIRCUMFERENCE * (1 - remainingFraction);
    gaugeFill.style.strokeDasharray = GAUGE_CIRCUMFERENCE;
    setTimeout(() => {
      gaugeFill.style.strokeDashoffset = offset;
      if (percentage > 90) gaugeFill.style.stroke = 'var(--danger)';
      else if (percentage > 75) gaugeFill.style.stroke = 'var(--warning)';
    }, 250);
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
  const now = new Date();
  const diffDays = Math.ceil((expiryDate - now) / (1000 * 60 * 60 * 24));

  if (daysLeftEl) {
    if (diffDays < 0) {
      daysLeftEl.innerText = '0';
      daysLeftEl.style.color = 'var(--danger)';
    } else {
      daysLeftEl.innerText = diffDays;
    }
  }
  if (advExpiryEl) advExpiryEl.innerText = expiryDate.toLocaleDateString();
}

function copyToClipboard(text, msg) {
  if (!text) return;
  const showToast = function () {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = msg || 'Copied';
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showToast).catch(() => fallbackCopy(text, showToast));
  } else {
    fallbackCopy(text, showToast);
  }
}

function fallbackCopy(text, callback) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  ta.setAttribute('readonly', '');
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try { document.execCommand('copy'); callback(); } catch (e) { console.error('Copy failed', e); }
  document.body.removeChild(ta);
}

function showQR(link, name) {
  const modal = document.getElementById('qr-modal');
  const title = document.getElementById('qr-title');
  const canvas = document.getElementById('qr-canvas');
  if (!modal || !title || !canvas) return;

  title.innerText = name;
  new QRious({ element: canvas, value: link, size: 200, background: 'white', foreground: '#0B1120' });
  modal.classList.add('open');
}

const PROTO_LABEL = {
  vless: 'VL', vmess: 'VM', trojan: 'TR', ss: 'SS', shadowsocks: 'SS', socks: 'SK'
};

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
    container.innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-faint); font-size:.85rem;">No configs available</div>';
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

/* ---------------------------------------------------------------------
   Lightweight FA/RTL enhancer — swaps interface copy to Persian and
   flips direction when the visitor's browser is set to Persian.
   --------------------------------------------------------------------- */
(function () {
  const isFa = (navigator.language || '').toLowerCase().startsWith('fa');
  if (!isFa) return;

  const dict = {
    'Subscription Console': 'کنسول اشتراک',
    'Remaining Signal': 'ترافیک باقی‌مانده',
    'Active': 'فعال',
    'Disabled': 'غیرفعال',
    'Total used': 'کل مصرف',
    'Days left': 'روز باقی‌مانده',
    'Quota': 'حجم کل',
    'Uploaded': 'آپلود',
    'Downloaded': 'دانلود',
    'Advanced information': 'اطلاعات پیشرفته',
    'Status': 'وضعیت',
    'Max allowed': 'حجم مجاز',
    'Total uploaded': 'کل آپلود',
    'Total downloaded': 'کل دانلود',
    'Expiration date': 'تاریخ انقضا',
    'Configurations': 'کانفیگ‌ها',
    'Quick actions': 'عملیات سریع',
    'Copy subscription link': 'کپی لینک اشتراک',
    'Import to V2RayNG / v2rayN': 'افزودن به V2RayNG / v2rayN',
    'Import to Shadowrocket / iOS': 'افزودن به Shadowrocket / iOS',
    'Close': 'بستن',
    'No configs available': 'کانفیگی موجود نیست',
    'Copy': 'کپی',
    'QR': 'کیو‌آر',
    'Unlimited': 'نامحدود'
  };

  function applyLang() {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'fa';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentNode;
      if (!parent || parent.id === 'raw-links-container' || parent.classList.contains('raw-link')) continue;
      const text = node.nodeValue.trim();
      if (dict[text]) node.nodeValue = node.nodeValue.replace(text, dict[text]);
    }
  }

  document.addEventListener('DOMContentLoaded', applyLang);
})();
