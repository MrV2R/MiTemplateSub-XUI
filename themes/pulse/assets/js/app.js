const RADAR_CIRCUMFERENCE = 2 * Math.PI * 66;

document.addEventListener('DOMContentLoaded', () => {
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

function initTrafficStats() {
  const rawData = document.getElementById('raw-data');
  if (!rawData) return;
  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;

  const heroValEl = document.getElementById('hero-rem-val');
  const heroUnitEl = document.getElementById('hero-rem-unit');
  const fill = document.getElementById('radar-fill');

  if (totalBytes === 0) {
    if (heroValEl) heroValEl.innerText = '∞';
    if (heroUnitEl) heroUnitEl.innerText = 'UNLIMITED';
    if (fill) { fill.style.strokeDasharray = RADAR_CIRCUMFERENCE; fill.style.strokeDashoffset = 0; }
    return;
  }

  const remBytes = Math.max(0, totalBytes - usedBytes);
  const parts = formatBytes(remBytes).split(' ');
  if (heroValEl) heroValEl.innerText = parts[0];
  if (heroUnitEl) heroUnitEl.innerText = (parts[1] || '').toUpperCase();

  let percentage = (usedBytes / totalBytes) * 100;
  if (percentage > 100) percentage = 100;
  if (percentage < 0) percentage = 0;

  if (fill) {
    const offset = RADAR_CIRCUMFERENCE * (percentage / 100);
    fill.style.strokeDasharray = RADAR_CIRCUMFERENCE;
    setTimeout(() => {
      fill.style.strokeDashoffset = offset;
      if (percentage > 90) fill.style.stroke = 'var(--danger)';
      else if (percentage > 75) fill.style.stroke = 'var(--warning)';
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
  const diffDays = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
  if (daysLeftEl) {
    if (diffDays < 0) { daysLeftEl.innerText = '0'; daysLeftEl.style.color = 'var(--danger)'; }
    else daysLeftEl.innerText = diffDays;
  }
  if (advExpiryEl) advExpiryEl.innerText = expiryDate.toLocaleDateString();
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
  new QRious({ element: canvas, value: link, size: 200, background: 'white', foreground: '#0A0714' });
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
    container.innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-faint); font-family:var(--font-mono); font-size:.8rem;">NO_CONFIGS_FOUND</div>';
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
    'Signal Tracking': 'ردیابی سیگنال', 'Remaining': 'باقی‌مانده', 'ONLINE': 'فعال', 'OFFLINE': 'غیرفعال',
    'Used': 'مصرف', 'Days': 'روز', 'Quota': 'حجم', 'Upload': 'آپلود', 'Download': 'دانلود',
    'diagnostics': 'اطلاعات فنی', 'Status': 'وضعیت', 'Active': 'فعال', 'Disabled': 'غیرفعال',
    'Max allowed': 'حجم مجاز', 'Total uploaded': 'کل آپلود', 'Total downloaded': 'کل دانلود',
    'Expiration date': 'تاریخ انقضا', 'Configs': 'کانفیگ‌ها', 'Quick actions': 'عملیات سریع',
    'Copy subscription link': 'کپی لینک اشتراک', 'Import to V2RayNG / v2rayN': 'افزودن به V2RayNG / v2rayN',
    'Import to Shadowrocket / iOS': 'افزودن به Shadowrocket / iOS', 'Close': 'بستن',
    'Copy': 'کپی', 'QR': 'کیو‌آر', 'UNLIMITED': 'نامحدود'
  };
  function applyLang() {
    document.documentElement.dir = 'rtl'; document.documentElement.lang = 'fa';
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
