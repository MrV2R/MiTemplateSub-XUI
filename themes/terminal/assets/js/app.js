document.addEventListener('DOMContentLoaded', () => {
  renderConfigs();
  initTrafficStats();
  initDaysStats();
});

const BAR_SLOTS = 24;

function initTrafficStats() {
  const rawData = document.getElementById('raw-data');
  if (!rawData) return;
  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;

  const valEl = document.getElementById('meter-val');
  const unitEl = document.getElementById('meter-unit');
  const barEl = document.getElementById('ascii-bar');
  const pctEl = document.getElementById('meter-pct');

  if (totalBytes === 0) {
    if (valEl) valEl.innerText = 'UNLIMITED';
    if (unitEl) unitEl.innerText = '';
    if (barEl) barEl.innerHTML = '[' + '#'.repeat(BAR_SLOTS) + ']';
    if (pctEl) pctEl.innerText = '100%';
    return;
  }

  const remBytes = Math.max(0, totalBytes - usedBytes);
  const parts = formatBytes(remBytes).split(' ');
  if (valEl) valEl.innerText = parts[0];
  if (unitEl) unitEl.innerText = parts[1] || '';

  let percentage = (usedBytes / totalBytes) * 100;
  if (percentage > 100) percentage = 100;
  if (percentage < 0) percentage = 0;

  if (barEl) {
    const filled = Math.round((percentage / 100) * BAR_SLOTS);
    setTimeout(() => {
      let html = '[' + '#'.repeat(filled) + '<span class="empty">' + '-'.repeat(BAR_SLOTS - filled) + '</span>' + ']';
      barEl.innerHTML = html;
      if (percentage > 90) barEl.style.color = 'var(--danger)';
      else if (percentage > 70) barEl.style.color = 'var(--amber)';
    }, 200);
  }
  if (pctEl) pctEl.innerText = Math.round(percentage) + '%';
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
  new QRious({ element: canvas, value: link, size: 200, background: 'white', foreground: '#03130A' });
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
    container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-faint); font-size:.78rem;">-- no configs available --</div>';
    return;
  }

  let html = '';
  for (let j = 0; j < rawLinks.length; j++) {
    const link = rawLinks[j];
    let name = 'config_' + (j + 1);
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
    html += '    <button class="btn btn-small" onclick="copyToClipboard(\'' + safeLink + '\', \'Config copied\')">copy</button>';
    html += '    <button class="btn btn-small btn-primary" onclick="showQR(\'' + safeLink + '\', \'' + safeName + '\')">qr</button>';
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
    'System status': 'وضعیت سیستم', 'Active': 'فعال', 'Disabled': 'غیرفعال',
    'Quota remaining': 'حجم باقی‌مانده', 'Days left': 'روز باقی‌مانده', 'Total': 'مجموع', 'Used': 'مصرف‌شده',
    'Uploaded': 'آپلود', 'Downloaded': 'دانلود', 'Log': 'گزارش', 'Status': 'وضعیت',
    'Max allowed': 'حجم مجاز', 'Total uploaded': 'کل آپلود', 'Total downloaded': 'کل دانلود',
    'Expiration date': 'تاریخ انقضا', 'Configurations': 'کانفیگ‌ها', 'Quick actions': 'عملیات سریع',
    'Copy subscription link': 'کپی لینک اشتراک', 'Import to V2RayNG / v2rayN': 'افزودن به V2RayNG / v2rayN',
    'Import to Shadowrocket / iOS': 'افزودن به Shadowrocket / iOS', 'Close': 'بستن',
    'Unlimited': 'نامحدود'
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
