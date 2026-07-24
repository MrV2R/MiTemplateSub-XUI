document.addEventListener('DOMContentLoaded', () => {
  renderConfigs();
  initTrafficStats();
  initDaysStats();
  initRain();
});

const SEG_COUNT = 20;

function initTrafficStats() {
  const rawData = document.getElementById('raw-data');
  if (!rawData) return;
  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;

  const valEl = document.getElementById('cipher-val');
  const unitEl = document.getElementById('cipher-unit-val');
  const segTrack = document.getElementById('seg-track');

  if (totalBytes === 0) {
    if (valEl) valEl.innerText = 'INF';
    if (unitEl) unitEl.innerText = 'UNLIMITED';
    if (segTrack) lightSegments(segTrack, 100);
    return;
  }

  const remBytes = Math.max(0, totalBytes - usedBytes);
  const parts = formatBytes(remBytes).split(' ');
  if (valEl) valEl.innerText = parts[0];
  if (unitEl) unitEl.innerText = (parts[1] || '').toUpperCase();

  let percentage = (usedBytes / totalBytes) * 100;
  if (percentage > 100) percentage = 100;
  if (percentage < 0) percentage = 0;

  if (segTrack) {
    setTimeout(() => { lightSegments(segTrack, percentage); }, 150);
  }
}

function lightSegments(track, percentage) {
  const segs = track.querySelectorAll('.seg');
  const litCount = Math.round((percentage / 100) * segs.length);
  segs.forEach((seg, i) => {
    if (i < litCount) seg.classList.add('lit');
    else seg.classList.remove('lit');
  });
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
    if (daysLeftEl) daysLeftEl.innerText = 'INF';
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
  new QRious({ element: canvas, value: link, size: 200, background: 'white', foreground: '#05040A' });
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
    container.innerHTML = '<div style="text-align:center; padding:22px; border:1px solid var(--border); color:var(--text-faint); font-size:.76rem; text-transform:uppercase;">No configs available</div>';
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

function initRain() {
  const canvas = document.getElementById('rain-canvas');
  if (!canvas || !canvas.getContext) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w, h, cols, drops;
  const chars = 'アイウエオカキクケコ01アイウエオ$#%&';

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    cols = Math.floor(w / 16);
    drops = new Array(cols).fill(0).map(() => Math.random() * -50);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(5,4,10,0.13)';
    ctx.fillRect(0, 0, w, h);
    ctx.font = '14px monospace';
    for (let i = 0; i < cols; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = i * 16;
      const y = drops[i] * 16;
      ctx.fillStyle = Math.random() > 0.96 ? '#FF2ED1' : '#00F5D4';
      ctx.fillText(char, x, y);
      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 60);
}

(function () {
  const isFa = (navigator.language || '').toLowerCase().startsWith('fa');
  if (!isFa) return;
  const dict = {
    'Node status': 'وضعیت گره', 'Active': 'فعال', 'Disabled': 'غیرفعال',
    'Data remaining': 'داده باقی‌مانده', 'Total': 'مجموع', 'Days left': 'روز باقی‌مانده',
    'Used': 'مصرف‌شده', 'Uploaded': 'آپلود', 'Downloaded': 'دانلود', 'Diagnostics': 'تشخیص', 'Status': 'وضعیت',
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
      if (!parent || parent.id === 'raw-links-container' || parent.classList.contains('raw-link')) continue;
      const text = node.nodeValue.trim();
      if (dict[text]) node.nodeValue = node.nodeValue.replace(text, dict[text]);
    }
  }
  document.addEventListener('DOMContentLoaded', applyLang);
})();
